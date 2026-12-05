const CROWN_MASTERS_TYPE = 'classicMasters';
const CROWN_MASTERS_QUALIFIER_TYPE = 'classicMastersQualifier';
const CROWN_MASTERS_NAME = 'Crown Masters';
const CROWN_MASTERS_QUALIFIER_NAME = 'Crown Masters Qualifier';
const CROWN_MASTERS_FIELD_SIZE = 32;
const CROWN_MASTERS_AUTOMATIC_PLACES = 24;
const CROWN_MASTERS_QUALIFYING_PLACES = 8;
const CROWN_MASTERS_SECONDARY_TOUR_PLACES = 8;
const CROWN_MASTERS_QUALIFICATION_VERSION = 2;
const CROWN_MASTERS_DRAW_VERSION = 2;
const CROWN_MASTERS_PRELIMINARY_SEED_ORDER = Object.freeze([
    1, 32, 16, 17, 8, 25, 9, 24, 4, 29, 13, 20, 5, 28, 12, 21,
    2, 31, 15, 18, 7, 26, 10, 23, 3, 30, 14, 19, 6, 27, 11, 22
]);
const CROWN_MASTERS_GROUP_TEXT = {
    pl: { groups: 'Faza grupowa', group: 'Grupa', points: 'Pkt', sets: 'Sety', play: 'Rozegraj mecz grupowy', simulate: 'Symuluj mecze AI' },
    en: { groups: 'Group stage', group: 'Group', points: 'Pts', sets: 'Sets', play: 'Play group match', simulate: 'Simulate AI matches' },
    de: { groups: 'Gruppenphase', group: 'Gruppe', points: 'Pkt.', sets: 'Sätze', play: 'Gruppenspiel spielen', simulate: 'KI-Spiele simulieren' },
    nl: { groups: 'Groepsfase', group: 'Groep', points: 'Ptn', sets: 'Sets', play: 'Speel groepswedstrijd', simulate: 'Simuleer AI-wedstrijden' }
};
const CROWN_MASTERS_TEXT = Object.freeze({
    pl: Object.freeze({ qualified: 'Awansujesz do turnieju {name}!', automatic: 'Masz już bezpośredni awans do turnieju {name}.', complete: 'Kwalifikacje do turnieju {name} zostały zakończone.' }),
    en: Object.freeze({ qualified: 'You qualify for {name}!', automatic: 'You have already qualified directly for {name}.', complete: 'The qualifier for {name} is complete.' }),
    de: Object.freeze({ qualified: 'Du qualifizierst dich für {name}!', automatic: 'Du bist bereits direkt für {name} qualifiziert.', complete: 'Die Qualifikation für {name} ist beendet.' }),
    nl: Object.freeze({ qualified: 'Je plaatst je voor {name}!', automatic: 'Je bent al rechtstreeks geplaatst voor {name}.', complete: 'De kwalificatie voor {name} is afgerond.' })
});

function trCrownMasters(key, values = {}) {
    const language = typeof currentLang === 'string' ? currentLang : 'pl';
    return (CROWN_MASTERS_TEXT[language]?.[key] || CROWN_MASTERS_TEXT.pl[key] || key)
        .replace(/\{(\w+)\}/g, (_, name) => values[name] ?? `{${name}}`);
}

function getCrownMastersCalendarTournament(tournamentOrName) {
    if (tournamentOrName && typeof tournamentOrName === 'object') return tournamentOrName;
    const name = String(tournamentOrName || '');
    if (!name || typeof tournamentDatabase === 'undefined' || !Array.isArray(tournamentDatabase)) return null;
    return tournamentDatabase.find(tournament => tournament?.name === name || tournament?.sourceName === name) || null;
}

function getCrownMastersSearchableName(tournamentOrName) {
    const tournament = getCrownMastersCalendarTournament(tournamentOrName);
    return `${typeof tournamentOrName === 'string' ? tournamentOrName : ''} ${tournament?.name || ''} ${tournament?.sourceName || ''}`
        .toLocaleLowerCase('pl');
}

function isCrownMastersTournament(tournamentOrName = (typeof activeTournament !== 'undefined' ? activeTournament : null)) {
    if(typeof isWomensWorldMatchplayTournament==='function'&&isWomensWorldMatchplayTournament(tournamentOrName))return false;
    if(typeof isWomensSeriesTournament==='function'&&isWomensSeriesTournament(tournamentOrName))return false;
    if (typeof hasTournamentEditorQualification === 'function' && hasTournamentEditorQualification(tournamentOrName)) return false;
    if (typeof hasCareerTourEntryOverride === 'function' && hasCareerTourEntryOverride(tournamentOrName)) return false;
    const tournament = getCrownMastersCalendarTournament(tournamentOrName);
    if (tournament?.specialType === CROWN_MASTERS_TYPE) return true;
    const name = getCrownMastersSearchableName(tournamentOrName);
    return !name.includes('qualifier') && !name.includes('kwalifikacj')
        && (name.includes('crown masters') || name.includes('winmau world masters'));
}

