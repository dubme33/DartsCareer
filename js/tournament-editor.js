const TOURNAMENT_EDITOR_PRIZE_ROUNDS = ['winner', '2', '4', '8', '16', '32', '64', '128', '256'];
const TOURNAMENT_EDITOR_PRIZE_RANKINGS = ['oom', 'protour', 'pc', 'europeanTour', 'challengeTour', 'developmentTour', 'womensSeries'];
const TOURNAMENT_EDITOR_RANKING_COPY = {
    pl: ['Zaliczaj nagrody do', 'Rankingi wynikające z zasad turnieju', 'Wybrane rankingi', 'Wybierz co najmniej jeden ranking.', 'Niedostępny ranking'],
    en: ['Count prize money towards', 'Rankings set by tournament rules', 'Selected rankings', 'Select at least one ranking.', 'Unavailable ranking'],
    de: ['Preisgeld anrechnen für', 'Ranglisten gemäß Turnierregeln', 'Ausgewählte Ranglisten', 'Wähle mindestens eine Rangliste aus.', 'Nicht verfügbare Rangliste'],
    nl: ['Prijzengeld telt mee voor', 'Ranglijsten volgens toernooiregels', 'Geselecteerde ranglijsten', 'Selecteer minstens één ranglijst.', 'Niet-beschikbare ranglijst']
};
const TOURNAMENT_EDITOR_CYCLES = ['auto', 'major', 'proTour', 'playersChampionship', 'europeanTour',
    'challengeTour', 'developmentTour', 'womensSeries', 'worldSeries', 'premierLeague', 'worldCup', 'qualifier', 'custom', 'other'];
const TOURNAMENT_EDITOR_TEXT = {
    pl: {
        switch: '🏆 Edytor turniejów', eyebrow: 'KALENDARZ KARIERY', title: '🏆 Edytor turniejów',
        intro: 'Dodawaj, zmieniaj i usuwaj turnieje w bieżącej karierze. Zmiany zapisują się wraz z grą.',
        back: 'Wróć do edytora zawodników', list: 'Turnieje', add: '＋ Dodaj turniej', searchLabel: 'Szukaj turnieju',
        search: 'Nazwa, miasto lub kraj…', count: '{shown} z {total} turniejów', choose: 'Wybierz turniej', new: 'Nowy turniej',
        base: 'Turniej gry', mod: 'Turniej moda', own: 'Turniej własny', name: 'Nazwa turnieju', start: 'Początek', end: 'Koniec',
        city: 'Miasto', country: 'Kraj', minOvr: 'Minimalny overall', fieldSize: 'Liczba uczestników',
        gameFormat: 'Zasady lega', masterOut: 'Master Out (double lub treble)', standard: 'Zwykła (double-out)', dido: 'Double-in / double-out',
        matchMode: 'Format meczu', auto: 'Według zasad turnieju', legs: 'Stała liczba legów', sets: 'Stała liczba setów',
        legsToWin: 'Legi do wygrania', setsToWin: 'Sety do wygrania', legsPerSet: 'Legi w secie',
        ranking: 'Turniej rankingowy — nagrody zaliczają się do odpowiednich rankingów', prizes: 'Nagrody za wynik (£)',
        prizesHint: 'Kwoty brutto wypłacane zawodnikowi. Puste rundy ustaw na 0.',
        winner: 'Zwycięzca', runnerUp: 'Finalista', semi: 'Półfinalista', quarter: 'Ćwierćfinalista',
        last16: '1/8 finału', last32: '1/16 finału', last64: 'Ostatnia 64', last128: 'Ostatnia 128', last256: 'Ostatnia 256',
        specialHint: 'Ten turniej korzysta z wbudowanych zasad kwalifikacji i drabinki. Aby zmienić dobór i liczbę uczestników, wybierz własne zasady kwalifikacji poniżej.',
        ownHint: 'Turniej własny korzysta z wybranej liczby uczestników i podanych nagród. Przeprowadzany jest co sezon.',
        save: 'Zapisz zmiany', create: 'Dodaj turniej', delete: 'Usuń turniej', saved: 'Zapisano turniej {name}.',
        created: 'Dodano turniej {name}.', deleted: 'Usunięto turniej {name}.',
        duplicate: 'Turniej o tej nazwie już istnieje.', invalidDate: 'Wybierz poprawne daty w jednym roku; koniec nie może być przed początkiem.',
        invalidNumbers: 'Sprawdź overall, format meczów, liczbę uczestników i wszystkie nagrody.',
        inUse: 'Nie można zmienić ani usunąć trwającego turnieju. Dokończ go lub odpuść.',
        deleteConfirm: 'Usunąć turniej {name} z tej kariery? Powiązane kwalifikacje ({count}) również zostaną usunięte.',
        saveFailed: 'Zmiana działa w tej sesji, ale zapis kariery się nie powiódł.'
    },
    en: {
        switch: '🏆 Tournament editor', eyebrow: 'CAREER CALENDAR', title: '🏆 Tournament editor',
        intro: 'Add, edit and remove tournaments in this career. Changes are saved with the game.',
        back: 'Back to player editor', list: 'Tournaments', add: '＋ Add tournament', searchLabel: 'Search tournaments',
        search: 'Name, city or country…', count: '{shown} of {total} tournaments', choose: 'Select a tournament', new: 'New tournament',
        base: 'Game event', mod: 'Mod event', own: 'Custom event', name: 'Tournament name', start: 'Start', end: 'End',
        city: 'City', country: 'Country', minOvr: 'Minimum overall', fieldSize: 'Field size',
        gameFormat: 'Leg rules', masterOut: 'Master Out (double or treble)', standard: 'Standard (double-out)', dido: 'Double-in / double-out',
        matchMode: 'Match format', auto: 'Event rules', legs: 'Fixed legs', sets: 'Fixed sets',
        legsToWin: 'Legs to win', setsToWin: 'Sets to win', legsPerSet: 'Legs per set',
        ranking: 'Ranking event — prize money counts towards the relevant rankings', prizes: 'Prizes by result (£)',
        prizesHint: 'Gross cash paid to each player. Enter 0 for unpaid rounds.',
        winner: 'Winner', runnerUp: 'Runner-up', semi: 'Semi-finalist', quarter: 'Quarter-finalist',
        last16: 'Last 16', last32: 'Last 32', last64: 'Last 64', last128: 'Last 128', last256: 'Last 256',
        specialHint: 'This event uses built-in qualification and draw rules. Select custom qualification rules below to change its entrants and field size.',
        ownHint: 'Custom events use the selected field size and prize table. They run each season.',
        save: 'Save changes', create: 'Add tournament', delete: 'Remove tournament', saved: 'Saved {name}.',
        created: 'Added {name}.', deleted: 'Removed {name}.', duplicate: 'A tournament with this name already exists.',
        invalidDate: 'Choose valid dates within one year; the end cannot precede the start.',
        invalidNumbers: 'Check overall, match format, field size and all prize amounts.',
        inUse: 'An active tournament cannot be edited or removed. Finish or skip it first.',
        deleteConfirm: 'Remove {name} from this career? Its linked qualifiers ({count}) will also be removed.',
        saveFailed: 'The change is active in this session, but saving the career failed.'
    },
    de: {
        switch: '🏆 Turniereditor', eyebrow: 'KARRIEREKALENDER', title: '🏆 Turniereditor',
        intro: 'Turniere dieser Karriere hinzufügen, bearbeiten und entfernen. Änderungen werden mit dem Spiel gespeichert.',
        back: 'Zurück zum Spielereditor', list: 'Turniere', add: '＋ Turnier hinzufügen', searchLabel: 'Turniere suchen',
        search: 'Name, Stadt oder Land…', count: '{shown} von {total} Turnieren', choose: 'Turnier auswählen', new: 'Neues Turnier',
        base: 'Spielturnier', mod: 'Mod-Turnier', own: 'Eigenes Turnier', name: 'Turniername', start: 'Beginn', end: 'Ende',
        city: 'Stadt', country: 'Land', minOvr: 'Mindest-Overall', fieldSize: 'Teilnehmerzahl',
        gameFormat: 'Leg-Regeln', masterOut: 'Master Out (Doppel oder Triple)', standard: 'Standard (Double-out)', dido: 'Double-in / Double-out',
        matchMode: 'Matchformat', auto: 'Turnierregeln', legs: 'Feste Legzahl', sets: 'Feste Satzzahl',
        legsToWin: 'Legs zum Sieg', setsToWin: 'Sätze zum Sieg', legsPerSet: 'Legs je Satz',
        ranking: 'Ranglistenturnier — Preisgeld zählt für die relevanten Ranglisten', prizes: 'Preisgeld nach Ergebnis (£)',
        prizesHint: 'Bruttobetrag je Spieler. Für unbezahlte Runden 0 eintragen.',
        winner: 'Sieger', runnerUp: 'Finalist', semi: 'Halbfinalist', quarter: 'Viertelfinalist',
        last16: 'Letzte 16', last32: 'Letzte 32', last64: 'Letzte 64', last128: 'Letzte 128', last256: 'Letzte 256',
        specialHint: 'Dieses Turnier nutzt integrierte Qualifikations- und Auslosungsregeln. Wähle unten eigene Regeln, um Teilnehmerauswahl und Feldgröße zu ändern.',
        ownHint: 'Eigene Turniere nutzen die gewählte Teilnehmerzahl und Preisgeldtabelle. Sie finden jede Saison statt.',
        save: 'Änderungen speichern', create: 'Turnier hinzufügen', delete: 'Turnier entfernen', saved: '{name} gespeichert.',
        created: '{name} hinzugefügt.', deleted: '{name} entfernt.', duplicate: 'Ein Turnier mit diesem Namen existiert bereits.',
        invalidDate: 'Gültige Daten innerhalb eines Jahres wählen; das Ende darf nicht vor dem Beginn liegen.',
        invalidNumbers: 'Overall, Matchformat, Teilnehmerzahl und Preisgelder prüfen.',
        inUse: 'Ein laufendes Turnier kann nicht bearbeitet oder entfernt werden. Beende oder überspringe es zuerst.',
        deleteConfirm: '{name} aus dieser Karriere entfernen? Verknüpfte Qualifikationen ({count}) werden ebenfalls entfernt.',
        saveFailed: 'Die Änderung gilt in dieser Sitzung, aber die Karriere konnte nicht gespeichert werden.'
    },
    nl: {
        switch: '🏆 Toernooieditor', eyebrow: 'CARRIÈREKALENDER', title: '🏆 Toernooieditor',
        intro: 'Voeg toernooien toe, wijzig ze of verwijder ze in deze carrière. Wijzigingen worden met het spel opgeslagen.',
        back: 'Terug naar spelereditor', list: 'Toernooien', add: '＋ Toernooi toevoegen', searchLabel: 'Toernooien zoeken',
        search: 'Naam, stad of land…', count: '{shown} van {total} toernooien', choose: 'Kies een toernooi', new: 'Nieuw toernooi',
        base: 'Speltoernooi', mod: 'Modtoernooi', own: 'Eigen toernooi', name: 'Toernooinaam', start: 'Begin', end: 'Einde',
        city: 'Stad', country: 'Land', minOvr: 'Minimale overall', fieldSize: 'Deelnemersveld',
        gameFormat: 'Legregels', masterOut: 'Master Out (double of triple)', standard: 'Standaard (double-out)', dido: 'Double-in / double-out',
        matchMode: 'Wedstrijdformaat', auto: 'Toernooiregels', legs: 'Vast aantal legs', sets: 'Vast aantal sets',
        legsToWin: 'Legs om te winnen', setsToWin: 'Sets om te winnen', legsPerSet: 'Legs per set',
        ranking: 'Rankingtoernooi — prijzengeld telt mee voor de relevante ranglijsten', prizes: 'Prijzen per resultaat (£)',
        prizesHint: 'Brutobedrag per speler. Vul 0 in voor rondes zonder prijs.',
        winner: 'Winnaar', runnerUp: 'Finalist', semi: 'Halve finalist', quarter: 'Kwartfinalist',
        last16: 'Laatste 16', last32: 'Laatste 32', last64: 'Laatste 64', last128: 'Laatste 128', last256: 'Laatste 256',
        specialHint: 'Dit toernooi gebruikt ingebouwde kwalificatie- en lotingsregels. Kies hieronder eigen regels om de selectie en het deelnemersveld te wijzigen.',
        ownHint: 'Eigen toernooien gebruiken het gekozen deelnemersveld en prijzenschema. Ze worden elk seizoen gespeeld.',
        save: 'Wijzigingen opslaan', create: 'Toernooi toevoegen', delete: 'Toernooi verwijderen', saved: '{name} opgeslagen.',
        created: '{name} toegevoegd.', deleted: '{name} verwijderd.', duplicate: 'Een toernooi met deze naam bestaat al.',
        invalidDate: 'Kies geldige datums in hetzelfde jaar; het einde mag niet vóór het begin liggen.',
        invalidNumbers: 'Controleer overall, wedstrijdformaat, deelnemersveld en alle prijzengelden.',
        inUse: 'Een lopend toernooi kan niet worden gewijzigd of verwijderd. Rond het eerst af of sla het over.',
        deleteConfirm: '{name} uit deze carrière verwijderen? Gekoppelde kwalificaties ({count}) worden ook verwijderd.',
        saveFailed: 'De wijziging werkt in deze sessie, maar het opslaan van de carrière is mislukt.'
    }
};

