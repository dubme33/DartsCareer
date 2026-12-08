const SEASON_SPECTATOR_TEXT = {
    pl: { title: 'Tryb widza sezonu', nextDay: 'Następny dzień',
        fullSeason: 'Symuluj do końca sezonu', pause: 'Zatrzymaj po turnieju', running: 'Symulacja sezonu…',
        paused: 'Symulacja zatrzymana.', watched: 'Turniej do obejrzenia', open: 'Otwórz turniej',
        done: 'Sezon {year} zakończony. Sprawdź nagrody w Archiwum sezonów.',
        blocked: 'Nie udało się dokończyć symulacji. Spróbuj wznowić turniej z kalendarza.',
        archive: 'Nagrody roczne z zakończonych sezonów.', watchHint: 'Symulacja zatrzymuje się na obserwowanych turniejach. Pozostałe rozgrywa AI w tle.' },
    en: { title: 'Season Spectator Mode', nextDay: 'Next day',
        fullSeason: 'Simulate to season end', pause: 'Stop after the tournament', running: 'Simulating the season…',
        paused: 'Simulation stopped.', watched: 'Tournament ready to watch', open: 'Open tournament',
        done: 'The {year} season is complete. See the awards in the Season Archive.',
        blocked: 'Simulation stopped early. Try resuming the tournament from the calendar.',
        archive: 'Annual awards from completed seasons.', watchHint: 'Simulation pauses at watched tournaments. AI plays the remaining events in the background.' },
    de: { title: 'Saison-Zuschauermodus', nextDay: 'Nächster Tag',
        fullSeason: 'Bis zum Saisonende simulieren', pause: 'Nach dem Turnier stoppen', running: 'Saison wird simuliert…',
        paused: 'Simulation angehalten.', watched: 'Turnier zum Ansehen bereit', open: 'Turnier öffnen',
        done: 'Die Saison {year} ist beendet. Die Auszeichnungen stehen im Saisonarchiv.',
        blocked: 'Die Simulation wurde vorzeitig beendet. Setze das Turnier im Kalender fort.',
        archive: 'Jahresauszeichnungen abgeschlossener Saisons.', watchHint: 'Bei beobachteten Turnieren pausiert die Simulation. Die KI spielt die übrigen Turniere im Hintergrund.' },
    nl: { title: 'Seizoensmodus voor toeschouwers', nextDay: 'Volgende dag',
        fullSeason: 'Simuleer tot einde seizoen', pause: 'Stop na het toernooi', running: 'Seizoen wordt gesimuleerd…',
        paused: 'Simulatie gestopt.', watched: 'Toernooi klaar om te bekijken', open: 'Open toernooi',
        done: 'Seizoen {year} is afgelopen. Bekijk de prijzen in het seizoensarchief.',
        blocked: 'De simulatie is voortijdig gestopt. Probeer het toernooi via de kalender te hervatten.',
        archive: 'Jaarprijzen uit afgelopen seizoenen.', watchHint: 'De simulatie pauzeert bij gevolgde toernooien. AI speelt de overige toernooien op de achtergrond.' }
};

let seasonSpectatorRun = null;
let seasonSpectatorStarting = false;
let seasonSpectatorStatus = null;

function trSeasonSpectator(key, year) {
    const text = SEASON_SPECTATOR_TEXT[typeof currentLang === 'string' ? currentLang : 'en'] || SEASON_SPECTATOR_TEXT.en;
    return text[key].replace('{year}', year ?? '');
}

