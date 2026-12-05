function canFinishMatchVisit(score, masterOut) {
    if (!Number.isInteger(score) || score < 2) return false;
    return masterOut ? getMasterOutCheckoutRoute(score).length > 0 : isAiCheckoutScore(score);
}

function recordMatchVisitStats(match, side, { startScore, endScore, scored, darts, bust = false, finished = false, masterOut = false }) {
    const stats = match.stats;
    const add = name => {
        const key = `${side}${name}`;
        stats[key] = (Number(stats[key]) || 0) + 1;
    };

    if (!bust) {
        if (scored >= 100 && scored < 140) add('HundredPlus');
        if (scored >= 140 && scored < 180) add('OneFortyPlus');
        if (scored >= 91 && scored < 131) add('NinetyOnePlus');
        if (scored >= 131 && scored < 170) add('OneThirtyOnePlus');
        if (scored >= 170 && scored < 180) add('OneSeventyPlus');
        if (finished && scored >= 100) add('TonPlusCheckouts');
    }

    // The visit that first leaves a finish is still part of the scoring phase.
    const leg = match.totalLegsPlayed || 0;
    const setupLegs = match.treblelessSetupLegs ??= {};
    if (setupLegs[side] === leg || !Number.isInteger(startScore)) return;
    const startedOnFinish = canFinishMatchVisit(startScore, masterOut);
    if (!startedOnFinish && darts?.length && darts.every(Boolean)
        && !darts.some(dart => !dart.fallen && dart.mult === 3 && dart.points > 0)) add('TreblelessVisits');
    if (startedOnFinish || finished || (!bust && canFinishMatchVisit(endScore, masterOut))) setupLegs[side] = leg;
}
