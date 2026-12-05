const OOM_PROJECTION_TEXT = {
    title: ['Ranking prowizoryczny', 'Provisional ranking', 'Vorläufige Rangliste', 'Voorlopige ranglijst'],
    shortcut: ['Prognoza OOM', 'OOM projection', 'OOM-Prognose', 'OOM-prognose'],
    tournament: ['Turniej', 'Tournament', 'Turnier', 'Toernooi'],
    explanation: ['Bieżący Order of Merit po odjęciu wciąż naliczanych nagród z edycji {year}.', 'Current Order of Merit after deducting the prize money still counted from the {year} edition.', 'Aktuelle Order of Merit nach Abzug der noch gewerteten Preisgelder der Ausgabe {year}.', 'Huidige Order of Merit na aftrek van het prijzengeld uit de editie van {year} dat nog meetelt.'],
    empty: ['Brak nadchodzących dużych turniejów rankingowych w tym sezonie.', 'There are no upcoming major ranking events this season.', 'In dieser Saison stehen keine großen Ranglistenturniere mehr an.', 'Er staan dit seizoen geen grote rankingtoernooien meer op de kalender.'],
    noDefence: ['W bieżącym rankingu brak nagród do odjęcia z tej edycji.', 'The current ranking contains no prize money to deduct for this edition.', 'Für diese Ausgabe enthält die aktuelle Rangliste kein abzuziehendes Preisgeld.', 'De huidige ranglijst bevat voor deze editie geen prijzengeld om af te trekken.'],
    rank: ['Pozycja', 'Position', 'Platz', 'Positie'],
    player: ['Zawodnik', 'Player', 'Spieler', 'Speler'],
    defending: ['Do obrony', 'To defend', 'Zu verteidigen', 'Te verdedigen'],
    balance: ['Po odjęciu', 'After deduction', 'Nach Abzug', 'Na aftrek'],
    fromRank: ['z miejsca {rank}', 'from #{rank}', 'von Platz {rank}', 'vanaf plek {rank}']
};
let selectedOomProjectionTournament = null;

function trOomProjection(key, values = {}) {
    const language = ['pl', 'en', 'de', 'nl'].indexOf(currentLang);
    return OOM_PROJECTION_TEXT[key][language < 0 ? 1 : language].replace(/\{(\w+)\}/g, (_, field) => values[field]);
}

function getOomProjectionTournamentStart(tournament) {
    return new Date(currentDate.getFullYear(), tournament.month, tournament.day);
}

function canShowOomProjection(tournament) {
    if (!tournament || tournament.completed || tournament.editorDisabled || !getMainOomProjectionTournamentKey(tournament)) return false;
    const identity = `${tournament.specialType || ''} ${tournament.sourceName || ''} ${tournament.name || ''}`;
    if (/qualifier|kwalifikac/i.test(identity) || !isMainOrderOfMeritRankingTournament(tournament)) return false;
    const year = currentDate.getFullYear();
    if (typeof isTournamentScheduledForCareerYear === 'function' && !isTournamentScheduledForCareerYear(tournament, year)) return false;
    const start = getOomProjectionTournamentStart(tournament);
    const end = new Date(year, tournament.endMonth ?? tournament.month, tournament.endDay ?? tournament.day, 23, 59, 59, 999);
    if (end < start) end.setFullYear(year + 1);
    return Number.isFinite(start.getTime()) && end >= currentDate;
}

function renderOomProjectionCalendarButton(tournament, index) {
    if (!canShowOomProjection(tournament)) return '';
    return `<button type="button" class="btn-sign planning-event-link" onclick="openOomProjectionFromCalendar(${index})">${escapeHtml(trOomProjection('shortcut'))}</button>`;
}

function openOomProjectionFromCalendar(index) {
    const tournament = tournamentDatabase[index];
    if (!canShowOomProjection(tournament)) return;
    selectedOomProjectionTournament = tournament;
    showPdcRankings('provisional');
}

