/* Shared controls for changing the barrel profile between the point and the shaft. */
(function (root) {
    'use strict';
    const copy = {
        pl: { title: 'Wgłębienia barrela', add: 'Dodaj wgłębienie', remove: 'Usuń',
            start: 'Początek', end: 'Koniec', depth: 'Głębokość',
            hint: 'Mierz od strony grota. Głębokość to ubytek z jednej strony barrela. Na wąskich częściach model może ograniczyć głębokość.' },
        en: { title: 'Barrel recesses', add: 'Add recess', remove: 'Remove', start: 'Start', end: 'End', depth: 'Depth',
            hint: 'Measure from the point end. Depth is the amount removed from one side. Narrow parts can limit the depth.' },
        de: { title: 'Barrel-Vertiefungen', add: 'Vertiefung hinzufügen', remove: 'Entfernen', start: 'Anfang', end: 'Ende', depth: 'Tiefe',
            hint: 'Miss ab der Spitze. Die Tiefe gilt pro Seite. An schmalen Stellen kann die Tiefe begrenzt sein.' },
        nl: { title: 'Uitsparingen in de barrel', add: 'Uitsparing toevoegen', remove: 'Verwijderen', start: 'Begin', end: 'Einde', depth: 'Diepte',
            hint: 'Meet vanaf de punt. De diepte geldt per zijde. Op smalle delen kan de diepte beperkt zijn.' }
    };
    const fields = ['start', 'end', 'depth'];
    const round = value => Math.round(value * 10) / 10;

    function markup(scope, appearance, apply) {
        const t = copy[typeof currentLang === 'string' ? currentLang : 'en'] || copy.en;
        const { front, rear, minWidth, minDepth, maxDepth, step, count } = root.dartModel.barrelRecessLimits;
        const length = appearance.barrelLength;
        const regions = appearance.barrelRecesses || [];
        const change = `onchange="dartRecessEditor.edit(this, ${apply})"`;
        const click = `onclick="dartRecessEditor.edit(this, ${apply})"`;
        return `<section class="grip-region-editor barrel-recess-editor" data-recess-editor="${scope}" data-barrel-length="${length}"
            aria-labelledby="${scope}-barrel-recess-title">
            <div class="barrel-recess-toolbar">
                <h5 id="${scope}-barrel-recess-title">${t.title}</h5>
                <button type="button" id="${scope}-add-recess" data-recess-action="add" ${regions.length >= count ? 'disabled' : ''} ${click}>${t.add}</button>
            </div>
            <p>${t.hint}</p>
            <div class="grip-region-list">${regions.map((region, index) => {
                const bounds = { start: [front, round(region.end - minWidth)], end: [round(region.start + minWidth), length - rear],
                    depth: [minDepth, maxDepth] };
                return `<article class="grip-region-row barrel-recess-row" data-recess-row="${index}">
                    <header><strong>${index + 1}</strong><button type="button" data-recess-action="remove"
                        aria-label="${t.remove} ${index + 1}" ${click}>${t.remove}</button></header>
                    <div class="grip-region-track" aria-hidden="true"><span data-recess-band
                        style="left:${region.start / length * 100}%;width:${(region.end - region.start) / length * 100}%"></span></div>
                    <div class="barrel-recess-fields">${fields.map(key => `<label>${t[key]} (mm)
                        <input type="number" id="${scope}-recess-${index}-${key}" aria-label="${t[key]} ${index + 1} (mm)"
                            data-recess-field="${key}" min="${bounds[key][0]}" max="${bounds[key][1]}" step="${step}"
                            value="${region[key].toFixed(1)}"
                            onkeydown="if(event.key==='Enter'){event.preventDefault();this.blur()}" ${change}/></label>`).join('')}</div>
                </article>`;
            }).join('')}</div>
        </section>`;
    }

    function nextRecess(regions, length) {
        const { front, rear, minWidth } = root.dartModel.barrelRecessLimits;
        const endLimit = length - rear;
        const sorted = [...regions].sort((a, b) => a.start - b.start);
        let edge = front, best = [front, front];
        for (const region of sorted) {
            if (region.start - edge > best[1] - best[0]) best = [edge, region.start];
            edge = Math.max(edge, region.end);
        }
        if (endLimit - edge > best[1] - best[0]) best = [edge, endLimit];
        if (round(best[1] - best[0]) < minWidth) best = [front, endLimit];
        const width = Math.min(4, round(best[1] - best[0]));
        const start = round((best[0] + best[1] - width) / 2);
        return { start, end: round(start + width), depth: .5 };
    }

    function edit(control, apply) {
        const editor = control.closest('[data-recess-editor]');
        const scope = editor.dataset.recessEditor, length = Number(editor.dataset.barrelLength);
        const row = control.closest('[data-recess-row]'), index = Number(row?.dataset.recessRow);
        const input = (row, key) => row.querySelector(`[data-recess-field="${key}"]`);
        const regions = Array.from(editor.querySelectorAll('[data-recess-row]'), item =>
            Object.fromEntries(fields.map(key => [key, Number(input(item, key).defaultValue)])));
        const action = control.dataset.recessAction;
        if (action) {
            if (action === 'add') regions.push(nextRecess(regions, length));
            else regions.splice(index, 1);
            if (!apply(regions, true)) return;
            const focusIndex = action === 'add' ? regions.length - 1 : Math.min(index, regions.length - 1);
            const id = focusIndex >= 0 ? `${scope}-recess-${focusIndex}-start` : `${scope}-add-recess`;
            document.getElementById(id)?.focus();
            return;
        }
        const region = regions[index];
        region[control.dataset.recessField] = control.valueAsNumber;
        if (!control.checkValidity() || !apply(regions, false)) {
            control.value = control.defaultValue;
            return;
        }
        control.defaultValue = control.valueAsNumber.toFixed(1);
        control.value = control.defaultValue;
        const { minWidth } = root.dartModel.barrelRecessLimits;
        input(row, 'start').max = round(region.end - minWidth);
        input(row, 'end').min = round(region.start + minWidth);
        const band = row.querySelector('[data-recess-band]');
        band.style.left = `${region.start / length * 100}%`;
        band.style.width = `${(region.end - region.start) / length * 100}%`;
    }

    root.dartRecessEditor = Object.freeze({ markup, edit });
})(window);