let tournamentEditorSelected = null;
let tournamentEditorCreating = false;

for (const [language, labels] of Object.entries({
    pl: ['Duplikuj turniej', 'kopia', 'Przygotowano niezależną kopię. Zmień nazwę, daty lub cykl i kliknij „Dodaj turniej”.',
        'Wbudowane ścieżki i specjalna struktura turnieju zostały zastąpione edytowalnymi zasadami własnego turnieju. Sprawdź obsadę i format.',
        'Miejsca z powiązanych kwalifikatorów zastąpiono OOM. Możesz utworzyć i połączyć nowe kwalifikatory dla kopii.'],
    en: ['Duplicate tournament', 'copy', 'An independent copy is ready. Edit its name, dates or cycle, then click “Add tournament”.',
        'Built-in routes and special event structure have been replaced with editable custom event rules. Check the field and format.',
        'Places from linked qualifiers were replaced with OOM. You can create and link new qualifiers for the copy.'],
    de: ['Turnier duplizieren', 'Kopie', 'Eine unabhängige Kopie ist bereit. Name, Termine oder Zyklus ändern und „Turnier hinzufügen“ klicken.',
        'Integrierte Wege und Sonderstrukturen wurden durch bearbeitbare eigene Turnierregeln ersetzt. Teilnehmer und Format prüfen.',
        'Plätze aus verknüpften Qualifikationsturnieren wurden durch OOM ersetzt. Neue Qualifikationsturniere für die Kopie können erstellt werden.'],
    nl: ['Toernooi dupliceren', 'kopie', 'Een onafhankelijke kopie staat klaar. Wijzig de naam, data of cyclus en klik op “Toernooi toevoegen”.',
        'Ingebouwde routes en speciale structuren zijn vervangen door bewerkbare eigen toernooiregels. Controleer het deelnemersveld en formaat.',
        'Plaatsen van gekoppelde kwalificatietoernooien zijn vervangen door OOM. Je kunt nieuwe kwalificatietoernooien voor de kopie koppelen.']
})) Object.assign(TOURNAMENT_EDITOR_TEXT[language], {
    duplicateEvent: labels[0], copySuffix: labels[1], copyReady: labels[2], copyNative: labels[3], copyQualifiers: labels[4]
});

function isTournamentEditorNewNameAvailable(name) {
    const key = String(name).trim().toLocaleLowerCase();
    return !tournamentDatabase.some(event => [event.name, event.sourceName].some(value => String(value || '').toLocaleLowerCase() === key))
        && !(typeof player !== 'undefined' && Array.isArray(player?.tournamentEditorDeletedKeys)
            && player.tournamentEditorDeletedKeys.some(value => String(value).toLocaleLowerCase() === key));
}

function getTournamentEditorCopyName(tournament) {
    for (let index = 1; ; index++) {
        const suffix = ` (${trTournamentEditor('copySuffix')}${index === 1 ? '' : ` ${index}`})`;
        const name = String(tournament.name || '').trim().slice(0, 100 - suffix.length).trimEnd() + suffix;
        if (isTournamentEditorNewNameAvailable(name)) return name;
    }
}

