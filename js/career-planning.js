// Podgląd nie wywołuje ensure*Field ani symulacji: nie utrwala przyszłych obsad.
const CAREER_PLANNING_TEXT = {
    title: ['Kwalifikacje i OOM', 'Qualification & OOM', 'Qualifikation & OOM', 'Kwalificatie & OOM'],
    tile: ['Sprawdź awans i pieniądze do obrony.', 'Track qualification and money to defend.', 'Qualifikation und zu verteidigendes Preisgeld.', 'Volg kwalificatie en te verdedigen prijzengeld.'],
    qualification: ['Podgląd kwalifikacji', 'Qualification preview', 'Qualifikationsvorschau', 'Kwalificatieoverzicht'],
    defence: ['Pieniądze do obrony', 'Money to defend', 'Preisgeld verteidigen', 'Prijzengeld verdedigen'],
    tournament: ['Turniej', 'Tournament', 'Turnier', 'Toernooi'],
    back: ['Wróć do menu', 'Back to menu', 'Zurück zum Menü', 'Terug naar menu'],
    asOf: ['Stan na {date}', 'As of {date}', 'Stand: {date}', 'Stand op {date}'],
    eventDate: ['Początek turnieju: {date}', 'Tournament starts: {date}', 'Turnierbeginn: {date}', 'Toernooistart: {date}'],
    notice: ['Prognoza według dzisiejszych rankingów. Obsada może się zmienić do rozpoczęcia turnieju lub kwalifikacji. Podgląd nie rozgrywa kwalifikatorów.', 'Projection based on today’s rankings. The field can change until the tournament or qualifiers start. Viewing this screen does not run qualifiers.', 'Prognose nach heutigen Ranglisten. Das Feld kann sich bis zum Turnier- oder Qualifikationsbeginn ändern. Diese Vorschau spielt keine Qualifikation aus.', 'Prognose op basis van de huidige ranglijsten. Het veld kan veranderen tot het toernooi of de kwalificatie start. Dit overzicht speelt geen kwalificaties.'],
    in: ['Obecnie wchodzisz', 'Currently in the field', 'Aktuell im Teilnehmerfeld', 'Momenteel geplaatst'],
    confirmed: ['Masz zapewniony awans', 'Qualification secured', 'Qualifikation gesichert', 'Kwalificatie verzekerd'],
    pending: ['Awans przez kwalifikator', 'Qualifier still required', 'Qualifikation noch nötig', 'Kwalificatie nog nodig'],
    out: ['Obecnie poza stawką', 'Currently outside the field', 'Aktuell nicht im Feld', 'Momenteel buiten het veld'],
    pendingReason: ['Możesz walczyć o miejsce przez: {route}. Wynik nie jest jeszcze rozstrzygnięty.', 'You can compete for a place via: {route}. The result is not yet decided.', 'Du kannst dich über {route} qualifizieren. Das Ergebnis steht noch nicht fest.', 'Je kunt een plaats verdienen via: {route}. De uitslag staat nog niet vast.'],
    outReason: ['Nie zajmujesz obecnie miejsca w żadnej ścieżce awansu. Sprawdź poniżej zasady i obsadę każdej puli.', 'You do not currently hold a place through any qualification route. Check the rules and fields below.', 'Du hast aktuell keinen Platz über einen Qualifikationsweg. Regeln und Teilnehmer stehen unten.', 'Je hebt momenteel geen plaats via een kwalificatieroute. Bekijk hieronder de regels en deelnemers.'],
    field: ['Obsadzone lub przewidywane miejsca: {count}/{total}', 'Confirmed or projected places: {count}/{total}', 'Bestätigte oder prognostizierte Plätze: {count}/{total}', 'Bevestigde of verwachte plaatsen: {count}/{total}'],
    placesPending: ['Pozostałe miejsca rozstrzygną kwalifikacje.', 'Remaining places will be decided by qualifiers.', 'Die übrigen Plätze werden in Qualifikationen vergeben.', 'De overige plaatsen worden via kwalificaties bepaald.'],
    emptyGroup: ['Brak zakwalifikowanych zawodników w tej puli.', 'No qualified players in this group.', 'Keine qualifizierten Spieler in dieser Gruppe.', 'Geen gekwalificeerde spelers in deze groep.'],
    noEvents: ['Brak nadchodzących turniejów objętych podglądem w tym sezonie.', 'No upcoming previewed tournaments this season.', 'Keine anstehenden Turniere mit Vorschau in dieser Saison.', 'Geen komende toernooien met een overzicht dit seizoen.'],
    noPlayer: ['Najpierw rozpocznij karierę.', 'Start a career first.', 'Starte zuerst eine Karriere.', 'Start eerst een carrière.'],
    draw: ['Ustalona obsada turnieju', 'Confirmed tournament field', 'Festgelegtes Teilnehmerfeld', 'Vastgesteld deelnemersveld'],
    oomTop80: ['Top 80 OOM', 'Top 80 OOM', 'Top 80 OOM', 'Top 80 OOM'],
    oom16: ['Top 16 OOM', 'Top 16 OOM', 'Top 16 OOM', 'Top 16 OOM'],
    pt16: ['16 kolejnych z ProTour OOM', 'Next 16 from ProTour OOM', 'Nächste 16 der ProTour OOM', 'Volgende 16 uit ProTour OOM'],
    pc64: ['Top 64 Players Championship OOM', 'Top 64 Players Championship OOM', 'Top 64 Players Championship OOM', 'Top 64 Players Championship OOM'],
    et32: ['Top 32 European Tour OOM', 'Top 32 European Tour OOM', 'Top 32 European Tour OOM', 'Top 32 European Tour OOM'],
    card128: ['Posiadacze karty PDC według OOM', 'PDC Tour Card holders by OOM', 'PDC-Tour-Card-Inhaber nach OOM', 'PDC Tour Card-houders volgens OOM'],
    ukOpenOom1To32: ['Kartowicze 1–32 OOM — start od Last 64', 'Tour Card holders ranked 1–32 — enter at Last 64', 'Tour-Card-Inhaber 1–32 OOM — Einstieg bei Last 64', 'Tour Card-houders 1–32 OOM — instroom bij Last 64'],
    ukOpenOom33To64: ['Kartowicze 33–64 OOM — start od Last 96', 'Tour Card holders ranked 33–64 — enter at Last 96', 'Tour-Card-Inhaber 33–64 OOM — Einstieg bei Last 96', 'Tour Card-houders 33–64 OOM — instroom bij Last 96'],
    ukOpenOom65To96: ['Kartowicze 65–96 OOM — start od Last 128', 'Tour Card holders ranked 65–96 — enter at Last 128', 'Tour-Card-Inhaber 65–96 OOM — Einstieg bei Last 128', 'Tour Card-houders 65–96 OOM — instroom bij Last 128'],
    ukOpenOom97To128: ['Kartowicze 97–128 OOM — start od Last 160', 'Tour Card holders ranked 97–128 — enter at Last 160', 'Tour-Card-Inhaber 97–128 OOM — Einstieg bei Last 160', 'Tour Card-houders 97–128 OOM — instroom bij Last 160'],
    ukOpenChallenge16: ['TOP 16 Rising Stars bez karty — start od Last 160', 'Rising Stars Top 16 without Tour Cards — enter at Last 160', 'Top 16 Rising Stars ohne Tour Card — Einstieg bei Last 160', 'Top 16 Rising Stars zonder Tour Card — instroom bij Last 160'],
    ukOpenDevelopment16: ['TOP 16 Future Champions bez karty — start od Last 160', 'Future Champions Top 16 without Tour Cards — enter at Last 160', 'Top 16 Future Champions ohne Tour Card — Einstieg bei Last 160', 'Top 16 Future Champions zonder Tour Card — instroom bij Last 160'],
    ukOpenNote: ['UK Open obejmuje 128 posiadaczy kart PDC według ich kolejności w OOM oraz po 16 najwyżej sklasyfikowanych graczy bez karty z Rising Stars i Future Champions. Zawodnik spełniający obie ścieżki zajmuje jedno miejsce, a druga tabela przekazuje miejsce kolejnej uprawnionej osobie.', 'The UK Open field contains 128 Tour Card holders in OOM order plus the highest-ranked 16 non-card players from both Rising Stars and Future Champions. A player qualifying through both routes takes one place and the second ranking passes its place to the next eligible player.', 'Das UK-Open-Feld umfasst 128 Tour-Card-Inhaber nach OOM sowie je 16 bestplatzierte Spieler ohne Karte aus Rising Stars und Future Champions. Wer beide Wege erfüllt, belegt nur einen Platz; die zweite Rangliste rückt nach.', 'Het UK Open-veld bestaat uit 128 Tour Card-houders volgens de OOM plus de beste 16 spelers zonder kaart uit zowel Rising Stars als Future Champions. Wie via beide routes kwalificeert, bezet één plek; de andere ranglijst schuift door.'],
    ukOpenPreviousSeasonNote: ['Od 2027 po 16 miejsc z każdego cyklu pobocznego przypada graczom bez karty według końcowych klasyfikacji poprzedniego sezonu. Podwójny awans zwalnia miejsce dla kolejnego uprawnionego zawodnika.', 'From 2027, each secondary-tour route uses the previous season’s final standings for 16 non-card places. A duplicate qualifier passes a place to the next eligible player.', 'Ab 2027 zählen für je 16 Plätze ohne Tour Card die Abschlusstabellen der beiden Nebenserien aus der Vorsaison. Bei doppelter Qualifikation rückt der nächste berechtigte Spieler nach.', 'Vanaf 2027 tellen de eindstanden van het vorige seizoen voor 16 plekken zonder Tour Card per neventour. Bij dubbele kwalificatie schuift een plek door naar de volgende speelgerechtigde speler.'],
    reserves: ['Uzupełnienie: zawodnicy bez karty według OOM', 'Reserves: non-card players by OOM', 'Nachrücker ohne Tour Card nach OOM', 'Reserves zonder Tour Card volgens OOM'],
    etReserves: ['Lista rezerwowa European Tour', 'European Tour reserve list', 'European-Tour-Nachrückerliste', 'European Tour-reservelijst'],
    etReserveButton: ['Lista rezerwowa', 'Reserve list', 'Nachrückerliste', 'Reservelijst'],
    etReservePending: ['Lista pojawi się po kwalifikacjach kartowiczów.', 'The list will be available after the Tour Card qualifier.', 'Die Liste ist nach der Tour-Card-Qualifikation verfügbar.', 'De lijst is beschikbaar na de Tour Card-kwalificatie.'],
    etReserveClose: ['Zamknij', 'Close', 'Schließen', 'Sluiten'],
    reserve: ['Jesteś na liście rezerwowej', 'You are on the reserve list', 'Du stehst auf der Nachrückerliste', 'Je staat op de reservelijst'],
    reserveReason: ['Pozycja na liście: {position}. Czekasz na wycofanie zakwalifikowanego zawodnika.', 'Reserve position: {position}. You are waiting for a qualified player to withdraw.', 'Listenplatz: {position}. Du wartest auf die Absage eines qualifizierten Spielers.', 'Reservepositie: {position}. Je wacht tot een geplaatste speler zich terugtrekt.'],
    etReserveNote: ['Przegrani finałów kwalifikacji kartowiczów, według OOM z końca kwalifikatora. Przed losowaniem miejsce rozstawionego przejmuje najwyżej notowany pozostały uczestnik, a rezerwowy wchodzi do pierwszej rundy. Po losowaniu zachowuje rundę zwolnionego miejsca. Brak zapisanych wyników finałów oznacza brak rezerwowych.', 'Tour Card qualifier final-round losers, ordered by OOM at qualifier completion. Before the draw, the highest-ranked remaining entrant takes a vacant seed and the reserve starts in round one. After the draw, the vacant slot retains its entry round. Without recorded final results there are no reserves.', 'Verlierer der letzten Tour-Card-Qualifikationsrunde nach OOM bei Qualifikationsende. Vor der Auslosung rückt der bestplatzierte übrige Teilnehmer in die Setzliste auf; der Nachrücker beginnt in Runde eins. Nach der Auslosung bleibt die Einstiegsrunde des freien Platzes bestehen. Ohne gespeicherte Finalergebnisse gibt es keine Nachrücker.', 'Verliezers van de laatste Tour Card-kwalificatieronde, op OOM bij afloop. Voor de loting neemt de hoogst geklasseerde overgebleven deelnemer de vrije geplaatste positie over; de reserve begint in ronde één. Na de loting behoudt de vrije plaats zijn instapronde. Zonder opgeslagen finaleresultaten zijn er geen reserves.'],
    etReserveEmpty: ['Brak dostępnych rezerwowych.', 'No available reserves.', 'Keine verfügbaren Nachrücker.', 'Geen beschikbare reserves.'],
    etWithdrawals: ['Wycofania i zastępstwa', 'Withdrawals and replacements', 'Absagen und Nachrücker', 'Terugtrekkingen en vervangers'],
    etReplacement: ['{replacement} za {withdrawn} · od rundy {round}', '{replacement} replaces {withdrawn} · enters round {round}', '{replacement} ersetzt {withdrawn} · ab Runde {round}', '{replacement} vervangt {withdrawn} · vanaf ronde {round}'],
    etVacancy: ['Wolny los', 'Bye', 'Freilos', 'Bye'],
    women: ['4 kobiety spoza Top 80 OOM', '4 women outside the OOM Top 80', '4 Frauen außerhalb der OOM-Top-80', '4 vrouwen buiten de OOM Top 80'],
    youth16to18: ['1 zawodnik w wieku 16–18 lat', '1 player aged 16–18', '1 Spieler im Alter von 16–18', '1 speler van 16–18 jaar'],
    developmentTop3: ['TOP 3 PDC Development Tour', 'PDC Development Tour Top 3', 'Top 3 der PDC Development Tour', 'Top 3 PDC Development Tour'],
    challengeTop3: ['TOP 3 PDC Challenge Tour', 'PDC Challenge Tour Top 3', 'Top 3 der PDC Challenge Tour', 'Top 3 PDC Challenge Tour'],
    africaExtra: ['Dodatkowe miejsce dla Afryki', 'Additional African place', 'Zusätzlicher Startplatz für Afrika', 'Extra plaats voor Afrika'],
    newZealand: ['Dodatkowe miejsce dla Nowej Zelandii', 'Additional New Zealand place', 'Zusätzlicher Startplatz für Neuseeland', 'Extra plaats voor Nieuw-Zeeland'],
    oom81to128: ['4 kolejnych z miejsc 81–128 OOM', 'Next 4 from OOM positions 81–128', 'Nächste 4 der OOM-Plätze 81–128', 'Volgende 4 van OOM-plaatsen 81–128'],
    oomFallback: ['Uzupełnienie brakujących miejsc według OOM', 'Unfilled places allocated by OOM', 'Auffüllen freier Plätze nach OOM', 'Open plaatsen aangevuld volgens OOM'],
    worldsNote: ['Top 80 wchodzi bezpośrednio. TOP 3 Development Tour i Challenge Tour schodzi w dół własnej tabeli, gdy ktoś ma już awans. Pozostałe pule regionalne również pomijają zakwalifikowanych; braki uzupełnia OOM.', 'The Top 80 qualify directly. Development Tour and Challenge Tour Top 3 places pass down their own rankings when a player has already qualified. Regional routes also skip qualified players; missing places are filled by the OOM.', 'Die Top 80 qualifizieren sich direkt. Die Top-3-Plätze der Development Tour und Challenge Tour rücken in der jeweiligen Rangliste nach, wenn ein Spieler bereits qualifiziert ist. Auch regionale Wege überspringen Qualifizierte; freie Plätze werden nach OOM aufgefüllt.', 'De Top 80 plaatst zich rechtstreeks. De Top 3-plaatsen van de Development Tour en Challenge Tour schuiven door in hun eigen ranking wanneer een speler al geplaatst is. Regionale routes slaan geplaatste spelers eveneens over; open plaatsen worden via de OOM aangevuld.'],
    card: ['Kwalifikator posiadaczy karty PDC', 'PDC Tour Card qualifier', 'PDC-Tour-Card-Qualifikation', 'PDC Tour Card-kwalificatie'],
    host: ['Kwalifikator gospodarzy bez karty', 'Host-nation qualifier without Tour Cards', 'Gastgeberqualifikation ohne Tour Card', 'Gastlandkwalificatie zonder Tour Card'],
    nordicBaltic: ['Kwalifikator nordycko-bałtycki bez karty', 'Nordic & Baltic non-card qualifier', 'Nordisch-baltische Qualifikation ohne Tour Card', 'Noords-Baltische kwalificatie zonder Tour Card'],
    eastEurope: ['Kwalifikator Europy Wschodniej bez karty', 'Eastern Europe non-card qualifier', 'Osteuropa-Qualifikation ohne Tour Card', 'Oost-Europese kwalificatie zonder Tour Card'],
    continentalNote: ['Bezpośredni awans: 16 z OOM i 16 kolejnych z ProTour, wyłącznie z kartą PDC. Pozostałe 16 miejsc pochodzi z czterech kwalifikatorów.', 'Direct places: 16 OOM and the next 16 ProTour players, all with Tour Cards. Four qualifiers award the remaining 16 places.', 'Direktplätze: 16 OOM und die nächsten 16 ProTour-Spieler, alle mit Tour Card. Vier Qualifikationen vergeben die übrigen 16 Plätze.', 'Direct: 16 OOM-spelers en de volgende 16 ProTour-spelers, allemaal met Tour Card. Vier kwalificaties verdelen de overige 16 plaatsen.'],
    automatic: ['Zapisana pula 40 miejsc bezpośrednich', 'Saved pool of 40 direct places', 'Gespeicherter Pool mit 40 Direktplätzen', 'Opgeslagen groep van 40 rechtstreekse plaatsen'],
    slamTelevisedFinalists: ['Finaliści turniejów telewizyjnych (maks. 24)', 'Televised-event finalists (max. 24)', 'Finalisten der TV-Turniere (max. 24)', 'Finalisten van tv-toernooien (max. 24)'],
    slamYouth2025: ['Finaliści młodzieżowych MŚ 2025', '2025 World Youth Championship finalists', 'Finalisten der Jugend-WM 2025', 'Finalisten jeugd-WK 2025'],
    slamYouth: ['Najwyżej sklasyfikowany zawodnik U21', 'Highest-ranked U21 player', 'Bestplatzierter U21-Spieler', 'Hoogst geklasseerde U21-speler'],
    slamChallenge: ['Lider PDC Challenge Tour', 'PDC Challenge Tour leader', 'Führender der PDC Challenge Tour', 'Leider PDC Challenge Tour'],
    slamDevelopment: ['Lider PDC Development Tour', 'PDC Development Tour leader', 'Führender der PDC Development Tour', 'Leider PDC Development Tour'],
    slamWomen: ['Dwie najwyżej sklasyfikowane kobiety', 'Two highest-ranked women', 'Zwei bestplatzierte Frauen', 'Twee hoogst geklasseerde vrouwen'],
    slamAsia: ['Najwyżej sklasyfikowany zawodnik z Azji', 'Highest-ranked Asian player', 'Bestplatzierter Spieler aus Asien', 'Hoogst geklasseerde Aziatische speler'],
    slamNorthAmerica: ['Najwyżej sklasyfikowany zawodnik z Ameryki Północnej', 'Highest-ranked North American player', 'Bestplatzierter Spieler aus Nordamerika', 'Hoogst geklasseerde Noord-Amerikaanse speler'],
    slamNordicBaltic: ['Najwyżej sklasyfikowany zawodnik nordycko-bałtycki', 'Highest-ranked Nordic & Baltic player', 'Bestplatzierter nordisch-baltischer Spieler', 'Hoogst geklasseerde Noordse/Baltische speler'],
    slamAnz: ['Najwyżej sklasyfikowany zawodnik z Australii lub Nowej Zelandii', 'Highest-ranked Australian or New Zealand player', 'Bestplatzierter Spieler aus Australien oder Neuseeland', 'Hoogst geklasseerde speler uit Australië of Nieuw-Zeeland'],
    slamEuropeanTourWinners: ['Uzupełnienie: zwycięzcy European Tour', 'Top-up: European Tour winners', 'Auffüllung: European-Tour-Sieger', 'Aanvulling: winnaars European Tour'],
    slamPlayersChampionshipWinners: ['Uzupełnienie: zwycięzcy Players Championship', 'Top-up: Players Championship winners', 'Auffüllung: Players-Championship-Sieger', 'Aanvulling: winnaars Players Championship'],
    slamFallback: ['Awaryjne uzupełnienie według OOM', 'Fallback allocation by OOM', 'Ersatzweise Auffüllung nach OOM', 'Noodaanvulling volgens OOM'],
    slamNote: ['Grand Slam ma 40 miejsc bezpośrednich i 8 z kwalifikatora kartowiczów. Powtarzający się zawodnik zajmuje tylko jedno miejsce. Braki uzupełniają najpierw zwycięzcy European Tour, potem Players Championship; przy równej liczbie zwycięstw decyduje OOM.', 'The Grand Slam has 40 direct places and 8 from the Tour Card Holder Qualifier. A duplicate player occupies only one place. European Tour winners fill gaps first, followed by Players Championship winners; OOM breaks ties in win counts.', 'Der Grand Slam hat 40 Direktplätze und 8 Plätze aus der Tour-Card-Qualifikation. Doppelt qualifizierte Spieler belegen nur einen Platz. Zuerst rücken European-Tour-Sieger nach, dann Players-Championship-Sieger; bei gleicher Siegzahl entscheidet die OOM.', 'De Grand Slam heeft 40 rechtstreekse plaatsen en 8 via de Tour Card Holder Qualifier. Een dubbele speler bezet maar één plaats. Eerst vullen winnaars van de European Tour aan, daarna winnaars van Players Championship; bij een gelijk aantal zeges beslist de OOM.'],
    crownOom24: ['Top 24 OOM — awans bezpośredni', 'Top 24 OOM — direct qualification', 'Top 24 OOM — direkte Qualifikation', 'Top 24 OOM — directe plaatsing'],
    crownQualifier: ['Kwalifikacje: 8 miejsc', 'Qualifier: 8 places', 'Qualifikation: 8 Plätze', 'Kwalificatie: 8 plaatsen'],
    crownMastersNote: ['Top 24 OOM awansuje bezpośrednio. Pozostali kartowicze i uprawnieni liderzy poprzedniego sezonu z cykli pobocznych grają o osiem miejsc. 32 rozstawionych uczestników eliminacji czeka w Last 64 na 32 zwycięzców grup.', 'The OOM Top 24 qualify directly. Other card holders and eligible leaders of the previous season’s secondary tours compete for eight places. The 32 preliminary seeds meet 32 group winners in the Last 64.', 'Die Top 24 der OOM sind direkt qualifiziert. Die übrigen Karteninhaber und berechtigten Spieler aus den Nebenserien der Vorsaison spielen um acht Plätze. Die 32 Gesetzten treffen in der Runde der letzten 64 auf die 32 Gruppensieger.', 'De Top 24 van de OOM plaatst zich direct. De overige kaarthouders en speelgerechtigde leiders van de neventours van vorig seizoen spelen om acht plekken. De 32 geplaatste spelers treffen de 32 groepswinnaars in de laatste 64.'],
    ws24: ['Top 24 World Series (braki uzupełnia OOM)', 'Top 24 World Series (gaps filled by OOM)', 'Top 24 World Series (freie Plätze nach OOM)', 'Top 24 World Series (aangevuld via OOM)'],
    wsOom4: ['4 kolejnych według OOM', 'Next 4 by OOM', 'Nächste 4 nach OOM', 'Volgende 4 volgens OOM'],
    region: ['Pula regionalna: {region}', 'Regional route: {region}', 'Regionaler Weg: {region}', 'Regionale route: {region}'],
    asia: ['Azja — pozostali zawodnicy', 'Asia — remaining players', 'Asien — übrige Spieler', 'Azië — overige spelers'],
    belgiumNetherlands: ['Belgia i Holandia', 'Belgium & Netherlands', 'Belgien & Niederlande', 'België & Nederland'],
    mediterranean: ['Kraje śródziemnomorskie', 'Mediterranean countries', 'Mittelmeerländer', 'Mediterrane landen'],
    southEastEurope: ['Europa Południowo-Wschodnia', 'South-Eastern Europe', 'Südosteuropa', 'Zuidoost-Europa'],
    dach: ['Niemcy, Austria, Szwajcaria', 'Germany, Austria, Switzerland', 'Deutschland, Österreich, Schweiz', 'Duitsland, Oostenrijk, Zwitserland'],
    ukIreland: ['UK i Irlandia', 'UK & Ireland', 'UK & Irland', 'VK & Ierland'],
    northAmerica: ['Ameryka Północna', 'North America', 'Nordamerika', 'Noord-Amerika'],
    caribbeanSouthAmerica: ['Karaiby i Ameryka Południowa', 'Caribbean & South America', 'Karibik & Südamerika', 'Cariben & Zuid-Amerika'],
    scandinaviaBaltic: ['Skandynawia i kraje bałtyckie', 'Scandinavia & Baltic countries', 'Skandinavien & Baltikum', 'Scandinavië & Baltische landen'],
    oceania: ['Oceania', 'Oceania', 'Ozeanien', 'Oceanië'],
    africa: ['Afryka', 'Africa', 'Afrika', 'Afrika'],
    total: ['Aktualny główny OOM', 'Current main OOM', 'Aktuelle Haupt-OOM', 'Huidige hoofd-OOM'],
    days: ['Najbliższe {days} dni', 'Next {days} days', 'Nächste {days} Tage', 'Komende {days} dagen'],
    expires: ['Wypada z OOM', 'Expires from OOM', 'Verfällt aus der OOM', 'Vervalt uit OOM'],
    remaining: ['Pozostanie: {money}', 'Remaining: {money}', 'Verbleibend: {money}', 'Resterend: {money}'],
    projectedRank: ['Prognozowane miejsce: #{rank}', 'Projected position: #{rank}', 'Prognostizierter Rang: #{rank}', 'Verwachte positie: #{rank}'],
    forecastNote: ['Prognoza bez nowych nagród u wszystkich zawodników. Wygasają tylko pieniądze rankingowe — budżet pozostaje bez zmian.', 'Projection with no new prizes for any player. Only ranking money expires; your wallet is unchanged.', 'Prognose ohne neue Preisgelder für alle Spieler. Nur Ranglistenpreisgeld verfällt; dein Budget bleibt unverändert.', 'Prognose zonder nieuwe prijzen voor alle spelers. Alleen rankinggeld vervalt; je budget verandert niet.'],
    inside: ['Jesteś w Top {limit}', 'You are in the Top {limit}', 'Du bist in den Top {limit}', 'Je staat in de Top {limit}'],
    outside: ['Do Top {limit}', 'To reach the Top {limit}', 'Bis zu den Top {limit}', 'Tot de Top {limit}'],
    margin: ['Przewaga nad pierwszym poza progiem: {money}', 'Lead over first outside the cutoff: {money}', 'Vorsprung vor dem ersten außerhalb: {money}', 'Voorsprong op de eerste buiten de grens: {money}'],
    gap: ['Do kwoty na progu brakuje: {money}', 'Gap to the cutoff total: {money}', 'Abstand zum Grenzbetrag: {money}', 'Achterstand op het grensbedrag: {money}'],
    noBoundary: ['Brak zawodnika poza tym progiem.', 'No player beyond this cutoff.', 'Kein Spieler außerhalb dieser Grenze.', 'Geen speler buiten deze grens.'],
    tieNote: ['Równa kwota nie gwarantuje miejsca. Top 64 OOM chroni kartę PDC; Top 80 to bezpośrednia ścieżka do MŚ.', 'An equal total does not guarantee a place. Top 64 OOM protects a Tour Card; Top 80 is the direct World Championship route.', 'Ein gleicher Betrag garantiert keinen Platz. Top 64 schützt die Tour Card; Top 80 ist der direkte WM-Weg.', 'Een gelijk bedrag garandeert geen plaats. Top 64 beschermt de Tour Card; Top 80 is de directe WK-route.'],
    expiries: ['Terminy utraty pieniędzy rankingowych', 'Ranking money expiry dates', 'Ablaufdaten des Ranglistenpreisgeldes', 'Vervaldata van rankinggeld'],
    defenceYear: ['Rok wygaśnięcia', 'Expiry year', 'Ablaufjahr', 'Vervaljaar'],
    defenceYearTotal: ['Do obrony w {year}', 'Money to defend in {year}', 'Zu verteidigendes Preisgeld {year}', 'Te verdedigen in {year}'],
    noYearExpiries: ['W tym roku nie wygasają już żadne nagrody.', 'No remaining prizes expire this year.', 'In diesem Jahr verfällt kein weiteres Preisgeld.', 'Dit jaar vervalt er geen prijzengeld meer.'],
    expiryDate: ['Data wygaśnięcia', 'Expiry date', 'Ablaufdatum', 'Vervaldatum'],
    prize: ['Źródło nagrody', 'Prize source', 'Preisgeldquelle', 'Bron van prijzengeld'],
    amount: ['Kwota', 'Amount', 'Betrag', 'Bedrag'],
    noExpiries: ['Nie masz obecnie pieniędzy rankingowych do obrony.', 'You currently have no ranking money to defend.', 'Du hast aktuell kein Ranglistenpreisgeld zu verteidigen.', 'Je hebt momenteel geen rankinggeld te verdedigen.'],
    reconciliation: ['Historyczne wyrównanie OOM', 'Historical OOM adjustment', 'Historische OOM-Anpassung', 'Historische OOM-correctie'],
    editorAdjustment: ['Korekta w edytorze zawodników', 'Player editor adjustment', 'Anpassung im Spielereditor', 'Correctie in spelerseditor'],
    legacy: ['Historyczna nagroda', 'Historical prize', 'Historisches Preisgeld', 'Historische prijs'],
    seasonTotal: ['{name} — suma sezonu {year}', '{name} — season {year} total', '{name} — Saison {year} gesamt', '{name} — seizoenstotaal {year}']
};