function isCrownMastersQualifierTournament(tournamentOrName = (typeof activeTournament !== 'undefined' ? activeTournament : null)) {
    if(typeof isWomensWorldMatchplayTournament==='function'&&isWomensWorldMatchplayTournament(tournamentOrName))return false;
    if (typeof hasTournamentEditorQualification === 'function' && hasTournamentEditorQualification(tournamentOrName)) return false;
    if (typeof hasCareerTourEntryOverride === 'function' && hasCareerTourEntryOverride(tournamentOrName)) return false;
    const tournament = getCrownMastersCalendarTournament(tournamentOrName);
    if (tournament?.specialType === CROWN_MASTERS_QUALIFIER_TYPE) return true;
    const name = getCrownMastersSearchableName(tournamentOrName);
    return (name.includes('crown masters') || name.includes('winmau world masters'))
        && (name.includes('qualifier') || name.includes('kwalifikacj'));
}

function getCrownMastersPlayerKey(candidate) {
    if (!candidate || candidate.isBye) return '';
    return candidate.id || `${candidate.sourceName || candidate.name || ''}|${candidate.country || ''}`;
}

function getCrownMastersCandidates(candidates) {
    const source = Array.isArray(candidates)
        ? candidates
        : (typeof getPdcTourCardPlayers === 'function' ? getPdcTourCardPlayers(true) : []);
    const unique = new Map();
    source.forEach(candidate => {
        if (!candidate || candidate.isBye || candidate.isWorldCupGuest || !candidate.name) return;
        if (typeof isRetiredPlayer === 'function' && isRetiredPlayer(candidate)) return;
        const key = getCrownMastersPlayerKey(candidate);
        if (key && !unique.has(key)) unique.set(key, candidate);
    });
    return [...unique.values()];
}

function isCrownMastersCandidateAvailable(candidate) {
    return Boolean(candidate && !candidate.isBye)
        && (typeof isPlayerAvailableForPlay !== 'function' || isPlayerAvailableForPlay(candidate));
}

function compareCrownMastersOom(first, second) {
    return (Number(second?.prizeMoney) || 0) - (Number(first?.prizeMoney) || 0)
        || (Number(second?.ovr ?? second?.overall) || 0) - (Number(first?.ovr ?? first?.overall) || 0)
        || String(first?.name || '').localeCompare(String(second?.name || ''), 'pl');
}

function compareCrownMastersPreseason(first, second) {
    return (Number(second?.ovr ?? second?.overall) || 0) - (Number(first?.ovr ?? first?.overall) || 0)
        || (Number(second?.prizeMoney) || 0) - (Number(first?.prizeMoney) || 0)
        || String(first?.name || '').localeCompare(String(second?.name || ''), 'pl');
}

function getCrownMastersMainTournament(tournamentOrName) {
    const tournament = getCrownMastersCalendarTournament(tournamentOrName);
    if (isCrownMastersTournament(tournament)) return tournament;
    if (!isCrownMastersQualifierTournament(tournament) || !Array.isArray(tournamentDatabase)) return null;
    const linkedNames = [tournament.qualifierFor, tournament.sourceQualifierFor].filter(Boolean);
    return tournamentDatabase.find(candidate => linkedNames.includes(candidate?.name) || linkedNames.includes(candidate?.sourceName))
        || tournamentDatabase.find(candidate => candidate?.specialType === CROWN_MASTERS_TYPE)
        || null;
}

function getCrownMastersQualifierTournament(mainTournament) {
    const main = getCrownMastersMainTournament(mainTournament);
    if (!main || !Array.isArray(tournamentDatabase)) return null;
    return tournamentDatabase.find(candidate => candidate?.specialType === CROWN_MASTERS_QUALIFIER_TYPE
        && [main.name, main.sourceName].filter(Boolean).includes(candidate.qualifierFor))
        || tournamentDatabase.find(candidate => candidate?.specialType === CROWN_MASTERS_QUALIFIER_TYPE)
        || null;
}

function resolveCrownMastersPlayerKeys(keys, candidates) {
    const players = getCrownMastersCandidates(candidates);
    const byKey = new Map(players.map(candidate => [getCrownMastersPlayerKey(candidate), candidate]));
    return (Array.isArray(keys) ? keys : []).map(key => byKey.get(key)).filter(Boolean);
}

