const fs = require('fs');

const map = fs.readFileSync('input.txt', 'utf-8')
    .trim()
    .split('\n')
    .map(line => parseInt(line, 10))
    .reduce((prev, curr) => {
        prev.set(curr, prev.has(curr) ? prev.get(curr) + 1 : 1);
        return prev;
    }, new Map());
const result = [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3).map(val => val[0]).reduce((prev, curr) => prev * curr, 1);
console.log('Part 1');
console.log(result);