function updateOomProjectionRanking(list) {
    const note = document.getElementById('pdc-projection-note');
    const projection = selectedOomProjectionTournament
        && getMainOomProvisionalRanking(getCareerProfilePlayers(), selectedOomProjectionTournament, currentDate);
    if (!projection) {
        note.textContent = '';
        list.innerHTML = `<p class="ranking-search-empty">${escapeHtml(trOomProjection('empty'))}</p>`;
        attachRankingProfileLinks(list, 'provisional');
        return;
    }

    note.textContent = trOomProjection('explanation', { year: projection.defendedYear });
    const rows = projection.rows.map(({ candidate, currentRank, projectedRank, rankChange, defending, projectedMoney }) => {
        const change = rankChange > 0 ? `↑${rankChange}` : rankChange < 0 ? `↓${Math.abs(rankChange)}` : '—';
        const direction = rankChange > 0 ? 'up' : rankChange < 0 ? 'down' : '';
        return `<tr data-ranking-row data-player-name="${escapeHtml(candidate.name)}" data-player-country="${escapeHtml(candidate.country)}"${isCurrentPlayer(candidate) ? ' class="oom-projection-me"' : ''}>
            <td><strong>#${projectedRank}</strong> <span class="oom-projection-${direction || 'flat'}">${change}</span>
                <small>${escapeHtml(trOomProjection('fromRank', { rank: currentRank }))}</small></td>
            <td><button class="oom-projection-player" type="button" data-player-id="${escapeHtml(candidate.id)}">
                ${getFlagImg(candidate.country)} ${escapeHtml(candidate.name)}</button></td>
            <td>${planningMoney(defending)}</td><td><strong>${planningMoney(projectedMoney)}</strong></td>
        </tr>`;
    }).join('');
    list.innerHTML = `${projection.totalDefending ? '' : `<p class="planning-note">${escapeHtml(trOomProjection('noDefence'))}</p>`}
        <table class="planning-table oom-projection-table" aria-label="${escapeHtml(trOomProjection('title'))}">
            <thead><tr>${['rank', 'player', 'defending', 'balance'].map(key =>
                `<th scope="col">${escapeHtml(trOomProjection(key))}</th>`).join('')}</tr></thead>
            <tbody>${rows}</tbody>
        </table>`;
    attachRankingProfileLinks(list, 'provisional');
}

function renderOomProjectionRanking(list) {
    const select = document.getElementById('pdc-projection-event');
    const options = tournamentDatabase.map((tournament, index) => ({ tournament, index }))
        .filter(({ tournament }) => canShowOomProjection(tournament))
        .sort((a, b) => getOomProjectionTournamentStart(a.tournament) - getOomProjectionTournamentStart(b.tournament));
    const selected = options.find(({ tournament }) => tournament === selectedOomProjectionTournament) || options[0];
    selectedOomProjectionTournament = selected?.tournament || null;
    document.getElementById('pdc-projection-label').textContent = trOomProjection('tournament');
    select.parentElement.hidden = !selected;
    select.replaceChildren(...options.map(({ tournament, index }) => {
        const option = document.createElement('option');
        option.value = String(index);
        const date = getOomProjectionTournamentStart(tournament).toLocaleDateString(currentLang);
        option.textContent = `${getTournamentDisplayName(tournament)} · ${date}`;
        return option;
    }));
    if (selected) select.value = String(selected.index);
    select.onchange = () => {
        selectedOomProjectionTournament = tournamentDatabase[Number(select.value)];
        updateOomProjectionRanking(list);
    };
    updateOomProjectionRanking(list);
}

function updateOomProjectionNavigation(active) {
    const button = document.getElementById('btn-rank-provisional');
    button.setAttribute('aria-pressed', String(active));
    document.getElementById('pdc-projection-controls').hidden = !active;
}

function refreshOomProjectionTranslations() {
    const button = document.getElementById('btn-rank-provisional');
    if (button) button.textContent = trOomProjection('title');
}

refreshOomProjectionTranslations();