function completeCrownMastersSecondaryTourLeaders(ranked, fallback, excludedKeys) {
    const selected = [];
    const used = new Set(excludedKeys || []);
    const add = candidate => {
        const key = getCrownMastersPlayerKey(candidate);
        if (!key || used.has(key) || selected.length >= CROWN_MASTERS_SECONDARY_TOUR_PLACES) return;
        used.add(key);
        selected.push(candidate);
    };
    ranked.forEach(add);
    fallback.forEach(add);
    return selected;
}

function buildCrownMastersQualificationState(candidates, referenceDate) {
    const all = getCrownMastersCandidates(candidates);
    const date = referenceDate instanceof Date ? referenceDate : new Date(referenceDate || Date.now());
    const safeDate = Number.isNaN(date.getTime()) ? new Date(2026, 0, 28) : date;
    const previousYear = safeDate.getFullYear() - 1;
    const ranked = [...all].sort(compareCrownMastersOom);
    const finalOom = typeof player === 'undefined' ? null : player?.pdcTourCardSeasons?.[previousYear]?.snapshot?.top64;
    const automatic = getCrownMastersCandidates([...resolveCrownMastersPlayerKeys(finalOom, all), ...ranked])
        .slice(0, CROWN_MASTERS_AUTOMATIC_PLACES);
    const cardHolders = ranked.filter(candidate => candidate.hasTourCard === true);
    const automaticKeys = new Set(automatic.map(getCrownMastersPlayerKey));
    const challengeRanked = getPdcPreviousSecondaryTourRanking(all, 'challengeTour', previousYear)
        .filter(candidate => !candidate.hasTourCard);
    const developmentRanked = getPdcPreviousSecondaryTourRanking(all, 'developmentTour', previousYear)
        .filter(candidate => !candidate.hasTourCard);
    // The opening career season has no playable 2025 tours to archive.
    const challengeFallback = previousYear === 2025 && !challengeRanked.length && typeof getChallengeTourEligiblePlayers === 'function'
        ? getChallengeTourEligiblePlayers(all).sort(compareCrownMastersPreseason) : [];
    const developmentFallback = previousYear === 2025 && !developmentRanked.length && typeof getDevelopmentTourEligiblePlayers === 'function'
        ? getDevelopmentTourEligiblePlayers(all, safeDate).filter(candidate => !candidate.hasTourCard).sort(compareCrownMastersPreseason) : [];
    const challengeLeaders = completeCrownMastersSecondaryTourLeaders(
        challengeRanked,
        challengeFallback,
        automaticKeys
    );

    const usedForDevelopment = new Set([...automaticKeys, ...challengeLeaders.map(getCrownMastersPlayerKey)]);
    const developmentLeaders = completeCrownMastersSecondaryTourLeaders(
        developmentRanked,
        developmentFallback,
        usedForDevelopment
    );
    const womensArchive = typeof womensSeriesSeason === 'function' ? womensSeriesSeason(previousYear, false) : null;
    const womensRanking = Array.isArray(womensArchive?.finalRanking) && womensArchive.closed
        ? resolveCrownMastersPlayerKeys(womensArchive.finalRanking.map(row => row.id), all)
        : typeof getWomensSeriesOrderOfMerit === 'function'
        ? getWomensSeriesOrderOfMerit(all, { year: previousYear, includeZero: false })
        : [];
    const womensLeaders = completeCrownMastersSecondaryTourLeaders(
        womensRanking.filter(candidate => !candidate.hasTourCard), [],
        new Set([...usedForDevelopment, ...developmentLeaders.map(getCrownMastersPlayerKey)])
    );

    const qualifierPlayers = [];
    const qualifierKeys = new Set(automaticKeys);
    const addQualifier = candidate => {
        const key = getCrownMastersPlayerKey(candidate);
        if (!key || qualifierKeys.has(key)) return;
        qualifierKeys.add(key);
        qualifierPlayers.push(candidate);
    };
    cardHolders.forEach(addQualifier);
    challengeLeaders.forEach(addQualifier);
    developmentLeaders.forEach(addQualifier);
    womensLeaders.forEach(addQualifier);

    return {
        version: CROWN_MASTERS_QUALIFICATION_VERSION,
        year: safeDate.getFullYear(),
        qualifyingPlaces: CROWN_MASTERS_QUALIFYING_PLACES,
        automaticPlayerIds: automatic.map(getCrownMastersPlayerKey),
        challengeTourPlayerIds: challengeLeaders.map(getCrownMastersPlayerKey),
        developmentTourPlayerIds: developmentLeaders.map(getCrownMastersPlayerKey),
        womensSeriesPlayerIds: womensLeaders.map(getCrownMastersPlayerKey),
        qualifierPlayerIds: qualifierPlayers.map(getCrownMastersPlayerKey),
        qualifiedPlayerIds: [],
        completed: false
    };
}