function trPlanning(key, values = {}) {
    const index = Math.max(0, ['pl', 'en', 'de', 'nl'].indexOf(typeof currentLang === 'string' ? currentLang : 'en'));
    let text = CAREER_PLANNING_TEXT[key]?.[index] || key;
    Object.entries(values).forEach(([name, value]) => { text = text.replaceAll(`{${name}}`, String(value)); });
    return typeof competitionDisplayText === 'function' ? competitionDisplayText(text) : text;
}

function getPlanningRouteLabel(key) {
    const countries = { poland: 'Polska', czechia: 'Czechy', india: 'Indie', china: 'Chiny', japan: 'Japonia', hungary: 'Węgry', usa: 'USA', canada: 'Kanada' };
    return countries[key] ? trPlanning('region', { region: t(countries[key]) }) : trPlanning(key);
}

function getPlanningTournamentKind(tournament) {
    if (typeof hasCareerTourEntryOverride === 'function' && hasCareerTourEntryOverride(tournament)) return 'editor';
    if (typeof hasTournamentEditorQualification === 'function' && hasTournamentEditorQualification(tournament)) return 'editor';
    if (!tournament || String(tournament.specialType || '').toLowerCase().includes('qualifier')) return '';
    if (typeof isCrownMastersTournament === 'function' && isCrownMastersTournament(tournament)) return 'crownMasters';
    if (isWorldMastersFinalsTournament(tournament)) return 'worldSeries';
    if (isContinentalTourTournament(tournament)) return 'continental';
    const name = String(tournament.sourceName || tournament.name || '').toLowerCase();
    if (name.includes('world darts championship') || name.includes('global darts championship')) return 'worlds';
    if (name.includes('grand slam') || name.includes("champion's slam")) return 'slam';
    if (name.includes('matchplay') || name.includes('grand prix') || name.includes('uk open') || name.includes('british open')
        || name.includes('players championship finals') || name.includes('pro players finals') || isEuropeanChampionshipTournament(tournament)) return 'ranking';
    return '';
}

