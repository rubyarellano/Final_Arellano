function minimumPasses(m, w, p, n) {
    m = BigInt(m);
    w = BigInt(w);
    p = BigInt(p);
    n = BigInt(n);

    let candies = 0n;       
    let passes = 0n;         
    let answer = Infinity;   

    while (passes < answer) {
        let production = m * w;
        let remaining = n - candies;
        let passesWithoutBuying = (remaining + production - 1n) / production;
        answer = Number(BigInt(answer) < passes + passesWithoutBuying ? BigInt(answer) : passes + passesWithoutBuying);

        if (candies >= n) break;

        if (candies < p) {
            let needed = p - candies;
            let skip = (needed + production - 1n) / production;
            passes += skip;
            candies += skip * production;
            continue;
        }
        let canBuy = candies / p;
        candies %= p;
        let total = m + w + canBuy;
        m = total / 2n;
        w = total - m;

        passes += 1n;
        candies += m * w;
    }

    return answer;
}