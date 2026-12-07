const { readGrid } = require('../../utils');

const grid = readGrid('input.txt', cell => parseInt(cell, 10));

function walk(i, j, collection) {
    const curr = grid[i][j];
    if (curr === 9) {
        collection.add(`(${i},${j})`);
        return;
    }
    const candidates = [
        [i - 1, j], // north
        [i + 1, j], // south
        [i, j + 1], // east
        [i, j - 1], // west
    ];
    for (const [ii, jj] of candidates) {
        if (ii < 0 || ii >= grid.length || jj < 0 || jj >= grid[0].length) {
            continue;
        }
        if (curr + 1 === grid[ii][jj]) {
            walk(ii, jj, collection);
        }
    }
}

let sum = 0;
for (let i = 0; i < grid.length; ++i) {
    for (let j = 0; j < grid[i].length; ++j) {
        const cell = grid[i][j];
        const collection = new Set();
        if (cell === 0) {
            walk(i, j, collection);
            sum += collection.size;
        }
    }
}

console.log('Part 1');
console.log(sum);