function buildQualificationPreview(tournament, candidates, referenceDate = currentDate, careerPlayer = player) {
    const year = referenceDate.getFullYear();
    const all = uniquePdcTourCardPlayers(candidates).filter(candidate => typeof isCareerEditorAccessEligible !== 'function' || isCareerEditorAccessEligible(tournament, candidate, referenceDate));
    const key = getPdcTourCardPlayerKey;
    const resolve = ids => resolvePdcTourCardPlayerKeys(ids, all);
    const kind = getPlanningTournamentKind(tournament);
    const groups = [];
    const add = (route, places, players, confirmed = false, pending = false, eligible = []) => {
        groups.push({ key: route, places, players, confirmed, pending, eligible });
    };
    let note = '', size = 0, reservePlayers = [], withdrawals = [], cardQualifierCompleted = false;
    if (kind === 'editor') {
        getTournamentEditorQualificationGroups(tournament, all, referenceDate).forEach(group => {
            add(group.key, group.places, group.players, group.confirmed, group.pending, group.eligible);
            const qualifier = group.source === 'qualifier' ? tournamentDatabase.find(event =>
                [event.name, event.sourceName].includes(group.qualifierKey)) : null;
            groups[groups.length - 1].label = group.source === 'country'
                ? `${typeof t === 'function' ? t(group.country || '') : group.country || ''} · ${trTournamentEditor(group.ranking || 'oom')}`
                : ['tourRanking', 'tournament'].includes(group.source) ? getTournamentEditorNativeRouteLabel(group)
                    : qualifier?.name || trTournamentEditor(group.source);
            if (group.source === 'tourRanking') groups[groups.length - 1].rankingAmounts = Object.fromEntries(
                group.players.map(candidate => [key(candidate), getCareerTourPrizeMoney(candidate, group.tourId, year)]));
        });
        size = typeof getCareerTourFieldSize === 'function' ? getCareerTourFieldSize(tournament) : tournament.editorFieldSize;
    } else if (kind === 'crownMasters') {
        const saved = tournament.crownMastersQualification;
        const state = typeof previewCrownMastersQualification === 'function'
            ? previewCrownMastersQualification(tournament, all, referenceDate)
            : saved;
        const locked = state === saved && saved?.year === year;
        add('crownOom24', 24, resolve(state?.automaticPlayerIds || []), locked);
        const qualified = resolve(state?.qualifiedPlayerIds || []).slice(0, 8);
        const complete = state?.completed === true && qualified.length === 8;
        add('crownQualifier', 8, qualified, complete, !complete,
            resolve(state?.qualifierPlayerIds || []));
        size = 32;
        note = 'crownMastersNote';
    } else if (kind === 'worlds') {
        const saved = tournament.worldChampionshipQualification;
        const locked = saved?.year === year && saved.version === WORLD_CHAMPIONSHIP_QUALIFICATION_VERSION
            && (saved.routeSignature || '[]') === (typeof getTournamentEditorQualificationRouteSignature === 'function'
                ? getTournamentEditorQualificationRouteSignature(tournament, all, referenceDate) : JSON.stringify(tournament.editorNativeRoutes || []))
            && resolve(saved.playerIds).length === WORLD_CHAMPIONSHIP_FIELD_SIZE;
        if (locked) {
            if (Array.isArray(saved.categories) && saved.categories.length) saved.categories.forEach(category => {
                add(category.key, category.requested, resolve(category.playerIds), !category.pending, category.pending, []);
                if (category.editorRoute) groups.at(-1).label = getTournamentEditorNativeRouteLabel(category.editorRoute);
            });
            else add('draw', WORLD_CHAMPIONSHIP_FIELD_SIZE, resolve(saved.playerIds), true);
        } else {
            buildWorldChampionshipQualification(all, referenceDate, tournament).categories.forEach(category => {
                add(category.key, category.requested, resolve(category.playerIds), category.confirmed, category.pending, []);
                if (category.editorRoute) groups.at(-1).label = getTournamentEditorNativeRouteLabel(category.editorRoute);
            });
        }
        size = WORLD_CHAMPIONSHIP_FIELD_SIZE;
        note = 'worldsNote';
    } else if (kind === 'ranking') {
        const ukOpenLocked = typeof isUKOpenTournament === 'function' && isUKOpenTournament(tournament)
            && typeof isValidUKOpenQualificationState === 'function'
            && isValidUKOpenQualificationState(tournament.ukOpenQualification, referenceDate, hasUKOpenQualificationStarted(tournament));
        (getRankingQualificationGroups(tournament, all) || []).forEach(group => {
            add(group.key, group.places, group.players, ukOpenLocked || group.confirmed, group.pending, group.eligible || []);
            if (group.label) groups.at(-1).label = group.label;
        });
        size = groups.reduce((sum, group) => sum + group.places, 0);
        if (typeof isUKOpenTournament === 'function' && isUKOpenTournament(tournament)) {
            note = year >= 2027 ? 'ukOpenPreviousSeasonNote' : 'ukOpenNote';
        }
    } else if (kind === 'continental') {
        const saved = tournament.continentalQualification;
        const locked = saved?.year === year && saved.version === CONTINENTAL_QUALIFICATION_VERSION
            && Array.isArray(saved.oomPlayerIds) && Array.isArray(saved.proTourPlayerIds);
        const automatic = buildContinentalAutomaticField(all, tournament);
        const state = locked ? JSON.parse(JSON.stringify(saved)) : {
            oomPlayerIds: automatic.oomPlayers.map(key), proTourPlayerIds: automatic.proTourPlayers.map(key), paths: {}
        };
        const entryIds = getContinentalTourEntryPlayerIds(state);
        const effective = ids => resolve(getContinentalEffectivePlayerIds(ids, state));
        add('oom16', 16, resolve(entryIds.oomPlayerIds), locked);
        add('pt16', 16, resolve(entryIds.proTourPlayerIds), locked);
        const customHostWinners = typeof getTournamentEditorNativeQualifierWinners === 'function'
            ? getTournamentEditorNativeQualifierWinners(tournament, all, referenceDate) : [];
        const customHostKeys = new Set(customHostWinners.map(key));
        Object.entries(CONTINENTAL_QUALIFIER_PATHS).forEach(([path, config]) => {
            const pathState = state.paths?.[path];
            const complete = pathState?.completed === true || path === 'host' && customHostWinners.length >= config.places;
            const ids = path === 'host' && customHostWinners.length
                ? [...new Set([...customHostWinners.map(key),
                    ...(pathState?.editorNativeOriginalQualifiedPlayerIds || pathState?.qualifiedPlayerIds || [])])].slice(0, config.places)
                : entryIds.paths[path];
            const selected = effective(ids)
                .filter(p => (state.withdrawals || []).some(entry => entry.replacementPlayerId === key(p))
                    || path === 'host' && customHostKeys.has(key(p))
                    || isContinentalQualifierPathEligible(p, tournament, path)).slice(0, config.places);
            add(path, config.places, selected, complete, !complete,
                complete ? [] : buildContinentalQualifierPool(tournament, path, state, all));
        });
        size = 48;
        note = 'continentalNote';
        if (tournament.editorNativeRoutes?.length && !state.nativeEntryPlayerIds) {
            const replacements = applyTournamentEditorNativeQualificationGroups(tournament, groups, all, referenceDate);
            groups.splice(0, groups.length, ...replacements);
        }
        reservePlayers = getContinentalTourReservePlayers(tournament, state, all);
        cardQualifierCompleted = state.paths?.card?.completed === true;
        withdrawals = [...(state.earlyWithdrawals || []), ...(state.withdrawals || [])].map(entry => ({ ...entry,
            withdrawn: resolve([entry.withdrawnPlayerId])[0], replacement: resolve([entry.replacementPlayerId])[0] }));
    } else if (kind === 'slam') {
        const qualifier = tournamentDatabase.find(event => event.specialType === 'pdcTourCardQualifier'
            && [tournament.name, tournament.sourceName].filter(Boolean).includes(event.qualifierFor));
        const saved = tournament.pdcTourCardQualification;
        const state = saved?.year === year && Array.isArray(saved?.automaticPlayerIds)
            && isPdcTourCardQualificationLocked(qualifier, saved, referenceDate) ? saved : null;
        const projected = state ? null : buildGrandSlamAutomaticQualification(tournament, all, referenceDate);
        const qualificationCategories = state?.categories || projected?.categories || [];
        if (qualificationCategories.length) {
            qualificationCategories.forEach(category => add(category.key, category.requested,
                state ? resolve(category.playerIds) : category.players, Boolean(state)));
        } else if (state) {
            add('automatic', 40, resolve(state.automaticPlayerIds), true);
        }
        const automatic = state ? resolve(state.automaticPlayerIds) : projected.players;
        const used = new Set(automatic.map(key));
        const eligible = all.filter(p => p.hasTourCard === true && !used.has(key(p)));
        if (qualifier) {
            add('card', state?.qualifyingPlaces || Number(qualifier.qualifyingPlaces) || 8,
                resolve(state?.qualifiedPlayerIds || []).filter(p => eligible.includes(p)), state?.completed === true,
                state?.completed !== true, eligible);
        } else {
            // Starsze kalendarze bez kwalifikatora korzystają w grze z ProTour.
            add('oomFallback', 8, [...all].sort((a, b) => (b.proTourPrizeMoney || 0) - (a.proTourPrizeMoney || 0))
                .filter(p => !used.has(key(p))).slice(0, 8));
        }
        size = 48;
        note = 'slamNote';
    } else if (kind === 'worldSeries') {
        const state = typeof worldMastersState !== 'undefined' && worldMastersState?.year === year ? worldMastersState : {};
        const wsKey = getWorldMastersPlayerKey;
        const byKey = new Map(all.map(p => [wsKey(p), p]));
        const resolveWs = ids => (ids || []).map(id => byKey.get(id)).filter(Boolean);
        const finals = state.finals;
        const locked = resolveWs(finals?.participantKeys).length === 32;
        const automatic = getWorldMastersAutomaticFinalistKeys(all, state);
        const seriesKeys = locked ? finals.worldSeriesKeys : completeWorldMastersFieldKeys(automatic.worldSeriesKeys, 24, [], all);
        const oomKeys = locked ? finals.oomKeys : completeWorldMastersFieldKeys(automatic.oomKeys, 4, seriesKeys, all);
        add('ws24', 24, resolveWs(seriesKeys), locked);
        add('wsOom4', 4, resolveWs(oomKeys), locked);
        const direct = new Set([...seriesKeys, ...oomKeys]);
        const qualifier = state.finalsQualifier;
        const qualified = resolveWs(locked ? finals.qualifierKeys : qualifier?.qualifiedKeys)
            .filter(p => p.hasTourCard === true && !direct.has(wsKey(p))).slice(0, 4);
        add('card', 4, qualified, locked || qualifier?.completed === true, !locked && !qualifier?.completed,
            all.filter(p => p.hasTourCard === true && !direct.has(wsKey(p))));
        size = 32;
    }

    if (kind && kind !== 'editor' && kind !== 'continental'
        && typeof getTournamentEditorNativeQualifierWinners === 'function') {
        const winners = getTournamentEditorNativeQualifierWinners(tournament, all, referenceDate);
        const allSelected = groups.flatMap(group => group.players);
        const existingKeys = new Set(allSelected.map(key));
        const protectedKeys = new Set(getTournamentEditorRanking(allSelected, 'oom')
            .slice(0, Math.min(16, Math.floor(size / 2))).map(key));
        const winnerKeys = new Set(winners.map(key));
        const added = [];
        winners.forEach(winner => {
            if (existingKeys.has(key(winner))) return;
            if (allSelected.length >= size) {
                const replaceable = groups.flatMap(group => group.players.map(candidate => ({ group, candidate })))
                    .filter(entry => !protectedKeys.has(key(entry.candidate)) && !winnerKeys.has(key(entry.candidate)))
                    .sort((first, second) => (Number(first.candidate.prizeMoney) || 0)
                        - (Number(second.candidate.prizeMoney) || 0));
                const removed = replaceable[0];
                if (!removed) return;
                removed.group.players.splice(removed.group.players.indexOf(removed.candidate), 1);
                existingKeys.delete(key(removed.candidate));
                allSelected.splice(allSelected.indexOf(removed.candidate), 1);
            }
            added.push(winner);
            allSelected.push(winner);
            existingKeys.add(key(winner));
        });
        if (added.length) {
            add('editorNativeQualifier', added.length, added, true);
            groups[groups.length - 1].label = typeof trTournamentEditor === 'function'
                ? trTournamentEditor('qualifier') : 'Qualifier';
        }
    }

    // W otwartej drabince liczą się faktycznie zapisane nazwiska, nie nowa prognoza.
    if (typeof activeTournament !== 'undefined' && activeTournament?.name === tournament?.name
        && typeof tournamentRound !== 'undefined' && tournamentRound === size
        && typeof tournamentBracket !== 'undefined' && tournamentBracket.length === size
        && tournamentBracket.every(p => p && !p.isBye)) {
        groups.length = 0;
        add('draw', size, tournamentBracket, true);
    }
    const ownKey = key(careerPlayer);
    if (typeof isTournamentPlayerAbsent === 'function') for (const group of groups) {
        group.players = group.players.filter(candidate => !isTournamentPlayerAbsent(tournament,candidate,referenceDate));
        group.eligible = group.eligible.filter(candidate => !isTournamentPlayerAbsent(tournament,candidate,referenceDate));
    }
    const selectedGroup = groups.find(group => group.players.some(p => key(p) === ownKey));
    const pendingGroup = groups.find(group => group.pending && group.eligible.some(p => key(p) === ownKey));
    const reservePosition = reservePlayers.findIndex(candidate => key(candidate) === ownKey) + 1;
    const status = selectedGroup ? (selectedGroup.confirmed ? 'confirmed' : 'in') : pendingGroup ? 'pending' : reservePosition ? 'reserve' : 'out';
    return { groups, size, kind, note, status, reservePlayers, reservePosition, withdrawals, cardQualifierCompleted,
        route: selectedGroup?.key || pendingGroup?.key || '',
        count: new Set(groups.flatMap(group => group.players.map(key))).size };
}

