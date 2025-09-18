// Input JSON
const data = {
    "keys": { "n": 4, "k": 3 },
    "1": { "base": "10", "value": "4" },
    "2": { "base": "2", "value": "111" },
    "3": { "base": "10", "value": "12" },
    "6": { "base": "4", "value": "213" }
};

// Extract k
const k = data.keys.k;
const m = k - 1; // degree of polynomial

// Convert JSON into (x, y) pairs
let points = [];
for (let key in data) {
    if (key === "keys") continue;
    const x = parseInt(key);
    const base = parseInt(data[key].base);
    const y = parseInt(data[key].value, base);
    points.push([x, y]);
}

// Take first k points
points = points.slice(0, k);

// Solve system of equations for quadratic ax^2 + bx + c
// Using matrix elimination (simple for 3 equations)
const [x1, y1] = points[0];
const [x2, y2] = points[1];
const [x3, y3] = points[2];

const A = [
    [x1 * x1, x1, 1],
    [x2 * x2, x2, 1],
    [x3 * x3, x3, 1]
];
const B = [y1, y2, y3];

// Solve using Cramer's rule
function determinant(m) {
    return (
        m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
        m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
        m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
    );
}

function replaceColumn(matrix, col, values) {
    let m = matrix.map(row => row.slice());
    for (let i = 0; i < 3; i++) {
        m[i][col] = values[i];
    }
    return m;
}

const D = determinant(A);
const Da = determinant(replaceColumn(A, 0, B));
const Db = determinant(replaceColumn(A, 1, B));
const Dc = determinant(replaceColumn(A, 2, B));

const a = Da / D;
const b = Db / D;
const c = Dc / D;

console.log("Polynomial: f(x) = " + a + "x^2 + " + b + "x + " + c);
console.log("c value:", c);
