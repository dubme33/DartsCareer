function showOpponentSelection() { showScreen('screen-select-opponent'); }
        function updateDartDots() {
            for(let i=1; i<=3; i++) {
                let dot = document.getElementById(`dart-dot-${i}`);
                if(dot) { dot.classList.remove('active'); if (i <= currentMatch.dartsThrown) dot.classList.add('active'); }
            }
        }
    
    // --- SYSTEM ZAPISU I WCZYTYWANIA GRY ---

        // Podczas migracji starego zapisu dwa wpisy tego samego zawodnika mogą mieć
        // różne ID. Mapa pozwala nadal odtworzyć ich referencje w drabinkach i tabelach.
        let pdcPlayerIdAliases = new Map();

        function getWorldCupPlayerSaveReference(candidate, reference = getPlayerSaveReference) {
            if (!candidate || typeof candidate !== 'object') return candidate;

            // Kwalifikanci spoza bazy zawodników nie mają odpowiednika do odtworzenia po
            // wczytaniu, więc zachowujemy ich pełne, niewielkie obiekty.
            if (candidate.isWorldCupGuest) return { ...candidate };

            return (typeof reference === 'function' ? reference : getPlayerSaveReference)(candidate);
        }

        function getPlayerSaveReference(candidate, knownPlayerIndex = null) {
            if (!candidate || typeof candidate !== 'object') return candidate;
            if (candidate.isBye) return { ...candidate };

            const savedPlayer = knownPlayerIndex instanceof Map
                ? knownPlayerIndex.get(candidate.id)
                : [player, ...(Array.isArray(pdcPlayers) ? pdcPlayers : [])].find(known => samePlayer(known, candidate));

            // Zawodnicy z bazy są już zapisani w player/pdcPlayers. Ponowne zapisywanie
            // ich historii w drabince, tabeli ligi i zespołach tylko zużywa localStorage.
            if (!savedPlayer) return { ...candidate };
            return {
                id: savedPlayer.id,
                name: savedPlayer.name,
                country: savedPlayer.country
            };
        }

        function getActiveTournamentSaveReference(tournament) {
            if (!isPlainObject(tournament)) return tournament || null;
            return {
                name: tournament.name,
                sourceName: tournament.sourceName,
                month: tournament.month,
                day: tournament.day,
                specialType: tournament.specialType,
                qualifierFor: tournament.qualifierFor,
                qualifierPath: tournament.qualifierPath,
                worldMastersEvent: tournament.worldMastersEvent
            };
        }

        function resolveLoadedTournamentReference(savedTournament) {
            if (!isPlainObject(savedTournament) || !Array.isArray(tournamentDatabase)) return null;

            const stableName = savedTournament.sourceName || savedTournament.name;
            const byStableName = stableName
                ? tournamentDatabase.find(tournament => tournament.sourceName === stableName)
                    || tournamentDatabase.find(tournament => !tournament.sourceName && tournament.name === stableName)
                : null;
            if (byStableName) return byStableName;

            const byDisplayAlias = savedTournament.name
                ? tournamentDatabase.find(tournament => tournament.name === savedTournament.name
                    || tournament.sourceName === savedTournament.name)
                : null;
            if (byDisplayAlias) return byDisplayAlias;

            if (savedTournament.worldMastersEvent) {
                const byWorldMastersEvent = tournamentDatabase.find(tournament =>
                    tournament.worldMastersEvent === savedTournament.worldMastersEvent);
                if (byWorldMastersEvent) return byWorldMastersEvent;
            }

            const sameDate = tournamentDatabase.filter(tournament =>
                tournament.month === savedTournament.month && tournament.day === savedTournament.day);
            if (savedTournament.specialType === 'continentalQualifier' && savedTournament.qualifierPath) {
                const byQualifierPath = sameDate.find(tournament =>
                    tournament.specialType === 'continentalQualifier'
                    && tournament.qualifierPath === savedTournament.qualifierPath);
                if (byQualifierPath) return byQualifierPath;
            }

            if (savedTournament.specialType) {
                const bySpecialType = sameDate.filter(tournament =>
                    tournament.specialType === savedTournament.specialType);
                if (bySpecialType.length === 1) return bySpecialType[0];
            }
            return sameDate.length === 1 ? sameDate[0] : null;
        }

        function getSaveStateWithoutProfileMedia(gameState) {
            return {
                ...gameState,
                player: {
                    ...gameState.player,
                    photo: '',
                    walkon: null
                },
                pdcPlayers: Array.isArray(gameState.pdcPlayers)
                    ? gameState.pdcPlayers.map(candidate => candidate && typeof candidate === 'object'
                        ? { ...candidate, photo: '', walkon: null }
                        : candidate)
                    : gameState.pdcPlayers
            };
        }

        function getWorldCupStateForSave(state, reference = getPlayerSaveReference) {
            if (!isPlainObject(state)) return null;
            return {
                ...state,
                teams: Array.isArray(state.teams)
                    ? state.teams.map(team => ({
                        ...team,
                        players: Array.isArray(team.players)
                            ? team.players.map(candidate => getWorldCupPlayerSaveReference(candidate, reference))
                            : []
                    }))
                    : []
            };
        }

        function getTournamentDatabaseForSave(reference = getPlayerSaveReference) {
            const teamReference = candidate => getWorldCupPlayerSaveReference(candidate, reference);
            return (Array.isArray(tournamentDatabase) ? tournamentDatabase : []).map(tournament => {
                if (!isPlainObject(tournament)) return tournament;
                const savedTournament = { ...tournament };
                if (Array.isArray(tournament.bracketSeedPlayerKeys)) {
                    if (tournament.completed) delete savedTournament.bracketSeedPlayerKeys;
                    else savedTournament.bracketSeedPlayerKeys = [...tournament.bracketSeedPlayerKeys];
                }
                if (savedTournament.editorLeagueState?.teams) {
                    savedTournament.editorLeagueState = { ...savedTournament.editorLeagueState,
                        teams: savedTournament.editorLeagueState.teams.map(team => ({ ...team,
                            players: team.players.map(teamReference) })) };
                }
                if (savedTournament.editorTeamState?.teams) {
                    savedTournament.editorTeamState = { ...savedTournament.editorTeamState,
                        teams: savedTournament.editorTeamState.teams.map(team => ({ ...team,
                            players: team.players.map(teamReference) })) };
                }
                const hasCompactHistory = typeof hasTournamentMatchHistory === 'function'
                    && hasTournamentMatchHistory(savedTournament.matchHistory);
                const canRebuildWorldCupHistory = savedTournament.specialType === 'worldCup'
                    && typeof worldCupState !== 'undefined'
                    && worldCupState?.completed;

                // Nowe historie przechowują wyłącznie kompaktowe rekordy meczów.
                // Stary HTML pozostaje tylko przy turniejach ze starszych zapisów,
                // których nie da się już wiarygodnie przekonwertować na dane.
                if (hasCompactHistory || canRebuildWorldCupHistory) delete savedTournament.historyLogs;
                return savedTournament;
            });
        }

        function buildGameState() {
            if (typeof initializeAiDevelopmentFoundation === 'function') initializeAiDevelopmentFoundation();
            if (typeof removeRetiredRandomEmails === 'function') removeRetiredRandomEmails(unreadMailsCount);
            // A per-snapshot index avoids scanning the entire roster for every
            // bracket/team member. It is discarded after this save, so edits,
            // replacements and imports cannot leave a stale identity cache.
            const knownPlayerIndex = new Map();
            for (const candidate of [player, ...(Array.isArray(pdcPlayers) ? pdcPlayers : [])]) {
                if (candidate?.id && !knownPlayerIndex.has(candidate.id)) knownPlayerIndex.set(candidate.id, candidate);
            }
            const savePlayerReference = candidate => getPlayerSaveReference(candidate, knownPlayerIndex);
            const hasActiveCompactHistory = Boolean(activeTournament
                && typeof hasTournamentMatchHistory === 'function'
                && hasTournamentMatchHistory(tournamentMatchHistory));
            const shouldSaveLegacyActiveHtml = Boolean(activeTournament && !hasActiveCompactHistory);
            const gameState = {
                version: 4,
                player: {
                    ...player,
                    careerRecords: typeof getCareerRecordsForSave === 'function'
                        ? getCareerRecordsForSave(player?.careerRecords)
                        : player?.careerRecords
                },
                pdcPlayers, tournamentDatabase: getTournamentDatabaseForSave(savePlayerReference),
                currentDate: currentDate.getTime(), emails, unreadMailsCount,
                gdlTable: Array.isArray(gdlTable)
                    ? gdlTable.map(row => isPlainObject(row) ? { ...row, player: savePlayerReference(row.player) } : row)
                    : [],
                activeTournament: getActiveTournamentSaveReference(activeTournament),
                tournamentRound,
                tournamentBracket: Array.isArray(tournamentBracket) ? tournamentBracket.map(savePlayerReference) : [],
                preTournamentRanks,
                tournamentMatchHistory: hasActiveCompactHistory ? tournamentMatchHistory : null,
                lastTournamentResults: shouldSaveLegacyActiveHtml ? lastTournamentResults : '',
                currentRoundHTML: shouldSaveLegacyActiveHtml ? currentRoundHTML : '',
                worldCupState: typeof worldCupState !== 'undefined' ? getWorldCupStateForSave(worldCupState, savePlayerReference) : null,
                worldMastersState: typeof worldMastersState !== 'undefined' ? worldMastersState : null,
                grandSlamState: typeof getGrandSlamStateForSave === 'function' ? getGrandSlamStateForSave() : null,
                playerLifecycleState: typeof playerLifecycleState !== 'undefined' ? playerLifecycleState : null
            };
            if (typeof getCareerSlotIdForSave === 'function') gameState.careerSlotId = getCareerSlotIdForSave();
            if(typeof getWomensSeriesMatchForSave==='function'){
                const match=getWomensSeriesMatchForSave();if(match)gameState.womensSeriesMatch=match;
            }
            return typeof packSeasonMatchKeysForSave === 'function'
                ? packSeasonMatchKeysForSave(gameState) : gameState;
        }

        function isPlainObject(value) {
            return value !== null && typeof value === 'object' && !Array.isArray(value);
        }

        function validateGameState(gameState) {
            if (!isPlainObject(gameState) || !isPlainObject(gameState.player)) {
                throw new Error('Brak danych zawodnika.');
            }
            if (!Array.isArray(gameState.pdcPlayers) || !gameState.pdcPlayers.every(isPlainObject)) {
                throw new Error('Niepoprawna lista zawodników.');
            }
            if (!Array.isArray(gameState.tournamentDatabase) || !gameState.tournamentDatabase.every(isPlainObject)) {
                throw new Error('Niepoprawny kalendarz turniejów.');
            }
            if (Number.isNaN(new Date(gameState.currentDate).getTime())) {
                throw new Error('Niepoprawna data kariery.');
            }
            if (gameState.gdlTable !== undefined && !Array.isArray(gameState.gdlTable)) {
                throw new Error('Niepoprawna tabela ligi.');
            }
            if (gameState.tournamentBracket !== undefined && !Array.isArray(gameState.tournamentBracket)) {
                throw new Error('Niepoprawna drabinka turniejowa.');
            }
        }

        function resolveLoadedPlayer(savedPlayer) {
            if (!savedPlayer || savedPlayer.isBye) return savedPlayer;
            // Referencja z drabinki może wskazywać na zawodnika usuniętego po
            // emeryturze. Nie zwracamy wtedy niepełnego obiektu { id, name,
            // country }, bo nie ma on statystyk potrzebnych do symulacji meczu.
            if (typeof isRetiredPlayer === 'function' && isRetiredPlayer(savedPlayer)) return null;

            const allPlayers = [player, ...pdcPlayers];
            const resolvedId = savedPlayer.id && pdcPlayerIdAliases.has(savedPlayer.id)
                ? pdcPlayerIdAliases.get(savedPlayer.id)
                : savedPlayer.id;
            const playerReference = resolvedId && resolvedId !== savedPlayer.id
                ? { ...savedPlayer, id: resolvedId }
                : savedPlayer;
            const byId = allPlayers.find(candidate => samePlayer(candidate, playerReference));
            if (byId) return byId;

            // Migracja zapisów sprzed wprowadzenia ID. W nowych zapisach działa wyłącznie ścieżka ID.
            if (savedPlayer.name === player.name) return player;
            const matchingAi = pdcPlayers.filter(candidate => candidate.name === savedPlayer.name);
            return matchingAi.length === 1 ? matchingAi[0] : savedPlayer;
        }

        function getTournamentRetirementReplacementPool(tournament, candidates) {
            if (!tournament || tournament.completed) return [];
            if(typeof isWomensSeriesTournament==='function'&&isWomensSeriesTournament(tournament))return getWomensSeriesEligiblePlayers(candidates,currentDate,tournament);
            const name = `${tournament.name || ''} ${tournament.sourceName || ''}`.toLowerCase();
            const rankBy = property => [...candidates].sort((first, second) =>
                (Number(second[property]) || 0) - (Number(first[property]) || 0)
                || (Number(second.prizeMoney) || 0) - (Number(first.prizeMoney) || 0)
                || (Number(second.ovr ?? second.overall) || 0) - (Number(first.ovr ?? first.overall) || 0));
            const secondaryWithdrawals = new Set(tournament.secondaryTourWithdrawals || []);
            const isSecondaryTourAttending = candidate => !secondaryWithdrawals.has(candidate.id)
                && !secondaryWithdrawals.has(candidate.name)
                && !secondaryWithdrawals.has(`${String(candidate.name || '').trim()}|${String(candidate.country || '').trim()}`);

            if (tournament.specialType === 'pdcQSchool') {
                if (tournament.qSchoolStage && typeof getPdcQSchoolDayParticipants === 'function') {
                    return getPdcQSchoolDayParticipants(tournament, candidates);
                }
                return rankBy('prizeMoney').filter(candidate => candidate.hasTourCard !== true);
            }
            if (tournament.specialType === 'challengeTour'
                || (typeof isChallengeTourTournament === 'function' && isChallengeTourTournament(tournament))) {
                return rankBy('challengeTourPrizeMoney').filter(candidate => candidate.hasTourCard !== true
                    && isSecondaryTourAttending(candidate));
            }
            if (tournament.specialType === 'developmentTour'
                || (typeof isDevelopmentTourTournament === 'function' && isDevelopmentTourTournament(tournament))) {
                return typeof getDevelopmentTourEligiblePlayers === 'function'
                    ? getDevelopmentTourEligiblePlayers(candidates, currentDate).filter(isSecondaryTourAttending)
                    : [];
            }
            if (tournament.specialType === 'classicMastersQualifier') {
                return typeof getCrownMastersQualifierParticipants === 'function'
                    ? getCrownMastersQualifierParticipants(tournament, candidates)
                    : [];
            }
            if (tournament.specialType === 'classicMasters') {
                return typeof getCrownMastersMainParticipants === 'function'
                    ? getCrownMastersMainParticipants(tournament, candidates)
                    : [];
            }
            if (tournament.specialType === 'pdcTourCardQualifier') {
                return typeof getPdcTourCardQualifierEligiblePlayers === 'function'
                    ? getPdcTourCardQualifierEligiblePlayers(tournament, candidates)
                    : [];
            }
            if (tournament.specialType === 'worldMastersFinalsQualifier') {
                return typeof getWorldMastersFinalsQualifierEligiblePlayers === 'function'
                    ? getWorldMastersFinalsQualifierEligiblePlayers()
                    : [];
            }
            if (tournament.specialType === 'continentalQualifier') {
                const mainTournament = typeof getLinkedContinentalTour === 'function'
                    ? getLinkedContinentalTour(tournament) : null;
                if (!mainTournament || typeof isContinentalQualifierPathEligible !== 'function') return [];
                const path = getContinentalQualifierPath(tournament);
                const state = ensureContinentalQualificationState(mainTournament, candidates);
                const excludedKeys = getCompletedContinentalQualifierKeys(state, path);
                return candidates.filter(candidate => isContinentalQualifierPathEligible(candidate, mainTournament, path)
                    && !excludedKeys.has(getContinentalQualificationPlayerKey(candidate)))
                    .sort((first, second) => sortContinentalQualificationRank(first, second,
                        path === 'card' ? 'proTourPrizeMoney' : 'ovr'));
            }
            if (tournament.specialType === 'worldCup' || tournament.specialType === 'worldCupQualifiers') {
                // Reprezentacje mają własną naprawę składów według kraju.
                return [];
            }
            if (name.includes('premier') || name.includes('global darts league')) {
                const rows = typeof gdlTable !== 'undefined' && Array.isArray(gdlTable) ? [...gdlTable] : [];
                rows.sort((first, second) => second.points - first.points
                    || (second.legsWon - second.legsLost) - (first.legsWon - first.legsLost));
                return (name.includes('play-off') ? rows.slice(0, 4) : rows).map(row => row.player);
            }
            if (name.includes('players championship finals') || name.includes('pro players finals')) {
                return rankBy('pcPrizeMoney');
            }
            if (name.includes('european championship') || name.includes('continental championship')) {
                return typeof getEuropeanTourOrderOfMerit === 'function'
                    ? getEuropeanTourOrderOfMerit(candidates) : rankBy('europeanTourPrizeMoney');
            }
            if (typeof isUKOpenTournament === 'function' && isUKOpenTournament(tournament)) {
                return typeof getUKOpenFullField === 'function'
                    ? getUKOpenFullField(tournament, candidates, currentDate, true)
                    : [];
            }
            if (name.includes('players championship') || name.includes('pro players cup')
                || name.includes('uk open') || name.includes('british open')
            ) {
                const withdrawnKeys = new Set(tournament.playersChampionshipWithdrawals || []);
                return rankBy('prizeMoney').filter(candidate => candidate.hasTourCard !== true
                    && !withdrawnKeys.has(candidate.id || candidate.name));
            }
            if (tournament.specialType === 'worldMasters' || tournament.specialType === 'worldMastersFinals') {
                return rankBy('prizeMoney').sort((first, second) =>
                    Number(second.hasTourCard === true) - Number(first.hasTourCard === true));
            }
            if (name.includes('world darts championship') || name.includes('global darts championship')) {
                return typeof buildWorldChampionshipQualification === 'function'
                    ? buildWorldChampionshipQualification(candidates, currentDate, tournament).participants : [];
            }
            if (typeof isContinentalTourTournament === 'function' && isContinentalTourTournament(tournament)) {
                const state = tournament.continentalQualification;
                return state && typeof resolveContinentalQualificationPlayers === 'function'
                    ? resolveContinentalQualificationPlayers(getContinentalEffectivePlayerIds([
                        ...(state.oomPlayerIds || []), ...(state.proTourPlayerIds || []), ...(state.qualifiedPlayerIds || [])
                    ], state), candidates) : [];
            }
            if (name.includes('grand slam') || name.includes("champion's slam")) {
                const state = tournament.pdcTourCardQualification;
                return state && typeof resolvePdcTourCardPlayerKeys === 'function'
                    ? resolvePdcTourCardPlayerKeys([
                        ...(state.automaticPlayerIds || []), ...(state.qualifiedPlayerIds || [])
                    ], candidates) : [];
            }
            // Matchplay, Grand Prix i pozostałe turnieje: Top 16 OOM + Top 16 ProTour.
            const seeds = rankBy('prizeMoney').slice(0, 16);
            const seedKeys = new Set(seeds.map(candidate => candidate.id || `${candidate.name}|${candidate.country}`));
            return [...seeds, ...rankBy('proTourPrizeMoney')
                .filter(candidate => !seedKeys.has(candidate.id || `${candidate.name}|${candidate.country}`)).slice(0, 16)];
        }

        function repairRetiredTournamentBracket(bracket, tournament = activeTournament) {
            if (!Array.isArray(bracket)) return [];
            if (!tournament || tournament.completed) return bracket;
            const getIdentity = candidate => {
                if (!candidate || candidate.isBye) return '';
                if (candidate.id) return `id:${candidate.id}`;
                if (typeof getCanonicalPlayerIdentityKey === 'function') return getCanonicalPlayerIdentityKey(candidate);
                return `${candidate.name || ''}|${candidate.country || ''}`;
            };
            const usedIdentities = new Set(bracket.map(getIdentity).filter(Boolean));
            const isRetired = candidate => !candidate
                || (typeof isRetiredPlayer === 'function' && isRetiredPlayer(candidate));
            const restrictedQualifier = ['pdcQSchool', 'challengeTour', 'developmentTour', 'womensSeries', 'pdcTourCardQualifier', 'continentalQualifier',
                'worldMastersFinalsQualifier', 'classicMastersQualifier']
                .includes(tournament.specialType);
            if (!restrictedQualifier && !bracket.some(isRetired)) return bracket;
            const availablePlayers = [...(Array.isArray(pdcPlayers) ? pdcPlayers : []), ...(player?.name ? [player] : [])]
                .filter(candidate => candidate && !candidate.isBye && !candidate.isWorldCupGuest && !isRetired(candidate)
                    && (typeof isPdcTourCardEligiblePlayer !== 'function' || isPdcTourCardEligiblePlayer(candidate)));
            const candidates = [...new Map(availablePlayers.map(candidate => [getIdentity(candidate), candidate])).values()];
            const activeIdentities = new Set(candidates.map(getIdentity));
            const replacements = getTournamentRetirementReplacementPool(tournament, candidates)
                .filter(candidate => candidate && activeIdentities.has(getIdentity(candidate)));
            const eligibleIdentities = new Set(replacements.map(getIdentity));
            const isUnavailable = candidate => !candidate || (!candidate.isBye && (isRetired(candidate)
                || (restrictedQualifier && !eligibleIdentities.has(getIdentity(candidate)))));
            if (!bracket.some(isUnavailable)) return bracket;

            // W rozpoczętych turniejach nie dopisujemy nowych uczestników do
            // późniejszej rundy ani nie przywracamy wyeliminowanych zawodników.
            const history = typeof tournamentMatchHistory !== 'undefined' ? tournamentMatchHistory : null;
            const hasPlayedMatches = (Array.isArray(history?.blocks) && history.blocks.some(block =>
                block?.matches?.length > 0 || block?.type === 'grandSlamGroups'))
                || (typeof lastTournamentResults === 'string' && lastTournamentResults.trim().length > 0)
                || (typeof currentRoundHTML === 'string' && currentRoundHTML.trim().length > 0)
                || Object.keys(tournament.spectatedMatchResults || {}).length > 0;
            // Qualification rights can retain an injured entrant's identity for
            // a walkover. A new reserve filling a vacancy must be healthy now.
            const healthyReplacements = !hasPlayedMatches ? getTournamentRetirementReplacementPool(tournament,
                candidates.filter(candidate => typeof isPlayerAvailableForPlay !== 'function' || isPlayerAvailableForPlay(candidate)))
                .filter(candidate => candidate && activeIdentities.has(getIdentity(candidate))) : [];

            return bracket.map(candidate => {
                if (!isUnavailable(candidate)) return candidate;
                const replacement = !hasPlayedMatches && healthyReplacements.find(candidate =>
                    !usedIdentities.has(getIdentity(candidate))
                    && !(typeof isCurrentPlayer === 'function' && isCurrentPlayer(candidate))
                    && getIdentity(candidate) !== getIdentity(player));
                if (!replacement) return { name: '(BYE)', isBye: true, country: 'Brak', ovr: 0, overall: 0 };
                usedIdentities.add(getIdentity(replacement));
                return replacement;
            });
        }

        function getDefaultMergeRating(candidate) {
            const rating = Number(candidate?.baseOvr ?? candidate?.ovr ?? candidate?.overall);
            return Number.isFinite(rating) ? rating : null;
        }

        function getDefaultTemplateSlotPlayer(templateIndex) {
            // Roster positions shift when a career player, retiree or duplicate
            // is removed. The persisted template index identifies the slot.
            return pdcPlayers.find(candidate => candidate?.defaultTemplateIndex === templateIndex)
                || pdcPlayers[templateIndex];
        }

        function isModReplacementForDefaultPlayer(template, templateIndex) {
            const candidate = getDefaultTemplateSlotPlayer(templateIndex);
            if (!candidate || candidate.isNewgen || candidate.isBye) return false;

            const hasSameName = candidate.name === template.name && candidate.country === template.country;
            if (hasSameName) return false;

            // Nowe mody oznaczają pozycję zawodnika w bazie. Dla starszych zapisów
            // stosujemy bezpieczną migrację: ten sam slot, kraj i zbliżony OVR.
            if (Number.isInteger(candidate.defaultTemplateIndex)) return candidate.defaultTemplateIndex === templateIndex;
            // A different default player at this array position is not a mod
            // replacement. Keep their ID, ranking, card and tournament results.
            if (defaultPdcPlayerTemplates.some(entry => entry.name === candidate.name && entry.country === candidate.country)) return false;
            if (candidate.country !== template.country) return false;

            const candidateRating = getDefaultMergeRating(candidate);
            const templateRating = getDefaultMergeRating(template);
            return candidateRating !== null && templateRating !== null && Math.abs(candidateRating - templateRating) <= 12;
        }

        function removeDefaultDuplicatesFromModSave() {
            if (typeof defaultPdcPlayerTemplates === 'undefined' || !Array.isArray(defaultPdcPlayerTemplates)) return;

            // W starszych zapisach po modzie prawdziwe nazwisko było już na pozycji
            // bazowego zawodnika, a podczas wczytywania gra dopisywała obok jego
            // domyślną wersję. Usuwamy wyłącznie takie później dopisane kopie.
            defaultPdcPlayerTemplates.forEach((template, templateIndex) => {
                if (!isModReplacementForDefaultPlayer(template, templateIndex)) return;
                const replacement = getDefaultTemplateSlotPlayer(templateIndex);
                const defaultKey = `${template.name}|${template.country}`;
                for (let playerIndex = pdcPlayers.length - 1; playerIndex >= 0; playerIndex--) {
                    const candidate = pdcPlayers[playerIndex];
                    if (candidate === replacement || candidate?.isNewgen || candidate?.editorCreated) continue;
                    if (`${candidate?.name}|${candidate?.country}` === defaultKey) {
                        pdcPlayers.splice(playerIndex, 1);
                    }
                }
            });
        }

        function getPdcPlayerDuplicateKey(candidate) {
            if (!candidate || candidate.isBye) return '';
            if ((candidate.isNewgen || candidate.editorCreated) && candidate.id) return `id:${candidate.id}`;
            if (typeof getCanonicalPlayerIdentityKey === 'function') {
                return getCanonicalPlayerIdentityKey(candidate);
            }
            const normalize = value => String(value || '')
                .trim()
                .replace(/\s+/g, ' ')
                .toLocaleLowerCase('pl');
            const name = normalize(candidate.name);
            const country = normalize(candidate.country);
            return name && country ? `${name}|${country}` : '';
        }

        function mergeDuplicatePdcPlayerData(keeper, duplicate) {
            // Zachowujemy dane z głównego wpisu, ale uzupełniamy brakujące elementy
            // (np. historię sezonu albo zdjęcie dodane przez mod).
            ['historyPT', 'historyMain'].forEach(field => {
                if (!isPlainObject(duplicate[field])) return;
                if (!isPlainObject(keeper[field])) keeper[field] = {};
                Object.entries(duplicate[field]).forEach(([key, value]) => {
                    if (keeper[field][key] === undefined) keeper[field][key] = value;
                });
            });

            Object.entries(duplicate).forEach(([key, value]) => {
                if (keeper[key] === undefined || keeper[key] === null || keeper[key] === '') keeper[key] = value;
            });
        }

        function deduplicatePdcPlayers() {
            if (!Array.isArray(pdcPlayers)) return 0;

            const playersByKey = new Map();
            const uniquePlayers = [];
            let removedCount = 0;

            pdcPlayers.forEach(candidate => {
                const key = getPdcPlayerDuplicateKey(candidate);
                if (!key || !playersByKey.has(key)) {
                    if (key) playersByKey.set(key, candidate);
                    uniquePlayers.push(candidate);
                    return;
                }

                const keeper = playersByKey.get(key);
                mergeDuplicatePdcPlayerData(keeper, candidate);
                if (candidate.id && keeper.id && candidate.id !== keeper.id) {
                    pdcPlayerIdAliases.set(candidate.id, keeper.id);
                }
                removedCount++;
            });

            if (removedCount > 0) {
                pdcPlayers.splice(0, pdcPlayers.length, ...uniquePlayers);
            }
            return removedCount;
        }

        function mergeNewDefaultPlayersIntoSave() {
            if (typeof defaultPdcPlayerTemplates === 'undefined' || !Array.isArray(defaultPdcPlayerTemplates)) {
                return deduplicatePdcPlayers();
            }
            removeDefaultDuplicatesFromModSave();
            const retiredPlayerKeys = new Set(typeof playerLifecycleState !== 'undefined' && Array.isArray(playerLifecycleState.retiredPlayerKeys)
                ? playerLifecycleState.retiredPlayerKeys
                : []);
            const getRetiredNameKey = candidate => typeof getLifecyclePlayerNameKey === 'function'
                ? getLifecyclePlayerNameKey(candidate)
                : String(typeof candidate === 'string' ? candidate : candidate?.name || '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('pl');
            const retiredPlayerNames = new Set(typeof playerLifecycleState !== 'undefined' && Array.isArray(playerLifecycleState.retiredPlayerNames)
                ? playerLifecycleState.retiredPlayerNames.map(getRetiredNameKey).filter(Boolean)
                : [...retiredPlayerKeys].map(key => getRetiredNameKey(String(key).split('|')[0])).filter(Boolean));

            // Starsze zapisy lub mody mogły zmienić imię albo kraj zawodnika po
            // jego emeryturze. Najpierw usuwamy go z bieżącej puli, a następnie
            // nie pozwalamy domyślnej bazie dopisać go ponownie.
            if (typeof removeRetiredPlayersFromPool === 'function') {
                removeRetiredPlayersFromPool(pdcPlayers);
            } else if (retiredPlayerKeys.size || retiredPlayerNames.size) {
                const activePlayers = pdcPlayers.filter(candidate => {
                    const playerKey = `${candidate?.name || ''}|${candidate?.country || ''}`;
                    return !retiredPlayerKeys.has(playerKey) && !retiredPlayerNames.has(getRetiredNameKey(candidate));
                });
                if (activePlayers.length !== pdcPlayers.length) pdcPlayers.splice(0, pdcPlayers.length, ...activePlayers);
            }
            // Stan emerytur może być kosztowny do odtworzenia po wczytaniu starego
            // zapisu. Podczas dopisywania nowych szablonów skład rośnie przy każdej
            // iteracji, dlatego używamy jednego, spójnego obrazu stanu dla całej
            // operacji zamiast przeliczać go setki razy.
            const lifecycleState = typeof ensurePlayerLifecycleState === 'function'
                ? ensurePlayerLifecycleState()
                : null;

            const getIdentityKey = candidate => typeof getCanonicalPlayerIdentityKey === 'function'
                ? getCanonicalPlayerIdentityKey(candidate)
                : `${candidate?.name || ''}|${candidate?.country || ''}`;
            const normalizedName = value => String(value || '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('pl');
            const careerSourceName = normalizedName(player?.sourceName);
            const isCareerPlayerTemplate = (template, templateIndex) => {
                if (!player || !template) return false;
                if (Number.isInteger(player.defaultTemplateIndex)) {
                    return player.defaultTemplateIndex === templateIndex;
                }
                // Zapis kariery utworzony w starszej wersji moda nie musi mieć
                // indeksu, ale może nadal przechowywać nazwę wpisu źródłowego.
                return Boolean(careerSourceName && normalizedName(template.name) === careerSourceName);
            };
            const existingPlayers = new Set([...pdcPlayers, player]
                .filter(Boolean)
                .map(getIdentityKey)
                .filter(Boolean));
            defaultPdcPlayerTemplates.forEach((template, templateIndex) => {
                const key = getIdentityKey(template);
                const wasRemovedInEditor = typeof isPlayerEditorDeleted === 'function'
                    && isPlayerEditorDeleted(template, templateIndex);
                const isRetiredTemplate = typeof isRetiredPlayer === 'function'
                    ? isRetiredPlayer(template, templateIndex, lifecycleState || undefined)
                    : (retiredPlayerKeys.has(key) || retiredPlayerNames.has(getRetiredNameKey(template)));
                if (existingPlayers.has(key) || wasRemovedInEditor || isRetiredTemplate || isCareerPlayerTemplate(template, templateIndex) || isModReplacementForDefaultPlayer(template, templateIndex)) return;
                pdcPlayers.push({
                    ...template,
                    defaultTemplateIndex: templateIndex,
                    historyPT: {},
                    historyMain: {},
                    europeanTourPrizeMoney: 0,
                    baseOvr: template.ovr,
                    baseScoring: template.scoring,
                    baseDoubles: template.doubles,
                    form: 0
                });
                existingPlayers.add(key);
            });
            if (typeof invalidatePlayerLifecycleCache === 'function') invalidatePlayerLifecycleCache();
            return deduplicatePdcPlayers();
        }

        function migrateWorldCupCalendar() {
            if (typeof isCareerEditorCalendarEmpty === 'function' && (isCareerEditorCalendarEmpty() || getCareerCalendarEditorState().tours.some(tour => tour.id === 'worldCup' && tour.removed))) return;
            const deletedKeys = new Set(Array.isArray(player?.tournamentEditorDeletedKeys)
                ? player.tournamentEditorDeletedKeys : []);
            const existingWorldCup = tournamentDatabase.find(tournament => tournament.specialType === 'worldCup');
            const existingQualifier = tournamentDatabase.find(tournament => tournament.specialType === 'worldCupQualifiers');
            const nationsCupName = existingWorldCup?.name || (typeof WORLD_CUP_TOURNAMENT_NAME === 'string'
                ? WORLD_CUP_TOURNAMENT_NAME
                : 'Puchar Narodów');
            const qualifierName = existingQualifier?.name || (typeof WORLD_CUP_QUALIFIER_TOURNAMENT_NAME === 'string'
                ? WORLD_CUP_QUALIFIER_TOURNAMENT_NAME
                : 'Kwalifikacje Pucharu Narodów');
            const legacyWorldCup = tournamentDatabase.find(tournament => tournament.name === 'World Cup of Darts');
            if (legacyWorldCup && !existingWorldCup) legacyWorldCup.name = nationsCupName;

            if (!(typeof WORLD_CUP_TOURNAMENT_NAME === 'string' && deletedKeys.has(WORLD_CUP_TOURNAMENT_NAME)) && !deletedKeys.has(nationsCupName)
                && !tournamentDatabase.some(tournament => tournament.specialType === 'worldCup' || tournament.name === nationsCupName)) {
                tournamentDatabase.push({
                    name: nationsCupName, month: 5, day: 11, endDay: 14,
                    format: 'doubles', minOvr: 0, city: 'Frankfurt', country: 'Niemcy', specialType: 'worldCup',
                    completed: false, historyLogs: ''
                });
            }

            const qualifierEvent = existingQualifier || tournamentDatabase.find(tournament => tournament.name === qualifierName);
            if (qualifierEvent?.editorModified === true) return;
            if (qualifierEvent) {
                qualifierEvent.name = qualifierName;
                qualifierEvent.month = 5;
                qualifierEvent.day = 9;
                qualifierEvent.endDay = 10;
                qualifierEvent.format = 'doubles';
                qualifierEvent.minOvr = 0;
                qualifierEvent.city = 'Frankfurt';
                qualifierEvent.country = 'Niemcy';
                qualifierEvent.specialType = 'worldCupQualifiers';
            } else if (!(typeof WORLD_CUP_QUALIFIER_TOURNAMENT_NAME === 'string' && deletedKeys.has(WORLD_CUP_QUALIFIER_TOURNAMENT_NAME))
                && !deletedKeys.has(qualifierName)) {
                tournamentDatabase.push({
                    name: qualifierName, month: 5, day: 9, endDay: 10,
                    format: 'doubles', minOvr: 0, city: 'Frankfurt', country: 'Niemcy', specialType: 'worldCupQualifiers',
                    completed: false, historyLogs: ''
                });
            }
        }

        const LEGACY_CAREER_SAVE_KEY = 'dartsCareerSave';
        const CAREER_AUTOSAVE_DEBOUNCE_MS = 250;
        let pendingCareerAutosaveTimer = null;
        let pendingCareerAutosaveResolvers = [];
        let careerSaveWriteQueue = Promise.resolve();
        let pendingCareerSaveWriteCount = 0;

        function waitForCareerSaveWrites() {
            return careerSaveWriteQueue;
        }

        function writeCareerStateToLegacyStorage(gameState) {
            const browserSavedAt = typeof nextCareerStorageTimestamp === 'function'
                ? nextCareerStorageTimestamp() : Date.now();
            localStorage.setItem(LEGACY_CAREER_SAVE_KEY, JSON.stringify({ ...gameState, browserSavedAt }));
        }

        async function persistCareerGameState(gameState, options = {}) {
            if (typeof canUseIndexedDbCareerStorage === 'function'
                && canUseIndexedDbCareerStorage()
                && typeof writeCareerStateToIndexedDb === 'function') {
                try {
                    const indexedDbPayload = typeof createCareerIndexedDbPayload === 'function'
                        ? await createCareerIndexedDbPayload(gameState)
                        : { state: gameState, media: undefined, mediaByKind: {} };
                    await writeCareerStateToIndexedDb(indexedDbPayload.state, indexedDbPayload.media, options);
                    if (typeof applyCareerProfileMediaToPlayer === 'function') {
                        try {
                            applyCareerProfileMediaToPlayer(indexedDbPayload.mediaByKind);
                        } catch (mediaError) {
                            console.warn('Career saved. Could not refresh the profile media preview.', mediaError);
                        }
                    }
                    return { success: true, backend: 'indexeddb', omittedMedia: false };
                } catch (indexedDbError) {
                    if (['CAREER_SLOT_CONFLICT', 'CAREER_SLOT_LIMIT'].includes(indexedDbError.code)) return { success: false, backend: null, errorCode: indexedDbError.code };
                    console.warn('Pełny zapis IndexedDB nie powiódł się.', indexedDbError);
                    if (options.slotRequireFullSave) return { success: false, backend: null, errorCode: indexedDbError.code };
                    if (canUseIndexedDbCareerStorage()) {
                        try {
                            const compactIndexedDbState = getSaveStateWithoutProfileMedia(gameState);
                            delete compactIndexedDbState.profileMediaRefs;
                            const clearedMedia = typeof CAREER_PROFILE_MEDIA_KEYS !== 'undefined'
                                ? Object.fromEntries(Object.values(CAREER_PROFILE_MEDIA_KEYS).map(key => [key, null]))
                                : undefined;
                            await writeCareerStateToIndexedDb(compactIndexedDbState, clearedMedia, { ...options, slotOmitMediaFallback: true });
                            return { success: true, backend: 'indexeddb', omittedMedia: true };
                        } catch (compactIndexedDbError) {
                            if (['CAREER_SLOT_CONFLICT', 'CAREER_SLOT_LIMIT'].includes(compactIndexedDbError.code)) return { success: false, backend: null, errorCode: compactIndexedDbError.code };
                            console.warn('Odchudzony zapis IndexedDB nie powiódł się. Używam awaryjnego localStorage.', compactIndexedDbError);
                        }
                    }
                }
            }
            if (options.slotRequireFullSave) return { success: false, backend: null };

            let portableGameState = null;
            try {
                portableGameState = typeof createPortableCareerGameState === 'function'
                    ? await createPortableCareerGameState(gameState)
                    : gameState;
            } catch (portableStateError) {
                console.warn('Nie udało się przygotować multimediów dla localStorage. Zapiszę karierę bez nich.', portableStateError);
            }
            const withoutMedia = getSaveStateWithoutProfileMedia(portableGameState || gameState);
            try {
                if (!portableGameState) throw new Error('Brak przenośnej wersji multimediów profilu.');
                writeCareerStateToLegacyStorage(portableGameState);
                return { success: true, backend: 'localStorage', omittedMedia: false };
            } catch (legacyError) {
                console.warn('Pełny zapis localStorage nie powiódł się. Próba bez multimediów.', legacyError);
                try {
                    writeCareerStateToLegacyStorage(withoutMedia);
                    return { success: true, backend: 'localStorage', omittedMedia: true };
                } catch (compactLegacyError) {
                    console.error('Nie udało się zapisać kariery.', compactLegacyError);
                    return { success: false, backend: null, omittedMedia: false };
                }
            }
        }

        async function performCareerSave(isAutoSave = false, options = {}) {
            while (typeof isTournamentSimulationBusy === 'function' && isTournamentSimulationBusy()) {
                if (!await waitForTournamentSimulation()) return false;
            }
            if (typeof isTournamentSimulationSaveSafe === 'function' && !isTournamentSimulationSaveSafe()) return false;
            let gameState;
            try {
                gameState = buildGameState();
            } catch (error) {
                console.error('Nie udało się przygotować zapisu kariery.', error);
                if (!isAutoSave) alert('Nie udało się przygotować zapisu kariery. Pobierz plik .JSON, aby nie utracić postępów.');
                return false;
            }

            const queuedWrite = careerSaveWriteQueue
                .catch(() => undefined)
                .then(() => persistCareerGameState(gameState, options));
            pendingCareerSaveWriteCount++;
            careerSaveWriteQueue = queuedWrite.then(
                () => { pendingCareerSaveWriteCount--; },
                () => { pendingCareerSaveWriteCount--; }
            );
            let result;
            try {
                result = await queuedWrite;
            } catch (error) {
                console.error('Nieoczekiwany błąd kolejki zapisu kariery.', error);
                result = { success: false, backend: null, omittedMedia: false };
            }

            if (typeof recordCareerSlotSaveResult === 'function') recordCareerSlotSaveResult(result, gameState);
            if (!isAutoSave) {
                if (!result.success) {
                    alert('Nie udało się zapisać kariery w pamięci przeglądarki. Pobierz plik .JSON, aby nie utracić postępów.');
                } else if (result.omittedMedia) {
                    alert('Kariera została zapisana bez multimediów profilu i edytora z powodu limitu pamięci. Aby zachować je również, pobierz plik .JSON.');
                } else {
                    alert(t('t-alert-save-ok'));
                }
            }
            return result.success;
        }

        function flushScheduledCareerAutosave(isAutoSave = true, options = {}) {
            if (pendingCareerAutosaveTimer !== null) {
                clearTimeout(pendingCareerAutosaveTimer);
                pendingCareerAutosaveTimer = null;
            }
            const resolvers = pendingCareerAutosaveResolvers.splice(0);
            const operation = performCareerSave(isAutoSave, options);
            operation.then(
                result => resolvers.forEach(resolve => resolve(result)),
                () => resolvers.forEach(resolve => resolve(false))
            );
            return operation;
        }

        function saveGame(isAutoSave = false, options = {}) {
            if (typeof isCareerSlotOperationBusy === 'function' && isCareerSlotOperationBusy() && !options.slotInternal) return Promise.resolve(false);
            if (!isAutoSave) {
                return pendingCareerAutosaveResolvers.length
                    ? flushScheduledCareerAutosave(false, options)
                    : performCareerSave(false, options);
            }

            if (options.immediate === true) {
                return pendingCareerAutosaveResolvers.length
                    ? flushScheduledCareerAutosave(true, options)
                    : performCareerSave(true, options);
            }

            return new Promise(resolve => {
                pendingCareerAutosaveResolvers.push(resolve);
                if (pendingCareerAutosaveTimer !== null) clearTimeout(pendingCareerAutosaveTimer);
                pendingCareerAutosaveTimer = setTimeout(
                    () => flushScheduledCareerAutosave(true),
                    CAREER_AUTOSAVE_DEBOUNCE_MS
                );
            });
        }

        if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'hidden' && pendingCareerAutosaveResolvers.length) {
                    flushScheduledCareerAutosave(true);
                }
            });
        }

        function hasActiveCareerForNavigationWarning() {
            return typeof player !== 'undefined'
                && player && typeof player === 'object'
                && typeof player.name === 'string'
                && player.name.trim().length > 0;
        }

        function warnBeforeLeavingActiveCareer(event) {
            if (!hasActiveCareerForNavigationWarning()) return;
            if (typeof careerSlotNavigationSafe !== 'undefined' && careerSlotNavigationSafe) return;
            event.preventDefault();
            // Współczesne przeglądarki pokazują własny, niemodyfikowalny tekst.
            // Przypisanie returnValue zachowuje zgodność ze starszymi wersjami.
            event.returnValue = true;
        }

        if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
            window.addEventListener('beforeunload', warnBeforeLeavingActiveCareer);
        }

        // Restores an already parsed save. Keeping this separate lets a downloaded
        // .JSON save be loaded even when the browser's local storage is full.
        function restoreGameState(gameState, showFeedback = true, options = {}) {
            if (typeof isTournamentSimulationBusy === 'function' && isTournamentSimulationBusy()
                && options.tournamentRollback !== true) return false;
            try {
                validateGameState(gameState);
                if(!options.tournamentRollback&&typeof clearWomensSeriesMatchBeforeLoad==='function')clearWomensSeriesMatchBeforeLoad();
                if (Object.prototype.hasOwnProperty.call(gameState, 'recordedMatchKeyPool')) {
                    if (typeof restoreSeasonMatchKeysFromSave !== 'function') {
                        throw new Error('Match key decoder unavailable.');
                    }
                    restoreSeasonMatchKeysFromSave(gameState);
                }
                if (typeof clearCareerProfileMediaRuntime === 'function') clearCareerProfileMediaRuntime();

                const needsLegacyPdcQSchool = !gameState.player.pdcQSchoolEditions
                    && ![gameState.player, ...gameState.pdcPlayers].some(candidate => candidate.pdcTourCard?.version === 2);
                player = gameState.player;
                if (typeof initializeCareerDifficulty === 'function') initializeCareerDifficulty(player);
                if (typeof initializeWalkonTournamentMode === 'function') initializeWalkonTournamentMode(player);
                if (typeof initCareerStats === 'function') initCareerStats();
                if (!player.activeSponsors) player.activeSponsors = [];
                if (typeof player.technicalPartner === 'undefined') player.technicalPartner = null;
                if (!player.historyPT) player.historyPT = {};
                if (!player.historyMain) player.historyMain = {};

                pdcPlayerIdAliases = new Map();
                pdcPlayers.length = 0;
                gameState.pdcPlayers.forEach(candidate => {
                    if (typeof isPlayerEditorDeleted === 'function' && isPlayerEditorDeleted(candidate)) return;
                    if (!candidate.historyPT) candidate.historyPT = {};
                    if (!candidate.historyMain) candidate.historyMain = {};
                    pdcPlayers.push(candidate);
                });
                if (typeof removeObsoleteDuplicatePlayers === 'function') removeObsoleteDuplicatePlayers(pdcPlayers);
                if (typeof restorePlayerLifecycleState === 'function') restorePlayerLifecycleState(gameState.playerLifecycleState);
                if (typeof ensurePermanentPlayersInRoster === 'function') {
                    ensurePermanentPlayersInRoster(pdcPlayers, { careerPlayer: player });
                }
                mergeNewDefaultPlayersIntoSave();
                if (typeof applyKnownPlayerCorrections === 'function') {
                    applyKnownPlayerCorrections([player, ...pdcPlayers], { preserveProgress: true, careerPlayer: player });
                }
                if (typeof deduplicatePdcPlayers === 'function') deduplicatePdcPlayers();
                // Zawodnicy dodani pierwotnie do regionalnych składów Pucharu
                // Narodów zaczynają z zerowym rankingiem, ale od tej chwili są
                // pełnoprawnymi uczestnikami kariery. Nie zerujemy ponownie ich
                // nagród ani kart przy każdym wczytaniu zapisu.
                applyKnownPlayerBirthYears([player, ...pdcPlayers]);
                if(typeof applyDevelopmentPopulationBirthDates==='function') applyDevelopmentPopulationBirthDates([player,...pdcPlayers]);
                if (typeof removeCareerPlayerFromAiPool === 'function') removeCareerPlayerFromAiPool();
                normalizePlayerIds(pdcPlayers, player);
                if (typeof removeLegacyPlayerForm === 'function') {
                    removeLegacyPlayerForm(player, player);
                    pdcPlayers.forEach(candidate => removeLegacyPlayerForm(candidate, player));
                }
                if (typeof enforcePlayerRatingLimits === 'function') {
                    enforcePlayerRatingLimits(player, player);
                    pdcPlayers.forEach(candidate => enforcePlayerRatingLimits(candidate));
                }

                tournamentDatabase.length = 0;
                gameState.tournamentDatabase.forEach(tournament => tournamentDatabase.push(tournament));
                migrateWorldCupCalendar();
                if (typeof migrateContinentalTourQualifiersCalendar === 'function') migrateContinentalTourQualifiersCalendar();
                if (typeof migrateWorldMastersCalendar === 'function') migrateWorldMastersCalendar();
                if (typeof syncPdc2026TournamentCalendar === 'function') {
                    syncPdc2026TournamentCalendar(tournamentDatabase, gameState.currentDate, {activeTournament:gameState.activeTournament});
                }
                currentDate = new Date(gameState.currentDate);
                if (!options?.tournamentRollback && typeof applyWomensAgeCalibrations === 'function') {
                    applyWomensAgeCalibrations([player,...pdcPlayers],currentDate);
                }
                if (!options?.tournamentRollback && typeof applyWomensRatingCalibrations === 'function') {
                    applyWomensRatingCalibrations([player,...pdcPlayers], {careerPlayer:player,referenceDate:currentDate});
                }
                if (typeof initializeAiDevelopmentFoundation === 'function') initializeAiDevelopmentFoundation(currentDate);
                if (typeof initializeTournamentWatchSettings === 'function') initializeTournamentWatchSettings(player);
                if (typeof initializeBounceOutSettings === 'function') initializeBounceOutSettings(player);
                if (typeof initializeMatchBullOffSettings === 'function') initializeMatchBullOffSettings(player);
                if (typeof initializeMatchIncidentSettings === 'function') initializeMatchIncidentSettings(player);
                if (typeof initializePostMatchReportSetting === 'function') initializePostMatchReportSetting(player);
                if (typeof normalizeSponsorGoals === 'function') normalizeSponsorGoals();
                if (typeof resetSponsorOffers === 'function') resetSponsorOffers();
                if (typeof migrateEuropeanTourOrderOfMeritFromHistory === 'function') {
                    migrateEuropeanTourOrderOfMeritFromHistory([player, ...pdcPlayers], tournamentDatabase);
                }
                if (typeof migrateProTourOrderOfMeritFromHistory === 'function') {
                    migrateProTourOrderOfMeritFromHistory([player, ...pdcPlayers], tournamentDatabase, currentDate);
                }
                if (typeof migrateMainOrderOfMeritFromHistory === 'function') {
                    migrateMainOrderOfMeritFromHistory([player, ...pdcPlayers], tournamentDatabase, currentDate);
                }
                if (typeof migratePdcTourCardSystem === 'function') {
                    migratePdcTourCardSystem([player, ...pdcPlayers], currentDate);
                }
                if (typeof migratePdcSecondaryTourCardAwards === 'function') {
                    migratePdcSecondaryTourCardAwards([player, ...pdcPlayers], currentDate, player);
                }
                if (typeof initializeCareerRecords === 'function') initializeCareerRecords();
                if (typeof initializeTournamentFinances === 'function') initializeTournamentFinances();
                initAllPlayerSeasonStats();
                emails = Array.isArray(gameState.emails) ? gameState.emails : [];
                unreadMailsCount = Number.isFinite(gameState.unreadMailsCount) ? gameState.unreadMailsCount : 0;
                if (typeof removeRetiredRandomEmails === 'function') {
                    removeRetiredRandomEmails(unreadMailsCount);
                }

                gdlTable = (gameState.gdlTable || [])
                    .filter(isPlainObject)
                    .map(row => ({ ...row, player: resolveLoadedPlayer(row.player) }))
                    .filter(row => row.player);

                const savedTournament = gameState.activeTournament;
                if (savedTournament && (savedTournament.specialType === 'worldCup' || savedTournament.name === 'World Cup of Darts')) {
                    savedTournament.name = typeof WORLD_CUP_TOURNAMENT_NAME === 'string'
                        ? WORLD_CUP_TOURNAMENT_NAME
                        : 'Puchar Narodów';
                }
                activeTournament = savedTournament
                    ? resolveLoadedTournamentReference(savedTournament)
                    : null;
                tournamentDatabase.forEach(event => {
                    if (event.editorLeagueState?.teams) event.editorLeagueState.teams.forEach(team => {
                        team.players = Array.isArray(team.players) ? team.players.map(reference => resolveLoadedPlayer(reference) || reference) : [];
                    });
                    if (!event.editorTeamState?.teams) return;
                    event.editorTeamState.teams.forEach(team => {
                        team.players = Array.isArray(team.players) ? team.players.map(resolveLoadedPlayer).filter(Boolean) : [];
                    });
                });
                if (typeof ensurePdcQSchoolCalendar === 'function') ensurePdcQSchoolCalendar(tournamentDatabase, currentDate, { activeTournament,
                    legacy: needsLegacyPdcQSchool });
                if (typeof ensureWorldYouthCalendar === 'function') ensureWorldYouthCalendar(tournamentDatabase,currentDate,{migration:!options?.tournamentRollback});
                if (typeof applyWomensPopulationEligibility === 'function') applyWomensPopulationEligibility([...pdcPlayers,player]);
                if (typeof ensureWomensSeriesCalendar === 'function') ensureWomensSeriesCalendar(tournamentDatabase,currentDate,{migration:!options?.tournamentRollback});
                if(typeof ensureWomensWorldMatchplayCalendar==='function')ensureWomensWorldMatchplayCalendar(tournamentDatabase,currentDate,{migration:!options?.tournamentRollback});
                if (!options?.tournamentRollback && typeof ensureWomensSeriesPopulation === 'function') ensureWomensSeriesPopulation(currentDate,{reason:'save-migration'});
                if (!options?.tournamentRollback && typeof ensureYouthDevelopmentPopulation === 'function') ensureYouthDevelopmentPopulation(currentDate,{reason:'save-migration'});
                const completedActiveTournament = activeTournament?.completed ? activeTournament : null;
                if (completedActiveTournament) {
                    // Zapis pobrany pomiędzy oznaczeniem kwalifikatora jako ukończony
                    // a zamknięciem jego ekranu nadal ma pełną historię w polu aktywnym.
                    // Przenosimy ją do kalendarza, zanim usuniemy zakończoną aktywność.
                    if (!completedActiveTournament.matchHistory && isPlainObject(gameState.tournamentMatchHistory)) {
                        completedActiveTournament.matchHistory = gameState.tournamentMatchHistory;
                    }
                    if (!completedActiveTournament.historyLogs && typeof gameState.lastTournamentResults === 'string') {
                        completedActiveTournament.historyLogs = gameState.lastTournamentResults;
                    }
                    if (completedActiveTournament.specialType === 'pdcTourCardQualifier'
                        && typeof getPdcTourCardQualifierMainTournament === 'function'
                        && typeof getPdcTourCardQualifiedMainField === 'function') {
                        const linkedMainTournament = getPdcTourCardQualifierMainTournament(completedActiveTournament);
                        if (linkedMainTournament) getPdcTourCardQualifiedMainField(linkedMainTournament, [player, ...pdcPlayers]);
                    }
                    activeTournament = null;
                }
                tournamentRound = Number.isFinite(gameState.tournamentRound) ? gameState.tournamentRound : 32;
                const savedPreTournamentRanks = isPlainObject(gameState.preTournamentRanks) ? gameState.preTournamentRanks : {};
                preTournamentRanks = {
                    main: Number(savedPreTournamentRanks.main) || 0,
                    pt: Number(savedPreTournamentRanks.pt) || 0,
                    pc: Number(savedPreTournamentRanks.pc) || 0,
                    et: Number(savedPreTournamentRanks.et) || 0
                };
                const savedLastTournamentResults = typeof gameState.lastTournamentResults === 'string' ? gameState.lastTournamentResults : '';
                const savedCurrentRoundHTML = typeof gameState.currentRoundHTML === 'string' ? gameState.currentRoundHTML : '';
                if (typeof restoreActiveTournamentMatchHistory === 'function') {
                    restoreActiveTournamentMatchHistory(
                        activeTournament ? gameState.tournamentMatchHistory : null,
                        savedLastTournamentResults,
                        savedCurrentRoundHTML
                    );
                } else {
                    tournamentMatchHistory = gameState.tournamentMatchHistory || null;
                    lastTournamentResults = savedLastTournamentResults;
                    currentRoundHTML = savedCurrentRoundHTML;
                }
                tournamentBracket = (gameState.tournamentBracket || []).map(resolveLoadedPlayer);
                // Kwalifikator World Series musi korzystać z rankingu tej
                // wczytywanej kariery, nie ze stanu poprzednio otwartej gry.
                if (typeof restoreWorldMastersState === 'function') restoreWorldMastersState(gameState.worldMastersState);
                if (typeof repairRetiredTournamentBracket === 'function') {
                    tournamentBracket = repairRetiredTournamentBracket(tournamentBracket, activeTournament);
                }
                if (typeof repairCareerTournamentBracket === 'function') {
                    tournamentBracket = repairCareerTournamentBracket(tournamentBracket);
                }
                if (typeof repairWorldChampionshipBracketSlots === 'function') {
                    tournamentBracket = repairWorldChampionshipBracketSlots();
                }
                if (!options?.tournamentRollback && typeof repairWorldMastersEventOpeningDraw === 'function') {
                    repairWorldMastersEventOpeningDraw();
                }
                // Restore saved globals first: recovering a parked session earlier
                // would overwrite its finalists with the empty between-session save.
                if (!activeTournament && (!Array.isArray(gameState.tournamentBracket) || gameState.tournamentBracket.length === 0)
                    && typeof recoverPendingTournamentForCurrentDate === 'function') {
                    recoverPendingTournamentForCurrentDate(true);
                }
                if (typeof restoreGrandSlamState === 'function') restoreGrandSlamState(gameState.grandSlamState);
                worldCupState = gameState.worldCupState && isPlainObject(gameState.worldCupState)
                    ? gameState.worldCupState
                    : null;
                if (worldCupState && Array.isArray(worldCupState.teams)) {
                    worldCupState.teams.forEach(team => {
                        if (Array.isArray(team.players)) team.players = team.players.map(resolveLoadedPlayer);
                        team.containsPlayer = Array.isArray(team.players) && team.players.some(candidate => isCurrentPlayer(candidate));
                    });
                    if (typeof repairWorldCupTeamRosters === 'function') repairWorldCupTeamRosters();
                    if (typeof rebuildCompletedWorldCupCalendarHistory === 'function') rebuildCompletedWorldCupCalendarHistory();
                }
                if (activeTournament) {
                    document.getElementById('tour-name-display').innerText = typeof getTournamentDisplayName === 'function'
                        ? getTournamentDisplayName(activeTournament)
                        : activeTournament.name;
                    document.getElementById('tile-tournament').style.display = 'block';
                } else {
                    document.getElementById('tile-tournament').style.display = 'none';
                }

                renderOpponentOptions();
                if (typeof restoreWorldNews === 'function') restoreWorldNews();
            if (typeof restoreSeasonArchive === 'function') restoreSeasonArchive();
            if (typeof restorePlayerStaff === 'function') restorePlayerStaff();
            if (typeof initializePlayerEvents === 'function') initializePlayerEvents();
            if (typeof initializeAllPlayerTraits === 'function') initializeAllPlayerTraits();
            if (typeof restoreCareerInfrastructure === 'function') restoreCareerInfrastructure();
            if (typeof restoreCareerLifestyle === 'function') restoreCareerLifestyle();
            if (typeof restorePlayerEquipmentWear === 'function') restorePlayerEquipmentWear();
            if (typeof restoreTutorialState === 'function') restoreTutorialState();
                updateDateDisplay(); updateMailBadge(); updateHub(); showScreen('screen-hub');
                if(!options?.tournamentRollback&&typeof restoreWomensSeriesMatchFromSave==='function')restoreWomensSeriesMatchFromSave(gameState);
                if (typeof clearTournamentSimulationSaveBlock === 'function') clearTournamentSimulationSaveBlock();
                if (showFeedback) alert(t('t-alert-load-ok'));
                return true;
            } catch (error) {
                console.error('Nie udało się wczytać kariery.', error);
                if (showFeedback) alert('Nie udało się wczytać zapisu. Plik jest uszkodzony lub nie pochodzi z tej wersji gry.');
                return false;
            }
        }

        async function loadGame(showFeedback = true) {
            if (typeof isCareerSlotOperationBusy === 'function' && isCareerSlotOperationBusy()) return false;
            if (typeof isTournamentSimulationBusy === 'function' && isTournamentSimulationBusy()) return false;
            // Wczytanie uruchomione tuż po zmianie w edytorze nie może wyprzedzić
            // ostatniego zapisu i odtworzyć starszej wersji zawodników.
            if (typeof pendingCareerAutosaveResolvers !== 'undefined' && pendingCareerAutosaveResolvers.length) {
                await flushScheduledCareerAutosave(true);
            } else if (typeof pendingCareerSaveWriteCount !== 'undefined' && pendingCareerSaveWriteCount > 0) {
                await waitForCareerSaveWrites();
            }
            if (typeof waitForPersistedModRestore === 'function') {
                await waitForPersistedModRestore();
            }
            let indexedDbState = null;
            if (typeof canUseIndexedDbCareerStorage === 'function'
                && canUseIndexedDbCareerStorage()
                && typeof readCareerStateFromIndexedDb === 'function') {
                try {
                    indexedDbState = await readCareerStateFromIndexedDb();
                } catch (error) {
                    console.warn('Nie udało się odczytać IndexedDB. Sprawdzam starszy zapis localStorage.', error);
                }
            }

            if (typeof isTournamentSimulationBusy === 'function' && isTournamentSimulationBusy()) return false;
            let saveData = null;
            try {
                saveData = localStorage.getItem(LEGACY_CAREER_SAVE_KEY);
            } catch (error) {
                console.warn('Nie udało się odczytać awaryjnego localStorage.', error);
            }
            // A timed-out database may become available after a reload. Never
            // replace a newer successful fallback with its older database copy.
            if (indexedDbState && saveData && saveData.includes('"browserSavedAt"')) {
                try {
                    const fallback = JSON.parse(saveData);
                    const databaseSavedAt = typeof getCareerIndexedDbReadTimestamp === 'function'
                        ? getCareerIndexedDbReadTimestamp() : 0;
                    if (Number.isFinite(fallback.browserSavedAt) && fallback.browserSavedAt > databaseSavedAt) {
                        if (typeof validateGameState === 'function') validateGameState(fallback);
                        indexedDbState = null;
                    }
                } catch (_) { /* A damaged fallback must not hide a valid database save. */ }
            }
            if (indexedDbState && restoreGameState(indexedDbState, false)) {
                if (typeof adoptCareerSlotState === 'function') adoptCareerSlotState(indexedDbState);
                if (!indexedDbState.careerSlotId && typeof reapplyLoadedModToActiveCareer === 'function') {
                    reapplyLoadedModToActiveCareer();
                }
                if (typeof readCareerProfileMediaFromIndexedDb === 'function'
                    && typeof applyCareerProfileMediaToPlayer === 'function') {
                    try {
                        const profileMedia = await readCareerProfileMediaFromIndexedDb(indexedDbState.profileMediaRefs);
                        applyCareerProfileMediaToPlayer(profileMedia);
                    } catch (mediaError) {
                        console.warn('Kariera została wczytana bez multimediów profilu.', mediaError);
                    }
                }
                if (showFeedback) alert(t('t-alert-load-ok'));
                return true;
            }

            if (!saveData) {
                if (showFeedback) alert(t('t-alert-load-fail'));
                return false;
            }

            try {
                const legacyGameState = JSON.parse(saveData);
                if (typeof shouldIgnoreLegacyCareerSlot === 'function' && await shouldIgnoreLegacyCareerSlot(legacyGameState)) { if (showFeedback) alert(t('t-alert-load-fail')); return false; }
                if (!restoreGameState(legacyGameState, false)) throw new Error('Starszy zapis jest niepoprawny.');
                if (typeof adoptCareerSlotState === 'function') adoptCareerSlotState(legacyGameState);
                if (typeof rememberCareerStorageTimestamp === 'function') rememberCareerStorageTimestamp(legacyGameState.browserSavedAt);
                if (!legacyGameState.careerSlotId && typeof reapplyLoadedModToActiveCareer === 'function') {
                    reapplyLoadedModToActiveCareer();
                }

                // Pierwsze wczytanie po aktualizacji migruje zapis do IndexedDB,
                // ale nie usuwa starej kopii. Pozostaje ona awaryjnym fallbackiem.
                if (typeof canUseIndexedDbCareerStorage === 'function'
                    && canUseIndexedDbCareerStorage()
                    && typeof writeCareerStateToIndexedDb === 'function') {
                    try {
                        const migrated = await performCareerSave(true);
                        if (!migrated) throw new Error('Migracja zapisu nie powiodła się.');
                    } catch (migrationError) {
                        console.warn('Kariera działa, ale migracja do IndexedDB nie powiodła się.', migrationError);
                    }
                }
                if (showFeedback) alert(t('t-alert-load-ok'));
                return true;
            } catch (error) {
                console.error('Nie udało się wczytać kariery.', error);
                if (showFeedback) alert('Nie udało się wczytać zapisu. Plik jest uszkodzony lub nie pochodzi z tej wersji gry.');
                return false;
            }
        }

        // --- ZAPIS I ODCZYT Z FIZYCZNEGO PLIKU (.JSON) ---
        async function downloadCareerSaveState(state, filename, media) {
            let file, omittedMedia = false;
            try {
                file = createCareerJsonBlob(await createPortableCareerGameState(state, media));
            } catch (error) {
                console.warn('Preparing the full JSON export failed. Retrying without profile media.', error);
                const compact = getSaveStateWithoutProfileMedia(state);
                delete compact.profileMediaRefs;
                file = createCareerJsonBlob(compact);
                omittedMedia = true;
            }
            downloadCareerJsonBlob(file, filename);
            if (omittedMedia && typeof trCareerSlots === 'function') alert(trCareerSlots('exportWithoutMedia'));
        }

        let careerSaveExporting = false;

        async function exportSaveToFile() {
            if (careerSaveExporting) return false;
            if (typeof isTournamentSimulationBusy === 'function' && isTournamentSimulationBusy()) return false;
            careerSaveExporting = true;
            try {
                await downloadCareerSaveState(buildGameState(), `darts_career_save_${Date.now()}.json`);
                return true;
            } catch (error) {
                console.error('Nie udało się wyeksportować zapisu.', error);
                alert(typeof trCareerSlots === 'function' ? trCareerSlots('CAREER_SLOT_EXPORT_FAILED')
                    : 'Nie udało się pobrać pliku zapisu. Zostaw grę otwartą i spróbuj ponownie.');
                return false;
            } finally {
                careerSaveExporting = false;
            }
        }

        function importSaveFromFile(event) {
            if (typeof importCareerSlotFile === 'function') return importCareerSlotFile(event);
            if (typeof isTournamentSimulationBusy === 'function' && isTournamentSimulationBusy()) return false;
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = async function(e) {
                if (typeof isTournamentSimulationBusy === 'function' && isTournamentSimulationBusy()) return;
                try {
                    const gameState = JSON.parse(e.target.result);
                    if (!restoreGameState(gameState, false)) throw new Error('Nie udało się odtworzyć zapisu.');
                    if (typeof reapplyLoadedModToActiveCareer === 'function') {
                        reapplyLoadedModToActiveCareer();
                    }

                    // The restored state is saved again through buildGameState(),
                    // which stores a compact World Cup state instead of duplicate
                    // player histories. A failed local save must not invalidate a
                    // correct .JSON file or interrupt the current session.
                    const savedLocally = await saveGame(true);
                    if (savedLocally) {
                        alert(t('t-alert-import-ok') || 'Zapis poprawnie wczytany z pliku!');
                    } else {
                        alert('Zapis został wczytany z pliku, ale pamięć przeglądarki jest pełna. Możesz grać dalej — po zakończeniu pobierz nowy plik .JSON, aby zachować postęp.');
                    }
                } catch(error) {
                    console.error('Nie udało się zaimportować zapisu.', error);
                    alert(t('t-alert-import-err') || 'Błąd! Niepoprawny plik zapisu.');
                }
            };
            reader.readAsText(file);
            event.target.value = '';
        }

    // --- SYSTEM SPONSORÓW ---
        const MOD_PROTECTED_REGULAR_SPONSORS_DB = Object.freeze([
            "M1KEYbet", "Veyronix Technologies", "Ihtto-lauttayhtiö", "Rabarbar Darts"
        ]);
        const MOD_PROTECTED_TECH_SPONSORS_DB = Object.freeze(["Lancashire Darts Co."]);
        const MOD_PROTECTED_TECH_SPONSOR_TIERS = Object.freeze({ 'Lancashire Darts Co.': 'B' });
        const SPONSOR_LOCAL_LOGO_NAMES = Object.freeze({
            'Veyronix Technologies': 'Veyronix',
            'Ihtto-lauttayhtiö': 'Ihtto-lauttayhtio',
            'Lancashire Darts Co.': 'Lancashire-Darts-Co',
            'Rabarbar Darts': 'Rabarbar-Darts'
        });
        const DEFAULT_REGULAR_SPONSORS_DB = Object.freeze([
            "Dartify", "Bullseye Brews", "AeroFlights", "Precision Logistics", "Oche Energy",
            "DoubleTop Betting", "Trevs Tyres", "MaxScore Analytics", "DartKing Apparel", "Perfect9 Solutions",
            // 7 Nowych sponsorów:
            "DartsPlanet", "OcheKings", "FlightClub", "180 Sports", "Tungsten Tech", "MegaBet", "DartsConnect",
            ...MOD_PROTECTED_REGULAR_SPONSORS_DB
        ]);
        const regularSponsorsDB = [...DEFAULT_REGULAR_SPONSORS_DB];
        const DEFAULT_TECH_SPONSORS_DB = Object.freeze([
            "AimX", "BladeDart", "Crimson Drake", "Quest Darts", "ArrowsTech", "Strike",
            "Taurus", "Pegasus", "Locks", "ELITE", "CueSpirit", "Galaxy Darts",
            ...MOD_PROTECTED_TECH_SPONSORS_DB
        ]);
        const techSponsorsDB = [...DEFAULT_TECH_SPONSORS_DB];

        function getTechnicalSponsorTier(name) {
            return Object.hasOwn(MOD_PROTECTED_TECH_SPONSOR_TIERS, name)
                ? MOD_PROTECTED_TECH_SPONSOR_TIERS[name] : sponsorTiers[name] || 'C';
        }

        let availableSponsorOffers = [];
        let availableTechOffers = [];
        const TECH_SPONSOR_CONTRACT_MONTHS = Object.freeze({ min: 18, max: 36 });
        const SPONSOR_OFFER_SORT_MODES = Object.freeze([
            'default', 'payout-desc', 'payout-asc', 'months-desc', 'months-asc'
        ]);
        let sponsorOfferSortMode = 'default';

        function normalizeSponsorOfferSortMode(value) {
            return SPONSOR_OFFER_SORT_MODES.includes(value) ? value : 'default';
        }

        function getSortedSponsorOffers(offers, mode = sponsorOfferSortMode) {
            const normalizedMode = normalizeSponsorOfferSortMode(mode);
            const decorated = (Array.isArray(offers) ? offers : [])
                .map((offer, index) => ({ offer, index }));
            if (normalizedMode === 'default') return decorated.map(entry => entry.offer);

            decorated.sort((first, second) => {
                const payoutDifference = (Number(second.offer?.monthlyValue) || 0)
                    - (Number(first.offer?.monthlyValue) || 0);
                const monthsDifference = (Number(second.offer?.months) || 0)
                    - (Number(first.offer?.months) || 0);
                let difference = 0;
                if (normalizedMode === 'payout-desc') difference = payoutDifference;
                else if (normalizedMode === 'payout-asc') difference = -payoutDifference;
                else if (normalizedMode === 'months-desc') difference = monthsDifference;
                else if (normalizedMode === 'months-asc') difference = -monthsDifference;
                if (difference) return difference;

                // Przy remisie ważniejszy jest drugi parametr oferty, a następnie
                // zachowujemy kolejność, w której oferta została wylosowana.
                const secondaryDifference = normalizedMode.startsWith('payout')
                    ? monthsDifference
                    : payoutDifference;
                return secondaryDifference || first.index - second.index;
            });
            return decorated.map(entry => entry.offer);
        }

        function changeSponsorOfferSort(value) {
            sponsorOfferSortMode = normalizeSponsorOfferSortMode(value);
            const select = document.getElementById('sponsor-offer-sort');
            if (select) select.value = sponsorOfferSortMode;
            showSponsorsScreen();
            return sponsorOfferSortMode;
        }

        function getTechnicalSponsorContractMonths() {
            const { min, max } = TECH_SPONSOR_CONTRACT_MONTHS;
            return Math.floor(Math.random() * (max - min + 1)) + min;
        }

        function resetSponsorOffers() {
            availableSponsorOffers = [];
            availableTechOffers = [];
        }

        function calculateBaseSponsorValue() {
            let rank = getPlayerRank('main');
            // Złoty środek: im wyższy OVR i im wyższy ranking, tym większa baza
            let rankBonus = Math.max(0, 130 - rank) * 15; // Bycie #1 to bonus ~1950 funtów/mc
            let ovrBonus = Math.max(0, player.overall - 45) * 40; 
            let base = 250;
            const mediaPresence = typeof getPlayerMediaPresence === 'function' ? getPlayerMediaPresence() : player.pop;
            let popMultiplier = 0.5 + (mediaPresence / 100); // 100 Medialności daje 50% WIĘCEJ kasy od każdego sponsora!
            return (base + rankBonus + ovrBonus) * popMultiplier;
        }

        function generateOffers() {
            resetSponsorOffers();
            
            let baseValue = calculateBaseSponsorValue();
            const matchStorySponsorPercent = typeof takeMatchStorySponsorAssessment === 'function'
                ? takeMatchStorySponsorAssessment() : 0;
            const difficultySponsorMultiplier = typeof getCareerDifficultySponsorMultiplier === 'function'
                ? getCareerDifficultySponsorMultiplier(player) : 1;
            const goalBonusPercent = typeof getSponsorOfferBonusPercent === 'function' ? getSponsorOfferBonusPercent() : 0;

            // Losowanie aż 8 zwykłych sponsorów z puli, by gracz miał w czym przebierać
            let shuffledRegular = shuffle(regularSponsorsDB).filter(name => !player.activeSponsors?.some(sponsor => sponsor.name === name)).slice(0, 8);
            shuffledRegular.forEach(name => {
                // Skrajne rozbieżności: od 50% do aż 250% bazowej wartości!
                let valueMultiplier = Math.random() * 2.0 + 0.5; 
                const difficultyBaseMonthlyValue = Math.round(baseValue * valueMultiplier
                    * (1 + goalBonusPercent / 100) * (1 + matchStorySponsorPercent / 100));
                let monthlyVal = Math.round(difficultyBaseMonthlyValue * difficultySponsorMultiplier);
                
                // Zwykle najwyższe stawki są na krótszy okres czasu (dylemat ryzyka)
                let months = 6;
                if (valueMultiplier < 1.0) months = Math.floor(Math.random() * 6) + 12; // 12-18 msc (Bezpieczna, mała kasa)
                else if (valueMultiplier < 1.8) months = Math.floor(Math.random() * 6) + 8;  // 8-13 msc (Średnia)
                else months = Math.floor(Math.random() * 4) + 4; // 4-7 msc (Ogromny, szybki zastrzyk gotówki)

                availableSponsorOffers.push({
                    id: Math.random().toString(36).substr(2, 9), name: name, type: 'regular',
                    monthlyValue: monthlyVal,
                    difficultyBaseMonthlyValue,
                    goalBonusPercent,
                    matchStorySponsorPercent,
                    months: months
                });
            });

            // Losowanie 4 ofert technicznych (dylemat: Kasa czy Sprzęt?)
            let shuffledTech = shuffle(techSponsorsDB).slice(0, 4);
            shuffledTech.forEach(name => {
                let tier = getTechnicalSponsorTier(name);
                let techMultiplier = 1.0;

                // Najlepsi (S/A) dają mało pieniędzy, bo inwestują w Twój rozwój (Sprzęt dający +3/+4)
                // Najgorsi (C/D) dają ogromne pieniądze, bo ich sprzęt nie daje prawie żadnych bonusów
                if (tier === 'S') techMultiplier = 0.4 + (Math.random() * 0.2);      // Bardzo mało gotówki (0.4x - 0.6x)
                else if (tier === 'A') techMultiplier = 0.7 + (Math.random() * 0.3); // Średnio-mało (0.7x - 1.0x)
                else if (tier === 'B') techMultiplier = 1.1 + (Math.random() * 0.4); // Norma (1.1x - 1.5x)
                else if (tier === 'C') techMultiplier = 1.7 + (Math.random() * 0.5); // Dużo! (1.7x - 2.2x)
                else if (tier === 'D') techMultiplier = 2.5 + (Math.random() * 0.8); // FORTUNA (2.5x - 3.3x)

                // Techniczny bazowo ma też x1.5 wyższe stawki ogólne
                const difficultyBaseMonthlyValue = Math.round(baseValue * 1.5 * techMultiplier);
                let finalTechValue = Math.round(difficultyBaseMonthlyValue * difficultySponsorMultiplier);

                availableTechOffers.push({
                    id: Math.random().toString(36).substr(2, 9), name: name, type: 'tech',
                    monthlyValue: finalTechValue,
                    difficultyBaseMonthlyValue,
                    months: getTechnicalSponsorContractMonths()
                });
            });
        }

        function getSponsorLogoHTML(sponsorName) {
            // Szuka loga w modzie, jeśli go nie ma -> szuka go w lokalnym folderze sponsors/, jeśli i tego nie ma -> wyświetla sam tekst
            const modLogo = typeof getModSponsorLogoAsset === 'function'
                ? getModSponsorLogoAsset(moddedAssets, sponsorName)
                : moddedAssets?.sponsors?.[sponsorName];
            const localLogoName = Object.hasOwn(SPONSOR_LOCAL_LOGO_NAMES, sponsorName)
                ? SPONSOR_LOCAL_LOGO_NAMES[sponsorName] : sponsorName;
            let imgSrc = modLogo || `sponsors/${localLogoName}.png`;
                
            const safeName = escapeHtml(sponsorName);
            return `<div class="sponsor-logo" style="overflow: hidden; padding: 2px;">
                        <img src="${escapeHtml(imgSrc)}" alt="${safeName}" style="max-width: 100%; max-height: 100%; object-fit: contain;" onerror="this.onerror=null; this.style.display='none'; this.nextElementSibling.style.display='block';">
                        <span style="display:none; font-size:10px; line-height:1.2;">${safeName}</span>
                    </div>`;
        }

        function showSupportersScreen() {
            showScreen('screen-supporters');
        }

        function showSponsorsScreen() {
            if (!player.activeSponsors) player.activeSponsors = [];
            
            // Jeśli nie ma ofert (pierwsze wejście), wygeneruj je
            if (availableSponsorOffers.length === 0) generateOffers();
            if (typeof renderSponsorGoalsPanel === 'function') renderSponsorGoalsPanel();
            if (typeof renderPlayerStaffContextNotes === 'function') renderPlayerStaffContextNotes();

            document.getElementById('sponsor-count').innerText = player.activeSponsors.length;
            const regularSponsorLimit = typeof getCareerRegularSponsorLimit === 'function' ? getCareerRegularSponsorLimit() : 3;
            const sponsorLimitNode = document.getElementById('sponsor-limit');
            if (sponsorLimitNode) sponsorLimitNode.innerText = regularSponsorLimit;
            if (typeof refreshCareerDifficultyUI === 'function') refreshCareerDifficultyUI();
            const sortSelect = document.getElementById('sponsor-offer-sort');
            if (sortSelect) sortSelect.value = sponsorOfferSortMode;

            // Renderowanie Aktywnych Zwykłych Sponsorów
            const actRegBox = document.getElementById('sponsors-active');
            actRegBox.innerHTML = player.activeSponsors.length === 0 ? `<span style='color:gray; font-size:13px;'>${t('t-no-active-reg')}</span>` : "";
            player.activeSponsors.forEach((s, index) => {
                actRegBox.innerHTML += `<div class="sponsor-card">
                    ${getSponsorLogoHTML(s.name)}
                    <div class="sponsor-info">
                        <p class="sponsor-name">${escapeHtml(s.name)}</p>
                        <p class="sponsor-details">${t('t-payout')} £${s.monthlyValue}/mc | ${s.months} ${t('t-months')}</p>
                        ${renderSponsorMonthlyTaxNote(s)}
                        ${typeof renderSponsorGoalOffer === 'function' ? renderSponsorGoalOffer(s, index) : ''}
                    </div>
                </div>`;
            });

            // Renderowanie Aktywnego Partnera Technicznego
            const actTechBox = document.getElementById('tech-partner-active');
            if (player.technicalPartner) {
                let tech = player.technicalPartner; // Zmiana nazwy zmiennej z 't' na 'tech', by nie psuć tłumaczeń!
                actTechBox.innerHTML = `<div class="sponsor-card" style="border-color:#3498db;">
                    ${getSponsorLogoHTML(tech.name)}
                    <div class="sponsor-info">
                        <p class="sponsor-name">${escapeHtml(tech.name)}</p>
                        <p class="sponsor-details">${t('t-payout')} £${tech.monthlyValue}/mc | ${tech.months} ${t('t-months')}</p>
                        ${renderSponsorMonthlyTaxNote(tech)}
                    </div>
                </div>`;
            } else {
                actTechBox.innerHTML = `<span style='color:gray; font-size:13px;'>${t('t-no-active-tech')}</span>`;
            }

            // Renderowanie Ofert Zwykłych
            const offRegBox = document.getElementById('sponsor-offers-list');
            offRegBox.innerHTML = "";
            getSortedSponsorOffers(availableSponsorOffers).forEach(s => {
                const limitText = typeof trCareerDifficulty === 'function' ? trCareerDifficulty('sponsorLimit', {
                    count: player.activeSponsors.length, limit: regularSponsorLimit
                }) : `Limit (${player.activeSponsors.length}/${regularSponsorLimit})`;
                let btn = player.activeSponsors.length >= regularSponsorLimit ? `<button class="btn-sign" disabled style="background:gray;">${escapeHtml(limitText)}</button>` : `<button class="btn-sign" onclick="signContract('${s.id}', 'regular')">${t('t-sign')}</button>`;
                offRegBox.innerHTML += `<div class="sponsor-card">
                    ${getSponsorLogoHTML(s.name)}
                    <div class="sponsor-info">
                        <p class="sponsor-name">${escapeHtml(s.name)}</p>
                        <p class="sponsor-details">${t('t-payout')} £${s.monthlyValue}/mc<br>${t('t-contract')} ${s.months} ${t('t-months')}</p>
                        ${renderSponsorMonthlyTaxNote(s)}
                        ${s.goalBonusPercent && typeof trSponsorGoal === 'function' ? `<p class="sponsor-goal-note">${escapeHtml(trSponsorGoal('monthlyBoost', { percent: s.goalBonusPercent }))}</p>` : ''}
                        ${s.matchStorySponsorPercent && typeof formatMatchStorySponsorAssessment === 'function' ? `<p class="sponsor-goal-note">${escapeHtml(formatMatchStorySponsorAssessment(s.matchStorySponsorPercent))}</p>` : ''}
                        ${typeof renderSponsorGoalOffer === 'function' ? renderSponsorGoalOffer(s) : ''}
                    </div>
                    ${btn}
                </div>`;
            });

            // Renderowanie Ofert Technicznych
            const offTechBox = document.getElementById('tech-offers-list');
            offTechBox.innerHTML = "";
            getSortedSponsorOffers(availableTechOffers).forEach(offer => { // Zmiana nazwy zmiennej z 't' na 'offer'
                let btn = player.technicalPartner ? `<button class="btn-sign" disabled style="background:gray;">Limit (1/1)</button>` : `<button class="btn-sign" onclick="signContract('${offer.id}', 'tech')">${t('t-sign')}</button>`;
                offTechBox.innerHTML += `<div class="sponsor-card">
                    ${getSponsorLogoHTML(offer.name)}
                    <div class="sponsor-info">
                        <p class="sponsor-name">${escapeHtml(offer.name)}</p>
                        <p class="sponsor-details">${t('t-payout')} £${offer.monthlyValue}/mc<br>${t('t-contract')} ${offer.months} ${t('t-months')}</p>
                        ${renderSponsorMonthlyTaxNote(offer)}
                    </div>
                    ${btn}
                </div>`;
            });

            showScreen('screen-sponsors');
        }

        function signContract(id, type) {
            if (typeof isTournamentSimulationBusy === 'function' && isTournamentSimulationBusy()) return false;
            if (!Array.isArray(player.activeSponsors)) player.activeSponsors = [];
            if (type === 'regular') {
                let offerIndex = availableSponsorOffers.findIndex(o => o.id === id);
                const offer = availableSponsorOffers[offerIndex];
                const limit = typeof getCareerRegularSponsorLimit === 'function' ? getCareerRegularSponsorLimit() : 3;
                if (!offer || player.activeSponsors.length >= limit || player.activeSponsors.some(sponsor => sponsor.name === offer.name)) return false;
                player.activeSponsors.push(offer);
                if (typeof acceptSponsorGoal === 'function') acceptSponsorGoal(offer);
                availableSponsorOffers.splice(offerIndex, 1);
            } else if (type === 'tech') {
                let offerIndex = availableTechOffers.findIndex(o => o.id === id);
                if (offerIndex < 0 || player.technicalPartner) return false;
                player.technicalPartner = availableTechOffers[offerIndex];
                availableTechOffers = []; 
            } else return false;
            if (typeof saveGame === 'function') saveGame(true);
            alert(t('t-alert-contract'));
            showSponsorsScreen();
            return true;
        }

        function renderSponsorMonthlyTaxNote(contract) {
            if (typeof getCareerSponsorPayment !== 'function') return '';
            const payment = getCareerSponsorPayment(contract.monthlyValue);
            if (!payment.rate) return '';
            return `<p class="sponsor-goal-note">${escapeHtml(trCareerDifficulty('sponsorNet', {
                rate: payment.rate * 100, net: formatCareerSponsorMoney(payment.net), tax: formatCareerSponsorMoney(payment.tax)
            }))}</p>`;
        }
    
