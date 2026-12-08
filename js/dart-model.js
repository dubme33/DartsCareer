/* Shared, millimetre-based dart model for the shop and match presentation. */
(function (root) {
    'use strict';
    const scale = 1 / 170;
    const standardShaftLengths = Object.freeze([28, 35, 41]);
    const separateShaftLengths = Object.freeze([...standardShaftLengths, 50, 55, 65]);
    function shaftLengths(flightSystem = 'separate') {
        return flightSystem === 'separate' ? separateShaftLengths : standardShaftLengths;
    }
    const flightSystemProfiles = {
        separate: { thickness: .15 },
        'integrated-solid': { thickness: .4, roughness: .3 },
        'integrated-clear': { thickness: .4, roughness: .16, wingOpacity: .32, stemOpacity: .68, rim: .55 },
        'integrated-ribbed': { thickness: .4, roughness: .3 },
        'integrated-frosted': { thickness: .4, roughness: .7, wingOpacity: .55, stemOpacity: .68, rim: .55 },
        'integrated-vector': {
            thickness: .48, roughness: .23,
            stem: {
                foot: [[0, 2.4], [1, 2.4], [6, 1.94]],
                throat: [[-6, 1.58], [-2, 1.52], [0, 1.38]],
                spine: [[5, 1.05], [15, .95], [40.7, .82], [42, .25]],
                support: [[0, 1.65], [.8, 2.4], [3.9, 2.28], [9, 1.48], [5, 1.42]]
            }
        },
        'integrated-aero': {
            thickness: .28, width: .93, rounding: 2.5, roughness: .38, clearcoat: .48, rim: .48,
            stem: {
                foot: [[0, 2.32], [1, 2.32], [5.5, 1.75], [8, 1.39]],
                throat: [[-6, 1.29], [-2, 1.25], [0, 1.18]],
                spine: [[3, .88], [39.8, .68], [41.3, .66], [42, .18]]
            }
        },
        'integrated-prism': {
            thickness: .44, roughness: .15, wingOpacity: .43, stemOpacity: .78, rim: .72,
            stem: {
                foot: [[0, 2.35], [1.25, 2.35], [5, 1.74]],
                throat: [[-8.3, 1.68], [-7.3, 2.27], [-5.4, 2.27], [-4.6, 1.75], [-2, 1.75], [0, 1.42]],
                spine: [[2.3, 1.5], [6.8, 1.09], [20, .63], [28, .58], [40.5, .61], [42, .2]],
                segments: 12, flightSupport: [[-.3, .52], [2, 2.22], [8, 3.35], [16, .63], [6, .54]]
            }
        },
        'integrated-soft': {
            thickness: .66, rounding: 2.8, roughness: .88, clearcoat: .06,
            stem: {
                foot: [[0, 2.35], [1.4, 2.35], [6, 2.02], [10, 1.72]],
                throat: [[-6, 1.7], [-2.7, 1.69], [0, 1.55]],
                spine: [[3, 1.42], [10, 1.12], [34, .94], [41, .83], [42, .2]],
                flightSupport: [[0, .66], [2.4, 2.72], [8, 3.32], [14, 1.02], [6, .65]]
            }
        },
        'cup-lock': {
            thickness: .4, rounding: 1.7, roughness: .34, clearcoat: .55,
            partColors: { integratedShaftColor: '#242935', integratedFlightColor: '#f4f6f7', lockingRingColor: '#bbc4cb' },
            lockingRing: {
                offset: 5.35, bore: .78,
                outline: [[0, 1.62], [.18, 1.9], [1.65, 1.9], [2.62, 1.72], [3.47, 1.35], [3.75, 1.05]]
            }
        }
    };
    const normalizeFlightSystem = value => typeof value === 'string' && Object.hasOwn(flightSystemProfiles, value) ? value : 'separate';
    const flightSystemProfile = value => flightSystemProfiles[normalizeFlightSystem(value)];
    const flightSystemPartColor = (appearance, field) => appearance[field]
        ?? flightSystemProfile(appearance.flightSystem).partColors?.[field] ?? appearance.integratedColor;

    function cupLockShaftProfile(shaftLength) {
        const join = shaftLength - 10;
        return [[0, 2.38], [1.9, 2.32], [6, 1.94], [join - 5, 1.62],
            [join - 3.1, 1.64], [join - 2.65, 2], [join - 1.6, 2.04], [join - .72, 1.77], [join + .75, 1.54]];
    }

    function integratedStemProfile(appearance) {
        const { shaftLength } = appearance;
        const join = shaftLength - 10;
        const stem = flightSystemProfile(appearance.flightSystem).stem;
        if (!stem) {
            const seam = [join, 1.12];
            return { front: [[0, 2.4], [2, 2.35], [6, 1.95], [join - 3, 1.35], seam],
                back: [seam, [join + 5, .85], [join + 40, .65], [join + 42, .12]] };
        }
        const throat = stem.throat.map(([z, radius]) => [join + z, radius]);
        return {
            front: [...stem.foot, ...throat],
            back: [throat.at(-1), ...stem.spine.map(([z, radius]) => [join + z, radius])]
        };
    }
    const profiles = {
        straight: [[0, 1.2], [1, 1.65], [4, 3.05], [6, 3.2], [44, 3.2], [48, 2.65], [50, 2.4]],
        torpedo: [[0, 1.2], [2, 2.1], [8, 3.55], [15, 3.8], [23, 3.7], [37, 3.1], [47, 2.5], [50, 2.4]],
        scallop: [[0, 1.2], [4, 3.15], [14, 3.35], [21, 2.75], [28, 2.7], [35, 3.25], [44, 3.3], [50, 2.4]],
        bomb: [[0, 1.2], [3, 2.5], [9, 4.1], [20, 4.2], [30, 3.9], [42, 2.9], [50, 2.4]],
        'wide-bomb': [[0, 1.2], [1, 1.65], [6, 2.4], [12, 3.15], [18, 3.95], [23, 4.46],
            [27, 4.5], [32, 4.4], [38, 4.03], [44, 3.55], [48, 3.2], [50, 2.4]],
        tapered: [[0, 1.2], [4, 2.25], [12, 2.6], [32, 3.35], [44, 3.5], [48, 2.8], [50, 2.4]]
    };
    const barrelNoseLength = 5;
    const barrelNoses = Object.freeze(['profile', 'rounded', 'domed', 'tapered', 'ogive', 'chamfered']);
    const normalizeBarrelNose = value => barrelNoses.includes(value) ? value : 'profile';
    // One folded wing: x is distance from the spine, y runs towards the tail.
    const outlines = {
        standard: [[0, 0], [3, 2], [16, 15], [17.5, 18], [17.5, 32], [16, 36], [3, 42], [0, 42]],
        // The narrow point meets the shaft, with the rounded shoulders nearer the tail.
        kite: [[0, 0], [1.05, 1.17], [2.29, 2.65], [3.68, 4.39], [5.18, 6.35], [6.73, 8.49],
            [8.3, 10.76], [9.85, 13.12], [11.33, 15.54], [12.7, 17.97], [13.92, 20.37],
            [14.94, 22.69], [15.72, 24.9], [16.22, 26.95], [16.4, 28.8], [16.18, 30.75],
            [15.54, 32.43], [14.52, 33.89], [13.16, 35.17], [11.5, 36.34], [9.57, 37.43],
            [7.42, 38.49], [5.08, 39.57], [2.6, 40.73], [0, 42]],
        pear: [[0, 0], [4, 3], [11, 12], [15.5, 21], [16, 28], [14, 34], [9, 39], [3, 42], [0, 42]],
        slim: [[0, 0], [2, 1], [9, 13], [10, 18], [10, 35], [7, 41], [0, 42]],
        no6: [[0, 0], [3, 2], [14, 15], [15, 19], [15, 32], [13, 36], [3, 41], [0, 41]],
        shield: [[0, 0], [4, 2], [16, 10], [17.5, 15], [17.5, 34], [13, 39], [0, 42]],
        delta: [[0, 0], [3, 3], [17, 27], [15, 33], [0, 42]],
        fan: [[0, 0], [3, 2], [13, 7], [18, 14], [18, 35], [12, 40], [0, 42]]
    };
    const referenceGripPatterns = Object.freeze(['fine-rounded-rings', 'square-rings', 'honeycomb', 'inset-rings',
        'clustered-rings', 'stepped-shark', 'beveled-hex', 'layered-hex']);
    const hexGripPatterns = ['honeycomb', 'beveled-hex', 'layered-hex'];
    const gripPatterns = new Set(['rings', 'micro', 'shark', 'smooth', 'knurled', 'pixel', 'axial', 'hybrid',
        'double-rings', 'razor', 'wave', 'cross-cut', 'spiral', 'scalloped-rings', ...referenceGripPatterns]);
    const normalizeRearGripPattern = pattern => gripPatterns.has(pattern) ? pattern : 'smooth';
    const gripZoneNames = ['front', 'middle', 'rear'];
    const maxGripRegions = 24;
    const barrelRecessLimits = Object.freeze({ count: 12, front: barrelNoseLength, rear: 4, minWidth: 1, minDepth: .1, maxDepth: 1.2, step: .1 });
    const roundRecessMeasure = value => Math.round(value * 10) / 10;
    function normalizeBarrelRecesses(input, barrelLength = 50) {
        if (!Array.isArray(input)) return [];
        const { count, front, rear, minWidth, minDepth, maxDepth } = barrelRecessLimits;
        return input.slice(0, count).flatMap(region => {
            if (!region || !Number.isFinite(region.start) || !Number.isFinite(region.end) || !Number.isFinite(region.depth)) return [];
            const start = roundRecessMeasure(region.start), end = roundRecessMeasure(region.end), depth = roundRecessMeasure(region.depth);
            return start >= front && end <= barrelLength - rear && roundRecessMeasure(end - start) >= minWidth
                && depth >= minDepth && depth <= maxDepth ? [{ start, end, depth }] : [];
        });
    }
    function validBarrelRecesses(input, barrelLength = 50) {
        if (!Array.isArray(input) || input.length > barrelRecessLimits.count) return false;
        const normalized = normalizeBarrelRecesses(input, barrelLength);
        return normalized.length === input.length && input.every((region, index) => Object.keys(region).length === 3
            && ['start', 'end', 'depth'].every(key => Object.hasOwn(region, key) && region[key] === normalized[index][key]));
    }
    function rescaleBarrelRecesses(input, oldLength, newLength) {
        const { front, rear, minWidth } = barrelRecessLimits;
        const ratio = (newLength - front - rear) / (oldLength - front - rear);
        const rescale = value => roundRecessMeasure(front + (value - front) * ratio);
        return normalizeBarrelRecesses(input, oldLength).map(({ start, end, depth }) => {
            const nextStart = Math.min(newLength - rear - minWidth, rescale(start));
            const nextEnd = Math.max(nextStart + minWidth, rescale(end));
            return { start: nextStart, end: roundRecessMeasure(nextEnd), depth };
        });
    }
    const barrelPaintSectionCount = 9;
    function normalizeBarrelPaint(input) {
        if (!input || !['surface', 'grooves'].includes(input.mode) || !Array.isArray(input.sections)) return null;
        const sections = input.sections.slice(0, barrelPaintSectionCount)
            .filter(index => Number.isInteger(index) && index >= 0 && index < barrelPaintSectionCount);
        const paint = { mode: input.mode, sections: [...new Set(sections)].sort((a, b) => a - b) };
        const colors = {};
        for (const index of paint.sections) {
            const color = input.colors?.[index];
            if (typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color)) colors[index] = color.toLowerCase();
        }
        if (Object.keys(colors).length) paint.colors = colors;
        return paint;
    }
    function validBarrelPaint(input) {
        if (input === null) return true;
        const paint = normalizeBarrelPaint(input);
        if (!paint || Object.keys(input).length !== (paint.colors ? 3 : 2)) return false;
        return (!Object.hasOwn(input, 'colors') || (paint.colors && input.colors
            && typeof input.colors === 'object' && !Array.isArray(input.colors)
            && Object.keys(input.colors).length === Object.keys(paint.colors).length
            && Object.entries(input.colors).every(([index, color]) => paint.colors[index] === color)))
            && input.sections.length === paint.sections.length
            && input.sections.every((index, i) => index === paint.sections[i]);
    }
    function barrelPaintRanges(a, sections = a.barrelPaint?.sections || []) {
        const ranges = [], span = (a.barrelLength - 9) / barrelPaintSectionCount;
        for (const index of sections) {
            // Align with the grip sections and include the nose and shoulder at the ends.
            const start = index === 0 ? 0 : 5 + index * span;
            const end = index === barrelPaintSectionCount - 1 ? a.barrelLength : 5 + (index + 1) * span;
            const previous = ranges[ranges.length - 1];
            if (previous?.[1] === start) previous[1] = end;
            else ranges.push([start, end]);
        }
        return ranges;
    }
    function barrelPaintBands(a) {
        const byColor = new Map();
        for (const index of a.barrelPaint?.sections || []) {
            const color = a.barrelPaint.colors?.[index] ?? a.barrelAccentColor;
            if (!byColor.has(color)) byColor.set(color, []);
            byColor.get(color).push(index);
        }
        return [...byColor].flatMap(([color, sections]) =>
            barrelPaintRanges(a, sections).map(([start, end]) => [start, end, color]));
    }
    function barrelPaintColorAt(a, z, bands) {
        if (a.barrelPaint) {
            return bands.find(([start, end]) => z >= start && (z < end || z === end && end === a.barrelLength))?.[2];
        }
        if (a.barrelAccentStyle === 'split' && z >= a.barrelLength / 2) return undefined;
        if (a.barrelAccentStyle === 'bands' && !((z > a.barrelLength * .18 && z < a.barrelLength * .3)
            || (z > a.barrelLength * .68 && z < a.barrelLength * .8))) return undefined;
        return a.barrelAccentColor;
    }
    function normalizeGripRegions(input, barrelLength = 50) {
        if (!Array.isArray(input)) return null;
        const end = barrelLength - 4;
        return input.slice(0,maxGripRegions).flatMap(region => {
            if (!region || typeof region !== 'object' || !gripPatterns.has(region.pattern) || region.pattern === 'smooth'
                || !Number.isFinite(region.start) || !Number.isFinite(region.end)) return [];
            const start = Math.max(5,Math.min(end,region.start)), finish = Math.max(5,Math.min(end,region.end));
            return finish > start ? [{start,end:finish,pattern:region.pattern}] : [];
        });
    }
    function validGripRegions(input, barrelLength = 50) {
        if (input === null) return true;
        if (!Array.isArray(input) || input.length > maxGripRegions) return false;
        const normal = normalizeGripRegions(input,barrelLength);
        return input.length === normal.length && input.every((region,index) => Object.keys(region).length === 3
            && ['start','end','pattern'].every(key => Object.hasOwn(region,key) && region[key] === normal[index][key]));
    }
    function sectionGap(sections,index) {
        return sections[index] !== sections[index - 1] ? (index % 3 === 0 ? .6 : .3)
            : index % 3 === 0 && sections[index] !== 'pixel' && !referenceGripPatterns.includes(sections[index]) ? .6 : 0;
    }
    function legacyGripRegions(input) {
        const a = normalize(input), regions = [], span = (a.barrelLength - 9) / 9;
        for (let index = 0; index < 9; index++) {
            const pattern = a.gripSections[index];if (pattern === 'smooth') continue;
            const start = 5 + index * span + (index ? sectionGap(a.gripSections,index) : 0), end = 5 + (index + 1) * span;
            const previous = regions[regions.length - 1];
            if (previous?.pattern === pattern && Math.abs(previous.end - start) < 1e-9) previous.end = end;
            else regions.push({start,end,pattern});
        }
        return normalizeGripRegions(regions,a.barrelLength);
    }
    function rescaleGripRegions(regions, oldLength, newLength) {
        if (!Array.isArray(regions)) return null;
        const ratio = (newLength - 9) / (oldLength - 9);
        return normalizeGripRegions(regions.map(region => ({pattern:region.pattern,
            start:5 + (region.start - 5) * ratio,end:5 + (region.end - 5) * ratio})),newLength);
    }
    const tipStyles = Object.freeze(['smooth', 'ringed', 'etched', 'ringed-front', 'ringed-rear',
        'spiral', 'diamond', 'fluted', 'dual-grip', 'tapered']);
    const tipStylesWithFullGrip = Object.freeze(['ringed', 'etched', 'spiral', 'diamond', 'fluted']);
    const tipFinishes = Object.freeze(['standard', 'matte-front', 'matte-rear']);
    const normalizeTipFinish = finish => tipFinishes.includes(finish) ? finish : 'standard';
    const tipJoints = Object.freeze(['standard', 'flush', 'tapered', 'collared']);
    const normalizeTipJoint = joint => tipJoints.includes(joint) ? joint : 'standard';
    // Axial distance from the barrel and radius of the visible point shoulder, in millimetres.
    const tipJointProfiles = new Map([
        ['flush', [[3.8, 1.05], [3.15, 1.05], [2.91, .98], [2.64, .98], [2.36, 1.18], [.2, 1.2], [0, 1.2]]],
        ['tapered', [[8, 1.05], [6.8, .91], [5, .95], [2.5, 1.06], [.4, 1.19], [0, 1.2]]],
        ['collared', [[4.4, 1.05], [3.68, 1.05], [3.38, 1.29], [3.06, 1.38], [1.65, 1.38],
            [1.33, 1.27], [1.1, 1.08], [.55, 1.08], [.18, 1.18], [0, 1.2]]]
    ]);
    const tipLengthRange = Object.freeze({ min: 26, max: 50, step: 1 });
    function normalizeTipLength(value) {
        if (typeof value !== 'number' && typeof value !== 'string') return null;
        const length = Number(value);
        return Number.isInteger(length) && length >= tipLengthRange.min && length <= tipLengthRange.max ? length : null;
    }
    const tipProfiles = new Map();
    const barrelLengthRange = Object.freeze({ min: 35, max: 60, step: 1 });
    function normalizeBarrelLength(value) {
        if (typeof value !== 'number' && typeof value !== 'string') return null;
        const length = Number(value);
        return Number.isInteger(length) && length >= barrelLengthRange.min && length <= barrelLengthRange.max ? length : null;
    }
    const barrelDiameterRange = Object.freeze({ min:5, max:9, step:.1 });
    function normalizeBarrelDiameter(value) {
        if (value === null || value === undefined || value === '') return null;
        const n = Number(value);
        return Number.isFinite(n) && n >= barrelDiameterRange.min && n <= barrelDiameterRange.max
            && Math.abs(n * 10 - Math.round(n * 10)) < 1e-8 ? Math.round(n * 10) / 10 : null;
    }
    function defaultBarrelDiameter(shape = 'straight') {
        return Math.max(...(Object.hasOwn(profiles,shape) ? profiles[shape] : profiles.straight).map(p => p[1])) * 2;
    }
    const defaults = Object.freeze({ barrelShape: 'straight', barrelPattern: 'rings', barrelLength: 50,
        weightGrams: 23, barrelColor: '#c7cdd1',
        barrelAccentColor: '#263640', barrelAccentStyle: 'grooves', shaftColor: '#263640', shaftLength: 35,
        shaftStyle: 'nylon', tipColor: '#d9e0e4', tipLength: 30, tipStyle: 'smooth',
        flightSystem: 'separate', integratedColor: '#f4f6f7',
        flightShape: 'standard', flightColor: '#f1c40f', flightAccentColor: '#15181d', flightPattern: 'stripe', flightArtwork: null });
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const fract = v => v - Math.floor(v);
    const shaftInscriptionLimit = 24;
    const shaftInscriptionFont = '700 32px Arial, sans-serif';
    const shaftInscriptionFontSize = 1.55;
    const clearShaftOpacity = .37;
    const hasClearSeparateShaft = a => a.flightSystem === 'separate' && a.shaftStyle === 'clear';
    const integratedPartColorFields = Object.freeze(['integratedShaftColor', 'integratedFlightColor', 'lockingRingColor']);
    const normalizeIntegratedPartColor = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)
        ? value.toLowerCase() : null;
    function normalizeShaftInscription(value) {
        return typeof value === 'string' ? value.replace(/\s/gu, ' ').replace(/[\p{Cc}\p{Cf}\p{Cs}]/gu, '').replace(/ +/g, ' ')
            .normalize('NFC').trim().slice(0, shaftInscriptionLimit).replace(/[\uD800-\uDBFF]$/u, '').trimEnd() : '';
    }
    function shaftInscriptionLayout(a) {
        const start = a.flightSystem === 'separate' && a.shaftStyle === 'aluminium' ? 7.5 : 3.5;
        const end = a.shaftLength - 11;
        const [r, g, b] = [1, 3, 5].map(index => {
            const s = parseInt(a.shaftColor.slice(index, index + 2), 16) / 255;
            return s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4;
        });
        const ink = r * .2126 + g * .7152 + b * .0722 > .179 ? '#101010' : '#ffffff';
        return { start, end, ink };
    }
    function measureShaftInscription(ctx, text, span) {
        ctx.save();
        ctx.font = shaftInscriptionFont;
        const width = ctx.measureText(text).width * shaftInscriptionFontSize / 32;
        ctx.restore();
        return Math.min(width, span * .96);
    }
    const artworkCache = new Map();
    const artworkFingerprints = new Map();
    const flightArtworkFaceCount = 8;
    function rememberFlightArtwork(source, entry) {
        artworkCache.set(source, entry);
        while (artworkCache.size > 32) artworkCache.delete(artworkCache.keys().next().value);
    }
    function validFlightArtwork(value) {
        return typeof value === 'string' && value.length <= 450000
            && (artworkCache.has(value) || artworkFingerprints.has(value) || /^data:image\/png;base64,[a-z0-9+/]+={0,2}$/i.test(value));
    }
    function validFlightArtworkFaces(value) {
        return value === null || Boolean(value && typeof value === 'object'
            && !Array.isArray(value) && Object.keys(value).length === 2
            && Object.hasOwn(value, 'images') && Object.hasOwn(value, 'faces')
            && Array.isArray(value.images) && value.images.length > 0 && value.images.length <= flightArtworkFaceCount
            && Array.from(value.images).every(validFlightArtwork)
            && Array.isArray(value.faces) && value.faces.length === flightArtworkFaceCount
            && value.faces.some(Number.isInteger)
            && Array.from(value.faces).every(index => index === null
                || (Number.isInteger(index) && index >= 0 && index < value.images.length)));
    }
    function packFlightArtworkFaces(sources) {
        const images = [];
        const faces = Array.from({ length: flightArtworkFaceCount }, (_, index) => {
            const source = sources[index];
            if (!validFlightArtwork(source)) return null;
            const existing = images.indexOf(source);
            if (existing >= 0) return existing;
            return images.push(source) - 1;
        });
        return images.length ? { images, faces } : null;
    }
    function getFlightArtworkFace(appearance, index) {
        const layout = appearance.flightArtworkFaces;
        return (layout ? layout.images[layout.faces[index]] : appearance.flightArtwork) ?? null;
    }
    function getFlightArtworkPreviewPair(appearance) {
        if (!appearance.flightArtworkFaces) return 0;
        const index = appearance.flightArtworkFaces.faces.findIndex(face => face !== null);
        return index < 0 ? 0 : Math.floor(index / 2);
    }
    function registerFlightArtwork(source, image) {
        if (validFlightArtwork(source) && image) rememberFlightArtwork(source, { image, promise: Promise.resolve(image) });
    }
    function loadFlightArtwork(source) {
        if (!validFlightArtwork(source)) return Promise.resolve(null);
        const cached = artworkCache.get(source);
        if (cached) return cached.promise;
        if (typeof Image !== 'function') return Promise.resolve(null);
        const entry = { image: null, promise: null };
        entry.promise = new Promise(resolve => {
            const image = new Image();
            image.onload = () => {
                entry.image = image;
                if (typeof root.dispatchEvent === 'function' && typeof Event === 'function')
                    root.dispatchEvent(new Event('dart-flight-artwork-ready'));
                resolve(image);
            };
            image.onerror = () => { artworkCache.delete(source); resolve(null); };
            image.src = source;
        });
        rememberFlightArtwork(source, entry);
        return entry.promise;
    }
    function artworkKey(source) {
        if (!source) return '';
        const cached = artworkFingerprints.get(source);
        if (cached) return cached;
        let hash = 2166136261;
        for (let i = 0; i < source.length; i++) hash = Math.imul(hash ^ source.charCodeAt(i), 16777619);
        const fingerprint = `${source.length}:${hash >>> 0}`;
        artworkFingerprints.set(source, fingerprint);
        while (artworkFingerprints.size > 32) artworkFingerprints.delete(artworkFingerprints.keys().next().value);
        return fingerprint;
    }
    function normalize(input = {}) {
        const a = { ...defaults, ...input };
        for (const key of ['barrelColor', 'barrelAccentColor', 'shaftColor', 'tipColor', 'flightColor', 'flightAccentColor', 'integratedColor']) {
            if (!/^#[0-9a-f]{6}$/i.test(a[key])) a[key] = defaults[key];
        }
        if (!profiles[a.barrelShape]) a.barrelShape = defaults.barrelShape;
        a.barrelNose = normalizeBarrelNose(a.barrelNose);
        if (!outlines[a.flightShape]) a.flightShape = defaults.flightShape;
        if (!gripPatterns.has(a.barrelPattern)) a.barrelPattern = defaults.barrelPattern;
        a.barrelLength = normalizeBarrelLength(a.barrelLength) ?? defaults.barrelLength;
        a.barrelDiameter = normalizeBarrelDiameter(a.barrelDiameter);
        a.barrelPaint = normalizeBarrelPaint(a.barrelPaint);
        a.barrelRecesses = normalizeBarrelRecesses(a.barrelRecesses, a.barrelLength);
        if (!['grooves', 'bands', 'split'].includes(a.barrelAccentStyle)) a.barrelAccentStyle = defaults.barrelAccentStyle;
        a.weightGrams = Number.isInteger(Number(a.weightGrams)) && Number(a.weightGrams) >= 12 && Number(a.weightGrams) <= 40
            ? Number(a.weightGrams) : defaults.weightGrams;
        const zones = a.gripZones && typeof a.gripZones === 'object' ? a.gripZones : {};
        a.gripZones = Object.fromEntries(gripZoneNames.map(zone =>
            [zone, gripPatterns.has(zones[zone]) ? zones[zone] : a.barrelPattern]));
        const sections = Array.isArray(a.gripSections) && a.gripSections.length === 9 ? a.gripSections : [];
        a.gripSections = Array.from({ length: 9 }, (_, index) => gripPatterns.has(sections[index])
            ? sections[index] : a.gripZones[gripZoneNames[Math.floor(index / 3)]]);
        a.gripRegions = normalizeGripRegions(a.gripRegions,a.barrelLength);
        a.rearGripPattern = normalizeRearGripPattern(a.rearGripPattern);
        a.tipLength = normalizeTipLength(a.tipLength) ?? defaults.tipLength;
        if (!tipStyles.includes(a.tipStyle)) a.tipStyle = defaults.tipStyle;
        a.tipGripFull = a.tipGripFull === true;
        a.tipFinish = normalizeTipFinish(a.tipFinish);
        a.tipJoint = normalizeTipJoint(a.tipJoint);
        a.flightSystem = normalizeFlightSystem(a.flightSystem);
        a.shaftLength = shaftLengths(a.flightSystem).includes(Number(a.shaftLength)) ? Number(a.shaftLength) : 35;
        a.shaftInscription = normalizeShaftInscription(a.shaftInscription);
        if (!validFlightArtwork(a.flightArtwork)) a.flightArtwork = null;
        if (!validFlightArtworkFaces(a.flightArtworkFaces)) a.flightArtworkFaces = null;
        for (const field of integratedPartColorFields) a[field] = normalizeIntegratedPartColor(a[field]);
        if (a.flightSystem !== 'separate') {
            a.shaftColor = flightSystemPartColor(a, 'integratedShaftColor');
            a.flightColor = flightSystemPartColor(a, 'integratedFlightColor');
        }
        return a;
    }
    function radiusAt(shape, z, barrelLength = 50, barrelDiameter = null) {
        const profile = profiles[shape] || profiles.straight;
        const diameter = normalizeBarrelDiameter(barrelDiameter), ratio = diameter === null ? 1 : diameter / defaultBarrelDiameter(shape);
        // Scale the machined body while preserving the point and shaft joints.
        // All internal control radii stay within the requested maximum diameter.
        const radius = index => diameter === null || index === 0 || index === profile.length - 1 ? profile[index][1]
            : clamp(profile[index][1] * ratio, profile[index][0] >= 44 ? 2.4 : 1.2, diameter / 2);
        z = z * 50 / barrelLength;
        for (let i = 1; i < profile.length; i++) if (z <= profile[i][0]) {
            const start = profile[i - 1][0], end = profile[i][0], r0 = radius(i - 1), r1 = radius(i);
            const t = clamp((z - start) / (end - start), 0, 1);
            const eased = t * t * (3 - 2 * t);
            return r0 + (r1 - r0) * eased;
        }
        return profile[profile.length - 1][1];
    }
    function barrelBodyRadiusAt(a, z) {
        const radius = radiusAt(a.barrelShape, z, a.barrelLength, a.barrelDiameter);
        const nose = normalizeBarrelNose(a.barrelNose);
        if (nose !== 'profile' && z > 0 && z < barrelNoseLength) {
            const pointJoint = radiusAt(a.barrelShape, 0, a.barrelLength, a.barrelDiameter);
            const shoulder = radiusAt(a.barrelShape, barrelNoseLength, a.barrelLength, a.barrelDiameter);
            const t = z / barrelNoseLength;
            let rise = t;
            if (nose === 'rounded') rise = Math.sqrt(t * (2 - t));
            if (nose === 'domed') {
                const dome = Math.min(1, z / Math.min(barrelNoseLength - 1, shoulder));
                rise = Math.sqrt(dome * (2 - dome));
            }
            if (nose === 'ogive') rise = t * (1.55 - .55 * t);
            if (nose === 'chamfered') rise = Math.min(1, z / 1.3);
            const noseRadius = pointJoint + (shoulder - pointJoint) * rise;
            // Blend into the existing barrel profile over the last millimetre.
            const blend = Math.max(0, z - (barrelNoseLength - 1));
            return noseRadius + (radius - noseRadius) * blend * blend * (3 - 2 * blend);
        }
        let depth = 0;
        for (const recess of a.barrelRecesses || []) {
            if (z <= recess.start || z >= recess.end) continue;
            const edge = Math.min(.75, (recess.end - recess.start) / 3);
            const t = Math.min(1, (z - recess.start) / edge, (recess.end - z) / edge);
            depth = Math.max(depth, recess.depth * t * t * (3 - 2 * t));
        }
        // Keep enough material for the grip cuts even on thin tapers.
        return radius - Math.min(depth, Math.max(0, radius - 1.7));
    }
    function cutAt(pattern, z, angle = 0, barrelLength = 50, keepCenterLand = true) {
        // Legacy grips stop before the machined nose and rear shoulder.
        if (z < barrelNoseLength || z > barrelLength - 4 || (keepCenterLand && z > barrelLength / 2 && z < barrelLength / 2 + 5)) return 0;
        return patternCutAt(pattern, z, angle, barrelLength);
    }
    function hexCellDistance(z, angle, columns, rowPitch) {
        const row = (z - 5) / rowPitch, offset = fract(row);
        const column = angle / (Math.PI * 2) * columns;
        const across = Math.abs(fract(column - Math.floor(row) * .5 + .5) - .5) * 2;
        // Adjacent axial rows are staggered by half a cell around the cylinder.
        return Math.min(Math.max(across, across * .5 + offset * 1.5),
            Math.max(1 - across, (1 - across) * .5 + (1 - offset) * 1.5));
    }
    function grooveProfile(distance, width, bevel) {
        return 1 - clamp((Math.abs(distance) - width / 2) / bevel, 0, 1);
    }
    function patternCutAt(pattern, z, angle, barrelLength) {
        const ring = (pitch, depth, width, bevel = .09) => {
            const phase = fract((z - 5) / pitch);
            return depth * grooveProfile(phase - .5, width, bevel);
        };
        const diamond = () => {
            const u = angle / (Math.PI * 2) * 20;
            const d1 = Math.abs(fract(u + z / 1.6) - .5);
            const d2 = Math.abs(fract(u - z / 1.6) - .5);
            return .32 * (1 - clamp(Math.min(d1, d2) / .19, 0, 1));
        };
        switch (pattern) {
            case 'rings': return ring(2.05, .34, .19);
            case 'micro': return ring(.85, .18, .25);
            case 'shark': { const t = fract((z - 5) / 2.2); return .48 * (t < .22 ? t / .22 : (1 - t) / .78); }
            case 'knurled': return diamond();
            case 'pixel': {
                // Rounded U-shaped channels open into a ring above each row.
                // Twelve cells around the barrel and a 4.2 mm axial pitch leave
                // broad polished lands, rather than the former checkerboard.
                const row = fract((5 - z) / 4.2) * 4.2;
                const x = Math.abs((fract(angle / (Math.PI * 2) * 12 + .5) - .5) * (Math.PI * 6.4 / 12));
                const distance = row <= 2.6 ? Math.hypot(x - .5, Math.max(.95 - row, 0))
                    : x >= .33 ? Math.abs(Math.hypot(x - .33, row - 2.6) - .17)
                        : Math.abs(row - 2.77);
                const channel = .42 * (1 - clamp((distance - .055) / .10, 0, 1));
                const separator = .34 * (1 - clamp((Math.abs(row - .34) - .15) / .12, 0, 1));
                const fineRing = .18 * (1 - clamp((Math.abs(row - .88) - .055) / .07, 0, 1));
                return Math.max(channel, separator, fineRing);
            }
            case 'axial': return Math.max(ring(3.2, .22, .13), .42 * clamp((Math.cos(angle * 10) - .65) / .35, 0, 1));
            case 'hybrid': return z < barrelLength / 2 ? ring(2.1, .4, .18) : diamond();
            case 'double-rings': return Math.min(.48, ring(3.5, .4, .14) + ring(3.5, .16, .1) * (fract((z - 5) / 3.5) > .5 ? 1 : 0));
            case 'razor': return .46 * clamp(fract((z - 5) / 1.7) / .75, 0, 1);
            case 'wave': return .34 * (1 + Math.sin(z * 4.3 + Math.sin(angle * 6) * .6)) / 2;
            case 'cross-cut': return .4 * (fract(z / 1.8 + angle * 3 / Math.PI) < .2 || fract(z / 1.8 - angle * 3 / Math.PI) < .2 ? 1 : 0);
            case 'spiral': return .42 * (fract(z / 2.8 + angle / (Math.PI * 2)) < .23 ? 1 : 0);
            case 'scalloped-rings': return .43 * Math.max(0, Math.cos((z - 5) * Math.PI / 2.7));
            case 'fine-rounded-rings': return .09 * (1 - Math.cos((z - 5) / .7 * Math.PI * 2));
            case 'square-rings': return ring(3.35, .39, .48, .045);
            case 'honeycomb': return .25 * clamp((.9 - hexCellDistance(z, angle, 10, 1.65)) / .18, 0, 1);
            case 'inset-rings': {
                const phase = Math.abs(fract((z - 5) / 1.95) - .5);
                return Math.max(.39 * grooveProfile(phase, .32, .09), .13 * grooveProfile(phase - .34, .045, .045));
            }
            case 'clustered-rings': {
                const group = (z - 5) % 5;
                const ringIndex = clamp(Math.round((group - .65) / .88), 0, 3);
                return .32 * grooveProfile(group - (.65 + ringIndex * .88), .23, .13);
            }
            case 'stepped-shark': {
                const group = (z - 5) % 6.7;
                const tier = group / 1.2, phase = fract(tier);
                const teeth = group < 3.6 ? (.27 + Math.floor(tier) * .055) * clamp(Math.min(phase / .76, (1 - phase) / .18), 0, 1) : 0;
                const separator = .44 * grooveProfile(group - 4.55, .7, .19);
                return Math.max(teeth, separator);
            }
            case 'beveled-hex': {
                const cell = hexCellDistance(z, angle, 8, 2.55);
                const face = .12 * clamp((.88 - cell) / .16, 0, 1);
                return Math.max(face, .39 * grooveProfile(cell - .68, .14, .12));
            }
            case 'layered-hex': {
                const cell = hexCellDistance(z, angle, 6, 3.6);
                const outer = .46 * grooveProfile(cell - .8, .14, .095);
                const inner = .34 * grooveProfile(cell - .45, .12, .09);
                return Math.max(outer, inner, .19 * clamp((.22 - cell) / .1, 0, 1));
            }
            default: return 0;
        }
    }
    function gripCutAt(input, z, angle = 0) {
        const a = input?.gripZones && Number.isFinite(input?.barrelLength) ? input : normalize(input);
        const start = 5, end = a.barrelLength - 4;
        if (z > end) {
            if (!a.rearGripPattern || a.rearGripPattern === 'smooth' || z >= a.barrelLength) return 0;
            // Fade out at the shaft joint so the mating surface keeps its radius.
            const joint = Math.min(1, (a.barrelLength - z) / .55);
            return patternCutAt(a.rearGripPattern, z, angle, a.barrelLength) * joint * joint * (3 - 2 * joint);
        }
        if (z < start) return 0;
        if (Array.isArray(a.gripRegions)) {
            let cut = 0;
            for (const region of a.gripRegions) if (z >= region.start && (z < region.end || z === end && region.end === end))
                cut = Math.max(cut,cutAt(region.pattern,z,angle,a.barrelLength,false));
            return cut;
        }
        const sections = a.gripSections || normalize(a).gripSections;
        const sectionLength = (end - start) / 9;
        const index = Math.min(8, Math.floor((z - start) / sectionLength));
        const localStart = start + index * sectionLength;
        const gap = sectionGap(sections,index);
        if (index && z - localStart < gap) return 0;
        return cutAt(sections[index], z, angle, a.barrelLength, false);
    }
    function barrelGripPatterns(a) {
        return [a.rearGripPattern, ...(a.gripRegions === null ? a.gripSections : a.gripRegions.map(region => region.pattern))];
    }
    function hasReferenceGrip(a) {
        return barrelGripPatterns(a).some(pattern => referenceGripPatterns.includes(pattern));
    }
    function drawBarrelGripSurface(ctx, a, from, to, halfHeight) {
        const { width, height } = ctx.canvas;
        const pixels = ctx.createImageData(width, height), previousColumn = new Float32Array(height);
        const rgb = color => [1, 3, 5].map(index => parseInt(color.slice(index, index + 2), 16));
        const base = rgb(a.barrelColor), bands = barrelPaintBands(a);
        const groovesOnly = (a.barrelPaint?.mode ?? a.barrelAccentStyle) === 'grooves';
        for (let x = 0; x < width; x++) {
            const z = from + (to - from) * (x + .5) / width;
            const radius = barrelBodyRadiusAt(a, z), paint = barrelPaintColorAt(a, z, bands);
            const accent = paint ? rgb(paint) : base;
            let previousRow = 0;
            for (let y = 0; y < height; y++) {
                const projected = ((y + .5) / height * 2 - 1) * halfHeight;
                const angle = Math.asin(clamp(projected / radius, -1, 1));
                const cut = gripCutAt(a, z, angle);
                const amount = groovesOnly ? clamp(cut / .27, 0, 1) : 1;
                const shade = clamp(.75 + .31 * Math.cos(angle + .42) - cut * .33
                    + (cut - previousColumn[y]) * .65 + (cut - previousRow) * .4, .52, 1.18);
                const offset = (y * width + x) * 4;
                for (let i = 0; i < 3; i++)
                    pixels.data[offset + i] = (base[i] + (accent[i] - base[i]) * amount) * shade;
                pixels.data[offset + 3] = 255;
                previousColumn[y] = previousRow = cut;
            }
        }
        ctx.putImageData(pixels, 0, 0);
    }
    function dimensions(input) {
        const a = normalize(input), flightStart = a.tipLength + a.barrelLength + a.shaftLength - 10;
        return { tipLength: a.tipLength, barrelLength: a.barrelLength, shaftLength: a.shaftLength, flightStart,
            totalLength: flightStart + 42, barrelRadius: (a.barrelDiameter ?? defaultBarrelDiameter(a.barrelShape)) / 2,
            shaftRadius: 2.4, flightWings: 4, wingAngleDegrees: 90,
            flightSystem: a.flightSystem, flightThickness: flightSystemProfile(a.flightSystem).thickness };
    }
    function legacyTipProfile(a) {
        const key = `${a.tipLength}:${a.tipStyle}`;
        if (tipProfiles.has(key)) return tipProfiles.get(key);
        const profile = [[0, .015], [.8, .13], [3, .4], [7, .75], [11, 1.05],
            [a.tipLength - (a.tipStyle === 'tapered' ? 7 : 1), 1.05], [a.tipLength, 1.2]];
        if (a.tipStyle === 'ringed' || a.tipStyle === 'etched') {
            for (let z = 12; z < a.tipLength - 3; z += a.tipStyle === 'ringed' ? 1.4 : .8)
                profile.push([z, 1.05], [z + .18, .9], [z + .4, 1.05]);
            profile.sort((p, q) => p[0] - q[0]);
        }
        tipProfiles.set(key, profile);return profile;
    }
    function usesLegacyTipProfile(style, fullGrip) {
        return !fullGrip && ['smooth', 'ringed', 'etched', 'tapered'].includes(style);
    }
    function tipRadiusAt(input, z, angle = 0) {
        const a = input?.gripSections && Number.isFinite(input.tipLength) ? input : normalize(input);
        if (!Number.isFinite(z) || !Number.isFinite(angle)) return 0;
        z = clamp(z, 0, a.tipLength);
        const joint = tipJointProfiles.get(a.tipJoint);
        const distance = a.tipLength - z;
        if (!joint || distance >= joint[0][0]) return pointBodyRadiusAt(a, z, angle);
        let radius = joint.at(-1)[1];
        for (let i = 1; i < joint.length; i++) {
            const [to, r1] = joint[i];
            if (distance < to) continue;
            const [from, r0] = joint[i - 1];
            radius = r1 + (r0 - r1) * (distance - to) / (from - to);
            break;
        }
        if (a.tipJoint === 'flush') {
            const toolFlat = clamp((distance - .14) / .3, 0, 1) * clamp((2.38 - distance) / .26, 0, 1);
            radius -= .095 * toolFlat * Math.abs(Math.cos(angle * 3)) ** 6;
        }
        const blend = clamp((joint[0][0] - distance) / .65, 0, 1);
        return blend === 1 ? radius : pointBodyRadiusAt(a, z, angle) * (1 - blend) + radius * blend;
    }

    function pointBodyRadiusAt(a, z, angle) {
        const fullGrip = a.tipGripFull && tipStylesWithFullGrip.includes(a.tipStyle);
        if (usesLegacyTipProfile(a.tipStyle, fullGrip)) {
            const profile = legacyTipProfile(a);
            for (let i = 1; i < profile.length; i++) if (z <= profile[i][0]) {
                const [from, r0] = profile[i - 1], [to, r1] = profile[i];
                return r0 + (r1 - r0) * (z - from) / (to - from);
            }
            return 1.2;
        }
        const shoulder = a.tipLength - 1;
        const radius = z <= .8 ? .015 + .115 * z / .8
            : z <= 3 ? .13 + .27 * (z - .8) / 2.2
                : z <= 7 ? .4 + .35 * (z - 3) / 4
                    : z <= 11 ? .75 + .3 * (z - 7) / 4
                        : z <= shoulder ? 1.05 : 1.05 + .15 * (z - shoulder) / (a.tipLength - shoulder);
        const window = (from, to) => clamp((z - from) / .45, 0, 1) * clamp((to - z) / .45, 0, 1);
        const ring = (pitch, depth, width) => depth * (1 - clamp((Math.abs(fract((z - 8) / pitch) - .5) - width) / .12, 0, 1));
        const front = window(8, Math.min(18, a.tipLength * .58));
        const rear = window(a.tipLength - 12, a.tipLength - 2.5);
        // Keep the tip taper smooth and blend back into the barrel joint.
        const body = fullGrip ? window(7, a.tipLength) : window(11, a.tipLength - 2.5);
        let cut = 0;
        switch (a.tipStyle) {
            case 'ringed': cut = ring(1.4, .15, .12) * body; break;
            case 'etched': cut = ring(.8, .15, .16) * body; break;
            case 'ringed-front': cut = ring(1.25, .16, .11) * front; break;
            case 'ringed-rear': cut = ring(1.55, .19, .12) * rear; break;
            case 'spiral': cut = .18 * (1 - clamp((Math.abs(fract(z / 2.4 - angle / (Math.PI * 2)) - .5) - .10) / .12, 0, 1)) * body; break;
            case 'diamond': {
                const u = angle / (Math.PI * 2) * 12;
                const distance = Math.min(Math.abs(fract(u + z / 1.4) - .5), Math.abs(fract(u - z / 1.4) - .5));
                cut = .16 * (1 - clamp(distance / .18, 0, 1)) * body; break;
            }
            case 'fluted': cut = .22 * clamp((Math.cos(angle * 8) - .45) / .55, 0, 1) * body; break;
            case 'dual-grip': cut = Math.max(ring(.9, .12, .09) * front, ring(1.65, .19, .12) * rear); break;
        }
        return Math.max(.015, radius - cut);
    }
    function drawFlight(ctx, a, size, source = a.flightArtwork, decodedImage = null) {
        ctx.save();
        ctx.clearRect(0, 0, size, size);
        ctx.globalAlpha = flightSystemProfile(a.flightSystem).wingOpacity ?? 1;
        ctx.fillStyle = a.flightColor; ctx.fillRect(0, 0, size, size);
        ctx.globalAlpha = 1; ctx.scale(size / 256, size / 256);
        if (validFlightArtwork(source)) {
            const image = decodedImage || artworkCache.get(source)?.image;
            if (image) {
                ctx.drawImage(image, 0, 0, 256, 256);
                ctx.restore();
                return;
            }
            loadFlightArtwork(source);
        }
        ctx.fillStyle = a.flightAccentColor; ctx.strokeStyle = a.flightAccentColor;
        if (a.flightPattern === 'stripe') {
            ctx.beginPath(); ctx.moveTo(0, 210); ctx.lineTo(256, 55); ctx.lineTo(256, 92); ctx.lineTo(0, 247); ctx.fill();
            ctx.globalAlpha = .65; ctx.fillRect(0, 18, 256, 5);
        } else if (a.flightPattern === 'chevron') {
            for (const y of [76, 141, 206]) {
                ctx.beginPath(); ctx.moveTo(0, y - 60); ctx.lineTo(215, y); ctx.lineTo(0, y + 45);
                ctx.lineWidth = 17; ctx.stroke();
            }
        } else if (a.flightPattern === 'split') {
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(256, 0); ctx.lineTo(0, 256); ctx.fill();
            ctx.globalAlpha = .45; ctx.fillRect(232, 0, 6, 256);
        } else if (a.flightPattern === 'hex') {
            ctx.lineWidth = 2; ctx.globalAlpha = .85;
            for (let y = -16; y < 280; y += 27) for (let x = -20; x < 280; x += 31) {
                ctx.beginPath();
                for (let i = 0; i < 6; i++) {
                    const t = Math.PI / 3 * i, px = x + (Math.round(y / 27) % 2) * 15.5 + Math.cos(t) * 16, py = y + Math.sin(t) * 16;
                    if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
                }
                ctx.closePath(); ctx.stroke();
            }
        } else if (a.flightPattern === 'lightning') {
            for (const x of [-45, 75, 195]) {
                ctx.beginPath(); ctx.moveTo(x + 50, 0); ctx.lineTo(x + 9, 132);
                ctx.lineTo(x + 53, 120); ctx.lineTo(x + 15, 256); ctx.lineTo(x + 111, 88);
                ctx.lineTo(x + 66, 101); ctx.lineTo(x + 105, 0); ctx.closePath(); ctx.fill();
            }
        } else if (a.flightPattern === 'checker') {
            for (let y = 0; y < 256; y += 32) for (let x = 0; x < 256; x += 32) {
                if ((x / 32 + y / 32) % 2 === 0) ctx.fillRect(x, y, 32, 32);
            }
        } else if (a.flightPattern === 'sunburst') {
            for (let i = 0; i < 16; i++) {
                const angle = i * Math.PI / 8;
                ctx.beginPath(); ctx.moveTo(0, 128);
                ctx.lineTo(Math.cos(angle) * 390, 128 + Math.sin(angle) * 390);
                ctx.lineTo(Math.cos(angle + .17) * 390, 128 + Math.sin(angle + .17) * 390);
                ctx.closePath(); ctx.fill();
            }
        } else if (a.flightPattern === 'circuit') {
            ctx.lineWidth = 4;
            for (let i = 0; i < 7; i++) {
                const x = 15 + i * 37, y = 48 + (i % 3) * 48;
                ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, y); ctx.lineTo(x + 18, y + 18);
                ctx.lineTo(x + 18, 224); ctx.stroke();
                ctx.beginPath(); ctx.arc(x + 18, 224, 6, 0, Math.PI * 2); ctx.stroke();
                ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
            }
        } else if (a.flightPattern === 'contour') {
            ctx.lineWidth = 3;
            for (let row = -4; row < 16; row++) {
                ctx.beginPath();
                for (let x = 0; x <= 256; x += 4) {
                    const y = row * 22 + Math.sin(x / 47 + row * .25) * 23 + Math.cos(x / 27) * 7;
                    if (x) ctx.lineTo(x, y); else ctx.moveTo(x, y);
                }
                ctx.stroke();
            }
        } else if (a.flightPattern === 'crown') {
            ctx.lineWidth = 7;
            for (const inset of [0, 20]) {
                ctx.beginPath(); ctx.moveTo(22 + inset, 64 + inset); ctx.lineTo(218 - inset, 64 + inset);
                ctx.lineTo(206 - inset, 162 - inset / 2); ctx.lineTo(120, 221 - inset);
                ctx.lineTo(34 + inset, 162 - inset / 2); ctx.closePath(); ctx.stroke();
            }
            ctx.beginPath(); ctx.moveTo(68, 116); ctx.lineTo(65, 84); ctx.lineTo(94, 101);
            ctx.lineTo(120, 78); ctx.lineTo(146, 101); ctx.lineTo(175, 84); ctx.lineTo(172, 116);
            ctx.closePath(); ctx.fill(); ctx.fillRect(70, 123, 100, 8);
            for (const [x, y] of [[30, 29], [184, 18], [215, 229]]) {
                ctx.save(); ctx.translate(x, y); ctx.rotate(.5); ctx.fillRect(-3, -12, 6, 24);
                ctx.fillRect(-12, -3, 24, 6); ctx.restore();
            }
        } else if (a.flightPattern === 'target') {
            ctx.lineWidth = 15;
            for (const radius of [95, 66, 37]) {
                ctx.beginPath(); ctx.arc(128, 128, radius, 0, Math.PI * 2); ctx.stroke();
            }
            ctx.beginPath(); ctx.arc(128, 128, 12, 0, Math.PI * 2); ctx.fill();
        } else if (a.flightPattern === 'dots') {
            for (let y = 20; y < 270; y += 45) for (let x = 16; x < 270; x += 45) {
                ctx.beginPath(); ctx.arc(x + (Math.floor(y / 45) % 2) * 22, y, 10, 0, Math.PI * 2); ctx.fill();
            }
        } else if (a.flightPattern === 'flames') {
            for (let x = -16; x < 300; x += 57) {
                ctx.beginPath(); ctx.moveTo(x, 256); ctx.quadraticCurveTo(x - 20, 170, x + 27, 45);
                ctx.quadraticCurveTo(x + 15, 165, x + 49, 256); ctx.closePath(); ctx.fill();
            }
        } else if (a.flightPattern === 'waves') {
            ctx.lineWidth = 15;
            for (let y = -20; y < 290; y += 42) {
                ctx.beginPath();
                for (let x = 0; x <= 256; x += 4) {
                    const offset = Math.sin(x / 27 + y / 40) * 16;
                    if (!x) ctx.moveTo(x, y + offset); else ctx.lineTo(x, y + offset);
                }
                ctx.stroke();
            }
        } else if (a.flightPattern === 'tartan') {
            ctx.globalAlpha = .8;
            for (let x = 15; x < 270; x += 58) { ctx.fillRect(x, 0, 13, 256); ctx.fillRect(x + 19, 0, 4, 256); }
            for (let y = 15; y < 270; y += 58) { ctx.fillRect(0, y, 256, 13); ctx.fillRect(0, y + 19, 256, 4); }
        } else if (a.flightPattern === 'arrows') {
            ctx.lineWidth = 12;
            for (let y = -30; y < 300; y += 63) for (let x = -30; x < 300; x += 76) {
                ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 35, y + 24); ctx.lineTo(x, y + 48); ctx.stroke();
            }
        } else if (a.flightPattern === 'stars') {
            for (let y = 35; y < 270; y += 77) for (let x = 36; x < 280; x += 77) {
                ctx.beginPath();
                for (let i = 0; i < 10; i++) {
                    const angle = -Math.PI / 2 + i * Math.PI / 5;
                    const radius = i % 2 ? 8 : 19;
                    const px = x + Math.cos(angle) * radius, py = y + Math.sin(angle) * radius;
                    if (!i) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                }
                ctx.closePath(); ctx.fill();
            }
        } else if (a.flightPattern === 'camo') {
            for (let i = 0; i < 25; i++) {
                const x = (i * 89) % 285 - 12, y = (i * 57) % 280 - 12;
                ctx.beginPath(); ctx.ellipse(x, y, 29 + i % 3 * 8, 9 + i % 4 * 4, i * .7, 0, Math.PI * 2); ctx.fill();
            }
        }
        ctx.restore();
    }

    function createFactory(THREE, options = {}) {
        const cache = new Map();
        // The board needs a lighter mesh than the full-size equipment editor.
        // Dimensions and collision profiles remain identical in both factories.
        const matchDetail = options.detail === 'match';
        let activeEntries;
        function asset(key, build) {
            let entry = cache.get(key);
            if (!entry) { entry = { resource: build(), refs: 0 }; cache.set(key, entry); }
            if (!activeEntries.has(entry)) { entry.refs++; activeEntries.add(entry); }
            return entry.resource;
        }
        function paint(key, color, options = {}) {
            return asset(`material:${key}:${color}`, () => new THREE.MeshStandardMaterial({ color, ...options }));
        }
        function lathe(key, points, segments = 48, axialUV = null, offset = 0) {
            const uvKey = axialUV ? `:${axialUV.start}:${axialUV.end}:${offset}` : '';
            return asset(`lathe:${key}${uvKey}`, () => {
                const g = new THREE.LatheGeometry(points.map(([z, r]) => new THREE.Vector2(r * scale, z * scale)), segments);
                if (axialUV) {
                    // Finish and print maps follow the actual axial distance, including raised ribs.
                    const position = g.getAttribute('position'), uv = g.getAttribute('uv').clone();
                    for (let i = 0; i < uv.count; i++)
                        uv.setY(i, (position.getY(i) / scale + offset - axialUV.start) / (axialUV.end - axialUV.start));
                    g.setAttribute('uv1', uv);
                }
                g.rotateX(Math.PI / 2); return g;
            });
        }
        function shaftInscriptionTexture(a, print, span, clearShaft) {
            const canvas = document.createElement('canvas');
            canvas.width = 64;
            canvas.height = 512;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = a.shaftColor;
            if (clearShaft) ctx.globalAlpha = clearShaftOpacity;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.globalAlpha = 1;
            const width = measureShaftInscription(ctx, a.shaftInscription, span) / span * canvas.height;
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate(-Math.PI / 2);
            ctx.font = shaftInscriptionFont;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = print.ink;
            const measured = ctx.measureText(a.shaftInscription).width;
            if (measured > 0) {
                ctx.scale(width / measured, 1);
                if (clearShaft) {
                    ctx.strokeStyle = print.ink === '#ffffff' ? '#101010' : '#ffffff';
                    ctx.lineWidth = 2.5;
                    ctx.strokeText(a.shaftInscription, 0, 0);
                }
                ctx.fillText(a.shaftInscription, 0, 0);
            }
            const map = new THREE.CanvasTexture(canvas);
            map.colorSpace = THREE.SRGBColorSpace;
            map.channel = 1;
            map.wrapS = THREE.RepeatWrapping;
            map.repeat.x = 4;
            map.anisotropy = 4;
            return map;
        }
        function barrelGeometry(a) {
            const key = ['barrel', a.barrelShape, a.barrelNose, a.barrelLength, a.barrelDiameter, ...a.gripSections, JSON.stringify(a.gripRegions), a.rearGripPattern,
                a.barrelColor, a.barrelAccentColor, a.barrelAccentStyle, JSON.stringify(a.barrelPaint),
                JSON.stringify(a.barrelRecesses)].join(':');
            return asset(key, () => {
                // Axially symmetric grips need fewer angular samples. At a 4.2 mm radius,
                // 64 sides deviate from a circle by about 0.005 mm, even in close-ups.
                const patterns = barrelGripPatterns(a);
                const directionalGrip = patterns.some(grip =>
                    ['knurled', 'axial', 'hybrid', 'wave', 'cross-cut', 'spiral'].includes(grip));
                const detailedGrip = patterns.some(grip => grip === 'pixel' || hexGripPatterns.includes(grip));
                const around = detailedGrip ? (matchDetail ? 60 : 120)
                    : directionalGrip ? (matchDetail ? 48 : 96) : (matchDetail ? 32 : 64);
                const along = matchDetail ? 256 : 500, stride = around + 1;
                const vertices = new Float32Array((along + 1) * stride * 3);
                const colors = new Float32Array(vertices.length);
                const indices = new Uint16Array(along * around * 6);
                const directions = Array.from({ length: stride }, (_, i) => {
                    const angle = i / around * Math.PI * 2;
                    return { angle, x: Math.cos(angle), y: Math.sin(angle) };
                });
                const base = new THREE.Color(a.barrelColor), accent = new THREE.Color(), color = new THREE.Color();
                const paintBands = barrelPaintBands(a);
                const groovesOnly = (a.barrelPaint?.mode ?? a.barrelAccentStyle) === 'grooves';
                for (let j = 0; j <= along; j++) {
                    const z = j * a.barrelLength / along;
                    const radius = barrelBodyRadiusAt(a, z);
                    const paintColor = barrelPaintColorAt(a, z, paintBands);
                    if (paintColor) accent.set(paintColor);
                    else accent.copy(base);
                    for (let i = 0; i <= around; i++) {
                        const { angle, x, y } = directions[i];
                        const cut = gripCutAt(a, z, angle);
                        const r = radius - cut, vertex = (j * stride + i) * 3;
                        vertices[vertex] = x * r * scale;
                        vertices[vertex + 1] = y * r * scale;
                        vertices[vertex + 2] = z * scale;
                        const amount = groovesOnly ? clamp(cut / .27, 0, 1) : 1;
                        color.copy(base).lerp(accent, amount);
                        colors[vertex] = color.r;
                        colors[vertex + 1] = color.g;
                        colors[vertex + 2] = color.b;
                        if (j < along && i < around) {
                            const v = j * stride + i, index = (j * around + i) * 6;
                            indices[index] = v;
                            indices[index + 1] = v + 1;
                            indices[index + 2] = v + stride;
                            indices[index + 3] = v + 1;
                            indices[index + 4] = v + stride + 1;
                            indices[index + 5] = v + stride;
                        }
                    }
                }
                const g = new THREE.BufferGeometry();
                g.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
                g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
                g.setIndex(new THREE.BufferAttribute(indices, 1));
                g.computeVertexNormals(); return g;
            });
        }
        function pointGeometry(a) {
            const fullGrip = a.tipGripFull && tipStylesWithFullGrip.includes(a.tipStyle);
            const splitFinish = a.tipFinish !== 'standard';
            if (a.tipJoint === 'standard' && usesLegacyTipProfile(a.tipStyle, fullGrip))
                return lathe(`point:${a.tipLength}:${a.tipStyle}`, legacyTipProfile(a), 48,
                    splitFinish ? { start: 0, end: a.tipLength } : null);
            return asset(`point-surface:${a.tipLength}:${a.tipStyle}:${a.tipJoint}:${fullGrip}:${splitFinish}`, () => {
                const directional = a.tipJoint === 'flush' || ['spiral', 'diamond', 'fluted'].includes(a.tipStyle);
                const around = directional ? (matchDetail ? 30 : 60) : (matchDetail ? 20 : 32);
                const along = Math.ceil(a.tipLength * (matchDetail ? 7 : 14)), stride = around + 1;
                const vertices = new Float32Array((along + 1) * stride * 3);
                const indices = new Uint16Array(along * around * 6);
                const finishUV = splitFinish ? new Float32Array((along + 1) * stride * 2) : null;
                for (let j = 0; j <= along; j++) {
                    const z = j * a.tipLength / along;
                    for (let i = 0; i <= around; i++) {
                        const angle = i / around * Math.PI * 2, radius = tipRadiusAt(a, z, angle) * scale;
                        const v = j * stride + i;
                        vertices[v * 3] = Math.cos(angle) * radius;
                        vertices[v * 3 + 1] = Math.sin(angle) * radius;
                        vertices[v * 3 + 2] = z * scale;
                        if (finishUV) {
                            finishUV[v * 2] = i / around;
                            finishUV[v * 2 + 1] = j / along;
                        }
                        if (i < around && j < along) {
                            const offset = (j * around + i) * 6;
                            indices.set([v, v + 1, v + stride, v + 1, v + stride + 1, v + stride], offset);
                        }
                    }
                }
                const g = new THREE.BufferGeometry();
                g.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
                if (finishUV) g.setAttribute('uv1', new THREE.BufferAttribute(finishUV, 2));
                g.setIndex(new THREE.BufferAttribute(indices, 1));g.computeVertexNormals();return g;
            });
        }
        function pointMaterial(a) {
            if (a.tipFinish === 'standard') return paint('steel', a.tipColor, { metalness: .82, roughness: .24 });
            const finishMap = asset(`point-finish-map:${a.tipFinish}`, () => {
                // Texture rows run from the tip to the barrel. Green stores roughness, blue stores metalness.
                const polished = [255, 61, 209, 255], matte = [255, 214, 174, 255];
                const rows = a.tipFinish === 'matte-front' ? [...matte, ...polished] : [...polished, ...matte];
                const map = new THREE.DataTexture(new Uint8Array(rows), 1, 2, THREE.RGBAFormat);
                map.channel = 1;
                map.minFilter = map.magFilter = THREE.NearestFilter;
                map.needsUpdate = true;
                return map;
            });
            return paint(`steel:${a.tipFinish}`, a.tipColor,
                { metalness: 1, roughness: 1, roughnessMap: finishMap, metalnessMap: finishMap });
        }
        function create(input) {
            const a = normalize(input), d = dimensions(a), group = new THREE.Group();
            const profile = flightSystemProfile(a.flightSystem);
            const integrated = a.flightSystem !== 'separate', clear = (profile.wingOpacity ?? 1) < 1;
            const clearShaft = hasClearSeparateShaft(a);
            activeEntries = new Set(); group.userData.assets = activeEntries;
            group.userData.dimensions = d;
            const mesh = (geometry, material, z = 0) => {
                const m = new THREE.Mesh(geometry, material); m.position.z = z * scale;
                m.castShadow = true; group.add(m); return m;
            };
            mesh(pointGeometry(a), pointMaterial(a)).name = 'dart-point';
            mesh(barrelGeometry(a), paint('barrel', '#ffffff', { vertexColors: true, metalness: .8, roughness: .29 }), a.tipLength);
            const shaftZ = a.tipLength + a.barrelLength;
            const print = a.shaftInscription ? shaftInscriptionLayout(a) : null;
            const printSpan = print ? print.end - print.start : 0;
            const printKey = print ? JSON.stringify([a.shaftInscription, a.shaftColor, printSpan, clearShaft]) : '';
            const shaftFinish = print ? { color: '#ffffff',
                map: asset(`shaft-print-map:${printKey}`, () => shaftInscriptionTexture(a, print, printSpan, clearShaft)) }
                : { color: a.shaftColor };
            const polymerOptions = { metalness: 0, roughness: profile.roughness,
                clearcoat: profile.clearcoat ?? 1, clearcoatRoughness: .12, envMapIntensity: 1.15 };
            if (profile.lockingRing) {
                const shaft = paint(`cup-lock-shaft:${printKey}`, shaftFinish.color, { ...shaftFinish, roughness: .39, metalness: 0 });
                const prong = paint('cup-lock-prong', a.shaftColor, { roughness: .39, metalness: 0 });
                const ring = profile.lockingRing;
                mesh(lathe(`cup-lock-stem:${a.shaftLength}`, cupLockShaftProfile(a.shaftLength), 48, print), shaft, shaftZ).name = 'dart-shaft';
                const prongGeometry = asset('cup-lock-prong', () => {
                    const profilePoints = [[-.45, .89], [-.45, 1.56], [.55, 1.67], [3.6, 1.46], [5.8, 1.04], [5.8, .83]];
                    const shape = new THREE.Shape(profilePoints.map(([z, radius]) => new THREE.Vector2(radius * scale, z * scale)));
                    shape.closePath();
                    const depth = .75 * scale;
                    return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false }).translate(0, 0, -depth / 2).rotateX(Math.PI / 2);
                });
                for (let i = 0; i < 4; i++) {
                    const clip = mesh(prongGeometry, prong, d.flightStart);
                    clip.rotation.z = Math.PI / 4 + i * Math.PI / 2;
                    clip.name = 'cup-lock-prong';
                }
                const ringMaterial = paint('cup-lock-ring', flightSystemPartColor(a, 'lockingRingColor'),
                    { roughness: .24, metalness: .86 });
                const cup = [...ring.outline, [ring.outline.at(-1)[0], ring.bore], [0, ring.bore], ring.outline[0]];
                mesh(lathe('cup-lock-cup', cup), ringMaterial, d.flightStart + ring.offset).name = 'cup-lock-ring';
                mesh(lathe('cup-lock-flight-spine', [[8.9, .74], [10, .78], [17, .58], [41, .47], [42, .16]]),
                    paint('cup-lock-flight-spine', a.flightColor, { roughness: .32, metalness: 0 }), d.flightStart).name = 'cup-lock-flight-spine';
            } else if (integrated) {
                const polymer = (finish, color, inscriptionKey = '') => asset(`polymer:${a.flightSystem}:${color}:${inscriptionKey}`,
                    () => new THREE.MeshPhysicalMaterial({ ...finish, ...polymerOptions,
                        transparent: clear, opacity: profile.stemOpacity ?? 1, depthWrite: !clear }));
                // One moulded stem continues into the flight spine, without slots or a retaining ring.
                const { front, back } = integratedStemProfile(a);
                const stemKey = `${a.flightSystem}:${a.shaftLength}`;
                const segments = profile.stem?.segments ?? 48;
                const twoColors = a.shaftColor !== a.flightColor;
                const stem = mesh(lathe(`integrated-stem:${stemKey}:${twoColors}`, twoColors ? front : [...front, ...back.slice(1)], segments, print),
                    polymer(shaftFinish, a.shaftColor, printKey), shaftZ);
                stem.name = 'integrated-stem'; stem.castShadow = !clear;
                if (twoColors) {
                    const spine = mesh(lathe(`integrated-spine:${stemKey}`, back, segments), polymer({ color: a.flightColor }, a.flightColor), shaftZ);
                    spine.name = 'integrated-flight-spine'; spine.castShadow = !clear;
                }
                const support = profile.stem?.flightSupport ?? profile.stem?.support;
                if (support) {
                    const atFlight = Boolean(profile.stem.flightSupport);
                    const color = atFlight ? a.flightColor : a.shaftColor;
                    const material = polymer({ color }, color);
                    const supportGeometry = asset(`integrated-support:${a.flightSystem}`, () => {
                        const shape = new THREE.Shape(support.map(([z, radius]) => new THREE.Vector2(radius * scale, z * scale)));
                        shape.closePath();
                        const thickness = (profile.thickness + .24) * scale;
                        const geometry = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
                        return geometry.translate(0, 0, -thickness / 2).rotateX(Math.PI / 2);
                    });
                    for (let i = 0; i < 4; i++) {
                        const brace = mesh(supportGeometry, material, atFlight ? d.flightStart : shaftZ);
                        brace.name = 'integrated-support'; brace.rotation.z = i * Math.PI / 2; brace.castShadow = !clear;
                    }
                }
                if (a.flightSystem === 'integrated-ribbed') {
                    const ribPaint = paint(`integrated-ribs:${printKey}`, shaftFinish.color, { ...shaftFinish, roughness: .5, metalness: .05 });
                    for (let j = 0; j < 7; j++) {
                        const offset = 8 + j * 2.7;
                        const flightRib = twoColors && offset >= back[0][0];
                        const material = flightRib ? paint('integrated-ribs:', a.flightColor, { roughness: .5, metalness: .05 }) : ribPaint;
                        mesh(lathe(`integrated-rib:${j}`, [[0, 1.85], [.4, 2.15], [.8, 1.85]], 48, flightRib ? null : print, offset), material,
                            shaftZ + offset).name = 'integrated-rib';
                    }
                }
            } else {
                const collarPaint = paint('collar', '#bbc4cb', { metalness: .88, roughness: .22 });
                mesh(lathe('collar', [[0, 2.38], [.5, 2.42], [1.8, 2.28], [2.6, 2.18]]), collarPaint, shaftZ);
                const shaftPaint = clearShaft
                    ? asset(`clear-shaft:${a.shaftColor}:${printKey}`, () => new THREE.MeshPhysicalMaterial({
                        ...shaftFinish, metalness: 0, roughness: .12, clearcoat: .92, clearcoatRoughness: .13,
                        transparent: true, opacity: print ? 1 : clearShaftOpacity, depthWrite: false
                    }))
                    : paint(`shaft:${a.shaftStyle}:${printKey}`, shaftFinish.color,
                        { ...shaftFinish, metalness: a.shaftStyle === 'aluminium' ? .72 : .06, roughness: a.shaftStyle === 'carbon' ? .56 : .32 });
                const shaft = mesh(lathe(`shaft:${a.shaftLength}`, [[1.7, 2.16], [5, 2.05], [a.shaftLength - 13, 1.65],
                    [a.shaftLength - 4, 1.5], [a.shaftLength - 1, 1.35], [a.shaftLength, .6]], 48, print), shaftPaint, shaftZ);
                shaft.name = 'dart-shaft';
                shaft.castShadow = !clearShaft;
                // Four split prongs grip the folded flight, with a separate retaining ring.
                const slotPaint = paint('slot', '#111820', { roughness: .66 });
                const slot = asset('slot', () => new THREE.BoxGeometry(.32 * scale, 2.9 * scale, 9 * scale));
                for (let i = 0; i < 2; i++) mesh(slot, slotPaint, shaftZ + a.shaftLength - 4.5).rotation.z = i * Math.PI / 2;
                mesh(lathe('retaining-ring', [[0, 1.63], [.2, 1.83], [.9, 1.83], [1.1, 1.63]]), collarPaint, shaftZ + a.shaftLength - 10.6);
                if (a.shaftStyle === 'aluminium') {
                    for (let j = 0; j < 4; j++) mesh(lathe(`shaft-ring:${j}`, [[0, 2.08 - j * .025], [.3, 2.08 - j * .025]]), collarPaint, shaftZ + 4 + j * .8);
                } else if (a.shaftStyle === 'carbon') {
                    const weave = asset('carbon-weave', () => {
                        const c = document.createElement('canvas'); c.width = c.height = 64;
                        const ctx = c.getContext('2d'); ctx.fillStyle = '#111'; ctx.fillRect(0, 0, 64, 64);
                        ctx.strokeStyle = '#aaa'; ctx.lineWidth = 3;
                        for (let n = -64; n < 128; n += 8) { ctx.beginPath(); ctx.moveTo(n, 0); ctx.lineTo(n + 64, 64); ctx.stroke(); }
                        const texture = new THREE.CanvasTexture(c); texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
                        texture.repeat.set(3, 6); return texture;
                    });
                    // The selected colour remains the tint of the composite.
                    shaftPaint.bumpMap = weave; shaftPaint.bumpScale = .035 * scale; shaftPaint.needsUpdate = true;
                }
            }
            function flightPaint(source) {
                const flightKey = `${a.flightSystem}:${a.flightPattern}:${a.flightColor}:${a.flightAccentColor}:${artworkKey(source)}`;
                const mapKey = `flight-map:${flightKey}`;
                const map = asset(mapKey, () => {
                    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 256;
                    const context = canvas.getContext('2d');
                    drawFlight(context, a, 256, source);
                    const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 4;
                    if (source && !artworkCache.get(source)?.image) {
                        loadFlightArtwork(source).then(image => {
                            const entry = cache.get(mapKey);
                            if (image && entry?.resource === texture) {
                                drawFlight(context, a, 256, source, image);
                                texture.needsUpdate = true;
                                if (entry.refs > 0) options.onArtworkReady?.();
                            }
                        });
                    }
                    return texture;
                });
                const side = clear || a.flightArtworkFaces ? THREE.FrontSide : THREE.DoubleSide;
                return asset(`flight-paint:${side}:${flightKey}`, () => integrated
                    ? new THREE.MeshPhysicalMaterial({ map, color: '#ffffff', ...polymerOptions,
                        side, transparent: clear, depthWrite: !clear })
                    : new THREE.MeshStandardMaterial({ map, color: '#ffffff', roughness: .43, metalness: .02, side }));
            }
            const wingKey = `${a.flightShape}:${d.flightThickness}:${profile.width ?? 1}:${profile.rounding ?? 0}`;
            const wing = asset(`wing:${wingKey}`, () => {
                const shape = new THREE.Shape();
                const points = outlines[a.flightShape];
                const corners = points.map((point, i) => {
                    const previous = points[(i + points.length - 1) % points.length], next = points[(i + 1) % points.length];
                    const incoming = Math.hypot(point[0] - previous[0], point[1] - previous[1]);
                    const outgoing = Math.hypot(point[0] - next[0], point[1] - next[1]);
                    const trim = point[0] === 0 ? 0 : Math.min(incoming / 2, outgoing / 2, profile.rounding ?? (a.flightShape === 'pear' ? 2.8 : 1));
                    return { point, enter: point.map((v,k) => v + (previous[k] - v) * trim / incoming),
                        exit: point.map((v,k) => v + (next[k] - v) * trim / outgoing) };
                });
                shape.moveTo(corners[0].enter[0] * scale, corners[0].enter[1] * scale);
                corners.forEach(({ point, exit }, i) => {
                    shape.quadraticCurveTo(point[0] * scale, point[1] * scale, exit[0] * scale, exit[1] * scale);
                    const next = corners[(i + 1) % corners.length].enter;
                    shape.lineTo(next[0] * scale, next[1] * scale);
                });
                shape.closePath();
                const g = new THREE.ExtrudeGeometry(shape, { depth: d.flightThickness * scale, bevelEnabled: false, curveSegments: 3 });
                // ExtrudeGeometry emits the back cap, front cap and rim in that order.
                const [caps, rim] = g.groups;
                const capSize = caps.count / 2;
                g.clearGroups();
                g.addGroup(caps.start, capSize, 0);
                g.addGroup(caps.start + capSize, capSize, 1);
                g.addGroup(rim.start, rim.count, 2);
                const uv = g.getAttribute('uv');
                for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / (17.5 * scale), uv.getY(i) / (42 * scale));
                g.scale(profile.width ?? 1, 1, 1);
                g.translate(0, 0, -d.flightThickness / 2 * scale); g.rotateX(Math.PI / 2); return g;
            });
            const sharedFlightPaint = flightPaint(a.flightArtworkFaces ? null : a.flightArtwork);
            for (let i = 0; i < 4; i++) {
                // Looking between wings i and i+1, the back cap of i is on the
                // left and the front cap of i+1 is on the right.
                const backArtwork = getFlightArtworkFace(a, 2 * i);
                const frontArtwork = getFlightArtworkFace(a, (2 * i + 7) % flightArtworkFaceCount);
                const paints = a.flightArtworkFaces
                    ? [flightPaint(backArtwork), flightPaint(frontArtwork), sharedFlightPaint]
                    : sharedFlightPaint;
                const fin = mesh(wing, paints, d.flightStart);
                fin.rotation.z = i * Math.PI / 2; fin.name = 'flight-wing'; fin.castShadow = !clear;
                if (profile.rim && !backArtwork && !frontArtwork) {
                    const edge = asset(`flight-edge:${wingKey}`, () => new THREE.EdgesGeometry(wing, 35));
                    const edgePaint = asset(`flight-edge-paint:${a.flightSystem}:${a.flightColor}`, () => new THREE.LineBasicMaterial({
                        color: clear ? a.flightColor : new THREE.Color(a.flightColor).lerp(new THREE.Color('#a9bac5'), .35),
                        transparent: true, opacity: profile.rim, depthWrite: false }));
                    fin.add(new THREE.LineSegments(edge, edgePaint));
                }
            }
            return group;
        }
        function release(group) {
            group?.userData.assets?.forEach(entry => { entry.refs--; });
            if (group) group.userData.assets = null;
            // Keep reusable parts warm, while bounding GPU memory over a long career.
            if (cache.size > 80) for (const [key, entry] of cache) {
                if (entry.refs === 0) { entry.resource.dispose(); cache.delete(key); }
            }
        }
        function dispose() { cache.forEach(entry => entry.resource.dispose()); cache.clear(); }
        return { create, release, dispose };
    }
    let libraryPromise;
    function studioEnvironment(THREE) {
        const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 256;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#46505b'; ctx.fillRect(0, 0, 512, 256);
        for (const [x, width, light] of [[22, 95, '#f5f7fa'], [180, 28, '#acbbce'], [320, 135, '#e2eaf4']]) {
            const gradient = ctx.createLinearGradient(x, 0, x + width, 0);
            gradient.addColorStop(0, '#46505b'); gradient.addColorStop(.28, light);
            gradient.addColorStop(.72, light); gradient.addColorStop(1, '#46505b');
            ctx.fillStyle = gradient; ctx.fillRect(x, 25, width, 180);
        }
        const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
        texture.mapping = THREE.EquirectangularReflectionMapping; return texture;
    }
    function loadThree(url) {
        if (root.DartsThree?.WebGLRenderer) return Promise.resolve(root.DartsThree);
        if (!libraryPromise) libraryPromise = new Promise((resolve, reject) => {
            const script = document.createElement('script'); script.src = url; script.async = true;
            script.onload = () => root.DartsThree?.WebGLRenderer ? resolve(root.DartsThree) : reject(new Error('3D library unavailable'));
            script.onerror = () => { script.remove(); reject(new Error('3D library unavailable')); };
            document.head.appendChild(script);
        }).catch(error => { libraryPromise = null; throw error; });
        return libraryPromise;
    }
    root.dartModel = Object.freeze({ normalize, dimensions, shaftLengths, radiusAt, cutAt, gripCutAt, tipRadiusAt, tipStyles, profiles, outlines, scale, maxGripRegions, normalizeGripRegions, validGripRegions, legacyGripRegions, rescaleGripRegions, barrelDiameterRange, normalizeBarrelDiameter, defaultBarrelDiameter, createFactory, loadThree, studioEnvironment, drawFlight,
        normalizeFlightSystem, flightSystemProfile, flightSystemPartColor, integratedStemProfile, cupLockShaftProfile,
        barrelLengthRange, normalizeBarrelLength, barrelNoses, normalizeBarrelNose,
        tipLengthRange, normalizeTipLength, tipStylesWithFullGrip, tipFinishes, normalizeTipFinish, tipJoints, normalizeTipJoint,
        barrelPaintSectionCount, normalizeBarrelPaint, validBarrelPaint,
        barrelPaintRanges, barrelPaintBands, normalizeRearGripPattern, barrelRecessLimits, normalizeBarrelRecesses, validBarrelRecesses, rescaleBarrelRecesses, barrelBodyRadiusAt,
        referenceGripPatterns, hasReferenceGrip, drawBarrelGripSurface,
        shaftInscriptionLimit, shaftInscriptionFontSize, normalizeShaftInscription, shaftInscriptionLayout, clearShaftOpacity, hasClearSeparateShaft,
        measureShaftInscription, integratedPartColorFields, normalizeIntegratedPartColor,
        flightArtworkFaceCount, validFlightArtwork, validFlightArtworkFaces, packFlightArtworkFaces,
        getFlightArtworkFace, getFlightArtworkPreviewPair, loadFlightArtwork, registerFlightArtwork });
})(typeof window !== 'undefined' ? window : globalThis);