function createTournamentEditorCopy(tournament) {
    // Copy configuration only: results, frozen draws and live league/team state belong to the original edition.
    const copy = { name: getTournamentEditorCopyName(tournament), completed: false, historyLogs: '',
        isEditorTournament: true, isCustomTournament: true };
    copy.sourceName = copy.name;
    for (const field of ['month', 'day', 'endMonth', 'endDay', 'endYearOffset', 'city', 'country', 'minOvr', 'format',
        'editorCycle', 'editorTourName', 'editorFieldSize', 'editorMatchFormat', 'editorRequiredCardId',
        'editorGender', 'editorCities', 'editorTeamMode', 'editorTeamEntries', 'editorInvitations', 'editorStructure', 'editorQualification', 'editorPrizeRankings']) {
        if (tournament[field] != null) copy[field] = JSON.parse(JSON.stringify(tournament[field]));
    }
    const cycle = typeof getCareerEditorTourId === 'function' ? getCareerEditorTourId(tournament) : 'other';
    if(typeof isWomensSeriesTournament==='function'&&isWomensSeriesTournament(tournament))copy.editorGender='female';
    if (!copy.editorCycle || copy.editorCycle === 'auto') copy.editorCycle = TOURNAMENT_EDITOR_CYCLES.includes(cycle) && cycle !== 'auto' ? cycle : 'other';
    const size = typeof hasCareerTourEntryOverride === 'function' && hasCareerTourEntryOverride(tournament)
        ? getCareerTourFieldSize(tournament) : Number(copy.editorFieldSize)
            || (typeof buildQualificationPreview === 'function' && typeof getTournamentEditorCandidates === 'function'
                ? buildQualificationPreview(tournament, getTournamentEditorCandidates(), currentDate).size : 32);
    copy.editorFieldSize = [8, 16, 32, 64, 128, 256].find(value => value >= (size || 32)) || 256;
    copy.rankingOverride = getTournamentEditorDefaultRanking(tournament);
    copy.editorPrizes = Object.fromEntries(TOURNAMENT_EDITOR_PRIZE_ROUNDS.map(round => {
        const amount = typeof getPrizeMoney === 'function' ? getPrizeMoney(tournament, Number(round) || 2, round === 'winner')
            : tournament.editorPrizes?.[round] || 0;
        return [round, Number.isFinite(amount) && amount >= 0 ? amount : 0];
    }));
    if (typeof getTournamentMatchFormat === 'function' && (!copy.editorMatchFormat
        || !tournament.isEditorTournament && copy.editorMatchFormat.type === 'rounds')) {
        const rounds = {};
        for (let round = copy.editorFieldSize; round >= 2; round /= 2) {
            const format = getTournamentMatchFormat(tournament, round);
            rounds[round] = format.type === 'sets' ? { type: 'sets', setsToWin: format.setsToWin, legsPerSet: format.legsPerSet }
                : { type: 'legs', legsToWin: format.legsToWin };
        }
        copy.editorMatchFormat = { type: 'rounds', rounds };
    }
    if (!copy.editorQualification || copy.editorQualification.mode !== 'custom') {
        const routes = (tournament.editorNativeRoutes || []).map(({ nativeKey, ...route }) => JSON.parse(JSON.stringify(route)));
        const remaining = copy.editorFieldSize - routes.reduce((sum, route) => sum + route.places, 0);
        if (remaining > 0) routes.push({ source: 'oom', places: remaining });
        copy.editorQualification = { mode: 'custom', kind: 'main', card: 'all', minAge: 0, maxAge: 0, countries: [], routes };
    }
    // A copy must not claim the original event's qualifying tournaments.
    if (copy.editorQualification.kind === 'main') copy.editorQualification.routes = copy.editorQualification.routes.map(route =>
        route.source === 'qualifier' ? { source: 'oom', places: route.places } : route);
    return copy;
}

function duplicateTournamentEditorCandidate() {
    const original = tournamentEditorSelected;
    if (!original || tournamentEditorCreating) return false;
    const copy = createTournamentEditorCopy(original);
    populateTournamentEditorForm(copy);
    tournamentEditorCreating = true;
    refreshTournamentEditorFormText();
    const messages = [trTournamentEditor('copyReady')];
    if (!original.isEditorTournament) messages.push(trTournamentEditor('copyNative'));
    if (original.editorQualification?.kind === 'main' && original.editorQualification.routes.some(route => route.source === 'qualifier'))
        messages.push(trTournamentEditor('copyQualifiers'));
    setTournamentEditorStatus(messages.join(' '));
    tournamentEditorElement('te-name').focus();
    tournamentEditorElement('te-name').select();
    return true;
}

Object.entries({
    pl: { gender: 'Płeć uczestników', genderAll: 'Wszyscy', genderMale: 'Tylko mężczyźni', genderFemale: 'Tylko kobiety', genderInherited: 'Płeć uczestników ustaw w turnieju głównym World Cup.' },
    en: { gender: 'Participant gender', genderAll: 'Everyone', genderMale: 'Men only', genderFemale: 'Women only', genderInherited: 'Set participant gender in the main World Cup event.' },
    de: { gender: 'Geschlecht der Teilnehmer', genderAll: 'Alle', genderMale: 'Nur Männer', genderFemale: 'Nur Frauen', genderInherited: 'Geschlecht im World-Cup-Hauptturnier festlegen.' },
    nl: { gender: 'Geslacht van deelnemers', genderAll: 'Iedereen', genderMale: 'Alleen mannen', genderFemale: 'Alleen vrouwen', genderInherited: 'Stel het geslacht in bij het hoofdtoernooi van de World Cup.' }
}).forEach(([language, text]) => Object.assign(TOURNAMENT_EDITOR_TEXT[language], text));

TOURNAMENT_EDITOR_TEXT.pl.etHostHint = 'Kraj European Tour określa też kraj kwalifikacji gospodarzy. Zmień kraj tutaj i zapisz — nie trzeba zmieniać zasad ani całego turnieju.';
TOURNAMENT_EDITOR_TEXT.en.etHostHint = 'The European Tour country also determines host-nation qualifier eligibility. Change the country here and save; no need to replace the event rules.';
TOURNAMENT_EDITOR_TEXT.de.etHostHint = 'Das Land der European Tour bestimmt auch die Teilnahme an der Gastgeberqualifikation. Ändere hier das Land und speichere, ohne die Turnierregeln zu ersetzen.';
TOURNAMENT_EDITOR_TEXT.nl.etHostHint = 'Het land van de European Tour bepaalt ook wie aan de gastlandkwalificatie mag deelnemen. Wijzig het land hier en sla op; de toernooiregels blijven behouden.';

Object.assign(TOURNAMENT_EDITOR_TEXT.pl, {
    cancelEdition: 'Anuluj bieżącą edycję',
    cancelConfirm: 'Anulować bieżącą edycję turnieju {name} bez symulacji? Dotychczasowe wyniki kariery i wypłacone nagrody zostaną zachowane. Turniej nie wyłoni zwycięzcy ani nowych kwalifikantów. W kolejnym sezonie odbędzie się ponownie.',
    cancelled: 'Anulowano bieżącą edycję turnieju {name}. Możesz kontynuować karierę lub usunąć turniej.',
    cancelBlocked: 'Najpierw zamknij aktywny mecz i poczekaj na zakończenie symulacji. Po nieudanym przywróceniu stanu wczytaj zapis.'
});
Object.assign(TOURNAMENT_EDITOR_TEXT.en, {
    cancelEdition: 'Cancel current edition',
    cancelConfirm: 'Cancel the current edition of {name} without simulation? Existing career results and paid prizes will be preserved. No winner or new qualifiers will be selected. The event will return next season.',
    cancelled: 'Cancelled the current edition of {name}. You can continue your career or remove the event.',
    cancelBlocked: 'Close the active match and wait for simulation to finish first. If restoring the state failed, reload your save.'
});
Object.assign(TOURNAMENT_EDITOR_TEXT.de, {
    cancelEdition: 'Aktuelle Ausgabe absagen',
    cancelConfirm: 'Die aktuelle Ausgabe von {name} ohne Simulation absagen? Bisherige Karriereergebnisse und ausgezahlte Preisgelder bleiben erhalten. Es werden keine Sieger oder neuen Qualifikanten bestimmt. Das Turnier findet nächste Saison wieder statt.',
    cancelled: 'Die aktuelle Ausgabe von {name} wurde abgesagt. Du kannst die Karriere fortsetzen oder das Turnier entfernen.',
    cancelBlocked: 'Schließe zuerst das laufende Match und warte auf das Ende der Simulation. Lade nach einer fehlgeschlagenen Wiederherstellung den Spielstand neu.'
});
Object.assign(TOURNAMENT_EDITOR_TEXT.nl, {
    cancelEdition: 'Huidige editie annuleren',
    cancelConfirm: 'De huidige editie van {name} zonder simulatie annuleren? Bestaande carrièreresultaten en betaald prijzengeld blijven behouden. Er worden geen winnaar of nieuwe kwalificanten bepaald. Het toernooi keert volgend seizoen terug.',
    cancelled: 'De huidige editie van {name} is geannuleerd. Je kunt de carrière voortzetten of het toernooi verwijderen.',
    cancelBlocked: 'Sluit eerst de actieve wedstrijd en wacht tot de simulatie is voltooid. Laad je spel opnieuw als het herstellen is mislukt.'
});

