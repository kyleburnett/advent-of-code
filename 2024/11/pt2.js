const fs = require('fs');
const { memoize } = require('../../utils');

let stones = fs.readFileSync('input.txt', 'utf-8').trim().split(' ');
const BLINKS = 75;
const solve = memoize(function(stone, remaining) {
    if (remaining === 0) {
        return 1;
    }

    if (stone === '0') {
        return solve('1', remaining - 1);
    } else if (stone.length % 2 === 0) {
        const left = `${parseInt(stone.slice(0, stone.length / 2), 10)}`;
        const right = `${parseInt(stone.slice(stone.length / 2), 10)}`;
        return solve(left, remaining - 1) + solve(right, remaining - 1);
    } else {
        return solve((parseInt(stone, 10) * 2024).toString(), remaining - 1);
    }
});
const sum = stones.reduce((sum, stone) => sum + solve(stone, BLINKS), 0);
console.log('Part 2');
console.log(sum);
