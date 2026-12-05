const CAREER_INDEXED_DB_NAME = 'dartsCareerStorage';
const CAREER_INDEXED_DB_VERSION = 5;
const CAREER_INDEXED_DB_SLOT_STORE = 'careerSlots';
const CAREER_INDEXED_DB_SLOT_META_STORE = 'careerSlotIndex';
const CAREER_INDEXED_DB_STORE = 'careerSaves';
const CAREER_INDEXED_DB_MEDIA_STORE = 'profileMedia';
const CAREER_INDEXED_DB_MOD_STORE = 'modPackages';
const CAREER_INDEXED_DB_PRIMARY_KEY = 'primary';
const CAREER_INDEXED_DB_ACTIVE_MOD_KEY = 'active';
const CAREER_PROFILE_MEDIA_KEYS = Object.freeze({
    photo: 'career-profile-photo',
    walkon: 'career-profile-walkon'
});
const CAREER_PROFILE_MEDIA_METADATA_KEY = 'career-profile-media-metadata';
const careerProfileMediaRevisions = new WeakMap();

let careerIndexedDbPromise = null;
let careerIndexedDbConnection = null;
let careerIndexedDbRetryAt = 0;
let careerIndexedDbLastReadTimestamp = 0;
let careerStorageLastTimestamp = 0;
const CAREER_STORAGE_OPERATION_TIMEOUT_MS = 15000;
const CAREER_STORAGE_RETRY_DELAY_MS = 30000;

function rememberCareerStorageTimestamp(value) {
    if (Number.isFinite(value) && value > 0) careerStorageLastTimestamp = Math.max(careerStorageLastTimestamp, value);
}

function nextCareerStorageTimestamp() {
    careerStorageLastTimestamp = Math.max(Date.now(), careerStorageLastTimestamp + 1);
    return careerStorageLastTimestamp;
}

function getCareerIndexedDbReadTimestamp() { return careerIndexedDbLastReadTimestamp; }

function withCareerStorageDeadline(operation, stage, onTimeout = () => {}) {
    if (typeof setTimeout !== 'function') return operation;
    return new Promise((resolve, reject) => {
        let settled = false;
        const timer = setTimeout(() => {
            if (settled) return;
            settled = true;
            try { onTimeout(); } catch (_) {}
            const error = new Error(`Browser storage did not respond while ${stage}. Please export a JSON backup before closing the game.`);
            error.code = 'CAREER_STORAGE_TIMEOUT';
            reject(error);
        }, CAREER_STORAGE_OPERATION_TIMEOUT_MS);
        Promise.resolve(operation).then(value => {
            if (settled) return;
            settled = true; clearTimeout(timer); resolve(value);
        }, error => {
            if (settled) return;
            settled = true; clearTimeout(timer); reject(error);
        });
    });
}

function releaseUnresponsiveCareerIndexedDb(database) {
    database.close();
    if (careerIndexedDbConnection !== database) return;
    careerIndexedDbConnection = null;
    careerIndexedDbPromise = null;
    careerIndexedDbRetryAt = Date.now() + CAREER_STORAGE_RETRY_DELAY_MS;
}
const careerProfileMediaRuntime = {
    photo: { blob: null, url: '' },
    walkon: { blob: null, url: '' }
};

function canUseIndexedDbCareerStorage() {
    return Date.now() >= careerIndexedDbRetryAt && typeof indexedDB !== 'undefined' && indexedDB !== null;
}

function retryCareerIndexedDbStorage() {
    careerIndexedDbRetryAt = 0;
}