Object.assign(TOURNAMENT_EDITOR_TEXT.pl, {
    cycle: 'Kategoria / cykl', customTour: 'Nazwa własnego cyklu', chooseCycle: 'Wybierz kategorię',
    cycleHint: 'Kategoria porządkuje kalendarz; zasady udziału i rankingu ustawiasz osobno.',
    invalidCycle: 'Wybierz kategorię turnieju i podaj nazwę własnego cyklu, jeśli go tworzysz.',
    cycleOptions: ['Automatycznie (turniej gry)', 'Major', 'Pro Tour', 'Players Championship', 'European Tour',
        'Challenge Tour', 'Development Tour', "Women's Pro Circuit", 'World Series', 'Premier League', 'World Cup', 'Kwalifikacje', 'Własny cykl', 'Inne']
});
Object.assign(TOURNAMENT_EDITOR_TEXT.en, {
    cycle: 'Category / tour', customTour: 'Custom tour name', chooseCycle: 'Choose a category',
    cycleHint: 'This groups the calendar; set entry and ranking rules separately.',
    invalidCycle: 'Choose a tournament category and enter a name if you are creating a custom tour.',
    cycleOptions: ['Automatic (built-in event)', 'Major', 'Pro Tour', 'Players Championship', 'European Tour',
        'Challenge Tour', 'Development Tour', "Women's Pro Circuit", 'World Series', 'Premier League', 'World Cup', 'Qualifiers', 'Custom tour', 'Other']
});
Object.assign(TOURNAMENT_EDITOR_TEXT.de, {
    cycle: 'Kategorie / Tour', customTour: 'Name der eigenen Tour', chooseCycle: 'Kategorie wählen',
    cycleHint: 'Die Kategorie ordnet den Kalender; Teilnahme- und Ranglistenregeln legst du separat fest.',
    invalidCycle: 'Wähle eine Turnierkategorie und gib für eine eigene Tour einen Namen ein.',
    cycleOptions: ['Automatisch (Spielturnier)', 'Major', 'Pro Tour', 'Players Championship', 'European Tour',
        'Challenge Tour', 'Development Tour', "Women's Pro Circuit", 'World Series', 'Premier League', 'World Cup', 'Qualifikation', 'Eigene Tour', 'Andere']
});
Object.assign(TOURNAMENT_EDITOR_TEXT.nl, {
    cycle: 'Categorie / tour', customTour: 'Naam van eigen tour', chooseCycle: 'Kies een categorie',
    cycleHint: 'Dit groepeert de kalender; stel deelname- en rankingregels apart in.',
    invalidCycle: 'Kies een toernooicategorie en vul een naam in voor een eigen tour.',
    cycleOptions: ['Automatisch (speltoernooi)', 'Major', 'Pro Tour', 'Players Championship', 'European Tour',
        'Challenge Tour', 'Development Tour', "Women's Pro Circuit", 'World Series', 'Premier League', 'World Cup', 'Kwalificaties', 'Eigen tour', 'Overige']
});

for (const [language, cities, citiesHint, invalidCities] of [
    ['pl', 'Miasta zawodników (opcjonalnie)', 'Puste = wszystkie miasta. Rozdziel miasta średnikiem lub nową linią. Wielkość liter i nadmiarowe spacje nie mają znaczenia. Zawodnicy bez miasta nie spełniają ograniczenia. Miasto nie zmienia kraju zawodnika.', 'Podaj maksymalnie 50 miast, po maksymalnie 80 znaków.'],
    ['en', 'Players’ hometowns (optional)', 'Empty = all hometowns. Separate towns with a semicolon or a new line. Letter case and extra spaces are ignored. Players without a hometown do not meet this restriction. Hometown does not change nationality.', 'Enter up to 50 hometowns, with up to 80 characters each.'],
    ['de', 'Heimatstädte der Spieler (optional)', 'Leer = alle Städte. Städte mit Semikolon oder Zeilenumbruch trennen. Großschreibung und zusätzliche Leerzeichen werden ignoriert. Spieler ohne Heimatstadt erfüllen diese Einschränkung nicht. Die Nationalität bleibt unverändert.', 'Bis zu 50 Städte mit jeweils höchstens 80 Zeichen eingeben.'],
    ['nl', 'Plaatsen van herkomst (optioneel)', 'Leeg = alle plaatsen. Scheid plaatsen met een puntkomma of een nieuwe regel. Hoofdletters en extra spaties worden genegeerd. Spelers zonder plaats voldoen niet aan deze beperking. De nationaliteit blijft gelijk.', 'Voer maximaal 50 plaatsen van maximaal 80 tekens in.']
]) Object.assign(TOURNAMENT_EDITOR_TEXT[language], { cities, citiesHint, invalidCities });

function trTournamentEditor(key, params = {}) {
    const language = typeof currentLang === 'string' && TOURNAMENT_EDITOR_TEXT[currentLang] ? currentLang : 'pl';
    return String(TOURNAMENT_EDITOR_TEXT[language][key] || TOURNAMENT_EDITOR_TEXT.en[key] || key)
        .replace(/\{(\w+)\}/g, (_, field) => String(params[field] ?? ''));
}