function canUseCrownMastersQualification(state, main, year) {
    if (state?.year !== year || !Array.isArray(state.automaticPlayerIds) || !Array.isArray(state.qualifierPlayerIds)) return false;
    if (state.version === CROWN_MASTERS_QUALIFICATION_VERSION) return true;
    const qualifier = getCrownMastersQualifierTournament(main);
    return state.version === 1 && (main.completed || state.completed || qualifier?.completed
        || (typeof activeTournament !== 'undefined' && (activeTournament === main || activeTournament === qualifier)
            && typeof tournamentBracket !== 'undefined' && tournamentBracket?.length > 1));
}

function ensureCrownMastersQualificationState(tournamentOrName, candidates, referenceDate = (typeof currentDate !== 'undefined' ? currentDate : null)) {
    const mainTournament = getCrownMastersMainTournament(tournamentOrName);
    if (!mainTournament) return null;
    const date = referenceDate instanceof Date ? referenceDate : new Date(referenceDate || Date.now());
    const year = Number.isNaN(date.getTime()) ? 2026 : date.getFullYear();
    const existing = mainTournament.crownMastersQualification;
    if (canUseCrownMastersQualification(existing, mainTournament, year)) {
        if (!Array.isArray(existing.qualifiedPlayerIds)) existing.qualifiedPlayerIds = [];
        return existing;
    }
    const state = buildCrownMastersQualificationState(candidates, date);
    mainTournament.crownMastersQualification = state;
    return state;
}

function previewCrownMastersQualification(tournamentOrName, candidates, referenceDate) {
    const mainTournament = getCrownMastersMainTournament(tournamentOrName);
    if (!mainTournament) return null;
    const date = referenceDate instanceof Date ? referenceDate : new Date(referenceDate || Date.now());
    const year = Number.isNaN(date.getTime()) ? 2026 : date.getFullYear();
    const saved = mainTournament.crownMastersQualification;
    if (canUseCrownMastersQualification(saved, mainTournament, year)) return saved;
    return buildCrownMastersQualificationState(candidates, date);
}

function getCrownMastersQualifierParticipants(qualifierTournament, candidates) {
    const state = ensureCrownMastersQualificationState(qualifierTournament, candidates);
    return resolveCrownMastersPlayerKeys(state?.qualifierPlayerIds, candidates);
}

function isCareerPlayerAutomaticallyQualifiedForCrownMasters(qualifierTournament, candidate = (typeof player !== 'undefined' ? player : null)) {
    const state = ensureCrownMastersQualificationState(qualifierTournament);
    return Boolean(state?.automaticPlayerIds?.includes(getCrownMastersPlayerKey(candidate)));
}

function isCareerPlayerEligibleForCrownMastersQualifier(qualifierTournament, candidate = (typeof player !== 'undefined' ? player : null)) {
    const state = ensureCrownMastersQualificationState(qualifierTournament);
    return Boolean(state?.qualifierPlayerIds?.includes(getCrownMastersPlayerKey(candidate)));
}

function createCrownMastersBye() {
    return { name: '(BYE)', isBye: true, country: 'Brak', ovr: 0, overall: 0 };
}

function shuffleCrownMastersPlayers(players, random = Math.random) {
    const result = [...players];
    for (let index = result.length - 1; index > 0; index--) {
        const target = Math.floor(random() * (index + 1));
        [result[index], result[target]] = [result[target], result[index]];
    }
    return result;
}

function createCrownMastersGroups(participants, year, random = Math.random) {
    const entrants = getCrownMastersCandidates(participants).filter(isCrownMastersCandidateAvailable).sort(compareCrownMastersOom);
    const exempt = Math.min(32, Math.max(0, entrants.length - 32));
    const directSeedIds = entrants.slice(0, exempt).map(getCrownMastersPlayerKey);
    const groupSeeds = entrants.slice(exempt, exempt + 32);
    const groups = Array.from({ length: 32 }, (_, index) => ({
        members: groupSeeds[index] ? [getCrownMastersPlayerKey(groupSeeds[index])] : []
    }));
    shuffleCrownMastersPlayers(entrants.slice(exempt + 32), random).forEach((candidate, index) => {
        groups[index % 32].members.push(getCrownMastersPlayerKey(candidate));
    });
    for (const group of groups) group.matches = createRoundRobinMatches(group.members.length);
    return { year, phase: 'groups', directSeedIds, groups };
}

