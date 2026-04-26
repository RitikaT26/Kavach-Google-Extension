export async function analyseimg(file) {
    const simil = Math.floor(Math.random()*100);

    let risk="LOW";
    let action="Safe";

    if (simil>70) {
        risk="HIGH";
        action="Report/Block/Investigate";
    } else if (simil>40) {
        risk="MEDIUM";
        action="Monitor Usage";
    }

    return {
        simil,
        risk,
        action
    };
}