(function (root) {
    'use strict';

    const text = {
        pl: {
            tipFinish: 'Zmatowienie grota', tipFinishStandard: 'Standardowe',
            tipJoint: 'Połączenie grotu z barrelem', tipJointFlush: 'Krótkie licowane',
            tipJointTapered: 'Stożkowe', tipJointCollared: 'Z pierścieniem oporowym',
            tipFinishFront: 'Matowa połowa od czubka', tipFinishRear: 'Matowa połowa przy barrelu',
            rearGripPattern: 'Grip przy shafcie (ostatnie 4 mm)',
            barrelNose: 'Kształt nosa barrela', noseProfile: 'Zgodny z profilem',
    noseRounded: 'Zaokrąglony', noseDomed: 'Krótka kopułka', noseTapered: 'Stożkowy', noseOgive: 'Łukowo stożkowy', noseChamfered: 'Ścięty',
            shaftInscription: 'Napis na shafcie', shaftInscriptionPlaceholder: 'Np. pseudonim lub inicjały',
            tipGripFull: 'Grip aż do barrela',
            diameterLabel: 'Średnica barrela', resetDiameter: 'Domyślna dla kształtu',
            title: 'Personalizacja lotek', subtitle: 'Zbuduj własny zestaw. Wygląd nie zmienia celności ani statystyk.',
            preview: 'Aktualny zestaw', owned: 'Załóż', selected: 'Wybrane', buy: 'Kup',
            noFunds: 'Nie masz wystarczająco dużo pieniędzy.',
            confirm: 'Kupić „{item}” za £{price}?', purchased: 'Kupiono i założono: {item}.',
            shaftColor: 'Kolor shafta', flightColor: 'Kolor piórek', barrelColor: 'Kolor barrela',
            tipColor: 'Kolor grota', barrelShape: 'Kształt barrela', flightShape: 'Kształt piórek',
            barrelPattern: 'Grip na całym barrelu', barrelAccentColor: 'Drugi kolor barrela', barrelAccentStyle: 'Rozmieszczenie koloru',
            flightAccentColor: 'Drugi kolor piórek', flightPattern: 'Nadruk piórek', tipLength: 'Długość grota',
            tipStyle: 'Wykończenie grota', shaftLength: 'Długość shafta', shaftStyle: 'Materiał shafta',
            customColor: 'Dowolny kolor', catalogueColor: 'Przywróć kolor z katalogu',
            flightSystem: 'System shafta i piórka', integratedColor: 'Kolor bazowy systemu',
            integratedShaftColor: 'Kolor shafta', integratedFlightColor: 'Kolor piórka', integratedColorReset: 'Kolor bazowy',
            integratedHint: 'Każda część używa koloru bazowego, dopóki nie wybierzesz dla niej własnego koloru.',
            lockingRingColor: 'Kolor pierścienia', systemColorReset: 'Kolor fabryczny',
            cupLockHint: 'Shaft, piórko i pierścień kupujesz w komplecie.',
            barrel: 'Barrel', flights: 'Piórka', shaft: 'Shaft', point: 'Grot', tryOn: 'Przymierz',
            trying: 'Przymierzasz: {item}', reset: 'Wróć do zestawu', rotate: 'Przeciągnij, aby obrócić · strzałki na klawiaturze',
            resetView: 'Reset widoku', fallback: 'Podgląd 2D', measurements: 'Grot {tip} mm · barrel {barrel} mm · shaft {shaft} mm · {weight} g',
            weightLabel: 'Waga lotki', lengthLabel: 'Długość barrela', gripZonesTitle: 'Grip w poszczególnych strefach',
            gripZonesHint: 'Dziewięć mniejszych sekcji. Na liście są wszystkie gripy. Niekupione mają podaną cenę i można je kupić przy wyborze. Przód jest przy grocie, tył przy shafcie.',
            gripFront: 'Przód', gripMiddle: 'Środek', gripRear: 'Tył',
            artworkTitle: 'Własna grafika piórka', artworkHint: 'PNG, JPG lub WebP (do 5 MB). Grafika zastępuje nadruk na piórkach i działa także z systemami zintegrowanymi.',
            artworkAdd: 'Wybierz grafikę', artworkChange: 'Zmień grafikę', artworkRemove: 'Usuń grafikę',
            artworkInvalid: 'Nie udało się wczytać obrazu. Wybierz plik PNG, JPG lub WebP do 5 MB.'
        },
        en: {
            tipFinish: 'Point surface', tipFinishStandard: 'Standard',
            tipJoint: 'Point-to-barrel transition', tipJointFlush: 'Short flush collar',
            tipJointTapered: 'Tapered', tipJointCollared: 'Raised collar',
            tipFinishFront: 'Matte at the tip end', tipFinishRear: 'Matte at the barrel end',
            rearGripPattern: 'Grip next to the shaft (last 4 mm)',
            barrelNose: 'Barrel nose shape', noseProfile: 'Match barrel profile',
    noseRounded: 'Rounded', noseDomed: 'Short dome', noseTapered: 'Conical', noseOgive: 'Curved taper', noseChamfered: 'Chamfered',
            shaftInscription: 'Shaft inscription', shaftInscriptionPlaceholder: 'e.g. nickname or initials',
            tipGripFull: 'Extend grip to the barrel',
            diameterLabel: 'Barrel diameter', resetDiameter: 'Shape default',
            title: 'Dart customisation', subtitle: 'Build your own set. Its appearance does not change accuracy or attributes.',
            preview: 'Current set', owned: 'Equip', selected: 'Selected', buy: 'Buy',
            noFunds: 'You do not have enough money.', confirm: 'Buy “{item}” for £{price}?',
            purchased: 'Purchased and equipped: {item}.', shaftColor: 'Shaft colour', flightColor: 'Flight colour',
            barrelColor: 'Barrel colour', tipColor: 'Point colour', barrelShape: 'Barrel shape',
            flightShape: 'Flight shape', barrelPattern: 'Grip on the whole barrel', barrelAccentColor: 'Barrel accent colour', barrelAccentStyle: 'Colour placement',
            flightAccentColor: 'Flight accent colour', flightPattern: 'Flight print', tipLength: 'Point length',
            tipStyle: 'Point finish', shaftLength: 'Shaft length', shaftStyle: 'Shaft material',
            customColor: 'Custom colour', catalogueColor: 'Restore catalogue colour',
            flightSystem: 'Shaft and flight system', integratedColor: 'System base colour',
            integratedShaftColor: 'Shaft colour', integratedFlightColor: 'Flight colour', integratedColorReset: 'Base colour',
            integratedHint: 'Each part uses the base colour until you choose a custom colour for it.',
            lockingRingColor: 'Locking ring colour', systemColorReset: 'Factory colour',
            cupLockHint: 'The shaft, flight and locking ring come as one set.',
            barrel: 'Barrel', flights: 'Flights', shaft: 'Shaft', point: 'Point', tryOn: 'Try on',
            trying: 'Trying on: {item}', reset: 'Back to equipped set', rotate: 'Drag to rotate · keyboard arrows',
            resetView: 'Reset view', fallback: '2D preview', measurements: 'Point {tip} mm · barrel {barrel} mm · shaft {shaft} mm · {weight} g',
            weightLabel: 'Dart weight', lengthLabel: 'Barrel length', gripZonesTitle: 'Grip by barrel section',
            gripZonesHint: 'Nine smaller sections. All grips are listed. Unowned grips show their price and can be bought when selected. Front is near the point; rear is near the shaft.',
            gripFront: 'Front', gripMiddle: 'Middle', gripRear: 'Rear',
            artworkTitle: 'Custom flight artwork', artworkHint: 'PNG, JPG or WebP (up to 5 MB). The image replaces the flight print and works with integrated systems too.',
            artworkAdd: 'Choose an image', artworkChange: 'Change image', artworkRemove: 'Remove image',
            artworkInvalid: 'Could not load the image. Choose a PNG, JPG or WebP file up to 5 MB.'
        },
        de: {
            tipFinish: 'Oberfläche der Spitze', tipFinishStandard: 'Standard',
            tipJoint: 'Spitzenübergang zum Barrel', tipJointFlush: 'Kurzer bündiger Bund',
            tipJointTapered: 'Konisch', tipJointCollared: 'Erhöhter Bund',
            tipFinishFront: 'Matt zur Spitze hin', tipFinishRear: 'Matt zum Barrel hin',
            rearGripPattern: 'Grip am Schaft (letzte 4 mm)',
            barrelNose: 'Form der Barrel-Nase', noseProfile: 'Wie Barrelprofil',
    noseRounded: 'Abgerundet', noseDomed: 'Kurze Kuppel', noseTapered: 'Konisch', noseOgive: 'Gewölbter Konus', noseChamfered: 'Abgeschrägt',
            shaftInscription: 'Schaftbeschriftung', shaftInscriptionPlaceholder: 'Z. B. Spitzname oder Initialen',
            tipGripFull: 'Grip bis zum Barrel',
            diameterLabel: 'Barrel-Durchmesser', resetDiameter: 'Standard der Form',
            title: 'Dart-Anpassung', subtitle: 'Stelle dein eigenes Set zusammen. Das Aussehen ändert weder Präzision noch Werte.',
            preview: 'Aktuelles Set', owned: 'Ausrüsten', selected: 'Ausgewählt', buy: 'Kaufen',
            noFunds: 'Du hast nicht genug Geld.', confirm: '„{item}“ für £{price} kaufen?',
            purchased: 'Gekauft und ausgerüstet: {item}.', shaftColor: 'Schaftfarbe', flightColor: 'Flight-Farbe',
            barrelColor: 'Barrel-Farbe', tipColor: 'Spitzenfarbe', barrelShape: 'Barrel-Form',
            flightShape: 'Flight-Form', barrelPattern: 'Grip auf dem ganzen Barrel', barrelAccentColor: 'Zweite Barrel-Farbe', barrelAccentStyle: 'Farbverteilung',
            flightAccentColor: 'Zweite Flight-Farbe', flightPattern: 'Flight-Druck', tipLength: 'Spitzenlänge',
            tipStyle: 'Spitzenoberfläche', shaftLength: 'Schaftlänge', shaftStyle: 'Schaftmaterial',
            customColor: 'Eigene Farbe', catalogueColor: 'Katalogfarbe wiederherstellen',
            flightSystem: 'Schaft- und Flight-System', integratedColor: 'Grundfarbe des Systems',
            integratedShaftColor: 'Schaftfarbe', integratedFlightColor: 'Flight-Farbe', integratedColorReset: 'Grundfarbe',
            integratedHint: 'Jedes Teil nutzt die Grundfarbe, bis du dafür eine eigene Farbe wählst.',
            lockingRingColor: 'Ringfarbe', systemColorReset: 'Werksfarbe',
            cupLockHint: 'Schaft, Flight und Sicherungsring werden als Set gekauft.',
            barrel: 'Barrel', flights: 'Flights', shaft: 'Schaft', point: 'Spitze', tryOn: 'Anprobieren',
            trying: 'Vorschau: {item}', reset: 'Zum aktuellen Set', rotate: 'Ziehen zum Drehen · Pfeiltasten',
            resetView: 'Ansicht zurücksetzen', fallback: '2D-Vorschau', measurements: 'Spitze {tip} mm · Barrel {barrel} mm · Schaft {shaft} mm · {weight} g',
            weightLabel: 'Dartgewicht', lengthLabel: 'Barrel-Länge', gripZonesTitle: 'Grip nach Barrel-Bereich',
            gripZonesHint: 'Neun kleinere Abschnitte. Alle Grips stehen zur Wahl. Noch nicht gekaufte Grips zeigen ihren Preis und können direkt gekauft werden. Vorn liegt an der Spitze, hinten am Schaft.',
            gripFront: 'Vorn', gripMiddle: 'Mitte', gripRear: 'Hinten',
            artworkTitle: 'Eigenes Flight-Motiv', artworkHint: 'PNG, JPG oder WebP (bis 5 MB). Das Bild ersetzt den Flight-Druck und funktioniert auch mit integrierten Systemen.',
            artworkAdd: 'Bild auswählen', artworkChange: 'Bild ändern', artworkRemove: 'Bild entfernen',
            artworkInvalid: 'Bild konnte nicht geladen werden. Wähle eine PNG-, JPG- oder WebP-Datei bis 5 MB.'
        },
        nl: {
            tipFinish: 'Oppervlak van de punt', tipFinishStandard: 'Standaard',
            tipJoint: 'Overgang van punt naar barrel', tipJointFlush: 'Korte vlakke kraag',
            tipJointTapered: 'Conisch', tipJointCollared: 'Verhoogde kraag',
            tipFinishFront: 'Mat aan de puntzijde', tipFinishRear: 'Mat aan de barrelzijde',
            rearGripPattern: 'Grip bij de shaft (laatste 4 mm)',
            barrelNose: 'Vorm van de barrelneus', noseProfile: 'Volgens barrelprofiel',
    noseRounded: 'Afgerond', noseDomed: 'Korte koepel', noseTapered: 'Conisch', noseOgive: 'Gebogen conus', noseChamfered: 'Afgeschuind',
            shaftInscription: 'Tekst op de shaft', shaftInscriptionPlaceholder: 'Bijv. bijnaam of initialen',
            tipGripFull: 'Grip tot aan de barrel',
            diameterLabel: 'Barreldiameter', resetDiameter: 'Standaard van de vorm',
            title: 'Darts personaliseren', subtitle: 'Stel je eigen set samen. Het uiterlijk verandert de nauwkeurigheid of eigenschappen niet.',
            preview: 'Huidige set', owned: 'Gebruiken', selected: 'Geselecteerd', buy: 'Kopen',
            noFunds: 'Je hebt niet genoeg geld.', confirm: '„{item}” kopen voor £{price}?',
            purchased: 'Gekocht en geselecteerd: {item}.', shaftColor: 'Shaftkleur', flightColor: 'Flightkleur',
            barrelColor: 'Barrelkleur', tipColor: 'Puntkleur', barrelShape: 'Barrelvorm',
            flightShape: 'Flightvorm', barrelPattern: 'Grip op de hele barrel', barrelAccentColor: 'Tweede barrelkleur', barrelAccentStyle: 'Kleurverdeling',
            flightAccentColor: 'Tweede flightkleur', flightPattern: 'Flightopdruk', tipLength: 'Puntlengte',
            tipStyle: 'Puntafwerking', shaftLength: 'Shaftlengte', shaftStyle: 'Shaftmateriaal',
            customColor: 'Eigen kleur', catalogueColor: 'Cataloguskleur herstellen',
            flightSystem: 'Shaft- en flightsysteem', integratedColor: 'Basiskleur van het systeem',
            integratedShaftColor: 'Shaftkleur', integratedFlightColor: 'Flightkleur', integratedColorReset: 'Basiskleur',
            integratedHint: 'Elk onderdeel gebruikt de basiskleur totdat je er een eigen kleur voor kiest.',
            lockingRingColor: 'Kleur van de borgring', systemColorReset: 'Fabriekskleur',
            cupLockHint: 'De shaft, flight en borgring zijn samen als set verkrijgbaar.',
            barrel: 'Barrel', flights: 'Flights', shaft: 'Shaft', point: 'Punt', tryOn: 'Voorbeeld',
            trying: 'Voorbeeld: {item}', reset: 'Terug naar huidige set', rotate: 'Sleep om te draaien · pijltjestoetsen',
            resetView: 'Weergave herstellen', fallback: '2D-voorbeeld', measurements: 'Punt {tip} mm · barrel {barrel} mm · shaft {shaft} mm · {weight} g',
            weightLabel: 'Dartgewicht', lengthLabel: 'Barrellengte', gripZonesTitle: 'Grip per barrelgedeelte',
            gripZonesHint: 'Negen kleinere delen. Alle grips staan in de lijst. Bij niet-gekochte grips staat de prijs; je kunt ze direct kopen. Voor zit bij de punt, achter bij de shaft.',
            gripFront: 'Voor', gripMiddle: 'Midden', gripRear: 'Achter',
            artworkTitle: 'Eigen flightafbeelding', artworkHint: 'PNG, JPG of WebP (maximaal 5 MB). De afbeelding vervangt de opdruk en werkt ook met geïntegreerde systemen.',
            artworkAdd: 'Afbeelding kiezen', artworkChange: 'Afbeelding wijzigen', artworkRemove: 'Afbeelding verwijderen',
            artworkInvalid: 'Kan de afbeelding niet laden. Kies een PNG-, JPG- of WebP-bestand van maximaal 5 MB.'
        }
    };
    const entryAngleText = {
        pl: ['Kąt wbicia lotek', '0°: poziomo. Wartości ujemne opuszczają tył lotki, dodatnie go unoszą. Dotyczy kolejnych rzutów.'],
        en: ['Dart entry angle', '0°: horizontal. Negative values lower the tail; positive values raise it. Applies to subsequent throws.'],
        de: ['Einschlagwinkel der Darts', '0°: waagerecht. Negative Werte senken das hintere Ende, positive heben es. Gilt für die nächsten Würfe.'],
        nl: ['Insteekhoek van de darts', '0°: horizontaal. Negatieve waarden laten de achterkant zakken; positieve tillen hem op. Geldt voor volgende worpen.']
    };
    // Stable database identities: Van Veen, Ratajski, Barry and Owen.
    // Independent newgens and custom profiles must never inherit a namesake's stance.
    const entryAngleTemplates = new Map([[1, -2], [20, 7], [58, -2], [60, -2]]);
    function entryAngleTranslation(index) {
        return (entryAngleText[typeof currentLang === 'string' ? currentLang : 'pl'] || entryAngleText.pl)[index];
    }
    function getDartEntryAngleForPlayer(candidate) {
        if (Number.isInteger(candidate?.dartEntryAngle) && candidate.dartEntryAngle >= -10 && candidate.dartEntryAngle <= 45)
            return candidate.dartEntryAngle;
        if (!candidate || candidate.isNewgen || candidate.editorCreated || candidate.kind === 'custom') return null;
        if (isCareerPlayer(candidate) && !candidate.sourceName && !Number.isInteger(candidate.defaultTemplateIndex)) return null;
        const index = typeof getLifecycleTemplateIndex === 'function' ? getLifecycleTemplateIndex(candidate)
            : Number.isInteger(candidate.defaultTemplateIndex) ? candidate.defaultTemplateIndex : null;
        return entryAngleTemplates.get(index) ?? null;
    }
    function withDartEntryAngle(loadout, candidate) {
        const angle = getDartEntryAngleForPlayer(candidate);
        return angle === null ? loadout : Object.freeze({ ...loadout, dartEntryAngle: angle });
    }
    function dartEntryAnglePreview(angle) {
        const safe = Number.isInteger(Number(angle)) && Number(angle) >= -10 && Number(angle) <= 45 ? Number(angle) : 20;
        return `<svg viewBox="0 0 220 120" aria-hidden="true" focusable="false">
            <path d="M25 10v100" stroke="#a8bacb" stroke-width="10"/><path d="M25 65v20" stroke="#cf3448" stroke-width="10"/>
            <path d="M30 75h180" stroke="#a8bacb" stroke-dasharray="4 4" opacity=".45"/>
            <g transform="translate(30 75) rotate(${-safe})"><path d="M-5 0h35" stroke="#dce5ea" stroke-width="3"/>
            <rect x="30" y="-5" width="55" height="10" rx="4" fill="#c1a35f"/>
            <path d="M85 0h40" stroke="#becddd" stroke-width="5"/>
            <path d="M125 0l17-14h26v28h-26z" fill="#58b995" stroke="#e3f5ee"/></g></svg>`;
    }
    function updateDartEntryAngleControl(control) {
        if (!control) return;
        const field = control.closest('.dart-entry-angle');
        if (!field) return;
        field.querySelector('output').textContent = `${Number(control.value)}°`;
        field.querySelector('[data-entry-angle-preview]').innerHTML = dartEntryAnglePreview(control.value);
    }
    function setDartEntryAngle(value) {
        const angle = Number(value);
        if (typeof player === 'undefined' || !player || !Number.isInteger(angle) || angle < -10 || angle > 45) return false;
        player.dartEntryAngle = angle;
        notifyChange('dartEntryAngle');
        if (typeof saveGame === 'function') saveGame(true);
        return true;
    }

    const item = (id, price, color, names) => Object.freeze({ id, price, color, names: Object.freeze(names) });
    const catalogue = Object.freeze({
        shaftColor: Object.freeze([
            item('graphite', 0, '#263640', ['Grafitowy', 'Graphite', 'Graphit', 'Grafiet']),
            item('clear', 0, '#f4f6f7', ['Bezbarwny / biały', 'Clear / white', 'Farblos / weiß', 'Kleurloos / wit']),
            item('crimson', 220, '#b71932', ['Karmazynowy', 'Crimson', 'Karminrot', 'Karmozijn']),
            item('royal-blue', 220, '#1769aa', ['Królewski błękit', 'Royal blue', 'Königsblau', 'Koningsblauw']),
            item('ivory', 280, '#e8e3d7', ['Kość słoniowa', 'Ivory', 'Elfenbein', 'Ivoor']),
            item('emerald', 320, '#087f5b', ['Szmaragdowy', 'Emerald', 'Smaragd', 'Smaragd']),
            item('violet', 360, '#6930a8', ['Fioletowy', 'Violet', 'Violett', 'Violet']),
            item('gold', 650, '#c99516', ['Złoty', 'Gold', 'Gold', 'Goud']),
            item('neon-yellow', 260, '#efd82b', ['Neonowy żółty', 'Neon yellow', 'Neongelb', 'Neongeel']),
            item('teal', 280, '#16a9a3', ['Turkusowy', 'Teal', 'Türkis', 'Turkoois'])
        ]),
        flightColor: Object.freeze([
            item('career-gold', 0, '#f1c40f', ['Career Gold', 'Career Gold', 'Career Gold', 'Career Gold']),
            item('signal-red', 180, '#d71936', ['Czerwień sygnałowa', 'Signal red', 'Signalrot', 'Signaalrood']),
            item('ice-blue', 180, '#28a9e0', ['Lodowy błękit', 'Ice blue', 'Eisblau', 'IJsblauw']),
            item('snow', 200, '#f4f6f7', ['Śnieżny', 'Snow', 'Schneeweiß', 'Sneeuwwit']),
            item('lime', 260, '#75c900', ['Limonkowy', 'Lime', 'Limette', 'Limoen']),
            item('hot-pink', 300, '#e84393', ['Różowy', 'Hot pink', 'Pink', 'Felroze']),
            item('blackout', 340, '#15181d', ['Blackout', 'Blackout', 'Blackout', 'Blackout']),
            item('amber', 380, '#ff8f00', ['Bursztynowy', 'Amber', 'Bernstein', 'Amber']),
            item('navy', 280, '#172958', ['Granatowy', 'Navy', 'Marineblau', 'Marineblauw']),
            item('teal', 280, '#169e9a', ['Turkusowy', 'Teal', 'Türkis', 'Turkoois']),
            item('violet', 300, '#603e91', ['Fioletowy', 'Violet', 'Violett', 'Violet'])
        ]),
        barrelColor: Object.freeze([
            item('tungsten', 0, '#c7cdd1', ['Wolfram', 'Tungsten', 'Wolfram', 'Wolfraam']),
            item('black-titanium', 480, '#333a40', ['Czarny tytan', 'Black titanium', 'Schwarztitan', 'Zwart titanium']),
            item('rose-copper', 520, '#b66d55', ['Różowa miedź', 'Rose copper', 'Rosékupfer', 'Rosékoper']),
            item('champagne', 620, '#c7a54b', ['Szampański', 'Champagne', 'Champagner', 'Champagne']),
            item('electric-blue', 700, '#2367c9', ['Elektryczny błękit', 'Electric blue', 'Elektroblau', 'Elektrisch blauw'])
        ]),
        tipColor: Object.freeze([
            item('steel', 0, '#d9e0e4', ['Stalowy', 'Steel', 'Stahl', 'Staal']),
            item('black', 160, '#262a2e', ['Czarny', 'Black', 'Schwarz', 'Zwart']),
            item('gold-point', 340, '#caa234', ['Złoty', 'Gold', 'Gold', 'Goud']),
            item('copper-point', 300, '#a96643', ['Miedziany', 'Copper', 'Kupfer', 'Koper'])
        ]),
        barrelShape: Object.freeze([
            item('straight', 0, null, ['Prosty', 'Straight', 'Gerade', 'Recht']),
            item('torpedo', 680, null, ['Torpedo', 'Torpedo', 'Torpedo', 'Torpedo']),
            item('scallop', 820, null, ['Scallop — wcięcie', 'Scallop', 'Scallop', 'Scallop']),
            item('bomb', 740, null, ['Bomb — pękaty', 'Bomb', 'Bomb', 'Bomb']),
            item('wide-bomb', 740, null, ['Szeroka bomba', 'Wide Bomb', 'Breite Bombenform', 'Brede bom']),
            item('tapered', 700, null, ['Zwężany', 'Tapered', 'Konisch', 'Taps'])
        ]),
        flightShape: Object.freeze([
            item('standard', 0, null, ['Standard', 'Standard', 'Standard', 'Standaard']),
            item('kite', 340, null, ['Kite', 'Kite', 'Kite', 'Kite']),
            item('pear', 420, null, ['Gruszka', 'Pear', 'Birne', 'Peer']),
            item('slim', 360, null, ['Slim — wąskie', 'Slim', 'Slim', 'Slim']),
            item('no6', 380, null, ['No. 6 — kompaktowe', 'No. 6 — compact', 'No. 6 — kompakt', 'No. 6 — compact']),
            item('shield', 420, null, ['Tarcza', 'Shield', 'Schild', 'Schild']),
            item('delta', 380, null, ['Delta', 'Delta', 'Delta', 'Delta']),
            item('fan', 460, null, ['Wachlarz', 'Fan', 'Fächer', 'Waaier'])
        ]),
        barrelPattern: Object.freeze([
            item('rings', 0, null, ['Klasyczne ringi', 'Classic rings', 'Klassische Ringe', 'Klassieke ringen']),
            item('micro', 460, null, ['Micro grip', 'Micro grip', 'Micro-Grip', 'Microgrip']),
            item('shark', 580, null, ['Shark grip', 'Shark grip', 'Shark-Grip', 'Sharkgrip']),
            item('smooth', 0, null, ['Gładki', 'Smooth', 'Glatt', 'Glad']),
            item('knurled', 640, null, ['Radełkowany — diament', 'Diamond knurl', 'Diamanträndelung', 'Diamantkarteling']),
            item('pixel', 740, null, ['Pixel — frezowana siatka', 'Pixel cuts', 'Pixel-Grip', 'Pixelgrip']),
            item('axial', 680, null, ['Nacięcia wzdłużne', 'Axial cuts', 'Längsrillen', 'Lengtegroeven']),
            item('hybrid', 860, null, ['Hybrydowy — ringi i diament', 'Hybrid — rings & knurl', 'Hybrid — Ringe & Rändelung', 'Hybride — ringen & karteling']),
            item('double-rings', 480, null, ['Podwójne ringi', 'Double rings', 'Doppelringe', 'Dubbele ringen']),
            item('razor', 540, null, ['Razor — ostre nacięcia', 'Razor cuts', 'Razor-Schnitte', 'Razor-groeven']),
            item('wave', 500, null, ['Falowany', 'Wave grip', 'Wellengriff', 'Golfgrip']),
            item('cross-cut', 640, null, ['Krzyżowe nacięcia', 'Cross-cut', 'Kreuzschnitt', 'Kruisgroeven']),
            item('spiral', 700, null, ['Spiralny', 'Spiral grip', 'Spiralgriff', 'Spiraalgrip']),
            item('scalloped-rings', 620, null, ['Zaokrąglone ringi', 'Scalloped rings', 'Gerundete Ringe', 'Afgeronde ringen']),
            item('fine-rounded-rings', 420, null, ['Drobne obłe ringi', 'Fine rounded rings', 'Feine Rundringe', 'Fijne afgeronde ringen']),
            item('square-rings', 520, null, ['Szerokie prostokątne ringi', 'Wide square rings', 'Breite Rechteckringe', 'Brede vierkante ringen']),
            item('honeycomb', 740, null, ['Plaster miodu', 'Honeycomb', 'Wabengriff', 'Honingraatgrip']),
            item('inset-rings', 500, null, ['Głębokie rowki pierścieniowe', 'Deep ring channels', 'Tiefe Ringnuten', 'Diepe ringgroeven']),
            item('clustered-rings', 580, null, ['Grupy czterech ringów', 'Four-ring clusters', 'Vierer-Ringgruppen', 'Groepen van vier ringen']),
            item('stepped-shark', 680, null, ['Schodkowy Shark', 'Stepped shark', 'Stufen-Shark', 'Getrapte sharkgrip']),
            item('beveled-hex', 820, null, ['Sześciokąty z obwódką', 'Beveled hexagons', 'Sechsecke mit Fase', 'Afgeschuinde zeshoeken']),
            item('layered-hex', 920, null, ['Warstwowe sześciokąty', 'Layered hexagons', 'Mehrstufige Sechsecke', 'Gelaagde zeshoeken'])
        ]),
        barrelAccentColor: Object.freeze([
            item('graphite', 0, '#263640', ['Grafitowy', 'Graphite', 'Graphit', 'Grafiet']),
            item('silver', 240, '#ced5db', ['Srebrny', 'Silver', 'Silber', 'Zilver']),
            item('gold', 380, '#c7a54b', ['Złoty', 'Gold', 'Gold', 'Goud']),
            item('copper', 320, '#b66d55', ['Miedziany', 'Copper', 'Kupfer', 'Koper']),
            item('blue', 280, '#2367c9', ['Niebieski', 'Blue', 'Blau', 'Blauw']),
            item('red', 280, '#b71932', ['Czerwony', 'Red', 'Rot', 'Rood']),
            item('teal', 280, '#169e9a', ['Turkusowy', 'Teal', 'Türkis', 'Turkoois'])
        ]),
        barrelAccentStyle: Object.freeze([
            item('grooves', 0, null, ['W nacięciach gripu', 'Inside grip cuts', 'In den Grip-Rillen', 'In de gripgroeven']),
            item('bands', 300, null, ['Dwie strefy koloru', 'Twin colour bands', 'Zwei Farbzonen', 'Twee kleurzones']),
            item('split', 420, null, ['Dwie połówki', 'Two-tone split', 'Zweifarbig geteilt', 'Tweekleurig verdeeld'])
        ]),
        flightAccentColor: Object.freeze([
            item('graphite', 0, '#15181d', ['Grafitowy', 'Graphite', 'Graphit', 'Grafiet']),
            item('white', 160, '#f4f6f7', ['Biały', 'White', 'Weiß', 'Wit']),
            item('gold', 220, '#efd82b', ['Złoty', 'Gold', 'Gold', 'Goud']),
            item('red', 180, '#d71936', ['Czerwony', 'Red', 'Rot', 'Rood']),
            item('blue', 180, '#28a9e0', ['Błękitny', 'Blue', 'Blau', 'Blauw']),
            item('violet', 200, '#8053bb', ['Fioletowy', 'Violet', 'Violett', 'Violet'])
        ]),
        flightPattern: Object.freeze([
            item('stripe', 0, null, ['Ukośny pas', 'Diagonal stripe', 'Diagonalstreifen', 'Diagonale streep']),
            item('solid', 0, null, ['Jednolite', 'Solid', 'Einfarbig', 'Effen']),
            item('chevron', 240, null, ['Chevron', 'Chevron', 'Chevron', 'Chevron']),
            item('split', 220, null, ['Dwa kolory', 'Split colour', 'Zweifarbig', 'Tweekleurig']),
            item('hex', 340, null, ['Plaster miodu', 'Honeycomb', 'Waben', 'Honingraat']),
            item('lightning', 280, null, ['Błyskawice', 'Lightning', 'Blitze', 'Bliksem']),
            item('checker', 240, null, ['Szachownica', 'Checkerboard', 'Schachbrett', 'Schaakbord']),
            item('sunburst', 320, null, ['Promienie', 'Sunburst', 'Strahlen', 'Zonnestralen']),
            item('circuit', 360, null, ['Obwody', 'Circuit', 'Leiterbahnen', 'Printplaat']),
            item('contour', 300, null, ['Kontury', 'Contour', 'Konturen', 'Contouren']),
            item('crown', 380, null, ['Korona', 'Crown', 'Krone', 'Kroon']),
            item('target', 300, null, ['Tarcza', 'Target', 'Zielscheibe', 'Doelwit']),
            item('dots', 220, null, ['Kropki', 'Dots', 'Punkte', 'Stippen']),
            item('flames', 340, null, ['Płomienie', 'Flames', 'Flammen', 'Vlammen']),
            item('waves', 280, null, ['Fale', 'Waves', 'Wellen', 'Golven']),
            item('tartan', 360, null, ['Kratka tartan', 'Tartan', 'Tartan', 'Schotse ruit']),
            item('arrows', 300, null, ['Strzałki', 'Arrows', 'Pfeile', 'Pijlen']),
            item('stars', 320, null, ['Gwiazdy', 'Stars', 'Sterne', 'Sterren']),
            item('camo', 380, null, ['Kamuflaż', 'Camo', 'Tarnmuster', 'Camouflage'])
        ]),
        tipLength: Object.freeze([
            item('26', 180, null, ['26 mm', '26 mm', '26 mm', '26 mm']),
            item('30', 0, null, ['30 mm', '30 mm', '30 mm', '30 mm']),
            item('35', 220, null, ['35 mm', '35 mm', '35 mm', '35 mm']),
            item('40', 240, null, ['40 mm', '40 mm', '40 mm', '40 mm']),
            item('50', 320, null, ['50 mm', '50 mm', '50 mm', '50 mm'])
        ]),
        tipStyle: Object.freeze([
            item('smooth', 0, null, ['Gładki', 'Smooth', 'Glatt', 'Glad']),
            item('ringed', 220, null, ['Ring grip', 'Ring grip', 'Ring-Grip', 'Ringgrip']),
            item('etched', 280, null, ['Micro grip', 'Micro grip', 'Micro-Grip', 'Microgrip']),
            item('ringed-front', 240, null, ['Ringi z przodu', 'Front ring grip', 'Ring-Grip vorne', 'Ringgrip vooraan']),
            item('ringed-rear', 260, null, ['Ringi przy barrelu', 'Rear ring grip', 'Ring-Grip am Barrel', 'Ringgrip bij de barrel']),
            item('spiral', 360, null, ['Spiralny', 'Spiral grip', 'Spiral-Grip', 'Spiraalgrip']),
            item('diamond', 380, null, ['Diamentowy', 'Diamond grip', 'Diamant-Grip', 'Diamantgrip']),
            item('fluted', 340, null, ['Podłużne nacięcia', 'Fluted', 'Längsrillen', 'Lengtegroeven']),
            item('dual-grip', 420, null, ['Podwójny grip', 'Dual grip', 'Doppel-Grip', 'Dubbele grip']),
            item('tapered', 300, null, ['Wydłużone przejście', 'Extended taper', 'Langer Übergang', 'Verlengde overgang'])
        ]),
        shaftLength: Object.freeze([
            item('35', 0, null, ['35 mm — intermediate', '35 mm — intermediate', '35 mm — intermediate', '35 mm — intermediate']),
            item('28', 200, null, ['28 mm — krótki', '28 mm — short', '28 mm — kurz', '28 mm — kort']),
            item('41', 240, null, ['41 mm — długi', '41 mm — long', '41 mm — lang', '41 mm — lang']),
            item('50', 280, null, ['50 mm', '50 mm', '50 mm', '50 mm']),
            item('55', 300, null, ['55 mm', '55 mm', '55 mm', '55 mm']),
            item('65', 320, null, ['65 mm — bardzo długi', '65 mm — extra long', '65 mm — extra lang', '65 mm — extra lang'])
        ]),
        shaftStyle: Object.freeze([
            item('nylon', 0, null, ['Nylon', 'Nylon', 'Nylon', 'Nylon']),
            item('aluminium', 360, null, ['Aluminium', 'Aluminium', 'Aluminium', 'Aluminium']),
            item('carbon', 520, null, ['Włókno węglowe', 'Carbon fibre', 'Carbonfaser', 'Koolstofvezel']),
            item('clear', 280, null, ['Przezroczysty poliwęglan', 'Clear polycarbonate', 'Transparentes Polycarbonat', 'Transparant polycarbonaat'])
        ]),
        flightSystem: Object.freeze([
            item('separate', 0, null, ['Osobny shaft i piórko', 'Separate shaft and flight', 'Schaft und Flight getrennt', 'Losse shaft en flight']),
            item('integrated-solid', 650, null, ['Zintegrowany — nieprzezroczysty', 'Integrated — opaque', 'Integriert — undurchsichtig', 'Geïntegreerd — ondoorzichtig']),
            item('integrated-clear', 750, null, ['Zintegrowany — przezroczysty', 'Integrated — transparent', 'Integriert — transparent', 'Geïntegreerd — transparant']),
            item('integrated-ribbed', 850, null, ['Zintegrowany — żebrowany', 'Integrated — ribbed', 'Integriert — gerippt', 'Geïntegreerd — geribbeld']),
            item('integrated-frosted', 800, null, ['Zintegrowany — matowy', 'Integrated — frosted', 'Integriert — matt', 'Geïntegreerd — mat']),
            item('integrated-vector', 850, null, ['Vector Flex', 'Vector Flex', 'Vector Flex', 'Vector Flex']),
            item('integrated-aero', 880, null, ['Aero Arc', 'Aero Arc', 'Aero Arc', 'Aero Arc']),
            item('integrated-prism', 950, null, ['Prism Fuse', 'Prism Fuse', 'Prism Fuse', 'Prism Fuse']),
            item('integrated-soft', 900, null, ['Soft Form', 'Soft Form', 'Soft Form', 'Soft Form']),
            item('cup-lock', 950, null, ['Cup Lock', 'Cup Lock', 'Cup Lock', 'Cup Lock'])
        ]),
        integratedColor: Object.freeze([
            item('white', 0, '#f4f6f7', ['Biały / bezbarwny', 'White / clear', 'Weiß / farblos', 'Wit / kleurloos']),
            item('violet', 260, '#713cc4', ['Fioletowy', 'Violet', 'Violett', 'Violet']),
            item('royal-blue', 220, '#1556db', ['Królewski błękit', 'Royal blue', 'Königsblau', 'Koningsblauw']),
            item('teal', 220, '#14a6a0', ['Turkusowy', 'Teal', 'Türkis', 'Turkoois']),
            item('neon-yellow', 260, '#c8f51a', ['Neonowy żółty', 'Neon yellow', 'Neongelb', 'Neongeel']),
            item('black', 220, '#242935', ['Czarny / dymiony', 'Black / smoke', 'Schwarz / Rauch', 'Zwart / rook']),
            item('red', 220, '#dc2547', ['Czerwony', 'Red', 'Rot', 'Rood']),
            item('orange', 240, '#ff8b24', ['Pomarańczowy', 'Orange', 'Orange', 'Oranje'])
        ])
    });
    const categoryKeys = Object.freeze(Object.keys(catalogue));
    const dartCustomizationVersion = 9;
    const integratedPartColors = root.dartModel.integratedPartColorFields;
    const customColorFields = Object.freeze(['barrelColor', 'barrelAccentColor', 'shaftColor', 'tipColor',
        'flightColor', 'flightAccentColor', 'integratedColor', ...integratedPartColors]);
    const validCustomColor = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
    const defaults = Object.freeze({ ...Object.fromEntries(categoryKeys.map(key => [key, catalogue[key][0].id])), tipLength: '30' });
    const parts = Object.freeze({ barrel: ['barrelShape', 'barrelPattern', 'barrelColor', 'barrelAccentColor', 'barrelAccentStyle'],
        flights: ['flightShape', 'flightColor', 'integratedFlightColor', 'flightAccentColor', 'flightPattern'],
        shaft: ['flightSystem', 'shaftLength', 'integratedColor', 'integratedShaftColor', 'lockingRingColor', 'shaftStyle', 'shaftColor'], point: ['tipStyle', 'tipColor'] });
    let activePart = 'barrel';
    let previewSelection = null;
    const referenceGripImageCache = new Map();

    const kitSlotText = {
        pl: { title: 'Twoje zestawy', hint: '3 wolne sloty na własne zestawy. Zapisujesz założone elementy, wraz z gripem, wymiarami, kolorami i grafiką piórek. Przymierzane elementy nie są zapisywane.',
            slot: 'Slot {number}', empty: 'Pusty slot', name: 'Własna nazwa (opcjonalnie)', save: 'Zapisz zestaw', load: 'Wczytaj', rename: 'Zmień nazwę', clear: 'Wyczyść',
            saved: 'Ostatni zapis: {date}', overwrite: 'Zastąpić zestaw w slocie „{name}” aktualnie założonymi lotkami?', remove: 'Wyczyścić slot „{name}”? Założone lotki pozostaną bez zmian.',
            done: 'Zapisano zestaw w slocie {number}.', loaded: 'Wczytano zestaw ze slotu {number}.', renamed: 'Zmieniono nazwę slotu {number}.', cleared: 'Wyczyszczono slot {number}.',
            unavailable: 'Nie można wczytać tego zestawu: brakuje zakupionych elementów lub zapis jest nieprawidłowy.', saveFailed: 'Zmiana pozostaje w bieżącej grze, ale zapis w przeglądarce się nie powiódł. Wyeksportuj karierę do JSON, aby ją zachować.' },
        en: { title: 'Your dart sets', hint: '3 free slots for your own sets. Save equipped parts, including grip, dimensions, colours and flight artwork. Items being tried on are not saved.',
            slot: 'Slot {number}', empty: 'Empty slot', name: 'Custom name (optional)', save: 'Save set', load: 'Load', rename: 'Rename', clear: 'Clear',
            saved: 'Last saved: {date}', overwrite: 'Replace the set in “{name}” with your currently equipped darts?', remove: 'Clear “{name}”? Your equipped darts will stay unchanged.',
            done: 'Set saved in slot {number}.', loaded: 'Set loaded from slot {number}.', renamed: 'Slot {number} renamed.', cleared: 'Slot {number} cleared.',
            unavailable: 'This set cannot be loaded: purchased parts are missing or the saved set is invalid.', saveFailed: 'The change remains in your current game, but browser saving failed. Export your career to JSON to preserve it.' },
        de: { title: 'Deine Dartsets', hint: '3 freie Plätze für eigene Sets. Gespeichert werden ausgerüstete Teile mit Grip, Maßen, Farben und Flight-Motiv. Vorschauartikel werden nicht gespeichert.',
            slot: 'Platz {number}', empty: 'Leerer Platz', name: 'Eigener Name (optional)', save: 'Set speichern', load: 'Laden', rename: 'Umbenennen', clear: 'Leeren',
            saved: 'Zuletzt gespeichert: {date}', overwrite: 'Das Set in „{name}“ durch deine aktuell ausgerüsteten Darts ersetzen?', remove: '„{name}“ leeren? Deine ausgerüsteten Darts bleiben unverändert.',
            done: 'Set auf Platz {number} gespeichert.', loaded: 'Set von Platz {number} geladen.', renamed: 'Platz {number} umbenannt.', cleared: 'Platz {number} geleert.',
            unavailable: 'Dieses Set kann nicht geladen werden: Gekaufte Teile fehlen oder das Set ist ungültig.', saveFailed: 'Die Änderung bleibt im aktuellen Spiel, konnte aber nicht im Browser gespeichert werden. Exportiere deine Karriere als JSON.' },
        nl: { title: 'Jouw dartsets', hint: '3 vrije slots voor eigen sets. Bewaar gebruikte onderdelen met grip, afmetingen, kleuren en flightafbeelding. Onderdelen in de voorbeeldweergave worden niet opgeslagen.',
            slot: 'Slot {number}', empty: 'Leeg slot', name: 'Eigen naam (optioneel)', save: 'Set opslaan', load: 'Laden', rename: 'Hernoemen', clear: 'Wissen',
            saved: 'Laatst opgeslagen: {date}', overwrite: 'De set in “{name}” vervangen door je huidige darts?', remove: '“{name}” wissen? Je huidige darts blijven ongewijzigd.',
            done: 'Set opgeslagen in slot {number}.', loaded: 'Set uit slot {number} geladen.', renamed: 'Slot {number} hernoemd.', cleared: 'Slot {number} gewist.',
            unavailable: 'Deze set kan niet worden geladen: gekochte onderdelen ontbreken of de opslag is ongeldig.', saveFailed: 'De wijziging blijft in je huidige spel, maar opslaan in de browser is mislukt. Exporteer je carrière naar JSON om deze te bewaren.' }
    };
    let kitSlotNotice = null;
    const validKitSlotIndex = index => Number.isInteger(index) && index >= 0 && index < 3;
    const copyKitSelection = selected => ({ ...selected, gripZones: { ...selected.gripZones },
        gripSections: [...selected.gripSections], gripRegions: selected.gripRegions?.map(region => ({ ...region })) ?? null,
        barrelPaint: root.dartModel.normalizeBarrelPaint(selected.barrelPaint),
        barrelRecesses: root.dartModel.normalizeBarrelRecesses(selected.barrelRecesses, selected.barrelLength) });
    function trKitSlot(key, values = {}) {
        const lang = typeof currentLang === 'string' && kitSlotText[currentLang] ? currentLang : 'pl';
        return kitSlotText[lang][key].replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ''));
    }
    function normalizeDartKitConfiguration(raw) {
        if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
        const selected = raw.selected;
        if (!selected || typeof selected !== 'object' || Array.isArray(selected)
            || categoryKeys.some(key => key !== 'tipLength' && !catalogue[key].some(item => item.id === selected[key]))
            || root.dartModel.normalizeTipLength(selected.tipLength) === null
            || (Object.hasOwn(selected, 'tipGripFull') && typeof selected.tipGripFull !== 'boolean')
            || (Object.hasOwn(selected, 'tipFinish') && selected.tipFinish !== root.dartModel.normalizeTipFinish(selected.tipFinish))
            || (Object.hasOwn(selected, 'tipJoint') && selected.tipJoint !== root.dartModel.normalizeTipJoint(selected.tipJoint))
            || (Object.hasOwn(selected, 'barrelNose') && !root.dartModel.barrelNoses.includes(selected.barrelNose))
            || (Object.hasOwn(selected, 'shaftInscription')
                && selected.shaftInscription !== root.dartModel.normalizeShaftInscription(selected.shaftInscription))
            || !Number.isInteger(selected.weightGrams) || selected.weightGrams < 12 || selected.weightGrams > 40
            || !Number.isInteger(selected.barrelLength) || root.dartModel.normalizeBarrelLength(selected.barrelLength) === null
            || selected.barrelDiameter !== root.dartModel.normalizeBarrelDiameter(selected.barrelDiameter)
            || !isDartOptionCompatible('shaftLength', selected.shaftLength, selected)) return null;
        const validGrip = id => catalogue.barrelPattern.some(item => item.id === id);
        if (!selected.gripZones || ['front', 'middle', 'rear'].some(zone => !validGrip(selected.gripZones[zone]))
            || !Array.isArray(selected.gripSections) || selected.gripSections.length !== 9 || !selected.gripSections.every(validGrip)
            || (Object.hasOwn(selected, 'rearGripPattern') && !validGrip(selected.rearGripPattern))
            || !root.dartModel.validGripRegions(selected.gripRegions, selected.barrelLength)
            || (Object.hasOwn(selected, 'barrelRecesses') && !root.dartModel.validBarrelRecesses(selected.barrelRecesses, selected.barrelLength))
            || !root.dartModel.validBarrelPaint(selected.barrelPaint ?? null)) return null;
        if (raw.flightArtwork !== null && !root.dartModel.validFlightArtwork(raw.flightArtwork)) return null;
        if (raw.flightArtworkFaces != null && !root.dartModel.validFlightArtworkFaces(raw.flightArtworkFaces)) return null;
        if (raw.dartEntryAngle !== null && (!Number.isInteger(raw.dartEntryAngle) || raw.dartEntryAngle < -10 || raw.dartEntryAngle > 45)) return null;
        const customColors = {};
        for (const key of customColorFields) {
            if (Object.hasOwn(raw.customColors || {}, key)) {
                if (!validCustomColor(raw.customColors[key])) return null;
                customColors[key] = raw.customColors[key].toLowerCase();
            }
        }
        const clean = Object.fromEntries(categoryKeys.map(key => [key, selected[key]]));
        clean.tipLength = String(root.dartModel.normalizeTipLength(selected.tipLength));
        clean.tipGripFull = selected.tipGripFull === true;
        clean.tipFinish = root.dartModel.normalizeTipFinish(selected.tipFinish);
        clean.tipJoint = root.dartModel.normalizeTipJoint(selected.tipJoint);
        clean.barrelNose = root.dartModel.normalizeBarrelNose(selected.barrelNose);
        clean.shaftInscription = root.dartModel.normalizeShaftInscription(selected.shaftInscription);
        clean.rearGripPattern = root.dartModel.normalizeRearGripPattern(selected.rearGripPattern);
        Object.assign(clean, { weightGrams: selected.weightGrams, barrelLength: selected.barrelLength,
            barrelDiameter: selected.barrelDiameter, gripZones: Object.fromEntries(['front', 'middle', 'rear'].map(zone => [zone, selected.gripZones[zone]])),
            gripSections: [...selected.gripSections], gripRegions: root.dartModel.normalizeGripRegions(selected.gripRegions, selected.barrelLength),
            barrelPaint: root.dartModel.normalizeBarrelPaint(selected.barrelPaint),
            barrelRecesses: root.dartModel.normalizeBarrelRecesses(selected.barrelRecesses, selected.barrelLength) });
        return { selected: clean, customColors, flightArtwork: raw.flightArtwork,
            ...(raw.flightArtworkFaces ? { flightArtworkFaces: raw.flightArtworkFaces } : {}),
            flightArtworkName: raw.flightArtwork || raw.flightArtworkFaces ? String(raw.flightArtworkName || '').slice(0, 60) : '',
            dartEntryAngle: raw.dartEntryAngle };
    }
    function normalizeDartKitSlots(candidate) {
        if (!candidate || typeof candidate !== 'object') return [null, null, null];
        const previous = Array.isArray(candidate.dartKitSlots) ? candidate.dartKitSlots : [];
        candidate.dartKitSlots = Array.from({ length: 3 }, (_, index) => {
            const slot = previous[index];
            const configuration = slot?.version === 1 ? normalizeDartKitConfiguration(slot.configuration) : null;
            return configuration ? { version: 1, name: typeof slot.name === 'string' ? slot.name.trim().slice(0, 40) : '',
                savedAt: Number.isFinite(slot.savedAt) && slot.savedAt > 0 && slot.savedAt <= 8640000000000000 ? slot.savedAt : 0, configuration } : null;
        });
        return candidate.dartKitSlots;
    }
    function kitSlotChangeAllowed(index) {
        return validKitSlotIndex(index) && typeof player !== 'undefined' && !!player?.name
            && !(typeof isCareerSlotOperationBusy === 'function' && isCareerSlotOperationBusy())
            && !(typeof isTournamentSimulationBusy === 'function' && isTournamentSimulationBusy());
    }
    function kitSlotLabel(slot, index) { return slot?.name || trKitSlot('slot', { number: index + 1 }); }
    function updateKitSlotNotice(key, index, owner = player) {
        if (typeof player === 'undefined' || player !== owner) return;
        kitSlotNotice = { owner, key, number: index + 1 };
        const status = typeof document !== 'undefined' && document.getElementById('dart-kit-slot-status');
        if (status) status.textContent = trKitSlot(key, { number: index + 1 });
    }
    function saveKitSlotChange(key, index) {
        const owner = player;
        const finish = success => updateKitSlotNotice(success === false ? 'saveFailed' : key, index, owner);
        if (typeof saveGame !== 'function') { finish(true); return; }
        try { Promise.resolve(saveGame(true)).then(finish, () => finish(false)); }
        catch (_) { finish(false); }
    }
    function refreshKitSlotPanel() {
        if (typeof document === 'undefined') return;
        const panel = document.getElementById('dart-kit-slots');
        if (panel) panel.outerHTML = dartKitSlotsMarkup();
    }
    function saveDartKitSlot(index, name) {
        if (!kitSlotChangeAllowed(index)) return false;
        const slots = normalizeDartKitSlots(player), old = slots[index];
        if (old && typeof confirm === 'function' && !confirm(trKitSlot('overwrite', { name: kitSlotLabel(old, index) }))) return false;
        const state = normalizeDartCustomization(player), selected = copyKitSelection(state.selected);
        // A system change may leave an incompatible, inactive shaft length in the editor.
        selected.shaftLength = isDartOptionCompatible('shaftLength', selected.shaftLength, selected) ? selected.shaftLength : defaults.shaftLength;
        const configuration = normalizeDartKitConfiguration({ selected, customColors: { ...state.customColors }, flightArtwork: state.flightArtwork,
            flightArtworkFaces: state.flightArtworkFaces, flightArtworkName: state.flightArtworkName, dartEntryAngle: getDartEntryAngleForPlayer(player) });
        if (!configuration) return false;
        slots[index] = { version: 1, name: typeof name === 'string' ? name.trim().slice(0, 40) : old?.name || '', savedAt: Date.now(), configuration };
        kitSlotNotice = null; refreshKitSlotPanel(); saveKitSlotChange('done', index); return true;
    }
    function loadDartKitSlot(index) {
        if (!kitSlotChangeAllowed(index)) return false;
        const slot = normalizeDartKitSlots(player)[index];
        if (!slot) return false;
        const state = normalizeDartCustomization(player), config = slot.configuration;
        const grips = [...Object.values(config.selected.gripZones), ...config.selected.gripSections, config.selected.rearGripPattern,
            ...(config.selected.gripRegions || []).map(region => region.pattern)];
        if (categoryKeys.some(key => key !== 'tipLength' && !state.owned[key].includes(config.selected[key]))
            || grips.some(id => !state.owned.barrelPattern.includes(id))) {
            updateKitSlotNotice('unavailable', index); return false;
        }
        state.selected = copyKitSelection(config.selected); state.customColors = { ...config.customColors };
        state.flightArtwork = config.flightArtwork; state.flightArtworkFaces = config.flightArtworkFaces || null;
        state.flightArtworkName = config.flightArtworkName;
        if (config.dartEntryAngle === null) delete player.dartEntryAngle; else player.dartEntryAngle = config.dartEntryAngle;
        previewSelection = null; kitSlotNotice = null; notifyChange();
        if (typeof showShopScreen === 'function') showShopScreen(); else refreshPreview();
        refreshKitSlotPanel(); saveKitSlotChange('loaded', index); return true;
    }
    function renameDartKitSlot(index, name) {
        if (!kitSlotChangeAllowed(index) || typeof name !== 'string') return false;
        const slot = normalizeDartKitSlots(player)[index]; if (!slot) return false;
        slot.name = name.trim().slice(0, 40); kitSlotNotice = null; refreshKitSlotPanel(); saveKitSlotChange('renamed', index); return true;
    }
    function clearDartKitSlot(index) {
        if (!kitSlotChangeAllowed(index)) return false;
        const slots = normalizeDartKitSlots(player), slot = slots[index]; if (!slot) return false;
        if (typeof confirm === 'function' && !confirm(trKitSlot('remove', { name: kitSlotLabel(slot, index) }))) return false;
        slots[index] = null; kitSlotNotice = null; refreshKitSlotPanel(); saveKitSlotChange('cleared', index); return true;
    }
    function dartKitSlotsMarkup() {
        const slots = normalizeDartKitSlots(player), locale = { pl: 'pl-PL', en: 'en-GB', de: 'de-DE', nl: 'nl-NL' }[currentLang] || 'pl-PL';
        return `<section id="dart-kit-slots" class="dart-kit-slots"><h5>${escapeHtml(trKitSlot('title'))}</h5><p>${escapeHtml(trKitSlot('hint'))}</p>
            <div class="dart-kit-slot-list">${slots.map((slot, index) => `<article class="dart-kit-slot" data-dart-kit-slot="${index}">
                <h6>${escapeHtml(trKitSlot('slot', { number: index + 1 }))}</h6><p>${escapeHtml(slot ? trKitSlot('saved', { date: slot.savedAt ? new Date(slot.savedAt).toLocaleString(locale) : '—' }) : trKitSlot('empty'))}</p>
                ${slot ? dartKitThumbnailMarkup(slot.configuration, index) : '<div class="dart-kit-slot-empty" aria-hidden="true">—</div>'}
                <label for="dart-kit-name-${index}">${escapeHtml(trKitSlot('name'))}</label><input id="dart-kit-name-${index}" type="text" maxlength="40" value="${escapeHtml(slot?.name || '')}" autocomplete="off"/>
                <div class="dart-kit-slot-actions"><button type="button" data-kit-save="${index}" onclick="saveDartKitSlot(${index},document.getElementById('dart-kit-name-${index}').value)">${escapeHtml(trKitSlot('save'))}</button>
                <button type="button" data-kit-load="${index}" onclick="loadDartKitSlot(${index})" ${slot ? '' : 'disabled'}>${escapeHtml(trKitSlot('load'))}</button>
                <button type="button" data-kit-rename="${index}" onclick="renameDartKitSlot(${index},document.getElementById('dart-kit-name-${index}').value)" ${slot ? '' : 'disabled'}>${escapeHtml(trKitSlot('rename'))}</button>
                <button type="button" data-kit-clear="${index}" onclick="clearDartKitSlot(${index})" ${slot ? '' : 'disabled'}>${escapeHtml(trKitSlot('clear'))}</button></div></article>`).join('')}</div>
            <p id="dart-kit-slot-status" role="status" aria-live="polite">${escapeHtml(kitSlotNotice?.owner === player ? trKitSlot(kitSlotNotice.key, kitSlotNotice) : '')}</p></section>`;
    }

    function dartKitThumbnailMarkup(configuration, index) {
        const owner = { dartCustomization: configuration };
        const loadout = buildLoadout(configuration.selected, 'career', owner), dimensions = root.dartModel.dimensions(root.dartModel.normalize(loadout));
        const measurements = tr('measurements').replace('{tip}', loadout.tipLength).replace('{barrel}', loadout.barrelLength)
            .replace('{shaft}', loadout.shaftLength).replace('{weight}', loadout.weightGrams) + ` · Ø ${(dimensions.barrelRadius * 2).toFixed(1)} mm`;
        return `<div class="dart-kit-slot-preview" data-kit-preview="${index}">${previewMarkup(loadout, `kit-slot-${index}`)}</div>
            <p class="dart-kit-slot-dimensions" data-kit-dimensions="${index}">${escapeHtml(measurements)}</p>`;
    }

    function languageIndex() {
        return { pl: 0, en: 1, de: 2, nl: 3 }[typeof currentLang === 'string' ? currentLang : 'pl'] ?? 0;
    }
    function tr(key) {
        const lang = typeof currentLang === 'string' && text[currentLang] ? currentLang : 'pl';
        return text[lang][key] || text.pl[key] || key;
    }
    function nameOf(entry) { return entry.names[languageIndex()] || entry.names[0]; }
    function findItem(category, id) { return catalogue[category]?.find(entry => entry.id === id)
        || catalogue[category]?.find(entry => entry.id === defaults[category]); }
    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
    }

    function normalizeDartCustomization(candidate) {
        if (!candidate || typeof candidate !== 'object') return null;
        const previous = candidate.dartCustomization && typeof candidate.dartCustomization === 'object'
            ? candidate.dartCustomization : {};
        const selected = previous.selected && typeof previous.selected === 'object' ? previous.selected : {};
        const owned = previous.owned && typeof previous.owned === 'object' ? previous.owned : {};
        const artwork = typeof root.dartModel?.validFlightArtwork === 'function' && root.dartModel.validFlightArtwork(previous.flightArtwork)
            ? previous.flightArtwork : null;
        const artworkFaces = root.dartModel.validFlightArtworkFaces(previous.flightArtworkFaces)
            ? previous.flightArtworkFaces : null;
        const customColors = previous.customColors && typeof previous.customColors === 'object' && !Array.isArray(previous.customColors)
            ? previous.customColors : {};
        const normalized = { version: dartCustomizationVersion, selected: {}, owned: {}, customColors: {}, flightArtwork: artwork,
            ...(artworkFaces ? { flightArtworkFaces: artworkFaces } : {}),
            flightArtworkName: artwork || artworkFaces ? String(previous.flightArtworkName || '').slice(0, 60) : '' };
        customColorFields.forEach(field => {
            if (Object.hasOwn(customColors, field) && validCustomColor(customColors[field]))
                normalized.customColors[field] = customColors[field].toLowerCase();
        });
        categoryKeys.forEach(category => {
            const validIds = new Set(catalogue[category].map(entry => entry.id));
            const migrate = id => category === 'tipLength' ? ({ '32': '30', '38': '40', '45': '50' }[id] || id) : id;
            const collection = Array.isArray(owned[category]) ? owned[category].map(migrate).filter(id => validIds.has(id)) : [];
            normalized.owned[category] = [...new Set([...catalogue[category].filter(entry => entry.price === 0).map(entry => entry.id), ...collection])];
            const migratedChoice = migrate(selected[category]);
            const choice = validIds.has(migratedChoice) && normalized.owned[category].includes(migratedChoice)
                ? migratedChoice : defaults[category];
            normalized.selected[category] = choice;
        });
        if (previous.version >= dartCustomizationVersion) {
            const tipLength = root.dartModel.normalizeTipLength(selected.tipLength);
            if (tipLength !== null) normalized.selected.tipLength = String(tipLength);
        }
        normalized.selected.tipGripFull = selected.tipGripFull === true;
        normalized.selected.tipFinish = root.dartModel.normalizeTipFinish(selected.tipFinish);
        normalized.selected.tipJoint = root.dartModel.normalizeTipJoint(selected.tipJoint);
        normalized.selected.barrelNose = root.dartModel.normalizeBarrelNose(selected.barrelNose);
        normalized.selected.shaftInscription = root.dartModel.normalizeShaftInscription(selected.shaftInscription);
        const savedZones = selected.gripZones && typeof selected.gripZones === 'object' ? selected.gripZones : {};
        normalized.selected.gripZones = Object.fromEntries(['front', 'middle', 'rear'].map(zone => [zone,
            normalized.owned.barrelPattern.includes(savedZones[zone]) ? savedZones[zone] : normalized.selected.barrelPattern]));
        const savedSections = Array.isArray(selected.gripSections) && selected.gripSections.length === 9
            ? selected.gripSections : [];
        normalized.selected.gripSections = Array.from({ length: 9 }, (_, index) =>
            normalized.owned.barrelPattern.includes(savedSections[index]) ? savedSections[index]
                : normalized.selected.gripZones[['front', 'middle', 'rear'][Math.floor(index / 3)]]);
        normalized.selected.rearGripPattern = normalized.owned.barrelPattern.includes(selected.rearGripPattern)
            ? selected.rearGripPattern : 'smooth';
        const weight = Number(selected.weightGrams);
        normalized.selected.weightGrams = Number.isInteger(weight) && weight >= 12 && weight <= 40 ? weight : 23;
        normalized.selected.barrelLength = root.dartModel.normalizeBarrelLength(selected.barrelLength) ?? 50;
        normalized.selected.barrelDiameter = root.dartModel.normalizeBarrelDiameter(selected.barrelDiameter);
        normalized.selected.barrelPaint = root.dartModel.normalizeBarrelPaint(selected.barrelPaint);
        normalized.selected.barrelRecesses = root.dartModel.normalizeBarrelRecesses(selected.barrelRecesses, normalized.selected.barrelLength);
        normalized.selected.gripRegions = root.dartModel.normalizeGripRegions(selected.gripRegions,normalized.selected.barrelLength);
        if (normalized.selected.gripRegions) normalized.selected.gripRegions = normalized.selected.gripRegions
            .filter(region => normalized.owned.barrelPattern.includes(region.pattern));
        candidate.dartCustomization = normalized;
        return normalized;
    }

    function hashIdentity(candidate) {
        const identity = [candidate?.id, candidate?.sourceName, candidate?.name, candidate?.country, candidate?.birthYear]
            .filter(value => value !== undefined && value !== null).join('|') || 'darts-career-ai';
        let hash = 2166136261;
        for (let i = 0; i < identity.length; i++) {
            hash ^= identity.charCodeAt(i);
            hash = Math.imul(hash, 16777619);
        }
        return hash >>> 0;
    }

    function isCareerPlayer(candidate) {
        if (!candidate || typeof player === 'undefined' || !player) return false;
        if (candidate === player) return true;
        try { return typeof samePlayer === 'function' && samePlayer(candidate, player); }
        catch (_error) { return false; }
    }

    function aiSelections(candidate) {
        const hash = hashIdentity(candidate);
        const picks = {};
        categoryKeys.forEach((category, index) => {
            // Keep the combinations assigned to existing AI players stable when adding editor options.
            let list = catalogue[category];
            if (category === 'shaftLength') list = list.filter(entry => ['28', '35', '41'].includes(entry.id));
            if (category === 'barrelPattern') list = list.filter(entry => !root.dartModel.referenceGripPatterns.includes(entry.id));
            if (category === 'shaftStyle' || category === 'shaftColor') list = list.filter(entry => entry.id !== 'clear');
            if (category === 'flightSystem') list = list.filter(entry => {
                const profile = root.dartModel.flightSystemProfile(entry.id);
                return !profile.stem && !profile.lockingRing;
            });
            const mixed = Math.imul(hash ^ Math.imul(index + 3, 0x9e3779b1), 0x85ebca6b) >>> 0;
            picks[category] = list[mixed % list.length].id;
        });
        return picks;
    }

    function buildLoadout(selections, source, owner, trying = {}) {
        const values = Object.fromEntries(categoryKeys.map(category => [category, findItem(category, selections[category])]));
        if (source === 'career') customColorFields.forEach(field => {
            const color = owner?.dartCustomization?.customColors?.[field];
            if (validCustomColor(color) && !Object.hasOwn(trying, field))
                values[field] = { ...values[field], id: 'custom', color };
        });
        const flightSystem = values.flightSystem.id, integrated = flightSystem !== 'separate';
        const shaftLength = root.dartModel.shaftLengths(flightSystem).includes(Number(values.shaftLength.id))
            ? Number(values.shaftLength.id) : Number(defaults.shaftLength);
        const barrelLength = root.dartModel.normalizeBarrelLength(selections.barrelLength) ?? 50;
        const shaft = integrated ? values.integratedShaftColor ?? values.integratedColor : values.shaftColor;
        const flight = integrated ? values.integratedFlightColor ?? values.integratedColor : values.flightColor;
        const partColorOverrides = Object.fromEntries(integratedPartColors.map(field => [field, values[field]?.color ?? null]));
        const systemColors = { flightSystem, integratedColor: values.integratedColor.color, ...partColorOverrides };
        const factoryColors = root.dartModel.flightSystemProfile(flightSystem).partColors;
        return Object.freeze({
            source,
            shaftColorId: factoryColors && !values.integratedShaftColor ? 'system' : shaft.id,
            shaftColor: integrated ? root.dartModel.flightSystemPartColor(systemColors, 'integratedShaftColor') : shaft.color,
            flightColorId: factoryColors && !values.integratedFlightColor ? 'system' : flight.id,
            flightColor: integrated ? root.dartModel.flightSystemPartColor(systemColors, 'integratedFlightColor') : flight.color,
            ...systemColors,
            integratedColorId: values.integratedColor.id,
            barrelColorId: values.barrelColor.id, barrelColor: values.barrelColor.color,
            tipColorId: values.tipColor.id, tipColor: values.tipColor.color,
            barrelShape: values.barrelShape.id, barrelNose: root.dartModel.normalizeBarrelNose(selections.barrelNose),
            flightShape: values.flightShape.id,
            barrelPattern: values.barrelPattern.id, patternAccent: values.flightAccentColor.color,
            gripZones: { ...selections.gripZones },
            gripSections: selections.gripSections ? [...selections.gripSections] : undefined,
            rearGripPattern: root.dartModel.normalizeRearGripPattern(selections.rearGripPattern),
            gripRegions: root.dartModel.normalizeGripRegions(selections.gripRegions, barrelLength),
            barrelRecesses: root.dartModel.normalizeBarrelRecesses(selections.barrelRecesses, barrelLength),
            weightGrams: Number(selections.weightGrams) || 23,
            barrelLength,
            barrelDiameter: root.dartModel.normalizeBarrelDiameter(selections.barrelDiameter),
            barrelAccentColorId: values.barrelAccentColor.id, barrelAccentColor: values.barrelAccentColor.color,
            barrelAccentStyle: values.barrelAccentStyle.id,
            barrelPaint: root.dartModel.normalizeBarrelPaint(selections.barrelPaint),
            flightAccentColorId: values.flightAccentColor.id, flightAccentColor: values.flightAccentColor.color,
            flightPattern: values.flightPattern.id,
            flightArtwork: source === 'career' ? owner?.dartCustomization?.flightArtwork || null : null,
            ...(source === 'career' && owner?.dartCustomization?.flightArtworkFaces
                ? { flightArtworkFaces: owner.dartCustomization.flightArtworkFaces } : {}),
            tipLength: root.dartModel.normalizeTipLength(selections.tipLength) ?? Number(defaults.tipLength),
            tipStyle: values.tipStyle.id, tipGripFull: selections.tipGripFull === true,
            tipFinish: root.dartModel.normalizeTipFinish(selections.tipFinish),
            tipJoint: root.dartModel.normalizeTipJoint(selections.tipJoint),
            shaftLength, shaftStyle: values.shaftStyle.id, shaftInscription: root.dartModel.normalizeShaftInscription(selections.shaftInscription),
            ownerKey: String(owner?.id || owner?.sourceName || owner?.name || '')
        });
    }

    const aiDartSelectFields = ['barrelShape', 'barrelPattern', 'barrelAccentStyle', 'flightShape',
        'flightPattern', 'flightSystem', 'shaftStyle', 'tipStyle'];
    const aiDartColorFields = ['barrelColor', 'barrelAccentColor', 'shaftColor', 'tipColor',
        'flightColor', 'flightAccentColor', 'integratedColor'];
    function normalizeAiDartAppearance(input = {}) {
        const raw = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
        const base = root.dartModel.normalize();
        const result = {};
        for (const field of aiDartSelectFields) {
            result[field] = catalogue[field].some(item => item.id === raw[field]) ? raw[field] : base[field];
        }
        for (const field of aiDartColorFields) {
            result[field] = typeof raw[field] === 'string' && /^#[0-9a-f]{6}$/i.test(raw[field])
                ? raw[field].toLowerCase() : base[field];
        }
        for (const field of integratedPartColors) result[field] = root.dartModel.normalizeIntegratedPartColor(raw[field]);
        result.tipLength = root.dartModel.normalizeTipLength(raw.tipLength) ?? base.tipLength;
        result.tipGripFull = raw.tipGripFull === true;
        result.tipFinish = root.dartModel.normalizeTipFinish(raw.tipFinish);
        result.tipJoint = root.dartModel.normalizeTipJoint(raw.tipJoint);
        result.shaftLength = root.dartModel.shaftLengths(result.flightSystem).includes(Number(raw.shaftLength)) ? Number(raw.shaftLength) : base.shaftLength;
        result.shaftInscription = root.dartModel.normalizeShaftInscription(raw.shaftInscription);
        result.barrelLength = root.dartModel.normalizeBarrelLength(raw.barrelLength) ?? base.barrelLength;
        result.barrelDiameter = root.dartModel.normalizeBarrelDiameter(raw.barrelDiameter);
        result.barrelNose = root.dartModel.normalizeBarrelNose(raw.barrelNose);
        result.barrelPaint = root.dartModel.normalizeBarrelPaint(raw.barrelPaint);
        result.barrelRecesses = root.dartModel.normalizeBarrelRecesses(raw.barrelRecesses, result.barrelLength);
        result.weightGrams = Number.isInteger(Number(raw.weightGrams)) && Number(raw.weightGrams) >= 12
            && Number(raw.weightGrams) <= 40 ? Number(raw.weightGrams) : base.weightGrams;
        const zones = raw.gripZones && typeof raw.gripZones === 'object' && !Array.isArray(raw.gripZones)
            ? raw.gripZones : {};
        result.gripZones = Object.fromEntries(['front', 'middle', 'rear'].map(zone => [zone,
            catalogue.barrelPattern.some(item => item.id === zones[zone]) ? zones[zone] : result.barrelPattern]));
        result.gripSections = root.dartModel.normalize({ ...result, gripSections: raw.gripSections }).gripSections;
        result.rearGripPattern = root.dartModel.normalizeRearGripPattern(raw.rearGripPattern);
        result.gripRegions = root.dartModel.normalizeGripRegions(raw.gripRegions,result.barrelLength);
        result.flightArtwork = root.dartModel.validFlightArtwork(raw.flightArtwork) ? raw.flightArtwork : null;
        if (raw.flightArtworkFaces && root.dartModel.validFlightArtworkFaces(raw.flightArtworkFaces)) {
            result.flightArtworkFaces = raw.flightArtworkFaces;
        }
        return result;
    }
    function isValidAiDartAppearance(input) {
        if (!input || typeof input !== 'object' || Array.isArray(input)) return false;
        const normal = normalizeAiDartAppearance(input);
        const fields = [...aiDartSelectFields, ...aiDartColorFields, 'tipLength', 'shaftLength',
            'barrelLength', 'weightGrams', 'flightArtwork'];
        const hasSections = Object.prototype.hasOwnProperty.call(input, 'gripSections');
        const hasDiameter = Object.prototype.hasOwnProperty.call(input, 'barrelDiameter');
        const hasRegions = Object.prototype.hasOwnProperty.call(input, 'gripRegions');
        const hasPaint = Object.prototype.hasOwnProperty.call(input, 'barrelPaint');
        const hasTipGripFull = Object.hasOwn(input, 'tipGripFull');
        const hasTipFinish = Object.hasOwn(input, 'tipFinish');
        const hasTipJoint = Object.hasOwn(input, 'tipJoint');
        const hasShaftInscription = Object.hasOwn(input, 'shaftInscription');
        const hasRecesses = Object.hasOwn(input, 'barrelRecesses');
        const hasRearGrip = Object.hasOwn(input, 'rearGripPattern');
        const hasBarrelNose = Object.hasOwn(input, 'barrelNose');
        const hasArtworkFaces = Object.hasOwn(input, 'flightArtworkFaces');
        const partColorFields = integratedPartColors.filter(field => Object.hasOwn(input, field));
        if (Object.keys(input).length !== fields.length + 1 + Number(hasSections) + Number(hasDiameter)
            + Number(hasRegions) + Number(hasPaint) + Number(hasTipGripFull) + Number(hasShaftInscription)
            + Number(hasRecesses) + Number(hasRearGrip) + Number(hasTipFinish) + Number(hasBarrelNose)
            + Number(hasArtworkFaces) + Number(hasTipJoint) + partColorFields.length) return false;
        if (hasArtworkFaces && !root.dartModel.validFlightArtworkFaces(input.flightArtworkFaces)) return false;
        if (partColorFields.some(field => input[field] !== normal[field])) return false;
        if (hasBarrelNose && input.barrelNose !== normal.barrelNose) return false;
        if (hasTipFinish && input.tipFinish !== normal.tipFinish) return false;
        if (hasTipJoint && input.tipJoint !== normal.tipJoint) return false;
        if (hasRearGrip && input.rearGripPattern !== normal.rearGripPattern) return false;
        if (hasRecesses && !root.dartModel.validBarrelRecesses(input.barrelRecesses, normal.barrelLength)) return false;
        if (hasShaftInscription && input.shaftInscription !== normal.shaftInscription) return false;
        if (hasTipGripFull && typeof input.tipGripFull !== 'boolean') return false;
        if (hasPaint && !root.dartModel.validBarrelPaint(input.barrelPaint)) return false;
        if (hasRegions && !root.dartModel.validGripRegions(input.gripRegions,normal.barrelLength)) return false;
        if (hasDiameter && input.barrelDiameter !== normal.barrelDiameter) return false;
        if (hasSections && (!Array.isArray(input.gripSections) || input.gripSections.length !== 9
            || input.gripSections.some((grip, index) => grip !== normal.gripSections[index]))) return false;
        if (fields.some(field => !Object.prototype.hasOwnProperty.call(input, field)
            || input[field] !== normal[field])) return false;
        const zones = input.gripZones;
        return !!zones && typeof zones === 'object' && !Array.isArray(zones)
            && Object.keys(zones).length === 3
            && ['front', 'middle', 'rear'].every(zone => zones[zone] === normal.gripZones[zone]);
    }

    function applyCareerDartAppearance(candidate, input) {
        if (!isCareerPlayer(candidate) || !isValidAiDartAppearance(input)) return false;
        const appearance = normalizeAiDartAppearance(input);
        const state = normalizeDartCustomization(candidate);
        for (const category of categoryKeys) {
            const isColor = customColorFields.includes(category);
            const choice = catalogue[category].find(entry => isColor
                ? entry.color.toLowerCase() === appearance[category]
                : entry.id === String(appearance[category]));
            if (choice) {
                state.selected[category] = choice.id;
                if (!state.owned[category].includes(choice.id)) state.owned[category].push(choice.id);
            }
            if (isColor) state.customColors[category] = appearance[category];
        }
        for (const field of integratedPartColors) {
            if (appearance[field]) state.customColors[field] = appearance[field];
            else delete state.customColors[field];
        }
        state.selected.gripZones = { ...appearance.gripZones };
        state.selected.gripSections = [...appearance.gripSections];
        state.selected.gripRegions = appearance.gripRegions;
        state.selected.rearGripPattern = appearance.rearGripPattern;
        for (const pattern of [...Object.values(appearance.gripZones), ...appearance.gripSections, appearance.rearGripPattern,
            ...(appearance.gripRegions || []).map(region => region.pattern)]) {
            if (!state.owned.barrelPattern.includes(pattern)) state.owned.barrelPattern.push(pattern);
        }
        state.selected.weightGrams = appearance.weightGrams;
        state.selected.barrelLength = appearance.barrelLength;
        state.selected.barrelDiameter = appearance.barrelDiameter;
        state.selected.barrelNose = appearance.barrelNose;
        state.selected.barrelPaint = appearance.barrelPaint;
        state.selected.barrelRecesses = appearance.barrelRecesses;
        state.selected.tipLength = String(appearance.tipLength);
        state.selected.tipGripFull = appearance.tipGripFull;
        state.selected.tipFinish = appearance.tipFinish;
        state.selected.tipJoint = appearance.tipJoint;
        state.selected.shaftInscription = appearance.shaftInscription;
        state.flightArtwork = appearance.flightArtwork;
        state.flightArtworkFaces = appearance.flightArtworkFaces || null;
        state.flightArtworkName = '';
        // The career uses its editable, owned kit rather than the AI override.
        delete candidate.aiDartAppearance;
        candidate.dartCustomization = state;
        notifyChange();
        return true;
    }

    function getDartLoadoutForPlayer(candidate) {
        if (isCareerPlayer(candidate)) {
            const state = normalizeDartCustomization(player);
            return withDartEntryAngle(buildLoadout(state.selected, 'career', player), player);
        }
        if (candidate?.aiDartAppearance) return withDartEntryAngle(Object.freeze({
            ...root.dartModel.normalize(normalizeAiDartAppearance(candidate.aiDartAppearance)),
            source: 'opponent', ownerKey: String(candidate.id || candidate.sourceName || candidate.name || '')
        }), candidate);
        return withDartEntryAngle(buildLoadout(aiSelections(candidate), 'opponent', candidate), candidate);
    }

    function getMatchParticipant(side) {
        if (typeof currentMatch === 'undefined' || !currentMatch) return typeof player !== 'undefined' ? player : null;
        if (currentMatch.isWorldCup) {
            const team = side === 'p2' ? currentMatch.worldCupTeamP2 : currentMatch.worldCupTeamP1;
            const thrower = Number(currentMatch.doublesThrower?.[side]) || 0;
            return team?.players?.[thrower] || team?.players?.[0] || null;
        }
        if (side === 'p2') return currentMatch.opponent || null;
        if (currentMatch.isSpectator) return currentMatch.spectatorP1 || null;
        return typeof player !== 'undefined' ? player : null;
    }

    function getMatchDartLoadout(side = 'p1') {
        return getDartLoadoutForPlayer(getMatchParticipant(side));
    }

    async function uploadDartFlightArtwork(input) {
        const file = input?.files?.[0] || input;
        if (input?.files) input.value = '';
        if (typeof player === 'undefined' || !file) return false;
        const owner = player;
        try {
            const artwork = await root.flightArtworkEditor.importFile(file, getDartLoadoutForPlayer(owner), () => player === owner);
            if (!artwork || player !== owner) return false;
            return applyCareerFlightArtwork(normalizeDartCustomization(owner), artwork, String(file.name || '').slice(0, 60));
        } catch (_error) {
            if (typeof alert === 'function') alert(tr('artworkInvalid'));
            return false;
        }
    }

    function applyCareerFlightArtwork(state, artwork, name) {
        Object.assign(state, artwork);
        state.flightArtworkName = name;
        if (typeof saveGame === 'function') saveGame(true);
        if (typeof showShopScreen === 'function') showShopScreen();
        else refreshPreview();
        notifyChange('flightArtwork');
        return true;
    }

    function fillDartFlightArtwork() {
        if (typeof player === 'undefined') return false;
        const state = normalizeDartCustomization(player);
        const artwork = root.flightArtworkEditor.fillRemaining(state);
        return artwork ? applyCareerFlightArtwork(state, artwork, state.flightArtworkName) : false;
    }

    function removeDartFlightArtwork() {
        if (typeof player === 'undefined') return false;
        const state = normalizeDartCustomization(player);
        if (!state.flightArtwork && !state.flightArtworkFaces) return false;
        state.flightArtwork = null;
        state.flightArtworkFaces = null;
        state.flightArtworkName = '';
        if (typeof saveGame === 'function') saveGame(true);
        if (typeof showShopScreen === 'function') showShopScreen();
        else refreshPreview();
        notifyChange('flightArtwork');
        return true;
    }

    function notifyChange(category) {
        if (previewSelection) {
            delete previewSelection[category];
            if (!Object.keys(previewSelection).length) previewSelection = null;
        }
        if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
            window.dispatchEvent(new CustomEvent('dart-loadout-change'));
        }
        if (typeof drawDartboard === 'function') drawDartboard();
    }

    function isDartOptionCompatible(category, id, selections) {
        return category !== 'shaftLength' || root.dartModel.shaftLengths(selections.flightSystem).includes(Number(id));
    }

    function isDartSystemFieldVisible(field, flightSystem) {
        const integrated = flightSystem !== 'separate';
        const hasLockingRing = Boolean(root.dartModel.flightSystemProfile(flightSystem).lockingRing);
        if (field === 'lockingRingColor') return hasLockingRing;
        if (field === 'integratedColor' && hasLockingRing) return false;
        if (field === 'integratedColor' || integratedPartColors.includes(field)) return integrated;
        return !integrated || !['shaftStyle', 'shaftColor', 'flightColor'].includes(field);
    }

    function equipDartCustomization(category, id) {
        if (typeof player === 'undefined' || !catalogue[category]) return false;
        const state = normalizeDartCustomization(player);
        if (!state.owned[category].includes(id) || !findItem(category, id) || !isDartOptionCompatible(category, id, state.selected)) return false;
        state.selected[category] = id;
        if (customColorFields.includes(category)) delete state.customColors[category];
        if (category === 'barrelPattern') {
            state.selected.gripZones = { front: id, middle: id, rear: id };
            state.selected.gripSections = Array(9).fill(id);
            state.selected.gripRegions = null;
        }
        notifyChange(category);
        if (typeof showShopScreen === 'function') showShopScreen();
        if (typeof saveGame === 'function') saveGame(true);
        return true;
    }

    function buyDartCustomization(category, id) {
        if (typeof player === 'undefined' || !catalogue[category]) return false;
        const state = normalizeDartCustomization(player);
        const product = findItem(category, id);
        if (!product || product.id !== id || !isDartOptionCompatible(category, id, state.selected)) return false;
        if (state.owned[category].includes(id)) return equipDartCustomization(category, id);
        const budget = Math.max(0, Number(player.budget) || 0);
        if (budget < product.price) {
            if (typeof alert === 'function') alert(tr('noFunds'));
            return false;
        }
        const question = tr('confirm').replace('{item}', nameOf(product)).replace('{price}', product.price.toLocaleString('en-GB'));
        if (typeof confirm === 'function' && !confirm(question)) return false;
        player.budget = budget - product.price;
        state.owned[category].push(id);
        state.selected[category] = id;
        if (customColorFields.includes(category)) delete state.customColors[category];
        if (category === 'barrelPattern') {
            state.selected.gripZones = { front: id, middle: id, rear: id };
            state.selected.gripSections = Array(9).fill(id);
            state.selected.gripRegions = null;
        }
        if (typeof updateHub === 'function') updateHub();
        notifyChange(category);
        if (typeof showShopScreen === 'function') showShopScreen();
        if (typeof saveGame === 'function') saveGame(true);
        return true;
    }

    function setDartCustomColor(category, value, persist = true) {
        if (typeof player === 'undefined' || !customColorFields.includes(category)
            || (value !== null && !validCustomColor(value))) return false;
        const state = normalizeDartCustomization(player);
        if (value === null) delete state.customColors[category];
        else state.customColors[category] = value.toLowerCase();
        notifyChange(category);
        refreshPreview();
        if (persist && typeof saveGame === 'function') saveGame(true);
        return true;
    }

    function setDartDimension(kind, value) {
        if (typeof player === 'undefined' || !['weightGrams', 'barrelLength', 'barrelDiameter', 'tipLength'].includes(kind)) return false;
        if (kind === 'barrelDiameter') {
            const diameter = root.dartModel.normalizeBarrelDiameter(value);
            if (value !== null && diameter === null) return false;
            const state = normalizeDartCustomization(player);
            if (state.selected.barrelDiameter === diameter) return true;
            state.selected.barrelDiameter = diameter;previewSelection = null;notifyChange(kind);refreshPreview();
            if (typeof saveGame === 'function') saveGame(true);
            return true;
        }
        const number = kind === 'tipLength' ? root.dartModel.normalizeTipLength(value)
            : kind === 'barrelLength' ? root.dartModel.normalizeBarrelLength(value) : Number(value);
        if (!Number.isInteger(number) || (kind === 'weightGrams' && (number < 12 || number > 40))) return false;
        const selection = kind === 'tipLength' ? String(number) : number;
        const state = normalizeDartCustomization(player);
        if (state.selected[kind] === selection) return true;
        if (kind === 'barrelLength') {
            state.selected.gripRegions = root.dartModel.rescaleGripRegions(state.selected.gripRegions, state.selected.barrelLength, number);
            state.selected.barrelRecesses = root.dartModel.rescaleBarrelRecesses(state.selected.barrelRecesses, state.selected.barrelLength, number);
        }
        state.selected[kind] = selection;
        previewSelection = null;
        notifyChange(kind);
        if (kind === 'barrelLength' && (Array.isArray(state.selected.gripRegions) || state.selected.barrelRecesses.length)
            && typeof showShopScreen === 'function') showShopScreen();
        else refreshPreview();
        if (typeof saveGame === 'function') saveGame(true);
        return true;
    }

    function setDartTipGripFull(enabled) {
        if (typeof player === 'undefined' || !player || typeof enabled !== 'boolean') return false;
        const state = normalizeDartCustomization(player);
        state.selected.tipGripFull = enabled;
        previewSelection = null;
        notifyChange('tipGripFull');
        refreshPreview();
        if (typeof saveGame === 'function') saveGame(true);
        return true;
    }
    function setDartTipFinish(value) {
        if (typeof player === 'undefined' || !player || !root.dartModel.tipFinishes.includes(value)) return false;
        const state = normalizeDartCustomization(player);
        if (state.selected.tipFinish === value) return true;
        state.selected.tipFinish = value;
        notifyChange('tipFinish');
        refreshPreview();
        if (typeof saveGame === 'function') saveGame(true);
        return true;
    }
    function setDartTipJoint(value) {
        if (typeof player === 'undefined' || !player || !root.dartModel.tipJoints.includes(value)) return false;
        const state = normalizeDartCustomization(player);
        if (state.selected.tipJoint === value) return true;
        state.selected.tipJoint = value;
        notifyChange('tipJoint');
        refreshPreview();
        if (typeof saveGame === 'function') saveGame(true);
        return true;
    }
    function setDartBarrelNose(value) {
        if (typeof player === 'undefined' || !player || !root.dartModel.barrelNoses.includes(value)) return false;
        const state = normalizeDartCustomization(player);
        if (state.selected.barrelNose === value) return true;
        state.selected.barrelNose = value;
        notifyChange('barrelNose');
        refreshPreview();
        if (typeof saveGame === 'function') saveGame(true);
        return true;
    }

    function setDartShaftInscription(value) {
        if (typeof player === 'undefined' || !player || typeof value !== 'string') return false;
        const state = normalizeDartCustomization(player);
        const inscription = root.dartModel.normalizeShaftInscription(value);
        if (state.selected.shaftInscription !== inscription) {
            state.selected.shaftInscription = inscription;
            notifyChange('shaftInscription');
            refreshPreview();
            if (typeof saveGame === 'function') saveGame(true);
        }
        return true;
    }

    function setDartGripRegions(input) {
        if (typeof player === 'undefined') return false;
        const state = normalizeDartCustomization(player);
        if (!root.dartModel.validGripRegions(input,state.selected.barrelLength)) return false;
        const regions = root.dartModel.normalizeGripRegions(input,state.selected.barrelLength);
        const patterns = [...new Set((regions || []).map(region => region.pattern))];
        const purchases = patterns.filter(id => !state.owned.barrelPattern.includes(id)).map(id => catalogue.barrelPattern.find(p => p.id === id));
        const price = purchases.reduce((sum,part) => sum + part.price,0), budget = Math.max(0,Number(player.budget) || 0);
        if (price > budget) { if (typeof alert === 'function') alert(tr('noFunds'));return false; }
        if (price && typeof confirm === 'function' && !confirm(tr('confirm').replace('{item}',purchases.map(nameOf).join(', '))
            .replace('{price}',price.toLocaleString('en-GB')))) return false;
        if (price) {
            player.budget = budget - price;purchases.forEach(part => state.owned.barrelPattern.push(part.id));
            if (typeof updateHub === 'function') updateHub();
        }
        state.selected.gripRegions = regions;previewSelection = null;notifyChange('gripRegions');
        if (typeof showShopScreen === 'function') showShopScreen();else refreshPreview();
        if (typeof saveGame === 'function') saveGame(true);
        return true;
    }

    function setDartBarrelPaint(input) {
        if (typeof player === 'undefined' || !player || !root.dartModel.validBarrelPaint(input)) return false;
        const state = normalizeDartCustomization(player);
        state.selected.barrelPaint = root.dartModel.normalizeBarrelPaint(input);
        previewSelection = null;
        notifyChange('barrelPaint');
        refreshPreview();
        if (typeof saveGame === 'function') saveGame(true);
        return true;
    }
    function setDartBarrelRecesses(input, redraw = true) {
        if (typeof player === 'undefined' || !player) return false;
        const state = normalizeDartCustomization(player);
        if (!root.dartModel.validBarrelRecesses(input, state.selected.barrelLength)) return false;
        state.selected.barrelRecesses = root.dartModel.normalizeBarrelRecesses(input, state.selected.barrelLength);
        notifyChange('barrelRecesses');
        if (redraw && typeof showShopScreen === 'function') showShopScreen();
        else refreshPreview();
        if (typeof saveGame === 'function') saveGame(true);
        return true;
    }

    function setDartGripZone(zone, id, control = null) {
        const zones = ['front', 'middle', 'rear'];
        const fine = Number.isInteger(zone);
        const shoulder = zone === 'shoulder';
        if (typeof player === 'undefined' || !(shoulder || (fine ? zone >= 0 && zone < 9 : zones.includes(zone)))) return false;
        const state = normalizeDartCustomization(player);
        const product = catalogue.barrelPattern.find(entry => entry.id === id);
        const selectedGrip = shoulder ? state.selected.rearGripPattern
            : fine ? state.selected.gripSections[zone] : state.selected.gripZones[zone];
        const restoreSelection = () => { if (control) control.value = selectedGrip; };
        if (!product) { restoreSelection(); return false; }
        if (selectedGrip === id && (shoulder || state.selected.gripRegions === null)) return true;
        const needsPurchase = !state.owned.barrelPattern.includes(id);
        if (needsPurchase) {
            const budget = Math.max(0, Number(player.budget) || 0);
            if (budget < product.price) {
                if (typeof alert === 'function') alert(tr('noFunds'));
                restoreSelection();
                return false;
            }
            const question = tr('confirm').replace('{item}', nameOf(product)).replace('{price}', product.price.toLocaleString('en-GB'));
            if (typeof confirm === 'function' && !confirm(question)) {
                restoreSelection();
                return false;
            }
            player.budget = budget - product.price;
            state.owned.barrelPattern.push(id);
            if (typeof updateHub === 'function') updateHub();
        }
        if (shoulder) {
            state.selected.rearGripPattern = id;
        } else if (fine) {
            state.selected.gripRegions = null;
            state.selected.gripSections[zone] = id;
            const group = Math.floor(zone / 3);
            state.selected.gripZones[zones[group]] = state.selected.gripSections[group * 3 + 1];
        } else {
            state.selected.gripRegions = null;
            state.selected.gripZones[zone] = id;
            const start = zones.indexOf(zone) * 3;
            state.selected.gripSections.fill(id, start, start + 3);
        }
        previewSelection = null;
        notifyChange(shoulder ? 'rearGripPattern' : 'gripZones');
        refreshPreview();
        if (needsPurchase && typeof showShopScreen === 'function') showShopScreen();
        if (!shoulder && typeof document !== 'undefined') document.querySelectorAll('[data-category="barrelPattern"]').forEach(option => {
            const selected = state.selected.gripSections.every(grip => grip === option.dataset.item);
            option.classList.toggle('selected', selected);
            const button = option.querySelector('button:not(.dart-try-button)');
            if (button) {
                const product = findItem('barrelPattern', option.dataset.item);
                const owned = state.owned.barrelPattern.includes(product.id);
                const label = selected ? tr('selected') : owned ? tr('owned') : `${tr('buy')} £${product.price.toLocaleString('en-GB')}`;
                button.disabled = selected;
                button.textContent = label;
                button.setAttribute('aria-label', `${label}: ${tr('barrelPattern')} - ${nameOf(product)}`);
            }
        });
        if (typeof saveGame === 'function') saveGame(true);
        return true;
    }


    function referenceGripImage(a, from = 0, to = a.barrelLength, halfHeight = 5) {
        const key = JSON.stringify([a.barrelShape, a.barrelNose, a.barrelLength, a.barrelDiameter, a.barrelRecesses,
            a.gripSections, a.gripRegions, a.rearGripPattern, a.barrelColor, a.barrelAccentColor, a.barrelAccentStyle,
            a.barrelPaint, from, to, halfHeight]);
        if (referenceGripImageCache.has(key)) return referenceGripImageCache.get(key);
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil((to - from) * 8);
        canvas.height = Math.ceil(halfHeight * 12);
        root.dartModel.drawBarrelGripSurface(canvas.getContext('2d'), a, from, to, halfHeight);
        const image = canvas.toDataURL();
        referenceGripImageCache.set(key, image);
        if (referenceGripImageCache.size > 24) referenceGripImageCache.delete(referenceGripImageCache.keys().next().value);
        return image;
    }

    function radialOutline(from, to, radius) {
        const segments = Math.ceil((to - from) / .15);
        const edge = Array.from({ length: segments + 1 }, (_, index) => {
            const z = from + (to - from) * index / segments;
            return [z, radius(z)];
        });
        return edge.map(([z, r]) => `${z},${-r}`)
            .concat(edge.reverse().map(([z, r]) => `${z},${r}`)).join(' ');
    }

    function tipJointPreviewMarkup(loadout) {
        const a = root.dartModel.normalize(loadout);
        const tip = radialOutline(-9, 0, z => root.dartModel.tipRadiusAt(a, a.tipLength + z));
        const barrel = radialOutline(0, 5, z => root.dartModel.barrelBodyRadiusAt(a, z));
        return `<svg viewBox="-9 -4 14 8" role="img" aria-label="${escapeHtml(tr('tipJoint'))}">
            <defs><linearGradient id="tip-joint-sheen" x2="0" y2="100%">
                <stop offset="0" stop-color="#000" stop-opacity=".48"/>
                <stop offset=".34" stop-color="#fff" stop-opacity=".62"/>
                <stop offset=".53" stop-color="#fff" stop-opacity=".08"/>
                <stop offset="1" stop-color="#000" stop-opacity=".48"/>
            </linearGradient></defs>
            <polygon points="${tip}" fill="${a.tipColor}"/>
            <polygon points="${barrel}" fill="${a.barrelColor}"/>
            <polygon points="${tip}" fill="url(#tip-joint-sheen)"/>
            <polygon points="${barrel}" fill="url(#tip-joint-sheen)"/>
        </svg>`;
    }

    function previewMarkup(loadout, idPrefix = 'kit') {
        const prefix = /^[a-z][\w-]*$/i.test(idPrefix) ? idPrefix : 'kit';
        const a = root.dartModel.normalize(loadout), d = root.dartModel.dimensions(a);
        const profile = root.dartModel.flightSystemProfile(a.flightSystem);
        const integrated = a.flightSystem !== 'separate', clear = (profile.wingOpacity ?? 1) < 1;
        const clearShaft = root.dartModel.hasClearSeparateShaft(a);
        const shaftZ = a.tipLength + a.barrelLength;
        const twoColors = integrated && a.shaftColor !== a.flightColor;
        const shaftEnd = twoColors ? '' : ` L${integrated ? d.totalLength : shaftZ + a.shaftLength} -.6 V.6`;
        const stem = profile.stem ? root.dartModel.integratedStemProfile(a) : null;
        const lockingRing = profile.lockingRing;
        const stemPath = (points, origin = shaftZ) => `M${points.map(([z, radius]) => `${origin + z} ${-radius}`)
            .concat([...points].reverse().map(([z, radius]) => `${origin + z} ${radius}`)).join(' L')} Z`;
        const shaftOutline = lockingRing ? stemPath(root.dartModel.cupLockShaftProfile(a.shaftLength))
            : stem ? stemPath(stem.front)
            : `M${shaftZ} -2.4 L${d.flightStart} -1.2${shaftEnd} L${d.flightStart} 1.2 L${shaftZ} 2.4 Z`;
        const ringOutline = lockingRing ? stemPath(lockingRing.outline, d.flightStart + lockingRing.offset) : '';
        const support = profile.stem?.flightSupport ?? profile.stem?.support;
        const supportAtFlight = Boolean(profile.stem?.flightSupport);
        const supportPair = support && [-1, 1].map(side => {
            const origin = supportAtFlight ? d.flightStart : shaftZ;
            const points = support.map(([z, radius]) => `${origin + z},${radius * side}`).join(' ');
            return `<polygon points="${points}"/>`;
        }).join('');
        const r = root.dartModel.barrelBodyRadiusAt, cut = root.dartModel.gripCutAt;
        const gripSurface = root.dartModel.hasReferenceGrip(a) ? referenceGripImage(a) : '';
        const edgeAngle = gripSurface ? Math.PI / 2 : 0;
        const barrel = [];
        for (let z = 0; z <= a.barrelLength + .001; z += .2) barrel.push([a.tipLength + z, -(r(a, z) - cut(a, z, -edgeAngle))]);
        for (let z = a.barrelLength; z >= -.001; z -= .2) barrel.push([a.tipLength + z, r(a, z) - cut(a, z, edgeAngle)]);
        const outline = barrel.map(p => p.join(',')).join(' ');
        const pointOutline = radialOutline(0, a.tipLength, z => root.dartModel.tipRadiusAt(a, z));
        const splitTip = a.tipFinish !== 'standard', tipHalf = a.tipLength / 2;
        const matteStart = a.tipFinish === 'matte-front' ? 0 : tipHalf;
        const polishedStart = tipHalf - matteStart;
        const flight = root.dartModel.outlines[a.flightShape];
        const wing = flight.map(([x,z]) => `${d.flightStart + z},${-x}`).concat([...flight].reverse().map(([x,z]) => `${d.flightStart + z},${x}`)).join(' ');
        const print = document.createElement('canvas'); print.width = print.height = 128;
        const ctx = print.getContext('2d');
        const faceIndex = root.dartModel.getFlightArtworkPreviewPair(a) * 2;
        const firstArtwork = root.dartModel.getFlightArtworkFace(a, faceIndex);
        const secondArtwork = root.dartModel.getFlightArtworkFace(a, faceIndex + 1);
        root.dartModel.drawFlight(ctx, a, 128, firstArtwork);
        const flightPrint = print.toDataURL();
        let oppositePrint = flightPrint;
        if (firstArtwork !== secondArtwork) {
            root.dartModel.drawFlight(ctx, a, 128, secondArtwork);
            oppositePrint = print.toDataURL();
        }
        let shaftText = '';
        if (a.shaftInscription) {
            const { start, end, ink } = root.dartModel.shaftInscriptionLayout(a);
            const width = root.dartModel.measureShaftInscription(ctx, a.shaftInscription, end - start);
            const stroke = clearShaft ? ` stroke="${ink === '#ffffff' ? '#101010' : '#ffffff'}" stroke-width=".14" paint-order="stroke"` : '';
            shaftText = `<text class="dart-shaft-inscription" x="${shaftZ + (start + end) / 2}" y="0"
                dominant-baseline="central" text-anchor="middle" fill="${ink}" font-family="Arial, sans-serif" font-weight="700"
                font-size="${root.dartModel.shaftInscriptionFontSize}" textLength="${width}" lengthAdjust="spacingAndGlyphs"${stroke}>${escapeHtml(a.shaftInscription)}</text>`;
        }
        const groovesOnly = (a.barrelPaint?.mode ?? a.barrelAccentStyle) === 'grooves';
        const gripEnd = a.rearGripPattern === 'smooth' ? a.barrelLength - 4 : a.barrelLength;
        let paintRanges = [[5, gripEnd]];
        if (!a.barrelPaint && a.barrelAccentStyle === 'split') paintRanges = [[0, a.barrelLength / 2]];
        if (!a.barrelPaint && a.barrelAccentStyle === 'bands')
            paintRanges = [.2, .7].map(start => [a.barrelLength * start, a.barrelLength * (start + .1)]);
        const paintBands = a.barrelPaint ? root.dartModel.barrelPaintBands(a)
            : paintRanges.map(([start, end]) => [start, end, a.barrelAccentColor]);
        const accentSpans = groovesOnly ? paintBands.flatMap(([start, end, color]) =>
            Array.from({ length: Math.ceil((end - start) * 5) }, (_, index) => start + index * .2)
                .filter(z => cut(a, z) > .16).map(z => [z, Math.min(end, z + .2), color])) : paintBands;
        return `<svg class="dart-preview-fallback" viewBox="-5 -26 ${d.totalLength + 10} 52" role="img" aria-label="${escapeHtml(tr('fallback'))}">
            <defs>
                <linearGradient id="${prefix}-metal" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                    <stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".2" stop-color="#fff" stop-opacity=".1"/>
                    <stop offset=".4" stop-color="#fff" stop-opacity=".8"/><stop offset=".55" stop-color="#fff" stop-opacity=".1"/>
                    <stop offset="1" stop-color="#000" stop-opacity=".65"/>
                </linearGradient>
                <clipPath id="${prefix}-barrel"><polygon points="${outline}"/></clipPath>
                <clipPath id="${prefix}-flight"><polygon points="${wing}"/></clipPath>
                ${clearShaft ? `<linearGradient id="${prefix}-shaft-highlight" x2="0" y2="100%">
                    <stop offset="0" stop-color="#f0fbff" stop-opacity=".48"/><stop offset=".24" stop-color="#f0fbff" stop-opacity=".09"/>
                    <stop offset=".76" stop-color="#f0fbff" stop-opacity="0"/><stop offset="1" stop-color="#f0fbff" stop-opacity=".29"/>
                </linearGradient>` : ''}
                ${splitTip ? `<clipPath id="${prefix}-point"><polygon points="${pointOutline}"/></clipPath>
                    <linearGradient id="${prefix}-tip-gloss" x2="0" y2="100%">
                        <stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".34" stop-color="#fff" stop-opacity=".72"/>
                        <stop offset=".54" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".47"/>
                    </linearGradient>
                    <linearGradient id="${prefix}-tip-matte" x2="0" y2="100%">
                        <stop offset="0" stop-color="#fff" stop-opacity=".19"/><stop offset=".48" stop-color="#a8acb1" stop-opacity=".13"/>
                        <stop offset="1" stop-color="#000" stop-opacity=".23"/>
                    </linearGradient>` : ''}
            </defs>
            <polygon points="${pointOutline}" fill="${a.tipColor}"/>
            ${splitTip ? `<g clip-path="url(#${prefix}-point)">
                <rect data-tip-matte x="${matteStart}" y="-1.4" width="${tipHalf}" height="2.8" fill="url(#${prefix}-tip-matte)"/>
                <rect x="${polishedStart}" y="-1.4" width="${tipHalf}" height="2.8" fill="url(#${prefix}-tip-gloss)"/>
            </g>` : ''}
            <polygon points="${outline}" fill="${a.barrelColor}"/>
            ${gripSurface ? `<image data-barrel-grip-surface href="${gripSurface}" x="${a.tipLength}" y="-5"
                width="${a.barrelLength}" height="10" preserveAspectRatio="none" clip-path="url(#${prefix}-barrel)"/>`
                : `<g clip-path="url(#${prefix}-barrel)">
                ${accentSpans.map(([start, end, color]) => `<rect x="${a.tipLength + start}" y="-5" width="${end - start}" height="10" fill="${color}"/>`).join('')}
            </g>
            <polygon points="${outline}" fill="url(#${prefix}-metal)"/>`}
            <path data-dart-shaft-body d="${shaftOutline}" fill="${a.shaftColor}"
                opacity="${clearShaft ? root.dartModel.clearShaftOpacity : profile.stemOpacity ?? 1}"/>
            ${twoColors && !stem && !lockingRing ? `<path data-dart-flight-spine d="M${d.flightStart} -1.2 L${d.totalLength} -.6 V.6 L${d.flightStart} 1.2 Z"
                fill="${a.flightColor}" opacity="${profile.stemOpacity ?? 1}"/>` : ''}
            ${clearShaft ? `<path d="${shaftOutline}" fill="url(#${prefix}-shaft-highlight)" stroke="#d6e8f2" stroke-opacity=".52" stroke-width=".16"/>` : ''}
            ${shaftText}
            <g transform="scale(1 ${profile.width ?? 1})">
                <g clip-path="url(#${prefix}-flight)">
                    <image href="${flightPrint}" width="256" height="256" transform="matrix(0 ${-17.5/256} ${-42/256} 0 ${d.flightStart+42} 0)"/>
                    <image href="${oppositePrint}" width="256" height="256" transform="matrix(0 ${17.5/256} ${-42/256} 0 ${d.flightStart+42} 0)"/>
                </g>
                <polygon points="${wing}" fill="${a.flightColor}" transform="scale(1 .24)" stroke="${integrated ? a.flightColor : a.flightAccentColor}" stroke-width=".2" opacity="${clear ? .38 : 1}"/>
                ${profile.rim && !firstArtwork && !secondArtwork ? `<polygon points="${wing}" fill="none" stroke="${clear ? a.flightColor : '#a9bac5'}" stroke-width=".3" opacity="${clear ? .7 : profile.rim}"/>` : ''}
            </g>
            ${supportPair ? `<g fill="${supportAtFlight ? a.flightColor : a.shaftColor}" opacity="${profile.stemOpacity ?? 1}">${supportPair}</g>` : ''}
            ${lockingRing ? `
                <path d="${stemPath([[.6, 1.54], [3.6, 1.42], [5.7, 1.04]], d.flightStart)}" fill="${a.shaftColor}"/>
                <path d="M${d.flightStart + 9} 0 H${d.totalLength}" stroke="${a.flightColor}" stroke-width="1"/>
                <path data-dart-locking-ring d="${ringOutline}" fill="${root.dartModel.flightSystemPartColor(a, 'lockingRingColor')}"/>
                <path d="${ringOutline}" fill="url(#${prefix}-metal)"/>`
                : stem ? `<path data-dart-flight-spine d="${stemPath(stem.back)}" fill="${a.flightColor}" opacity="${profile.stemOpacity ?? 1}"/>`
                    : `<path d="M${d.flightStart} 0 H${d.totalLength}" stroke="${integrated ? a.flightColor : a.shaftColor}" stroke-width=".5"/>`}
        </svg>`;
    }

    function refreshPreview() {
        if (typeof document === 'undefined' || typeof player === 'undefined') return;
        const host = document.getElementById('dart-kit-preview');
        if (!host) return;
        const state = normalizeDartCustomization(player);
        if (previewSelection?.shaftLength && !isDartOptionCompatible('shaftLength', previewSelection.shaftLength, { ...state.selected, ...previewSelection })) {
            delete previewSelection.shaftLength;
            if (!Object.keys(previewSelection).length) previewSelection = null;
        }
        const selections = { ...state.selected, ...(previewSelection || {}) };
        if (previewSelection?.barrelPattern) {
            selections.gripZones = { front: previewSelection.barrelPattern,
                middle: previewSelection.barrelPattern, rear: previewSelection.barrelPattern };
            selections.gripSections = Array(9).fill(previewSelection.barrelPattern);
            selections.gripRegions = null;
        }
        const loadout = buildLoadout(selections, 'career', player, previewSelection || {});
        const tipJoint = document.getElementById('career-tip-joint');
        if (tipJoint) tipJoint.value = state.selected.tipJoint;
        const jointPreview = document.getElementById('career-tip-joint-preview');
        if (jointPreview) jointPreview.innerHTML = tipJointPreviewMarkup(loadout);
        const tipLength = document.getElementById('career-tip-length');
        if (tipLength) {
            tipLength.value = loadout.tipLength;
            tipLength.nextElementSibling.textContent = loadout.tipLength + ' mm';
        }
        const diameter = root.dartModel.dimensions(loadout).barrelRadius * 2;
        document.querySelectorAll('[data-barrel-diameter]').forEach(input => {
            input.value = diameter;input.nextElementSibling.textContent = diameter.toFixed(1) + ' mm';
        });
        document.querySelectorAll('[data-reset-barrel-diameter]').forEach(button => { button.disabled = state.selected.barrelDiameter === null; });
        document.querySelectorAll('[data-recess-editor="career"]').forEach(editor => {
            editor.dataset.barrelLength = state.selected.barrelLength;
        });
        const integrated = loadout.flightSystem !== 'separate';
        document.querySelectorAll('[data-dart-category]').forEach(section => {
            const category = section.dataset.dartCategory;
            section.hidden = (category === 'barrelPattern' && Array.isArray(loadout.gripRegions))
                || !isDartSystemFieldVisible(category, loadout.flightSystem);
        });
        const hasLockingRing = Boolean(root.dartModel.flightSystemProfile(loadout.flightSystem).lockingRing);
        document.querySelectorAll('[data-integrated-hint]').forEach(hint => {
            hint.hidden = !integrated;
            hint.textContent = tr(hasLockingRing ? 'cupLockHint' : 'integratedHint');
        });
        document.querySelectorAll('[data-barrel-paint-presets]').forEach(presets => { presets.hidden = !!state.selected.barrelPaint; });
        root.dartPaintEditor?.updateAccent(document.querySelector('[data-barrel-paint-editor="career"]'), loadout.barrelAccentColor);
        host.innerHTML = previewMarkup(loadout);
        const tried = previewSelection ? Object.entries(previewSelection).map(([category,id]) => nameOf(findItem(category,id))).join(' · ') : '';
        document.getElementById('dart-preview-status').textContent = tried ? tr('trying').replace('{item}', tried) : tr('preview');
        document.getElementById('dart-preview-reset').hidden = !tried;
        document.getElementById('dart-preview-measurements').textContent = tr('measurements').replace('{tip}', loadout.tipLength)
            .replace('{barrel}', loadout.barrelLength).replace('{shaft}', loadout.shaftLength).replace('{weight}', loadout.weightGrams)
            + ` · Ø ${diameter.toFixed(1)} mm`
            + (integrated ? ` · ${nameOf(findItem('flightSystem', loadout.flightSystem))}` : '');
        document.querySelectorAll('.dart-option').forEach(option => {
            option.hidden = !isDartOptionCompatible(option.dataset.category, option.dataset.item, selections);
            const trying = previewSelection?.[option.dataset.category] === option.dataset.item;
            option.classList.toggle('trying', trying);
            option.querySelector('.dart-try-button')?.setAttribute('aria-pressed', String(trying));
            if (customColorFields.includes(option.dataset.category)) {
                const selected = !state.customColors[option.dataset.category] && state.selected[option.dataset.category] === option.dataset.item;
                option.classList.toggle('selected', selected);
                const owned = state.owned[option.dataset.category].includes(option.dataset.item);
                const button = option.querySelector('button:not(.dart-try-button)');
                button.disabled = selected;
                button.textContent = selected ? tr('selected') : owned ? tr('owned')
                    : `${tr('buy')} £${findItem(option.dataset.category, option.dataset.item).price.toLocaleString('en-GB')}`;
                button.setAttribute('aria-label', `${button.textContent}: ${tr(option.dataset.category)} — ${nameOf(findItem(option.dataset.category, option.dataset.item))}`);
            }
        });
        document.querySelectorAll('[data-custom-color]').forEach(input => {
            const field = input.dataset.customColor;
            const color = root.dartModel.flightSystemPartColor(loadout, field);
            input.value = color;
            input.nextElementSibling.textContent = color.toUpperCase();
        });
        document.querySelectorAll('[data-custom-color-reset]').forEach(button => {
            const field = button.dataset.customColorReset;
            button.disabled = !state.customColors[field];
            if (integratedPartColors.includes(field)) button.textContent = tr(hasLockingRing ? 'systemColorReset' : 'integratedColorReset');
        });
        root.dartPreview?.mount(host, loadout, tr('rotate'));
    }

    function previewDartCustomization(category, id) {
        const product = catalogue[category]?.find(entry => entry.id === id);
        if (!product) return false;
        const selections = { ...normalizeDartCustomization(player).selected, ...(previewSelection || {}) };
        if (!isDartOptionCompatible(category, id, selections)) return false;
        previewSelection = { ...previewSelection, [category]: id };
        refreshPreview();
        return true;
    }
    function resetDartCustomizationPreview() { previewSelection = null; refreshPreview(); }
    function selectDartCustomizationPart(part) {
        if (!parts[part]) return;
        activePart = part;
        document.querySelectorAll('[data-dart-part]').forEach(panel => { panel.hidden = panel.dataset.dartPart !== part; });
        document.querySelectorAll('[data-dart-tab]').forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.dartTab === part));
        });
    }
    function dartTipLengthInputMarkup(value, attributes) {
        const { min, max, step } = root.dartModel.tipLengthRange;
        return `<span class="dart-dimension-input dart-tip-length-value"><input type="range" min="${min}" max="${max}" step="${step}" value="${value}"
            oninput="this.nextElementSibling.textContent=this.value+' mm'" ${attributes}/><output>${value} mm</output></span>`;
    }
    function dartTipGripControlMarkup(enabled, attributes) {
        return `<label class="dart-point-grip"><input type="checkbox" ${enabled ? 'checked' : ''} ${attributes}/>
            <span>${escapeHtml(tr('tipGripFull'))}</span></label>`;
    }
    function dartTipFinishControlMarkup(value, attributes) {
        const labels = ['tipFinishStandard', 'tipFinishFront', 'tipFinishRear'];
        return `<label class="dart-tip-finish"><span>${escapeHtml(tr('tipFinish'))}</span>
            <select data-tip-finish ${attributes}>${root.dartModel.tipFinishes.map((finish, index) =>
                `<option value="${finish}" ${value === finish ? 'selected' : ''}>${escapeHtml(tr(labels[index]))}</option>`).join('')}</select>
        </label>`;
    }
    function dartTipJointControlMarkup(value, attributes) {
        const labels = ['tipFinishStandard', 'tipJointFlush', 'tipJointTapered', 'tipJointCollared'];
        return `<label class="dart-tip-joint"><span>${escapeHtml(tr('tipJoint'))}</span>
            <select data-tip-joint ${attributes}>${root.dartModel.tipJoints.map((joint, index) =>
                `<option value="${joint}" ${value === joint ? 'selected' : ''}>${escapeHtml(tr(labels[index]))}</option>`).join('')}</select>
        </label>`;
    }
    function dartBarrelNoseControlMarkup(value, attributes) {
        const labels = { profile: 'noseProfile', rounded: 'noseRounded', domed: 'noseDomed',
            tapered: 'noseTapered', ogive: 'noseOgive', chamfered: 'noseChamfered' };
        return `<label class="dart-barrel-nose"><span>${escapeHtml(tr('barrelNose'))}</span>
            <select data-barrel-nose ${attributes}>${root.dartModel.barrelNoses.map(nose =>
                `<option value="${nose}" ${value === nose ? 'selected' : ''}>${escapeHtml(tr(labels[nose]))}</option>`).join('')}</select>
        </label>`;
    }
    function dartRearGripControlMarkup(value, attributes, owned = null) {
        return `<label class="dart-rear-grip"><span>${escapeHtml(tr('rearGripPattern'))}</span>
            <select data-rear-grip ${attributes}>${catalogue.barrelPattern.map(entry => {
                const price = owned && !owned.includes(entry.id) ? ` · £${entry.price.toLocaleString('en-GB')}` : '';
                return `<option value="${entry.id}" ${value === entry.id ? 'selected' : ''}>${escapeHtml(nameOf(entry))}${price}</option>`;
            }).join('')}</select>
        </label>`;
    }
    function dartShaftInscriptionInputMarkup(value, attributes) {
        return `<label class="dart-shaft-inscription-field"><span>${escapeHtml(tr('shaftInscription'))}</span>
            <input type="text" maxlength="${root.dartModel.shaftInscriptionLimit}" value="${escapeHtml(value)}"
                placeholder="${escapeHtml(tr('shaftInscriptionPlaceholder'))}" autocomplete="off"
                onkeydown="if(event.key==='Enter'&&!event.isComposing){event.preventDefault();this.blur()}" ${attributes}/>
            </label>`;
    }
    function optionSymbol(category, product) {
        if (product.color) return `<i class="dart-option-swatch" style="--swatch:${product.color}" aria-hidden="true"></i>`;
        if (category === 'shaftStyle' && product.id === 'clear')
            return '<i class="dart-option-swatch" style="--swatch:#bfe1ef40" aria-hidden="true"></i>';
        if (category === 'flightPattern') {
            const canvas = document.createElement('canvas'); canvas.width = canvas.height = 64;
            root.dartModel.drawFlight(canvas.getContext('2d'), { flightColor: '#254b70', flightAccentColor: '#e5bb54', flightPattern: product.id }, 64);
            return `<img class="dart-option-symbol dart-print-sample" src="${canvas.toDataURL()}" alt=""/>`;
        }
        if (category === 'barrelPattern') {
            if (root.dartModel.referenceGripPatterns.includes(product.id)) {
                const sample = root.dartModel.normalize({ gripRegions: [{ start: 5, end: 24, pattern: product.id }],
                    barrelColor: '#c7ced5', barrelAccentColor: '#334553' });
                return `<img class="dart-option-symbol dart-print-sample" src="${referenceGripImage(sample, 6, 22, 2.8)}" alt=""/>`;
            }
            if (product.id === 'pixel') return `<svg class="dart-option-symbol" viewBox="0 0 36 16" aria-hidden="true"><rect width="36" height="16" rx="2" fill="#becad4"/><g fill="none" stroke="#374956" stroke-width=".9">${[1, 9].map(y => `<path d="M0 ${y} H36 M0 ${y+1.7} H36"/>${[3, 10, 17, 24, 31].map(x => `<path d="M${x} ${y+2} v3 a1.7 1.7 0 0 0 3.4 0 v-3"/>`).join('')}`).join('')}</g></svg>`;
            let path = '';
            for (let x = 0; x <= 36; x += .25) path += `${x ? 'L' : 'M'}${x} ${3 + root.dartModel.cutAt(product.id, x+6, .7)*9} `;
            return `<svg class="dart-option-symbol" viewBox="0 0 36 16" aria-hidden="true"><path d="${path} L36 13 H0 Z" fill="#becad4"/></svg>`;
        }
        if (category === 'tipStyle') {
            const a = root.dartModel.normalize({ tipStyle: product.id, tipLength: 35 }), points = [];
            for (let z = 0; z <= 35; z += .2) points.push(`${z},${-root.dartModel.tipRadiusAt(a,z)*2.4}`);
            for (let z = 35; z >= 0; z -= .2) points.push(`${z},${root.dartModel.tipRadiusAt(a,z)*2.4}`);
            return `<svg class="dart-option-symbol" viewBox="-1 -4 37 8" aria-hidden="true"><polygon points="${points.join(' ')}" fill="#becad4" stroke="#7293aa" stroke-width=".15"/></svg>`;
        }
        if (category === 'flightShape') {
            const points = root.dartModel.outlines[product.id].map(([x,z]) => `${z},${18-x}`).concat([...root.dartModel.outlines[product.id]].reverse().map(([x,z]) => `${z},${18+x}`)).join(' ');
            return `<svg class="dart-option-symbol" viewBox="-1 -1 44 38" aria-hidden="true"><polygon points="${points}" fill="#8bd4ff"/></svg>`;
        }
        return '<span class="dart-option-mark" aria-hidden="true">◇</span>';
    }

    function renderDartCustomizationShop(container = null) {
        if (typeof document === 'undefined' || typeof player === 'undefined') return false;
        const host = typeof container === 'string' ? document.getElementById(container) : container;
        if (!host) return false;
        const state = normalizeDartCustomization(player);
        const barrelLengthRange = root.dartModel.barrelLengthRange;
        let html = `<section class="dart-customizer" id="dart-customizer">
            <header class="dart-customizer-header"><h4>${escapeHtml(tr('title'))}</h4><p>${escapeHtml(tr('subtitle'))}</p></header>
            ${dartKitSlotsMarkup()}
            <div class="dart-customizer-workbench">
                <div class="dart-customizer-preview">
                    <strong id="dart-preview-status" aria-live="polite">${escapeHtml(tr('preview'))}</strong>
                    <div class="dart-kit-preview" id="dart-kit-preview"></div>
                    <p id="dart-preview-measurements" class="dart-preview-measurements"></p>
                    <div class="dart-preview-toolbar"><span>${escapeHtml(tr('rotate'))}</span><button type="button" onclick="dartPreview.reset()">${escapeHtml(tr('resetView'))}</button></div>
                    <button type="button" id="dart-preview-reset" class="dart-preview-reset" onclick="resetDartCustomizationPreview()" hidden>${escapeHtml(tr('reset'))}</button>
                </div>
                <div class="dart-customizer-controls">
                    <section class="dart-entry-angle">
                        <label class="dart-dimension" for="dart-entry-angle">${escapeHtml(entryAngleTranslation(0))}
                            <span class="dart-dimension-input"><input id="dart-entry-angle" type="range" min="-10" max="45" step="1"
                                value="${getDartEntryAngleForPlayer(player) ?? 20}" oninput="updateDartEntryAngleControl(this)" onchange="setDartEntryAngle(this.value)"/>
                                <output for="dart-entry-angle">${getDartEntryAngleForPlayer(player) ?? 20}°</output></span></label>
                        <p>${escapeHtml(entryAngleTranslation(1))}</p>
                        <div data-entry-angle-preview>${dartEntryAnglePreview(getDartEntryAngleForPlayer(player) ?? 20)}</div>
                    </section>
                    <nav class="dart-part-tabs" aria-label="${escapeHtml(tr('title'))}">${Object.keys(parts).map(part => `<button type="button" data-dart-tab="${part}" aria-pressed="${activePart === part}" onclick="selectDartCustomizationPart('${part}')">${escapeHtml(tr(part))}</button>`).join('')}</nav>`;
        Object.entries(parts).forEach(([part, categories]) => {
            html += `<div class="dart-customizer-categories" data-dart-part="${part}" ${activePart === part ? '' : 'hidden'}>`;
            if (part === 'shaft') html += dartShaftInscriptionInputMarkup(state.selected.shaftInscription,
                'id="career-shaft-inscription" onchange="setDartShaftInscription(this.value);this.value=dartModel.normalizeShaftInscription(this.value)"');
            if (part === 'point') html += `<label class="dart-dimension dart-point-length" for="career-tip-length">
                ${escapeHtml(tr('tipLength'))}
                ${dartTipLengthInputMarkup(state.selected.tipLength, 'id="career-tip-length" onchange="setDartDimension(\'tipLength\', this.value)"')}
                </label>${dartTipJointControlMarkup(state.selected.tipJoint, 'id="career-tip-joint" onchange="setDartTipJoint(this.value)"')}
                <div id="career-tip-joint-preview" class="dart-tip-joint-preview"></div>
                ${dartTipFinishControlMarkup(state.selected.tipFinish, 'onchange="setDartTipFinish(this.value)"')}`;
            if (part === 'barrel') html += `<section class="dart-barrel-controls">
                <label class="dart-dimension">${escapeHtml(tr('weightLabel'))}<span class="dart-dimension-input">
                    <input type="range" min="12" max="40" step="1" value="${state.selected.weightGrams}" aria-label="${escapeHtml(tr('weightLabel'))}"
                        oninput="this.nextElementSibling.textContent=this.value+' g'" onchange="setDartDimension('weightGrams',this.value)"/>
                    <output>${state.selected.weightGrams} g</output></span></label>
                <label class="dart-dimension">${escapeHtml(tr('lengthLabel'))}<span class="dart-dimension-input">
                    <input type="range" min="${barrelLengthRange.min}" max="${barrelLengthRange.max}" step="${barrelLengthRange.step}"
                        value="${state.selected.barrelLength}" aria-label="${escapeHtml(tr('lengthLabel'))}"
                        oninput="this.nextElementSibling.textContent=this.value+' mm'" onchange="setDartDimension('barrelLength',this.value)"/>
                    <output>${state.selected.barrelLength} mm</output></span></label>
                <div class="dart-diameter-control"><label class="dart-dimension">${escapeHtml(tr('diameterLabel'))}<span class="dart-dimension-input">
                    <input data-barrel-diameter type="range" min="5" max="9" step="0.1" value="${state.selected.barrelDiameter ?? root.dartModel.defaultBarrelDiameter(state.selected.barrelShape)}" aria-label="${escapeHtml(tr('diameterLabel'))}"
                        oninput="this.nextElementSibling.textContent=Number(this.value).toFixed(1)+' mm'" onchange="setDartDimension('barrelDiameter',this.value)"/>
                    <output>${(state.selected.barrelDiameter ?? root.dartModel.defaultBarrelDiameter(state.selected.barrelShape)).toFixed(1)} mm</output></span></label>
                    <button type="button" data-reset-barrel-diameter onclick="setDartDimension('barrelDiameter',null)" ${state.selected.barrelDiameter === null ? 'disabled' : ''}>${escapeHtml(tr('resetDiameter'))}</button></div>
                ${dartBarrelNoseControlMarkup(state.selected.barrelNose, 'onchange="setDartBarrelNose(this.value)"')}
                ${root.dartRecessEditor ? root.dartRecessEditor.markup('career', state.selected, 'setDartBarrelRecesses') : ''}
                <div class="dart-grip-zones"><h5>${escapeHtml(tr('gripZonesTitle'))}</h5>
                    <p ${Array.isArray(state.selected.gripRegions) ? 'hidden' : ''}>${escapeHtml(tr('gripZonesHint'))}</p><div class="dart-grip-zone-fields dart-grip-fine-fields" ${Array.isArray(state.selected.gripRegions) ? 'hidden' : ''}>
                    ${Array.from({ length: 9 }, (_, index) => { const label = `${tr(['gripFront', 'gripMiddle', 'gripRear'][Math.floor(index / 3)])} ${index % 3 + 1}`;
                        return `<label>${escapeHtml(label)}
                        <select data-grip-section="${index}" aria-label="${escapeHtml(label)}" onchange="setDartGripSection(${index},this.value,this)">
                        ${catalogue.barrelPattern.map(entry =>
                            `<option value="${entry.id}" data-owned="${state.owned.barrelPattern.includes(entry.id)}" ${state.selected.gripSections[index] === entry.id ? 'selected' : ''}>${escapeHtml(nameOf(entry))}${state.owned.barrelPattern.includes(entry.id) ? '' : ` · £${entry.price.toLocaleString('en-GB')}`}</option>`).join('')}
                        </select></label>`; }).join('')}
                    </div>${dartRearGripControlMarkup(state.selected.rearGripPattern,
                        'onchange="setDartRearGrip(this.value,this)"', state.owned.barrelPattern)}
                    ${root.dartGripEditor ? root.dartGripEditor.markup('career',state.selected,state.owned.barrelPattern) : ''}</div></section>`;
            if (part === 'shaft' || part === 'flights') html += `<p class="dart-integrated-hint" data-integrated-hint hidden>${escapeHtml(tr('integratedHint'))}</p>`;
            const artworkThumbnail = state.flightArtworkFaces?.images[0] || state.flightArtwork;
            if (part === 'flights') html += `<section class="dart-artwork"><h5>${escapeHtml(tr('artworkTitle'))}</h5>
                <p>${escapeHtml(tr('artworkHint'))}</p><div class="dart-artwork-actions">
                ${artworkThumbnail ? `<img src="${artworkThumbnail}" alt="" class="dart-artwork-thumb"/><span class="dart-artwork-name">${escapeHtml(state.flightArtworkName)}</span>` : ''}
                <label class="dart-artwork-upload">${escapeHtml(tr(artworkThumbnail ? 'artworkChange' : 'artworkAdd'))}
                    <input type="file" accept="image/png,image/jpeg,image/webp" onchange="uploadDartFlightArtwork(this)"/></label>
                ${artworkThumbnail ? `<button type="button" onclick="removeDartFlightArtwork()">${escapeHtml(tr('artworkRemove'))}</button>` : ''}
                ${root.flightArtworkEditor ? root.flightArtworkEditor.controlsMarkup(state.selected.flightShape, state, 'fillDartFlightArtwork()') : ''}
                </div></section>`;
            categories.forEach(category => {
                html += `<section class="dart-customizer-category" data-dart-category="${category}"><h5>${escapeHtml(tr(category))}</h5>`;
                if (category === 'tipStyle' && root.dartModel.tipStylesWithFullGrip.includes(state.selected.tipStyle))
                    html += dartTipGripControlMarkup(state.selected.tipGripFull, 'onchange="setDartTipGripFull(this.checked)"');
                if (customColorFields.includes(category)) html += `<div class="dart-color-picker">
                    <label for="dart-color-${category}">${escapeHtml(tr('customColor'))}</label>
                    <div class="dart-color-picker-row"><input type="color" id="dart-color-${category}" data-custom-color="${category}"
                        value="${state.customColors[category] ?? (integratedPartColors.includes(category)
                            ? root.dartModel.flightSystemPartColor({ flightSystem: state.selected.flightSystem,
                                integratedColor: state.customColors.integratedColor ?? findItem('integratedColor', state.selected.integratedColor).color }, category)
                            : findItem(category, state.selected[category]).color)}"
                        aria-label="${escapeHtml(tr(category))}: ${escapeHtml(tr('customColor'))}"
                        oninput="setDartCustomColor('${category}',this.value,false)" onchange="setDartCustomColor('${category}',this.value)"/>
                        <output for="dart-color-${category}"></output>
                        <button type="button" data-custom-color-reset="${category}" onclick="setDartCustomColor('${category}',null)">${escapeHtml(tr(integratedPartColors.includes(category) ? 'integratedColorReset' : 'catalogueColor'))}</button>
                    </div></div>`;
                if (!catalogue[category]) { html += '</section>'; return; }
                if (category === 'barrelAccentStyle' && root.dartPaintEditor)
                    html += root.dartPaintEditor.markup('career', state.selected.barrelPaint,
                        state.customColors.barrelAccentColor ?? findItem('barrelAccentColor', state.selected.barrelAccentColor).color,
                        'setDartBarrelPaint');
                html += `<div class="dart-customizer-options" ${category === 'barrelAccentStyle'
                    ? `data-barrel-paint-presets ${state.selected.barrelPaint ? 'hidden' : ''}` : ''}>`;
                catalogue[category].forEach(product => {
                    const selectedId = category === 'shaftLength' && !isDartOptionCompatible(category, state.selected[category], state.selected)
                        ? defaults.shaftLength : state.selected[category];
                    const selected = category === 'barrelPattern'
                ? state.selected.gripSections.every(grip => grip === product.id)
                        : selectedId === product.id && !state.customColors[category];
                    const owned = state.owned[category].includes(product.id);
                    const action = owned
                        ? `onclick="equipDartCustomization('${category}','${product.id}')"`
                        : `onclick="buyDartCustomization('${category}','${product.id}')"`;
                    const label = selected ? tr('selected') : owned ? tr('owned') : `${tr('buy')} £${product.price.toLocaleString('en-GB')}`;
                    const name = escapeHtml(nameOf(product));
                    html += `<article class="dart-option${selected ? ' selected' : ''}" data-category="${category}" data-item="${product.id}">
                        ${optionSymbol(category, product)}<span>${name}</span>
                        <button type="button" class="dart-try-button" aria-pressed="false" aria-label="${escapeHtml(tr('tryOn'))}: ${escapeHtml(tr(category))} — ${name}" title="${escapeHtml(tr('tryOn'))}" onclick="previewDartCustomization('${category}','${product.id}')"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M2 12Q12 1 22 12Q12 23 2 12Z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg></button>
                        <button type="button" ${action} ${selected ? 'disabled' : ''} aria-label="${escapeHtml(label)}: ${escapeHtml(tr(category))} — ${name}">${escapeHtml(label)}</button></article>`;
                });
                html += '</div></section>';
            });
            html += '</div>';
        });
        html += '</div></div></section>';
        host.querySelector('#dart-customizer')?.remove();
        host.insertAdjacentHTML('beforeend', html);
        refreshPreview();
        return true;
    }

    root.dartCustomizationCatalogue = catalogue;
    // Read a saved configuration without equipping it or normalizing the career owner.
    root.getDartConfigurationLoadout = configuration => buildLoadout(configuration.selected, 'career', {dartCustomization:configuration});
    root.getDartLoadoutSnapshot = candidate => {
        if (!isCareerPlayer(candidate)) return getDartLoadoutForPlayer(candidate);
        const configuration=normalizeDartCustomization({dartCustomization:player.dartCustomization});
        return withDartEntryAngle(buildLoadout(configuration.selected,'career',{dartCustomization:configuration}),player);
    };
    root.normalizeDartKitSlots = normalizeDartKitSlots;
    root.saveDartKitSlot = saveDartKitSlot;
    root.loadDartKitSlot = loadDartKitSlot;
    root.renameDartKitSlot = renameDartKitSlot;
    root.clearDartKitSlot = clearDartKitSlot;
    root.normalizeAiDartAppearance = normalizeAiDartAppearance;
    root.isValidAiDartAppearance = isValidAiDartAppearance;
    root.isDartSystemFieldVisible = isDartSystemFieldVisible;
    root.dartCustomizationPreviewMarkup = previewMarkup;
    root.normalizeDartCustomization = normalizeDartCustomization;
    root.applyCareerDartAppearance = applyCareerDartAppearance;
    root.getDartLoadoutForPlayer = getDartLoadoutForPlayer;
    root.getDartEntryAngleForPlayer = getDartEntryAngleForPlayer;
    root.setDartEntryAngle = setDartEntryAngle;
    root.updateDartEntryAngleControl = updateDartEntryAngleControl;
    root.dartEntryAnglePreview = dartEntryAnglePreview;
    root.getMatchDartLoadout = getMatchDartLoadout;
    root.buyDartCustomization = buyDartCustomization;
    root.equipDartCustomization = equipDartCustomization;
    root.renderDartCustomizationShop = renderDartCustomizationShop;
    root.previewDartCustomization = previewDartCustomization;
    root.resetDartCustomizationPreview = resetDartCustomizationPreview;
    root.selectDartCustomizationPart = selectDartCustomizationPart;
    root.setDartDimension = setDartDimension;
    root.setDartCustomColor = setDartCustomColor;
    root.setDartGripZone = setDartGripZone;
    root.dartRearGripControlMarkup = dartRearGripControlMarkup;
    root.setDartRearGrip = (id, control = null) => setDartGripZone('shoulder', id, control);
    root.setDartGripRegions = setDartGripRegions;
    root.setDartBarrelPaint = setDartBarrelPaint;
    root.setDartBarrelRecesses = setDartBarrelRecesses;
    root.dartTipLengthInputMarkup = dartTipLengthInputMarkup;
    root.dartTipGripControlMarkup = dartTipGripControlMarkup;
    root.dartTipFinishControlMarkup = dartTipFinishControlMarkup;
    root.setDartTipFinish = setDartTipFinish;
    root.dartTipJointControlMarkup = dartTipJointControlMarkup;
    root.setDartTipJoint = setDartTipJoint;
    root.dartBarrelNoseControlMarkup = dartBarrelNoseControlMarkup;
    root.setDartBarrelNose = setDartBarrelNose;
    root.setDartTipGripFull = setDartTipGripFull;
    root.dartShaftInscriptionInputMarkup = dartShaftInscriptionInputMarkup;
    root.setDartShaftInscription = setDartShaftInscription;
    root.setDartGripSection = (index, id, control = null) => setDartGripZone(index, id, control);
    root.uploadDartFlightArtwork = uploadDartFlightArtwork;
    root.fillDartFlightArtwork = fillDartFlightArtwork;
    root.removeDartFlightArtwork = removeDartFlightArtwork;
    if (typeof root.addEventListener === 'function') root.addEventListener('dart-flight-artwork-ready', () => {
        if (typeof document !== 'undefined' && document.getElementById('dart-kit-preview')) { refreshKitSlotPanel(); refreshPreview(); }
    });
})(typeof window !== 'undefined' ? window : globalThis);
