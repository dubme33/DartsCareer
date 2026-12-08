/* Shared barrel paint controls for career, AI and local darts. */
(function (root) {
    'use strict';
    const copy = {
        pl: { mode: 'Malowanie barrela', preset: 'Gotowy wzór', surface: 'Wybrane odcinki', grooves: 'Nacięcia w wybranych odcinkach',
            sections: 'Zaznacz odcinki i wybierz ich kolory', color: 'Kolor odcinka', reset: 'Przywróć kolor dodatkowy', front: 'Przód', middle: 'Środek', rear: 'Tył' },
        en: { mode: 'Barrel painting', preset: 'Preset', surface: 'Selected sections', grooves: 'Grip cuts in selected sections',
            sections: 'Select sections and choose their colours', color: 'Section colour', reset: 'Use the accent colour', front: 'Front', middle: 'Middle', rear: 'Rear' },
        de: { mode: 'Barrel-Lackierung', preset: 'Vorlage', surface: 'Ausgewählte Abschnitte', grooves: 'Grip-Rillen in ausgewählten Abschnitten',
            sections: 'Abschnitte markieren und Farben wählen', color: 'Abschnittsfarbe', reset: 'Zweitfarbe verwenden', front: 'Vorn', middle: 'Mitte', rear: 'Hinten' },
        nl: { mode: 'Barrel kleuren', preset: 'Voorinstelling', surface: 'Geselecteerde delen', grooves: 'Gripgroeven in geselecteerde delen',
            sections: 'Selecteer delen en kies hun kleuren', color: 'Kleur van dit deel', reset: 'Gebruik de accentkleur', front: 'Voor', middle: 'Midden', rear: 'Achter' }
    };

    function markup(scope, paint, accent, apply) {
        const t = copy[typeof currentLang === 'string' ? currentLang : 'en'] || copy.en;
        const mode = paint?.mode ?? 'preset';
        const id = `${scope}-barrel-paint`;
        const change = `onchange="dartPaintEditor.change(this, ${apply})"`;
        const sections = Array.from({ length: root.dartModel.barrelPaintSectionCount }, (_, index) => {
            const number = index % 3 + 1;
            const zone = t[['front', 'middle', 'rear'][Math.floor(index / 3)]];
            const enabled = paint?.sections.includes(index);
            const color = paint?.colors?.[index];
            return `<div data-paint-cell>
                <label class="barrel-paint-section">
                    <input type="checkbox" id="${id}-${index}" data-paint-section value="${index}" aria-label="${zone} ${number}"
                        ${enabled ? 'checked' : ''} ${change}><span aria-hidden="true">${number}</span>
                </label>
                <div class="barrel-paint-color" data-paint-controls ${enabled ? '' : 'hidden'}>
                    <input type="color" id="${id}-color-${index}" data-paint-color="${index}" data-paint-custom="${color || ''}"
                        value="${color || accent}" title="${t.color}" aria-label="${zone} ${number} · ${t.color}" ${change}>
                    <button type="button" id="${id}-reset-${index}" data-paint-reset title="${t.reset}"
                        aria-label="${zone} ${number} · ${t.reset}" ${color ? '' : 'hidden'}
                        onclick="dartPaintEditor.change(this, ${apply})">↺</button>
                </div>
            </div>`;
        });
        return `<div class="barrel-paint-editor" data-barrel-paint-editor="${scope}" data-paint-accent="${accent}">
            <label for="${id}">${t.mode}</label>
            <select id="${id}" data-paint-mode ${change}>
                ${['preset', 'surface', 'grooves'].map(value => `<option value="${value}" ${mode === value ? 'selected' : ''}>${t[value]}</option>`).join('')}
            </select>
            <fieldset data-paint-sections ${paint ? '' : 'hidden'}>
                <legend>${t.sections}</legend>
                <div class="barrel-paint-groups">
                    ${['front', 'middle', 'rear'].map((zone, index) => `<div>
                        <span class="barrel-paint-zone">${t[zone]}</span>
                        <div class="barrel-paint-cells">${sections.slice(index * 3, index * 3 + 3).join('')}</div>
                    </div>`).join('')}
                </div>
            </fieldset>
        </div>`;
    }

    function change(control, apply) {
        const editor = control.closest('[data-barrel-paint-editor]');
        const mode = editor.querySelector('[data-paint-mode]').value;
        const cells = [...editor.querySelectorAll('[data-paint-cell]')];
        const sections = [], colors = {};
        for (const cell of cells) {
            const checkbox = cell.querySelector('[data-paint-section]');
            const picker = cell.querySelector('[data-paint-color]');
            const reset = cell.querySelector('[data-paint-reset]');
            const checked = mode !== 'preset' && checkbox.checked;
            const color = !checked || control === reset ? '' : control === picker ? picker.value : picker.dataset.paintCustom;
            picker.dataset.paintCustom = color;
            picker.value = color || editor.dataset.paintAccent;
            reset.hidden = !color;
            checkbox.checked = checked;
            cell.querySelector('[data-paint-controls]').hidden = !checked;
            if (checked) sections.push(Number(checkbox.value));
            if (color) colors[checkbox.value] = color;
        }
        editor.querySelector('[data-paint-sections]').hidden = mode === 'preset';
        const paint = { mode, sections };
        if (Object.keys(colors).length) paint.colors = colors;
        const focusId = control.matches('[data-paint-reset]') ? control.previousElementSibling.id : control.id;
        if (!apply(mode === 'preset' ? null : paint)) return;
        if (!control.isConnected) {
            document.getElementById(focusId)?.focus({ preventScroll: true });
        } else if (control.hidden) {
            document.getElementById(focusId)?.focus({ preventScroll: true });
        }
    }

    function updateAccent(editor, accent) {
        if (!editor || editor.dataset.paintAccent === accent) return;
        editor.dataset.paintAccent = accent;
        editor.querySelectorAll('[data-paint-color][data-paint-custom=""]').forEach(picker => { picker.value = accent; });
    }

    root.dartPaintEditor = Object.freeze({ markup, change, updateAccent });
})(window);
