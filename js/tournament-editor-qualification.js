// Career-owned entry rules. The same selection is used by the draw and preview.
const TOURNAMENT_EDITOR_RANKINGS = {
    open: 'prizeMoney', oom: 'prizeMoney', protour: 'proTourPrizeMoney', pc: 'pcPrizeMoney',
    europeanTour: 'europeanTourPrizeMoney', challengeTour: 'challengeTourPrizeMoney', developmentTour: 'developmentTourPrizeMoney', womensSeries:'womensSeriesPrizeMoney'
};

function getTournamentEditorNativeRouteDefinitions(tournament) {
    const name = String(tournament?.sourceName || tournament?.name || '');
    if (!tournament || hasTournamentEditorQualification(tournament)) return [];
    if (/(?:world(?: darts)?|global darts) championship/i.test(name)
        && typeof buildWorldChampionshipQualification === 'function')
        return buildWorldChampionshipQualification([]).categories.filter(route => route.key !== 'oomFallback');
    if (!isTournamentEditorNativeTarget(tournament)) return [];
    if (tournament.specialType === 'ukOpen'
        || /(?:uk|british) open/i.test(name)
        || typeof isWomensWorldMatchplayTournament === 'function' && isWomensWorldMatchplayTournament(tournament)
        || typeof isWomensSeriesTournament === 'function' && isWomensSeriesTournament(tournament)) return [];
    if (typeof isContinentalTourTournament === 'function' && isContinentalTourTournament(tournament))
        return [{ key: 'oom16', requested: 16 }, { key: 'pt16', requested: 16 },
            ...Object.entries(CONTINENTAL_QUALIFIER_PATHS).map(([key, path]) => ({ key, requested: path.places }))];
    const groups = typeof getRankingQualificationGroups === 'function'
        ? getRankingQualificationGroups(tournament, [], true) : null;
    if (groups?.length) return groups.map(group => ({ key: group.key, requested: group.places }));
    const capacity = getTournamentEditorNativeQualifierCapacity(tournament);
    return capacity ? [{ key: 'field', label: 'Field', requested: capacity }] : [];
}

function applyTournamentEditorNativeQualificationGroups(tournament, groups, candidates, referenceDate = currentDate) {
    if (!tournament?.editorNativeRoutes?.length) return groups;
    const used = new Set(), key = getTournamentEditorPlayerKey;
    const result = [];
    groups.forEach(group => {
        const routes = tournament.editorNativeRoutes.filter(route => route.nativeKey === group.key);
        const reserved = getTournamentEditorReservedResultKeys(routes, candidates, referenceDate, used);
        routes.forEach((route, index) => {
            const pool = getTournamentEditorNativeRoutePool(tournament, route, candidates, referenceDate);
            const players = pool.filter(candidate => !used.has(key(candidate))
                && (route.source === 'tournament' || !reserved.has(key(candidate)))).slice(0, route.places);
            players.forEach(candidate => used.add(key(candidate)));
            const confirmed = route.source === 'tournament' ? getTournamentEditorResultSource(route, candidates, referenceDate).confirmed : false;
            result.push({ key: `native-${group.key}-${index}`, nativeKey: group.key, places: route.places, players,
                label: getTournamentEditorNativeRouteLabel(route), editorRoute: route,
                confirmed, pending: route.source === 'tournament' && !confirmed, eligible: [] });
        });
        const remaining = group.places - routes.reduce((sum, route) => sum + route.places, 0);
        if (remaining > 0) {
            const ranking = { oom16: 'oom', pt16: 'protour', pc64: 'pc', et32: 'europeanTour' }[group.key];
            const rankingPool = ranking ? getTournamentEditorRanking(candidates, ranking).filter(candidate =>
                !(typeof isContinentalTourTournament === 'function' && isContinentalTourTournament(tournament))
                || candidate.hasTourCard === true) : [];
            const pool = getTournamentEditorCandidates([...(group.players || []), ...rankingPool]);
            const players = pool.filter(candidate => candidate && !candidate.isBye && !used.has(key(candidate))).slice(0, remaining);
            players.forEach(candidate => used.add(key(candidate)));
            result.push({ ...group, places: remaining, players, nativeKey: group.key });
        }
    });
    return result;
}

function normalizeTournamentEditorNativeRoutes(raw, tournament) {
    if (raw == null || Array.isArray(raw) && !raw.length) return null;
    const definitions = getTournamentEditorNativeRouteDefinitions(tournament);
    if (!Array.isArray(raw) || raw.length > 128 || hasTournamentEditorQualification(tournament))
        throw new Error('Invalid native qualification routes');
    const totals = new Map();
    return raw.map(value => {
        const definition = definitions.find(route => route.key === value?.nativeKey);
        const total = (totals.get(value?.nativeKey) || 0) + (value?.places || 0);
        if (!definition || !Number.isInteger(value.places)
            || value.places < 1 || value.places > definition.requested
            || total > definition.requested
            || ![...Object.keys(TOURNAMENT_EDITOR_RANKINGS), 'country', 'tourRanking', 'tournament'].includes(value.source))
            throw new Error('Invalid native qualification routes');
        totals.set(value.nativeKey, total);
        const route = { nativeKey: value.nativeKey, source: value.source, places: value.places };
        if (value.source === 'tournament') {
            if (typeof value.tournamentKey !== 'string' || !value.tournamentKey.trim() || value.tournamentKey.length > 120
                || /[\u0000-\u001f\u007f]/.test(value.tournamentKey)) throw new Error('Invalid native qualification routes');
            route.tournamentKey = value.tournamentKey.trim();
        }
        if (value.source === 'tourRanking') {
            if (typeof value.tourId !== 'string' || !value.tourId.trim() || value.tourId.length > 1000
                || /[\u0000-\u001f\u007f]/.test(value.tourId)) throw new Error('Invalid native qualification routes');
            route.tourId = value.tourId.trim();
        }
        if (value.source === 'country') {
            if (typeof value.country !== 'string' || !value.country.trim() || value.country.length > 80
                || /[\u0000-\u001f\u007f]/.test(value.country)
                || !Object.hasOwn(TOURNAMENT_EDITOR_RANKINGS, value.ranking)) throw new Error('Invalid native qualification routes');
            route.country = value.country.trim(); route.ranking = value.ranking;
        }
        return route;
    });
}