function openCareerSaveDatabase() {
    if (!canUseIndexedDbCareerStorage()) {
        return Promise.reject(new Error('IndexedDB nie jest dostępne w tej przeglądarce.'));
    }
    if (careerIndexedDbPromise) return careerIndexedDbPromise;

    let abandoned = false;
    const opening = new Promise((resolve, reject) => {
        const request = indexedDB.open(CAREER_INDEXED_DB_NAME, CAREER_INDEXED_DB_VERSION);
        request.onupgradeneeded = () => {
            if (abandoned) { request.transaction?.abort(); return; }
            const database = request.result;
            if (!database.objectStoreNames.contains(CAREER_INDEXED_DB_STORE)) {
                database.createObjectStore(CAREER_INDEXED_DB_STORE, { keyPath: 'id' });
            }
            if (!database.objectStoreNames.contains(CAREER_INDEXED_DB_MEDIA_STORE)) {
                database.createObjectStore(CAREER_INDEXED_DB_MEDIA_STORE, { keyPath: 'id' });
            }
            if (!database.objectStoreNames.contains(CAREER_INDEXED_DB_MOD_STORE)) {
                database.createObjectStore(CAREER_INDEXED_DB_MOD_STORE, { keyPath: 'id' });
            }
            for (const name of [CAREER_INDEXED_DB_SLOT_STORE, CAREER_INDEXED_DB_SLOT_META_STORE]) {
                if (!database.objectStoreNames.contains(name)) database.createObjectStore(name, { keyPath: 'id' });
            }
        };
        request.onsuccess = () => {
            const database = request.result;
            if (abandoned) { database.close(); return; }
            careerIndexedDbConnection = database;
            const clearConnection = () => {
                if (careerIndexedDbConnection !== database) return;
                careerIndexedDbConnection = null;
                careerIndexedDbPromise = null;
            };
            database.onversionchange = () => {
                database.close();
                clearConnection();
            };
            database.onclose = clearConnection;
            resolve(database);
        };
        request.onerror = () => {
            reject(request.error || new Error('Nie udało się otworzyć IndexedDB.'));
        };
        request.onblocked = () => {
            abandoned = true;
            careerIndexedDbRetryAt = Date.now() + CAREER_STORAGE_RETRY_DELAY_MS;
            reject(new Error('Browser storage is blocked by another game tab. A fallback save will be attempted.'));
        };
    });
    careerIndexedDbPromise = withCareerStorageDeadline(opening, 'opening the career database', () => {
        abandoned = true;
        careerIndexedDbRetryAt = Date.now() + CAREER_STORAGE_RETRY_DELAY_MS;
    }).catch(error => { careerIndexedDbPromise = null; throw error; });
    return careerIndexedDbPromise;
}

function isCareerProfileMediaBlob(value) {
    return typeof Blob !== 'undefined' && value instanceof Blob;
}

function getCareerProfileMediaRevision(blob) {
    if (!careerProfileMediaRevisions.has(blob)) {
        let revision;
        // Nie korzystamy z Math.random(), aby zapis nie zużywał losowań gry.
        // Gdy brak bezpiecznego identyfikatora, zachowujemy dotychczasowy pełny zapis.
        try {
            if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
                revision = crypto.randomUUID();
            } else if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
                revision = Array.from(crypto.getRandomValues(new Uint32Array(4)), part => part.toString(16).padStart(8, '0')).join('');
            }
        } catch (_) {
            return undefined;
        }
        if (!revision) return undefined;
        careerProfileMediaRevisions.set(blob, revision);
    }
    return careerProfileMediaRevisions.get(blob);
}

function revokeCareerProfileMediaUrl(kind) {
    const runtime = careerProfileMediaRuntime[kind];
    if (!runtime?.url || typeof URL === 'undefined' || typeof URL.revokeObjectURL !== 'function') return;
    URL.revokeObjectURL(runtime.url);
    runtime.url = '';
}

function clearCareerProfileMediaRuntime() {
    Object.keys(careerProfileMediaRuntime).forEach(kind => {
        revokeCareerProfileMediaUrl(kind);
        careerProfileMediaRuntime[kind].blob = null;
    });
}

function applyCareerProfileMediaBlob(kind, blob) {
    const runtime = careerProfileMediaRuntime[kind];
    if (!runtime) return '';
    if (!isCareerProfileMediaBlob(blob)) {
        revokeCareerProfileMediaUrl(kind);
        runtime.blob = null;
        return '';
    }
    if (runtime.blob === blob && runtime.url) return runtime.url;

    revokeCareerProfileMediaUrl(kind);
    runtime.blob = blob;
    runtime.url = typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function'
        ? URL.createObjectURL(blob)
        : '';
    return runtime.url;
}

function setPlayerProfileMediaFromFile(kind, file) {
    if (!['photo', 'walkon'].includes(kind) || !isCareerProfileMediaBlob(file)) return '';
    const mediaUrl = applyCareerProfileMediaBlob(kind, file);
    if (typeof player !== 'undefined' && player) player[kind] = mediaUrl;
    return mediaUrl;
}

async function getCareerProfileMediaBlob(kind, value) {
    const runtime = careerProfileMediaRuntime[kind];
    if (runtime?.blob && runtime.url && value === runtime.url) return runtime.blob;
    if (isCareerProfileMediaBlob(value)) return value;
    if (typeof getModMediaBlobByUrl === 'function' && typeof moddedAssets !== 'undefined') {
        const modBlob = getModMediaBlobByUrl(moddedAssets, value);
        if (modBlob) return modBlob;
    }
    if (typeof value !== 'string' || !value.startsWith('data:')) return null;

    return withCareerStorageDeadline((async () => {
        const response = await fetch(value);
        if (!response.ok) throw new Error(`Nie udało się przekonwertować multimedia profilu: ${kind}.`);
        return response.blob();
    })(), `preparing profile ${kind}`);
}

