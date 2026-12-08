const SPECTATOR_EXHIBITION_TEXT = {
    title: ['Mecz pokazowy AI', 'AI exhibition match', 'KI-Schaukampf', 'AI-demonstratiewedstrijd'],
    intro: ['Wybierz dwóch zawodników. AI rozegra mecz 501 double-out poza karierą.', 'Choose two players. AI plays a 501 double-out exhibition.', 'Wähle zwei Spieler für ein KI-Showmatch im Format 501 Double-out.', 'Kies twee spelers voor een AI-demonstratiewedstrijd in 501 double-out.'],
    player: ['Zawodnik', 'Player', 'Spieler', 'Speler'],
    format: ['Format meczu', 'Match format', 'Spielformat', 'Wedstrijdvorm'],
    legs: ['Legi', 'Legs', 'Legs', 'Legs'],
    sets: ['Sety', 'Sets', 'Sätze', 'Sets'],
    legsToWin: ['Legi do wygrania', 'Legs to win', 'Legs zum Sieg', 'Legs om te winnen'],
    setsToWin: ['Sety do wygrania', 'Sets to win', 'Sätze zum Sieg', 'Sets om te winnen'],
    watch: ['Oglądaj mecz', 'Watch match', 'Spiel ansehen', 'Bekijk wedstrijd'],
    result: ['Wynik meczu pokazowego', 'Exhibition result', 'Ergebnis des Schaumatches', 'Uitslag demonstratiewedstrijd'],
    average: ['Średnia', 'Average', 'Durchschnitt', 'Gemiddelde'],
    chooseDifferent: ['Wybierz dwóch różnych zawodników.', 'Choose two different players.', 'Wähle zwei verschiedene Spieler.', 'Kies twee verschillende spelers.'],
    insufficientPlayers: ['Potrzeba co najmniej dwóch dostępnych zawodników.', 'At least two players must be available.', 'Es müssen mindestens zwei Spieler verfügbar sein.', 'Er moeten minstens twee spelers beschikbaar zijn.']
};
let spectatorExhibitionReturnScreen = 'screen-create-player';
let spectatorExhibitionRoster = new Map();
let spectatorExhibitionOpening = false;
let spectatorExhibitionResult = null;
const spectatorExhibitionSelection = { first: '', second: '', format: 'legs', legs: 6, sets: 3 };

function trSpectatorExhibition(key) {
    const language = ['pl', 'en', 'de', 'nl'].indexOf(currentLang);
    return SPECTATOR_EXHIBITION_TEXT[key][language < 0 ? 1 : language];
}

function isSpectatorExhibitionBlocked() {
    return Boolean(currentMatch)
        || (typeof isTournamentSimulationBusy === 'function' && isTournamentSimulationBusy())
        || (typeof isCareerSlotOperationBusy === 'function' && isCareerSlotOperationBusy());
}

async function openSpectatorExhibition() {
    if (spectatorExhibitionOpening || isSpectatorExhibitionBlocked()) return false;
    const origin = document.querySelector('.screen.active');
    spectatorExhibitionOpening = true;
    try {
        if (typeof waitForPersistedModRestore === 'function') await waitForPersistedModRestore();
        if (isSpectatorExhibitionBlocked() || !origin?.classList.contains('active')) return false;
        spectatorExhibitionReturnScreen = origin.id;
        const available = [...pdcPlayers, player].filter(candidate => candidate?.name && candidate.name !== 'BYE'
            && isPlayerAvailableForPlay(candidate));
        spectatorExhibitionRoster = new Map(available.map(candidate => [getTournamentSpectatorPlayerKey(candidate), candidate]));
        const preferred = [...spectatorExhibitionRoster].sort((a, b) => getDisplayedOvr(b[1]) - getDisplayedOvr(a[1]));
        const selection = spectatorExhibitionSelection;
        if (!spectatorExhibitionRoster.has(selection.first)) selection.first = preferred[0]?.[0] ?? '';
        if (!spectatorExhibitionRoster.has(selection.second) || selection.first === selection.second) {
            selection.second = preferred.find(([key]) => key !== selection.first)?.[0] ?? '';
        }
        showSpectatorExhibitionSetup();
        return true;
    } finally {
        spectatorExhibitionOpening = false;
    }
}

function showSpectatorExhibitionSetup(result = null) {
    spectatorExhibitionResult = result;
    showScreen('screen-spectator-exhibition');
    renderSpectatorExhibitionSetup();
}