function getCrownMastersGroupStage(tournament = activeTournament) {
    const stage = tournament?.crownMastersGroupStage;
    return stage?.phase === 'groups' && stage.year === currentDate.getFullYear() ? stage : null;
}

function getCrownMastersGroupStandings(group) {
    const rows = getRoundRobinStandings(group);
    const difference = row => row.legsWon - row.legsLost;
    const compare = (a, b) => b.points - a.points || difference(b) - difference(a) || b.legsWon - a.legsWon;
    rows.sort(compare);
    for (let i = 0; i < rows.length;) {
        let end = i + 1;
        while (end < rows.length && compare(rows[i], rows[end]) === 0) end++;
        const tied = rows.slice(i, end);
        const indices = tied.map(row => row.memberIndex);
        const headToHead = tied.length === 2 && group.matches.find(match => match.played
            && indices.includes(match.p1Index) && indices.includes(match.p2Index));
        if (headToHead) tied.sort((a, b) => Number(b.memberIndex === headToHead.winnerIndex) - Number(a.memberIndex === headToHead.winnerIndex));
        else tied.sort((a, b) => b.scored / Math.max(1, b.darts) - a.scored / Math.max(1, a.darts)
            || a.memberIndex - b.memberIndex);
        rows.splice(i, tied.length, ...tied);
        i = end;
    }
    return rows;
}

function getCrownMastersGroupPlayers(stage) {
    const players = new Map(getCrownMastersCandidates().map(candidate => [getCrownMastersPlayerKey(candidate), candidate]));
    if (stage.withdrawnCareer) players.delete(getCrownMastersPlayerKey(player));
    return players;
}

function getPendingCrownMastersGroupMatch(stage, players) {
    const careerKey = getCrownMastersPlayerKey(player);
    if (stage.withdrawnCareer || !isCrownMastersCandidateAvailable(player)) return null;
    for (const [groupIndex, group] of stage.groups.entries()) {
        const ownIndex = group.members.indexOf(careerKey);
        if (ownIndex < 0) continue;
        const matchIndex = group.matches.findIndex(match => !match.played
            && (match.p1Index === ownIndex || match.p2Index === ownIndex));
        if (matchIndex < 0) continue;
        const match = group.matches[matchIndex];
        const careerFirst = match.p1Index === ownIndex;
        return { groupIndex, matchIndex, careerFirst, opponent: players.get(group.members[careerFirst ? match.p2Index : match.p1Index]) };
    }
    return null;
}

function* prepareCrownMastersKnockout(includeCareer = false) {
    const stage = getCrownMastersGroupStage();
    if (!stage) return false;
    const players = getCrownMastersGroupPlayers(stage);
    const format = getCrownMastersMatchFormat(activeTournament, 64);
    for (const group of stage.groups) {
        for (const [index, match] of group.matches.entries()) {
            if (match.played) continue;
            const p1 = players.get(group.members[match.p1Index]);
            const p2 = players.get(group.members[match.p2Index]);
            if (!includeCareer && isCrownMastersCandidateAvailable(player)
                && ((p1 && isCurrentPlayer(p1)) || (p2 && isCurrentPlayer(p2)))) continue;
            const result = simulateAImatch(p1, p2, format);
            recordRoundRobinMatch(group, index, result.winner === p1, result.p1Score, result.p2Score, result);
            yield;
        }
    }
    if (stage.groups.some(group => group.matches.some(match => !match.played))) return false;

    const available = key => {
        const candidate = players.get(key);
        return isCrownMastersCandidateAvailable(candidate) ? candidate : createCrownMastersBye();
    };
    const winners = stage.groups.map(group => getCrownMastersGroupStandings(group)
        .map(row => group.members[row.memberIndex]).find(key => isCrownMastersCandidateAvailable(players.get(key))));
    stage.groupWinnerIds = winners.map(key => key || null);
    tournamentBracket = CROWN_MASTERS_PRELIMINARY_SEED_ORDER.flatMap(seed => [
        available(stage.directSeedIds[seed - 1]), available(winners[32 - seed])
    ]);
    tournamentRound = tournamentBracket.length;
    stage.phase = 'knockout';
    return true;
}