function blobToCareerDataUrl(blob) {
    if (!isCareerProfileMediaBlob(blob)) return Promise.resolve('');
    const reader = new FileReader();
    return withCareerStorageDeadline(new Promise((resolve, reject) => {
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(reader.error || new Error('Nie udało się odczytać pliku profilu.'));
        reader.onabort = () => reject(new Error('Profile media reading was cancelled.'));
        reader.readAsDataURL(blob);
    }), 'reading profile media', () => reader.abort?.());
}

async function createCareerIndexedDbPayload(gameState) {
    const storedState = {
        ...gameState,
        player: { ...(gameState?.player || {}) }
    };
    const media = {};
    const mediaRefs = {};

    for (const kind of Object.keys(CAREER_PROFILE_MEDIA_KEYS)) {
        const value = storedState.player[kind];
        const blob = await getCareerProfileMediaBlob(kind, value);
        const storageKey = CAREER_PROFILE_MEDIA_KEYS[kind];
        media[storageKey] = blob;
        if (blob) {
            mediaRefs[kind] = storageKey;
            storedState.player[kind] = kind === 'photo' ? '' : null;
        } else if (typeof value === 'string' && value.startsWith('blob:')) {
            // Blob URL nie działa po ponownym uruchomieniu. Bez odpowiadającego mu
            // obiektu binarnego bezpieczniej go pominąć niż zapisać martwy adres.
            storedState.player[kind] = kind === 'photo' ? '' : null;
        }
    }

    if (Object.keys(mediaRefs).length) storedState.profileMediaRefs = mediaRefs;
    else delete storedState.profileMediaRefs;
    const mediaByKind = Object.fromEntries(
        Object.entries(CAREER_PROFILE_MEDIA_KEYS).map(([kind, key]) => [kind, media[key]])
    );
    return { state: storedState, media, mediaByKind };
}

async function createPortableCareerGameState(gameState, profileMedia = {}) {
    const portableState = {
        ...gameState,
        player: { ...(gameState?.player || {}) }
    };
    delete portableState.profileMediaRefs;

    for (const kind of Object.keys(CAREER_PROFILE_MEDIA_KEYS)) {
        const value = profileMedia[kind] ?? portableState.player[kind];
        if (isCareerProfileMediaBlob(value) || (typeof value === 'string' && value.startsWith('blob:'))) {
            const blob = await getCareerProfileMediaBlob(kind, value);
            portableState.player[kind] = blob ? await blobToCareerDataUrl(blob) : (kind === 'photo' ? '' : null);
        }
    }
    return portableState;
}

function createCareerJsonBlob(state) {
    const parts = [];
    let chunk = [];
    let length = 0;
    const flush = () => {
        if (length) parts.push(new Blob([chunk.join('')]));
        chunk = [];
        length = 0;
    };
    const append = value => {
        chunk.push(value);
        length += value.length;
        if (length >= 256 * 1024) flush();
    };
    // Split the world and its largest collections. Use the native serializer
    // for individual records, dates and primitive values.
    const write = (value, depth, isArrayItem = false) => {
        if (value === undefined || typeof value === 'function' || typeof value === 'symbol') {
            if (isArrayItem) append('null');
            return;
        }
        if (depth && value && typeof value.toJSON !== 'function') {
            if (Array.isArray(value)) {
                append('[');
                for (let index = 0; index < value.length; index++) {
                    if (index) append(',');
                    write(value[index], depth - 1, true);
                }
                append(']');
                return;
            }
            if (Object.prototype.toString.call(value) === '[object Object]') {
                append('{');
                let first = true;
                for (const key of Object.keys(value)) {
                    const item = value[key];
                    if (item === undefined || typeof item === 'function' || typeof item === 'symbol') continue;
                    if (!first) append(',');
                    first = false;
                    append(JSON.stringify(key));
                    append(':');
                    write(item, depth - 1);
                }
                append('}');
                return;
            }
        }
        append(JSON.stringify(value) ?? 'null');
    };
    write(state, 3);
    flush();
    return new Blob(parts, { type: 'application/json' });
}

function downloadCareerJsonBlob(file, filename) {
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    try {
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
    } finally {
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
    }
}

