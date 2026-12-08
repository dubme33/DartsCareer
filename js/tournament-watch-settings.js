// Career preferences use original tournament names so mod labels and season
// date changes do not reset a player's selection.
const TOURNAMENT_WATCH_TEXT = {
    pl: { title: '👀 Obserwowane turnieje', intro: 'Wybierz turnieje, które chcesz oglądać runda po rundzie, gdy nie bierzesz w nich udziału. Pozostałe symulują się automatycznie w dniu rozpoczęcia.', hint: 'Twoje własne turnieje zawsze wymagają rozegrania lub wybrania „Odpuść”. Ustawienia zapisują się z karierą i obowiązują w kolejnych sezonach.', all: 'Obserwuj wszystkie', none: 'Wszystkie w tle', select: 'Zaznacz cykl', clear: 'Odznacz cykl', count: 'Wybrane: {selected} / {total}', empty: 'Brak turniejów w kalendarzu.', groups: ['Główne turnieje', 'Players Championship', 'European Tour', 'Challenge Tour', 'Development Tour', 'Liga', 'World Series', 'Kwalifikacje', 'Pro Tour', 'Inne / własne cykle'], watchTitle: 'Obserwuj dzisiejszy turniej', watchDesc: 'Ten turniej jest wybrany do obserwacji. Symuluj kolejne rundy lub pomiń całe wydarzenie.', groupRound: 'Symuluj kolejną rundę grupową' },
    en: { title: '👀 Watched tournaments', intro: 'Choose tournaments to follow round by round when you are not participating. Other events are simulated automatically on their start date.', hint: 'Your own tournaments always require playing or choosing “Skip”. Preferences are saved with your career and apply in future seasons.', all: 'Watch all', none: 'All in background', select: 'Select series', clear: 'Deselect series', count: 'Selected: {selected} / {total}', empty: 'No tournaments in the calendar.', groups: ['Major tournaments', 'Players Championship', 'European Tour', 'Challenge Tour', 'Development Tour', 'League', 'World Series', 'Qualifiers', 'Pro Tour', 'Other / custom tours'], watchTitle: "Watch today's tournament", watchDesc: 'This event is selected for watching. Simulate successive rounds or skip the whole event.', groupRound: 'Simulate next group round' },
    de: { title: '👀 Beobachtete Turniere', intro: 'Wähle Turniere, die du ohne eigene Teilnahme Runde für Runde verfolgen möchtest. Andere Events werden am Starttag automatisch simuliert.', hint: 'Eigene Turniere erfordern immer Spielen oder „Überspringen“. Die Auswahl wird mit der Karriere gespeichert und gilt auch in kommenden Saisons.', all: 'Alle beobachten', none: 'Alle im Hintergrund', select: 'Serie auswählen', clear: 'Serie abwählen', count: 'Ausgewählt: {selected} / {total}', empty: 'Keine Turniere im Kalender.', groups: ['Hauptturniere', 'Players Championship', 'European Tour', 'Challenge Tour', 'Development Tour', 'Liga', 'World Series', 'Qualifikationen', 'Pro Tour', 'Andere / eigene Touren'], watchTitle: 'Heutiges Turnier beobachten', watchDesc: 'Dieses Event ist zum Beobachten ausgewählt. Simuliere einzelne Runden oder überspringe das gesamte Event.', groupRound: 'Nächste Gruppenrunde simulieren' },
    nl: { title: '👀 Gevolgde toernooien', intro: 'Kies toernooien die je zonder eigen deelname ronde voor ronde wilt volgen. Andere evenementen worden automatisch op hun startdatum gesimuleerd.', hint: 'Je eigen toernooien vereisen altijd spelen of “Overslaan”. De keuze wordt met je carrière opgeslagen en geldt ook in volgende seizoenen.', all: 'Alles volgen', none: 'Alles op achtergrond', select: 'Serie selecteren', clear: 'Serie deselecteren', count: 'Geselecteerd: {selected} / {total}', empty: 'Geen toernooien in de kalender.', groups: ['Hoofdtoernooien', 'Players Championship', 'European Tour', 'Challenge Tour', 'Development Tour', 'Competitie', 'World Series', 'Kwalificaties', 'Pro Tour', 'Overige / eigen tours'], watchTitle: 'Volg het toernooi van vandaag', watchDesc: 'Dit evenement is geselecteerd om te volgen. Simuleer opeenvolgende rondes of sla het hele evenement over.', groupRound: 'Volgende groepsronde simuleren' }
};