function showCrownMastersGroups() {
    const stage = getCrownMastersGroupStage();
    if (!stage) return false;
    const modal = document.getElementById('crown-masters-groups');
    const players = getCrownMastersGroupPlayers(stage);
    const pending = getPendingCrownMastersGroupMatch(stage, players);
    const text = CROWN_MASTERS_GROUP_TEXT[typeof currentLang === 'string' ? currentLang : 'en'] || CROWN_MASTERS_GROUP_TEXT.en;
    const groups = stage.groups.map((group, index) => {
        if (!group.members.length) return '';
        const rows = getCrownMastersGroupStandings(group).map(row => {
            const name = players.get(group.members[row.memberIndex])?.name || '—';
            return `<tr><td>${escapeHtml(name)}</td><td>${row.points}</td><td>${row.legsWon}:${row.legsLost}</td></tr>`;
        }).join('');
        return `<details${pending?.groupIndex === index ? ' open' : ''}><summary>${text.group} ${index + 1}</summary>
            <table aria-label="${text.group} ${index + 1}"><thead><tr><td></td><th scope="col">${text.points}</th><th scope="col">${text.sets}</th></tr></thead><tbody>${rows}</tbody></table>
        </details>`;
    }).join('');
    modal.querySelector('h2').textContent = `${activeTournament.name} · ${text.groups}`;
    modal.querySelector('[data-crown-groups]').innerHTML = groups;
    const play = modal.querySelector('[data-crown-play]');
    play.hidden = !pending;
    play.textContent = text.play;
    modal.querySelector('[data-crown-simulate]').textContent = text.simulate;
    modal.style.display = 'flex';
    return true;
}

async function simulateCrownMastersGroups() {
    if (!getCrownMastersGroupStage()) return false;
    const result = await runTournamentSimulation(async () => {
        const advanced = await runTournamentSimulationSteps(prepareCrownMastersKnockout(), t('t-simulation-groups'), 0);
        if (advanced) {
            document.getElementById('crown-masters-groups').style.display = 'none';
            showBracket();
        } else showCrownMastersGroups();
        return true;
    }, { onRestored: showCrownMastersGroups });
    if (result) saveGame(true);
    return result;
}

function startCrownMastersGroupMatch() {
    if (currentMatch || isTournamentSimulationBusy()) return false;
    const stage = getCrownMastersGroupStage();
    const pending = stage && getPendingCrownMastersGroupMatch(stage, getCrownMastersGroupPlayers(stage));
    if (!pending) return false;
    if (!isCrownMastersCandidateAvailable(pending.opponent)) {
        recordRoundRobinMatch(stage.groups[pending.groupIndex], pending.matchIndex, pending.careerFirst,
            pending.careerFirst ? 3 : 0, pending.careerFirst ? 0 : 3);
        return simulateCrownMastersGroups();
    }
    if (typeof maybeBeginPreTournamentPressConference === 'function'
        && maybeBeginPreTournamentPressConference(activeTournament, pending.opponent, startCrownMastersGroupMatch)) return true;
    tournamentBracket = [player, pending.opponent];
    tournamentRound = 64;
    document.getElementById('crown-masters-groups').style.display = 'none';
    startTournamentMatch();
    if (currentMatch) {
        const { groupIndex, matchIndex, careerFirst } = pending;
        currentMatch.crownMastersGroupMatch = { groupIndex, matchIndex, careerFirst };
    }
    return Boolean(currentMatch);
}

function finishCrownMastersGroupMatch(playerWon, match) {
    const stage = getCrownMastersGroupStage();
    const { groupIndex, matchIndex, careerFirst } = match.crownMastersGroupMatch;
    const firstScored = (match.stats?.p1AccumulatedScore || 0) + (501 - match.p1Score);
    const secondScored = (match.stats?.p2AccumulatedScore || 0) + (501 - match.p2Score);
    const stats = {
        p1Scored: careerFirst ? firstScored : secondScored, p2Scored: careerFirst ? secondScored : firstScored,
        p1Darts: careerFirst ? match.stats?.p1TotalDarts : match.stats?.p2TotalDarts,
        p2Darts: careerFirst ? match.stats?.p2TotalDarts : match.stats?.p1TotalDarts
    };
    if (!stage || !recordRoundRobinMatch(stage.groups[groupIndex], matchIndex, careerFirst ? playerWon : !playerWon,
        careerFirst ? match.p1Sets : match.p2Sets, careerFirst ? match.p2Sets : match.p1Sets, stats)) return false;
    currentMatch = null;
    tournamentBracket = [];
    showScreen('screen-hub');
    const remaining = prepareCrownMastersKnockout();
    let step = remaining.next();
    while (!step.done) step = remaining.next();
    if (step.value) showBracket();
    else showCrownMastersGroups();
    saveGame(true);
    return true;
}

