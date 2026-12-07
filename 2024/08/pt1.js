const { readGrid } = require('../../utils');

const grid = readGrid('input.txt', 'utf-8');
const antennas = new Map();
const antinodes = new Set();
for (let i = 0; i < grid.length; ++i) {
    for (let j = 0; j < grid[i].length; ++j) {
        const letter = grid[i][j];
        if (letter !== '.') {
            if (!antennas.has(letter)) {
                antennas.set(letter, []);
            }
            const positions = antennas.get(letter);
            positions.push([i, j]);
        }
    }
}
for (const positions of antennas.values()) {
    for (let i = 0; i < positions.length - 1; ++i) {
        for (let j = i + 1; j < positions.length; ++j) {
            const xdiff = positions[i][0] - positions[j][0];
            const ydiff = positions[i][1] - positions[j][1];
            let x1, y1, x2, y2;
            if ((xdiff < 0 && ydiff < 0) || (xdiff > 0 && ydiff > 0)) {
                x1 = Math.min(positions[i][0], positions[j][0]) - Math.abs(xdiff);
                y1 = Math.min(positions[i][1], positions[j][1]) - Math.abs(ydiff);
                x2 = Math.max(positions[i][0], positions[j][0]) + Math.abs(xdiff);
                y2 = Math.max(positions[i][1], positions[j][1]) + Math.abs(ydiff);
            } else {
                x1 = Math.max(positions[i][0], positions[j][0]) + Math.abs(xdiff);
                y1 = Math.min(positions[i][1], positions[j][1]) - Math.abs(ydiff);
                x2 = Math.min(positions[i][0], positions[j][0]) - Math.abs(xdiff);
                y2 = Math.max(positions[i][1], positions[j][1]) + Math.abs(ydiff);
            }
            if (x1 >= 0 && x1 < grid.length && y1 >= 0 && y1 < grid[0].length) {
                antinodes.add(`(${x1},${y1})`);
            }
            if (x2 >= 0 && x2 < grid.length && y2 >= 0 && y2 < grid[0].length) {
                antinodes.add(`(${x2},${y2})`);
            }
        }
    }
}
console.log('Part 1');
console.log(antinodes.size);