async function startSeasonSpectator() {
    if (seasonSpectatorStarting || player?.name || isTournamentSimulationBusy()) return false;
    seasonSpectatorStarting = true;
    const button = document.getElementById('start-season-spectator');
    button.disabled = true;
    let token;
    try {
        await waitForPersistedModRestore();
        if (player?.name) return false;
        token = await prepareCareerSlotForNewCareer();
        if (!token) return false;

        // The career object also stores world settings and archives. isBye keeps
        // this observer out of every player pool that accepts the career object.
        player = { id: createEntityId('spectator'), name: trSeasonSpectator('title'), isSeasonSpectator: true,
            isBye: true, budget: 0, prizeMoney: 0, stamina: 100, activeSponsors: [], walkonTournamentMode: 'stage' };
        ensureYouthDevelopmentPopulation();
        ensureWomensSeriesCalendar(tournamentDatabase, currentDate);
        ensureWomensSeriesPopulation();
        initializeAiDevelopmentFoundation();
        initAllPlayerSeasonStats();
        initializeTournamentWatchSettings(player, true);
        initializeWorldNews(true);
        initializeSeasonArchive(true);
        updateDateDisplay();
        updateHub();
        selectHubCategory('calendar');
        showScreen('screen-hub');
        await saveNewCareerSlot(token);
        return true;
    } finally {
        finishCareerSlotNewCareer(token);
        button.disabled = false;
        seasonSpectatorStarting = false;
    }
}

function refreshSeasonSpectatorUI() {
    if (typeof document === 'undefined') return;
    const enabled = typeof player !== 'undefined' && player?.isSeasonSpectator === true;
    const running = Boolean(enabled && seasonSpectatorRun?.owner === player);
    const hub = document.getElementById('screen-hub');
    if (hub?.dataset) hub.dataset.seasonSpectator = String(enabled);
    document.querySelectorAll('[data-season-spectator-label]').forEach(node => {
        const label = trSeasonSpectator(node.dataset.seasonSpectatorLabel);
        if (node.textContent !== label) node.textContent = label;
    });
    document.querySelectorAll('[data-season-spectator-action]').forEach(button => { button.disabled = running; });
    document.querySelectorAll('[data-season-spectator-pause]').forEach(button => {
        button.hidden = !running || !seasonSpectatorRun.fullSeason;
        button.disabled = running && seasonSpectatorRun.stop;
    });
    const menu = document.getElementById('hub-menu-grid');
    if (menu) menu.inert = running;
    const status = document.getElementById('season-spectator-status');
    if (status) {
        const notice = seasonSpectatorStatus?.owner === player ? seasonSpectatorStatus : null;
        status.textContent = running && seasonSpectatorRun.fullSeason ? trSeasonSpectator('running')
            : notice ? trSeasonSpectator(notice.key, notice.year) : '';
    }
}

function stopSeasonSpectatorSimulation() {
    if (!seasonSpectatorRun) return;
    seasonSpectatorRun.stop = true;
    refreshSeasonSpectatorUI();
}

async function advanceSeasonSpectator(fullSeason = false) {
    if (!player?.isSeasonSpectator || seasonSpectatorRun || currentMatch || isTournamentSimulationBusy()) return false;
    const run = { owner: player, fullSeason, stop: false };
    const year = currentDate.getFullYear();
    seasonSpectatorRun = run;
    seasonSpectatorStatus = null;
    refreshSeasonSpectatorUI();
    let status;
    try {
        do {
            const previousDate = currentDate.getTime();
            await advanceDay({ recoverStamina: false, stopOnNewSeason: fullSeason });
            if (player !== run.owner) return false;
            if (currentDate.getFullYear() !== year && fullSeason) break;
            if (run.stop) break;
            if (activeTournament && !activeTournament.completed) {
                if (isTournamentSelectedForWatching(activeTournament)) { status = 'watched'; break; }
                status = 'blocked';
                break;
            }
            if (currentDate.getTime() === previousDate) { status = 'blocked'; break; }
            if (!fullSeason) break;
            await yieldTournamentSimulation();
        } while (!run.stop);
        if (!status && fullSeason) status = currentDate.getFullYear() !== year ? 'done' : 'paused';
        await saveGame(true, { immediate: true });
        return status !== 'blocked';
    } catch (error) {
        console.error('Season spectator simulation failed.', error);
        status = 'blocked';
        return false;
    } finally {
        seasonSpectatorStatus = status ? { key: status, owner: run.owner, year } : null;
        seasonSpectatorRun = null;
        if (player === run.owner) updateHub();
        refreshSeasonSpectatorUI();
    }
}