function applyCareerProfileMediaToPlayer(media = {}) {
    if (typeof player === 'undefined' || !player) return;
    Object.keys(CAREER_PROFILE_MEDIA_KEYS).forEach(kind => {
        const permanentPhoto = kind === 'photo' && typeof getPermanentPlayerPhoto === 'function' ? getPermanentPlayerPhoto(player) : '';
        if (permanentPhoto) { player.photo = permanentPhoto; return; }
        const blob = media[kind];
        if (!isCareerProfileMediaBlob(blob)) return;
        player[kind] = applyCareerProfileMediaBlob(kind, blob);
    });
    if (typeof document !== 'undefined') {
        const hubPhoto = document.getElementById('hub-photo');
        if (hubPhoto && player.photo) hubPhoto.src = player.photo;
    }
}

async function writeCareerStateToIndexedDb(gameState, media = undefined, options = {}) {
    if (typeof writeManagedCareerState === 'function') return writeManagedCareerState(gameState, media, options);
    const database = await openCareerSaveDatabase();
    let transaction;
    return withCareerStorageDeadline(new Promise((resolve, reject) => {
        const storeNames = media
            ? [CAREER_INDEXED_DB_STORE, CAREER_INDEXED_DB_MEDIA_STORE]
            : [CAREER_INDEXED_DB_STORE];
        transaction = database.transaction(storeNames, 'readwrite');
        const savedAt = nextCareerStorageTimestamp();
        const request = transaction.objectStore(CAREER_INDEXED_DB_STORE).put({
            id: CAREER_INDEXED_DB_PRIMARY_KEY,
            savedAt,
            state: gameState
        });

        if (media) {
            const mediaStore = transaction.objectStore(CAREER_INDEXED_DB_MEDIA_STORE);
            // Czytamy tylko mały rekord wersji, bez pobierania plików. Sprawdzenie
            // i zapis są w jednej transakcji, więc błąd lub inna karta przeglądarki
            // nie mogą pozostawić kariery z referencją do niewłaściwego pliku.
            const metadataRequest = mediaStore.get(CAREER_PROFILE_MEDIA_METADATA_KEY);
            metadataRequest.onsuccess = () => {
                try {
                    const previous = metadataRequest.result?.revisions;
                    const savedRevisions = previous && typeof previous === 'object' && !Array.isArray(previous)
                        ? previous
                        : {};
                    const nextRevisions = { ...savedRevisions };
                    let mediaChanged = false;

                    Object.entries(media).forEach(([id, blob]) => {
                        const hasBlob = isCareerProfileMediaBlob(blob);
                        const revision = hasBlob ? getCareerProfileMediaRevision(blob) : null;
                        if (revision !== undefined && Object.prototype.hasOwnProperty.call(savedRevisions, id) && savedRevisions[id] === revision) return;

                        if (hasBlob) mediaStore.put({ id, blob, savedAt, revision });
                        else mediaStore.delete(id);
                        nextRevisions[id] = revision;
                        mediaChanged = true;
                    });

                    if (mediaChanged) {
                        mediaStore.put({ id: CAREER_PROFILE_MEDIA_METADATA_KEY, revisions: nextRevisions, savedAt });
                    }
                } catch (error) {
                    transaction.abort();
                    reject(error);
                }
            };
            metadataRequest.onerror = () => reject(metadataRequest.error || transaction.error || new Error('Odczyt wersji multimediów nie powiódł się.'));
        }

        transaction.oncomplete = () => resolve(savedAt);
        transaction.onerror = () => reject(transaction.error || request.error || new Error('Zapis IndexedDB nie powiódł się.'));
        transaction.onabort = () => reject(transaction.error || request.error || new Error('Zapis IndexedDB został przerwany.'));
    }), 'saving the career', () => {
        try { transaction?.abort(); } finally { releaseUnresponsiveCareerIndexedDb(database); }
    });
}

async function readCareerStateFromIndexedDb() {
    if (typeof ensureCareerSlotMigration === 'function') await ensureCareerSlotMigration();
    const database = await openCareerSaveDatabase();
    let transaction;
    const primary = await withCareerStorageDeadline(new Promise((resolve, reject) => {
        transaction = database.transaction(CAREER_INDEXED_DB_STORE, 'readonly');
        const request = transaction.objectStore(CAREER_INDEXED_DB_STORE).get(CAREER_INDEXED_DB_PRIMARY_KEY);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || transaction.error || new Error('Odczyt IndexedDB nie powiódł się.'));
    }), 'reading the career', () => {
        try { transaction?.abort(); } finally { releaseUnresponsiveCareerIndexedDb(database); }
    });
    careerIndexedDbLastReadTimestamp = Number(primary?.savedAt) || 0;
    rememberCareerStorageTimestamp(careerIndexedDbLastReadTimestamp);
    if (primary?.slotId && typeof readManagedCareerState === 'function') return readManagedCareerState(primary.slotId);
    return primary?.state || null;
}