function completeCrownMastersQualifier(qualifierTournament, qualifiedPlayers, candidates) {
    const mainTournament = getCrownMastersMainTournament(qualifierTournament);
    const state = ensureCrownMastersQualificationState(qualifierTournament, candidates);
    if (!mainTournament || !state) return null;
    const entrantKeys = new Set(state.qualifierPlayerIds);
    const qualifiers = getCrownMastersCandidates(qualifiedPlayers)
        .filter(candidate => entrantKeys.has(getCrownMastersPlayerKey(candidate)))
        .slice(0, CROWN_MASTERS_QUALIFYING_PLACES);
    state.qualifiedPlayerIds = qualifiers.map(getCrownMastersPlayerKey);
    state.completed = state.qualifiedPlayerIds.length === CROWN_MASTERS_QUALIFYING_PLACES;
    qualifierTournament.completed = state.completed;
    return state;
}

function getCrownMastersMainParticipants(mainTournament, candidates) {
    const qualifierTournament = getCrownMastersQualifierTournament(mainTournament);
    const state = ensureCrownMastersQualificationState(mainTournament, candidates);
    if (!state) return [];
    if (!state.completed && qualifierTournament?.completed !== true) {
        // Awaryjna migracja: normalny kalendarz zawsze rozgrywa kwalifikator dzień
        // wcześniej. Uzupełnienie zapobiega pustej obsadzie w ręcznie zmienionym zapisie.
        state.qualifiedPlayerIds = state.qualifierPlayerIds.slice(0, CROWN_MASTERS_QUALIFYING_PLACES);
        state.completed = true;
        state.migratedWithoutQualifier = true;
    }
    const allCandidates = getCrownMastersCandidates(candidates);
    const automatic = resolveCrownMastersPlayerKeys(state.automaticPlayerIds, allCandidates);
    const qualifiers = resolveCrownMastersPlayerKeys(state.qualifiedPlayerIds, allCandidates);
    const unavailableKeys = new Set([...automatic, ...qualifiers]
        .filter(candidate => !isCrownMastersCandidateAvailable(candidate))
        .map(getCrownMastersPlayerKey));
    const field = getCrownMastersCandidates([...automatic, ...qualifiers]);
    for (let index = field.length - 1; index >= 0; index--) {
        if (!isCrownMastersCandidateAvailable(field[index])) field.splice(index, 1);
    }
    const used = new Set(field.map(getCrownMastersPlayerKey));
    const addReplacement = candidate => {
        const key = getCrownMastersPlayerKey(candidate);
        if (!key || used.has(key) || field.length >= CROWN_MASTERS_FIELD_SIZE
            || !isCrownMastersCandidateAvailable(candidate)) return;
        used.add(key);
        field.push(candidate);
    };
    resolveCrownMastersPlayerKeys(state.mainReplacementPlayerIds, allCandidates).forEach(addReplacement);
    resolveCrownMastersPlayerKeys(state.qualifierPlayerIds, allCandidates).forEach(addReplacement);
    allCandidates.sort(compareCrownMastersOom).forEach(addReplacement);
    state.mainReplacementPlayerIds = field
        .filter(candidate => !state.automaticPlayerIds.includes(getCrownMastersPlayerKey(candidate))
            && !state.qualifiedPlayerIds.includes(getCrownMastersPlayerKey(candidate)))
        .map(getCrownMastersPlayerKey);
    state.mainWithdrawnPlayerIds = [...unavailableKeys];

    // Rozstawienie musi zawierać dokładnie 16 aktywnych uczestników. Gdy ktoś
    // wycofa się przed losowaniem, kolejny dostępny automatyczny uczestnik
    // awansuje na listę rozstawionych zamiast pozostawiać pusty slot.
    const fieldByKey = new Map(field.map(candidate => [getCrownMastersPlayerKey(candidate), candidate]));
    const seeds = [];
    const seedKeys = new Set();
    const addSeed = candidate => {
        const key = getCrownMastersPlayerKey(candidate);
        if (!key || seedKeys.has(key) || !fieldByKey.has(key) || seeds.length >= 16) return;
        seedKeys.add(key);
        seeds.push(candidate);
    };
    resolveCrownMastersPlayerKeys(state.automaticPlayerIds, field).forEach(addSeed);
    [...field].sort(compareCrownMastersOom).forEach(addSeed);
    state.mainSeedPlayerIds = seeds.map(getCrownMastersPlayerKey);
    return field.slice(0, CROWN_MASTERS_FIELD_SIZE);
}