let careerPlanningTab = 'qualification';
let careerPlanningTournamentIndex = null;
let careerPlanningDefenceYear = null;

function getPlanningDate(date) {
    const locale = { pl: 'pl-PL', en: 'en-GB', de: 'de-DE', nl: 'nl-NL' }[currentLang] || 'en-GB';
    return new Date(date).toLocaleDateString(locale);
}

function planningMoney(amount) { return `£${Number(amount || 0).toLocaleString('en-GB')}`; }

function getPlanningTournaments() {
    const year = currentDate.getFullYear();
    return tournamentDatabase.map((tournament, index) => ({ tournament, index,
        date: new Date(year, tournament.month, tournament.day),
        end: tournament.editorStructure?.league ? new Date(year, tournament.month, tournament.day)
        : new Date(year + (tournament.endYearOffset || 0), tournament.endMonth ?? tournament.month, tournament.endDay ?? tournament.day)
    })).filter(entry => !entry.tournament.completed && entry.end >= currentDate && getPlanningTournamentKind(entry.tournament))
        .sort((a, b) => a.date - b.date || a.index - b.index);
}

function updateCareerPlanningStrings() {
    const keys = { 'planning-title': 'title', 'planning-tile-title': 'title', 'planning-tile-desc': 'tile',
        'planning-tab-qualification': 'qualification', 'planning-tab-defence': 'defence',
        'planning-calendar-link': 'qualification', 'planning-ranking-link': 'defence', 'planning-back': 'back' };
    Object.entries(keys).forEach(([id, key]) => {
        const node = document.getElementById(id);
        if (node) node.textContent = (id === 'planning-tile-title' ? '📊 ' : '') + trPlanning(key);
    });
    const scenarioTab = document.getElementById('planning-tab-whatif');
    if (scenarioTab && typeof trQualificationScenario === 'function') scenarioTab.textContent = trQualificationScenario('title');
}

