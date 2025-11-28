function boardCutting(cost_y, cost_x) {
    let MOD = 1000000007;

    cost_y.sort((a, b) => b - a); 
    cost_x.sort((a, b) => b - a);  

    let rows = 1;   
    let cols = 1;   
    let yIndex = 0;
    let xIndex = 0;

    let total = 0;

    while (yIndex < cost_y.length && xIndex < cost_x.length) {

        if (cost_y[yIndex] > cost_x[xIndex]) {
            total = (total + cost_y[yIndex] * cols) % MOD;  
            rows++;   
            yIndex++;
        } 
        else {
            total = (total + cost_x[xIndex] * rows) % MOD;  
            cols++;   
            xIndex++;
        }
    }
    while (yIndex < cost_y.length) {
        total = (total + cost_y[yIndex] * cols) % MOD;
        rows++;
        yIndex++;
    }
    while (xIndex < cost_x.length) {
        total = (total + cost_x[xIndex] * rows) % MOD;
        cols++;
        xIndex++;
    }

    return total;
}
