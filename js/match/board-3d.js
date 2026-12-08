/* Optional presentation layer. Match scoring remains in turns.js / leg-flow.js. */
(function () {
    'use strict';

    const stage = document.getElementById('dartboard-3d');
    const canvas2D = document.getElementById('dartboard');
    const matchScreen = document.getElementById('screen-match');
    if (!stage || !canvas2D || !matchScreen) return;
    const libraryUrl = new URL('../vendor/three/three.bundle.min.js?v=0.180.0&classic=1&characters=1', document.currentScript.src).href;

    const labels = {
        pl: { view: 'Widok', group: 'Widok tarczy', side: 'Z boku', front: 'Na wprost', camera: 'Zmień kamerę', scene: 'Tarcza i lotki w widoku 3D', loading: 'Ładowanie tarczy 3D…', fallback: 'Przeglądarka nie może wyświetlić grafiki 3D. Tarcza działa w 2D.', libraryFallback: 'Nie udało się wczytać biblioteki 3D. Tarcza działa w 2D.' },
        en: { view: 'View', group: 'Dartboard view', side: 'Angled', front: 'Front', camera: 'Change camera', scene: 'Dartboard and darts in 3D', loading: 'Loading the 3D board…', fallback: 'The browser cannot display 3D graphics. The board is displayed in 2D.', libraryFallback: 'The 3D library could not be loaded. The board is displayed in 2D.' },
        de: { view: 'Ansicht', group: 'Dartscheibenansicht', side: 'Seitlich', front: 'Frontal', camera: 'Kamera wechseln', scene: 'Dartscheibe und Darts in 3D', loading: '3D-Dartscheibe wird geladen…', fallback: 'Der Browser kann keine 3D-Grafik anzeigen. Die Scheibe wird in 2D angezeigt.', libraryFallback: 'Die 3D-Bibliothek konnte nicht geladen werden. Die Scheibe wird in 2D angezeigt.' },
        nl: { view: 'Weergave', group: 'Dartbordweergave', side: 'Schuin', front: 'Voorkant', camera: 'Camera wijzigen', scene: 'Dartbord en darts in 3D', loading: '3D-dartbord laden…', fallback: 'De browser kan geen 3D-graphics weergeven. Het bord wordt in 2D weergegeven.', libraryFallback: 'De 3D-bibliotheek kon niet worden geladen. Het bord wordt in 2D weergegeven.' }
    };
    const buttons = {
        two: document.getElementById('board-view-2d'),
        three: document.getElementById('board-view-3d'),
        camera: document.getElementById('board-camera')
    };
    const status = document.getElementById('board-view-status');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    const mobileRenderBudget = createMobileRenderBudget(() => coarsePointer.matches);
    const resources = new Set();
    const dartModels = [];
    const spiderMeshes = [];
    const spiderDetail = Object.freeze({ wireRadius: .00145, faceZ: .0054, bladeWidth: .003, bladeDepth: .004 });
    const embeddedPointLengthMm = 7;
    const shadowRefreshInterval = 50;
    let mode = readPreference('dartsCareer.boardView', '3d');
    if (mode !== '2d' && mode !== '3d') mode = '3d';
    let cameraView = readPreference('dartsCareer.boardCamera', 'side') === 'front' ? 'front' : 'side';
    let THREE, renderer, scene, camera, dartFactory;
    let venueModel=null, venueWide=false, venueKeyLight=null, venueSurround=null;
    let boardFace, boardBody, defaultBoardTexture, modBoardTexture = null, skinSource = null;
    let surroundFace, surroundRim, modSurroundTexture = null, surroundSkinSource = null;
    const surroundPanels = [];
    let loading = false, failed = false, initialization = null;
    let failureReason = null;
    let seenDarts = [], animations = [], queueUntil = 0, frameId = null;
    let replayBoard = null;
    let cameraFocus = null, cameraMotion = null, cameraLookAt = null, replayShot = null;
    let cameraTvLayout = matchScreen.classList.contains('match-tv-mode');
    let restorePending = true, suspendedAt = null, frameCount = 0;
    let previousMotionFrame = null, motionFrameMs = null;
    let lastShadowRefresh = -Infinity;
    let preparedStyles = null, preparedDarts = [];
    let characterSplit = false, characterIdleTimer = null;

    function createMobileRenderBudget(isMobile) {
        let limit = 2, pending = null, previous = null, samples = [], reductions = 0;
        return {
            sample(now, moving) {
                if (!isMobile() || !moving) { previous = null; return; }
                const interval = previous === null ? 0 : now - previous;
                previous = now;
                if (interval <= 0 || pending !== null || limit <= 1.25) return;
                // Require sustained slow presentation; an isolated GC/layout
                // pause must not lower a phone's rendering resolution.
                samples.push(Math.min(100, interval));
                if (samples.length > 24) samples.shift();
                if (samples.length < 24) return;
                const average = samples.reduce((sum, value) => sum + value, 0) / samples.length;
                if (average > 28 && samples.filter(value => value > 24).length >= 18) {
                    pending = limit > 1.5 ? 1.5 : 1.25;
                }
            },
            applyPending() {
                if (!isMobile() || pending === null) return false;
                limit = pending; pending = null; samples = []; previous = null; reductions++;
                return true;
            },
            limit() { return isMobile() ? limit : 2; },
            getState() { return { mobile: isMobile(), pixelRatioLimit: this.limit(), pending, reductions }; }
        };
    }

    function freezeLocalTransforms(root) {
        // These local transforms are fixed; animated dart roots stay dynamic.
        root.traverse(part => { part.updateMatrix(); part.matrixAutoUpdate = false; });
    }

    function readPreference(key, fallback) {
        try { return localStorage.getItem(key) || fallback; } catch (_error) { return fallback; }
    }
    function writePreference(key, value) {
        try { localStorage.setItem(key, value); } catch (_error) { /* Private mode can block storage. */ }
    }
    function text() { return labels[typeof currentLang === 'string' ? currentLang : 'pl'] || labels.en; }
    function active() { return mode === '3d' && !!renderer && !failed; }
    function visible() { return matchScreen.classList.contains('active') && !document.hidden; }
    function spectatorSpeed() {
        return typeof currentMatch !== 'undefined' && (currentMatch?.isSpectator || currentMatch?.careerAutoplay)
            && typeof getSpectatorPlaybackSpeed === 'function' ? getSpectatorPlaybackSpeed() : 1;
    }
    function paused() { return typeof currentMatch !== 'undefined' && (currentMatch?.isSpectator || currentMatch?.careerAutoplay) && currentMatch.spectatorPaused; }
    function track(resource) { resources.add(resource); return resource; }

    function refreshUI() {
        const copy = text();
        document.getElementById('board-view-label').textContent = copy.view;
        document.querySelector('.board-view-controls').setAttribute('aria-label', copy.group);
        buttons.two.setAttribute('aria-pressed', String(mode === '2d' || failed));
        buttons.three.setAttribute('aria-pressed', String(mode === '3d' && !failed));
        buttons.three.disabled = failed;
        buttons.camera.hidden = !active();
        buttons.camera.textContent = cameraView === 'side' ? copy.side : copy.front;
        buttons.camera.title = copy.camera;
        buttons.camera.setAttribute('aria-label', `${copy.camera}: ${buttons.camera.textContent}`);
        const wide=active()&&venueWide;
        if(matchScreen.classList.contains('match-venue-wide')!==wide)matchScreen.classList.toggle('match-venue-wide',wide);
        window.matchVenue?.updateUI?.();
        stage.hidden = !active();
        canvas2D.hidden = active();
        document.getElementById('match-board-view').dataset.view = active() ? '3d' : '2d';
        if (typeof refreshMatchBroadcastScoreboard === 'function') refreshMatchBroadcastScoreboard();
        stage.setAttribute('aria-label', `${copy.scene}${skinSource ? `: ${window.matchBoardSkin.getState().name}` : ''}`);
        status.hidden = !(failed || (loading && mode === '3d'));
        status.textContent = failed ? (failureReason === 'library' ? copy.libraryFallback : copy.fallback) : loading ? copy.loading : '';
    }

    // Local, deterministic noise never consumes the match's random-number stream.
    function noiseSource(seed) {
        return () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    }

    function boardTextures() {
        const surface = document.createElement('canvas');
        const textureSize = coarsePointer.matches ? 2048 : Math.min(4096, renderer.capabilities.maxTextureSize);
        surface.width = surface.height = textureSize;
        const ctx = surface.getContext('2d');
        ctx.scale(textureSize / 340, textureSize / 340);
        ctx.fillStyle = '#14171a'; ctx.fillRect(0, 0, 340, 340);
        const colors = { black: '#151817', white: '#e8d9b7', red: '#bf202c', green: '#008c4e' };
        const { innerBull, outerBull, trebleInner, trebleOuter, doubleInner } = matchBoardLayout.radii;
        const arc = (inner, outer, start, end, color) => {
            ctx.beginPath(); ctx.arc(170, 170, outer, start, end);
            if (inner) ctx.arc(170, 170, inner, end, start, true); else ctx.lineTo(170, 170);
            ctx.closePath(); ctx.fillStyle = color; ctx.fill();
        };
        for (let i = 0; i < 20; i++) {
            const start = -Math.PI / 2 - Math.PI / 20 + i * Math.PI / 10;
            const end = start + Math.PI / 10;
            arc(0, 130, start, end, i % 2 ? colors.white : colors.black);
            arc(doubleInner, 130, start, end, i % 2 ? colors.green : colors.red);
            arc(trebleInner, trebleOuter, start, end, i % 2 ? colors.green : colors.red);
        }
        arc(0, outerBull, 0, Math.PI * 2, colors.green);
        arc(0, innerBull, 0, Math.PI * 2, colors.red);
        const noise = noiseSource(71226);
        ctx.lineWidth = .12;
        for (let i = 0; i < 85000; i++) {
            const x = noise() * 260 - 130, y = noise() * 260 - 130;
            if (x * x + y * y > 130 * 130) continue;
            ctx.strokeStyle = noise() > .5 ? 'rgba(255,255,225,.16)' : 'rgba(0,0,0,.20)';
            ctx.beginPath(); ctx.moveTo(170 + x, 170 + y);
            const direction = noise() * Math.PI * 2, length = .3 + noise() * .9;
            ctx.lineTo(170 + x + Math.cos(direction) * length, 170 + y + Math.sin(direction) * length); ctx.stroke();
        }
        ctx.font = '700 19px Arial, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#e8ebec';
        dartboardOrder.forEach((number, i) => {
            const angle = -Math.PI / 2 + i * Math.PI / 10;
            const x = 170 + 148 * Math.cos(angle), y = 170 + 148 * Math.sin(angle);
            ctx.fillStyle = '#050708'; ctx.fillText(String(number), x + .7, y + .8);
            ctx.fillStyle = '#e8ebec'; ctx.fillText(String(number), x, y);
        });
        const texture = track(new THREE.CanvasTexture(surface));
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());

        const bumpCanvas = document.createElement('canvas');
        bumpCanvas.width = bumpCanvas.height = 1024;
        const bumpContext = bumpCanvas.getContext('2d');
        const image = bumpContext.createImageData(1024, 1024);
        for (let i = 0; i < image.data.length; i += 4) {
            const value = Math.floor(100 + noise() * 70);
            image.data[i] = image.data[i + 1] = image.data[i + 2] = value;
            image.data[i + 3] = 255;
        }
        bumpContext.putImageData(image, 0, 0);
        return { texture, bump: track(new THREE.CanvasTexture(bumpCanvas)) };
    }

    function addMesh(geometry, material, parent = scene) {
        const mesh = new THREE.Mesh(geometry, material);
        parent.add(mesh); return mesh;
    }
    function material(options) { return track(new THREE.MeshStandardMaterial(options)); }
    function addSpiderMesh(mesh) {
        mesh.visible = !skinSource;
        spiderMeshes.push(mesh);
        return mesh;
    }

    // These opaque parts share a material and never move relative to the board.
    // Keep every triangle, normal and UV, but submit them in a single draw call.
    function batchStaticMeshes(meshes) {
        const parts = meshes.map(mesh => {
            mesh.updateMatrix();
            return { attributes: { ...mesh.geometry.attributes }, index: mesh.geometry.index,
                count: mesh.geometry.getAttribute('position').count, matrix: mesh.matrix.clone(),
                normalMatrix: new THREE.Matrix3().getNormalMatrix(mesh.matrix) };
        });
        // Reuse the first objects: Three's geometry/mesh constructors generate
        // UUIDs using Math.random, which must not advance the gameplay stream.
        const batch = meshes[0], geometry = batch.geometry, vector = new THREE.Vector3();
        let vertices = 0, indices = 0;
        parts.forEach(part => { vertices += part.count; indices += part.index.count; });
        for (const name of Object.keys(parts[0].attributes)) {
            const source = parts[0].attributes[name];
            const values = new source.array.constructor(vertices * source.itemSize);
            let offset = 0;
            parts.forEach(part => {
                const attribute = part.attributes[name];
                values.set(attribute.array, offset); offset += attribute.array.length;
            });
            const attribute = new THREE.BufferAttribute(values, source.itemSize, source.normalized);
            if (name === 'position' || name === 'normal') {
                let vertex = 0;
                parts.forEach(part => {
                    const original = part.attributes[name];
                    for (let i = 0; i < original.count; i++) {
                        vector.fromBufferAttribute(original, i);
                        if (name === 'position') vector.applyMatrix4(part.matrix); else vector.applyNormalMatrix(part.normalMatrix);
                        attribute.setXYZ(vertex++, vector.x, vector.y, vector.z);
                    }
                });
            }
            geometry.setAttribute(name, attribute);
        }
        const index = vertices > 65535 ? new Uint32Array(indices) : new Uint16Array(indices);
        let vertexOffset = 0, indexOffset = 0;
        parts.forEach(part => {
            for (const value of part.index.array) index[indexOffset++] = value + vertexOffset;
            vertexOffset += part.count;
        });
        geometry.setIndex(new THREE.BufferAttribute(index, 1));
        geometry.computeBoundingSphere();
        const oldGeometries = new Set(meshes.map(mesh => mesh.geometry));
        meshes.slice(1).forEach(mesh => { scene.remove(mesh); });
        oldGeometries.forEach(old => { if (old !== geometry) { resources.delete(old); old.dispose(); } });
        batch.position.set(0, 0, 0); batch.rotation.set(0, 0, 0); batch.scale.set(1, 1, 1); batch.updateMatrix();
        return batch;
    }

    function refreshVenue(value = null) {
        if(!scene||!renderer||!window.matchVenue3D)return false;
        const data=['tv','floor'].includes(value?.type)?value:window.matchVenue?.snapshot?.();if(!data)return false;
        const appearanceKey=data.type==='tv'?JSON.stringify(data.palette||null):null;
        if(venueModel?.type!==data.type||venueModel.appearanceKey!==appearanceKey){venueModel?.dispose();venueModel=window.matchVenue3D.create(THREE,{type:data.type,boardTexture:boardFace?.material.map,board:{body:boardBody,face:boardFace},surround:venueSurround,textureLimit:Math.min(coarsePointer.matches?2048:4096,renderer.capabilities.maxTextureSize),anisotropy:Math.min(16,renderer.capabilities.getMaxAnisotropy()),data});scene.add(venueModel.root);scene.background=new THREE.Color(data.type==='tv'?(data.palette?.stage||0x07131f):0x11181e);if(venueKeyLight){venueKeyLight.color.setHex(data.type==='floor'?0xf3f9ff:0xfff4e5);venueKeyLight.intensity=data.type==='floor'?2.8:3.1;}refreshVenueLighting();updateCamera();requestRender();}
        venueModel.setBoardTexture(boardFace?.material.map);if(venueModel.updateScore(data))requestRender();return true;
    }
    function setVenueWide(value) {
        const next=Boolean(value);if(venueWide===next)return false;venueWide=next;
        if(next){cameraFocus=null;replayShot=null;}
        refreshVenueLighting();refreshUI();resize();updateCamera();window.dispatchEvent(new Event('match-venue-view-change'));return true;
    }
    function refreshVenueLighting() {
        // Wide floor shots use identical lighting on every target. Fine generated
        // wires return in the playable close-up instead of sparkling on one station.
        if (venueKeyLight) venueKeyLight.castShadow = !venueWide;
        invalidateBoardShadows();
        spiderMeshes.forEach(mesh => { mesh.visible = !skinSource && !(venueWide && venueModel?.type === 'floor'); });
    }

    function invalidateBoardShadows() {
        if (venueKeyLight) venueKeyLight.shadow.needsUpdate = true;
    }

    function refreshMovingDartShadows(now, movingDarts) {
        if (!venueKeyLight?.castShadow) return;
        const shadow = venueKeyLight.shadow;
        // Camera motion reuses the light-space map. During dart motion, update
        // it less often and always render the final resting pose.
        if (movingDarts && (!animations.length || now - lastShadowRefresh >= shadowRefreshInterval)) {
            shadow.needsUpdate = true;
        }
        if (shadow.needsUpdate) lastShadowRefresh = now;
    }

    function createScene() {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 1), 2));
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.domElement.setAttribute('aria-hidden', 'true');
        renderer.domElement.addEventListener('webglcontextlost', event => { event.preventDefault(); fallback('context'); });
        stage.appendChild(renderer.domElement);
        scene = new THREE.Scene();
        scene.environment = track(window.dartModel.studioEnvironment(THREE));
        camera = new THREE.PerspectiveCamera(30, 1, .1, 240);
        scene.add(new THREE.HemisphereLight(0xe8f4ff, 0x526051, 1.8));
        const key = new THREE.DirectionalLight(0xfff4e5, 3.1);
        venueKeyLight=key;
        key.position.set(-2.5, 3.5, 5); key.castShadow = true;
        key.shadow.autoUpdate = false;
        key.shadow.needsUpdate = true;
        key.shadow.mapSize.set(1024, 1024);
        Object.assign(key.shadow.camera, { left: -1.7, right: 1.7, top: 1.7, bottom: -1.7, near: .1, far: 12 });
        key.shadow.bias = -.00015; key.shadow.normalBias = .004;
        scene.add(key);
        const fill = new THREE.DirectionalLight(0xc9e2ff, 1.4);
        fill.position.set(3, -.5, 3); scene.add(fill);

        // A standard surround is roughly 1.6 times the board diameter.
        venueSurround = window.matchVenue3D.createSurround(THREE, track);
        Object.values(venueSurround).forEach(mesh => scene.add(mesh));
        surroundPanels.push(venueSurround.panels);
        surroundRim = venueSurround.rim;
        surroundFace = venueSurround.face;
        refreshSurroundSkin();
        boardBody = addMesh(track(new THREE.CylinderGeometry(170 / 130, 170 / 130, .16, 96)), material({ color: 0x111415, roughness: .87 }));
        boardBody.name = 'board-body';
        boardBody.rotation.x = Math.PI / 2; boardBody.position.z = -.08; boardBody.castShadow = true;
        const { texture, bump } = boardTextures();
        defaultBoardTexture = texture;
        boardFace = addMesh(track(new THREE.CircleGeometry(170 / 130, 192)), material({ map: texture, bumpMap: bump, bumpScale: .003, roughness: .94 }));
        boardFace.name = 'board-face';
        boardFace.position.z = .003; boardFace.receiveShadow = true;
        refreshSkin();

        const metal = material({ color: 0xd8e0e3, metalness: .66, roughness: .31 });
        const { innerBull, outerBull, trebleInner, trebleOuter, doubleInner } = matchBoardLayout.radii;
        for (const radius of [innerBull, outerBull, trebleInner, trebleOuter, doubleInner, 130, 163]) {
            const ring = addSpiderMesh(addMesh(track(new THREE.TorusGeometry(radius / 130,
                radius === 163 ? .004 : spiderDetail.wireRadius, 8, 192)), metal));
            ring.position.z = spiderDetail.faceZ;
        }
        const bladeGeometry = track(new THREE.BoxGeometry((130 - outerBull) / 130, spiderDetail.bladeWidth, spiderDetail.bladeDepth));
        for (let i = 0; i < 20; i++) {
            const angle = Math.PI / 2 + Math.PI / 20 - i * Math.PI / 10;
            const blade = addSpiderMesh(addMesh(bladeGeometry, metal));
            blade.rotation.z = angle;
            const middle = (130 + outerBull) / 2;
            blade.position.set(middle / 130 * Math.cos(angle), middle / 130 * Math.sin(angle), spiderDetail.faceZ);
        }
        const spiderBatch = batchStaticMeshes(spiderMeshes);
        spiderMeshes.splice(0, spiderMeshes.length, spiderBatch);
        refreshVenue();
        freezeLocalTransforms(scene);
        dartFactory = window.dartModel.createFactory(THREE, { detail: 'match', onArtworkReady: requestRender });
        ensureCharacterScene();
        updateCamera();
    }

    function ensureCharacterScene() {
        try {
            if (!renderer || !THREE || !dartFactory || !window.matchCharacter3D?.isEnabled?.()
                || !matchScreen.classList.contains('match-tv-mode')) return;
            window.matchCharacter3D.ensure(THREE, dartFactory);
        } catch (_error) { recoverCharacter(); }
    }
    function characterVisible() {
        ensureCharacterScene();
        try { return active() && !replayBoard && !replayShot && window.matchCharacter3D?.shouldRender?.() === true; }
        catch (_error) { recoverCharacter(); return false; }
    }
    function setCharacterSplit(value, width, height) {
        const next = Boolean(value);
        if (characterSplit === next && camera?.aspect === (next ? Math.round(width * .54) / height : width / height)) return;
        characterSplit = next;
        stage.dataset.characterSplit = String(next);
        if (camera && width > 0 && height > 0) {
            camera.aspect = (next ? Math.round(width * .54) : width) / height;
            camera.updateProjectionMatrix(); updateCamera();
        }
    }

    function refreshSkin() {
        if (!boardFace || !renderer) return;
        const surface = window.matchBoardSkin?.getCanvas() || null;
        if (surface === skinSource) return;
        if (modBoardTexture) { resources.delete(modBoardTexture); modBoardTexture.dispose(); modBoardTexture = null; }
        skinSource = surface;
        if (surface) {
            modBoardTexture = track(new THREE.CanvasTexture(surface));
            modBoardTexture.colorSpace = THREE.SRGBColorSpace;
            modBoardTexture.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
        }
        boardFace.material.map = modBoardTexture || defaultBoardTexture;
        boardFace.material.bumpScale = surface ? .0008 : .003;
        boardFace.material.needsUpdate = true;
        venueModel?.setBoardTexture(boardFace.material.map);
        // A photographic skin already contains its own spider. Hiding the generated
        // one prevents parallax from drawing a second wire over doubles and trebles.
        refreshVenueLighting();
        refreshUI(); requestRender();
    }

    function refreshSurroundSkin() {
        if (!surroundFace || !renderer) return;
        const surface = window.matchSurroundSkin?.getCanvas() || null;
        if (surface === surroundSkinSource) return;
        if (modSurroundTexture) { resources.delete(modSurroundTexture); modSurroundTexture.dispose(); modSurroundTexture = null; }
        surroundSkinSource = surface;
        if (surface) {
            modSurroundTexture = track(new THREE.CanvasTexture(surface));
            modSurroundTexture.colorSpace = THREE.SRGBColorSpace;
            modSurroundTexture.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
        }
        surroundFace.material.map = modSurroundTexture; surroundFace.material.needsUpdate = true;
        surroundFace.visible = !!surface;
        surroundPanels.forEach(mesh => { mesh.visible = !surface; }); surroundRim.visible = !surface;
        venueModel?.syncSurround();
        requestRender();
    }

    function prepareDartLoadouts() {
        if (!renderer || typeof currentMatch === 'undefined' || !currentMatch) return;
        const styles = ['p1', 'p2'].map(side => window.dartModel.normalize(
            typeof window.getMatchDartLoadout === 'function' ? window.getMatchDartLoadout(side) : null));
        const key = JSON.stringify(styles);
        if (preparedStyles === key) return;
        const models = [];
        const castShadow = venueKeyLight.castShadow;
        try {
            for (const style of styles) {
                const group = dartFactory.create(style);
                // Behind the board, with culling disabled, so even a first throw's
                // shaders, buffers and textures are prepared before flight starts.
                group.position.set(0, 0, -1);
                group.traverse(part => { if (part.isMesh) part.frustumCulled = false; });
                models.push(group); scene.add(group);
            }
            // The match can open on a wide shot with no shadows. Prepare the
            // lit dart shaders for the board close-up before the first throw.
            venueKeyLight.castShadow = true;
            invalidateBoardShadows();
            renderer.compile(scene, camera);
            renderer.render(scene, camera);
            preparedDarts.forEach(group => dartFactory.release(group));
            preparedDarts = models;
            preparedStyles = key;
        } finally {
            venueKeyLight.castShadow = castShadow;
            models.forEach(group => {
                scene.remove(group);
                if (preparedDarts !== models) dartFactory.release(group);
            });
            // The visible frame is painted after preparation in the same task.
            // Temporary models never enter dartModels or any scoring state.
            invalidateBoardShadows();
            renderer.render(scene, camera);
        }
    }

    function createDart(data, presentation = null) {
        const side = data.dartSide || (typeof currentMatch !== 'undefined' && currentMatch?.turn === 'p2' ? 'p2' : 'p1');
        const appearance = window.dartModel.normalize(data.dartStyle || (typeof window.getMatchDartLoadout === 'function'
            ? window.getMatchDartLoadout(side) : null) || { flightColor: data.color || '#f1c40f' });
        const group = dartFactory.create(appearance);
        const display = presentation?.point || matchBoardLayout.toDisplayPoint(data);
        const x = (display.x - 170) / 130, y = (170 - display.y) / 130;
        // Tilt varies deterministically, so changing the view cannot affect a future throw.
        const tilt = Math.sin(data.x * .37 + data.y * .23);
        const robinHoodContact = data.robinHood && data.collision?.contact;
        group.position.set(x, y, robinHoodContact ? robinHoodContact[2] : .008);
        const pose = presentation?.pose || data.dartPose || window.dartPhysics?.basePose(data, data.dartStyle)
            || { x: -.34 - tilt * .045, y: .08 + tilt * .025, z: tilt * .22 };
        group.rotation.set(pose.x, pose.y, pose.z);
        // Slide the whole dart along its axis: 7 mm of point sits inside the sisal.
        // Both generated and photographic boards use this same physical face.
        // Compensate for the anchor's clearance without moving the scored point or pose.
        const axis = new THREE.Vector3(0, 0, 1).applyEuler(group.rotation);
        const pointInset = robinHoodContact ? 0 : embeddedPointLengthMm * window.dartModel.scale
            + (group.position.z - boardFace.position.z) / Math.max(.1, axis.z);
        group.children.forEach(part => { part.position.z -= pointInset; });
        group.children.forEach(freezeLocalTransforms);
        scene.add(group);
        invalidateBoardShadows();
        const dart = { group, data, appearance, x, y, rotation: group.rotation.clone() };
        dartModels.push(dart); return dart;
    }

    function createFlightPath(dart, bouncing) {
        const collision = dart.data.collision;
        const planned = matchBoardLayout.toDisplayPoint(collision?.plannedPoint || dart.data);
        const plannedRotation = collision
            ? new THREE.Euler(collision.plannedPose.x, collision.plannedPose.y, collision.plannedPose.z)
            : dart.rotation;
        const incomingAxis = new THREE.Vector3(0, 0, 1).applyEuler(plannedRotation);
        const startPoint = new THREE.Vector3((planned.x - 170) / 130, (170 - planned.y) / 130, .008)
            .addScaledVector(incomingAxis, 2.7 / incomingAxis.z);
        const impact = collision ? new THREE.Vector3(...matchBoardLayout.toDisplayWorld(collision.contact)) : null;
        const earlyBounce = bouncing && collision?.bounced;
        const contactAt = impact && !earlyBounce
            ? Math.max(.55, Math.min(.95, 1 - (impact.z - .008) / 2.7)) : 1;
        const end = dart.group.position.clone();
        const finalAxis = impact ? new THREE.Vector3(0, 0, 1).applyEuler(dart.rotation) : null;
        return {
            collision, plannedRotation, startPoint, impact, earlyBounce, contactAt, end,
            controlA: impact ? impact.clone().addScaledVector(new THREE.Vector3(...collision.normal), .16) : null,
            controlB: impact ? end.clone().addScaledVector(finalAxis, .25) : null,
            bounceOrigin: earlyBounce ? impact : end
        };
    }

    function enqueue(dart, bouncing = false, durationScale = 1, replay = false, droppedDarts = []) {
        if (typeof shouldAnimateDartFlight === 'function' && !shouldAnimateDartFlight(reducedMotion.matches)) {
            if (bouncing) { releaseDart(dart); droppedDarts.forEach(releaseDart); }
            requestRender(); return;
        }
        const speed = spectatorSpeed();
        const now = suspendedAt ?? performance.now();
        const earlyBounce = bouncing && dart.data.collision?.bounced;
        const impactProgress = earlyBounce ? Math.max(.55, 1 - (dart.data.collision.contact[2] - .008) / 2.7) : 1;
        // The standard throw lasts about 0.3 s; replay timing stays slower for readable close-ups.
        const baseFlight = replay ? (dart.data.collision ? 480 : 340) : (dart.data.collision ? 300 : 260);
        const tvFlightScale = !replay && matchScreen.classList.contains('match-tv-mode') ? 1.2 : 1;
        const flight = Math.max(45, baseFlight * tvFlightScale * impactProgress * durationScale / speed);
        const start = Math.max(now, queueUntil);
        // Keep the original brief settling motion for the dart that just landed.
        const settle = bouncing ? Math.max(80, 420 * durationScale / speed)
            : Math.max(35, (replay ? 180 : 120) * durationScale / speed);
        const animation = { dart, bouncing, replay, droppedDarts, start, flight, settle, end: start + flight + settle,
            path: createFlightPath(dart, bouncing), impacted: false, impactCallbacks: [], held: false };
        animations.push(animation);
        let held = false;
        if (!replay && window.matchCharacter3D?.holdFlight) {
            try { held = window.matchCharacter3D.holdFlight(() => {
                if (!animations.includes(animation)) return;
                const releasedAt = suspendedAt ?? performance.now();
                animation.start = releasedAt;
                animation.end = releasedAt + flight + settle;
                animation.held = false;
                queueUntil = releasedAt + flight + (bouncing ? settle : 0);
                requestRender();
            }); } catch (_error) { held = false; recoverCharacter(); }
        }
        animation.held = held;
        if (held) {
            // Include the presentation window in existing AI/turn scheduling estimates.
            animation.end = now + 1050 + flight + settle;
            queueUntil = animation.end;
        } else queueUntil = start + flight + (bouncing ? settle : 0);
        dart.group.visible = false;
        invalidateBoardShadows();
        requestRender();
    }

    function focusPoint(target) {
        if (!target || target.sector === 25) return new THREE.Vector3(0, 0, .08);
        const index = dartboardOrder.indexOf(Number(target.sector));
        if (index < 0) return new THREE.Vector3(0, 0, .08);
        const radius = target.mult === 2 ? .965 : target.mult === 3 ? .58 : .78;
        const angle = Math.PI / 2 - index * Math.PI / 10;
        return new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, .08);
    }

    function frameBoardCloseUp(position, look) {
        // A longer lens keeps the same crop while reducing perspective enlargement.
        const fov = 10;
        const distanceScale = Math.tan(Math.PI / 12) / Math.tan(fov * Math.PI / 360);
        position.sub(look).multiplyScalar(distanceScale).add(look);
        return { position, look, fov };
    }

    function cameraPose(target = cameraFocus) {
        // A split TV shot deliberately fills its board half, like a broadcast
        // close-up. The normal narrow-viewport compensation would shrink it.
        const narrow = characterSplit ? 1 : Math.min(1, camera.aspect || 1);
        const bullOff = document.getElementById('match-bull-off');
        if (bullOff && !bullOff.hidden && bullOff.contains(stage)) {
            return { position: new THREE.Vector3(0, 0, 5.65 / narrow), look: new THREE.Vector3(0, 0, .08) };
        }
        if(venueWide&&venueModel)return venueModel.widePose(camera.aspect);
        if (!target) {
            // Keep the TV board readable while leaving room for its surround;
            // regular play uses the closer framing chosen for the match panel.
            const television = matchScreen.classList.contains('match-tv-mode');
            const boardScale = typeof getMatchBoardSizeScale === 'function' ? getMatchBoardSizeScale() : 1;
            return cameraView === 'front'
                ? { position: new THREE.Vector3(.12 / narrow / boardScale, .08 / narrow / boardScale,
                    (television ? 7.75 : 5.85) / narrow / boardScale), look: new THREE.Vector3(0, 0, .08) }
                : { position: new THREE.Vector3((television ? -3.32 : -2.65) / narrow / boardScale,
                    (television ? .84 : .75) / narrow / boardScale,
                    (television ? 6.87 : 5.25) / narrow / boardScale), look: new THREE.Vector3(0, 0, .08) };
        }
        const look = focusPoint(target);
        const position = cameraView === 'front'
            ? new THREE.Vector3(look.x + .04 / narrow, look.y + .04 / narrow, 2.58 / narrow)
            : new THREE.Vector3(look.x - 1.18 / narrow, look.y + .34 / narrow, 2.42 / narrow);
        return frameBoardCloseUp(position, look);
    }

    function replayCameraPose(name, target) {
        const narrow = Math.min(1, camera.aspect || 1), look = focusPoint(target);
        if (name === 'front-tight') {
            return frameBoardCloseUp(new THREE.Vector3(look.x + .025 / narrow, look.y + .025 / narrow, 1.92 / narrow), look);
        }
        if (name === 'left-low') {
            return frameBoardCloseUp(new THREE.Vector3(look.x - .78 / narrow, look.y - .52 / narrow, 1.82 / narrow), look);
        }
        return frameBoardCloseUp(new THREE.Vector3(look.x - 1.08 / narrow, look.y + .30 / narrow, 1.98 / narrow), look);
    }

    function setCameraFov(fov) {
        if (camera.fov === fov) return;
        camera.fov = fov;
        camera.updateProjectionMatrix();
    }

    function applyCameraPose(pose) {
        setCameraFov(pose.fov ?? 30);
        camera.position.copy(pose.position);
        cameraLookAt = pose.look.clone();
        camera.lookAt(cameraLookAt);
    }

    function animateCameraTo(pose, duration = 520) {
        if (!camera || !pose) return false;
        if (reducedMotion.matches || duration <= 0) {
            cameraMotion = null; applyCameraPose(pose); requestRender(); return true;
        }
        cameraMotion = {
            fromPosition: camera.position.clone(),
            fromLook: (cameraLookAt || new THREE.Vector3(0, 0, .08)).clone(),
            toPosition: pose.position, toLook: pose.look,
            fromFov: camera.fov, toFov: pose.fov ?? 30,
            start: performance.now(), duration
        };
        requestRender(); return true;
    }

    function animateCamera(target, duration = 520) {
        if (!camera) return false;
        if(target&&venueWide)setVenueWide(false);
        cameraFocus = target && Number.isFinite(Number(target.sector))
            ? { sector: Number(target.sector), mult: Number(target.mult) || 1 }
            : null;
        return animateCameraTo(cameraPose(cameraFocus), duration);
    }

    function setReplayShot(name, target, duration = 460) {
        if (!active() || !camera || !['front-tight', 'left-tight', 'left-low'].includes(name)) return false;
        if(venueWide)setVenueWide(false);
        const clean = target && Number.isFinite(Number(target.sector))
            ? { sector: Number(target.sector), mult: Number(target.mult) || 1 } : { sector: 25, mult: 2 };
        replayShot = { name, target: clean };
        return animateCameraTo(replayCameraPose(name, clean), duration);
    }

    function endReplayCamera() {
        if (!replayShot) return false;
        replayShot = null;
        updateCamera();
        return true;
    }

    function updateCameraMotion(now) {
        if (!cameraMotion) return false;
        const progress = Math.min(1, Math.max(0, (now - cameraMotion.start) / cameraMotion.duration));
        const eased = 1 - Math.pow(1 - progress, 3);
        setCameraFov(cameraMotion.fromFov + (cameraMotion.toFov - cameraMotion.fromFov) * eased);
        camera.position.copy(cameraMotion.fromPosition).lerp(cameraMotion.toPosition, eased);
        cameraLookAt = cameraMotion.fromLook.clone().lerp(cameraMotion.toLook, eased);
        camera.lookAt(cameraLookAt);
        if (progress >= 1) cameraMotion = null;
        return true;
    }

    function updateCamera() {
        if (!camera) return;
        cameraMotion = null;
        applyCameraPose(replayShot ? replayCameraPose(replayShot.name, replayShot.target) : cameraPose());
        requestRender();
    }

    function resize() {
        if (!active()) return;
        const width = Math.round(stage.clientWidth), height = Math.round(stage.clientHeight);
        if (width <= 0 || height <= 0) return;
        const dimensions = renderer.getSize(new THREE.Vector2());
        // Native resolution with antialiasing; avoid forcing 2.25x pixel work on
        // ordinary desktop monitors. High-DPI screens retain the pixel budget.
        const detailedVenue = venueWide && !coarsePointer.matches;
        const ratio = Math.min(mobileRenderBudget.limit(), Math.max(window.devicePixelRatio || 1, detailedVenue ? 1.5 : 1), Math.sqrt((detailedVenue ? 8500000 : 1800000) / (width * height)));
        if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio);
        if (dimensions.x !== width || dimensions.y !== height) {
            renderer.setSize(width, height, false);
        }
        setCharacterSplit(characterVisible(), width, height);
        requestRender();
    }

    function updateVisibility() {
        const running = active() && visible() && !paused();
        if (!running) {
            if (suspendedAt === null) suspendedAt = performance.now();
            previousMotionFrame = null;
            mobileRenderBudget.sample(0, false);
            if (frameId !== null) cancelAnimationFrame(frameId);
            if (characterIdleTimer !== null) clearTimeout(characterIdleTimer);
            characterIdleTimer = null;
            frameId = null; return;
        }
        if (suspendedAt !== null) {
            const elapsed = performance.now() - suspendedAt;
            animations.forEach(animation => { animation.start += elapsed; animation.end += elapsed; });
            if (queueUntil) queueUntil += elapsed;
            suspendedAt = null;
        }
        resize(); requestRender();
    }

    function requestRender() {
        if (!active() || !visible() || paused() || frameId !== null) return;
        frameId = requestAnimationFrame(renderFrame);
    }

    function completeImpact(animation) {
        if (!animation || animation.impacted) return;
        animation.impacted = true;
        invalidateBoardShadows();
        const callbacks = animation.impactCallbacks.splice(0);
        callbacks.forEach(callback => queueMicrotask(() => {
            try { callback(); } catch (_error) { /* Presentation callbacks cannot break rendering. */ }
        }));
    }

    function releaseDart(dart) {
        const index = dartModels.indexOf(dart);
        if (index < 0) return;
        scene.remove(dart.group); dartFactory.release(dart.group); dartModels.splice(index, 1);
        invalidateBoardShadows();
        if (replayBoard) replayBoard.darts = replayBoard.darts.filter(entry => entry !== dart);
    }

    function recoverCharacter() {
        try { window.matchCharacter3D?.cancelThrow?.(); } catch (_error) { /* Board flight still recovers below. */ }
        try { window.matchCharacter3D?.dispose?.(); } catch (_error) { /* Presentation is optional. */ }
        const now = suspendedAt ?? performance.now();
        for (const animation of animations) {
            if (!animation.held) continue;
            animation.held = false;
            animation.start = now;
            animation.end = now + animation.flight + animation.settle;
            queueUntil = now + animation.flight + (animation.bouncing ? animation.settle : 0);
        }
        requestRender();
    }

    function paintFrame(showCharacter, size) {
        venueModel?.updateVisibleStations?.(camera);
        if (showCharacter && window.matchCharacter3D?.shouldRender?.()) {
            const left = Math.round(size.x * .54);
            renderer.setScissorTest(true);
            try {
                renderer.setViewport(0, 0, left, size.y);
                renderer.setScissor(0, 0, left, size.y);
                renderer.render(scene, camera);
                try { window.matchCharacter3D.render(renderer, left, size.x - left, size.y); }
                catch (_error) {
                    recoverCharacter();
                    renderer.setViewport(0, 0, size.x, size.y);
                    renderer.setScissor(0, 0, size.x, size.y);
                    renderer.render(scene, camera);
                }
            } finally {
                renderer.setScissorTest(false);
                renderer.setViewport(0, 0, size.x, size.y);
            }
        } else {
            renderer.setScissorTest(false);
            renderer.setViewport(0, 0, size.x, size.y);
            renderer.render(scene, camera);
        }
    }

    function renderFrame(now) {
        frameId = null;
        if (!active() || !visible() || paused()) { updateVisibility(); return; }
        const characterNow = characterVisible();
        const size = renderer.getSize(new THREE.Vector2());
        setCharacterSplit(characterNow, size.x, size.y);
        let characterAnimating = false;
        if (characterNow) {
            try { characterAnimating = window.matchCharacter3D.update(now); }
            catch (_error) { recoverCharacter(); }
        }
        const moving = animations.length > 0 || Boolean(cameraMotion) || characterAnimating;
        if (moving && previousMotionFrame !== null) {
            const interval = now - previousMotionFrame;
            if (interval > 0 && interval < 100) {
                motionFrameMs = motionFrameMs === null ? interval : motionFrameMs * .8 + interval * .2;
            }
        }
        previousMotionFrame = moving ? now : null;
        mobileRenderBudget.sample(now, moving);
        updateCameraMotion(now);
        dartModels.forEach(dart => dart.group.rotation.copy(dart.rotation));
        const movingDarts = animations.length > 0;
        animations = animations.filter(animation => {
            if (animation.held) { animation.dart.group.visible = false; return true; }
            const { dart, start, flight, settle, bouncing } = animation;
            const age = now - start;
            if (age < 0) return true;
            dart.group.visible = true;
            const { collision, plannedRotation, startPoint, impact, contactAt,
                end, controlA, controlB, bounceOrigin } = animation.path;
            if (age < flight) {
                const t = age / flight;
                if (impact && t >= contactAt) {
                    const after = (t - contactAt) / (1 - contactAt);
                    const rest = 1 - after;
                    dart.group.position.copy(impact).multiplyScalar(rest ** 3)
                        .addScaledVector(controlA, 3 * rest * rest * after)
                        .addScaledVector(controlB, 3 * rest * after * after).addScaledVector(end, after ** 3);
                    const turn = Math.sqrt(after);
                    dart.group.rotation.set(plannedRotation.x + (dart.rotation.x - plannedRotation.x) * turn,
                        plannedRotation.y + (dart.rotation.y - plannedRotation.y) * turn,
                        plannedRotation.z + (dart.rotation.z - plannedRotation.z) * turn);
                } else {
                    dart.group.position.copy(startPoint).lerp(impact || end, t / contactAt);
                    dart.group.rotation.copy(plannedRotation);
                }
            } else if (bouncing) {
                completeImpact(animation);
                const t = Math.min(1, (age - flight) / settle);
                const side = collision ? collision.normal[0] : .42;
                dart.group.position.set(bounceOrigin.x + side * .5 * t, bounceOrigin.y + .15 * t - 2.1 * t * t, bounceOrigin.z + .65 * t);
                dart.group.rotation.z = dart.rotation.z + t * 5;
                for (const fallen of animation.droppedDarts) {
                    fallen.group.visible = true;
                    fallen.group.position.set(fallen.x + side * .3 * t, fallen.y - 2.1 * t * t, .008 + .4 * t);
                    fallen.group.rotation.z = fallen.rotation.z + t * 4;
                }
                if (t === 1) {
                    releaseDart(dart); animation.droppedDarts.forEach(releaseDart); return false;
                }
            } else {
                completeImpact(animation);
                dart.group.position.copy(end);
                dart.group.rotation.copy(dart.rotation);
                const t = Math.min(1, (age - flight) / settle);
                dart.group.rotation.x += Math.sin(t * Math.PI * 5) * .07 * (1 - t);
                if (t === 1) return false;
            }
            return true;
        });
        if (replayBoard) replayBoard.liveVisibility.forEach((_visible, group) => { group.visible = false; });
        refreshMovingDartShadows(now, movingDarts);
        try { paintFrame(characterNow, size); frameCount++; }
        catch (_error) { fallback(); return; }
        // Resize only after motion finishes, so a throw never reallocates its
        // framebuffer halfway to the board. Geometry and timing stay intact.
        if (!animations.length && !cameraMotion && mobileRenderBudget.applyPending()) resize();
        if (animations.length || cameraMotion || characterAnimating) requestRender();
        else if (characterNow && characterIdleTimer === null) characterIdleTimer = setTimeout(() => {
            characterIdleTimer = null; requestRender();
        }, 85);
    }

    function clear() {
        animations.forEach(completeImpact);
        if (scene) dartModels.forEach(dart => { scene.remove(dart.group); dartFactory.release(dart.group); });
        dartModels.length = 0; seenDarts = []; animations = []; queueUntil = 0;
        replayBoard = null;
        invalidateBoardShadows();
        requestRender();
    }

    function fallback(reason = 'graphics') {
        if (failed) return;
        window.matchCharacter3D?.cancelThrow?.();
        window.matchCharacter3D?.dispose?.();
        failureReason = reason;
        failed = true; loading = false;
        if (frameId !== null) cancelAnimationFrame(frameId);
        if (characterIdleTimer !== null) clearTimeout(characterIdleTimer);
        characterIdleTimer = null;
        frameId = null;
        clear();
        venueModel?.dispose(); venueModel=null; venueWide=false;
        if (renderer) {
            try { renderer.dispose(); } catch (_error) { /* The context may already be lost. */ }
        }
        resources.forEach(resource => resource.dispose()); resources.clear();
        dartFactory?.dispose(); dartFactory = null; renderer = null; scene = null; camera = null;
        preparedMatch = null; preparedStyles = null; preparedDarts = [];
        boardFace = null; boardBody = null; defaultBoardTexture = null; modBoardTexture = null; skinSource = null; spiderMeshes.length = 0; replayShot = null;
        surroundFace = null; surroundRim = null; modSurroundTexture = null; surroundSkinSource = null; surroundPanels.length = 0; venueSurround = null;
        stage.replaceChildren(); refreshUI(); drawDartboard();
    }

    // Classic scripts work for both file:// launches and HTTP hosting.
    function loadLibrary() {
        return window.dartModel.loadThree(libraryUrl).catch(error => { error.boardViewReason = 'library'; throw error; });
    }

    function ensureScene() {
        if (initialization || failed) return;
        loading = true; refreshUI();
        initialization = loadLibrary().then(library => {
            THREE = library; createScene(); loading = false; restorePending = true;
            refreshUI(); updateVisibility(); drawDartboard();
        }).catch(error => fallback(error.boardViewReason || 'graphics'));
    }

    function sync(darts) {
        if (mode !== '3d' || failed) return false;
        if (!renderer) { if (visible()) ensureScene(); return false; }
        refreshVenue();
        const currentDarts = darts.slice(-3);
        if(venueWide&&currentDarts.length>seenDarts.length)setVenueWide(false);
        // Warm at match/visit setup, never on the critical path of a live throw.
        if (restorePending || currentDarts.length === 0) {
            try { prepareDartLoadouts(); }
            catch (_error) { fallback(); return false; }
        }
        const presentations = matchBoardLayout.presentDarts(currentDarts);
        if (seenDarts.length > currentDarts.length || seenDarts.some((dart, i) => dart !== currentDarts[i])) clear();
        for (let i = seenDarts.length; i < currentDarts.length; i++) {
            const dart = createDart(currentDarts[i], presentations[i]);
            if (!restorePending) enqueue(dart);
        }
        seenDarts = currentDarts.slice(); restorePending = false;
        // Scores are refreshed at impact; rebuilding the full scoreboard here
        // would do the same DOM work once more before the dart has landed.
        requestRender(); return true;
    }

    function bounceOut(result) {
        if (!active() || !visible()) return false;
        if(venueWide)setVenueWide(false);
        const point = result.boardPoint || getDartboardHitPoint(result.bouncedSector, result.bouncedMult, result.bouncedSector, result.bouncedMult, () => .5);
        const side = typeof currentMatch !== 'undefined' && currentMatch?.turn === 'p2' ? 'p2' : 'p1';
        const color = side === 'p2' ? '#ecf0f1' : '#f1c40f';
        const dartStyle = typeof window.getMatchDartLoadout === 'function' ? window.getMatchDartLoadout(side) : null;
        const indices = result.knockedOutDartIndices || [];
        const droppedDarts = dartModels.filter(dart => seenDarts.includes(dart.data) && indices.includes(dart.data.visitDartIndex));
        seenDarts = seenDarts.filter(dart => !indices.includes(dart.visitDartIndex));
        animations = animations.filter(animation => !droppedDarts.includes(animation.dart));
        const dart = createDart({ ...point, color, dartSide: side, ...(dartStyle ? { dartStyle } : {}),
            dartPose: result.dartPose, collision: result.collision });
        enqueue(dart, true, 1, false, droppedDarts); return true;
    }

    function setView(value) {
        if (value !== '2d' && value !== '3d' || value === '3d' && failed) return;
        if (value === '2d') window.matchCharacter3D?.dispose?.();
        mode = value; writePreference('dartsCareer.boardView', mode);
        clear(); restorePending = true;
        refreshUI(); updateVisibility(); drawDartboard();
    }

    function capture() {
        if (!active() || !renderer || !scene || !camera) return null;
        try {
            const size = renderer.getSize(new THREE.Vector2());
            const showCharacter = characterVisible();
            setCharacterSplit(showCharacter, size.x, size.y);
            paintFrame(showCharacter, size);
            return renderer.domElement.toDataURL('image/jpeg', .9);
        } catch (_error) { return null; }
    }

    function replayLastDart(slowMotion = 2.1) {
        if (!active() || !visible() || !dartModels.length) return false;
        stopReplay();
        const dart = [...dartModels].reverse().find(model => seenDarts.includes(model.data));
        if (!dart) return false;
        animations = animations.filter(animation => animation.dart !== dart);
        queueUntil = performance.now();
        enqueue(dart, false, Math.max(1, Number(slowMotion) || 1), true);
        return true;
    }

    function replayThrow(data, slowMotion = 2.1) {
        const point = data?.boardPoint;
        if (!active() || !visible() || !point || !Number.isFinite(Number(point.x)) || !Number.isFinite(Number(point.y))) return false;
        stopReplay();
        if (Array.isArray(data.replayBoardDarts)) {
            const snapshot = data.replayBoardDarts;
            const presentations = matchBoardLayout.presentDarts(snapshot);
            const liveVisibility = new Map(dartModels.map(dart => [dart.group, dart.group.visible]));
            liveVisibility.forEach((_visible, group) => { group.visible = false; });
            replayBoard = { liveVisibility, darts: snapshot.map((entry, index) => createDart(entry, presentations[index])) };
        }
        const side = data.side === 'p2' ? 'p2' : 'p1';
        const color = side === 'p2' ? '#ecf0f1' : '#f1c40f';
        const dartStyle = typeof window.getMatchDartLoadout === 'function' ? window.getMatchDartLoadout(side) : null;
        const dart = createDart({ x: Number(point.x), y: Number(point.y), color, dartSide: side,
            ...(dartStyle ? { dartStyle } : {}), ...(data.dartPose ? { dartPose: data.dartPose } : {}),
            ...(data.collision ? { collision: data.collision } : {}),
            ...(data.robinHood ? { robinHood: true } : {}) });
        dart.replay = true;
        const droppedDarts = replayBoard?.darts.filter(entry => data.knockedOutDartIndices?.includes(entry.data.visitDartIndex)) || [];
        enqueue(dart, Boolean(data.bounced), Math.max(1, Number(slowMotion) || 1), true, droppedDarts);
        return true;
    }

    function stopReplay() {
        let stopped = false;
        animations = animations.filter(animation => {
            if (!animation.replay) return true;
            if (animation.bouncing || !seenDarts.includes(animation.dart.data)) {
                releaseDart(animation.dart);
                animation.droppedDarts.forEach(releaseDart);
            } else {
                animation.dart.group.visible = true;
                animation.dart.group.position.set(animation.dart.x, animation.dart.y, .008);
                animation.dart.group.rotation.copy(animation.dart.rotation);
            }
            stopped = true; return false;
        });
        // A completed replay still owns its temporary dart until the replay ends.
        // Remove it before restoring live darts, otherwise overlapping models flicker.
        dartModels.filter(dart => dart.replay).forEach(dart => {
            releaseDart(dart); stopped = true;
        });
        if (replayBoard) {
            replayBoard.darts.forEach(dart => {
                releaseDart(dart);
            });
            replayBoard.liveVisibility.forEach((wasVisible, group) => { group.visible = wasVisible; });
            replayBoard = null; stopped = true;
        }
        if (stopped) {
            queueUntil = performance.now();
            invalidateBoardShadows();
            requestRender();
        }
        return stopped;
    }

    window.matchBoard3D = {
        sync, clear, bounceOut, setView, setVenueWide,
        refreshVenueScore(data){refreshVenue(data);},
        prepareCharacterThrow(side) {
            if (!active() || !visible() || !matchScreen.classList.contains('match-tv-mode')
                || typeof shouldAnimateDartFlight === 'function' && !shouldAnimateDartFlight(reducedMotion.matches)) return false;
            if (!characterVisible()) return false;
            try { return window.matchCharacter3D.reserveThrow(currentMatch, side); }
            catch (_error) { recoverCharacter(); return false; }
        },
        refreshLayout() { resize(); updateCamera(); },
        refreshPlayback: updateVisibility,
        focusTarget(sector, mult = 1) { return active() && animateCamera({ sector, mult }); },
        clearFocus() { return active() && animateCamera(null, 620); },
        capture, replayLastDart, replayThrow, stopReplay, setReplayShot, endReplayCamera,
        onNextImpact(callback) {
            if (typeof callback !== 'function' || !active() || !visible()) return false;
            const animation = [...animations].reverse().find(item => !item.replay && !item.impacted);
            if (!animation) return false;
            animation.impactCallbacks.push(callback);
            requestRender();
            return true;
        },
        animationDelay(baseDelay) {
            if (!active() || !visible()) return baseDelay;
            const speed = spectatorSpeed();
            const now = suspendedAt ?? performance.now();
            const remaining = Math.max(0, ...animations.map(animation => animation.end - now));
            const hold = typeof shouldAnimateDartFlight === 'function' && !shouldAnimateDartFlight(reducedMotion.matches)
                ? 0 : 350 / speed;
            // The spectator scheduler subsequently divides the base delay by its speed.
            return Math.max(baseDelay, Math.ceil((remaining + hold) * speed));
        },
        getState() {
            return { mode: active() ? '3d' : '2d', camera: cameraView, loading, failed, failureReason,
                venueWide, venue:venueModel?.getState()||null,
                dartFlightMotion: typeof getDartFlightMotionPreference === 'function' ? getDartFlightMotionPreference() : 'enabled',
                systemReducedMotion: reducedMotion.matches,
                cameraPosition: camera?.position.toArray(), cameraFocus: cameraFocus ? { ...cameraFocus } : null,
                replayCamera: replayShot ? { name: replayShot.name, target: { ...replayShot.target } } : null,
                cameraMoving: Boolean(cameraMotion), rings: matchBoardLayout.radii,
                darts: seenDarts.length, animations: animations.length, transientDarts: dartModels.length - seenDarts.length,
                replayBoard: replayBoard ? replayBoard.darts.map(dart => ({
                    point: { x: dart.data.x, y: dart.data.y }, visible: dart.group.visible,
                    renderedPosition: dart.group.position.toArray(), renderedPose: dart.group.rotation.toArray().slice(0, 3)
                })) : null,
                frames: frameCount, animationFps: motionFrameMs ? Math.round(1000 / motionFrameMs) : null,
                pixelRatio: renderer?.getPixelRatio(), drawCalls: renderer?.info.render.calls,
                renderQuality: mobileRenderBudget.getState(),
                triangles: renderer?.info.render.triangles,
                geometries: renderer?.info.memory.geometries, textures: renderer?.info.memory.textures,
                boardSkin: skinSource ? window.matchBoardSkin.getState().name : null, boardSurfaceZ: boardFace?.position.z,
                surroundSkin: surroundSkinSource ? window.matchSurroundSkin.getState().name : null,
                surroundColor: venueSurround?.body.material.color.getHexString(),
                boardTextureSize: boardFace?.material.map?.image.width,
                surroundTextureSize: modSurroundTexture?.image.width || null,
                venueShadows: venueKeyLight?.castShadow,
                boardScreenDiameter: camera && renderer ? Math.abs(new THREE.Vector3(0,170/130,.003).project(camera).y-new THREE.Vector3(0,-170/130,.003).project(camera).y)*renderer.getSize(new THREE.Vector2()).y/2 : null,
                spider: { source: skinSource ? 'photographic' : 'generated', generated: spiderMeshes.length,
                    generatedVisible: spiderMeshes.filter(mesh => mesh.visible).length, ...spiderDetail },
                viewport: renderer ? renderer.getSize(new THREE.Vector2()).toArray() : null,
                dartDetails: dartModels.filter(dart => seenDarts.includes(dart.data)).map(dart => ({
                    tipLength: dart.group.userData.dimensions.tipLength * window.dartModel.scale, tilt: dart.rotation.x, point: { x: dart.data.x, y: dart.data.y },
                    appearance: { ...dart.appearance },
                    geometry: { ...dart.group.userData.dimensions, shaftRadius: dart.group.userData.dimensions.shaftRadius * window.dartModel.scale, barrelRadius: dart.group.userData.dimensions.barrelRadius * window.dartModel.scale },
                    displayPoint: { x: 170 + dart.x * 130, y: 170 - dart.y * 130 },
                    visible: dart.group.visible,
                    pose: { x: dart.rotation.x, y: dart.rotation.y, z: dart.rotation.z }, collision: dart.data.collision || null,
                    renderedPosition: dart.group.position.toArray(), renderedPose: dart.group.rotation.toArray().slice(0, 3),
                    renderedTipPosition: dart.group.children[0].getWorldPosition(new THREE.Vector3()).toArray(),
                    tailDirection: new THREE.Vector3(0, 0, 1).applyEuler(dart.rotation).toArray()
                })) };
        }
    };
    window.getMatchBoardAnimationDelay = delay => window.matchBoard3D.animationDelay(delay);
    window.refreshMatchBoardViewTranslations = refreshUI;
    window.addEventListener('match-venue-change',refreshVenue);
    window.addEventListener('dartboard-skin-change', refreshSkin);
    window.addEventListener('surround-skin-change', refreshSurroundSkin);
    buttons.two.addEventListener('click', () => setView('2d'));
    buttons.three.addEventListener('click', () => setView('3d'));
    buttons.camera.addEventListener('click', () => {
        cameraView = cameraView === 'side' ? 'front' : 'side';
        writePreference('dartsCareer.boardCamera', cameraView); updateCamera(); refreshUI();
    });
    new MutationObserver(() => {
        const television = matchScreen.classList.contains('match-tv-mode');
        if (!television || !visible()) window.matchCharacter3D?.dispose?.();
        if (cameraTvLayout !== television) {
            cameraTvLayout = television;
            updateCamera();
        }
        updateVisibility();
        if (visible()) drawDartboard();
    }).observe(matchScreen, { attributes: true, attributeFilter: ['class'] });
    if (typeof ResizeObserver === 'function') new ResizeObserver(resize).observe(stage);
    document.addEventListener('visibilitychange', updateVisibility);
    document.addEventListener('click', event => {
        if (event.target.closest('.spectator-speed-controls')) updateVisibility();
    });
    window.addEventListener('resize', resize);
    window.addEventListener('match-layout-settings-change', () => { resize(); updateCamera(); });
    window.addEventListener('match-character-3d-toggle', () => { resize(); updateCamera(); requestRender(); });
    window.addEventListener('match-character-3d-render', requestRender);
    refreshUI();
})();