function refreshCareerPlanningTranslations() {
    updateCareerPlanningStrings();
    if (document.getElementById('screen-planning')?.classList.contains('active')) renderCareerPlanning();
}

function showCareerPlanning(tab = 'qualification', tournamentIndex = null) {
    careerPlanningTab = ['defence', 'whatif'].includes(tab) ? tab : 'qualification';
    // Keep the assumptions, but require a fresh calculation after returning
    // from gameplay, an editor or an import that may have changed the world.
    if (careerPlanningTab === 'whatif' && typeof getQualificationScenarioDraft === 'function') getQualificationScenarioDraft().report = null;
    if (Number.isInteger(tournamentIndex)) careerPlanningTournamentIndex = tournamentIndex;
    updateCareerPlanningStrings();
    renderCareerPlanning();
    showScreen('screen-planning');
}

function renderCareerPlanning() {
    const content = document.getElementById('planning-content');
    if (!content) return;
    ['qualification', 'defence', 'whatif'].forEach(tab => {
        const button = document.getElementById(`planning-tab-${tab}`);
        button?.setAttribute('aria-pressed', String(careerPlanningTab === tab));
    });
    if (!player?.name) { content.innerHTML = `<p>${escapeHtml(trPlanning('noPlayer'))}</p>`; return; }
    if (careerPlanningTab === 'whatif' && typeof renderQualificationScenario === 'function') {
        content.innerHTML = renderQualificationScenario();
        bindQualificationScenario();
        return;
    }
    const candidates = getPdcTourCardPlayers(true);
    refreshMainOrderOfMerit(candidates, currentDate);
    refreshProTourOrderOfMerit(candidates, currentDate);
    content.innerHTML = careerPlanningTab === 'defence' ? renderPlanningDefence(candidates) : renderPlanningQualification(candidates);
    const select = document.getElementById('planning-tournament');
    if (select) select.addEventListener('change', () => {
        careerPlanningTournamentIndex = Number(select.value);
        renderCareerPlanning();
        document.getElementById('planning-tournament')?.focus();
    });
}

