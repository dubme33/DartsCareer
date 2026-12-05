
       // --- 1. ZMIENNE GLOBALNE I FLAGI ---
        const worldRegions = {
            "Europa": {
                "Albania": "al", "Andora": "ad", "Anglia": "gb-eng", "Austria": "at", "Belgia": "be",
                "Białoruś": "by", "Bośnia i Hercegowina": "ba", "Bułgaria": "bg", "Chorwacja": "hr",
                "Czarnogóra": "me", "Czechy": "cz", "Cypr": "cy", "Dania": "dk", "Estonia": "ee", "Gibraltar": "gi",
                "Finlandia": "fi", "Francja": "fr", "Grecja": "gr", "Hiszpania": "es", "Holandia": "nl",
                "Irlandia": "ie", "Irlandia Północna": "gb-nir", "Islandia": "is", "Kosowo": "xk",
                "Liechtenstein": "li", "Litwa": "lt", "Luksemburg": "lu", "Łotwa": "lv", 
                "Macedonia Północna": "mk", "Malta": "mt", "Mołdawia": "md", "Monako": "mc", 
                "Niemcy": "de", "Norwegia": "no", "Polska": "pl", "Portugalia": "pt", "Rosja": "ru",
                "Rumunia": "ro", "San Marino": "sm", "Serbia": "rs", "Słowacja": "sk", 
                "Słowenia": "si", "Szkocja": "gb-sct", "Szwajcaria": "ch", "Szwecja": "se", 
                "Walia": "gb-wls", "Wielka Brytania": "gb", "Watykan": "va", "Węgry": "hu", "Włochy": "it",
                "Wyspy Owcze": "fo", "Ukraina": "ua"
            },
            "Ameryka Północna": {
                "Antigua i Barbuda": "ag", "Bahamy": "bs", "Barbados": "bb", "Belize": "bz", 
                "Dominika": "dm", "Dominikana": "do", "Grenada": "gd", "Gwatemala": "gt", 
                "Haiti": "ht", "Honduras": "hn", "Jamajka": "jm", "Kanada": "ca", "Kostaryka": "cr", 
                "Kuba": "cu", "Meksyk": "mx", "Nikaragua": "ni", "Panama": "pa", "Portoryko": "pr", 
                "Saint Kitts i Nevis": "kn", "Saint Lucia": "lc", "Saint Vincent i Grenadyny": "vc", 
                "Salwador": "sv", "Trynidad i Tobago": "tt", "USA": "us"
            },
            "Ameryka Południowa": {
                "Argentyna": "ar", "Boliwia": "bo", "Brazylia": "br", "Chile": "cl", "Ekwador": "ec", 
                "Gujana": "gy", "Kolumbia": "co", "Paragwaj": "py", "Peru": "pe", "Surinam": "sr", 
                "Urugwaj": "uy", "Wenezuela": "ve"
            },
            "Azja": {
                "Afganistan": "af", "Arabia Saudyjska": "sa", "Armenia": "am", "Azerbejdżan": "az", 
                "Bahrajn": "bh", "Bangladesz": "bd", "Bhutan": "bt", "Brunei": "bn", "Chiny": "cn", 
                "Filipiny": "ph", "Gruzja": "ge", "Hongkong": "hk", "Indie": "in", "Indonezja": "id", 
                "Irak": "iq", "Iran": "ir", "Izrael": "il", "Japonia": "jp", "Jemen": "ye", 
                "Jordania": "jo", "Kambodża": "kh", "Katar": "qa", "Kazachstan": "kz", "Kirgistan": "kg", 
                "Korea Południowa": "kr", "Korea Północna": "kp", "Kuwejt": "kw", "Laos": "la", 
                "Liban": "lb", "Makau": "mo", "Malediwy": "mv", "Malezja": "my", "Mjanma": "mm", "Mongolia": "mn",
                "Nepal": "np", "Oman": "om", "Pakistan": "pk", "Palestyna": "ps", "Singapur": "sg", "Sri Lanka": "lk", 
                "Syria": "sy", "Tadżykistan": "tj", "Tajlandia": "th", "Tajwan": "tw", 
                "Timor Wschodni": "tl", "Turcja": "tr", "Turkmenistan": "tm", "Uzbekistan": "uz", 
                "Wietnam": "vn", "Zjednoczone Emiraty Arabskie": "ae"
            },
            "Afryka": {
                "Algieria": "dz", "Angola": "ao", "Benin": "bj", "Botswana": "bw", "Burkina Faso": "bf", 
                "Burundi": "bi", "Czad": "td", "Demokratyczna Republika Konga": "cd", "Dżibuti": "dj", 
                "Egipt": "eg", "Erytrea": "er", "Eswatini": "sz", "Etiopia": "et", "Gabon": "ga", 
                "Gambia": "gm", "Ghana": "gh", "Gwinea": "gn", "Gwinea Bissau": "gw", "Gwinea Równikowa": "gq", 
                "Kamerun": "cm", "Kenia": "ke", "Komory": "km", "Kongo": "cg", "Lesotho": "ls", 
                "Liberia": "lr", "Libia": "ly", "Madagaskar": "mg", "Malawi": "mw", "Mali": "ml", 
                "Maroko": "ma", "Mauretania": "mr", "Mauritius": "mu", "Mozambik": "mz", "Namibia": "na", 
                "Niger": "ne", "Nigeria": "ng", "Republika Środkowoafrykańska": "cf", 
                "Republika Zielonego Przylądka": "cv", "RPA": "za", "Rwanda": "rw", "Senegal": "sn", 
                "Seszele": "sc", "Sierra Leone": "sl", "Somalia": "so", "Sudan": "sd", "Sudan Południowy": "ss", 
                "Tanzania": "tz", "Togo": "tg", "Tunezja": "tn", "Uganda": "ug", "Wybrzeże Kości Słoniowej": "ci", 
                "Wyspy Świętego Tomasza i Książęca": "st", "Zambia": "zm", "Zimbabwe": "zw"
            },
            "Australia i Oceania": {
                "Australia": "au", "Fidżi": "fj", "Kiribati": "ki", "Mikronezja": "fm", "Nauru": "nr", 
                "Nowa Zelandia": "nz", "Palau": "pw", "Papua-Nowa Gwinea": "pg", "Samoa": "ws", 
                "Tonga": "to", "Tuvalu": "tv", "Vanuatu": "vu", "Wyspy Marshalla": "mh", "Wyspy Salomona": "sb"
            }
        };

        // Automatycznie "spłaszczamy" podzielony słownik do starego formatu, 
        // aby cała reszta gry (zdjęcia przy wyniku, hub, tabele PDC) nadal działała bezbłędnie!
        const flags = {};
        Object.values(worldRegions).forEach(region => Object.assign(flags, region));
        const countries = Object.keys(flags);

        // Niezmienny wzorzec bazowej listy. Umożliwia bezpieczne dopisywanie nowych
        // zawodników do istniejących zapisów kariery po aktualizacji gry.
        const defaultPdcPlayerTemplates = pdcPlayers
            .filter(candidate => typeof getPermanentPlayerDefinition !== 'function' || !getPermanentPlayerDefinition(candidate))
            .map(candidate => ({ ...candidate }));
        
        function getFlagImg(country) {
            if(!flags[country]) return "";
            return `<img src="https://flagcdn.com/w20/${flags[country]}.png" alt="${escapeHtml(country)}" style="vertical-align: middle; margin-right: 5px;">`;
        }

        // Dane gracza mogą pochodzić z zapisu lub moda. Nazwa jest wyłącznie etykietą,
        // a stałe ID odpowiada za poprawne rozpoznawanie zawodnika w drabinkach i rankingach.
        function escapeHtml(value) {
            return String(value ?? '').replace(/[&<>"']/g, char => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
            })[char]);
        }

        function sanitizeEmailHtml(value) {
            const template = document.createElement('template');
            template.innerHTML = String(value ?? '');
            const allowedTags = new Set(['STRONG', 'B', 'BR', 'SPAN']);
            template.content.querySelectorAll('*').forEach(element => {
                if (!allowedTags.has(element.tagName)) {
                    element.replaceWith(document.createTextNode(element.textContent || ''));
                } else {
                    [...element.attributes].forEach(attribute => element.removeAttribute(attribute.name));
                }
            });
            return template.innerHTML;
        }

        function createEntityId(prefix = 'player') {
            if (globalThis.crypto && typeof globalThis.crypto.randomUUID === 'function') {
                return `${prefix}-${globalThis.crypto.randomUUID()}`;
            }
            return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 11)}`;
        }

        function normalizePlayerIds(players, currentPlayer) {
            if (typeof ensureAiDevelopmentWorldSeed === 'function') ensureAiDevelopmentWorldSeed(currentPlayer);
            const seenIds = new Set();
            const assignId = (candidate, prefix) => {
                if (!candidate || candidate.isBye) return;
                if (typeof initializePlayerNickname === 'function') initializePlayerNickname(candidate);
                if (candidate !== currentPlayer && typeof prepareAiDevelopmentIdentity === 'function') prepareAiDevelopmentIdentity(candidate);
                if (typeof candidate.id !== 'string' || !candidate.id.trim() || seenIds.has(candidate.id)) {
                    candidate.id = createEntityId(prefix);
                }
                seenIds.add(candidate.id);
            };

            if (Array.isArray(players)) players.forEach(p => assignId(p, 'ai'));
            assignId(currentPlayer, 'player');
        }

        function getPlayerAge(candidate, referenceDate = currentDate) {
            const date = referenceDate instanceof Date ? referenceDate : new Date(referenceDate);
            const birthYear = (typeof getWomensAgeBirthContext === 'function'
                ? getWomensAgeBirthContext(candidate, date) : candidate)?.birthYear;

            if (!Number.isInteger(birthYear) || Number.isNaN(date.getTime())) return null;
            if (candidate?.birthDateSource === 'project-confirmed') {
                const birth = /^(\d{4})-(\d{2})-(\d{2})$/.exec(candidate.birthDate || '');
                if (birth && Number(birth[1]) === birthYear) {
                    return date.getFullYear() - birthYear - Number(date.getMonth() + 1 < Number(birth[2])
                        || date.getMonth() + 1 === Number(birth[2]) && date.getDate() < Number(birth[3]));
                }
            }
            return date.getFullYear() - birthYear;
        }

        const AGE_DEVELOPMENT_PROFILES = Object.freeze({
            // Lekka premia za rozwój młodych AI; słabe wyniki nadal obniżają OVR.
            young: {
                growthMultiplier: 1.3,
                declineMultiplier: 1.15,
                seasonGrowthMultiplier: 1.15,
                // Zachowujemy dotychczasowe tempo kariery gracza. Ta korekta
                // dotyczy inflacji w puli AI, a nie jego treningu i rozwoju.
                careerGrowthMultiplier: 1.25,
                careerDeclineMultiplier: 0.8
            },
            prime: { growthMultiplier: 1, declineMultiplier: 1 },
            // Wyniki weteranów nadal zmieniają ich poziom, ale w obie strony
            // jednakowo wolniej. Dzięki temu sam bilans meczów nie tworzy
            // dodatkowej, ukrytej kary wieku ponad coroczny regres.
            veteran: { growthMultiplier: 0.9, declineMultiplier: 0.9 }
        });

        function getAgeDevelopmentProfile(candidate, referenceDate = currentDate) {
            const knownAge = getPlayerAge(candidate, referenceDate);
            const age = knownAge ?? (typeof getAiLifecycleAge === 'function' && !isCurrentPlayer(candidate)
                ? getAiLifecycleAge(candidate, referenceDate) : null);
            if (!Number.isInteger(age)) return AGE_DEVELOPMENT_PROFILES.prime;
            if (age < 25) return AGE_DEVELOPMENT_PROFILES.young;
            if (age >= 44) return AGE_DEVELOPMENT_PROFILES.veteran;
            return AGE_DEVELOPMENT_PROFILES.prime;
        }

        function limitLowOverallDecline(rating, change) {
            if (!Number.isFinite(rating) || !Number.isFinite(change) || change >= 0) return change;
            // Pełny spadek do 65 OVR; tylko część poniżej progu maleje o połowę.
            const fullDecline = Math.min(-change, Math.max(0, rating - 65));
            return -fullDecline - (-change - fullDecline) * 0.5;
        }

        function scalePlayerDevelopmentChange(candidate, change, referenceDate = currentDate) {
            const numericChange = Number(change);
            if (!Number.isFinite(numericChange) || numericChange === 0) return 0;
            const profile = getAgeDevelopmentProfile(candidate, referenceDate);
            const isCareerPlayer = typeof isCurrentPlayer === 'function' && isCurrentPlayer(candidate);
            const growthMultiplier = isCareerPlayer && Number.isFinite(profile.careerGrowthMultiplier)
                ? profile.careerGrowthMultiplier
                : profile.growthMultiplier;
            const declineMultiplier = isCareerPlayer && Number.isFinite(profile.careerDeclineMultiplier)
                ? profile.careerDeclineMultiplier
                : profile.declineMultiplier;
            const difficultyMultiplier = isCareerPlayer && typeof getCareerDifficultyDevelopmentMultiplier === 'function'
                ? getCareerDifficultyDevelopmentMultiplier(candidate, numericChange)
                : 1;
            if (numericChange > 0) return numericChange * growthMultiplier * difficultyMultiplier;
            const rating = Number(isCareerPlayer ? candidate?.overall ?? candidate?.ovr
                : candidate?.baseOvr ?? candidate?.ovr ?? candidate?.overall);
            return limitLowOverallDecline(rating, numericChange * declineMultiplier * difficultyMultiplier);
        }

        function samePlayer(first, second) {
            return Boolean(first && second && first.id && second.id && first.id === second.id);
        }

        const playerNameAliases = Object.freeze({
            // W starszych zapisach nazwisko Sebastiana Białeckiego było zapisane z literówką.
            'sebastian bielicki': 'sebastian bialecki',
            // Kopie dodane dawniej do regionalnych składów reprezentacji.
            'cor dekar': 'cor deckers',
            'jim longe': 'jimmy longley',
            'oscar lucasi': 'oscar lukas',
            'viktor tingren': 'victor tingstrom',
            'adam leeke': 'adam leak'
        });

        // Cache strings, not player objects: edits and save imports remain visible immediately.
        const playerIdentityPartCache = new Map();
        function normalizePlayerIdentityPart(value) {
            const text = String(value || '');
            const cached = playerIdentityPartCache.get(text);
            if (cached !== undefined) return cached;
            const normalized = text
                .trim()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/ł/gi, 'l')
                .replace(/\s+/g, ' ')
                .toLocaleLowerCase('pl');
            if (text.length <= 256) {
                if (playerIdentityPartCache.size >= 8192) playerIdentityPartCache.delete(playerIdentityPartCache.keys().next().value);
                playerIdentityPartCache.set(text, normalized);
            }
            return normalized;
        }

        function getCanonicalPlayerIdentityKey(candidate) {
            if (!candidate || candidate.isBye) return '';
            // Mod może podmienić nazwę wyświetlaną, zachowując sourceName jako
            // stabilne powiązanie z zawodnikiem z bazy podstawowej.
            const rawName = normalizePlayerIdentityPart(candidate.sourceName || candidate.name);
            const name = playerNameAliases[rawName] || rawName;
            const country = normalizePlayerIdentityPart(candidate.country);
            return name && country ? `${name}|${country}` : '';
        }

        function isCareerPlayerDuplicate(candidate, careerPlayer = player) {
            if (!candidate || !careerPlayer || candidate.isBye || careerPlayer.isBye) return false;
            if (samePlayer(candidate, careerPlayer)) return true;
            const candidateKey = getCanonicalPlayerIdentityKey(candidate);
            const careerKey = getCanonicalPlayerIdentityKey(careerPlayer);
            return Boolean(candidateKey && careerKey && candidateKey === careerKey);
        }

        function removeCareerPlayerFromAiPool() {
            if (!Array.isArray(pdcPlayers) || !player) return 0;
            const initialCount = pdcPlayers.length;
            const remainingPlayers = pdcPlayers.filter(candidate => !isCareerPlayerDuplicate(candidate));
            if (remainingPlayers.length !== initialCount) {
                pdcPlayers.splice(0, pdcPlayers.length, ...remainingPlayers);
            }
            return initialCount - remainingPlayers.length;
        }

        function repairCareerTournamentBracket(bracket) {
            if (!Array.isArray(bracket)) return bracket;

            let careerPlayerIncluded = false;
            return bracket.map(candidate => {
                if (!isCareerPlayerDuplicate(candidate)) return candidate;
                if (!careerPlayerIncluded) {
                    careerPlayerIncluded = true;
                    return player;
                }
                return { name: '(BYE)', isBye: true, country: 'Brak', ovr: 0, overall: 0 };
            });
        }

        function isCurrentPlayer(candidate) {
            // ID jest podstawowym identyfikatorem, ale stare zapisy mogły mieć
            // własny wpis kariery i wpis AI tej samej osoby pod różnymi ID.
            return isCareerPlayerDuplicate(candidate);
        }

        function renderOpponentOptions() {
            const opponentSelect = document.getElementById('opponent-select');
            if (!opponentSelect || typeof pdcPlayers === 'undefined') return;

            opponentSelect.replaceChildren();
            pdcPlayers.forEach((candidate, index) => {
                if (typeof isPlayerInjured === 'function' && isPlayerInjured(candidate)) return;
                const option = document.createElement('option');
                option.value = index;
                option.textContent = `${candidate.name} (OVR: ${getDisplayedOvr(candidate)})`;
                opponentSelect.appendChild(option);
            });
        }

        function getCareerStartPlayers() {
            if (typeof pdcPlayers === 'undefined') return [];
            // Ta sama historia nagród i data co w głównym rankingu gry.
            // W trwającej karierze uwzględniamy też gracza przy ochronie Top 64.
            if (typeof refreshMainOrderOfMerit === 'function') {
                const rankedPlayers = typeof player !== 'undefined' && player?.name
                    ? [...pdcPlayers, player] : pdcPlayers;
                refreshMainOrderOfMerit(rankedPlayers, currentDate);
            }
            return pdcPlayers
                .filter(candidate => candidate && !candidate.isBye)
                .slice()
                .sort((first, second) => (Number(second.prizeMoney) || 0) - (Number(first.prizeMoney) || 0));
        }

        function getCareerStartPlayerStats(candidate) {
            const asNumber = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
            // Forma AI jest tymczasowa i nie może stać się trwałym OVR gracza.
            // Lista, podgląd i utworzona kariera korzystają z tych samych ocen.
            const overall = Math.round(asNumber(candidate.baseOvr ?? candidate.ovr ?? candidate.overall, 55));
            return {
                overall,
                scoring: Math.round(asNumber(candidate.baseScoring ?? candidate.scoring, overall)),
                doubles: Math.round(asNumber(candidate.baseDoubles ?? candidate.doubles, overall)),
                prizeMoney: asNumber(candidate.prizeMoney, 0),
                proTourPrizeMoney: asNumber(candidate.proTourPrizeMoney, 0),
                pcPrizeMoney: asNumber(candidate.pcPrizeMoney, 0),
                europeanTourPrizeMoney: asNumber(candidate.europeanTourPrizeMoney, 0)
            };
        }

        function renderCareerPlayerOptions() {
            const select = document.getElementById('existing-player-select');
            if (!select) return;

            const previousValue = select.value;
            const candidates = getCareerStartPlayers();
            select.replaceChildren();

            if (candidates.length === 0) {
                const option = document.createElement('option');
                option.value = '';
                option.textContent = trCareerStart('empty');
                select.appendChild(option);
                select.disabled = true;
            } else {
                candidates.forEach((candidate, index) => {
                    const stats = getCareerStartPlayerStats(candidate);
                    const option = document.createElement('option');
                    option.value = candidate.id;
                    option.textContent = `${candidate.name} — ${t(candidate.country)} · OVR ${stats.overall} · OOM #${index + 1} · £${stats.prizeMoney.toLocaleString('en-GB')}`;
                    select.appendChild(option);
                });
                select.disabled = false;
                if (candidates.some(candidate => candidate.id === previousValue)) select.value = previousValue;
            }

            updateExistingPlayerPreview(candidates);
        }

        function updateExistingPlayerPreview(candidates = null) {
            const select = document.getElementById('existing-player-select');
            const preview = document.getElementById('existing-player-preview');
            if (!select || !preview) return;

            const availablePlayers = Array.isArray(candidates) ? candidates : getCareerStartPlayers();
            const candidate = availablePlayers.find(item => item && item.id === select.value);
            if (typeof refreshCareerWorkUI === 'function') refreshCareerWorkUI();
            if (!candidate) {
                preview.textContent = trCareerStart('empty');
                return;
            }

            const stats = getCareerStartPlayerStats(candidate);
            const rank = availablePlayers.findIndex(item => item.id === candidate.id) + 1;
            preview.textContent = trCareerStart('preview', {
                country: t(candidate.country),
                ovr: stats.overall,
                rank,
                prize: stats.prizeMoney.toLocaleString('en-GB')
            });
        }

        // Lewa kolumna ekranu startowego kończy się równo z formularzem po prawej.
        // Nadmiar wpisów pozostaje dostępny przez przewijanie wewnątrz changeloga.
        function syncStartScreenChangelogHeight() {
            const changelog = document.querySelector('.changelog-box');
            const form = document.querySelector('.create-form-wrapper');
            if (!changelog || !form) return;

            if (window.matchMedia('(max-width: 900px)').matches) {
                changelog.style.height = '';
                changelog.style.maxHeight = '';
                return;
            }

            const formHeight = Math.ceil(form.getBoundingClientRect().height);
            if (formHeight > 0) {
                changelog.style.height = `${formHeight}px`;
                changelog.style.maxHeight = `${formHeight}px`;
            }
        }

        function setupStartScreenLayoutSync() {
            const form = document.querySelector('.create-form-wrapper');
            if (!form) return;

            syncStartScreenChangelogHeight();
            window.addEventListener('resize', syncStartScreenChangelogHeight);

            if (typeof ResizeObserver === 'function') {
                const observer = new ResizeObserver(syncStartScreenChangelogHeight);
                observer.observe(form);
            }
        }

        let player = {};
        let currentMatch = null;
        let drawnDarts = [];
        let currentTurnScore = 0;
        let currentDate = new Date(2026, 0, 1);
        let emails = [];
        let unreadMailsCount = 0;
        let activeTournament = null;
        let gdlTable = []; // Przechowuje statystyki Global Darts League
        let currentWalkonAudio = null; 
        let crowdAudio = null;         
        let postMatchAudio = null;     
        let oppAudio = null;           // Muzyka rywala
        let walkonTimeout = null;      // Zegar muzyki
        let walkonInterval = null;     // Zegar ściszania
        let isWalkonSkipped = false;   // Flaga pomijania
        let globalVolume = 1.0;
        let isSkippingTournament = false;

        function changeVolume(val) {
            globalVolume = parseFloat(val);
            window.matchVenue?.refresh?.();
            if (typeof window !== 'undefined' && window.matchCrowd) window.matchCrowd.setVolume();
            else if (crowdAudio) crowdAudio.volume = 0.08 * globalVolume;
            if (postMatchAudio) postMatchAudio.volume = 0.5 * globalVolume;
            if (currentWalkonAudio) currentWalkonAudio.volume = 0.6 * globalVolume;
            if (oppAudio) oppAudio.volume = 0.6 * globalVolume;
        }
        
        const dartboardOrder = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];

        // --- 2. INICJALIZACJA GRY ---
        window.onload = async function() {
    changeLanguage('en'); // <--- DODAJ TĘ LINIJKĘ TUTAJ

    if (typeof waitForPersistedModRestore === 'function') {
        await waitForPersistedModRestore();
    }

    if(typeof pdcPlayers !== 'undefined') {
        normalizePlayerIds(pdcPlayers, player);
        initPlayersForm();
    }
    updateDateDisplay();

    renderNationalityDropdown();

            const aimSector = document.getElementById('aim-sector');
            const sectorNumbers = document.getElementById('aim-sector-numbers');
            if (sectorNumbers) {
                sectorNumbers.innerHTML = Array.from({ length: 20 }, (_, index) => {
                    const sector = 20 - index;
                    return `<button type="button" class="aim-sector-btn" data-sector="${sector}" aria-pressed="false">${sector}</button>`;
                }).join('');
            }

            const aimMultiplier = document.getElementById('aim-multiplier');
            if (aimSector && aimMultiplier) {
                const sectorButtons = document.querySelectorAll('.aim-sector-btn');
                const multiplierButtons = document.querySelectorAll('.aim-multiplier-btn');
                const quickThrowButtons = document.querySelectorAll('.tv-quick-throw-btn');
                const throwButton = document.getElementById('throw-btn');
                let wasAimingAtBull = false;
                const updateAimButtons = () => {
                    const bullMultiplier = aimSector.value === '25' ? '1' : aimSector.value === '50' ? '2' : null;
                    if (bullMultiplier) aimMultiplier.value = bullMultiplier;
                    else if (wasAimingAtBull) aimMultiplier.value = '3';
                    wasAimingAtBull = Boolean(bullMultiplier);
                    sectorButtons.forEach(button => {
                        const isSelected = button.dataset.sector === aimSector.value;
                        button.classList.toggle('active', isSelected);
                        button.setAttribute('aria-pressed', String(isSelected));
                    });
                    multiplierButtons.forEach(button => {
                        const isSelected = button.dataset.multiplier === aimMultiplier.value;
                        button.classList.toggle('active', isSelected);
                        button.setAttribute('aria-pressed', String(isSelected));
                        button.disabled = Boolean(bullMultiplier) && !isSelected;
                    });
                };
                sectorButtons.forEach(button => {
                    button.addEventListener('click', () => {
                        aimSector.value = button.dataset.sector;
                        updateAimButtons();
                    });
                });
                multiplierButtons.forEach(button => {
                    button.addEventListener('click', () => {
                        aimMultiplier.value = button.dataset.multiplier;
                        updateAimButtons();
                    });
                });
                aimSector.addEventListener('change', updateAimButtons);
                quickThrowButtons.forEach(button => {
                    button.addEventListener('click', () => {
                        if (!currentMatch || throwButton.disabled || currentMatch.isTurnLocked
                            || currentMatch.isDartInFlight) return;
                        aimSector.value = button.dataset.sector;
                        aimMultiplier.value = button.dataset.multiplier;
                        // An explicit shortcut must retain its multiplier when leaving bull.
                        wasAimingAtBull = false;
                        updateAimButtons();
                        playerThrow();
                    });
                });
                const updateQuickThrowButtons = () => {
                    quickThrowButtons.forEach(button => { button.disabled = throwButton.disabled; });
                };
                new MutationObserver(updateQuickThrowButtons)
                    .observe(throwButton, { attributes: true, attributeFilter: ['disabled'] });
                updateQuickThrowButtons();
                updateAimButtons();
            }

            renderFavoriteDoubleOptions();
            
            renderOpponentOptions();
            requestAnimationFrame(setupStartScreenLayoutSync);
        };

        function getFavoriteDoubleSelectValues(prefix = '') {
            return ['favorite-double', 'favorite-double-second', 'favorite-double-third'].map(id => {
                const value = document.getElementById(`${prefix}${id}`)?.value;
                return value ? Number(value) : null;
            });
        }

        function updateFavoriteDoubleChoices(prefix = '') {
            const values = getFavoriteDoubleSelectValues(prefix);
            ['favorite-double', 'favorite-double-second', 'favorite-double-third'].forEach((id, index) => {
                const select = document.getElementById(`${prefix}${id}`);
                if (!select) return;
                const duplicate = values[index] !== null && values.some((value, other) => other !== index && value === values[index]);
                const message = typeof t === 'function' ? t('t-fav-double-duplicate') : 'Choose three different doubles.';
                select.setCustomValidity?.(duplicate ? message : '');
                Array.from(select.options || []).forEach(option => {
                    option.disabled = Boolean(option.value) && values.some((value, other) => other !== index && value === Number(option.value));
                });
            });
        }

        function renderFavoriteDoubleOptions(prefix = '', values = [20, 16, 18], allowEmpty = false) {
            ['favorite-double', 'favorite-double-second', 'favorite-double-third'].forEach((id, index) => {
                const select = document.getElementById(`${prefix}${id}`);
                if (!select) return;
                select.innerHTML = (allowEmpty && index > 0 ? '<option value="">—</option>' : '')
                    + Array.from({ length: 20 }, (_, offset) => `<option value="${20 - offset}">D${20 - offset}</option>`).join('');
                select.value = values[index] == null ? '' : String(values[index]);
            });
            updateFavoriteDoubleChoices(prefix);
        }

        function updatePotentialHint() {
            const val = document.getElementById('potential').value;
            let ovr = 55;
            if (val === 'weak') ovr = 45;
            else if (val === 'medium') ovr = 55;
            else if (val === 'good') ovr = 65;
            else if (val === 'very_good') ovr = 75;
            else if (val === 'goat') ovr = 82;
            
            const hintEl = document.getElementById('potential-hint');
            if (hintEl) {
                // Tłumaczenie dla różnych języków
                let prefix = currentLang === 'pl' ? 'Początkowy OVR:' : (currentLang === 'de' ? 'Start-OVR:' : (currentLang === 'nl' ? 'Start-OVR:' : 'Starting OVR:'));
                hintEl.innerText = `${prefix} ~${ovr}`;
            }
        }

        function initPlayersForm() {
            normalizePlayerIds(pdcPlayers, player);
            pdcPlayers.forEach(p => {
                removeLegacyPlayerForm(p);
                enforcePlayerRatingLimits(p);
                // Historia ProTour (52 tygodnie) i 2-letniego głównego OOM.
                p.historyPT = {}; 
                p.historyMain = {};
                applyForm(p);
            });
            renderCareerPlayerOptions();
            if (player?.id && typeof initializeAiDevelopmentFoundation === 'function') initializeAiDevelopmentFoundation();
        }

        function applyForm(p) {
            // Zachowujemy dawną nazwę funkcji dla rozwoju i starzenia zawodników,
            // ale oceny nie otrzymują już losowego modyfikatora formy.
            p.form = 0;
            const minimum = getPlayerRatingFloor(p);
            p.ovr = clamp(Math.round(p.baseOvr), minimum, 99);
            p.scoring = clamp(Math.round(p.baseScoring), minimum, 100);
            p.doubles = clamp(Math.round(p.baseDoubles), minimum, 100);
            if (Object.prototype.hasOwnProperty.call(p, 'overall')) p.overall = p.ovr;
        }

        function getPlayerRatingFloor(candidate, normalFloor = 40) {
            // Tylko świadomie obniżone oceny z edytora korzystają z rozszerzonej skali.
            return candidate?.playerEditorRatingOverride === true
                && ['baseOvr', 'ovr', 'overall', 'baseScoring', 'scoring', 'baseDoubles', 'doubles']
                    .some(field => Number.isFinite(Number(candidate[field])) && Number(candidate[field]) >= 1
                        && Number(candidate[field]) < 40) ? 1 : normalFloor;
        }

        function removeLegacyPlayerForm(candidate, careerPlayer = null) {
            if (!candidate || candidate.isBye) return;
            // Oceny gracza rosną m.in. przez trening, niezależnie od baseOvr.
            // Dawna forma nie była do nich dodawana, więc niczego nie odejmujemy.
            if (candidate === careerPlayer) {
                candidate.form = 0;
                return;
            }

            const legacyForm = Number.isFinite(Number(candidate.form)) ? Math.round(Number(candidate.form)) : 0;
            const overall = Number(candidate.ovr ?? candidate.overall);
            const minimum = getPlayerRatingFloor(candidate);
            [['ovr', 'baseOvr', 99], ['scoring', 'baseScoring', 100], ['doubles', 'baseDoubles', 100]]
                .forEach(([field, baseField, max]) => {
                    const base = candidate[baseField] == null ? NaN : Number(candidate[baseField]);
                    const current = Number(candidate[field] ?? overall);
                    // Pełna baza zachowuje rozwój i pozwala odtworzyć oceny nawet
                    // wtedy, gdy stary wynik z formą był przycięty do 40 lub 99.
                    candidate[baseField] = clamp(Number.isFinite(base) ? base
                        : (Number.isFinite(current) ? current - legacyForm : 55), minimum, max);
                });
            applyForm(candidate);
        }

        function updateAllPlayersForm() {
            pdcPlayers.forEach(candidate => removeLegacyPlayerForm(candidate));
        }

        function clamp(value, min, max) {
            return Math.max(min, Math.min(max, value));
        }

        // Niezależne od implementacji sort() i statystycznie równomierne tasowanie.
        function shuffle(items) {
            const shuffled = [...items];
            for (let index = shuffled.length - 1; index > 0; index--) {
                const randomIndex = Math.floor(Math.random() * (index + 1));
                [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
            }
            return shuffled;
        }

        function getDisplayedOvr(p) {
            return Math.round(isCurrentPlayer(p) ? player.overall : p.ovr);
        }

        function enforcePlayerRatingLimits(candidate, careerPlayer = null) {
            if (!candidate || candidate.isBye) return;

            const clampRating = (value, min, max, fallback) => {
                const numericValue = Number(value);
                return Number.isFinite(numericValue)
                    ? clamp(numericValue, min, max)
                    : fallback;
            };

            // Zapis przechowuje także ułamkowy rozwój. Zaokrąglamy dopiero
            // w interfejsie (oraz ocenach AI w applyForm), nigdy jego bazę.
            const currentOverall = candidate === careerPlayer
                ? candidate.overall ?? candidate.ovr : candidate.ovr ?? candidate.overall;
            const minimum = getPlayerRatingFloor(candidate);
            const overall = clampRating(currentOverall, minimum, 99, 55);
            candidate.ovr = overall;
            if (Object.prototype.hasOwnProperty.call(candidate, 'overall')) candidate.overall = overall;
            candidate.scoring = clampRating(candidate.scoring, minimum, 100, overall);
            candidate.doubles = clampRating(candidate.doubles, minimum, 100, overall);

            if (Object.prototype.hasOwnProperty.call(candidate, 'baseOvr')) candidate.baseOvr = clampRating(candidate.baseOvr, minimum, 99, overall);
            if (Object.prototype.hasOwnProperty.call(candidate, 'baseScoring')) candidate.baseScoring = clampRating(candidate.baseScoring, minimum, 100, candidate.scoring);
            if (Object.prototype.hasOwnProperty.call(candidate, 'baseDoubles')) candidate.baseDoubles = clampRating(candidate.baseDoubles, minimum, 100, candidate.doubles);
        }

        function ensureBaseRatings(p) {
            if (typeof p.baseOvr !== 'number') p.baseOvr = p.ovr;
            if (typeof p.baseScoring !== 'number') p.baseScoring = p.scoring;
            if (typeof p.baseDoubles !== 'number') p.baseDoubles = p.doubles;
        }

        function changeTournamentOverall(p, delta) {
            if (!p || !Number.isFinite(delta)) return;
            if (typeof isPlayerInjured === 'function' && isPlayerInjured(p)) return;
            let ageAdjustedDelta = scalePlayerDevelopmentChange(p, delta);

            if (isCurrentPlayer(p)) {
                const previous = player.overall;
                player.overall = clamp(previous + ageAdjustedDelta, getPlayerRatingFloor(player, 45), 99);
                const appliedDelta = player.overall - previous;
                player.ovr = player.overall;
                player.scoring = clamp(player.scoring + appliedDelta, getPlayerRatingFloor(player, 45), 100);
                player.doubles = clamp(player.doubles + appliedDelta, getPlayerRatingFloor(player), 100);
                return;
            }

            ensureBaseRatings(p);
            if (typeof limitAiFoundationImmediateGrowth === 'function') ageAdjustedDelta = limitAiFoundationImmediateGrowth(p, ageAdjustedDelta);
            const previous = p.baseOvr;
            const minimumRating = getPlayerRatingFloor(p,
                typeof limitAiFoundationImmediateGrowth === 'function' ? Math.min(45, previous) : 45);
            p.baseOvr = clamp(previous + ageAdjustedDelta, minimumRating, 99);
            const appliedDelta = p.baseOvr - previous;
            if (typeof recordAiDevelopmentImmediateChange === 'function') recordAiDevelopmentImmediateChange(p, appliedDelta);
            p.baseScoring = clamp(p.baseScoring + appliedDelta,
                getPlayerRatingFloor(p, typeof applyAiPermanentRatingAdjustment === 'function' ? Math.min(45,p.baseScoring) : 45), 100);
            p.baseDoubles = clamp(p.baseDoubles + appliedDelta,
                getPlayerRatingFloor(p, typeof applyAiPermanentRatingAdjustment === 'function' ? Math.min(40,p.baseDoubles) : 40), 100);
            applyForm(p);
        }

        function getTournamentSimulationProfile(tournament = activeTournament) {
            const name = (tournament?.sourceName || tournament?.name || '').toLowerCase();
            const profile = {
                key: 'standard', ratingScale: 28, formSpread: 4, matchNoise: 2.2,
                underdogHotChance: 0.09, hotRunMin: 3, hotRunRange: 4, underdogRank: 24,
                favoriteColdChance: 0.06, coldRunMin: 2, coldRunRange: 3, favoriteRank: 12, maxForm: 9
            };

            const isChallengeTourEvent = (typeof isChallengeTourTournament === 'function'
                && isChallengeTourTournament(tournament))
                || tournament?.specialType === 'challengeTour'
                || name.includes('rising stars circuit') || name.includes('challenge tour');
            const isDevelopmentTourEvent = (typeof isDevelopmentTourTournament === 'function'
                && isDevelopmentTourTournament(tournament))
                || name.includes('future champions circuit') || name.includes('development tour');
            if (isChallengeTourEvent) {
                // Short matches still allow upsets, but form and leg variation
                // should not routinely outweigh the entrants' overall ratings.
                return { ...profile, key: 'challenge', ratingScale: 24, formSpread: 2.5, matchNoise: 1.2,
                    underdogHotChance: 0.04, hotRunMin: 2, hotRunRange: 2, underdogRank: 16,
                    favoriteColdChance: 0.025, coldRunMin: 1, coldRunRange: 1.5, favoriteRank: 16, maxForm: 5 };
            }
            // The other short floor events retain their wider form variation.
            if (isDevelopmentTourEvent
                || ((name.includes('players championship') || name.includes('pro players cup')) && !name.includes('final'))) {
                return { ...profile, key: 'floor', ratingScale: 36, formSpread: 6.5, matchNoise: 4.2, underdogHotChance: 0.18, hotRunMin: 5, hotRunRange: 6, underdogRank: 16, favoriteColdChance: 0.13, coldRunMin: 3, coldRunRange: 4, favoriteRank: 16, maxForm: 14 };
            }
            if (name.includes('european tour') || name.includes('continental tour')) {
                // European Tour sprzyja niespodziankom, ale jest nieco bardziej
                // przewidywalny od turniejów podłogowych.
                return { ...profile, key: 'european', ratingScale: 33, formSpread: 5.3, matchNoise: 3.4, underdogHotChance: 0.14, hotRunMin: 4, hotRunRange: 5, underdogRank: 20, favoriteColdChance: 0.09, coldRunMin: 3, coldRunRange: 3, favoriteRank: 14, maxForm: 11 };
            }
            if (name.includes('uk open') || name.includes('british open') || name.includes('european championship') || name.includes('continental championship')) {
                return { ...profile, key: 'open', ratingScale: 40, formSpread: 5, matchNoise: 3, underdogHotChance: 0.13, hotRunMin: 4, hotRunRange: 4, underdogRank: 24, favoriteColdChance: 0.09, coldRunMin: 2, coldRunRange: 3, favoriteRank: 14, maxForm: 11 };
            }
            if (name.includes('global darts league') || name.includes('premier')) {
                return { ...profile, key: 'league', ratingScale: 23, formSpread: 2.5, matchNoise: 1.2, underdogHotChance: 0.035, hotRunMin: 2, hotRunRange: 3, underdogRank: 18, favoriteColdChance: 0.03, coldRunMin: 2, coldRunRange: 2, favoriteRank: 8, maxForm: 5 };
            }
            const isClassicMasters = tournament?.specialType === 'classicMasters'
                || (!tournament?.qualifierFor && !/qualifier|kwalifikac/.test(name)
                    && /crown masters|winmau world masters/.test(name));
            if (isClassicMasters || name.includes('world darts championship') || name.includes('global darts championship') || name.includes('matchplay') || name.includes('grand prix') || name.includes('champion\'s slam') || name.includes('grand slam') || name.includes('finals')) {
                // Skala dobrana do około 35% wygranych słabszego o 10 OVR w meczu
                // do 10 legów. Dłuższe mecze nadal zwiększają przewagę faworyta.
                return { ...profile, key: 'major', ratingScale: 54, formSpread: 4.2, matchNoise: 2.3, underdogHotChance: 0.09, hotRunMin: 4, hotRunRange: 4, underdogRank: 24, favoriteColdChance: 0.065, coldRunMin: 2, coldRunRange: 3, favoriteRank: 12, maxForm: 10 };
            }
            return profile;
        }

        function getSimulationPlayerKey(candidate) {
            if (!candidate || candidate.isBye) return '';
            return typeof candidate.id === 'string' && candidate.id ? candidate.id : candidate.name;
        }

        function getTournamentSimulationForm(candidate) {
            const key = getSimulationPlayerKey(candidate);
            const form = activeTournament?.simulationForm?.[key];
            if (!Number.isFinite(form)) return 0;
            const profile = getTournamentSimulationProfile(activeTournament);
            // Ongoing saves may contain form rolled with the former floor profile.
            return profile.key === 'challenge' ? clamp(form, -profile.maxForm, profile.maxForm) : form;
        }

        const AI_PEAK_MATCH_CONFIG = Object.freeze({
            version: 2,
            extraordinaryShare: 0.005,
            averageBase: 113,
            averageRange: 9,
            averagePower: 4,
            accuracyBaseline: 119,
            accuracyPerAveragePoint: 0.5,
            accuracySpread: 2,
            quickAverageKnee: 103,
            quickAverageTail: 5,
            quickLegPaceTail: 2,
            quickLegPaceKnee: 105,
            quickLegPaceFull: 107
        });

        // Pojedynczy wyjątkowy mecz jest czymś innym niż forma na cały turniej.
        // AI od 80 OVR może zagrać mecz życia, lecz zawodnicy z czołówki robią to
        // zauważalnie częściej. Nie zmienia to ich trwałych ocen.
        function rollAiPeakMatchPerformance(candidate, random = Math.random) {
            const overall = Number(candidate?.ovr ?? candidate?.overall) || 0;
            const isCareerPlayer = typeof isCurrentPlayer === 'function' && isCurrentPlayer(candidate);
            if (!candidate || candidate.isBye || isCareerPlayer || overall < 80) return null;

            const isElite = overall >= 88;
            const chance = isElite
                ? Math.min(0.08, 0.018 + ((overall - 88) * 0.007))
                : Math.min(0.016, 0.003 + ((overall - 80) * 0.0015));
            const peakRoll = random();
            if (peakRoll >= chance) return null;

            // Wybitny występ jest tylko niewielkim ułamkiem meczów życia.
            // To siła dnia, nie gwarantowana końcowa średnia: rzeczywiste
            // rzuty mogą dać wyższy wynik, lecz nie podbijamy celności do
            // poziomu seryjnych 130+. Trwałe oceny pozostają bez zmian.
            const config = AI_PEAK_MATCH_CONFIG;
            const extraordinary = peakRoll < chance * config.extraordinaryShare;
            const ratingRoll = random(), accuracyRoll = random(), averageRoll = random();
            const averageFloor = extraordinary
                ? config.averageBase + config.averageRange * Math.pow(averageRoll, config.averagePower)
                : (isElite
                    ? Math.min(120, 105 + ((overall - 88) * 0.8) + (averageRoll * 3))
                    : Math.min(116, 108 + ((overall - 80) * 0.35) + (averageRoll * 3)));

            return {
                ratingBoost: (isElite ? 3 + (ratingRoll * 2) : 5 + (ratingRoll * 2))
                    + (extraordinary ? 2 : 0),
                accuracyBoost: extraordinary
                    ? Math.max(0, config.accuracyBaseline - overall)
                        + ((averageFloor - config.averageBase) * config.accuracyPerAveragePoint)
                        + (accuracyRoll * config.accuracySpread)
                    : (isElite ? 8 + (accuracyRoll * 5) : 13 + (accuracyRoll * 5)),
                averageFloor,
                extraordinary,
                averageModelVersion: config.version
            };
        }

        function normalizeAiPeakMatchPerformance(peak, candidate) {
            if (!peak?.extraordinary || Number(peak.averageModelVersion) >= AI_PEAK_MATCH_CONFIG.version) return peak;
            // Continue an already drawn old-save peak without rerolling it.
            // Convert its stored rolls to the calibrated accuracy model.
            const config = AI_PEAK_MATCH_CONFIG;
            const overall = Number(candidate?.ovr ?? candidate?.overall) || 80;
            const oldFloor = Number(peak.averageFloor) || 115;
            const oldAverageRollSquared = clamp((oldFloor - 115) / 10, 0, 1);
            const averageFloor = config.averageBase + config.averageRange
                * Math.pow(oldAverageRollSquared, config.averagePower / 2);
            const oldAccuracyRoll = clamp(((Number(peak.accuracyBoost) || 0)
                - Math.max(0, 134 - overall) - (oldFloor - 115) * 1.8) / 3, 0, 1);
            return { ...peak, averageFloor, averageModelVersion: config.version,
                accuracyBoost: Math.max(0, config.accuracyBaseline - overall)
                    + (averageFloor - config.averageBase) * config.accuracyPerAveragePoint
                    + oldAccuracyRoll * config.accuracySpread };
        }

        function getAiQuickMatchPace(average, peak) {
            const config = AI_PEAK_MATCH_CONFIG;
            const ordinary = Math.max(average, peak?.extraordinary ? 0 : (peak?.averageFloor || 0));
            // Smooth the upper tail of ordinary match-day form before
            // generating leg pace, rather than editing the reported result.
            const normalPace = ordinary > config.quickAverageKnee
                ? config.quickAverageKnee + config.quickAverageTail
                    * Math.tanh((ordinary - config.quickAverageKnee) / config.quickAverageTail)
                : ordinary;
            return Math.max(normalPace, peak?.extraordinary ? peak.averageFloor : 0);
        }

        function getAiQuickLegPaceVariation(variation, peak, average = AI_PEAK_MATCH_CONFIG.quickLegPaceFull) {
            if (peak?.extraordinary) return variation;
            const config = AI_PEAK_MATCH_CONFIG;
            // Preserve ordinary leg variation and upset chances. Restrain
            // the combination of an already exceptional pace and leg noise.
            const weight = clamp((average - config.quickLegPaceKnee)
                / (config.quickLegPaceFull - config.quickLegPaceKnee), 0, 1);
            const bounded = config.quickLegPaceTail * Math.tanh(variation / config.quickLegPaceTail);
            return variation + weight * (bounded - variation);
        }

        // Forma jest losowana raz na cały turniej. Dzięki temu niżej notowany gracz,
        // który „ma dzień konia”, może realnie utrzymać poziom przez kilka rund.
        function prepareTournamentSimulationForm(participants) {
            if (!activeTournament || !Array.isArray(participants)) return;

            const profile = getTournamentSimulationProfile(activeTournament);
            // Main OOM earnings do not describe the favorites of a non-card tour.
            const rankedPlayers = profile.key === 'challenge'
                ? participants.filter(candidate => candidate && !candidate.isBye).slice().sort((a, b) => {
                    const rating = candidate => Number(isCurrentPlayer(candidate)
                        ? player.overall ?? player.ovr : candidate.ovr ?? candidate.overall) || 60;
                    return rating(b) - rating(a);
                })
                : [...pdcPlayers, player].sort((a, b) => (b.prizeMoney || 0) - (a.prizeMoney || 0));
            const rankByKey = new Map(rankedPlayers.map((candidate, index) => [getSimulationPlayerKey(candidate), index + 1]));
            const simulationForm = {};

            participants.forEach(candidate => {
                const key = getSimulationPlayerKey(candidate);
                if (!key || candidate.isBye || Object.prototype.hasOwnProperty.call(simulationForm, key)) return;

                const rank = rankByKey.get(key) || rankedPlayers.length;
                let modifier = (Math.random() + Math.random() - 1) * profile.formSpread;
                if (typeof getConsistencySpread === 'function') modifier *= getConsistencySpread(candidate);

                // Zawodnicy spoza rozstawionej czołówki częściej mogą zagrać turniej życia,
                // a ścisła czołówka czasem trafia na słabszy weekend. Parametry zależą
                // od rangi turnieju, aby Majory nie zamieniły się w loterię.
                if (rank > profile.underdogRank && Math.random() < profile.underdogHotChance) {
                    modifier += profile.hotRunMin + (Math.random() * profile.hotRunRange);
                }
                if (rank <= profile.favoriteRank && Math.random() < profile.favoriteColdChance) {
                    modifier -= profile.coldRunMin + (Math.random() * profile.coldRunRange);
                }

                simulationForm[key] = Math.round(clamp(modifier, -profile.maxForm, profile.maxForm) * 10) / 10;
            });

            activeTournament.simulationForm = simulationForm;
        }

        function getTournamentWinChance(p1, p2, includeMatchNoise = true) {
            const profile = getTournamentSimulationProfile(activeTournament);
            const p1IsCareer = isCurrentPlayer(p1), p2IsCareer = isCurrentPlayer(p2);
            let p1Ratings = p1IsCareer ? player : p1;
            let p2Ratings = p2IsCareer ? player : p2;
            if (typeof getPlayerEventMatchRatings === 'function') {
                p1Ratings = getPlayerEventMatchRatings(p1, p1Ratings);
                p2Ratings = getPlayerEventMatchRatings(p2, p2Ratings);
            }
            if (typeof getWorldMastersMatchRatings === 'function') {
                p1Ratings = getWorldMastersMatchRatings(p1, p1Ratings);
                p2Ratings = getWorldMastersMatchRatings(p2, p2Ratings);
            }
            let p1Ovr = (p1IsCareer ? p1Ratings.overall : p1Ratings.ovr) + getTournamentSimulationForm(p1);
            let p2Ovr = (p2IsCareer ? p2Ratings.overall : p2Ratings.ovr) + getTournamentSimulationForm(p2);

            if (includeMatchNoise) {
                p1Ovr += (Math.random() + Math.random() - 1) * profile.matchNoise * (typeof getConsistencySpread === 'function' ? getConsistencySpread(p1) : 1);
                p2Ovr += (Math.random() + Math.random() - 1) * profile.matchNoise * (typeof getConsistencySpread === 'function' ? getConsistencySpread(p2) : 1);
            }

            return 1 / (1 + Math.exp(-(p1Ovr - p2Ovr) / profile.ratingScale));
        }

        const AI_TOURNAMENT_RATING_TRANSFER = 0.2;
        const CAREER_TOURNAMENT_RATING_TRANSFER = 0.8;

        function getTournamentDevelopmentPrestigeFactor(tournament = activeTournament) {
            if (typeof tournament === 'string') {
                const name = tournament;
                tournament = typeof tournamentDatabase !== 'undefined' && Array.isArray(tournamentDatabase)
                    ? tournamentDatabase.find(event => event.name === name || event.sourceName === name) || { name }
                    : { name };
            }
            const sourceName = String(tournament?.sourceName || tournament?.name || '');
            const name = sourceName.toLowerCase();
            const type = String(tournament?.specialType || '').toLowerCase();

            // Cykl pozostaje rozpoznawalny po zmianie nazwy przez mod.
            if (type === 'challengetour' || type === 'developmenttour'
                || /rising stars circuit|challenge tour|future champions circuit|development tour/.test(name)) return 0.25;
            if (tournament?.qualifierFor || /qualifier|kwalifikac|q-?school/.test(`${name} ${type}`)
                || /pro card trials|champion['’]s gateway/.test(name)) return 0.2;
            if (/(world|global) darts championship/.test(name)) return 1.25;
            if (type === 'classicmasters' || type === 'ukopen'
                || /matchplay|grand prix|grand slam|champion['’]s slam|uk open|british open|european championship|continental championship|players championship finals|pro players finals|crown masters|winmau world masters/.test(name)) return 1.15;
            if (type === 'worldmastersfinals' || /world series finals|global masters finals/.test(name)) return 1.1;
            if (type === 'worldmasters'
                || (typeof isWorldMastersName === 'function' && isWorldMastersName(sourceName))) return 0.9;
            if (/european tour|continental tour/.test(name)) return 1.05;
            if (/players championship|pro players cup/.test(name)) return 0.85;
            if (/global darts league|premier league/.test(name)) return 1.1;
            return 1;
        }

        function getTournamentRatingTransferFactor(candidate) {
            const rating = Number(isCurrentPlayer(candidate) ? player.overall
                : candidate?.baseOvr ?? candidate?.ovr ?? candidate?.overall);
            if (!Number.isFinite(rating) || rating <= 86) return 1;
            // Elita nadal reaguje wolniej, ale hamulec zaczyna działać łagodniej
            // i nie zamraża zawodników 87–90 OVR po kilku sezonach kariery.
            return Math.max(0.12, (99 - rating) / 13);
        }

        function applyTournamentRatingChange(winner, loser, round) {
            const expectedWinner = getTournamentWinChance(winner, loser, false);

            // Finały ważą więcej, lecz przy ponad 60 imprezach w sezonie nawet
            // wczesna runda musi być jedynie małą korektą długoterminowej oceny.
            const roundWeight = round === 2 ? 0.8 : round === 4 ? 0.6 : round === 8 ? 0.5 : 0.3;

            // Prawdziwy transfer Elo: dokładnie ta sama bazowa wartość trafia do
            // zwycięzcy i znika u przegranego. Poprzedni wzór odejmował od przegranego
            // expectedWinner zamiast 1 - expectedWinner, więc niespodzianki tworzyły OVR.
            // Mecze kariery mają większą bazową siłę nagrody dla prowadzonego
            // zawodnika. Mniejszy współczynnik stosujemy do licznych spotkań AI–AI,
            // które były źródłem inflacji całej czołówki rankingu.
            const transferRate = isCurrentPlayer(winner) || isCurrentPlayer(loser)
                ? CAREER_TOURNAMENT_RATING_TRANSFER
                : AI_TOURNAMENT_RATING_TRANSFER;
            const transfer = (1 - expectedWinner) * transferRate * roundWeight
                * Math.min(getTournamentRatingTransferFactor(winner), getTournamentRatingTransferFactor(loser))
                * getTournamentDevelopmentPrestigeFactor(activeTournament);
            changeTournamentOverall(winner, transfer);
            changeTournamentOverall(loser, -transfer);
        }

        // --- SŁOWNIK TŁUMACZEŃ (UI) ---
        