function tournamentEditorElement(id) { return document.getElementById(id); }
function tournamentEditorValue(id) { return tournamentEditorElement(id).value; }
function setTournamentEditorStatus(message, error = false) {
    const status = tournamentEditorElement('tournament-editor-status');
    status.textContent = message;
    status.classList.toggle('is-error', error);
}
function tournamentEditorKey(tournament) { return String(tournament?.sourceName || tournament?.name || ''); }
function isTournamentEditorActive(tournament) {
    if (typeof isEditorSeasonLeague === 'function' && isEditorSeasonLeague(tournament)) {
        const root = getEditorLeagueRoot(tournament);
        if (root?.editorLeagueState && !root.editorLeagueState.completed) return true;
    }
    return typeof activeTournament !== 'undefined' && activeTournament
        && (activeTournament === tournament || tournamentEditorKey(activeTournament) === tournamentEditorKey(tournament));
}
function tournamentEditorDate(month, day, year) {
    const date = new Date(year, month, day);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
function parseTournamentEditorDate(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
    if (!match) return null;
    const year = Number(match[1]), month = Number(match[2]) - 1, day = Number(match[3]);
    const date = new Date(year, month, day);
    const normalYearDate = new Date(2027, month, day);
    if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day
        || normalYearDate.getMonth() !== month || normalYearDate.getDate() !== day) return null;
    return { year, month, day, date };
}
function getTournamentEditorDefaultRanking(tournament) {
    if (typeof isWomensSeriesTournament === 'function' && isWomensSeriesTournament(tournament)) return false;
    if (typeof isWorldYouthTournament === 'function' && isWorldYouthTournament(tournament)) return false;
    if (typeof tournament?.rankingOverride === 'boolean') return tournament.rankingOverride;
    if (tournament?.isEditorTournament && tournament.editorPrizeRankings?.length) return true;
    if (['challengeTour', 'developmentTour'].includes(tournament?.specialType)) return true;
    return typeof isMainOrderOfMeritRankingTournament === 'function'
        && isMainOrderOfMeritRankingTournament(tournament);
}
function isTournamentEditorPrizeRankingId(id) {
    return typeof id === 'string' && (TOURNAMENT_EDITOR_PRIZE_RANKINGS.includes(id)
        || id.startsWith('tour:') && id.length > 5 && id.length <= 1005);
}
function getTournamentEditorPrizeRankings(event) {
    if (typeof event === 'string' && typeof getTournamentForPrizeRules === 'function') event = getTournamentForPrizeRules(event);
    if (!event?.isEditorTournament || !Array.isArray(event.editorPrizeRankings)) return null;
    return event.rankingOverride === false ? [] : event.editorPrizeRankings.filter(isTournamentEditorPrizeRankingId);
}
function getTournamentEditorPrizeRankingOptions() {
    const labels = new Map(TOURNAMENT_EDITOR_PRIZE_RANKINGS.map(id => [id, id === 'womensSeries'
        ? `${typeof competitionName === 'function' ? competitionName('womensSeries') : "Women's Series"} OOM`
        : trTournamentEditor(id)]));
    if (typeof getCareerCalendarEditorState === 'function') {
        for (const tour of getCareerCalendarEditorState().tours) {
            if (tour.ranking === 'own' && !tour.removed && tour.id !== 'womensSeries') labels.set(`tour:${tour.id}`, tour.name);
        }
    }
    return labels;
}
function updateTournamentEditorPrizeRankingFields(initial = null) {
    const fields = tournamentEditorElement('te-prize-ranking-fields');
    if (!fields?.querySelectorAll) return;
    const mode = tournamentEditorElement('te-prize-ranking-mode');
    const choices = tournamentEditorElement('te-prize-ranking-choices');
    const labels = TOURNAMENT_EDITOR_RANKING_COPY[typeof currentLang === 'string' ? currentLang : 'pl'] || TOURNAMENT_EDITOR_RANKING_COPY.en;
    const selected = initial ? new Set(initial.rankings || [])
        : new Set([...choices.querySelectorAll('input:checked')].map(input => input.value));
    if (initial) {
        mode.value = initial.rankings?.length ? 'selected' : 'auto';
        choices.replaceChildren();
    }
    fields.hidden = !(tournamentEditorCreating || tournamentEditorSelected?.isEditorTournament)
        || !tournamentEditorElement('te-ranking').checked;
    choices.hidden = mode.value !== 'selected';
    tournamentEditorElement('te-prize-ranking-label').textContent = labels[0];
    mode.options[0].textContent = labels[1];
    mode.options[1].textContent = labels[2];
    choices.setAttribute('aria-label', labels[2]);
    if (fields.hidden || choices.hidden) return;
    const options = getTournamentEditorPrizeRankingOptions();
    for (const id of selected) if (!options.has(id)) options.set(id, `${labels[4]} (${id.slice(5)})`);
    choices.replaceChildren(...Array.from(options, ([id, name]) => {
        const label = document.createElement('label');
        label.className = 'te-checkbox';
        const input = document.createElement('input');
        input.type = 'checkbox'; input.value = id; input.checked = selected.has(id);
        const text = document.createElement('span');
        text.textContent = name;
        label.append(input, text);
        return label;
    }));
}
function updateTournamentEditorMatchFields() {
    if (typeof document === 'undefined') return;
    const mode = tournamentEditorValue('te-match-mode');
    const rounds = tournamentEditorElement('te-round-formats');
    if (rounds) rounds.hidden = mode !== 'rounds';
    if (typeof updateTournamentEditorRoundVisibility === 'function') updateTournamentEditorRoundVisibility();
    tournamentEditorElement('te-legs-wrap').hidden = mode !== 'legs';
    tournamentEditorElement('te-sets-wrap').hidden = mode !== 'sets';
    tournamentEditorElement('te-legs-per-set-wrap').hidden = mode !== 'sets';
}
function updateTournamentEditorCycleFields() {
    const custom = tournamentEditorValue('te-cycle') === 'custom';
    tournamentEditorElement('te-custom-tour-wrap').hidden = !custom;
    tournamentEditorElement('te-custom-tour').required = custom;
    if (typeof updateTournamentEditorManagedTourFields === 'function') updateTournamentEditorManagedTourFields();
}
function refreshTournamentEditorTourSuggestions() {
    const list = tournamentEditorElement('te-custom-tour-options');
    if (!list?.replaceChildren || typeof tournamentDatabase === 'undefined') return;
    list.replaceChildren();
    const names = [...new Set([...tournamentDatabase.map(event => event?.editorTourName),
        ...(typeof getCareerCalendarEditorState === 'function' ? getCareerCalendarEditorState().tours
            .filter(tour => !tour.removed && tour.id.startsWith('custom:')).map(tour => tour.name) : [])].filter(Boolean))]
        .sort((first, second) => first.localeCompare(second));
    names.forEach(name => {
        const option = document.createElement('option');
        option.value = name;
        list.appendChild(option);
    });
}
function populateTournamentEditorForm(tournament) {
    if (!tournament) return;
    tournamentEditorSelected = tournament;
    tournamentEditorCreating = false;
    const year = typeof currentDate !== 'undefined' && currentDate instanceof Date ? currentDate.getFullYear() : 2026;
    tournamentEditorElement('te-name').value = tournament.name || '';
    tournamentEditorElement('te-start').value = tournamentEditorDate(tournament.month, tournament.day, year);
    tournamentEditorElement('te-end').value = tournamentEditorDate(tournament.endMonth ?? tournament.month,
        tournament.endDay ?? tournament.day, year + (tournament.endYearOffset || 0));
    tournamentEditorElement('te-city').value = tournament.city || '';
    tournamentEditorElement('te-country').value = tournament.country || '';
    tournamentEditorElement('te-cycle').value = tournament.editorCycle
        || (tournament.isEditorTournament ? 'other' : 'auto');
    tournamentEditorElement('te-custom-tour').value = tournament.editorTourName || '';
    tournamentEditorElement('te-min-ovr').value = Number(tournament.minOvr) || 0;
    if (tournamentEditorElement('te-cities')) tournamentEditorElement('te-cities').value = (tournament.editorCities || []).join('; ');
    const inheritedGender = typeof isWorldCupQualifierTournament === 'function' && isWorldCupQualifierTournament(tournament);
    tournamentEditorElement('te-gender').value = getTournamentEditorGender(tournament);
    tournamentEditorElement('te-gender').disabled = inheritedGender;
    if(typeof isWomensSeriesTournament==='function'&&isWomensSeriesTournament(tournament)){
        tournamentEditorElement('te-gender').value='female';tournamentEditorElement('te-gender').disabled=true;
    }
    tournamentEditorElement('te-gender-hint').hidden = !inheritedGender;
    tournamentEditorElement('te-field-size').value = String(tournament.editorFieldSize || 32);
    tournamentEditorElement('te-field-size').disabled = tournament.isEditorTournament !== true;
    tournamentEditorElement('te-game-format').value = ['DIDO','masterOut'].includes(tournament.format) ? tournament.format : 'standard';
    if(tournamentEditorElement('te-match-venue'))tournamentEditorElement('te-match-venue').value=['tv','floor'].includes(tournament.matchVenue)?tournament.matchVenue:'auto';
    tournamentEditorElement('te-match-mode').value = tournament.editorMatchFormat?.type || 'auto';
    if (typeof renderTournamentEditorRoundFormats === 'function') renderTournamentEditorRoundFormats(tournament);
    if (typeof refreshCareerEditorEventCards === 'function') refreshCareerEditorEventCards();
    const cardField = tournamentEditorElement('te-required-card');
    if (cardField) cardField.value = tournament.editorRequiredCardId || '';
    tournamentEditorElement('te-legs').value = tournament.editorMatchFormat?.legsToWin || 6;
    tournamentEditorElement('te-sets').value = tournament.editorMatchFormat?.setsToWin || 3;
    tournamentEditorElement('te-legs-per-set').value = tournament.editorMatchFormat?.legsPerSet || 3;
    tournamentEditorElement('te-ranking').checked = getTournamentEditorDefaultRanking(tournament);
    updateTournamentEditorPrizeRankingFields({ rankings: getTournamentEditorPrizeRankings(tournament) });
    TOURNAMENT_EDITOR_PRIZE_ROUNDS.forEach(round => {
        const amount = typeof getPrizeMoney === 'function' ? getPrizeMoney(tournament, Number(round) || 2, round === 'winner') : 0;
        tournamentEditorElement(`te-prize-${round}`).value = Number.isFinite(amount) && amount >= 0 ? amount : 0;
    });
    populateTournamentEditorQualification(tournament);
    if (typeof populateTournamentTeamEditor === 'function') populateTournamentTeamEditor(tournament);
    if (typeof populateEditorStructureForm === 'function') populateEditorStructureForm(tournament);
    refreshTournamentEditorTourSuggestions();
    updateTournamentEditorCycleFields();
    updateTournamentEditorMatchFields();
    refreshTournamentEditorFormText();
    renderTournamentEditorList();
    setTournamentEditorStatus('');
}
function startAddingTournament() {
    tournamentEditorSelected = null;
    tournamentEditorCreating = true;
    const date = typeof currentDate !== 'undefined' && currentDate instanceof Date
        ? new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() + 7)
        : new Date(2026, 0, 8);
    tournamentEditorElement('tournament-editor-form').reset();
    tournamentEditorElement('te-start').value = tournamentEditorDate(date.getMonth(), date.getDate(), date.getFullYear());
    tournamentEditorElement('te-end').value = tournamentEditorValue('te-start');
    tournamentEditorElement('te-field-size').value = '32';
    tournamentEditorElement('te-field-size').disabled = false;
    tournamentEditorElement('te-min-ovr').value = '0';
    if (tournamentEditorElement('te-cities')) tournamentEditorElement('te-cities').value = '';
    tournamentEditorElement('te-gender').value = 'all';
    tournamentEditorElement('te-gender').disabled = false;
    tournamentEditorElement('te-gender-hint').hidden = true;
    tournamentEditorElement('te-cycle').value = '';
    tournamentEditorElement('te-custom-tour').value = '';
    tournamentEditorElement('te-match-mode').value = 'legs';
    if (typeof renderTournamentEditorRoundFormats === 'function') renderTournamentEditorRoundFormats(null);
    if (typeof refreshCareerEditorEventCards === 'function') refreshCareerEditorEventCards();
    if (tournamentEditorElement('te-required-card')) tournamentEditorElement('te-required-card').value = '';
    tournamentEditorElement('te-ranking').checked = true;
    updateTournamentEditorPrizeRankingFields({ rankings: null });
    const defaults = { winner: 35000, 2: 15000, 4: 10000, 8: 8000, 16: 5000, 32: 2000, 64: 0, 128: 0, 256: 0 };
    TOURNAMENT_EDITOR_PRIZE_ROUNDS.forEach(round => { tournamentEditorElement(`te-prize-${round}`).value = defaults[round]; });
    populateTournamentEditorQualification(null);
    if (typeof populateTournamentTeamEditor === 'function') populateTournamentTeamEditor(null);
    if (typeof populateEditorStructureForm === 'function') populateEditorStructureForm(null);
    refreshTournamentEditorTourSuggestions();
    updateTournamentEditorCycleFields();
    updateTournamentEditorMatchFields();
    refreshTournamentEditorFormText();
    renderTournamentEditorList();
    setTournamentEditorStatus('');
    tournamentEditorElement('te-name').focus();
}
function renderTournamentEditorList() {
    if (typeof document === 'undefined' || typeof tournamentDatabase === 'undefined') return;
    const list = tournamentEditorElement('tournament-editor-list');
    const search = tournamentEditorValue('tournament-editor-search').trim().toLocaleLowerCase();
    const entries = tournamentDatabase.map((tournament, index) => ({ tournament, index }))
        .filter(({ tournament }) => !tournament.editorLeagueParentKey)
        .filter(({ tournament }) => [tournament.name, tournament.city, tournament.country]
            .some(value => String(value || '').toLocaleLowerCase().includes(search)))
        .sort((first, second) => first.tournament.month - second.tournament.month
            || first.tournament.day - second.tournament.day
            || String(first.tournament.name).localeCompare(String(second.tournament.name)));
    list.replaceChildren();
    entries.forEach(({ tournament, index }) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'tournament-editor-list-item';
        button.classList.toggle('is-selected', tournament === tournamentEditorSelected);
        const name = document.createElement('strong');
        name.textContent = tournament.name;
        const details = document.createElement('small');
        details.textContent = `${String(tournament.day).padStart(2, '0')}.${String(tournament.month + 1).padStart(2, '0')} · ${tournament.city || ''}, ${tournament.country || ''}`;
        button.append(name, details);
        button.addEventListener('click', () => populateTournamentEditorForm(tournamentDatabase[index]));
        list.appendChild(button);
    });
    tournamentEditorElement('tournament-editor-count').textContent = trTournamentEditor('count', {
        shown: entries.length, total: tournamentDatabase.length
    });
}
function refreshTournamentEditorFormText() {
    if (typeof document === 'undefined') return;
    const tournament = tournamentEditorSelected;
    tournamentEditorElement('tournament-editor-form-title').textContent = tournamentEditorCreating
        ? trTournamentEditor('new') : (tournament?.name || trTournamentEditor('choose'));
    tournamentEditorElement('tournament-editor-origin').textContent = tournamentEditorCreating || tournament?.isEditorTournament
        ? trTournamentEditor('own') : tournament?.sourceName && tournament.sourceName !== tournament.name
            ? trTournamentEditor('mod') : trTournamentEditor('base');
    tournamentEditorElement('tournament-editor-system-hint').textContent = tournamentEditorCreating || tournament?.isEditorTournament
        ? trTournamentEditor('ownHint') : hasTournamentEditorQualification(tournament)
            ? trTournamentEditor('qualificationHint')
            : typeof getTournamentEditorNativeRouteDefinitions === 'function' && getTournamentEditorNativeRouteDefinitions(tournament).length ? trTournamentEditor('nativeSystemHint')
            : typeof isContinentalTourTournament === 'function' && isContinentalTourTournament(tournament)
                ? trTournamentEditor('etHostHint') : trTournamentEditor('specialHint');
    tournamentEditorElement('tournament-editor-save').textContent = trTournamentEditor(tournamentEditorCreating ? 'create' : 'save');
    tournamentEditorElement('tournament-editor-delete').hidden = tournamentEditorCreating || !tournament;
    const duplicateButton = tournamentEditorElement('tournament-editor-duplicate');
    if (duplicateButton) {
        duplicateButton.textContent = trTournamentEditor('duplicateEvent');
        duplicateButton.hidden = tournamentEditorCreating || !tournament;
    }
    const cancelButton = tournamentEditorElement('tournament-editor-cancel');
    if (cancelButton) {
        cancelButton.textContent = trTournamentEditor('cancelEdition');
        cancelButton.hidden = tournamentEditorCreating || !isTournamentEditorActive(tournament);
    }
}
function refreshTournamentEditorTranslations() {
    if (typeof document === 'undefined' || !tournamentEditorElement('screen-tournament-editor')) return;
    const fields = {
        'player-editor-tournaments': 'switch', 'tournament-editor-eyebrow': 'eyebrow', 'tournament-editor-title': 'title',
        'tournament-editor-intro': 'intro', 'tournament-editor-back': 'back', 'tournament-editor-list-title': 'list',
        'tournament-editor-new': 'add', 'tournament-editor-search-label': 'searchLabel', 'te-name-label': 'name',
        'te-start-label': 'start', 'te-end-label': 'end', 'te-city-label': 'city', 'te-country-label': 'country',
        'te-cycle-label': 'cycle', 'te-cycle-hint': 'cycleHint', 'te-custom-tour-label': 'customTour',
        'te-min-ovr-label': 'minOvr', 'te-cities-label': 'cities', 'te-cities-hint': 'citiesHint', 'te-gender-label': 'gender', 'te-gender-hint': 'genderInherited', 'te-field-size-label': 'fieldSize', 'te-game-format-label': 'gameFormat',
        'te-match-mode-label': 'matchMode', 'te-legs-label': 'legsToWin', 'te-sets-label': 'setsToWin',
        'te-legs-per-set-label': 'legsPerSet', 'te-ranking-label': 'ranking', 'te-prizes-title': 'prizes',
        'te-prizes-hint': 'prizesHint', 'te-prize-winner-label': 'winner', 'te-prize-2-label': 'runnerUp',
        'te-prize-4-label': 'semi', 'te-prize-8-label': 'quarter', 'te-prize-16-label': 'last16',
        'te-prize-32-label': 'last32', 'te-prize-64-label': 'last64', 'te-prize-128-label': 'last128',
        'te-prize-256-label': 'last256', 'tournament-editor-delete': 'delete'
    };
    Object.entries(fields).forEach(([id, key]) => { const node = tournamentEditorElement(id); if (node) node.textContent = trTournamentEditor(key); });
    tournamentEditorElement('tournament-editor-search').placeholder = trTournamentEditor('search');
    [['te-gender', ['genderAll', 'genderMale', 'genderFemale']], ['te-game-format', ['standard', 'dido', 'masterOut']], ['te-match-mode', ['auto', 'legs', 'sets', 'rounds']]].forEach(([id, keys]) => {
        [...tournamentEditorElement(id).options].forEach((option, index) => { option.textContent = keys[index] === 'rounds' && typeof trCareerEditor === 'function' ? trCareerEditor('roundMode') : trTournamentEditor(keys[index]); });
    });
    const language = typeof currentLang === 'string' && TOURNAMENT_EDITOR_TEXT[currentLang] ? currentLang : 'pl';
    const cycleLabels = TOURNAMENT_EDITOR_TEXT[language].cycleOptions;
    [...(tournamentEditorElement('te-cycle')?.options || [])].forEach(option => {
        option.textContent = option.value==='womensSeries' ? (typeof competitionName==='function'?competitionName('womensSeries'):"Women's Pro Circuit")
            : option.value ? cycleLabels[TOURNAMENT_EDITOR_CYCLES.indexOf(option.value)] : trTournamentEditor('chooseCycle');
    });
    refreshTournamentEditorQualificationTranslations();
    if (typeof refreshTournamentTeamEditorTranslations === 'function') refreshTournamentTeamEditorTranslations();
    if (typeof refreshEditorStructureTranslations === 'function') refreshEditorStructureTranslations();
    if (typeof refreshTournamentPackTranslations === 'function') refreshTournamentPackTranslations();
    if (typeof refreshCareerCalendarManagerTranslations === 'function') refreshCareerCalendarManagerTranslations();
    if (typeof refreshTournamentEditorRoundTranslations === 'function') refreshTournamentEditorRoundTranslations();
    updateTournamentEditorPrizeRankingFields();
    refreshTournamentEditorFormText();
    renderTournamentEditorList();
}
function showTournamentEditor() {
    if (typeof tournamentDatabase === 'undefined' || !Array.isArray(tournamentDatabase)) return false;
    refreshTournamentEditorTranslations();
    if (typeof renderCareerCalendarManager === 'function') renderCareerCalendarManager();
    if (tournamentEditorSelected && tournamentDatabase.includes(tournamentEditorSelected)) {
        populateTournamentEditorForm(tournamentEditorSelected);
    } else if (tournamentDatabase.length) {
        populateTournamentEditorForm(tournamentDatabase[0]);
    } else startAddingTournament();
    if (typeof showScreen === 'function') showScreen('screen-tournament-editor');
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') window.scrollTo(0, 0);
    return true;
}
function closeTournamentEditor() {
    if (typeof showPlayerEditor === 'function') showPlayerEditor();
    else if (typeof showScreen === 'function') showScreen('screen-hub');
}
function getTournamentEditorFormData() {
    const name = tournamentEditorValue('te-name').trim().replace(/\s+/g, ' ');
    const city = tournamentEditorValue('te-city').trim().replace(/\s+/g, ' ');
    const country = tournamentEditorValue('te-country').trim().replace(/\s+/g, ' ');
    const start = parseTournamentEditorDate(tournamentEditorValue('te-start'));
    const end = parseTournamentEditorDate(tournamentEditorValue('te-end'));
    const endYearOffset = end && start ? end.year - start.year : 0;
    if (!name || !city || !country || !start || !end || end.date < start.date || endYearOffset > 1
        || endYearOffset === 1 && end.month * 32 + end.day >= start.month * 32 + start.day) {
        throw new Error(trTournamentEditor('invalidDate'));
    }
    if (tournamentDatabase.some(other => other !== tournamentEditorSelected
        && String(other.name || '').toLocaleLowerCase() === name.toLocaleLowerCase())) {
        throw new Error(trTournamentEditor('duplicate'));
    }
    if (tournamentEditorCreating && !isTournamentEditorNewNameAvailable(name)) throw new Error(trTournamentEditor('duplicate'));
    const integer = (id, min, max) => {
        const value = Number(tournamentEditorValue(id));
        if (!Number.isInteger(value) || value < min || value > max) throw new Error(trTournamentEditor('invalidNumbers'));
        return value;
    };
    const minOvr = integer('te-min-ovr', 0, 100);
    const gender = tournamentEditorValue('te-gender') || 'all';
    if (!['all', 'male', 'female'].includes(gender)) throw new Error(trTournamentEditor('invalidNumbers'));
    const editorFieldSize = integer('te-field-size', 8, 256);
    if (![8, 16, 32, 64, 128, 256].includes(editorFieldSize)) throw new Error(trTournamentEditor('invalidNumbers'));
    const matchMode = tournamentEditorValue('te-match-mode');
    const editorMatchFormat = matchMode === 'legs' ? { type: 'legs', legsToWin: integer('te-legs', 1, 30) }
        : matchMode === 'sets' ? { type: 'sets', setsToWin: integer('te-sets', 1, 15), legsPerSet: integer('te-legs-per-set', 1, 7) }
            : matchMode === 'rounds' ? getTournamentEditorRoundFormatData() : null;
    const editorRequiredCardId = tournamentEditorElement('te-required-card')?.value || null;
    if (editorRequiredCardId && typeof getCareerEditorCard === 'function' && !getCareerEditorCard(editorRequiredCardId)) throw new Error(trTournamentEditor('invalidNumbers'));
    const editorPrizes = {};
    TOURNAMENT_EDITOR_PRIZE_ROUNDS.forEach(round => { editorPrizes[round] = integer(`te-prize-${round}`, 0, 999999999); });
    const cycle = tournamentEditorValue('te-cycle');
    const customTour = tournamentEditorValue('te-custom-tour').trim().replace(/\s+/g, ' ');
    if (!TOURNAMENT_EDITOR_CYCLES.includes(cycle) || cycle === 'auto' && tournamentEditorCreating
        || cycle === 'custom' && !customTour) throw new Error(trTournamentEditor('invalidCycle'));
    let editorCities;
    try { editorCities = normalizeTournamentEditorCities(tournamentEditorElement('te-cities')?.value || ''); }
    catch (_) { throw new Error(trTournamentEditor('invalidCities')); }
    const values = { name, month: start.month, day: start.day, endMonth: end.month, endDay: end.day,
        endYearOffset,
        city, country, minOvr, matchVenue:['tv','floor'].includes(tournamentEditorValue('te-match-venue'))?tournamentEditorValue('te-match-venue'):null, format: ['DIDO','masterOut'].includes(tournamentEditorValue('te-game-format')) ? tournamentEditorValue('te-game-format') : 'legs',
        ...(editorCities.length ? { editorCities } : {}),
        editorGender: gender === 'all' ? null : gender,
        editorFieldSize, editorMatchFormat, editorRequiredCardId, rankingOverride: tournamentEditorElement('te-ranking').checked, editorPrizes,
        editorCycle: cycle === 'auto' ? null : cycle, editorTourName: cycle === 'custom' ? customTour : null };
    if (values.rankingOverride && (tournamentEditorCreating || tournamentEditorSelected?.isEditorTournament)
        && tournamentEditorElement('te-prize-ranking-mode')?.value === 'selected') {
        const fields = tournamentEditorElement('te-prize-ranking-choices');
        values.editorPrizeRankings = [...fields.querySelectorAll('input:checked')].map(input => input.value);
        if (!values.editorPrizeRankings.length || !values.editorPrizeRankings.every(isTournamentEditorPrizeRankingId)) {
            throw new Error((TOURNAMENT_EDITOR_RANKING_COPY[currentLang] || TOURNAMENT_EDITOR_RANKING_COPY.en)[3]);
        }
    }
    if (typeof isWorldYouthTournament === 'function' && isWorldYouthTournament(tournamentEditorSelected)) values.rankingOverride = false;
    if(typeof isWomensSeriesTournament==='function'&&isWomensSeriesTournament(tournamentEditorSelected)){
        values.rankingOverride=false;values.format='legs';values.editorGender='female';values.editorMatchFormat=null;
    }
    const teamData = typeof getTournamentTeamEditorFormData === 'function'
        ? getTournamentTeamEditorFormData(editorFieldSize) : { editorTeamMode: null, editorTeamEntries: null };
    Object.assign(values, teamData);
    if (typeof getEditorStructureFormData === 'function') Object.assign(values, getEditorStructureFormData(values));
    values.editorQualification = teamData.editorTeamMode
        || typeof hasCareerTourEntryOverride === 'function' && hasCareerTourEntryOverride({ ...tournamentEditorSelected, ...values })
        ? null : getTournamentEditorQualificationFormData(values);
    if (typeof isEditorSeasonLeague === 'function' && isEditorSeasonLeague(values) && !values.editorQualification)
        values.editorQualification = { mode: 'custom', kind: 'main', card: 'all', minAge: 0, maxAge: 0, countries: [], routes: [{ source: 'oom', places: editorFieldSize }] };
    values.editorNativeRoutes = typeof getTournamentEditorNativeRoutesFormData === 'function'
        ? getTournamentEditorNativeRoutesFormData(values) : null;
    if (typeof validateEditorLeagueEvent === 'function') validateEditorLeagueEvent({ ...values, isEditorTournament: tournamentEditorCreating || tournamentEditorSelected?.isEditorTournament });
    return values;
}
async function persistTournamentEditorChange(successMessage) {
    const saved = typeof saveGame !== 'function' || await saveGame(true, { immediate: true });
    setTournamentEditorStatus(saved === false ? trTournamentEditor('saveFailed') : successMessage, saved === false);
}
async function saveTournamentEditor(event) {
    event?.preventDefault();
    if (tournamentEditorSelected && isTournamentEditorActive(tournamentEditorSelected)) {
        setTournamentEditorStatus(trTournamentEditor('inUse'), true); return false;
    }
    let values;
    try { values = getTournamentEditorFormData(); }
    catch (error) { setTournamentEditorStatus(error.message, true); return false; }
    const creating = tournamentEditorCreating;
    const tournament = creating ? { completed: false, historyLogs: '', isEditorTournament: true,
        isCustomTournament: true, sourceName: values.name } : tournamentEditorSelected;
    if (!tournament) return false;
    if (!creating && values.country !== tournament.country && !tournament.completed
        && typeof isContinentalTourTournament === 'function' && isContinentalTourTournament(tournament)
        && tournamentDatabase.some(candidate => candidate.specialType === 'continentalQualifier'
            && candidate.qualifierPath === 'host' && candidate.completed
            && [tournament.name, tournament.sourceName].filter(Boolean).includes(candidate.qualifierFor))) {
        setTournamentEditorStatus(trTournamentEditor('completedRules'), true); return false;
    }
    let qualificationUpdates;
    try { qualificationUpdates = prepareTournamentEditorQualificationUpdate(tournament, values); }
    catch (error) { setTournamentEditorStatus(error.message, true); return false; }
    const previousName = tournament.name;
    const previousCountry = tournament.country;
    const previousCity = tournament.city;
    if (!creating && !tournament.sourceName) tournament.sourceName = tournament.name;
    Object.assign(tournament, values, { editorModified: true });
    if (!values.endYearOffset) delete tournament.endYearOffset;
    if (!values.editorPrizeRankings) delete tournament.editorPrizeRankings;
    if (tournament.isEditorTournament === true) {
        if (values.editorTeamMode) tournament.isDoubles = true;
        else delete tournament.isDoubles;
    }
    if (!values.editorCycle) delete tournament.editorCycle;
    if (!values.editorTourName) delete tournament.editorTourName;
    if (!values.editorQualification) delete tournament.editorQualification;
    if (!values.editorNativeRoutes) delete tournament.editorNativeRoutes;
    if (!values.editorGender) delete tournament.editorGender;
    if (!values.editorCities?.length) delete tournament.editorCities;
    if (!values.editorInvitations) delete tournament.editorInvitations;
    if (!values.editorStructure) delete tournament.editorStructure;
    if (!values.editorTeamMode) { delete tournament.editorTeamMode; delete tournament.editorTeamEntries; delete tournament.editorTeamState; }
    if (isTournamentEditorQualifier(tournament)) tournament.qualifierFor = getTournamentEditorLinkedMain(tournament)?.name;
    else if (qualificationUpdates.length) delete tournament.qualifierFor;
    qualificationUpdates.forEach(({ main, rules }) => { main.editorQualification = rules; main.editorModified = true; });
    if (previousName) tournamentDatabase.forEach(candidate => {
        if (candidate.qualifierFor === previousName) candidate.qualifierFor = tournament.name;
    });
    if (typeof isContinentalTourTournament === 'function' && isContinentalTourTournament(tournament)) {
        if (previousCountry !== tournament.country) {
            const host = tournament.continentalQualification?.paths?.host;
            if (host) {
                host.participantIds = [];
                host.qualifiedPlayerIds = [];
                host.initialized = false;
                host.completed = false;
                delete host.editorNativeOriginalQualifiedPlayerIds;
                if (typeof refreshContinentalQualificationAggregate === 'function') {
                    refreshContinentalQualificationAggregate(tournament.continentalQualification);
                }
            }
        }
        tournamentDatabase.filter(candidate => candidate.specialType === 'continentalQualifier'
            && candidate.qualifierPath === 'host'
            && [tournament.name, tournament.sourceName].filter(Boolean).includes(candidate.qualifierFor)).forEach(candidate => {
            candidate.country = tournament.country;
            if (candidate.city === previousCity) candidate.city = tournament.city;
        });
    }
    if (!values.editorMatchFormat) delete tournament.editorMatchFormat;
    if (!values.editorRequiredCardId) delete tournament.editorRequiredCardId;
    if (values.endMonth === values.month) delete tournament.endMonth;
    if (values.endDay === values.day && !Object.hasOwn(tournament, 'endMonth')) delete tournament.endDay;
    if (creating) tournamentDatabase.push(tournament);
    if (typeof rebuildEditorLeagueCalendar === 'function') rebuildEditorLeagueCalendar(tournament);
    if (typeof getCareerEditorTour === 'function') { const tour = getCareerEditorTour(tournament); if (tour) tour.removed = false; }
    tournamentEditorSelected = tournament;
    tournamentEditorCreating = false;
    populateTournamentEditorQualification(tournament);
    if (typeof populateEditorStructureForm === 'function') populateEditorStructureForm(tournament);
    refreshTournamentEditorFormText();
    updateTournamentEditorCycleFields();
    updateTournamentEditorMatchFields();
    renderTournamentEditorList();
    await persistTournamentEditorChange(trTournamentEditor(creating ? 'created' : 'saved', { name: tournament.name }));
    return true;
}
async function deleteTournamentEditorCandidate() {
    const tournament = tournamentEditorSelected;
    if (!tournament) return false;
    if (isTournamentEditorActive(tournament)) { setTournamentEditorStatus(trTournamentEditor('inUse'), true); return false; }
    const linkedNames = new Set([tournament.name, tournament.sourceName].filter(name => typeof name === 'string' && name.trim()));
    const dependents = tournamentDatabase.filter(candidate => candidate !== tournament
        && typeof candidate.qualifierFor === 'string' && candidate.qualifierFor.trim()
        && linkedNames.has(candidate.qualifierFor));
    if (dependents.some(isTournamentEditorActive)) { setTournamentEditorStatus(trTournamentEditor('inUse'), true); return false; }
    if (!confirm(trTournamentEditor('deleteConfirm', { name: tournament.name, count: dependents.length }))) return false;
    const removed = [tournament, ...dependents, ...tournamentDatabase.filter(event => event.editorLeagueParentKey === tournamentEditorKey(tournament))];
    const remaining = tournamentDatabase.filter(event => !removed.includes(event));
    try { remaining.filter(event => event.editorNativeRoutes?.length
        || event.editorQualification?.routes.some(route => route.source === 'tourRanking'))
        .forEach(event => validateTournamentEditorEventTourLinks(event, remaining)); }
    catch (error) { setTournamentEditorStatus(error.message, true); return false; }
    if (isTournamentEditorQualifier(tournament)) {
        const main = getTournamentEditorLinkedMain(tournament);
        if (main && (isTournamentEditorActive(main) || main.completed)) {
            setTournamentEditorStatus(trTournamentEditor('inUse'), true); return false;
        }
        if (main && hasTournamentEditorQualification(main)) {
            const key = tournamentEditorKey(tournament);
            const freed = main.editorQualification.routes.filter(route => route.source === 'qualifier' && route.qualifierKey === key)
                .reduce((sum, route) => sum + route.places, 0);
            main.editorQualification.routes = main.editorQualification.routes.filter(route => route.qualifierKey !== key);
            const direct = main.editorQualification.routes.find(route => route.source !== 'qualifier' && !route.seeded);
            if (direct) direct.places += freed;
            else if (freed) main.editorQualification.routes.unshift({ source: 'oom', places: freed });
            main.editorModified = true;
        }
    }
    if (typeof player !== 'undefined' && player) {
        const deletedKeys = new Set(Array.isArray(player.tournamentEditorDeletedKeys) ? player.tournamentEditorDeletedKeys : []);
        removed.forEach(candidate => deletedKeys.add(tournamentEditorKey(candidate)));
        player.tournamentEditorDeletedKeys = [...deletedKeys];
    }
    removed.forEach(candidate => {
        const index = tournamentDatabase.indexOf(candidate);
        if (index >= 0) tournamentDatabase.splice(index, 1);
    });
    tournamentEditorSelected = null;
    if (tournamentDatabase.length) populateTournamentEditorForm(tournamentDatabase[0]);
    else startAddingTournament();
    await persistTournamentEditorChange(trTournamentEditor('deleted', { name: tournament.name }));
    return true;
}