function renderPlanningQualification(candidates) {
    const events = getPlanningTournaments();
    if (!events.length) return `<p class="planning-note">${escapeHtml(trPlanning('noEvents'))}</p>`;
    const selected = events.find(entry => entry.index === careerPlanningTournamentIndex)
        || events.find(entry => getPlanningTournamentKind(entry.tournament) === 'worlds') || events[0];
    careerPlanningTournamentIndex = selected.index;
    const preview = buildQualificationPreview(selected.tournament, candidates);
    const label = preview.groups.find(group => group.key === preview.route)?.label || getPlanningRouteLabel(preview.route);
    const reason = preview.status === 'out' ? trPlanning('outReason')
        : preview.status === 'pending' ? trPlanning('pendingReason', { route: label })
        : preview.status === 'reserve' ? trPlanning('reserveReason', { position: preview.reservePosition }) : label;
    const options = events.map(entry => `<option value="${entry.index}"${entry.index === selected.index ? ' selected' : ''}>${escapeHtml(getPlanningDate(entry.date))} · ${escapeHtml(getTournamentDisplayName(entry.tournament))}</option>`).join('');
    const ownKey = getPdcTourCardPlayerKey(player);
    const groups = preview.groups.filter(group => group.places > 0).map((group, index) => {
        const own = group.players.some(p => getPdcTourCardPlayerKey(p) === ownKey);
        const rows = group.players.map(p => `<li${getPdcTourCardPlayerKey(p) === ownKey ? ' class="planning-me"' : ''}><span>${getFlagImg(p.country)} ${escapeHtml(p.name)}</span><span>OVR ${Math.round(p.ovr ?? p.overall)} · ${planningMoney(group.rankingAmounts?.[getPdcTourCardPlayerKey(p)] ?? p.prizeMoney)}</span></li>`).join('');
        return `<details class="planning-route"${own || index === 0 ? ' open' : ''}>
            <summary>${escapeHtml(typeof competitionDisplayText==='function'?competitionDisplayText(group.label || getPlanningRouteLabel(group.key)):group.label || getPlanningRouteLabel(group.key))}<span>${group.players.length}/${group.places}${group.confirmed ? ' ✓' : ''}</span></summary>
            ${group.pending ? `<p class="planning-note">${escapeHtml(trPlanning('placesPending'))}</p>` : ''}
            ${rows ? `<ul>${rows}</ul>` : `<p class="planning-note">${escapeHtml(trPlanning('emptyGroup'))}</p>`}</details>`;
    }).join('');
    return `<label class="planning-label" for="planning-tournament">${escapeHtml(trPlanning('tournament'))}</label>
        <select id="planning-tournament">${options}</select>
        <p class="planning-note">${escapeHtml(trPlanning('eventDate', { date: getPlanningDate(selected.date) }))} · ${escapeHtml(trPlanning('asOf', { date: getPlanningDate(currentDate) }))}</p>
        <section class="planning-status planning-${preview.status}" aria-live="polite"><strong>${escapeHtml(trPlanning(preview.status))}</strong><p>${escapeHtml(reason)}</p></section>
        <p class="planning-note">${escapeHtml(trPlanning('notice'))}</p>
        ${preview.note ? `<p class="planning-rule">${escapeHtml(trPlanning(preview.note))}</p>` : ''}
        ${renderPlanningContinentalReserves(preview)}
        <h3 class="planning-field-count">${escapeHtml(trPlanning('field', { count: preview.count, total: preview.size }))}</h3>${groups}`;
}