// --- SYSTEM SKLEPU I SPRZĘTU ---
        const shopDatabase = {
            board: [
                { id: 1, name: "ELITE Proscore FLX", stars: 1, price: 500, eff: 5 },
                { id: 2, name: "Pegasus Eclipse 2", stars: 2, price: 2500, eff: 10 },
                { id: 3, name: "ArrowsTech Fortis", stars: 3, price: 12000, eff: 15 },
                { id: 4, name: "AimX Core", stars: 4, price: 45000, eff: 20 },
                { id: 5, name: "BladeDart Master X", stars: 5, price: 150000, eff: 35 }
            ],
            surround: [
                { id: 1, name: "Składana opona", stars: 1, price: 200, eff: 2 },
                { id: 2, name: "Taurus EP Surround", stars: 2, price: 1200, eff: 5 },
                { id: 3, name: "ONE180 Plain Surround", stars: 3, price: 6000, eff: 10 },
                { id: 4, name: "BladeDart Guard 6", stars: 4, price: 25000, eff: 15 },
                { id: 5, name: "Pro League Surround", stars: 5, price: 80000, eff: 25 }
            ],
            light: [
                { id: 1, name: "Quest Torus 120", stars: 1, price: 350, eff: 3 },
                { id: 2, name: "BladeDart Polaris 120", stars: 2, price: 1800, eff: 7 },
                { id: 3, name: "Taurus Lumo 2", stars: 3, price: 8500, eff: 12 },
                { id: 4, name: "BladeDart Plasma", stars: 4, price: 35000, eff: 20 },
                { id: 5, name: "AimX Halo Vision", stars: 5, price: 120000, eff: 30 }
            ]
        };

        const sponsorTiers = {
            'AimX': 'S', 'Crimson Drake': 'S',
            'ArrowsTech': 'A', 'BladeDart': 'A',
            'Pegasus': 'B', 'Quest Darts': 'B', "Taurus": 'B', 'Galaxy Darts': 'B', 'Strike': 'B',
            'ELITE': 'C',
            'Locks': 'D', 'CueSpirit': 'D',
            ...MOD_PROTECTED_TECH_SPONSOR_TIERS
        };

        // Zbalansowane bonusy (OVR, Scoring, Doubles) w zależności od tieru
        const tierBonuses = {
            'S': { o: 3, s: 4, d: 3 },
            'A': { o: 2, s: 3, d: 2 },
            'B': { o: 2, s: 2, d: 1 },
            'C': { o: 1, s: 1, d: 1 },
            'D': { o: 1, s: 1, d: 0 },
            'NONE': { o: 0, s: 0, d: 0 }
        };

        // Zwraca aktywne bonusy gracza od lotek
        function getPlayerDartsBonus() {
            if (!player.technicalPartner) return tierBonuses['NONE'];
            let tier = getTechnicalSponsorTier(player.technicalPartner.name);
            return tierBonuses[tier];
        }

        // Zwraca pełne statystyki gracza uwzględniające bonus ze sprzętu i kary zmęczenia