function validateTournamentEditorNativeRouteLinks(tournament, routes, events = tournamentDatabase, tours = null) {
    validateTournamentEditorCycleRankingLinks(tournament, routes, events, tours);
    validateTournamentEditorResultSourceLinks(tournament, routes, events);
}

function validateTournamentEditorCycleRankingLinks(tournament, routes, events = tournamentDatabase, tours = null) {
    if (!routes?.length) return;
    const availableTours = tours || (typeof getCareerCalendarEditorState === 'function' ? getCareerCalendarEditorState().tours : []);
    routes.filter(route => route.source === 'tourRanking').forEach(route => {
        const tour = availableTours.find(candidate => candidate.id === route.tourId && !candidate.removed && candidate.ranking === 'own');
        const tourEvents = events.filter(event => event.editorCycle === 'custom'
            ? tour && String(event.editorTourName || '').trim().toLocaleLowerCase() === tour.name.toLocaleLowerCase()
            : typeof getCareerEditorTourId === 'function' && getCareerEditorTourId(event) === route.tourId);
        const start = new Date(2027, tournament.month, tournament.day);
        if (!tour || !tourEvents.length || tourEvents.some(event => event === tournament
            || new Date(2027, event.endMonth ?? event.month, event.endDay ?? event.day) >= start))
            throw new Error('Invalid cycle ranking qualification');
    });
}

function validateTournamentEditorEventTourLinks(tournament, events = tournamentDatabase, tours = null) {
    for (const [routes, message] of [[tournament.editorNativeRoutes, 'invalidNativeRoute'],
        [tournament.editorQualification?.routes, 'invalidTourRoute']]) {
        try { validateTournamentEditorCycleRankingLinks(tournament, routes, events, tours); }
        catch (_error) { throw new Error(typeof trTournamentEditor === 'function' ? trTournamentEditor(message) : 'Invalid cycle ranking qualification'); }
        try { validateTournamentEditorResultSourceLinks(tournament, routes, events); }
        catch (_error) { throw new Error(typeof trTournamentEditor === 'function' ? trTournamentEditor('invalidTournamentSource') : 'Invalid tournament result source'); }
    }
}

function getTournamentEditorCycleRankingPool(route, candidates, referenceDate) {
    if (typeof getCareerTourRanking !== 'function' || typeof getCareerTourPrizeMoney !== 'function'
        || typeof getCareerCalendarEditorState !== 'function') return [];
    const tour = getCareerCalendarEditorState().tours.find(candidate => candidate.id === route.tourId);
    if (!tour || tour.removed || tour.ranking !== 'own') return [];
    return getCareerTourRanking(route.tourId, candidates, referenceDate.getFullYear())
        .filter(candidate => getCareerTourPrizeMoney(candidate, route.tourId, referenceDate.getFullYear()) > 0);
}

function getTournamentEditorNativeRoutePool(tournament, route, candidates, referenceDate) {
    const all = getTournamentEditorCandidates(candidates).filter(candidate =>
        isTournamentEditorCandidateEligible({ ...tournament, editorQualification: { card: 'all' } }, candidate, referenceDate));
    if (route.source === 'tourRanking') {
        // Rank the whole cycle first; an unavailable leader passes the place down.
        return getTournamentEditorCycleRankingPool(route, all, referenceDate);
    }
    if (route.source === 'tournament') return getTournamentEditorResultSource(route, all, referenceDate).players;
    return getTournamentEditorRanking(all.filter(candidate => route.source !== 'country'
        || matchesTournamentEditorCountry(candidate, route.country)), route.source === 'country' ? route.ranking : route.source);
}

function getTournamentEditorNativeRouteLabel(route) {
    const text = key => typeof trTournamentEditor === 'function' ? trTournamentEditor(key) : key;
    if (route.source === 'tournament') {
        const event = typeof tournamentDatabase !== 'undefined' && tournamentDatabase.find(candidate =>
            [candidate.sourceName, candidate.name].includes(route.tournamentKey));
        return `${text('tournament')} · ${event?.name || route.tournamentKey}`;
    }
    if (route.source === 'tourRanking') {
        const tour = typeof getCareerCalendarEditorState === 'function'
            ? getCareerCalendarEditorState().tours.find(candidate => candidate.id === route.tourId) : null;
        return `${text('tourRanking')} · ${tour?.name || route.tourId}`;
    }
    return route.source === 'country' ? `${typeof t === 'function' ? t(route.country) : route.country} · ${text(route.ranking)}` : text(route.source);
}

