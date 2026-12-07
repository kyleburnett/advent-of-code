const fs = require('fs');
const { readGrid } = require('../../utils');

const grid = readGrid('test.txt', 'utf-8');
const set = new Set();

function fill(grid) {

}

for (let i = 0; i < grid.length; ++i) {
    for (let j = 0; j < grid[i].length; ++j) {
        const letter = grid[i][j];
        if (set.has(`${i},${j}`)) {
            continue;
        }
        fill();
        set.add(`${i},${j}`);



        if (typeof areas[letter] !== 'number') {
            areas[letter] = 0;
        }
        if (typeof perimeters[letter] !== 'number') {
            perimeters[letter] = 0;
        }
        areas[letter]++;
        // Top
        if (i === 0 || grid[i - 1][j] !== letter) {
            perimeters[letter]++;
        }
        // Left
        if (j === 0 || grid[i][j - 1] !== letter) {
            perimeters[letter]++;
        }
        // Right
        if (j === grid[0].length - 1 || grid[i][j + 1] !== letter) {
            perimeters[letter]++;
        }
        // Bottom
        if (i === grid.length - 1 || grid[i + 1][j] !== letter) {
            perimeters[letter]++;
        }
    }
}
console.log(areas);
console.log(perimeters);
// console.log('Part 1');
// console.log(sum);
