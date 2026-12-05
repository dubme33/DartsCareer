/* Shared barrel paint controls for career, AI and local darts. */
(function (root) {
    'use strict';
    const copy = {
        pl: { mode: 'Malowanie barrela', preset: 'Gotowy wzór', surface: 'Wybrane odcinki', grooves: 'Nacięcia w wybranych odcinkach',
            sections: 'Odcinki dla drugiego koloru', front: 'Przód', middle: 'Środek', rear: 'Tył' },
        en: { mode: 'Barrel painting', preset: 'Preset', surface: 'Selected sections', grooves: 'Grip cuts in selected sections',
            sections: 'Sections for the accent colour', front: 'Front', middle: 'Middle', rear: 'Rear' },
        de: { mode: 'Barrel-Lackierung', preset: 'Vorlage', surface: 'Ausgewählte Abschnitte', grooves: 'Grip-Rillen in ausgewählten Abschnitten',
            sections: 'Abschnitte für die Zweitfarbe', front: 'Vorn', middle: 'Mitte', rear: 'Hinten' },
        nl: { mode: 'Barrel kleuren', preset: 'Voorinstelling', surface: 'Geselecteerde delen', grooves: 'Gripgroeven in geselecteerde delen',
            sections: 'Delen voor de tweede kleur', front: 'Voor', middle: 'Midden', rear: 'Achter' }
    };

    function markup(scope, paint, apply) {
        const t = copy[typeof currentLang === 'string' ? currentLang : 'en'] || copy.en;
        const mode = paint?.mode ?? 'preset';
        const id = `${scope}-barrel-paint`;
        const change = `onchange="dartPaintEditor.change(this, ${apply})"`;
        const sections = Array.from({ length: root.dartModel.barrelPaintSectionCount }, (_, index) => {
            const number = index % 3 + 1;
            const zone = t[['front', 'middle', 'rear'][Math.floor(index / 3)]];
            return `<label class="barrel-paint-section">
                <input type="checkbox" id="${id}-${index}" data-paint-section value="${index}" aria-label="${zone} ${number}"
                    ${paint?.sections.includes(index) ? 'checked' : ''} ${change}><span aria-hidden="true">${number}</span>
            </label>`;
        });
        return `<div class="barrel-paint-editor" data-barrel-paint-editor="${scope}">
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
        const sections = [...editor.querySelectorAll('[data-paint-section]:checked')].map(input => Number(input.value));
        if (!apply(mode === 'preset' ? null : { mode, sections })) return;
        if (!control.isConnected) {
            document.getElementById(control.id)?.focus({ preventScroll: true });
            return;
        }
        editor.querySelector('[data-paint-sections]').hidden = mode === 'preset';
        if (mode === 'preset') editor.querySelectorAll('[data-paint-section]:checked').forEach(input => { input.checked = false; });
    }
    root.dartPaintEditor = Object.freeze({ markup, change });
})(window);
