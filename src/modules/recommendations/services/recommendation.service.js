function cosineSimilarity(a, b) {
    const dot = a.reduce((s, v, i) => s + v * b[i], 0);
    const magA = Math.sqrt(a.reduce((s, v) => s + v * v, 0));
    const magB = Math.sqrt(b.reduce((s, v) => s + v * v, 0));
    return dot / (magA * magB);
}


export async function getRecommendations(userVector, videos) {
    return videos.map(v => ({
        videoId: v.id,
        score: cosineSimilarity(userVector, v.vector)
    })).sort((a, b) => b.score - a.score)
    .slice(0, 20);
}