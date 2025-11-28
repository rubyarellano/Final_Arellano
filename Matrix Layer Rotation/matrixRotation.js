function matrixRotation(matrix, r) {
    let m = matrix.length;       
    let n = matrix[0].length;    
    let layers = Math.min(m, n) / 2;

    for (let layer = 0; layer < layers; layer++) {
        let elements = [];

        for (let j = layer; j < n - layer; j++) {
            elements.push(matrix[layer][j]);
        }
        for (let i = layer + 1; i < m - layer - 1; i++) {
            elements.push(matrix[i][n - layer - 1]);
        }
        for (let j = n - layer - 1; j >= layer; j--) {
            elements.push(matrix[m - layer - 1][j]);
        }
        for (let i = m - layer - 2; i > layer; i--) {
            elements.push(matrix[i][layer]);
        }

        let len = elements.length;
        let rotated = new Array(len);
        for (let i = 0; i < len; i++) {
            rotated[(i - r % len + len) % len] = elements[i];
        }

        let idx = 0;
       
        for (let j = layer; j < n - layer; j++) {
            matrix[layer][j] = rotated[idx++];
        }
        for (let i = layer + 1; i < m - layer - 1; i++) {
            matrix[i][n - layer - 1] = rotated[idx++];
        }
        for (let j = n - layer - 1; j >= layer; j--) {
            matrix[m - layer - 1][j] = rotated[idx++];
        }
        for (let i = m - layer - 2; i > layer; i--) {
            matrix[i][layer] = rotated[idx++];
        }
    }
    for (let i = 0; i < m; i++) {
        console.log(matrix[i].join(" "));
    }
}