function isTournamentEditorResultSource(event) {
    return Boolean(event && !event.isDoubles && !['doubles', 'teams'].includes(event.editorTeamMode)
        && !['worldCup', 'worldCupQualifier', 'worldCupQualifiers'].includes(event.specialType));
}

function validateTournamentEditorResultSourceLinks(tournament, routes, events = tournamentDatabase) {
    const totals = new Map();
    (routes || []).filter(route => route.source === 'tournament').forEach(route => {
        const source = events.find(event => [event.sourceName, event.name].includes(route.tournamentKey));
        const total = (totals.get(route.tournamentKey) || 0) + route.places;
        const capacity = isTournamentEditorQualifier(source) ? source.editorQualification.qualifyingPlaces
            : source?.editorFieldSize || 1024;
        if (!source || source === tournament || !isTournamentEditorResultSource(source) || total > capacity
            || new Date(2027, source.endMonth ?? source.month, source.endDay ?? source.day)
                >= new Date(2027, tournament.month, tournament.day)) throw new Error('Invalid tournament result source');
        totals.set(route.tournamentKey, total);
    });
}

function getTournamentEditorResultSource(route, candidates, referenceDate = currentDate) {
    const event = typeof tournamentDatabase !== 'undefined' && tournamentDatabase.find(candidate =>
        [candidate.sourceName, candidate.name].includes(route.tournamentKey));
    const year = referenceDate.getFullYear();
    if (!event?.completed || !isTournamentEditorResultSource(event)) return { confirmed: false, players: [] };
    const all = getTournamentEditorCandidates(candidates);
    const byKey = new Map(all.map(candidate => [getTournamentEditorPlayerKey(candidate), candidate]));
    if (isTournamentEditorQualifier(event)) {
        const result = event.editorQualifierResults;
        return { confirmed: result?.year === year, players: result?.year === year
            ? (result.playerKeys || []).map(key => byKey.get(key)).filter(Boolean) : [] };
    }
    const placements = new Map();
    // Older saves can recover current-season finishes from the existing ledger.
    all.forEach(candidate => {
        if (candidate.seasonStats?.year !== year) return;
        (candidate.seasonStats.results || []).filter(result => [event.sourceName, event.name]
            .includes(result.sourceTournament || result.tournament)).forEach(result => {
            const place = result.won ? 1 : Number(result.round);
            if (Number.isFinite(place) && place >= 1) placements.set(getTournamentEditorPlayerKey(candidate), place);
        });
    });
    const confirmed = event.editorResultYear === year || event.editorResultYear == null && placements.size > 0;
    if (!confirmed) return { confirmed: false, players: [] };
    const history = event.matchHistory;
    const historyKeys = new Map(all.map(candidate => [candidate.id ? `id:${candidate.id}`
        : `name:${String(candidate.name || '').trim()}|${String(candidate.country || '').trim()}`, getTournamentEditorPlayerKey(candidate)]));
    if (history?.version === 1) (history.blocks || []).filter(block => block.type === 'round').forEach(block => {
        (block.matches || []).forEach(match => {
            const firstWon = Number(match[2]) > Number(match[3]);
            if (Number(match[2]) === Number(match[3])) return;
            const winner = history.players?.[match[firstWon ? 0 : 1]]?.[0];
            const loser = history.players?.[match[firstWon ? 1 : 0]]?.[0];
            const loserKey = historyKeys.get(loser), winnerKey = historyKeys.get(winner);
            if (byKey.has(loserKey)) placements.set(loserKey, Number(block.round));
            if (Number(block.round) === 2 && byKey.has(winnerKey)) placements.set(winnerKey, 1);
        });
    });
    const players = [...placements].filter(([key]) => byKey.has(key))
        .sort(([first, firstPlace], [second, secondPlace]) => firstPlace - secondPlace
            || (typeof sortContinentalQualificationRank === 'function'
                ? sortContinentalQualificationRank(byKey.get(first), byKey.get(second))
                : (Number(byKey.get(second).prizeMoney) || 0) - (Number(byKey.get(first).prizeMoney) || 0)))
        .map(([key]) => byKey.get(key));
    return { confirmed, players };
}

function populateTournamentEditorResultSourceOptions(select, selected = '') {
    select.innerHTML = '';
    appendTournamentEditorOption(select, '', trTournamentEditor('selectTournamentSource'));
    tournamentDatabase.filter(event => event !== tournamentEditorSelected && isTournamentEditorResultSource(event))
        .forEach(event => appendTournamentEditorOption(select, tournamentEditorKey(event), event.name));
    select.value = selected || '';
}

function getTournamentEditorReservedResultKeys(routes, candidates, referenceDate, excluded = new Set()) {
    const totals = new Map();
    (routes || []).filter(route => route.source === 'tournament').forEach(route =>
        totals.set(route.tournamentKey, (totals.get(route.tournamentKey) || 0) + route.places));
    return new Set([...totals].flatMap(([tournamentKey, places]) =>
        getTournamentEditorResultSource({ tournamentKey }, candidates, referenceDate).players
            .filter(candidate => !excluded.has(getTournamentEditorPlayerKey(candidate))).slice(0, places).map(getTournamentEditorPlayerKey)));
}