const AI_SIMULATION_SPREAD = Object.freeze({ predictable: 0.6, balanced: 1, unpredictable: 1.5 });
const AI_SIMULATION_TEXT = {
    pl: { title: 'Wyniki symulacji AI', label: 'Przewidywalność', predictable: 'Bardziej przewidywalne',
        balanced: 'Zrównoważone (domyślne)', unpredictable: 'Więcej niespodzianek',
        hint: 'W szybkiej symulacji AI–AI możesz wzmocnić przewagę faworytów albo zwiększyć wpływ formy i losowości.' },
    en: { title: 'AI simulation results', label: 'Predictability', predictable: 'More predictable',
        balanced: 'Balanced (default)', unpredictable: 'More upsets',
        hint: 'In quick AI vs AI simulations, give favourites a stronger edge or let form and chance play a bigger role.' },
    de: { title: 'Ergebnisse der KI-Simulation', label: 'Vorhersehbarkeit', predictable: 'Vorhersehbarer',
        balanced: 'Ausgewogen (Standard)', unpredictable: 'Mehr Überraschungen',
        hint: 'In der Schnellsimulation KI gegen KI kannst du den Vorteil der Favoriten oder den Einfluss von Form und Zufall erhöhen.' },
    nl: { title: 'Resultaten van AI-simulaties', label: 'Voorspelbaarheid', predictable: 'Voorspelbaarder',
        balanced: 'Gebalanceerd (standaard)', unpredictable: 'Meer verrassingen',
        hint: 'In snelle AI-tegen-AI-simulaties kun je favorieten meer voordeel geven of vorm en toeval zwaarder laten wegen.' }
};

function getAiSimulationMode() {
    const mode = typeof player === 'undefined' ? null : player?.aiSimulationMode;
    return typeof mode === 'string' && Object.hasOwn(AI_SIMULATION_SPREAD, mode) ? mode : 'balanced';
}

function getAiSimulationSpread() {
    return AI_SIMULATION_SPREAD[getAiSimulationMode()];
}

function refreshAiSimulationSettingsUI() {
    if (typeof document === 'undefined') return;
    const select = document.getElementById('hub-ai-simulation-mode');
    if (!select) return;
    const text = AI_SIMULATION_TEXT[typeof currentLang === 'string' ? currentLang : 'en'] || AI_SIMULATION_TEXT.en;
    for (const key of ['title', 'label', 'hint', ...Object.keys(AI_SIMULATION_SPREAD)]) {
        const element = document.getElementById(`ai-simulation-${key}`);
        if (element && element.textContent !== text[key]) element.textContent = text[key];
    }
    const mode = getAiSimulationMode();
    if (select.value !== mode) select.value = mode;
}

function changeAiSimulationMode(mode) {
    const accepted = canChangeTournamentWatchSettings() && typeof mode === 'string' && Object.hasOwn(AI_SIMULATION_SPREAD, mode);
    if (accepted && getAiSimulationMode() !== mode) {
        player.aiSimulationMode = mode;
        if (typeof saveGame === 'function') saveGame(true);
    }
    refreshAiSimulationSettingsUI();
    return accepted;
}

function getTournamentWatchText() {
    return TOURNAMENT_WATCH_TEXT[typeof currentLang === 'string' ? currentLang : 'en'] || TOURNAMENT_WATCH_TEXT.en;
}

function getTournamentWatchKey(tournament) {
    return JSON.stringify([String(tournament?.sourceName || tournament?.name || '').trim(), String(tournament?.specialType || '')]);
}

function normalizeTournamentWatchSettings(value) {
    const settings = { version: 1, defaultWatch: value?.defaultWatch === true, overrides: {} };
    if (value?.overrides && typeof value.overrides === 'object' && !Array.isArray(value.overrides)) {
        Object.entries(value.overrides).slice(0, 3000).forEach(([key, watched]) => {
            if (key.length <= 500 && typeof watched === 'boolean' && watched !== settings.defaultWatch) {
                try {
                    const parts = JSON.parse(key);
                    if (Array.isArray(parts) && parts.length === 2 && parts.every(part => typeof part === 'string')) settings.overrides[key] = watched;
                } catch (_error) { /* Ignore malformed save entries. */ }
            }
        });
    }
    return settings;
}