async function cancelTournamentEditorEdition() {
    const tournament = tournamentEditorSelected;
    if (!tournament || !isTournamentEditorActive(tournament)) return false;
    if ((typeof currentMatch !== 'undefined' && currentMatch)
        || (typeof isTournamentSimulationBusy === 'function' && isTournamentSimulationBusy())
        || (typeof isTournamentSimulationSaveSafe === 'function' && !isTournamentSimulationSaveSafe())) {
        setTournamentEditorStatus(trTournamentEditor('cancelBlocked'), true);
        return false;
    }
    if (!confirm(trTournamentEditor('cancelConfirm', { name: tournament.name }))) return false;
    if (typeof isEditorSeasonLeague === 'function' && isEditorSeasonLeague(tournament)) {
        cancelEditorSeasonLeague(tournament);
        refreshTournamentEditorFormText(); renderTournamentEditorList();
        await persistTournamentEditorChange(trTournamentEditor('cancelled', { name: tournament.name }));
        return true;
    }

    // Preserve played rounds and all earlier career progress. Do not simulate,
    // pay further prizes, archive finalists or award qualification places.
    const event = activeTournament;
    if (typeof hasTournamentMatchHistory === 'function' && hasTournamentMatchHistory(tournamentMatchHistory)) {
        event.matchHistory = tournamentMatchHistory;
        event.historyLogs = '';
    } else if (typeof lastTournamentResults === 'string') event.historyLogs = lastTournamentResults;
    event.completed = true;
    event.editorCancelledYear = currentDate.getFullYear();
    if (typeof finishTournamentFinances === 'function') finishTournamentFinances(event);
    if (isTournamentEditorQualifier(event)) {
        event.editorQualifierResults = { year: currentDate.getFullYear(), playerKeys: [] };
    }
    if (event !== tournament) Object.assign(tournament, event);
    activeTournament = null;
    tournamentBracket = [];
    tournamentRound = 32;
    tournamentMatchHistory = null;
    lastTournamentResults = '';
    currentRoundHTML = '';
    isSkippingTournament = false;
    for (const id of ['bracket-modal', 'results-modal', 'tile-tournament']) {
        const node = tournamentEditorElement(id);
        if (node) node.style.display = 'none';
    }
    if (typeof updateHub === 'function') updateHub();
    refreshTournamentEditorFormText();
    renderTournamentEditorList();
    await persistTournamentEditorChange(trTournamentEditor('cancelled', { name: tournament.name }));
    return true;
}

// Qualification labels are loaded by the following script before the editor opens.