function getTournamentEditorQualificationRouteSignature(tournament, candidates, referenceDate) {
    const routes = tournament?.editorNativeRoutes || [];
    let signature = JSON.stringify(routes);
    if (routes.some(route => route.source === 'tournament')) signature += '|results:' + JSON.stringify(
        routes.filter(route => route.source === 'tournament').map(route => {
            const result = getTournamentEditorResultSource(route, candidates, referenceDate);
            return [route.tournamentKey, result.confirmed, result.players.map(getTournamentEditorPlayerKey)];
        }));
    return signature;
}

function hasTournamentEditorQualification(tournamentOrName) {
    const tournament = typeof tournamentOrName === 'string'
        ? (typeof tournamentDatabase !== 'undefined' ? tournamentDatabase.find(event =>
            event.name === tournamentOrName || event.sourceName === tournamentOrName) : null)
        : tournamentOrName;
    return tournament?.editorQualification?.mode === 'custom';
}

function isTournamentEditorQualifier(tournament) {
    return hasTournamentEditorQualification(tournament) && tournament.editorQualification.kind === 'qualifier';
}

function getTournamentEditorPlayerKey(candidate) {
    if (!candidate || candidate.isBye) return '';
    return candidate.id || `${candidate.name || ''}|${candidate.country || ''}`;
}

function getTournamentEditorCandidates(candidates) {
    const source = Array.isArray(candidates) ? candidates : [
        ...(typeof pdcPlayers !== 'undefined' && Array.isArray(pdcPlayers) ? pdcPlayers : []),
        ...(typeof player !== 'undefined' && player?.name ? [player] : [])
    ];
    const unique = new Map();
    source.forEach(candidate => {
        const key = getTournamentEditorPlayerKey(candidate);
        if (key && !unique.has(key)) unique.set(key, candidate);
    });
    return [...unique.values()];
}

function matchesTournamentEditorCountry(candidate, country) {
    const required = String(country || '').trim().toLocaleLowerCase();
    return Boolean(required) && required === String(candidate?.country || '').trim().toLocaleLowerCase();
}

function getTournamentEditorGender(tournament) {
    if (typeof isWorldCupQualifierTournament === 'function' && isWorldCupQualifierTournament(tournament)
        && typeof getWorldCupRosterEvent === 'function') return getWorldCupRosterEvent()?.editorGender || 'all';
    return tournament?.editorGender || 'all';
}

function isTournamentEditorGenderEligible(tournament, candidate) {
    const gender = getTournamentEditorGender(tournament);
    if (!['male', 'female'].includes(gender)) return true;
    if (Array.isArray(candidate?.players)) return candidate.players.every(member => isTournamentEditorGenderEligible(tournament, member));
    return Boolean(candidate) && (candidate.gender === 'female' ? 'female' : 'male') === gender;
}

function isTournamentEditorGenderChangeLocked(tournament, gender) {
    if ((tournament?.editorGender || 'all') === (gender || 'all')) return false;
    const keys = [tournament?.name, tournament?.sourceName].filter(Boolean);
    if (typeof tournamentDatabase !== 'undefined' && tournamentDatabase.some(event => event !== tournament
        && (keys.includes(event.qualifierFor) || isTournamentEditorQualifier(event) && keys.includes(event.editorQualification.targetKey))
        && (event.completed || typeof isTournamentEditorActive === 'function' && isTournamentEditorActive(event)))) return true;
    return typeof isWorldCupTournament === 'function' && isWorldCupTournament(tournament)
        && typeof worldCupState !== 'undefined' && Boolean(worldCupState && !worldCupState.completed);
}

function normalizeTournamentEditorCities(value) {
    const entries = value == null || value === '' ? [] : typeof value === 'string' ? value.split(/[;\r\n]+/) : value;
    if (!Array.isArray(entries)) throw new Error('Invalid cities');
    const nonempty = entries.filter(city => typeof city !== 'string' || city.trim());
    if (nonempty.length > 50) throw new Error('Invalid cities');
    const cities = nonempty.map(city => {
        if (typeof city !== 'string') throw new Error('Invalid cities');
        const text = city.normalize('NFC').trim().replace(/\s+/g, ' ');
        if (text.length > 80 || /[\u0000-\u001f\u007f]/.test(text)) throw new Error('Invalid cities');
        return text;
    }).filter(Boolean);
    return [...new Map(cities.map(city => [city.toLocaleLowerCase(), city])).values()];
}

function isTournamentEditorCityEligible(tournament, candidate) {
    if (!Array.isArray(tournament?.editorCities) || !tournament.editorCities.length) return true;
    if (Array.isArray(candidate?.players)) return candidate.players.length > 0
        && candidate.players.every(member => isTournamentEditorCityEligible(tournament, member));
    const hometown = typeof candidate?.hometown === 'string'
        ? candidate.hometown.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase() : '';
    return Boolean(hometown) && tournament.editorCities.some(city => city.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase() === hometown);
}

