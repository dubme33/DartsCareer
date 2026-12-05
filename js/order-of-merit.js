// Główny PDC Order of Merit: wyłącznie nagrody z turniejów rankingowych
// zdobyte w kroczącym okresie dwóch lat kalendarzowych.
const MAIN_ORDER_OF_MERIT_VERSION = 2;
let mainOrderOfMeritRefreshCache = null;
const sanitisedMainOomHistories = new WeakSet();
let mainOomTemplateLookupCache = null;

function getMainOomExpiryTime(earnedAt) {
    const expiryDate = new Date(Number(earnedAt));
    if (Number.isNaN(expiryDate.getTime())) return null;
    expiryDate.setFullYear(expiryDate.getFullYear() + 2);
    return expiryDate.getTime();
}

function getMainOomRefreshSnapshot(candidate) {
    const history = Array.isArray(candidate?.mainPrizeHistory) ? candidate.mainPrizeHistory : null;
    const lastEntry = history?.at(-1);
    const lastEarnedAt = Number(lastEntry?.earnedAt);
    const lastAmount = Number(lastEntry?.amount);
    const editorAdjustment = candidate?.playerEditorRankingAdjustments?.main;
    return {
        candidate,
        history,
        historyLength: history?.length || 0,
        lastEarnedAt: Number.isFinite(lastEarnedAt) ? lastEarnedAt : null,
        lastAmount: Number.isFinite(lastAmount) ? lastAmount : null,
        prizeMoney: Number(candidate?.prizeMoney) || 0,
        version: candidate?.mainOomHistoryVersion,
        pdcOomResetAt: Number(candidate?.pdcOomResetAt) || 0,
        editorAdjustmentAmount: Number(editorAdjustment?.amount) || 0,
        editorAdjustmentAppliedAt: Number(editorAdjustment?.appliedAt) || 0
    };
}

function isMainOomRefreshSnapshotCurrent(snapshot, candidate) {
    if (!snapshot || snapshot.candidate !== candidate) return false;
    const history = Array.isArray(candidate?.mainPrizeHistory) ? candidate.mainPrizeHistory : null;
    const lastEntry = history?.at(-1);
    const lastEarnedAt = Number(lastEntry?.earnedAt);
    const lastAmount = Number(lastEntry?.amount);
    const editorAdjustment = candidate?.playerEditorRankingAdjustments?.main;
    return snapshot.history === history
        && snapshot.historyLength === (history?.length || 0)
        && snapshot.lastEarnedAt === (Number.isFinite(lastEarnedAt) ? lastEarnedAt : null)
        && snapshot.lastAmount === (Number.isFinite(lastAmount) ? lastAmount : null)
        && snapshot.prizeMoney === (Number(candidate?.prizeMoney) || 0)
        && snapshot.version === candidate?.mainOomHistoryVersion
        && snapshot.pdcOomResetAt === (Number(candidate?.pdcOomResetAt) || 0)
        && snapshot.editorAdjustmentAmount === (Number(editorAdjustment?.amount) || 0)
        && snapshot.editorAdjustmentAppliedAt === (Number(editorAdjustment?.appliedAt) || 0);
}

function canReuseMainOrderOfMeritRefresh(candidates, referenceTime) {
    const cache = mainOrderOfMeritRefreshCache;
    if (!cache || candidates.length < 64 || cache.candidates.length !== candidates.length) return false;
    if (referenceTime < cache.referenceTime) return false;
    if (Number.isFinite(cache.nextExpiryTime) && referenceTime >= cache.nextExpiryTime) return false;
    return candidates.every((candidate, index) =>
        isMainOomRefreshSnapshotCurrent(cache.candidates[index], candidate));
}

function updateMainOrderOfMeritRefreshCache(candidates, referenceTime) {
    let nextExpiryTime = Infinity;
    candidates.forEach(candidate => {
        (Array.isArray(candidate?.mainPrizeHistory) ? candidate.mainPrizeHistory : []).forEach(entry => {
            const expiryTime = getMainOomExpiryTime(entry?.earnedAt);
            if (Number.isFinite(expiryTime) && expiryTime > referenceTime && expiryTime < nextExpiryTime) {
                nextExpiryTime = expiryTime;
            }
        });
        const adjustmentExpiryTime = getMainOomExpiryTime(candidate?.playerEditorRankingAdjustments?.main?.appliedAt);
        if (Number.isFinite(adjustmentExpiryTime) && adjustmentExpiryTime > referenceTime && adjustmentExpiryTime < nextExpiryTime) {
            nextExpiryTime = adjustmentExpiryTime;
        }
    });
    mainOrderOfMeritRefreshCache = {
        referenceTime,
        nextExpiryTime,
        candidates: candidates.map(getMainOomRefreshSnapshot)
    };
}

