function sherlockAndMinimax(arr, p, q) {
    arr.sort((a, b) => a - b);

    let bestM = p;
    let bestScore = -1;

    function getMinDistance(x) {
        let minDist = Infinity;
        for (let i = 0; i < arr.length; i++) {
            let diff = Math.abs(arr[i] - x);
            if (diff < minDist) {
                minDist = diff;
            }
        }
        return minDist;
    }

    let candidates = [];

    candidates.push(p);
    candidates.push(q);

    for (let i = 0; i < arr.length - 1; i++) {
        let mid = Math.floor((arr[i] + arr[i+1]) / 2);
        if (mid >= p && mid <= q) {
            candidates.push(mid);
        }
    }
    for (let i = 0; i < candidates.length; i++) {
        let x = candidates[i];
        let score = getMinDistance(x);

        if (score > bestScore) {
            bestScore = score;
            bestM = x;
        }
    }

    return bestM;
}