function renderSpectatorExhibitionSetup() {
    const screen = document.getElementById('screen-spectator-exhibition');
    const selection = spectatorExhibitionSelection;
    const text = trSpectatorExhibition;
    const tr = key => escapeHtml(text(key));
    const options = [...spectatorExhibitionRoster]
        .sort((a, b) => a[1].name.localeCompare(b[1].name))
        .map(([key, candidate]) => `<option value="${escapeHtml(key)}">${escapeHtml(candidate.name)} (${getDisplayedOvr(candidate)} OVR)</option>`).join('');
    const result = spectatorExhibitionResult;
    const resultHtml = result ? `<section class="local-participant" aria-label="${tr('result')}">
        <h3>${tr('result')}</h3>
        <p><strong>${escapeHtml(result.players[0].name)} ${result.players[0].score}:${result.players[1].score}
            ${escapeHtml(result.players[1].name)}</strong></p>
        <p>${escapeHtml(getMatchFormatLabel(result.format))} · ${tr('average')} ${escapeHtml(result.players[0].average)} / ${escapeHtml(result.players[1].average)}</p>
    </section>` : '';
    screen.innerHTML = `<button type="button" class="panel-top-back" id="spectator-exhibition-back">${escapeHtml(getPanelTopBackLabel())}</button>
        <h2>${tr('title')}</h2><p>${tr('intro')}</p>
        ${resultHtml}
        <form id="spectator-exhibition-form">
            <div class="lw-controls">
                <label>${tr('player')} 1<select id="spectator-exhibition-first" name="first">${options}</select></label>
                <label>${tr('player')} 2<select id="spectator-exhibition-second" name="second">${options}</select></label>
            </div>
            <div class="lw-controls">
                <label>${tr('format')}<select id="spectator-exhibition-format" name="format">
                    <option value="legs">${tr('legs')}</option><option value="sets">${tr('sets')}</option>
                </select></label>
                <label><span id="spectator-exhibition-goal-label"></span>
                    <input type="number" id="spectator-exhibition-goal" name="goal" min="1" step="1" required>
                </label>
            </div>
            <button type="submit" id="spectator-exhibition-watch">${tr('watch')}</button>
            <p class="lw-note" id="spectator-exhibition-status" role="status"></p>
        </form>`;
    const form = document.getElementById('spectator-exhibition-form');
    const { first, second, format, goal } = form.elements;
    first.value = selection.first;
    second.value = selection.second;
    format.value = selection.format;
    const updateGoal = () => {
        const sets = selection.format === 'sets';
        document.getElementById('spectator-exhibition-goal-label').textContent = text(sets ? 'setsToWin' : 'legsToWin');
        goal.max = sets ? 10 : 25;
        goal.value = selection[selection.format];
    };
    const updateParticipants = () => {
        selection.first = first.value;
        selection.second = second.value;
        const available = spectatorExhibitionRoster.size >= 2;
        const distinct = Boolean(first.value && second.value && first.value !== second.value);
        document.getElementById('spectator-exhibition-watch').disabled = !available || !distinct;
        const status = document.getElementById('spectator-exhibition-status');
        status.textContent = available && distinct ? '' : text(available ? 'chooseDifferent' : 'insufficientPlayers');
    };
    first.onchange = second.onchange = updateParticipants;
    format.onchange = () => {
        selection.format = format.value;
        updateGoal();
    };
    goal.onchange = () => { if (goal.validity.valid) selection[selection.format] = goal.valueAsNumber; };
    updateGoal();
    updateParticipants();
    form.onsubmit = event => {
        event.preventDefault();
        if (isSpectatorExhibitionBlocked() || !form.reportValidity() || first.value === second.value) return;
        const p1 = spectatorExhibitionRoster.get(first.value);
        const p2 = spectatorExhibitionRoster.get(second.value);
        if (!p1 || !p2) return;
        const target = goal.valueAsNumber;
        selection[selection.format] = target;
        const matchFormat = format.value === 'sets'
            ? { type: 'sets', setsToWin: target, legsPerSet: 3 }
            : { type: 'legs', legsToWin: target };
        beginSpectatingAiMatch(structuredClone(p1), structuredClone(p2), matchFormat, { isSpectatorExhibition: true }, text('title'));
    };
    document.getElementById('spectator-exhibition-back').onclick = () => showScreen(spectatorExhibitionReturnScreen);
}

function refreshSpectatorExhibitionTranslations() {
    document.querySelectorAll('[data-spectator-exhibition-label]').forEach(node => {
        node.textContent = trSpectatorExhibition(node.dataset.spectatorExhibitionLabel);
    });
    if (document.getElementById('screen-spectator-exhibition')?.classList.contains('active')) {
        renderSpectatorExhibitionSetup();
    }
}

refreshSpectatorExhibitionTranslations();