function invalidateMainOrderOfMeritRefreshCache() {
    mainOrderOfMeritRefreshCache = null;
    if (typeof invalidatePlayerRankingCache === 'function') invalidatePlayerRankingCache('main');
}

function getMainOomReferenceTime(referenceDate = typeof currentDate !== 'undefined' ? currentDate : null) {
    const time = referenceDate instanceof Date
        ? referenceDate.getTime()
        : (Number.isFinite(Number(referenceDate)) ? Number(referenceDate) : new Date(referenceDate).getTime());
    return Number.isFinite(time) ? time : Date.now();
}

function getMainOomTournamentName(tournamentOrName) {
    return typeof tournamentOrName === 'string'
        ? tournamentOrName
        : String(tournamentOrName?.name || '');
}

function getMainOomTournamentSourceName(tournamentOrName) {
    if (typeof getTournamentSourceName === 'function') return getTournamentSourceName(tournamentOrName);
    if (tournamentOrName && typeof tournamentOrName === 'object') {
        return String(tournamentOrName.sourceName || tournamentOrName.name || '');
    }
    const name = getMainOomTournamentName(tournamentOrName);
    const tournament = typeof tournamentDatabase !== 'undefined' && Array.isArray(tournamentDatabase)
        ? tournamentDatabase.find(candidate => candidate?.name === name)
        : null;
    return String(tournament?.sourceName || name);
}

function isMainOrderOfMeritRankingTournament(tournamentOrName) {
    if(typeof isWomensWorldMatchplayTournament==='function'&&isWomensWorldMatchplayTournament(tournamentOrName))return false;
    if (typeof isWomensSeriesTournament === 'function' && isWomensSeriesTournament(tournamentOrName)) return false;
    if (typeof isWorldYouthTournament === 'function' && isWorldYouthTournament(tournamentOrName)) return false;
    const editorTournament = typeof tournamentOrName === 'object' ? tournamentOrName
        : (typeof tournamentDatabase !== 'undefined' && Array.isArray(tournamentDatabase)
            ? tournamentDatabase.find(candidate => candidate?.name === tournamentOrName
                || candidate?.sourceName === tournamentOrName) : null);
    const selected = typeof getTournamentEditorPrizeRankings === 'function' ? getTournamentEditorPrizeRankings(editorTournament) : null;
    if (selected) return selected.includes('oom');
    if (typeof getCareerEditorTour === 'function') {
        const tour = getCareerEditorTour(editorTournament);
        if (tour?.removed || tour && tour.ranking !== 'native') return false;
    }
    if (typeof editorTournament?.rankingOverride === 'boolean') return editorTournament.rankingOverride;
    const displayName = getMainOomTournamentName(tournamentOrName).toLocaleLowerCase();
    const sourceName = getMainOomTournamentSourceName(tournamentOrName).toLocaleLowerCase();
    const searchableName = `${displayName} ${sourceName}`;
    const specialType = typeof tournamentOrName === 'object'
        ? String(tournamentOrName?.specialType || '').toLocaleLowerCase()
        : '';

    // Crown Masters oraz płatna faza kwalifikacyjna są jednym rankingowym
    // wydarzeniem. Ten wyjątek musi poprzedzać ogólne wykluczenie kwalifikatorów
    // i historycznego, nierankingowego cyklu Global Masters.
    if (specialType === 'classicmasters' || specialType === 'classicmastersqualifier'
        || (typeof isCrownMastersTournament === 'function'
            && (isCrownMastersTournament(tournamentOrName) || isCrownMastersQualifierTournament(tournamentOrName)))) {
        return true;
    }

    if (specialType.includes('qualifier') || specialType.includes('worldmasters') || specialType.includes('worldcup')) return false;
    if (searchableName.includes('qualifier') || searchableName.includes('kwalifikacj')) return false;
    if (searchableName.includes('world masters') || searchableName.includes('masters finals')) return false;
    if (searchableName.includes('global darts league') || searchableName.includes('premier league')) return false;
    if (searchableName.includes('world cup') || searchableName.includes('puchar narodów')) return false;

    if (typeof isProTourRankingTournament === 'function' && isProTourRankingTournament(tournamentOrName)) return true;

    return searchableName.includes('world darts championship')
        || searchableName.includes('global darts championship')
        || searchableName.includes('uk open')
        || searchableName.includes('british open')
        || searchableName.includes('world matchplay')
        || searchableName.includes('global matchplay')
        || searchableName.includes('world grand prix')
        || searchableName.includes('global grand prix')
        || searchableName.includes('european championship')
        || searchableName.includes('continental championship')
        || searchableName.includes('grand slam of darts')
        || searchableName.includes("champion's slam")
        || searchableName.includes('players championship finals')
        || searchableName.includes('pro players finals');
}

