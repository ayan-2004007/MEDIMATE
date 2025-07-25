const normalize = (text) => text.toLowerCase().trim();

const chooseDisease = (candidates, extractedSymptoms) => {
    if (!Array.isArray(extractedSymptoms) || extractedSymptoms.length === 0) {
        console.warn("chooseDisease: Invalid or empty extractedSymptoms.");
        return null;
    }

    const userSymptoms = extractedSymptoms.map(normalize);
    const genericSymptoms = new Set([
        "fatigue", "pain", "nausea", "dizziness", "weakness", "fever"
    ]);

    const scored = candidates.map(({ symptoms, commonality, ...disease }) => {
        let score = 0;
        let maxScore = 0;

        const matchedPrimary = [];
        const matchedSecondary = [];

        symptoms.forEach(sym => {
            const name = normalize(sym.name);
            const isMatched = userSymptoms.includes(name);
            maxScore += sym.weight;

            if (isMatched) {
                score += sym.weight;
                if (sym.type === "primary") matchedPrimary.push(name);
                else matchedSecondary.push(name);
            }
        });

        const precision = score / maxScore || 0;
        const matchCount = matchedPrimary.length + matchedSecondary.length;

        let totalScore = score + (precision * 3) + (commonality * 1);

        // Penalize if all matched symptoms are generic
        const matched = matchedPrimary.concat(matchedSecondary);
        if (matched.length > 0 && matched.every(sym => genericSymptoms.has(sym))) {
            totalScore *= 0.8;
        }

        return { disease: { ...disease, symptoms, commonality }, score: totalScore };
    }).filter(entry => entry.score > 0);

    if (scored.length === 0) {
        console.warn("chooseDisease: No matching disease found.");
        return null;
    }

    scored.sort((a, b) => b.score - a.score);
    return scored[0].disease;
};

export default chooseDisease;