function renderContinentalReserveCalendarButton(tournament, index) {
    if (!isContinentalTourTournament(tournament)) return '';
    return `<button type="button" class="btn-sign planning-event-link" data-et-reserves onclick="showContinentalReserveList(${index})">${escapeHtml(trPlanning('etReserveButton'))}</button>`;
}

function showContinentalReserveList(index) {
    const tournament = tournamentDatabase[index];
    if (!isContinentalTourTournament(tournament) || document.getElementById('planning-et-reserve-dialog')) return;
    const preview = buildQualificationPreview(tournament, getContinentalQualificationPlayers());
    const dialog = document.createElement('dialog');
    dialog.id = 'planning-et-reserve-dialog';
    dialog.className = 'planning-reserve-dialog';
    dialog.setAttribute('aria-labelledby', 'planning-et-reserve-title');
    dialog.innerHTML = `<h2 id="planning-et-reserve-title">${escapeHtml(getTournamentDisplayName(tournament))}</h2>
        ${renderPlanningContinentalReserves(preview)}
        <form method="dialog"><button class="btn-sign" autofocus>${escapeHtml(trPlanning('etReserveClose'))}</button></form>`;
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    document.body.appendChild(dialog);
    dialog.showModal();
}

function renderPlanningContinentalReserves(preview) {
    if (preview.kind !== 'continental') return '';
    const rows = preview.reservePlayers.map((candidate, index) => `<li${isCurrentPlayer(candidate) ? ' class="planning-me"' : ''}><span>${index + 1}. ${getFlagImg(candidate.country)} ${escapeHtml(candidate.name)}</span><span>${planningMoney(candidate.prizeMoney)}</span></li>`).join('');
    const replacements = preview.withdrawals.map(entry => `<li><span>${escapeHtml(trPlanning('etReplacement', {
        replacement: entry.replacement?.name || entry.replacementPlayerName || trPlanning('etVacancy'),
        withdrawn: entry.withdrawn?.name || entry.withdrawnPlayerName || entry.withdrawnPlayerId,
        round: entry.entryRound === 32 ? 2 : 1
    }))}</span></li>`).join('');
    return `<details class="planning-route" open><summary>${escapeHtml(trPlanning('etReserves'))}<span>${preview.reservePlayers.length}</span></summary>
        <p class="planning-note">${escapeHtml(trPlanning('etReserveNote'))}</p>
        ${rows ? `<ul>${rows}</ul>` : `<p class="planning-note">${escapeHtml(trPlanning(preview.cardQualifierCompleted ? 'etReserveEmpty' : 'etReservePending'))}</p>`}</details>
        ${replacements ? `<details class="planning-route" open><summary>${escapeHtml(trPlanning('etWithdrawals'))}</summary><ul>${replacements}</ul></details>` : ''}`;
}

