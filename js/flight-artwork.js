/* Shared image fitting and printable flight guides for the career and AI editors. */
(function (root) {
    'use strict';
    const copy = {
        pl: { title:'Dopasuj grafikę piórka', hint:'Podgląd pokazuje obie strony złożonego piórka. Przesuń obraz tak, aby ważne elementy mieściły się w obrysie.',
            fit:'Dopasowanie', contain:'Cały obraz', cover:'Wypełnij', template:'Gotowy szablon', zoom:'Powiększenie', horizontal:'Poziomo', vertical:'Pionowo', rotate:'Obróć o 90°',
            apply:'Zastosuj grafikę', cancel:'Anuluj', png:'Szablon PNG', svg:'Szablon SVG', guides:'Pokaż obrys',
            templateTitle:'Szablon grafiki piórka',
            templateHint:'To szablon jednego skrzydełka lotki. Białe pole jest miejscem na Twój wzór, a turkusowa linia pokazuje jego kształt. To nie jest element rozgrywki.',
            templateHelp:'Jak użyć szablonu?',
            templateSteps:['Pobierz PNG lub SVG i otwórz w edytorze graficznym. Umieść swój wzór w białym polu.', 'Usuń turkusowy obrys (w SVG: grupa „guides”). Zapisz PNG w rozmiarze 512 × 512 px, bez kadrowania.', 'Wczytaj PNG jako grafikę piórka, wybierz „Gotowy szablon” i sprawdź podgląd przed zastosowaniem.'],
            templateNote:'Kwadratowy plik jest nakładany na model piórka; podgląd w grze pokazuje jego proporcje. Podpis poza obrysem jest wycinany przy imporcie.',
            templateLabels:['SZABLON PIÓRKA', '1 skrzydełko · 512 × 512 px', 'Grafika w białym polu', 'Usuń turkusowy obrys'] },
        en: { title:'Fit flight artwork', hint:'The preview shows both sides of the folded flight. Move the image to keep important details inside the outline.',
            fit:'Fit', contain:'Whole image', cover:'Fill', template:'Prepared template', zoom:'Zoom', horizontal:'Horizontal', vertical:'Vertical', rotate:'Rotate 90°',
            apply:'Apply artwork', cancel:'Cancel', png:'PNG template', svg:'SVG template', guides:'Show outline',
            templateTitle:'Flight artwork template',
            templateHint:'This is a template for one wing of a dart flight. The white area is for your design; the teal line marks its shape. This is not part of a match.',
            templateHelp:'How do I use the template?',
            templateSteps:['Download PNG or SVG and open it in an image editor. Place your design in the white area.', 'Remove the teal outline (the “guides” group in SVG). Save as a 512 × 512 px PNG without cropping.', 'Import the PNG as flight artwork, select “Prepared template” and check the preview before applying.'],
            templateNote:'The square file is mapped onto the flight model; the game preview shows its proportions. The caption outside the outline is clipped away on import.',
            templateLabels:['FLIGHT TEMPLATE', '1 wing · 512 × 512 px', 'Design in the white area', 'Remove the teal outline'] },
        de: { title:'Flight-Motiv anpassen', hint:'Die Vorschau zeigt beide Seiten des gefalteten Flights. Verschiebe das Bild, bis wichtige Details im Umriss liegen.',
            fit:'Anpassung', contain:'Ganzes Bild', cover:'Ausfüllen', template:'Fertige Vorlage', zoom:'Vergrößerung', horizontal:'Horizontal', vertical:'Vertikal', rotate:'Um 90° drehen',
            apply:'Motiv übernehmen', cancel:'Abbrechen', png:'PNG-Vorlage', svg:'SVG-Vorlage', guides:'Umriss zeigen',
            templateTitle:'Vorlage für ein Flight-Motiv',
            templateHint:'Dies ist eine Vorlage für einen Flügel des Dart-Flights. Die weiße Fläche ist für dein Motiv; die türkise Linie zeigt die Form. Dies ist kein Teil eines Spiels.',
            templateHelp:'Wie benutze ich die Vorlage?',
            templateSteps:['PNG oder SVG herunterladen und in einem Bildeditor öffnen. Das Motiv in die weiße Fläche setzen.', 'Die türkise Kontur entfernen (SVG-Gruppe „guides“). Ohne Zuschneiden als PNG mit 512 × 512 px speichern.', 'Das PNG als Flight-Motiv laden, „Fertige Vorlage“ wählen und die Vorschau vor dem Übernehmen prüfen.'],
            templateNote:'Die quadratische Datei wird auf das Flight-Modell gelegt; die Vorschau zeigt seine Proportionen. Die Beschriftung außerhalb der Kontur wird beim Import abgeschnitten.',
            templateLabels:['FLIGHT-VORLAGE', '1 Flügel · 512 × 512 px', 'Motiv in die weiße Fläche', 'Türkise Kontur entfernen'] },
        nl: { title:'Flightafbeelding passend maken', hint:'Het voorbeeld toont beide zijden van de gevouwen flight. Verplaats de afbeelding zodat belangrijke details binnen de omtrek vallen.',
            fit:'Aanpassing', contain:'Hele afbeelding', cover:'Opvullen', template:'Klaar sjabloon', zoom:'Vergroting', horizontal:'Horizontaal', vertical:'Verticaal', rotate:'90° draaien',
            apply:'Afbeelding toepassen', cancel:'Annuleren', png:'PNG-sjabloon', svg:'SVG-sjabloon', guides:'Omtrek tonen',
            templateTitle:'Sjabloon voor flightafbeeldingen',
            templateHint:'Dit is een sjabloon voor één vleugel van een dartflight. Het witte vlak is voor je ontwerp; de groene lijn geeft de vorm aan. Dit is geen onderdeel van een wedstrijd.',
            templateHelp:'Hoe gebruik ik het sjabloon?',
            templateSteps:['Download PNG of SVG en open het in een afbeeldingseditor. Plaats je ontwerp in het witte vlak.', 'Verwijder de groene omtrek (de SVG-groep “guides”). Sla op als PNG van 512 × 512 px zonder bijsnijden.', 'Importeer de PNG als flightafbeelding, kies “Klaar sjabloon” en controleer het voorbeeld voordat je toepast.'],
            templateNote:'Het vierkante bestand wordt op het flightmodel geplaatst; het voorbeeld toont de verhoudingen. Het bijschrift buiten de omtrek wordt bij het importeren weggesneden.',
            templateLabels:['FLIGHT-SJABLOON', '1 vleugel · 512 × 512 px', 'Ontwerp in het witte vlak', 'Verwijder de groene lijn'] }
    };
    const placementCopy = {
        pl: { placement: 'Nałóż grafikę na', all: 'Ten sam obraz na wszystkich 8 powierzchniach',
            spanAll: 'Wszystkie 4 pary skrzydełek przez zagięcie', span: 'Jedna para skrzydełek przez zagięcie',
            single: 'Jedną powierzchnię', pair: 'Para skrzydełek', face: 'Powierzchnia', left: 'Lewa', right: 'Prawa',
            fill: 'Uzupełnij puste powierzchnie grafiką', folds: 'Osobna grafika na każde zagięcie',
            foldImage: 'Plik dla tego zagięcia', saved: 'Zapisana grafika', empty: 'Brak grafiki', invalid: 'Nie udało się wczytać obrazu.' },
        en: { placement: 'Apply artwork to', all: 'Same image on all 8 surfaces',
            spanAll: 'Across all 4 folds', span: 'Across one fold only',
            single: 'One surface', pair: 'Wing pair', face: 'Surface', left: 'Left', right: 'Right',
            fill: 'Fill unprinted surfaces', folds: 'Different artwork on each fold',
            foldImage: 'Image for this fold', saved: 'Saved artwork', empty: 'No artwork', invalid: 'Could not load the image.' },
        de: { placement: 'Motiv auftragen auf', all: 'Gleiches Motiv auf allen 8 Flächen',
            spanAll: 'Über alle 4 Falze', span: 'Nur über einen Falz',
            single: 'Eine Fläche', pair: 'Flügelpaar', face: 'Fläche', left: 'Links', right: 'Rechts',
            fill: 'Unbedruckte Flächen füllen', folds: 'Eigenes Motiv für jeden Falz',
            foldImage: 'Bild für diesen Falz', saved: 'Gespeichertes Motiv', empty: 'Kein Motiv', invalid: 'Das Bild konnte nicht geladen werden.' },
        nl: { placement: 'Afbeelding toepassen op', all: 'Dezelfde afbeelding op alle 8 vlakken',
            spanAll: 'Over alle 4 vouwen', span: 'Over één vouw',
            single: 'Eén vlak', pair: 'Vleugelpaar', face: 'Vlak', left: 'Links', right: 'Rechts',
            fill: 'Onbedrukte vlakken vullen', folds: 'Een eigen afbeelding per vouw',
            foldImage: 'Afbeelding voor deze vouw', saved: 'Opgeslagen afbeelding', empty: 'Geen afbeelding', invalid: 'De afbeelding kon niet worden geladen.' }
    };
    const language = () => typeof currentLang === 'string' ? currentLang : 'en';
    const text = () => copy[language()] || copy.en;
    let active = null;
    let flightArtworkImportId = 0;
    const spansFold = placement => placement === 'span' || placement === 'spanAll';
    const points = shape => root.dartModel.outlines[shape] || root.dartModel.outlines.standard;
    const wingWidth = shape => Math.min(17.5, Math.max(...points(shape).map(point => point[0])));
    function trace(ctx, shape, size) {
        ctx.beginPath();
        points(shape).forEach(([x,y], i) => ctx[i ? 'lineTo' : 'moveTo'](x / 17.5 * size, (1-y/42)*size));
        ctx.closePath();
    }
    function layout(width, height, shape, options = {}, wingCount = 1) {
        const rotation = ((Number(options.rotation) || 0) % 360 + 360) % 360;
        const turned = rotation % 180 !== 0;
        const w = Math.max(1, turned ? height : width), h = Math.max(1, turned ? width : height);
        const maxX = wingWidth(shape) * wingCount;
        const maxY = Math.max(...points(shape).map(p=>p[1]));
        const factor = (options.fit === 'cover' ? Math.max(maxX / w, maxY / h) : Math.min(maxX / w, maxY / h))
            * Math.max(.25, Math.min(3, (Number(options.zoom) || 100) / 100));
        return { width:width*factor, height:height*factor, rotation,
            x:maxX/2 + Math.max(-100,Math.min(100,Number(options.x)||0))*maxX/100,
            y:42-maxY/2 + Math.max(-100,Math.min(100,Number(options.y)||0))*maxY/100 };
    }
    function render(image, shape, options = {}, size = 256, wingSide = 'right') {
        const canvas = document.createElement('canvas');canvas.width=canvas.height=size;
        const ctx=canvas.getContext('2d');
        ctx.save();trace(ctx,shape,size);ctx.clip();
        if(options.fit==='template') {
            ctx.drawImage(image,0,0,size,size);
        } else {
            const spanning = spansFold(options.placement);
            const left = wingSide === 'left' && options.placement !== 'all';
            const box=layout(image.naturalWidth||image.width,image.naturalHeight||image.height,shape,options,spanning ? 2 : 1);
            // Work in physical flight dimensions so photos keep their proportions
            // after the model maps this square texture onto a folded wing.
            ctx.scale((left ? -1 : 1)*size/17.5,size/42);
            ctx.translate(box.x - (spanning || left ? wingWidth(shape) : 0),box.y);
            ctx.rotate(box.rotation*Math.PI/180);
            ctx.drawImage(image,-box.width/2,-box.height/2,box.width,box.height);
        }
        ctx.restore();return canvas;
    }
    function templateSvg(shape) {
        if(!Object.hasOwn(root.dartModel.outlines,shape))shape='standard';
        const t=text(),escape=value=>value.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
        const path=points(shape).map(([x,y],i)=>`${i?'L':'M'}${(x/17.5*512).toFixed(2)} ${((1-y/42)*512).toFixed(2)}`).join(' ')+' Z';
        // Keep captions strictly outside the texture footprint: template imports
        // use the same wing path to clip them, without changing the 512px UV map.
        const labels=t.templateLabels.map((label,i)=>`<text x="336" y="${456+i*14}"${i===0?' font-weight="bold"':''}>${escape(label)}</text>`).join('');
        return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><title>DartsCareer — ${escape(t.templateTitle)} (${shape})</title><desc>${escape([t.templateHint,...t.templateSteps,t.templateNote].join(' '))}</desc><defs><clipPath id="wing"><path d="${path}"/></clipPath><mask id="outside-wing" maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512"><rect width="512" height="512" fill="white"/><path d="${path}" fill="black"/></mask></defs><g id="artwork" clip-path="url(#wing)"><rect width="512" height="512" fill="white"/></g><g id="guides" fill="none" stroke="#279b8d" stroke-width="3"><path d="${path}"/></g><g id="instructions" mask="url(#outside-wing)"><rect x="328" y="442" width="180" height="64" rx="4" fill="#eaf7f5"/><g fill="#24514a" font-family="Arial, sans-serif" font-size="12">${labels}</g></g></svg>`;
    }
    function saveBlob(blob, name) {
        const url=URL.createObjectURL(blob),link=document.createElement('a');
        link.href=url;link.download=name;document.body.appendChild(link);link.click();link.remove();
        setTimeout(()=>URL.revokeObjectURL(url),3000);
    }
    async function downloadTemplate(shape='standard', format='png') {
        if(!Object.hasOwn(root.dartModel.outlines,shape))shape='standard';
        const svg=templateSvg(shape),name=`darts-career-flight-template-${shape}`;
        if(format==='svg'){saveBlob(new Blob([svg],{type:'image/svg+xml'}),name+'.svg');return true;}
        const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
        try {
            const img=await new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=url;});
            const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
            canvas.getContext('2d').drawImage(img,0,0);
            const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
            if(!blob)throw Error('Template could not be created');saveBlob(blob,name+'.png');return true;
        } finally {URL.revokeObjectURL(url);}
    }
    function fillRemaining(appearance) {
        const layout = appearance?.flightArtworkFaces;
        if (!layout || !root.dartModel.validFlightArtworkFaces(layout) || !layout.faces.includes(null)) return null;
        const sources = layout.faces.map((_, index) => root.dartModel.getFlightArtworkFace(appearance, index));
        const complete = sources.findIndex((source, index) => index % 2 === 0 && source && sources[index + 1]);
        const pair = complete < 0 ? 2 * root.dartModel.getFlightArtworkPreviewPair(appearance) : complete;
        const left = sources[pair] || sources[pair + 1], right = sources[pair + 1] || left;
        return { flightArtwork: null, flightArtworkFaces: root.dartModel.packFlightArtworkFaces(
            sources.map((source, index) => source || (index % 2 === 0 ? left : right))) };
    }

    function controlsMarkup(shape, appearance, fillAction) {
        const t=text(),safe=Object.hasOwn(root.dartModel.outlines,shape)?shape:'standard';
        const p = placementCopy[language()] || placementCopy.en;
        const fill = fillAction && appearance?.flightArtworkFaces?.faces?.includes(null)
            ? `<button type="button" data-art-fill-remaining onclick="${fillAction}">${p.fill}</button>` : '';
        return `<div class="flight-template-tools">${fill}<strong class="flight-template-title">${t.templateTitle}</strong><small>${t.templateHint}</small><button type="button" onclick="flightArtworkEditor.downloadTemplate('${safe}','png')">${t.png}</button><button type="button" onclick="flightArtworkEditor.downloadTemplate('${safe}','svg')">${t.svg}</button><details class="flight-template-help"><summary>${t.templateHelp}</summary><ol>${t.templateSteps.map(step=>`<li>${step}</li>`).join('')}</ol><p>${t.templateNote}</p></details></div>`;
    }
    function encodeArtwork(canvas) {
        const artwork = canvas.toDataURL('image/png');
        if (!root.dartModel.validFlightArtwork(artwork)) throw new Error('Artwork exceeds save limit');
        root.dartModel.registerFlightArtwork(artwork, canvas);
        return artwork;
    }

    async function loadArtworkFile(file) {
        if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
            throw new Error('Invalid artwork file');
        }
        const url = URL.createObjectURL(file);
        try {
            const image = await new Promise((resolve, reject) => {
                const loaded = new Image();
                loaded.onload = () => resolve(loaded);
                loaded.onerror = reject;
                loaded.src = url;
            });
            if (!image.naturalWidth || !image.naturalHeight || image.naturalWidth > 8192 || image.naturalHeight > 8192) {
                throw new Error('Invalid artwork dimensions');
            }
            return image;
        } finally {
            URL.revokeObjectURL(url);
        }
    }

    async function importFile(file, appearance, isCurrent = () => true) {
        const importId = ++flightArtworkImportId;
        const image = await loadArtworkFile(file);
        if (importId !== flightArtworkImportId || !isCurrent()) return null;
        return open(image, { shape: appearance.flightShape, filename: file.name, appearance });
    }

    function open(image,{shape='standard',filename='',appearance={}}={}) {
        active?.finish(null);
        const t=text(),dialog=document.createElement('dialog');dialog.className='flight-artwork-dialog';
        const p = placementCopy[language()] || placementCopy.en;
        dialog.setAttribute('aria-labelledby','flight-artwork-title');
        dialog.innerHTML=`<h3 id="flight-artwork-title">${t.title}</h3><p>${t.hint}</p>
            <div class="flight-artwork-layout">
                <canvas width="360" height="360" aria-label="${t.title}"></canvas>
                <div class="flight-artwork-controls">
                    <label>${p.placement}<select data-art-option="placement">
                        <option value="all">${p.all}</option><option value="spanAll">${p.spanAll}</option>
                        <option value="folds">${p.folds}</option><option value="span">${p.span}</option><option value="single">${p.single}</option>
                    </select></label>
                    <div class="flight-artwork-pair-controls" data-art-pair-controls hidden>
                        <label>${p.pair}<select data-art-option="pair">${[0,1,2,3].map(index => `<option value="${index}">${index+1}</option>`).join('')}</select></label>
                        <label data-art-face-control hidden>${p.face}<select data-art-option="side">
                            <option value="left">${p.left}</option><option value="right">${p.right}</option>
                        </select></label>
                    </div>
                    <label data-art-fold-upload hidden>${p.foldImage}
                        <input type="file" data-art-fold-file accept="image/png,image/jpeg,image/webp">
                        <small data-art-fold-status aria-live="polite"></small>
                    </label>
                    <label>${t.fit}<select data-art-option="fit">
                        <option value="contain">${t.contain}</option><option value="cover">${t.cover}</option>
                        <option value="template">${t.template}</option>
                    </select></label>
                    ${[['zoom',25,300,100,t.zoom],['x',-100,100,0,t.horizontal],['y',-100,100,0,t.vertical]].map(([key,min,max,value,label])=>`<label>${label} <output data-art-output="${key}">${value}</output><input type="range" data-art-option="${key}" min="${min}" max="${max}" value="${value}"></label>`).join('')}
                    <button type="button" data-art-rotate>${t.rotate}</button>
                    <label class="flight-artwork-guide"><input type="checkbox" data-art-guides>${t.guides}</label>
                </div>
            </div>${controlsMarkup(shape)}
            <div class="flight-artwork-footer"><button type="button" data-art-cancel>${t.cancel}</button><button type="button" data-art-apply>${t.apply}</button></div>`;
        document.body.appendChild(dialog);
        const base=root.dartModel.normalize(appearance);
        const sources=Array.from({ length:root.dartModel.flightArtworkFaceCount }, (_,index) => root.dartModel.getFlightArtworkFace(base,index));
        const options={placement:'all', pair:0, side:'left', fit:/flight-template/i.test(filename)?'template':'contain',
            zoom:100,x:0,y:0,rotation:0};
        const folds = new Map(), pendingFolds = new Map(), failedFolds = new Set();
        const rotate = dialog.querySelector('[data-art-rotate]'), apply = dialog.querySelector('[data-art-apply]');
        const foldFile = dialog.querySelector('[data-art-fold-file]');
        const ranges = [...dialog.querySelectorAll('input[type="range"][data-art-option]')];
        const fit=dialog.querySelector('[data-art-option="fit"]');
        const guides=dialog.querySelector('[data-art-guides]');
        const preview=dialog.querySelector('canvas'),ctx=preview.getContext('2d');
        const texture=document.createElement('canvas');texture.width=texture.height=256;
        const textureContext=texture.getContext('2d');
        const sides=['left','right'];
        let settled = false;
        const isByFold = () => options.placement === 'folds';
        const editing = () => isByFold() ? folds.get(options.pair) : options;
        const newFold = (image, name) => ({image, name, placement:'span', fit:'contain', zoom:100, x:0, y:0, rotation:0});
        const redraw=()=>{
            ctx.clearRect(0,0,360,360);ctx.fillStyle='#132a45';ctx.fillRect(0,0,360,360);
            const settings = editing(), artwork = isByFold() ? settings?.image : image;
            for(const [index,side] of sides.entries()){
                const applies=artwork&&(options.placement!=='single'||side===options.side);
                const source=sources[2*options.pair+index];
                ctx.save();ctx.translate(180,22);ctx.scale(index ? 1 : -1,1);
                ctx.scale(132/256,316/256);
                trace(ctx,shape,256);ctx.clip();
                if(applies){
                    ctx.fillStyle=base.flightColor;ctx.fillRect(0,0,256,256);
                    ctx.drawImage(render(artwork,shape,settings,256,side),0,0);
                }else{
                    root.dartModel.drawFlight(textureContext,base,256,source);
                    ctx.drawImage(texture,0,0);
                }
                ctx.restore();
                if(guides.checked){
                    ctx.save();ctx.translate(180,22);ctx.scale((index ? 1 : -1)*132/256,316/256);
                    trace(ctx,shape,256);ctx.strokeStyle='#7ce6cb';ctx.lineWidth=2;ctx.stroke();ctx.restore();
                }
            }
        };
        const updateControls=()=>{
            dialog.querySelector('[data-art-pair-controls]').hidden=options.placement==='all'||options.placement==='spanAll';
            dialog.querySelector('[data-art-face-control]').hidden=options.placement!=='single';
            const byFold = isByFold(), settings = editing();
            dialog.querySelector('[data-art-fold-upload]').hidden = !byFold;
            if (byFold) {
                const hasSaved = sources[2 * options.pair] || sources[2 * options.pair + 1];
                dialog.querySelector('[data-art-fold-status]').textContent = failedFolds.has(options.pair) ? p.invalid
                    : settings?.name || (hasSaved ? p.saved : p.empty);
            }
            const spanning = byFold || spansFold(options.placement);
            fit.querySelector('[value="template"]').disabled=spanning;
            if (spanning && settings?.fit === 'template') settings.fit = 'contain';
            fit.disabled = !settings;
            fit.value = settings?.fit || 'contain';
            rotate.disabled = !settings || settings.fit === 'template';
            for (const range of ranges) {
                const key = range.dataset.artOption;
                range.value = settings?.[key] ?? range.defaultValue;
                range.disabled = rotate.disabled;
                dialog.querySelector('[data-art-output="'+key+'"]').textContent = range.value;
            }
            apply.disabled = byFold && pendingFolds.size > 0;
        };
        function artworkPatch() {
            if (options.placement === 'all') return { flightArtwork: encodeArtwork(render(image,shape,options)), flightArtworkFaces: null };
            const next = [...sources];
            if (isByFold()) {
                for (const [pair, draft] of folds) {
                    for (const [sideIndex, side] of sides.entries()) {
                        next[2 * pair + sideIndex] = encodeArtwork(render(draft.image, shape, draft, 256, side));
                    }
                }
                return { flightArtwork: null, flightArtworkFaces: root.dartModel.packFlightArtworkFaces(next) };
            }
            const applyFace = side => {
                const artwork = encodeArtwork(render(image,shape,options,256,side));
                const offset = sides.indexOf(side);
                if (options.placement === 'spanAll') {
                    for (let index = offset; index < next.length; index += 2) next[index] = artwork;
                } else next[options.pair*2+offset] = artwork;
            };
            if(spansFold(options.placement))sides.forEach(applyFace);
            else applyFace(options.side);
            return { flightArtwork:null, flightArtworkFaces:root.dartModel.packFlightArtworkFaces(next) };
        }
        dialog.querySelectorAll('[data-art-option]').forEach(control=>control.addEventListener('input',()=>{
            const key = control.dataset.artOption;
            if (key === 'placement') {
                options.placement = control.value;
                if (isByFold() && !folds.size) folds.set(options.pair, newFold(image, filename));
            } else if (key === 'pair' || key === 'side') {
                options[key] = key === 'pair' ? Number(control.value) : control.value;
            } else {
                const settings = editing();
                if (settings) settings[key] = control.type === 'range' ? Number(control.value) : control.value;
            }
            updateControls();redraw();
        }));
        rotate.addEventListener('click',()=>{
            const settings = editing();
            if (settings && settings.fit !== 'template') { settings.rotation = (settings.rotation + 90) % 360; redraw(); }
        });
        foldFile.addEventListener('change', async () => {
            const file = foldFile.files?.[0], pair = options.pair;
            foldFile.value = '';
            if (!file || !isByFold()) return;
            const request = {};
            pendingFolds.set(pair, request);
            failedFolds.delete(pair);
            updateControls();
            try {
                const replacement = await loadArtworkFile(file);
                if (!settled && pendingFolds.get(pair) === request) folds.set(pair, newFold(replacement, file.name));
            } catch (_error) {
                if (!settled && pendingFolds.get(pair) === request) failedFolds.add(pair);
            } finally {
                if (!settled && pendingFolds.get(pair) === request) {
                    pendingFolds.delete(pair);
                    updateControls();redraw();
                }
            }
        });
        guides.addEventListener('change',redraw);
        return new Promise((resolve,reject)=>{
            const finish=(value,error)=>{if(settled)return;settled=true;if(active?.dialog===dialog)active=null;dialog.close?.();dialog.remove();if(error)reject(error);else resolve(value);};
            active={dialog,finish};
            dialog.querySelector('[data-art-cancel]').addEventListener('click',()=>finish(null));
            dialog.addEventListener('cancel',event=>{event.preventDefault();finish(null);});
            apply.addEventListener('click',()=>{
                if (isByFold() && pendingFolds.size) return;
                try { finish(artworkPatch()); } catch(error) { finish(null,error); }
            });
            updateControls();redraw();if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
            Promise.all([...new Set(sources.filter(Boolean))].map(root.dartModel.loadFlightArtwork))
                .then(()=>{if(!settled)redraw();});
        });
    }
    root.flightArtworkEditor=Object.freeze({open,importFile,render,layout,templateSvg,downloadTemplate,controlsMarkup,fillRemaining,
        cancel:()=>active?.finish(null)});
})(typeof window!=='undefined'?window:globalThis);