function initializeTournamentWatchSettings(candidate = player, reset = false) {
    if (!candidate) return null;
    candidate.tournamentWatchSettings = normalizeTournamentWatchSettings(reset ? null : candidate.tournamentWatchSettings);
    return candidate.tournamentWatchSettings;
}

function isTournamentSelectedForWatching(tournament, candidate = player) {
    if (!tournament || !candidate) return false;
    const settings = candidate.tournamentWatchSettings;
    const watched = settings?.overrides?.[getTournamentWatchKey(tournament)];
    return typeof watched === 'boolean' ? watched : settings?.defaultWatch === true;
}

function shouldAutoSimulateUnwatchedTournament(tournament, participating) {
    if (!tournament || isTournamentSelectedForWatching(tournament)) return false;
    // A paid entry is historical: after elimination, only the remaining field
    // and the watching preference decide whether the event can finish in background.
    if (typeof currentMatch !== 'undefined' && currentMatch?.isTournament
        && typeof activeTournament !== 'undefined' && activeTournament === tournament) return false;
    if (typeof player !== 'undefined' && player?.isSeasonSpectator) return true;
    if (typeof participating !== 'boolean') {
        if (typeof isCareerPlayerParticipatingInTournament !== 'function') return false;
        participating = isCareerPlayerParticipatingInTournament(tournament);
    }
    return participating === false;
}

function getTournamentWatchEntries() {
    return typeof tournamentDatabase !== 'undefined' && Array.isArray(tournamentDatabase)
        ? tournamentDatabase.filter(tournament => tournament && tournament.name).map(tournament => tournament) : [];
}

function getTournamentWatchGroup(tournament) {
    if(typeof isWomensSeriesTournament==='function'&&isWomensSeriesTournament(tournament))return 9;
    const editorGroups = { major: 0, playersChampionship: 1, europeanTour: 2,
        challengeTour: 3, developmentTour: 4, premierLeague: 5, worldSeries: 6,
        qualifier: 7, proTour: 8, other: 9, custom: 9 };
    if (Object.hasOwn(editorGroups, tournament.editorCycle)) return editorGroups[tournament.editorCycle];
    const names = `${tournament.name || ''} ${tournament.sourceName || ''} ${tournament.specialType || ''}`;
    if (/qualifier|kwalifikac|qschool|q-school|card trials/i.test(names)) return 7;
    if (typeof isChallengeTourTournament === 'function' && isChallengeTourTournament(tournament)) return 3;
    if (typeof isDevelopmentTourTournament === 'function' && isDevelopmentTourTournament(tournament)) return 4;
    if (typeof isPlayersChampionshipTournament === 'function' && isPlayersChampionshipTournament(tournament)) return 1;
    if (typeof isEuropeanTourTournament === 'function' && isEuropeanTourTournament(tournament)) return 2;
    if (/premier|global darts league/i.test(names)) return 5;
    if (tournament.specialType === 'worldMasters') return 6;
    return 0;
}

function canChangeTournamentWatchSettings() {
    return typeof player === 'object' && Boolean(player?.name)
        && !(typeof isTournamentSimulationBusy === 'function' && isTournamentSimulationBusy());
}

function saveTournamentWatchSettings() {
    refreshTournamentWatchSettingsUI();
    if (typeof updateHubOverview === 'function') updateHubOverview();
    if (typeof saveGame === 'function') saveGame(true);
    return true;
}

function changeTournamentWatching(index, watched) {
    if (!canChangeTournamentWatchSettings()) return false;
    const tournament = getTournamentWatchEntries()[index];
    if (!tournament || typeof watched !== 'boolean') return false;
    const settings = initializeTournamentWatchSettings();
    const key = getTournamentWatchKey(tournament);
    if (watched === settings.defaultWatch) delete settings.overrides[key];
    else settings.overrides[key] = watched;
    return saveTournamentWatchSettings();
}

function changeTournamentWatchGroup(group, watched) {
    if (!canChangeTournamentWatchSettings() || typeof watched !== 'boolean' || !Number.isInteger(group) || group < 0 || group > 7) return false;
    const settings = initializeTournamentWatchSettings();
    getTournamentWatchEntries().filter(tournament => getTournamentWatchGroup(tournament) === group).forEach(tournament => {
        const key = getTournamentWatchKey(tournament);
        if (watched === settings.defaultWatch) delete settings.overrides[key];
        else settings.overrides[key] = watched;
    });
    return saveTournamentWatchSettings();
}