function getBoostedPlayerStats() {
    let b = getPlayerDartsBonus();

    // --- SYSTEM ZMĘCZENIA ---
    let sPenalty = 0;
    const effectiveStamina = typeof getCareerEffectiveStamina === 'function'
        ? getCareerEffectiveStamina(player) : player.stamina;
    if (effectiveStamina < 20) sPenalty = -6;
    else if (effectiveStamina < 40) sPenalty = -3;
    else if (effectiveStamina < 70) sPenalty = -1;

    const minimum = typeof getPlayerRatingFloor === 'function' ? getPlayerRatingFloor(player) : 40;
    return {
        overall: Math.min(100, Math.max(minimum, Math.round(player.overall) + b.o + sPenalty)),
        scoring: Math.min(100, Math.max(minimum, Math.round(player.scoring) + b.s + sPenalty)),
        doubles: Math.min(100, Math.max(minimum, Math.round(player.doubles) + b.d + sPenalty)),
        favoriteDouble: player.favoriteDouble,
        favoriteDoubles: Array.isArray(player.favoriteDoubles) ? player.favoriteDoubles.slice(0, 3) : undefined,
        doubleTraining: player.doubleTraining && typeof player.doubleTraining === 'object' && !Array.isArray(player.doubleTraining)
            ? { ...player.doubleTraining } : undefined,
        bonusStr: b.o > 0 ? `(+${b.o} ${t('t-gear')})` : '',
        staminaPenalty: sPenalty
    };
}

        function getStarString(count) {
            let starsHTML = "";
            for (let i = 0; i < 5; i++) {
                if (i < count) starsHTML += "<span style='color: #f1c40f;'>★</span>";
                else starsHTML += "<span style='color: #34495e;'>★</span>";
            }
            return starsHTML;
        }

        function showShopScreen() {
            if (typeof initializePlayerEquipmentWear === 'function') initializePlayerEquipmentWear();
            else if (!player.equipment) player.equipment = { board: 0, surround: 0, light: 0 };
            
            document.getElementById('shop-budget').innerText = `£${player.budget.toLocaleString('en-GB')}`;
            
            // Renderowanie informacji o Lotkach
            let dartsInfo = document.getElementById('shop-darts-info');
            if (player.technicalPartner) {
                let pName = player.technicalPartner.name;
                let tier = getTechnicalSponsorTier(pName);
                let bonus = tierBonuses[tier];
                dartsInfo.innerHTML = `
                    <div style="display:flex; align-items:center; gap: 15px;">
                        <div style="font-size: 40px;">🎯</div>
                        <div>
                            <h4 style="margin: 0 0 5px 0; color: white;">${t('t-darts')}: ${pName} Signature Darts</h4>
                            <p style="margin: 0; font-size: 13px; color: #bdc3c7;">${t('t-quality')} <strong style="color:var(--accent-red)">Tier ${tier}</strong></p>
                            <p style="margin: 5px 0 0 0; font-size: 14px; color: var(--accent-green); font-weight: bold;">
                                +${bonus.o} OVR | +${bonus.s} ${t('t-score')} | +${bonus.d} ${t('t-doubles')}
                            </p>
                        </div>
                    </div>`;
            } else {
                dartsInfo.innerHTML = `
                    <div style="display:flex; align-items:center; gap: 15px;">
                        <div style="font-size: 40px; opacity: 0.5;">🎯</div>
                        <div>
                            <h4 style="margin: 0 0 5px 0; color: gray;">${t('t-no-darts')}</h4>
                            <p style="margin: 0; font-size: 13px; color: #bdc3c7;">${t('t-no-darts-desc')}</p>
                            <p style="margin: 5px 0 0 0; font-size: 12px; color: #f39c12;">${t('t-no-darts-hint')}</p>
                        </div>
                    </div>`;
            }
            if (typeof renderDartCustomizationShop === 'function') renderDartCustomizationShop(dartsInfo);

            // Renderowanie Wyposażenia Bazy
            const wearRule = document.getElementById('shop-wear-rule');
            if (wearRule && typeof trEquipmentWear === 'function') wearRule.textContent = trEquipmentWear('rule');
            let effTotal = 0;
            ['board', 'surround', 'light'].forEach(cat => {
                let box = document.getElementById(`shop-cat-${cat}s`);
                let catName = cat === 'board' ? t('t-board') : (cat === 'surround' ? t('t-surround') : t('t-light'));
                let currentLvl = player.equipment[cat];
                
                const nextWearOn = typeof getPlayerEquipmentNextWearOn === 'function'
                    ? getPlayerEquipmentNextWearOn(cat)
                    : '';
                const tierStatus = currentLvl > 0 && typeof trEquipmentWear === 'function'
                    ? trEquipmentWear('currentTier', { tier: currentLvl })
                    : (typeof trEquipmentWear === 'function' ? trEquipmentWear('noEquipment') : 'Tier 0');
                const wearStatus = currentLvl > 0 && nextWearOn && typeof trEquipmentWear === 'function'
                    ? trEquipmentWear(currentLvl > 1 ? 'nextWear' : 'wearsOut', {
                        tier: Math.max(0, currentLvl - 1),
                        date: typeof formatPlayerEquipmentWearDate === 'function'
                            ? formatPlayerEquipmentWearDate(nextWearOn)
                            : nextWearOn
                    })
                    : '';
                let html = `<h4 style="background:#1a1a2e; padding:8px; border-radius:5px; margin-top:0;">${catName}</h4>
                    <div class="equipment-category-summary"><strong>${tierStatus}</strong>${wearStatus ? `<span class="equipment-wear-date">${wearStatus}</span>` : ''}</div>`;
                
                shopDatabase[cat].forEach(item => {
                    const isCurrent = currentLvl === item.id;
                    const isReached = currentLvl > item.id;
                    const isNext = currentLvl + 1 === item.id;
                    let btnHTML;
                    if (isCurrent) {
                        btnHTML = `<button class="btn-sign" disabled style="background:gray;">${typeof trEquipmentWear === 'function' ? trEquipmentWear('inUse') : t('t-owned')}</button>`;
                    } else if (isReached) {
                        btnHTML = `<button class="btn-sign" disabled style="background:gray;">${typeof trEquipmentWear === 'function' ? trEquipmentWear('reached') : t('t-owned')}</button>`;
                    } else if (isNext) {
                        const priceText = `£${item.price.toLocaleString('en-GB')}`;
                        btnHTML = `<button class="btn-sign" onclick="buyEquipment('${cat}', ${item.id})">${typeof trEquipmentWear === 'function' ? trEquipmentWear('buy', { price: priceText }) : `${t('t-buy')} ${priceText}`}</button>`;
                    } else {
                        btnHTML = `<button class="btn-sign" disabled style="background:#34495e;">🔒 ${typeof trEquipmentWear === 'function' ? trEquipmentWear('locked', { tier: item.id - 1 }) : `Tier ${item.id - 1}`}</button>`;
                    }
                    
                    if (isCurrent) effTotal += item.eff;

                    html += `
                    <div class="equipment-item-card ${isCurrent ? 'current' : (isReached ? 'reached' : (!isNext ? 'locked' : 'available'))}">
                        <div style="font-size:11px; margin-bottom:3px;">${getStarString(item.stars)}</div>
                        <div style="font-weight:bold; font-size:14px; margin-bottom:5px;">${t(item.name)}</div>
                        <div style="font-size:12px; color:#bdc3c7; margin-bottom:8px;">${t('t-train')} +${item.eff}%</div>
                        ${btnHTML}
                    </div>`;
                });
                box.innerHTML = html;
            });

            const effectiveTrainingBonus = Math.min(effTotal, TRAINING_CONFIG.equipmentBonusCap);
            document.getElementById('shop-training-eff').innerText = `${effectiveTrainingBonus}% / ${TRAINING_CONFIG.equipmentBonusCap}%`;
            showScreen('screen-shop');
        }

        function buyEquipment(category, itemId) {
            const item = shopDatabase[category]?.find(candidate => candidate.id === itemId);
            if (!item) return false;
            if (typeof initializePlayerEquipmentWear === 'function') initializePlayerEquipmentWear();
            const canPurchase = typeof canPurchasePlayerEquipmentTier === 'function'
                ? canPurchasePlayerEquipmentTier(category, itemId)
                : itemId === (player.equipment?.[category] || 0) + 1;
            if (!canPurchase) {
                if (typeof trEquipmentWear === 'function') {
                    alert(trEquipmentWear('sequenceAlert', { tier: Math.max(1, itemId - 1) }));
                }
                return false;
            }
            if (player.budget < item.price) {
                alert(t('t-alert-no-funds'));
                return false;
            }
            if (!confirm(t('t-confirm-buy').replace('{price}', item.price.toLocaleString('en-GB')))) return false;

            player.budget -= item.price;
            if (typeof recordPlayerEquipmentPurchase === 'function') recordPlayerEquipmentPurchase(category, itemId);
            else player.equipment[category] = itemId;
            updateHub();
            showShopScreen();
            if (typeof saveGame === 'function') saveGame(true);
            return true;
        }

        function convertFileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}