function isTournamentEditorCandidateEligible(tournament, candidate, referenceDate, options = {}) {
    const rules = tournament.editorQualification;
    if (!isTournamentEditorGenderEligible(tournament, candidate)) return false;
    if (!isTournamentEditorCityEligible(tournament, candidate)) return false;
    if (typeof isCareerEditorAccessEligible === 'function' && !isCareerEditorAccessEligible(tournament, candidate, referenceDate)) return false;
    if (!candidate || candidate.isBye || candidate.retired === true
        || (!options.ignoreAvailability && typeof isPlayerAvailableForPlay === 'function' && !isPlayerAvailableForPlay(candidate))) return false;
    if ((Number(candidate.ovr ?? candidate.overall) || 0) < (Number(tournament.minOvr) || 0)) return false;
    if (rules.card === 'holders' && candidate.hasTourCard !== true) return false;
    if (rules.card === 'nonholders' && candidate.hasTourCard === true) return false;
    if (rules.minAge || rules.maxAge) {
        const age = typeof getPlayerAge === 'function' ? getPlayerAge(candidate, referenceDate)
            : Number.isInteger(candidate.birthYear) ? referenceDate.getFullYear() - candidate.birthYear : null;
        if (age === null || age < (rules.minAge || 0) || age > (rules.maxAge || 100)) return false;
    }
    return !rules.countries?.length || rules.countries.some(country => matchesTournamentEditorCountry(candidate, country));
}

function getTournamentEditorRanking(candidates, source) {
    const property = TOURNAMENT_EDITOR_RANKINGS[source] || 'prizeMoney';
    return [...candidates].sort((first, second) => (Number(second[property]) || 0) - (Number(first[property]) || 0)
        || String(getTournamentEditorPlayerKey(first)).localeCompare(String(getTournamentEditorPlayerKey(second))));
}

function getTournamentEditorLinkedMain(qualifier) {
    return tournamentDatabase.find(event => event !== qualifier
        && [event.sourceName, event.name].filter(Boolean).includes(qualifier.editorQualification?.targetKey));
}

function isTournamentEditorNativeTarget(tournament) {
    if (!tournament || hasTournamentEditorQualification(tournament) || tournament.qualifierFor
        || /qualifier|kwalifikac/i.test(`${tournament.specialType || ''} ${tournament.sourceName || tournament.name || ''}`)) return false;
    const name = String(tournament.sourceName || tournament.name || '').toLowerCase();
    return !/world cup|global cup|puchar narodów|grand slam|champion's slam|premier|global darts league/.test(name)
        && !['worldCup', 'worldCupQualifier', 'worldCupQualifiers'].includes(tournament.specialType);
}

function getTournamentEditorNativeQualifierCapacity(tournament) {
    if (!isTournamentEditorNativeTarget(tournament)) return 0;
    if (tournament.isEditorTournament === true) return Number(tournament.editorFieldSize) || 32;
    const name = String(tournament.sourceName || tournament.name || '').toLowerCase();
    if (typeof isContinentalTourTournament === 'function' && isContinentalTourTournament(tournament))
        return typeof CONTINENTAL_QUALIFIER_PATHS !== 'undefined'
            ? CONTINENTAL_QUALIFIER_PATHS.host.places : 4;
    if (typeof getWorldMastersTournamentRound === 'function'
        && (typeof isWorldMastersTournament === 'function' && isWorldMastersTournament(tournament)
            || typeof isWorldMastersFinalsTournament === 'function' && isWorldMastersFinalsTournament(tournament)))
        return getWorldMastersTournamentRound(tournament);
    if (/players championship finals|pro players finals/.test(name)) return 64;
    if (/players championship|pro players cup/.test(name)) return 128;
    if (/uk open|british open/.test(name) || tournament.specialType === 'ukOpen') return 160;
    if (/world championship|global championship/.test(name)) return 128;
    // Other fixed built-in knockout fields use 32 places. Dynamic secondary tours
    // can vary with eligibility, so their draw applies the available places.
    if (/challenge tour|development tour/.test(name)) return null;
    return 32;
}

function getTournamentEditorNativeQualifierWinners(main, candidates, referenceDate = currentDate) {
    if (!isTournamentEditorNativeTarget(main) || typeof tournamentDatabase === 'undefined') return [];
    const targetKey = String(main.sourceName || main.name || '');
    const byKey = new Map(getTournamentEditorCandidates(candidates).map(candidate => [getTournamentEditorPlayerKey(candidate), candidate]));
    const used = new Set();
    return tournamentDatabase.filter(event => isTournamentEditorQualifier(event)
        && !(main.editorNativeRoutes || []).some(route => route.source === 'tournament'
            && [event.sourceName, event.name].includes(route.tournamentKey))
        && event.editorQualification.targetKey === targetKey && event.completed
        && event.editorQualifierResults?.year === referenceDate.getFullYear()).flatMap(event =>
        (event.editorQualifierResults.playerKeys || []).slice(0, event.editorQualification.qualifyingPlaces)).flatMap(key => {
        const candidate = byKey.get(key);
        if (!candidate || used.has(key) || !isTournamentEditorGenderEligible(main, candidate)
            || (typeof isCareerEditorAccessEligible === 'function' && !isCareerEditorAccessEligible(main, candidate, referenceDate))
            || (Number(candidate.ovr ?? candidate.overall) || 0) < (Number(main.minOvr) || 0)
            || (typeof isPlayerAvailableForPlay === 'function' && !isPlayerAvailableForPlay(candidate))) return [];
        used.add(key);
        return [candidate];
    });
}