function buildCrownMastersDraw(participants, tournament, random = Math.random) {
    const entrants = getCrownMastersCandidates(participants);
    const state = tournament?.crownMastersQualification;
    const byKey = new Map(entrants.map(candidate => [getCrownMastersPlayerKey(candidate), candidate]));
    const seeds = [];
    const resolvedSeedKeys = new Set();
    const addSeed = candidate => {
        const key = getCrownMastersPlayerKey(candidate);
        if (!key || resolvedSeedKeys.has(key) || seeds.length >= 16) return;
        resolvedSeedKeys.add(key);
        seeds.push(candidate);
    };
    const requestedSeedKeys = state?.mainSeedPlayerIds?.length
        ? state.mainSeedPlayerIds
        : (state?.automaticPlayerIds || []).slice(0, 16);
    requestedSeedKeys.map(key => byKey.get(key)).filter(Boolean).forEach(addSeed);
    [...entrants].sort(compareCrownMastersOom).forEach(addSeed);
    if (state) state.mainSeedPlayerIds = seeds.map(getCrownMastersPlayerKey);
    const seedKeys = new Set(seeds.map(getCrownMastersPlayerKey));
    const unseeded = shuffleCrownMastersPlayers(entrants.filter(candidate => !seedKeys.has(getCrownMastersPlayerKey(candidate))), random);
    const seedOrder = [1, 16, 8, 9, 4, 13, 5, 12, 2, 15, 7, 10, 3, 14, 6, 11];
    const draw = new Array(CROWN_MASTERS_FIELD_SIZE);
    for (let index = 0; index < 16; index++) {
        draw[index * 2] = seeds[seedOrder[index] - 1] || unseeded.shift() || createCrownMastersBye();
        draw[index * 2 + 1] = unseeded.shift() || createCrownMastersBye();
    }
    if (tournament) tournament.crownMastersDrawVersion = CROWN_MASTERS_DRAW_VERSION;
    return draw;
}

function shouldRefreshCrownMastersOpeningDraw(tournament, bracket, round = CROWN_MASTERS_FIELD_SIZE) {
    if (!isCrownMastersTournament(tournament) || Number(round) !== CROWN_MASTERS_FIELD_SIZE) return false;
    const entries = Array.isArray(bracket) ? bracket : [];
    if (tournament?.crownMastersDrawVersion !== CROWN_MASTERS_DRAW_VERSION
        || entries.length !== CROWN_MASTERS_FIELD_SIZE
        || entries.some(candidate => !candidate || candidate.isBye)) return true;

    const seedIds = tournament?.crownMastersQualification?.mainSeedPlayerIds || [];
    if (seedIds.length !== 16 || new Set(seedIds).size !== 16) return true;
    const seedKeys = new Set(seedIds);
    return entries.some((candidate, index) => {
        const isSeed = seedKeys.has(getCrownMastersPlayerKey(candidate));
        return index % 2 === 0 ? !isSeed : isSeed;
    });
}

function getCrownMastersPrizeMoney(tournamentOrName, round, won) {
    if (isCrownMastersQualifierTournament(tournamentOrName)) {
        if (won) return 0;
        return ({ 64: 750, 32: 1000, 16: 2500 })[Number(round)] || 0;
    }
    if (!isCrownMastersTournament(tournamentOrName)) return 0;
    if (won && Number(round) === 2) return 100000;
    return ({ 2: 50000, 4: 30000, 8: 17500, 16: 10000, 32: 5000 })[Number(round)] || 0;
}

function getCrownMastersMatchFormat(tournamentOrName, round) {
    if (isCrownMastersQualifierTournament(tournamentOrName)) {
        return { type: 'sets', setsToWin: 3, legsPerSet: 2 };
    }
    const setsToWin = Number(round) >= 32 ? 3 : Number(round) >= 8 ? 4 : Number(round) === 4 ? 5 : 6;
    return { type: 'sets', setsToWin, legsPerSet: 2 };
}

function getCrownMastersQualifierOutcomeMessage(qualifierTournament, candidate = (typeof player !== 'undefined' ? player : null)) {
    const mainTournament = getCrownMastersMainTournament(qualifierTournament);
    const state = mainTournament?.crownMastersQualification;
    const qualified = state?.qualifiedPlayerIds?.includes(getCrownMastersPlayerKey(candidate));
    const name = mainTournament?.name || CROWN_MASTERS_NAME;
    if (qualified) return trCrownMasters('qualified', { name });
    if (state?.automaticPlayerIds?.includes(getCrownMastersPlayerKey(candidate))) return trCrownMasters('automatic', { name });
    return trCrownMasters('complete', { name });
}