async function updateProfilePhoto(event) {
            const file = event.target.files[0];
            if (file) {
                player.photo = typeof setPlayerProfileMediaFromFile === 'function'
                    ? setPlayerProfileMediaFromFile('photo', file)
                    : await convertFileToBase64(file);
                document.getElementById('hub-photo').src = player.photo;
                alert(t('t-alert-photo'));
            }
        }

async function updateProfileWalkon(event) {
            const file = event.target.files[0];
            if (file) {
                player.walkon = typeof setPlayerProfileMediaFromFile === 'function'
                    ? setPlayerProfileMediaFromFile('walkon', file)
                    : await convertFileToBase64(file);
                alert(t('t-alert-walkon'));
            }
        }

// --- 7. MODUŁ TRENINGU ---

        const TRAINING_CONFIG = Object.freeze({
            weeklyLimit: 2,
            staminaCost: STAMINA_CONFIG.trainingCost,
            equipmentBonusCap: 50
        });

        function getTrainingEnergyMultiplier(candidate = player) {
            const stamina = Number(typeof getCareerEffectiveStamina === 'function'
                ? getCareerEffectiveStamina(candidate) : candidate?.stamina);
            return Number.isFinite(stamina) ? Math.max(0, Math.min(100, stamina)) / 100 : 1;
        }

        function getTrainingWeekKey(date = currentDate) {
            const calendarDate = date instanceof Date && !Number.isNaN(date.getTime())
                ? new Date(date.getFullYear(), date.getMonth(), date.getDate())
                : new Date();
            const daysSinceMonday = (calendarDate.getDay() + 6) % 7;
            calendarDate.setDate(calendarDate.getDate() - daysSinceMonday);

            return `${calendarDate.getFullYear()}-${String(calendarDate.getMonth() + 1).padStart(2, '0')}-${String(calendarDate.getDate()).padStart(2, '0')}`;
        }

        function initTrainingLimit() {
            if (!player) return;

            const currentWeekKey = getTrainingWeekKey();
            if (player.trainingWeekKey !== currentWeekKey) {
                player.trainingWeekKey = currentWeekKey;
                player.trainingSessionsThisWeek = 0;
            } else {
                const savedSessions = Number(player.trainingSessionsThisWeek);
                player.trainingSessionsThisWeek = Number.isFinite(savedSessions)
                    ? Math.max(0, Math.min(TRAINING_CONFIG.weeklyLimit, Math.floor(savedSessions)))
                    : 0;
            }
        }

        function getTrainingEquipmentBonus() {
            let totalBonus = 0;
            ['board', 'surround', 'light'].forEach(category => {
                if (!player.equipment || !player.equipment[category]) return;
                const item = shopDatabase[category].find(candidate => candidate.id === player.equipment[category]);
                if (item) totalBonus += item.eff;
            });

            return Math.min(totalBonus, TRAINING_CONFIG.equipmentBonusCap);
        }

        // Inicjalizacja pasków XP przy nowej grze/wczytaniu
        function initPlayerXP() {
            if (typeof player.scoringXP === 'undefined') player.scoringXP = 0;
            if (typeof player.doublesXP === 'undefined') player.doublesXP = 0;
            if (typeof initializeDoubleTraining === 'function') initializeDoubleTraining(player);
        }

        function awardPlayerStatXP(type, amount) {
            initPlayerXP();

            const isScoring = type === 'scoring';
            const xpKey = isScoring ? 'scoringXP' : 'doublesXP';
            const statKey = isScoring ? 'scoring' : 'doubles';
            const normalizedAmount = Number(amount) || 0;
            const startingXP = Number(player[xpKey]) || 0;
            let nextXP = Math.max(0, startingXP + normalizedAmount);
            let levelsGained = 0;

            while (nextXP >= 100 && player[statKey] < 100) {
                nextXP -= 100;
                player[statKey] += 1;
                levelsGained++;
            }

            player[xpKey] = player[statKey] >= 100 ? 0 : nextXP;
            player.overall = Math.round((player.scoring * 0.6) + (player.doubles * 0.4));
            player.ovr = player.overall;

            return levelsGained;
        }

        function showTrainingScreen() {
            initPlayerXP();
            initTrainingLimit();
            if (typeof refreshPlayerEventsViews === 'function') refreshPlayerEventsViews();
            if (typeof renderPlayerStaffContextNotes === 'function') renderPlayerStaffContextNotes();
            const sessionsThisWeek = player.trainingSessionsThisWeek;
            const sessionsRemaining = TRAINING_CONFIG.weeklyLimit - sessionsThisWeek;
            
            document.getElementById('train-scoring-val').innerText = Math.round(player.scoring);
            document.getElementById('train-scoring-bar').style.width = `${player.scoringXP}%`;
            document.getElementById('train-scoring-xp').innerText = `${t('t-progress')} ${Math.floor(player.scoringXP)}/100 XP`;
            
            document.getElementById('train-doubles-val').innerText = Math.round(player.doubles);
            document.getElementById('train-doubles-bar').style.width = `${player.doublesXP}%`;
            document.getElementById('train-doubles-xp').innerText = `${t('t-progress')} ${Math.floor(player.doublesXP)}/100 XP`;

            const weeklyLimit = document.getElementById('train-weekly-limit');
            if (weeklyLimit) {
                weeklyLimit.innerText = t('t-train-weekly-limit')
                    .replace('{used}', sessionsThisWeek)
                    .replace('{limit}', TRAINING_CONFIG.weeklyLimit)
                    .replace('{remaining}', sessionsRemaining);
            }

            const energyEfficiency = document.getElementById('train-energy-efficiency');
            if (energyEfficiency) {
                const energyPercent = Math.round(getTrainingEnergyMultiplier() * 100);
                energyEfficiency.innerText = t('t-train-energy-efficiency')
                    .replace('{energy}', energyPercent)
                    .replace('{efficiency}', energyPercent);
            }

            ['t-train-sc-btn', 't-train-db-btn'].forEach(buttonId => {
                const button = document.getElementById(buttonId);
                if (button) button.disabled = sessionsRemaining <= 0 || (typeof getCareerEffectiveStamina === 'function'
                    ? getCareerEffectiveStamina(player) : player.stamina) < TRAINING_CONFIG.staminaCost
                    || (typeof isPlayerInjured === 'function' && isPlayerInjured(player));
            });

            if (typeof renderPlayerTraitTraining === 'function') renderPlayerTraitTraining(sessionsRemaining);
            if (typeof renderDoubleTraining === 'function') renderDoubleTraining(sessionsRemaining);

            showScreen('screen-training');
        }

        function performTraining(type, sector = null) {
            if (typeof isTournamentSimulationBusy === 'function' && isTournamentSimulationBusy()) return false;
            if (typeof isPlayerInjured === 'function' && isPlayerInjured(player)) {
                return typeof showPlayerInjuryBlocked === 'function' ? showPlayerInjuryBlocked() : false;
            }
            const isTrait = type === 'endurance' || type === 'consistency' || type === 'mental';
            const isDoubleSector = type === 'double-sector';
            if (!['scoring', 'doubles', 'endurance', 'consistency', 'mental', 'double-sector'].includes(type)
                || (isTrait && typeof awardPlayerTraitXP !== 'function')) return false;
            if (isDoubleSector && (typeof awardDoubleTraining !== 'function'
                || !isDoubleTrainingSector(sector) || getDoubleTrainingValue(player, sector) >= 100)) return false;
            // Check calendar restrictions before spending energy, XP or a weekly session.
            const pending = typeof getPendingTournamentForCareerDate === 'function'
                ? getPendingTournamentForCareerDate(currentDate, true) : null;
            const currentTournament = (typeof activeTournament !== 'undefined' && activeTournament && !activeTournament.completed)
                ? activeTournament : pending;
            const playerParticipates = !currentTournament || typeof isCareerPlayerParticipatingInTournament !== 'function'
                || isCareerPlayerParticipatingInTournament(currentTournament);
            if (currentTournament && (playerParticipates
                || (typeof isTournamentSelectedForWatching === 'function' && isTournamentSelectedForWatching(currentTournament)))) {
                if (typeof trPlayerTraits === 'function') alert(trPlayerTraits('tournamentBlocked'));
                return false;
            }
            if (currentTournament) {
                // Zawodnik nie jest w obsadzie, ale wydarzenie nadal musi zostać
                // rozstrzygnięte przed zmianą dnia. Symulujemy je w tle, a sam
                // trening wykonujemy dopiero po jego bezpiecznym zakończeniu.
                if (typeof activateTournamentFromCalendar !== 'function'
                    || typeof startTournament !== 'function'
                    || typeof isSkippingTournament === 'undefined') return false;
                activateTournamentFromCalendar(currentTournament);
                if (typeof shouldAutoSimulateUnwatchedTournament !== 'function') isSkippingTournament = true;
                const simulation = startTournament();
                const resumeTraining = () => {
                    const unfinishedTournament = (typeof activeTournament !== 'undefined' && activeTournament && !activeTournament.completed)
                        || (typeof getPendingTournamentForCareerDate === 'function'
                            && getPendingTournamentForCareerDate(currentDate, true));
                    return unfinishedTournament ? false : performTraining(type, sector);
                };
                if (simulation && typeof simulation.then === 'function') {
                    return simulation.then(completed => completed ? resumeTraining() : false);
                }
                if (!activeTournament || activeTournament.completed) return resumeTraining();
                isSkippingTournament = false;
                return false;
            }
            if (isTrait && getPlayerTrait(player, type) >= 100) return false;
            initPlayerXP();
            initTrainingLimit();
            if (player.trainingSessionsThisWeek >= TRAINING_CONFIG.weeklyLimit) {
                alert(t('t-alert-training-limit'));
                return;
            }
            if ((typeof getCareerEffectiveStamina === 'function'
                ? getCareerEffectiveStamina(player) : player.stamina) < TRAINING_CONFIG.staminaCost) {
                alert(t('t-alert-exhausted'));
                return;
            }

            // Efektywność zależy od energii przed sesją, a nie po odjęciu jej kosztu.
            const energyMultiplier = getTrainingEnergyMultiplier();
            changePlayerStamina(player, -TRAINING_CONFIG.staminaCost);
            if (isDoubleSector) {
                const gain = awardDoubleTraining(player, sector, getDoubleTrainingGain(sector) * energyMultiplier);
                alert(trDoubleTraining('summary', {
                    double: `D${sector}`, gain: formatDoubleTrainingNumber(gain),
                    value: formatDoubleTrainingNumber(getDoubleTrainingValue(player, sector)),
                    bonus: formatDoubleTrainingNumber(getDoubleTrainingHitBonus(sector, 2, player))
                }));
            } else if (isTrait) {
                const gained = awardPlayerTraitXP(player, type, getPlayerTraitTrainingXP(type) * energyMultiplier);
                if (gained && typeof trPlayerTraits === 'function') alert(trPlayerTraits('levelUp', { trait: trPlayerTraits(type) }));
            } else {
                let currentStat = type === 'scoring' ? player.scoring : player.doubles;
                let baseXP = 20;
            
                if (currentStat >= 90) baseXP = 1;
                else if (currentStat >= 85) baseXP = 3;
                else if (currentStat >= 75) baseXP = 6;
                else if (currentStat >= 65) baseXP = 12;

                const equipmentBonus = getTrainingEquipmentBonus();
                const staffBonus = typeof getPlayerStaffTrainingBonus === 'function' ? getPlayerStaffTrainingBonus(type) : 0;
                const analysisBonus = typeof getCareerAnalysisTrainingBonus === 'function' ? getCareerAnalysisTrainingBonus(player) : 0;
                const professionalism = typeof getPlayerProfessionalism === 'function' ? getPlayerProfessionalism() : player.prof;
                const profMultiplier = 0.8 + (professionalism / 100) * 0.4; // 100 Profesjonalizmu daje 20% więcej XP za trening
                const rawGainedXP = Math.max(1, baseXP + (Math.random() * 4 - 2)) * (1 + (equipmentBonus / 100))
                    * profMultiplier * (1 + staffBonus / 100) * (1 + analysisBonus / 100);
                const gainedXP = typeof scalePlayerDevelopmentChange === 'function'
                    ? scalePlayerDevelopmentChange(player, rawGainedXP)
                    : rawGainedXP;
                const levelsGained = awardPlayerStatXP(type, gainedXP * energyMultiplier);
                if (levelsGained > 0) alert(type === 'scoring' ? t('t-alert-lvl-sc') : t('t-alert-lvl-db'));
            }

            player.trainingSessionsThisWeek += 1;
            if (typeof recordCareerTrainingPreparation === 'function') recordCareerTrainingPreparation(player);
            // Trening zajmuje cały dzień, więc nie jest jednocześnie dniem odpoczynku.
            advanceDay({ recoverStamina: false }); updateHub();
            if (typeof saveGame === 'function') saveGame(true);
            if (document.getElementById('screen-training').classList.contains('active')) showTrainingScreen();
        }

    // --- 8. SILNIK BŁYSKAWICZNEJ SYMULACJI (FAST-FORWARD) ---

        function simulateTurnFast(isP1) {
            if (typeof ensureMatchSetAverage === 'function') ensureMatchSetAverage(currentMatch);
            const isDoublesMatch = Boolean(currentMatch.isDoubles && typeof getDoublesCurrentThrower === 'function');
            const pObj = isDoublesMatch
                ? getDoublesCurrentThrower(isP1)
                : (currentMatch.isSpectator && isP1 ? currentMatch.spectatorP1 : (isP1 ? player : currentMatch.opponent));
            const isCareerThrower = !currentMatch.isSpectator && isP1 && (!isDoublesMatch || (typeof isCurrentPlayer === 'function' && isCurrentPlayer(pObj)));
            let statsObj = isCareerThrower && typeof getBoostedPlayerStats === 'function' ? getBoostedPlayerStats() : pObj;
            if (currentMatch.isTournament && !currentMatch.isDoubles && typeof getWorldMastersMatchRatings === 'function') {
                statsObj = getWorldMastersMatchRatings(pObj, statsObj);
            }
            statsObj = applyRivalryMatchModifier(statsObj, isCareerThrower);
            if (!isCareerThrower) statsObj = applyAiPeakMatchThrowStats(statsObj, isP1);
            if (typeof applyPlayerTraitsToMatchStats === 'function') statsObj = applyPlayerTraitsToMatchStats(pObj, statsObj, isP1);
            let startScore = isP1 ? currentMatch.p1Score : currentMatch.p2Score;
            let currentScore = startScore;
            let st = currentMatch.stats;
            let turnScore = 0;
            let dartsThrown = 0;
            let bust = false;
            let isDIDO = activeTournament && activeTournament.format === 'DIDO';
            const masterOut = activeTournament?.format === 'masterOut';
            const opponentScore = isP1 ? currentMatch.p2Score : currentMatch.p1Score;
            const scoringVisit = !isCareerThrower && typeof createAiScoringVisit === 'function'
                ? createAiScoringVisit() : null;
            resetMatchThrowGrouping(currentMatch);
            const groupingVisit = createThrowGroupingVisit();
            const side = isP1 ? 'p1' : 'p2';
            groupingVisit.side = side;
            const scoringDarts = { startScore, darts: [] };

            for (let i = 0; i < 3; i++) {
                let aim = scoringVisit ? getAiScoringAim(currentScore, isDIDO, 3 - i, scoringVisit, opponentScore, pObj)
                    : getOptimalAim(currentScore, isDIDO, 3 - i, opponentScore, pObj);
                const throwStats = typeof applyMentalPressureToStats === 'function'
                    ? applyMentalPressureToStats(pObj, statsObj, isP1, aim, currentScore) : statsObj;
                let result = calculateVisitThrow(aim.sector, aim.mult, throwStats, groupingVisit, currentScore);
                const scoreBeforeThrow = currentScore;
                const pointsRemoved = typeof removeKnockedOutVisitPoints === 'function'
                    ? removeKnockedOutVisitPoints(currentMatch, isP1, scoringDarts, result, isDIDO) : 0;
                currentScore += pointsRemoved;
                const checkoutScore = masterOut ? currentScore : scoreBeforeThrow;
                turnScore -= pointsRemoved;
                if (result.robinHood && typeof logThrow === 'function')
                    logThrow(`${pObj.name}: ${getRobinHoodText()}`, isP1 ? 'hit' : 'ai');
                if (typeof recordMatchBounceOut === 'function' && recordMatchBounceOut(isP1, result)) {
                    if (typeof logThrow === 'function') logThrow(`${pObj.name}: ${typeof getBounceOutLog === 'function' ? getBounceOutLog(result) : getBounceOutText().log}`, isP1 ? 'hit' : 'ai');
                }
                if (scoringVisit) recordAiScoringObstruction(scoringVisit, aim, result, 3 - i);
                if (typeof recordMatchReportDart === 'function') recordMatchReportDart(currentMatch, isP1, checkoutScore, aim, result);
                if (typeof recordMentalThrowOutcome === 'function') recordMentalThrowOutcome(isP1, checkoutScore, aim, result);
                let hitSec = result.sector;
                let hitMult = result.mult;
                let points = hitSec * hitMult;
                if (typeof recordMatchDoubleInDart === 'function') recordMatchDoubleInDart(currentMatch,
                    isP1, currentScore, result, scoringDarts);

                if (isDIDO && currentScore === 501 && hitMult !== 2) points = 0;

                let newScore = currentScore - points;
                const finishingHit = hitMult === 2 || (masterOut && hitMult === 3 && hitSec >= 1 && hitSec <= 20);
                const finishingAttempt = (aim.mult === 2 && (checkoutScore <= 40 || (checkoutScore === 50 && aim.sector === 25)))
                    || (masterOut && aim.mult === 3 && checkoutScore <= 60 && checkoutScore % 3 === 0);
                turnScore += points;
                dartsThrown++;

                // Zapis statystyk (idealnie odwzorowane z normalnej gry)
                if (isP1) {
                    st.p1TotalDarts++; st.p1LegDarts++;
                    if (st.p1LegDarts <= 9 && newScore >= 0) { st.p1First9Score += points; st.p1First9Darts++; }
                    if (finishingAttempt) {
                        st.p1DoubleAttempts++;
                        if (newScore === 0 && finishingHit) st.p1DoubleHits++;
                    }
                } else {
                    st.p2TotalDarts++; st.p2LegDarts++;
                    if (st.p2LegDarts <= 9 && newScore >= 0) { st.p2First9Score += points; st.p2First9Darts++; }
                    if (finishingAttempt) {
                        st.p2DoubleAttempts++;
                        if (newScore === 0 && finishingHit) st.p2DoubleHits++;
                    }
                }

                scoringDarts.darts.push({ sector: hitSec, mult: hitMult, targetSector: aim.sector, targetMult: aim.mult,
                    points, first9: st[`${isP1 ? 'p1' : 'p2'}LegDarts`] <= 9 && newScore >= 0 });
                // Fura (Bust)
                if (newScore < 0 || newScore === 1 || (newScore === 0 && !finishingHit)) {
                    bust = true;
                    // NOWOŚĆ: Doliczanie brakujących lotek do statystyk w symulacji
                    let missingDarts = 2 - i; // "i" to indeks obecnej lotki (0, 1 lub 2)
                    if (isP1) {
                        st.p1TotalDarts += missingDarts;
                        st.p1LegDarts += missingDarts;
                    } else {
                        st.p2TotalDarts += missingDarts;
                        st.p2LegDarts += missingDarts;
                    }

                    newScore = startScore;
                    if (isP1) currentMatch.p1Score = newScore; else currentMatch.p2Score = newScore;
                    break;
                }

                currentScore = newScore;
                if (isP1) currentMatch.p1Score = currentScore; else currentMatch.p2Score = currentScore;

                // Koniec lega
                if (currentScore === 0 && finishingHit) {
                    if (masterOut && dartsThrown === 3 && turnScore === 180) {
                        st[`${isP1 ? 'p1' : 'p2'}OneEighties`]++;
                        if (isCareerThrower) { initCareerStats(); player.careerStats.total180s++; }
                    }
                    if (typeof recordMatchVisitStats === 'function') recordMatchVisitStats(currentMatch, side, {
                        startScore, endScore: 0, scored: turnScore, darts: scoringDarts.darts, finished: true, masterOut
                    });
                    if (isP1) {
                        st.p1HighCheckout = Math.max(st.p1HighCheckout || 0, turnScore);
                        if (isCareerThrower) {
                            initCareerStats();
                            if (turnScore > (player.careerStats.highestCheckout || 0)) {
                                player.careerStats.highestCheckout = turnScore;
                                addCareerChronicleEvent('checkout', { value: turnScore });
                            }
                            if (turnScore >= 100) player.careerStats.tonPlusCheckouts = (player.careerStats.tonPlusCheckouts || 0) + 1;
                        }
                    } else {
                        st.p2HighCheckout = Math.max(st.p2HighCheckout || 0, turnScore);
                    }
                    return 'won';
                }
            }

            if (typeof recordMatchVisitStats === 'function') recordMatchVisitStats(currentMatch, side, {
                startScore, endScore: bust ? startScore : currentScore, scored: turnScore, darts: scoringDarts.darts, bust, masterOut
            });
            // Sprawdzanie 180
            if (dartsThrown === 3 && turnScore === 180) {
                if (isP1) {
                    st.p1OneEighties++;
                    if (isCareerThrower) {
                        initCareerStats();
                        player.careerStats.total180s++;
                    }
                } else {
                    st.p2OneEighties++;
                }
            }
            return 'continue';
        }

        function handleFastLegWin(isP1) {
            resetMatchThrowGrouping(currentMatch);
            if (typeof ensureMatchSetAverage === 'function') ensureMatchSetAverage(currentMatch);
            const st = currentMatch.stats;
            const isSetMatch = currentMatch.matchFormat && currentMatch.matchFormat.type === 'sets';
            const wasSuddenDeath = Boolean(currentMatch.suddenDeath);
            let setWasWon = false;

            // Szybka symulacja musi zapisać idealny leg tak samo jak zwykłe rzucanie.
            if (isP1 && !currentMatch.isDoubles && st.p1LegDarts === 9) {
                if (!currentMatch.interviewFacts) currentMatch.interviewFacts = {};
                currentMatch.interviewFacts.nineDarter = true;
                triggerNineDarterAlert();
                checkAchievements('9darter');
            }
            
            const legStarter = getMatchLegStarter(currentMatch);
            currentMatch.completedLegStarter = legStarter;
            if (legStarter) {
                const winnerSide = isP1 ? 'p1' : 'p2';
                if (winnerSide !== legStarter) {
                    if (!currentMatch.breaksOfThrow) currentMatch.breaksOfThrow = { p1: 0, p2: 0 };
                    currentMatch.breaksOfThrow[winnerSide] = (Number(currentMatch.breaksOfThrow[winnerSide]) || 0) + 1;
                }
            }
            currentMatch.totalLegsPlayed++;
            if (isP1) currentMatch.p1Legs++; else currentMatch.p2Legs++;
            if (!Array.isArray(currentMatch.interviewLegScores)) currentMatch.interviewLegScores = [];
            currentMatch.interviewLegScores.push({
                p1: currentMatch.p1Legs,
                p2: currentMatch.p2Legs,
                p1Sets: currentMatch.p1Sets,
                p2Sets: currentMatch.p2Sets
            });

            const winnerName = currentMatch.isDoubles
                ? getDoublesTeamName(isP1)
                : (typeof getCurrentSinglesMatchPlayerName === 'function'
                    ? getCurrentSinglesMatchPlayerName(isP1)
                    : (isP1 ? player.name : currentMatch.opponent.name));
            logThrow(`⏩ ${winnerName} ${t('t-log-wins-leg')}`, 'system');

            const format = currentMatch.matchFormat || {};
            const isDecidingSet = isSetMatch && format.decidingSetWinByTwo
                && currentMatch.p1Sets === format.setsToWin - 1
                && currentMatch.p2Sets === format.setsToWin - 1;
            const legDifference = Math.abs(currentMatch.p1Legs - currentMatch.p2Legs);
            const setHasLegWinner = currentMatch.p1Legs >= format.legsPerSet || currentMatch.p2Legs >= format.legsPerSet;
            const setWonByRequiredMargin = !isDecidingSet || legDifference >= 2 || wasSuddenDeath;

            if (isSetMatch && setHasLegWinner && setWonByRequiredMargin) {
                setWasWon = true;
                if (isP1) currentMatch.p1Sets++; else currentMatch.p2Sets++;
                logThrow(`🏆 ${winnerName} ${t('t-log-wins-set')}`, 'system');
            }

            if (wasSuddenDeath) {
                logThrow(`⚡ ${winnerName} ${t('t-log-sd-win')}`, 'system');
                currentMatch.suddenDeath = null;
                currentMatch.suddenDeathDecidesSet = false;
                if (isP1 && !currentMatch.isSpectator) checkAchievements('sudden_death');
            }

            const decidingSetReachedSuddenDeath = isDecidingSet && format.decidingSetSuddenDeathAt
                && currentMatch.p1Legs === format.decidingSetSuddenDeathAt
                && currentMatch.p2Legs === format.decidingSetSuddenDeathAt;
            const legMatchReachedSuddenDeath = format.suddenDeathAt
                && currentMatch.p1Legs === format.suddenDeathAt
                && currentMatch.p2Legs === format.suddenDeathAt;
            if (decidingSetReachedSuddenDeath || legMatchReachedSuddenDeath) {
                currentMatch.suddenDeathDecidesSet = decidingSetReachedSuddenDeath;
                startSuddenDeath(isP1);
                return;
            }

            if (isMatchFinished()) return;

            st.p1AccumulatedScore += (501 - currentMatch.p1Score);
            st.p2AccumulatedScore += (501 - currentMatch.p2Score);

            currentMatch.p1Score = 501; currentMatch.p2Score = 501;
            currentMatch.p1TurnStartScore = 501; currentMatch.p2TurnStartScore = 501;
            st.p1LegDarts = 0; st.p2LegDarts = 0;

            if (setWasWon) {
                currentMatch.p1Legs = 0; currentMatch.p2Legs = 0;
                if (typeof beginMatchSetAverage === 'function') beginMatchSetAverage(currentMatch);
            }

            if (currentMatch.isDoubles) {
                const winningSide = isP1 ? 'p1' : 'p2';
                currentMatch.doublesThrower[winningSide] = currentMatch.doublesThrower[winningSide] === 0 ? 1 : 0;
            }
            delete currentMatch.completedLegStarter;
            currentMatch.turn = getMatchLegStarter(currentMatch);
            currentMatch.dartsThrown = 0; currentMatch.isTurnLocked = false; currentTurnScore = 0; drawnDarts = [];
        }

        function processFastLeg() {
            resetMatchThrowGrouping(currentMatch);
            let safetyCounter = 0; let legWon = false;
            while (!legWon && safetyCounter < 500) {
                safetyCounter++;
                let res = simulateTurnFast(currentMatch.turn === 'p1');
                if (res === 'won') {
                    legWon = true;
                    handleFastLegWin(currentMatch.turn === 'p1');
                    break;
                }
                if (currentMatch.isDoubles) {
                    const currentSide = currentMatch.turn;
                    currentMatch.doublesThrower[currentSide] = currentMatch.doublesThrower[currentSide] === 0 ? 1 : 0;
                }
                currentMatch.turn = currentMatch.turn === 'p1' ? 'p2' : 'p1';
                if (currentMatch.turn === 'p1') currentMatch.p1TurnStartScore = currentMatch.p1Score;
                else currentMatch.p2TurnStartScore = currentMatch.p2Score;
            }
            return safetyCounter;
        }

        function simulateOneLegFast() {
            if (!canSimulateCurrentMatch()) return false;
            if (isMatchFinished()) return finishMatch();
            if (currentMatch.introInProgress) skipWalkon();
            clearTimeout(window.aiTimeout); // ZABEZPIECZENIE: Przerywa zaplanowane ruchy AI
            const simulatedVisits = processFastLeg();
            
            updateScores(); updateMatchStatsUI(); drawnDarts = [];
            drawDartboard(); updateDartDots();
            window.matchTVDirector?.onSimulatedLeg?.(simulatedVisits);
            
            if (isMatchFinished()) return finishMatch();
            if (typeof skipMatchIncidentForSimulatedLeg === 'function') skipMatchIncidentForSimulatedLeg(currentMatch);
            setTurnUI();
        }

        function canSimulateCurrentMatch() {
            if (!currentMatch || currentMatch.isFinishing || currentMatch.isSpectator || currentMatch.careerAutoplay
                || (typeof isMatchBullOffPending === 'function' && isMatchBullOffPending(currentMatch))
                || currentMatch.matchIncidents?.pending
                || (typeof isTournamentSimulationBusy === 'function' && isTournamentSimulationBusy())) return false;
            // Ręczny checkout ma jeszcze zaplanowane naliczenie lega / zmianę
            // seta. Nie anulujemy tego timera ani nie symulujemy od wyniku zero.
            return isMatchFinished() || (currentMatch.p1Score > 0 && currentMatch.p2Score > 0);
        }

        function simulateMatchFast() {
            if (!canSimulateCurrentMatch()) return false;
            if (!confirm(t('t-confirm-sim-match'))) return;
            if (isMatchFinished()) return finishMatch();
            if (currentMatch.introInProgress) skipWalkon();
            clearTimeout(window.aiTimeout);
            let safety = 0;
            while (!isMatchFinished() && safety < 100) {
                processFastLeg(); safety++;
            }
            if (isMatchFinished()) {
                updateScores(); updateMatchStatsUI(); return finishMatch();
            }
        }

    // --- 9. SYSTEM MOMENTUM (PRESJI) ---
        function updateMomentumUI() {
            if (!currentMatch || currentMatch.p1Momentum === undefined) return;
            const getMomText = (m) => {
                if (m >= 4) return `<span style="color: #e74c3c;">🔥 ${t('t-on-fire')} (+${m})</span>`;
                if (m >= 2) return `<span style="color: #f39c12;">⚡ ${t('t-on-run')} (+${m})</span>`;
                if (m <= -4) return `<span style="color: #3498db;">🧊 ${t('t-under-pressure')} (${m})</span>`;
                if (m <= -2) return `<span style="color: #95a5a6;">${t('t-discouraged')} (${m})</span>`;
                return `<span style="color: #7f8c8d;">➖ ${t('t-neutral')}</span>`;
            };
            let m1 = document.getElementById('momentum-p1'); if(m1) m1.innerHTML = getMomText(currentMatch.p1Momentum);
            let m2 = document.getElementById('momentum-p2'); if(m2) m2.innerHTML = getMomText(currentMatch.p2Momentum);
        }

        function adjustMomentum(isP1, amount) {
            if (!currentMatch || currentMatch.p1Momentum === undefined) return;
            if (isP1) currentMatch.p1Momentum = Math.max(-5, Math.min(5, currentMatch.p1Momentum + amount));
            else currentMatch.p2Momentum = Math.max(-5, Math.min(5, currentMatch.p2Momentum + amount));
            updateMomentumUI();
        }

    // --- 11. KRONIKA KARIERY, SALA TROFEÓW I REKORDY ---

        
