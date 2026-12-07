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
            antinodes.add(`(${positions[i][0]},${positions[i][1]})`);
            antinodes.add(`(${positions[j][0]},${positions[j][1]})`);
            let x, y, magnitude;
            if ((xdiff < 0 && ydiff < 0) || (xdiff > 0 && ydiff > 0)) {
                magnitude = 0;
                while (true) {
                    x = Math.min(positions[i][0], positions[j][0]) - magnitude * Math.abs(xdiff);
                    y = Math.min(positions[i][1], positions[j][1]) - magnitude * Math.abs(ydiff);
                    if (x >= 0 && x < grid.length && y >= 0 && y < grid[0].length) {
                        antinodes.add(`(${x},${y})`);
                    } else {
                        break;
                    }
                    magnitude++;
                }
                magnitude = 0;
                while (true) {
                    x = Math.max(positions[i][0], positions[j][0]) + magnitude * Math.abs(xdiff);
                    y = Math.max(positions[i][1], positions[j][1]) + magnitude * Math.abs(ydiff);
                    if (x >= 0 && x < grid.length && y >= 0 && y < grid[0].length) {
                        antinodes.add(`(${x},${y})`);
                    } else {
                        break;
                    }
                    magnitude++
                }
            } else {
                magnitude = 0;
                while (true) {
                    x = Math.max(positions[i][0], positions[j][0]) + magnitude * Math.abs(xdiff);
                    y = Math.min(positions[i][1], positions[j][1]) - magnitude * Math.abs(ydiff);
                    if (x >= 0 && x < grid.length && y >= 0 && y < grid[0].length) {
                        antinodes.add(`(${x},${y})`);
                    } else {
                        break;
                    }
                    magnitude++;
                }
                magnitude = 0;
                while (true) {
                    x = Math.min(positions[i][0], positions[j][0]) - magnitude * Math.abs(xdiff);
                    y = Math.max(positions[i][1], positions[j][1]) + magnitude * Math.abs(ydiff);
                    if (x >= 0 && x < grid.length && y >= 0 && y < grid[0].length) {
                        antinodes.add(`(${x},${y})`);
                    } else {
                        break;
                    }
                    magnitude++;
                }
            }
        }
    }
}
console.log('Part 1');
console.log(antinodes.size);