function applyTournamentEditorNativeQualifierDraw(main, draw, candidates, referenceDate = currentDate) {
    if (!Array.isArray(draw) || !draw.length || typeof isContinentalTourTournament === 'function'
        && isContinentalTourTournament(main)) return draw;
    const winners = getTournamentEditorNativeQualifierWinners(main, candidates, referenceDate);
    if (!winners.length) return draw;
    const result = [...draw];
    const key = getTournamentEditorPlayerKey;
    const existing = new Set(result.map(key).filter(Boolean));
    const winnerKeys = new Set(winners.map(key));
    const protectedCount = Math.min(16, Math.floor(result.length / 2), Math.max(0, result.length - winnerKeys.size));
    const protectedKeys = new Set(getTournamentEditorRanking(result.filter(candidate => candidate && !candidate.isBye
        && !winnerKeys.has(key(candidate))), 'oom').slice(0, protectedCount).map(key));
    winners.forEach(winner => {
        const winnerKey = key(winner);
        if (existing.has(winnerKey)) return;
        let index = result.findLastIndex(candidate => !candidate || candidate.isBye);
        if (index < 0) {
            const replaceable = result.map((candidate, slot) => ({ candidate, slot }))
                .filter(entry => entry.candidate && !protectedKeys.has(key(entry.candidate))
                    && !winnerKeys.has(key(entry.candidate)))
                .sort((first, second) => (Number(first.candidate.prizeMoney) || 0) - (Number(second.candidate.prizeMoney) || 0));
            index = replaceable[0]?.slot ?? -1;
        }
        if (index < 0) return;
        existing.delete(key(result[index]));
        result[index] = winner;
        existing.add(winnerKey);
    });
    return result;
}

function resolveTournamentEditorPlayIn(tournament, route, pool, index, year, resolve) {
    const history = tournament.editorPlayIn?.year === year ? tournament.editorPlayIn.routes : null;
    const cached = history?.[index];
    if (cached) {
        const byKey = new Map(pool.map(candidate => [getTournamentEditorPlayerKey(candidate), candidate]));
        return cached.qualified.map(key => byKey.get(key)).filter(Boolean);
    }
    const ranked = getTournamentEditorRanking(pool, 'oom');
    const champions = route.source === 'champions' ? ranked.filter(candidate => candidate.seasonStats?.year === year
        && candidate.seasonStats.results?.some(result => result.won)).slice(0, route.places) : [];
    let remaining = ranked.filter(candidate => !champions.includes(candidate));
    const seats = route.places - champions.length;
    if (!resolve) return champions.concat(remaining.slice(0, seats));
    const results = [];
    while (seats > 0 && remaining.length > seats) {
        remaining = shuffle(remaining);
        const count = Math.min(remaining.length - seats, Math.floor(remaining.length / 2));
        const next = remaining.slice(count * 2);
        for (let index = 0; index < count * 2; index += 2) {
            const first = remaining[index], second = remaining[index + 1];
            const result = simulateAImatch(first, second, { type: 'legs', legsToWin: 6 });
            if (result.winner && !result.winner.isBye) next.push(result.winner);
            results.push({ first: getTournamentEditorPlayerKey(first), second: getTournamentEditorPlayerKey(second),
                score: [result.p1Score, result.p2Score] });
        }
        remaining = next;
    }
    const selected = champions.concat(seats ? remaining : []);
    if (!history) tournament.editorPlayIn = { year, routes: {} };
    tournament.editorPlayIn.routes[index] = { qualified: selected.map(getTournamentEditorPlayerKey), results };
    return selected;
}

function isTournamentEditorSeedingValid(routes, fieldSize) {
    const seeded = routes.filter(route => route.seeded === true);
    return seeded.length <= 1 && seeded.every(route => route.places <= fieldSize / 2);
}