function getMainOomCutoffTime(referenceTime) {
    const cutoff = new Date(referenceTime);
    const month = cutoff.getMonth();
    cutoff.setFullYear(cutoff.getFullYear() - 2);
    // On 29 February, a prize from 1 March two years ago is still active.
    if (cutoff.getMonth() !== month) {
        cutoff.setDate(0);
        cutoff.setHours(23, 59, 59, 999);
    }
    return cutoff.getTime();
}

function getMainOomPlayerEditorAdjustment(candidate, referenceTime) {
    const adjustment = candidate?.playerEditorRankingAdjustments?.main;
    const amount = Number(adjustment?.amount);
    const appliedAt = Number(adjustment?.appliedAt);
    if (!Number.isFinite(amount) || !Number.isFinite(appliedAt)
        || appliedAt < (Number(candidate?.pdcOomResetAt) || 0)) return 0;
    const cutoff = getMainOomCutoffTime(referenceTime);
    return appliedAt > cutoff && appliedAt <= referenceTime ? amount : 0;
}

function getMainOomHistoryForPreview(candidate, referenceTime) {
    const cutoff = getMainOomCutoffTime(referenceTime);
    const resetAt = Number(candidate?.pdcOomResetAt) || 0;
    const history = getActiveMainOomHistory(normaliseMainOrderOfMeritHistory({ ...candidate }, referenceTime), cutoff, referenceTime);
    return resetAt ? history.filter(entry => entry.earnedAt >= resetAt) : history;
}

// Odczyt prognozy pozostawia historię nagród w zapisie bez zmian.
function getMainOomDefence(candidate, referenceDate = currentDate) {
    const now = getMainOomReferenceTime(referenceDate);
    const history = getMainOomHistoryForPreview(candidate, now);
    const adjustment = candidate?.playerEditorRankingAdjustments?.main;
    const adjustmentAmount = getMainOomPlayerEditorAdjustment(candidate, now);
    const adjustmentEntry = adjustmentAmount > 0 ? [{
        tournament: '__player_editor_adjustment__',
        amount: adjustmentAmount,
        earnedAt: Number(adjustment.appliedAt),
        expiresAt: getMainOomExpiryTime(adjustment.appliedAt)
    }] : [];
    const entries = [
        ...history.map(entry => ({ ...entry, expiresAt: getMainOomExpiryTime(entry.earnedAt) })),
        ...adjustmentEntry
    ]
        .sort((a, b) => a.expiresAt - b.expiresAt);
    const historyTotal = history.reduce((sum, entry) => sum + entry.amount, 0);
    const total = Math.max(0, historyTotal + adjustmentAmount);
    const windows = [30, 90].map(days => {
        const date = new Date(now);
        date.setDate(date.getDate() + days);
        const futureCutoff = getMainOomCutoffTime(date.getTime());
        const remainingHistory = history.filter(entry => entry.earnedAt > futureCutoff)
            .reduce((sum, entry) => sum + entry.amount, 0);
        const remaining = Math.max(0, remainingHistory + getMainOomPlayerEditorAdjustment(candidate, date.getTime()));
        return { days, date: date.getTime(), expiring: Math.max(0, total - remaining), remaining };
    });
    return { total, entries, windows };
}

function getMainOomDefenceYear(entries, year) {
    const start = new Date(year, 0, 1).getTime();
    const end = new Date(year + 1, 0, 1).getTime();
    const scheduled = entries.filter(entry => entry.expiresAt >= start && entry.expiresAt < end);
    return { entries: scheduled, total: scheduled.reduce((sum, entry) => sum + entry.amount, 0) };
}