function changeAllTournamentWatching(watched) {
    if (!canChangeTournamentWatchSettings() || typeof watched !== 'boolean') return false;
    player.tournamentWatchSettings = { version: 1, defaultWatch: watched, overrides: {} };
    return saveTournamentWatchSettings();
}

const tournamentWatchListRenderCache = new WeakMap();

function refreshTournamentWatchSettingsUI() {
    if (typeof document === 'undefined') return;
    refreshAiSimulationSettingsUI();
    const text = getTournamentWatchText();
    ['title', 'intro', 'hint', 'all', 'none'].forEach(key => {
        const element = document.getElementById(`tournament-watch-${key}`);
        const label = key === 'hint' && typeof player !== 'undefined' && player?.isSeasonSpectator
            ? trSeasonSpectator('watchHint') : text[key];
        if (element && element.textContent !== label) element.textContent = label;
    });
    const list = document.getElementById('tournament-watch-list');
    if (!list) return;
    const escape = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
    const entries = getTournamentWatchEntries();
    const rows = entries.map((tournament, index) => ({
        index, group: getTournamentWatchGroup(tournament),
        name: String(typeof getTournamentDisplayName === 'function' ? getTournamentDisplayName(tournament) : tournament.name),
        watched: isTournamentSelectedForWatching(tournament),
        day: String(tournament.day).padStart(2, '0'), month: String(Number(tournament.month) + 1).padStart(2, '0')
    }));
    const count = (selected, total) => text.count.replace('{selected}', selected).replace('{total}', total);
    const summary = document.getElementById('tournament-watch-count');
    const countText = count(rows.filter(row => row.watched).length, rows.length);
    if (summary && summary.textContent !== countText) summary.textContent = countText;
    // Compare all rendered inputs before touching DOM/layout. Repeated hub
    // refreshes must not recreate hundreds of unchanged checkboxes.
    const signature = JSON.stringify([text.groups, text.select, text.clear, text.empty, rows]);
    if (list.childElementCount !== 0 && tournamentWatchListRenderCache.get(list) === signature) return;
    const previousGroups = Array.from(list.querySelectorAll?.('details') || []);
    const openGroups = new Set(previousGroups.filter(element => element.open).map(element => element.dataset.watchGroup));
    const scrollPositions = new Map(previousGroups.map(element => [element.dataset.watchGroup, element.querySelector('.tournament-watch-events')?.scrollTop || 0]));
    const focusedIndex = document.activeElement?.dataset?.watchIndex;
    list.innerHTML = rows.length ? text.groups.map((label, group) => {
        const members = rows.filter(row => row.group === group);
        if (!members.length) return '';
        const selected = members.filter(row => row.watched).length;
        return `<details data-watch-group="${group}"${openGroups.has(String(group)) ? ' open' : ''}><summary><strong>${escape(label)}</strong><span>${selected} / ${members.length}</span></summary><div class="tournament-watch-group-actions"><button type="button" onclick="changeTournamentWatchGroup(${group}, true)">${escape(text.select)}</button><button type="button" onclick="changeTournamentWatchGroup(${group}, false)">${escape(text.clear)}</button></div><div class="tournament-watch-events">${members.map(({ name, index, watched, day, month }) => {
            return `<label><input type="checkbox" data-watch-index="${index}" onchange="changeTournamentWatching(${index}, this.checked)"${watched ? ' checked' : ''}><span>${escape(name)}</span><small>${day}.${month}</small></label>`;
        }).join('')}</div></details>`;
    }).join('') : `<p>${escape(text.empty)}</p>`;
    Array.from(list.querySelectorAll?.('details') || []).forEach(element => {
        const events = element.querySelector('.tournament-watch-events');
        if (events) events.scrollTop = scrollPositions.get(element.dataset.watchGroup) || 0;
    });
    if (focusedIndex !== undefined) list.querySelector?.(`[data-watch-index="${Number(focusedIndex)}"]`)?.focus({ preventScroll: true });
    tournamentWatchListRenderCache.set(list, signature);
}

if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('DOMContentLoaded', refreshTournamentWatchSettingsUI);