function getTournamentEditorQualificationGroups(tournament, candidates, referenceDate = currentDate, options = {}) {
    if (typeof hasCareerTourEntryOverride === 'function' && hasCareerTourEntryOverride(tournament)) return getCareerTourEntryGroups(tournament, candidates, referenceDate, options);
    if (!hasTournamentEditorQualification(tournament)) return [];
    const rules = tournament.editorQualification;
    const all = getTournamentEditorCandidates(candidates);
    let eligible = all.filter(candidate => isTournamentEditorCandidateEligible(tournament, candidate, referenceDate, options));
    if (isTournamentEditorQualifier(tournament)) {
        const main = getTournamentEditorLinkedMain(tournament);
        if (main && !options.automaticOnly) {
            const automaticKeys = new Set(hasTournamentEditorQualification(main)
                ? getTournamentEditorQualificationGroups(main, all, referenceDate, { automaticOnly: true })
                    .flatMap(group => group.players.map(getTournamentEditorPlayerKey))
                : typeof isContinentalTourTournament === 'function' && isContinentalTourTournament(main)
                    && typeof buildContinentalAutomaticField === 'function'
                    ? Object.values(buildContinentalAutomaticField(all, main)).flat().map(getTournamentEditorPlayerKey)
                    : /(?:world(?: darts)?|global darts) championship/i.test(main.sourceName || main.name || '')
                        && typeof buildWorldChampionshipQualification === 'function'
                        ? buildWorldChampionshipQualification(all, referenceDate, main).categories
                            .filter(category => category.key !== 'oomFallback').flatMap(category => category.playerIds) : []);
            eligible = eligible.filter(candidate => isTournamentEditorGenderEligible(main, candidate)
                && (hasTournamentEditorQualification(main)
                ? isTournamentEditorCandidateEligible(main, candidate, referenceDate)
                : (Number(candidate.ovr ?? candidate.overall) || 0) >= (Number(main.minOvr) || 0))
                && !automaticKeys.has(getTournamentEditorPlayerKey(candidate)));
            const previousQualifiers = tournamentDatabase.filter(event => event !== tournament
                && isTournamentEditorQualifier(event) && event.editorQualification.targetKey === rules.targetKey
                && event.completed && event.editorQualifierResults?.year === referenceDate.getFullYear());
            const qualifiedKeys = new Set(previousQualifiers.flatMap(event => event.editorQualifierResults.playerKeys));
            eligible = eligible.filter(candidate => !qualifiedKeys.has(getTournamentEditorPlayerKey(candidate)));
        }
    }
    const reservedKeys = getTournamentEditorReservedResultKeys(rules.routes, eligible, referenceDate);
    if (!isTournamentEditorQualifier(tournament)) (rules.routes || []).filter(route => ['qualifier', 'tournament'].includes(route.source)).forEach(route => {
        if (route.source === 'tournament') return;
        const qualifier = tournamentDatabase.find(event => [event.sourceName, event.name].filter(Boolean).includes(route.qualifierKey));
        if (qualifier?.completed && qualifier.editorQualifierResults?.year === referenceDate.getFullYear()) {
            qualifier.editorQualifierResults.playerKeys.forEach(key => reservedKeys.add(key));
        }
    });
    const routes = (rules.routes || []).filter(route => !options.automaticOnly || !['qualifier', 'tournament'].includes(route.source));
    const indexedRoutes = routes.map((route, index) => ({ route, index }));
    indexedRoutes.sort((first, second) => Number(second.route.seeded === true) - Number(first.route.seeded === true));
    const groups = new Array(routes.length);
    const used = new Set();
    for (const { route, index } of indexedRoutes) {
        let players = [], pending = false, confirmed = false, pool = [];
        if (route.source === 'tournament') {
            const result = getTournamentEditorResultSource(route, eligible, referenceDate);
            confirmed = result.confirmed; pending = !confirmed; players = result.players;
        } else if (route.source === 'qualifier') {
            const qualifier = tournamentDatabase.find(event => [event.sourceName, event.name].filter(Boolean).includes(route.qualifierKey));
            const result = qualifier?.editorQualifierResults;
            confirmed = Boolean(qualifier?.completed && result?.year === referenceDate.getFullYear());
            pending = !confirmed;
            if (confirmed && route.seeded === true) {
                const byKey = new Map(eligible.map(candidate => [getTournamentEditorPlayerKey(candidate), candidate]));
                players = result.playerKeys.map(key => byKey.get(key)).filter(Boolean);
            } else {
                const resultKeys = new Set(confirmed ? result.playerKeys : []);
                players = eligible.filter(candidate => resultKeys.has(getTournamentEditorPlayerKey(candidate)));
            }
            if (pending && qualifier) pool = getTournamentEditorQualificationGroups(qualifier, all, referenceDate)
                .flatMap(group => group.players);
        } else {
            pool = eligible.filter(candidate => !reservedKeys.has(getTournamentEditorPlayerKey(candidate))
                && (route.source !== 'country' || matchesTournamentEditorCountry(candidate, route.country)));
            if (['playIn', 'champions'].includes(route.source)) {
                pool = pool.filter(candidate => !used.has(getTournamentEditorPlayerKey(candidate)));
                const year = referenceDate.getFullYear();
                players = resolveTournamentEditorPlayIn(tournament, route, pool, index, year, options.resolvePlayIn === true);
                pending = !(tournament.editorPlayIn?.year === year && tournament.editorPlayIn.routes[index]);
                confirmed = !pending;
            } else players = route.source === 'tourRanking' ? getTournamentEditorCycleRankingPool(route, pool, referenceDate)
                : getTournamentEditorRanking(pool, route.source === 'country' ? route.ranking || 'oom' : route.source);
        }
        // Claim the seeded route first while keeping the displayed route order.
        players = players.filter(candidate => !used.has(getTournamentEditorPlayerKey(candidate))).slice(0, route.places);
        players.forEach(candidate => used.add(getTournamentEditorPlayerKey(candidate)));
        groups[index] = { key: `editor-${index}`, source: route.source, qualifierKey: route.qualifierKey,
            country: route.country, ranking: route.ranking, tourId: route.tourId, tournamentKey: route.tournamentKey,
            places: route.places, players, pending, confirmed, eligible: pool,
            ...(route.seeded === true ? { seeded: true } : {}) };
    }
    return groups;
}

function getTournamentEditorEntry(tournament, candidates, referenceDate = currentDate, options = {}) {
    const groups = getTournamentEditorQualificationGroups(tournament, candidates, referenceDate, options);
    const qualified = groups.flatMap(group => group.players);
    const selected = typeof applyTournamentEditorInvitations === 'function'
        ? applyTournamentEditorInvitations(tournament, qualified, candidates, referenceDate, options) : qualified;
    const participants = selected.slice(0, tournament.editorStructure?.seededDraw?.entrants ?? selected.length);
    return { participants, seeds: groups.find(group => group.seeded)?.players || [] };
}