function getPlanningPrizeName(entry) {
    const key = entry.eventKey || entry.tournament || '';
    if (key.includes('opening-reconciliation') || key === '__opening_oom_reconciliation__') return trPlanning('reconciliation');
    if (key === '__player_editor_adjustment__') return trPlanning('editorAdjustment');
    const historical = key.match(/^(players-championship-finals|players-championship|european-tour|uk-open|world-championship|world-matchplay|world-grand-prix|european-championship|grand-slam)-(\d{4})$/);
    if (historical) {
        const names = { 'players-championship-finals': 'Players Championship Finals', 'players-championship': 'Players Championship',
            'european-tour': 'European Tour', 'uk-open': 'UK Open', 'world-championship': 'World Darts Championship',
            'world-matchplay': 'World Matchplay', 'world-grand-prix': 'World Grand Prix',
            'european-championship': 'European Championship', 'grand-slam': 'Grand Slam of Darts' };
        const name = names[historical[1]], year = historical[2];
        return ['players-championship', 'european-tour'].includes(historical[1]) ? trPlanning('seasonTotal', { name, year }) : `${name} ${year}`;
    }
    return key.startsWith('__') ? trPlanning('legacy') : getTournamentDisplayName(entry.tournament || trPlanning('legacy'));
}

function renderPlanningDefence(candidates) {
    const overview = getMainOomDefenceOverview(player, candidates, currentDate);
    const currentYear = currentDate.getFullYear();
    const years = [currentYear, currentYear + 1, currentYear + 2];
    if (!years.includes(careerPlanningDefenceYear)) careerPlanningDefenceYear = currentYear;
    const cards = overview.windows.map(window => `<section class="planning-card"><h3>${escapeHtml(trPlanning('days', { days: window.days }))}</h3>
        <span>${escapeHtml(trPlanning('expires'))}</span><strong class="planning-loss">${planningMoney(window.expiring)}</strong>
        <p>${escapeHtml(trPlanning('remaining', { money: planningMoney(window.remaining) }))}</p>
        <p>${escapeHtml(trPlanning('projectedRank', { rank: window.rank }))}</p><small>${getPlanningDate(window.date)}</small></section>`).join('');
    const targets = overview.targets.map(target => `<section class="planning-card"><h3>${escapeHtml(trPlanning(target.inside ? 'inside' : 'outside', { limit: target.limit }))}</h3>
        <p>${escapeHtml(target.difference === null ? trPlanning('noBoundary') : trPlanning(target.inside ? 'margin' : 'gap', { money: planningMoney(target.difference) }))}</p>
        ${target.boundary ? `<small>${escapeHtml(target.boundary.name)}</small>` : ''}</section>`).join('');
    return `<p class="planning-note">${escapeHtml(trPlanning('asOf', { date: getPlanningDate(currentDate) }))}</p>
        <section class="planning-status"><strong>${escapeHtml(player.name)} · #${overview.rank} · ${planningMoney(overview.total)}</strong><p>${escapeHtml(trPlanning('total'))}</p></section>
        <div class="planning-grid">${cards}</div><p class="planning-note">${escapeHtml(trPlanning('forecastNote'))}</p>
        <h3>${escapeHtml(trPlanning('expiries'))}</h3>
        <label class="planning-label" for="planning-defence-year">${escapeHtml(trPlanning('defenceYear'))}</label>
        <select id="planning-defence-year" onchange="changePlanningDefenceYear(this.value)" aria-controls="planning-defence-year-content">${years.map(year =>
            `<option value="${year}"${year === careerPlanningDefenceYear ? ' selected' : ''}>${year}</option>`).join('')}</select>
        <div id="planning-defence-year-content">${renderPlanningDefenceYear(overview.entries, careerPlanningDefenceYear)}</div>
        <div class="planning-grid">${targets}</div><p class="planning-note">${escapeHtml(trPlanning('tieNote'))}</p>`;
}

function renderPlanningDefenceYear(expiries, year) {
    const { entries, total } = getMainOomDefenceYear(expiries, year);
    const rows = entries.map(entry => `<tr><td>${getPlanningDate(entry.expiresAt)}</td><td>${escapeHtml(getPlanningPrizeName(entry))}</td><td>${planningMoney(entry.amount)}</td></tr>`).join('');
    return `<section class="planning-status" aria-live="polite"><strong>${planningMoney(total)}</strong><p>${escapeHtml(trPlanning('defenceYearTotal', { year }))}</p></section>
        ${rows ? `<div class="planning-table-wrap"><table class="planning-table"><thead><tr><th scope="col">${escapeHtml(trPlanning('expiryDate'))}</th><th scope="col">${escapeHtml(trPlanning('prize'))}</th><th scope="col">${escapeHtml(trPlanning('amount'))}</th></tr></thead><tbody>${rows}</tbody></table></div>`
            : `<p class="planning-note">${escapeHtml(trPlanning(expiries.length ? 'noYearExpiries' : 'noExpiries'))}</p>`}`;
}

function changePlanningDefenceYear(value) {
    const year = Number(value), currentYear = currentDate.getFullYear();
    if (!Number.isInteger(year) || year < currentYear || year > currentYear + 2) return false;
    careerPlanningDefenceYear = year;
    const content = document.getElementById('planning-defence-year-content');
    if (content) content.innerHTML = renderPlanningDefenceYear(getMainOomDefence(player, currentDate).entries, year);
    return true;
}