const MAIN_OOM_PROJECTION_EVENTS = {
    'world-championship': /\b(?:world|global) darts championship\b/,
    'crown-masters': /\b(?:crown masters|winmau world masters)\b/,
    'uk-open': /\b(?:uk|british) open\b/,
    'world-matchplay': /\b(?:world|global) matchplay\b/,
    'world-grand-prix': /\b(?:world|global) grand prix\b/,
    'european-championship': /\b(?:european|continental) championship\b/,
    'grand-slam': /\b(?:grand slam of darts|champion['’]s slam)\b/,
    'players-championship-finals': /\b(?:players championship finals|pro players finals)\b/
};

function getMainOomProjectionEventKey(name) {
    const normalized = String(name || '').trim().toLowerCase();
    const historical = normalized.match(/^([a-z-]+)-(\d{4})$/);
    if (historical && Object.hasOwn(MAIN_OOM_PROJECTION_EVENTS, historical[1])) return historical[1];
    if (/\bwomens?\b|\byouth\b/.test(normalized)) return '';
    return Object.keys(MAIN_OOM_PROJECTION_EVENTS).find(key => MAIN_OOM_PROJECTION_EVENTS[key].test(normalized)) || '';
}

function getMainOomProjectionTournamentKey(tournament) {
    return getMainOomProjectionEventKey(tournament?.sourceName) || getMainOomProjectionEventKey(tournament?.name);
}

function getMainOomProjectionEditionYear(key, date) {
    // Grudniowe MŚ biorą nazwę edycji od następnego roku. Archiwum
    // sprzed startu kariery zawiera edycje zapisane pod datą finału w styczniu.
    return date.getFullYear() + Number(key === 'world-championship' && date.getMonth() === 11);
}

function getMainOomProjectionPrizeKey(entry) {
    return getMainOomProjectionEventKey(entry.eventKey) || getMainOomProjectionEventKey(entry.sourceName)
        || getMainOomProjectionEventKey(entry.tournament);
}

function getMainOomProvisionalRanking(candidates, tournament, referenceDate = currentDate) {
    const key = getMainOomProjectionTournamentKey(tournament);
    if (!key) return null;
    const referenceTime = getMainOomReferenceTime(referenceDate);
    const start = new Date(new Date(referenceTime).getFullYear(), tournament.month, tournament.day);
    const defendedYear = getMainOomProjectionEditionYear(key, start) - 2;
    const rows = [];
    for (const candidate of candidates) {
        if (!candidate?.name || candidate.isBye) continue;
        const history = getMainOomHistoryForPreview(candidate, referenceTime);
        const adjustment = getMainOomPlayerEditorAdjustment(candidate, referenceTime);
        let total = 0;
        let defending = 0;
        for (const entry of history) {
            total += entry.amount;
            if (getMainOomProjectionPrizeKey(entry) === key
                && getMainOomProjectionEditionYear(key, new Date(entry.earnedAt)) === defendedYear) {
                defending += entry.amount;
            }
        }
        rows.push({
            candidate,
            defending,
            currentMoney: Math.max(0, total + adjustment),
            projectedMoney: Math.max(0, total - defending + adjustment)
        });
    }

    [...rows].sort((a, b) => b.currentMoney - a.currentMoney).forEach((row, index) => {
        row.currentRank = index + 1;
    });
    rows.sort((a, b) => b.projectedMoney - a.projectedMoney).forEach((row, index) => {
        row.projectedRank = index + 1;
        row.rankChange = row.currentRank - row.projectedRank;
    });
    return { defendedYear, rows, totalDefending: rows.reduce((total, row) => total + row.defending, 0) };
}

function getMainOomYearToDateRanking(candidates, referenceDate = currentDate) {
    const now = getMainOomReferenceTime(referenceDate);
    const start = new Date(new Date(now).getFullYear(), 0, 1).getTime();
    const rows = [];
    for (const candidate of candidates) {
        if (!candidate || candidate.isBye) continue;
        const history = normaliseMainOrderOfMeritHistory({ ...candidate }, now);
        const earnings = history.reduce((sum, entry) => entry.earnedAt >= start && entry.earnedAt <= now
            && entry.tournament !== '__opening_oom_reconciliation__' ? sum + entry.amount : sum, 0);
        if (earnings > 0) rows.push({ candidate, earnings });
    }
    return rows.sort((a, b) => b.earnings - a.earnings);
}

function getMainOomDefenceOverview(candidate, candidates, referenceDate = currentDate) {
    const key = p => p?.id || `${p?.name || ''}|${p?.country || ''}`;
    const rows = candidates.filter(p => p && !p.isBye).map(p => ({
        player: p, defence: getMainOomDefence(p, referenceDate)
    }));
    const ranked = [...rows].sort((a, b) => b.defence.total - a.defence.total);
    const index = ranked.findIndex(row => key(row.player) === key(candidate));
    const defence = index >= 0 ? ranked[index].defence : getMainOomDefence(candidate, referenceDate);
    const windows = defence.windows.map((window, windowIndex) => {
        const projected = [...rows].sort((a, b) => b.defence.windows[windowIndex].remaining - a.defence.windows[windowIndex].remaining);
        return { ...window, rank: projected.findIndex(row => key(row.player) === key(candidate)) + 1 };
    });
    const targets = [64, 80].map(limit => {
        const inside = index >= 0 && index < limit;
        const boundary = ranked[inside ? limit : limit - 1];
        return { limit, inside, boundary: boundary?.player || null,
            difference: boundary ? Math.max(0, inside
                ? defence.total - boundary.defence.total : boundary.defence.total - defence.total) : null };
    });
    return { ...defence, rank: index + 1, windows, targets };
}

function getMainOomHistoricalEntries(templateIndex) {
    if (!Number.isInteger(templateIndex) || typeof PDC_OOM_HISTORICAL_EVENTS === 'undefined') return [];
    const entries = PDC_OOM_HISTORICAL_EVENTS.flatMap(event => {
        // Stan otwarcia jest już stanem po MŚ 2026, więc nagroda z edycji
        // 2024 została w tym momencie obroniona/usunięta z rankingu.
        if (event?.key === 'world-championship-2024') return [];
        const amount = Math.max(0, Number(event?.prizes?.[templateIndex]) || 0);
        if (amount <= 0) return [];
        return [{
            tournament: String(event.key),
            amount,
            earnedAt: new Date(event.year, event.month, event.day).getTime(),
            historical: true,
            eventKey: String(event.key)
        }];
    });

    const worldChampionshipPrize = typeof PDC_OOM_WORLD_CHAMPIONSHIP_2026_PRIZES !== 'undefined'
        ? Math.max(0, Number(PDC_OOM_WORLD_CHAMPIONSHIP_2026_PRIZES[templateIndex]) || 0)
        : 0;
    if (worldChampionshipPrize > 0) {
        entries.push({
            tournament: 'world-championship-2026',
            amount: worldChampionshipPrize,
            // W kalendarzu gry kariera zaczyna się 1 stycznia, ale jej OOM
            // odpowiada opublikowanemu stanowi po finale z 3 stycznia.
            earnedAt: new Date(2026, 0, 1).getTime(),
            historical: true,
            eventKey: 'world-championship-2026'
        });
    }

    return reconcileMainOomOpeningSnapshot(entries, templateIndex);
}

function reconcileMainOomOpeningSnapshot(entries, templateIndex) {
    if (typeof PDC_OOM_OPENING_TOTALS === 'undefined') return entries;

    const hasSnapshotValue = Object.prototype.hasOwnProperty.call(PDC_OOM_OPENING_TOTALS, templateIndex);
    const targetTotal = hasSnapshotValue ? Math.max(0, Number(PDC_OOM_OPENING_TOTALS[templateIndex]) || 0) : 0;
    const reconciled = entries.map(entry => ({ ...entry }));
    let currentTotal = reconciled.reduce((sum, entry) => sum + entry.amount, 0);

    if (currentTotal > targetTotal) {
        let excess = currentTotal - targetTotal;
        // Najpierw korygujemy rozbieżności w rozbiciu sezonu 2025. Kwoty
        // z 2024 pozostają nienaruszone tak długo, jak to możliwe, dzięki
        // czemu nadal wypadają z OOM w prawidłwych terminach w 2026 roku.
        const reducibleEntries = reconciled
            .filter(entry => entry.eventKey !== 'world-championship-2026')
            .sort((first, second) => {
                const firstYear = Number(String(first.eventKey || '').match(/(20\d{2})$/)?.[1]) || 0;
                const secondYear = Number(String(second.eventKey || '').match(/(20\d{2})$/)?.[1]) || 0;
                return secondYear - firstYear || second.earnedAt - first.earnedAt;
            });

        for (const entry of reducibleEntries) {
            if (excess <= 0) break;
            const reduction = Math.min(entry.amount, excess);
            entry.amount -= reduction;
            excess -= reduction;
        }
        if (excess > 0) {
            const worldsEntry = reconciled.find(entry => entry.eventKey === 'world-championship-2026');
            if (worldsEntry) worldsEntry.amount = Math.max(0, worldsEntry.amount - excess);
        }
    }

    const positiveEntries = reconciled.filter(entry => entry.amount > 0);
    currentTotal = positiveEntries.reduce((sum, entry) => sum + entry.amount, 0);
    if (currentTotal < targetTotal) {
        positiveEntries.push({
            tournament: '__opening_oom_reconciliation__',
            amount: targetTotal - currentTotal,
            earnedAt: new Date(2025, 0, 1).getTime(),
            historical: true,
            eventKey: 'opening-reconciliation-2025'
        });
    }
    return positiveEntries;
}

function inferMainOomTemplateIndex(candidate, fallbackIndex = null) {
    // Imported custom players and newgens are independent identities. A
    // matching real name or roster position must not grant another person's
    // template lineage or opening ranking money.
    if (candidate?.editorCreated || candidate?.isNewgen) return null;
    if (Number.isInteger(candidate?.defaultTemplateIndex)) return candidate.defaultTemplateIndex;
    const historySize = typeof PDC_OOM_REAL_NAMES_BY_TEMPLATE_INDEX !== 'undefined'
        ? PDC_OOM_REAL_NAMES_BY_TEMPLATE_INDEX.length
        : 0;
    if (Number.isInteger(fallbackIndex) && fallbackIndex >= 0 && fallbackIndex < historySize) return fallbackIndex;

    const normalize = value => String(value || '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('pl');
    const names = new Set([candidate?.sourceName, candidate?.name].map(normalize).filter(Boolean));
    if (typeof defaultPdcPlayerTemplates !== 'undefined' && Array.isArray(defaultPdcPlayerTemplates)) {
        const realNames = typeof PDC_OOM_REAL_NAMES_BY_TEMPLATE_INDEX !== 'undefined'
            && Array.isArray(PDC_OOM_REAL_NAMES_BY_TEMPLATE_INDEX)
            ? PDC_OOM_REAL_NAMES_BY_TEMPLATE_INDEX
            : null;
        if (mainOomTemplateLookupCache?.templates !== defaultPdcPlayerTemplates
            || mainOomTemplateLookupCache.templatesLength !== defaultPdcPlayerTemplates.length
            || mainOomTemplateLookupCache.realNames !== realNames
            || mainOomTemplateLookupCache.realNamesLength !== realNames?.length) {
            const templateByName = new Map();
            defaultPdcPlayerTemplates.forEach((template, index) => {
                const name = normalize(template?.name);
                if (name && !templateByName.has(name)) templateByName.set(name, index);
            });
            const realNameByName = new Map();
            (realNames || []).forEach((name, index) => {
                const normalizedName = normalize(name);
                if (normalizedName && !realNameByName.has(normalizedName)) realNameByName.set(normalizedName, index);
            });
            mainOomTemplateLookupCache = {
                templates: defaultPdcPlayerTemplates,
                templatesLength: defaultPdcPlayerTemplates.length,
                realNames,
                realNamesLength: realNames?.length,
                templateByName,
                realNameByName
            };
        }
        const indexes = [...names]
            .map(name => mainOomTemplateLookupCache.templateByName.get(name))
            .filter(Number.isInteger);
        const index = indexes.length ? Math.min(...indexes) : -1;
        if (index >= 0 && index < historySize) return index;
        const realNameIndexes = [...names]
            .map(name => mainOomTemplateLookupCache.realNameByName.get(name))
            .filter(Number.isInteger);
        const realNameIndex = realNameIndexes.length ? Math.min(...realNameIndexes) : -1;
        if (realNameIndex >= 0) return realNameIndex;
    } else if (typeof PDC_OOM_REAL_NAMES_BY_TEMPLATE_INDEX !== 'undefined') {
        const index = PDC_OOM_REAL_NAMES_BY_TEMPLATE_INDEX.findIndex(name => names.has(normalize(name)));
        if (index >= 0) return index;
    }
    return null;
}

function sanitiseMainOomHistory(entries) {
    if (Array.isArray(entries) && sanitisedMainOomHistories.has(entries)) return entries;
    const sanitised = (Array.isArray(entries) ? entries : [])
        .map(entry => ({
            tournament: String(entry?.tournament || ''),
            amount: Math.max(0, Number(entry?.amount) || 0),
            earnedAt: Number(entry?.earnedAt),
            ...(entry?.historical ? { historical: true } : {}),
            ...(entry?.eventKey ? { eventKey: String(entry.eventKey) } : {}),
            ...(entry?.sourceName ? { sourceName: String(entry.sourceName) } : {})
        }))
        .filter(entry => entry.tournament && entry.amount > 0 && Number.isFinite(entry.earnedAt));
    sanitisedMainOomHistories.add(sanitised);
    return sanitised;
}

function getActiveMainOomHistory(entries, cutoff, referenceTime) {
    let filtered = null;
    entries.forEach((entry, index) => {
        const isActive = entry.earnedAt > cutoff && entry.earnedAt <= referenceTime;
        if (!isActive && filtered === null) filtered = entries.slice(0, index);
        else if (isActive && filtered !== null) filtered.push(entry);
    });
    if (filtered === null) return entries;
    sanitisedMainOomHistories.add(filtered);
    return filtered;
}

function getMainOomTournamentDate(tournamentName, referenceTime) {
    const tournament = typeof tournamentDatabase !== 'undefined' && Array.isArray(tournamentDatabase)
        ? tournamentDatabase.find(candidate => candidate?.name === tournamentName || candidate?.sourceName === tournamentName)
        : null;
    if (!tournament || !Number.isInteger(tournament.month) || !Number.isInteger(tournament.day)) return referenceTime;

    const reference = new Date(referenceTime);
    const month = Number.isInteger(tournament.endMonth) ? tournament.endMonth : tournament.month;
    const day = Number.isInteger(tournament.endDay) ? tournament.endDay : tournament.day;
    const eventDate = new Date(reference.getFullYear(), month, day);
    if (!tournament.completed || eventDate.getTime() > referenceTime) {
        eventDate.setFullYear(eventDate.getFullYear() - 1);
    }
    return eventDate.getTime();
}

function getLegacyMainOomEntries(candidate, referenceTime) {
    const legacyHistory = candidate?.historyMain && typeof candidate.historyMain === 'object'
        ? candidate.historyMain
        : {};
    const entries = [];

    Object.entries(legacyHistory).forEach(([tournamentName, rawValue]) => {
        if (!isMainOrderOfMeritRankingTournament(tournamentName)) return;
        const values = Array.isArray(rawValue) ? rawValue : [rawValue];
        const amount = Math.max(0, Number(values.at(-1)) || 0);
        if (amount <= 0) return;

        // W starym systemie początkowe kwoty były sztucznie dzielone przez 80.
        // Ostatni element tablicy był jednak faktyczną wypłatą. Jeżeli
        // turniej nie jest ukończony w bieżącym sezonie, przypisujemy ją do
        // poprzedniej edycji (ważne przy wczytywaniu zapisów z 2027+).
        entries.push({
            tournament: tournamentName,
            amount,
            earnedAt: getMainOomTournamentDate(tournamentName, referenceTime)
        });
    });
    return entries;
}

function normaliseMainOrderOfMeritHistory(candidate, referenceTime, fallbackIndex = null) {
    if (!candidate || candidate.isBye) return [];
    const templateIndex = inferMainOomTemplateIndex(candidate, fallbackIndex);
    if (Number.isInteger(templateIndex) && !Number.isInteger(candidate.defaultTemplateIndex)) {
        candidate.defaultTemplateIndex = templateIndex;
    }

    if (candidate.mainOomHistoryVersion === MAIN_ORDER_OF_MERIT_VERSION && Array.isArray(candidate.mainPrizeHistory)) {
        candidate.mainPrizeHistory = sanitiseMainOomHistory(candidate.mainPrizeHistory);
        return candidate.mainPrizeHistory;
    }

    const existingHistory = sanitiseMainOomHistory(candidate.mainPrizeHistory);
    if (Number.isInteger(templateIndex)) {
        const gameEarnedEntries = existingHistory.filter(entry => !entry.historical);
        const legacyEntries = existingHistory.length ? [] : getLegacyMainOomEntries(candidate, referenceTime);
        candidate.mainPrizeHistory = [
            ...getMainOomHistoricalEntries(templateIndex),
            ...gameEarnedEntries,
            ...legacyEntries
        ];
    } else {
        candidate.mainPrizeHistory = existingHistory.length
            ? existingHistory
            : getLegacyMainOomEntries(candidate, referenceTime);
    }
    candidate.mainOomHistoryVersion = MAIN_ORDER_OF_MERIT_VERSION;
    return candidate.mainPrizeHistory;
}

function refreshMainOrderOfMerit(candidates, referenceDate) {
    const referenceTime = getMainOomReferenceTime(referenceDate);
    const cutoff = getMainOomCutoffTime(referenceTime);
    const list = Array.isArray(candidates) ? candidates : [];
    if (canReuseMainOrderOfMeritRefresh(list, referenceTime)) return false;

    list.forEach(candidate => {
        if (!candidate || candidate.isBye) return;
        const activeEntries = getActiveMainOomHistory(
            normaliseMainOrderOfMeritHistory(candidate, referenceTime), cutoff, referenceTime
        );
        candidate.mainPrizeHistory = activeEntries;
        const resetAt = Number(candidate.pdcOomResetAt) || 0;
        const historyTotal = activeEntries.filter(entry => !resetAt || entry.earnedAt >= resetAt)
            .reduce((total, entry) => total + entry.amount, 0);
        const adjustment = getMainOomPlayerEditorAdjustment(candidate, referenceTime);
        candidate.prizeMoney = Math.max(0, historyTotal + adjustment);
        candidate.mainOomHistoryVersion = MAIN_ORDER_OF_MERIT_VERSION;
    });

    if (list.length >= 64) {
        const ranked = list.filter(candidate => candidate && !candidate.isBye)
            .sort((first, second) => (Number(second.prizeMoney) || 0) - (Number(first.prizeMoney) || 0));
        ranked.forEach((candidate, index) => {
            candidate.mainOomTourCardProtected = index < 64;
        });
    }
    if (list.length >= 64) updateMainOrderOfMeritRefreshCache(list, referenceTime);
    if (typeof invalidatePlayerRankingCache === 'function') invalidatePlayerRankingCache('main');
    return true;
}

function awardMainOrderOfMeritPrizeMoney(candidate, amount, tournamentOrName, referenceDate) {
    if (!candidate || !isMainOrderOfMeritRankingTournament(tournamentOrName)) return false;
    const prize = Math.max(0, Number(amount) || 0);
    if (prize <= 0) return false;

    const referenceTime = getMainOomReferenceTime(referenceDate);
    refreshMainOrderOfMerit([candidate], referenceTime);
    const tournamentName = getMainOomTournamentName(tournamentOrName);
    const sourceName = getMainOomTournamentSourceName(tournamentOrName);
    candidate.mainPrizeHistory.push({ tournament: tournamentName, amount: prize, earnedAt: referenceTime,
        ...(sourceName && sourceName !== tournamentName ? { sourceName } : {}) });
    if (!candidate.historyMain || typeof candidate.historyMain !== 'object') candidate.historyMain = {};
    candidate.historyMain[tournamentName] = (Number(candidate.historyMain[tournamentName]) || 0) + prize;
    refreshMainOrderOfMerit([candidate], referenceTime);
    // Pełny ranking musi zostać ponownie sprawdzony po zmianie historii jednego gracza.
    // Snapshot wykrywa zmianę również bez tego wywołania, ale jawne unieważnienie
    // od razu usuwa nieaktualną mapę pozycji używaną przez interfejs.
    invalidateMainOrderOfMeritRefreshCache();
    return true;
}

function migrateMainOrderOfMeritFromHistory(candidates, tournaments, referenceDate) {
    refreshMainOrderOfMerit(candidates, referenceDate);
}

// Ustawienie prawidłowego rankingu na ekranie startowym, jeszcze przed
// rozpoczęciem kariery. Pseudonimy zawodników pozostają bez zmian.
if (typeof pdcPlayers !== 'undefined' && Array.isArray(pdcPlayers)) {
    const historicalPlayerCount = typeof PDC_OOM_REAL_NAMES_BY_TEMPLATE_INDEX !== 'undefined'
        ? PDC_OOM_REAL_NAMES_BY_TEMPLATE_INDEX.length
        : 0;
    pdcPlayers.slice(0, historicalPlayerCount).forEach((candidate, index) => {
        if (candidate && !Number.isInteger(candidate.defaultTemplateIndex)) candidate.defaultTemplateIndex = index;
    });
    refreshMainOrderOfMerit(pdcPlayers, typeof currentDate !== 'undefined' ? currentDate : new Date(2026, 0, 1));
}
if (typeof defaultPdcPlayerTemplates !== 'undefined' && Array.isArray(defaultPdcPlayerTemplates)) {
    const historicalTemplateCount = typeof PDC_OOM_REAL_NAMES_BY_TEMPLATE_INDEX !== 'undefined'
        ? PDC_OOM_REAL_NAMES_BY_TEMPLATE_INDEX.length
        : 0;
    defaultPdcPlayerTemplates.slice(0, historicalTemplateCount).forEach((candidate, index) => {
        if (candidate && !Number.isInteger(candidate.defaultTemplateIndex)) candidate.defaultTemplateIndex = index;
    });
    refreshMainOrderOfMerit(defaultPdcPlayerTemplates, typeof currentDate !== 'undefined' ? currentDate : new Date(2026, 0, 1));
}