function getTournamentEditorParticipants(tournament, candidates, referenceDate = currentDate, options = {}) {
    return getTournamentEditorEntry(tournament, candidates, referenceDate, options).participants;
}

function getTournamentEditorSpreadSlot(index, bits) {
    let slot = 0;
    for (let bit = 0; bit < bits; bit++) slot = slot * 2 + ((index >> bit) & 1);
    return slot;
}

function getTournamentEditorPairSeedOrder(pairCount) {
    // Mirrored tiers place seeds 1 and 4 in one half, and 2 and 3 in the other.
    let order = [0];
    for (let size = 2; size <= pairCount; size *= 2) {
        order = order.flatMap(index => [index, size - 1 - index]);
    }
    return order;
}

function buildTournamentEditorSeededDraw(entrants, size, seeds, splitOpening = false) {
    const seedSet = new Set(seeds);
    const remaining = entrants.filter(candidate => !seedSet.has(candidate));
    const randomOrder = values => typeof shuffle === 'function' ? shuffle(values) : values;
    const byes = size - entrants.length, pairs = [];
    if (splitOpening) {
        const first = randomOrder(remaining.slice(0, seeds.length));
        const second = randomOrder(remaining.slice(seeds.length));
        seeds.forEach(seed => pairs.push([seed, null]));
        first.forEach((candidate, index) => pairs.push([candidate, second[index]]));
    } else {
        const opponents = randomOrder(remaining);
        seeds.forEach((seed, index) => pairs.push([seed, index < byes ? null : opponents.shift()]));
        for (let index = seeds.length; index < byes && opponents.length; index++) pairs.push([opponents.shift(), null]);
        while (opponents.length) pairs.push([opponents.shift(), opponents.shift()]);
    }
    const draw = Array.from({ length: size }, () => ({ name: '(BYE)', isBye: true, country: 'Brak', ovr: 0, overall: 0 }));
    getTournamentEditorPairSeedOrder(size / 2).forEach((index, slot) => {
        pairs[index]?.forEach((candidate, side) => { if (candidate) draw[slot * 2 + side] = candidate; });
    });
    return draw;
}
function buildTournamentEditorDraw(tournament, participants, seeds = []) {
    const size = typeof getCareerTourFieldSize === 'function' ? getCareerTourFieldSize(tournament) : Number(tournament.editorFieldSize) || 32;
    const real = participants.filter(candidate => candidate && !candidate.isBye);
    const seeded = tournament.editorStructure?.seededDraw;
    if (seeds.length) return buildTournamentEditorSeededDraw(real, size, seeds);
    if (seeded && real.length >= seeded.entrants) {
        const entrants = real.slice(0, seeded.entrants);
        const ranked = seeded.source === 'oom' ? getTournamentEditorRanking(entrants, 'oom') : entrants;
        return buildTournamentEditorSeededDraw(entrants, size, ranked.slice(0, seeded.seeds), seeded.splitOpening);
    }
    const manual = typeof applyEditorManualDraw === 'function' ? applyEditorManualDraw(tournament, real, size) : null;
    if (manual) return manual.map(candidate => candidate || { name: '(BYE)', isBye: true, country: 'Brak', ovr: 0, overall: 0 });
    const shuffled = typeof shuffle === 'function' ? shuffle([...real]) : [...real];
    const draw = Array.from({ length: size }, () => ({ name: '(BYE)', isBye: true, country: 'Brak', ovr: 0, overall: 0 }));
    // Place entrants in opposite halves first, then opposite quarters, etc.
    // Even with many empty places, two actual players survive to the final.
    const bits = Math.log2(size);
    shuffled.slice(0, size).forEach((candidate, index) => {
        draw[getTournamentEditorSpreadSlot(index, bits)] = candidate;
    });
    return draw;
}

function completeTournamentEditorQualifier(tournament, survivors, referenceDate = currentDate) {
    tournament.editorQualifierResults = { year: referenceDate.getFullYear(), playerKeys:
        getTournamentEditorCandidates(survivors).map(getTournamentEditorPlayerKey)
            .slice(0, tournament.editorQualification.qualifyingPlaces) };
}

function concludeTournamentEditorQualifier(showOutcome = true) {
    const tournament = activeTournament;
    if (!isTournamentEditorQualifier(tournament)) return false;
    const qualified = tournament.editorQualifierResults?.playerKeys?.includes(getTournamentEditorPlayerKey(player));
    tournament.completed = true;
    if (typeof finalizeTournamentMatchHistory === 'function') finalizeTournamentMatchHistory(tournament);
    else tournament.historyLogs = lastTournamentResults;
    activeTournament = null;
    tournamentBracket = [];
    const tile = document.getElementById('tile-tournament');
    if (tile) tile.style.display = 'none';
    if (typeof updateHub === 'function') updateHub();
    if (typeof saveGame === 'function') saveGame(true);
    if (showOutcome && typeof trTournamentEditor === 'function') alert(trTournamentEditor(qualified ? 'qualified' : 'notQualified'));
    return true;
}