async function readCareerProfileMediaFromIndexedDb(mediaRefs) {
    if (!mediaRefs || typeof mediaRefs !== 'object') return {};
    if (mediaRefs.slotId && typeof readManagedCareerMedia === 'function') return readManagedCareerMedia(mediaRefs.slotId);
    const allowedRefs = Object.fromEntries(Object.entries(CAREER_PROFILE_MEDIA_KEYS).map(([kind, key]) => [key, kind]));
    const requestedEntries = Object.entries(mediaRefs)
        .filter(([, key]) => allowedRefs[key]);
    if (!requestedEntries.length) return {};

    const database = await openCareerSaveDatabase();
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(CAREER_INDEXED_DB_MEDIA_STORE, 'readonly');
        const store = transaction.objectStore(CAREER_INDEXED_DB_MEDIA_STORE);
        const media = {};
        let pending = requestedEntries.length;

        requestedEntries.forEach(([kind, key]) => {
            const request = store.get(key);
            request.onsuccess = () => {
                const record = request.result;
                if (isCareerProfileMediaBlob(record?.blob)) {
                    media[kind] = record.blob;
                    if (typeof record.revision === 'string' && record.revision) {
                        careerProfileMediaRevisions.set(record.blob, record.revision);
                    }
                }
                pending--;
                if (pending === 0) resolve(media);
            };
            request.onerror = () => reject(request.error || transaction.error || new Error('Odczyt multimediów profilu nie powiódł się.'));
        });
    });
}

async function writeCareerModPackageToIndexedDb(modPackage, metadata = {}) {
    if (!isCareerProfileMediaBlob(modPackage)) {
        throw new Error('Paczka moda musi być plikiem binarnym.');
    }
    const database = await openCareerSaveDatabase();
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(CAREER_INDEXED_DB_MOD_STORE, 'readwrite');
        const savedAt = Date.now();
        const record = {
            id: CAREER_INDEXED_DB_ACTIVE_MOD_KEY,
            blob: modPackage,
            name: String(metadata.name || modPackage.name || 'mod.zip'),
            size: Number(modPackage.size) || 0,
            type: String(modPackage.type || 'application/zip'),
            lastModified: Number(metadata.lastModified || modPackage.lastModified) || null,
            savedAt
        };
        const request = transaction.objectStore(CAREER_INDEXED_DB_MOD_STORE).put(record);
        transaction.oncomplete = () => resolve({ ...record });
        transaction.onerror = () => reject(transaction.error || request.error || new Error('Zapis moda w IndexedDB nie powiódł się.'));
        transaction.onabort = () => reject(transaction.error || request.error || new Error('Zapis moda w IndexedDB został przerwany.'));
    });
}

async function readCareerModPackageFromIndexedDb() {
    const database = await openCareerSaveDatabase();
    let transaction;
    return withCareerStorageDeadline(new Promise((resolve, reject) => {
        transaction = database.transaction(CAREER_INDEXED_DB_MOD_STORE, 'readonly');
        const request = transaction.objectStore(CAREER_INDEXED_DB_MOD_STORE).get(CAREER_INDEXED_DB_ACTIVE_MOD_KEY);
        request.onsuccess = () => {
            const record = request.result;
            resolve(record && isCareerProfileMediaBlob(record.blob) ? record : null);
        };
        request.onerror = () => reject(request.error || transaction.error || new Error('Odczyt moda z IndexedDB nie powiódł się.'));
    }), 'reading the saved mod', () => {
        try { transaction?.abort(); } finally { releaseUnresponsiveCareerIndexedDb(database); }
    });
}

async function deleteCareerModPackageFromIndexedDb() {
    const database = await openCareerSaveDatabase();
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(CAREER_INDEXED_DB_MOD_STORE, 'readwrite');
        const request = transaction.objectStore(CAREER_INDEXED_DB_MOD_STORE).delete(CAREER_INDEXED_DB_ACTIVE_MOD_KEY);
        transaction.oncomplete = () => resolve(true);
        transaction.onerror = () => reject(transaction.error || request.error || new Error('Usunięcie zapamiętanego moda nie powiodło się.'));
        transaction.onabort = () => reject(transaction.error || request.error || new Error('Usunięcie zapamiętanego moda zostało przerwane.'));
    });
}
