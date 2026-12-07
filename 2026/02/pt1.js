const fs = require('fs');

const program = fs.readFileSync('input.txt', 'utf-8').trim();
const pattern = 'roygbv';
let pos = 'r';
let distance = 0;
for (let i = 0; i < program.length; ++i) {
    const c = program[i];
    const curr = pattern.indexOf(pos) + 1;
    const next = pattern.indexOf(c) + 1;
    if (curr === next) {
        distance += pattern.length;
    } else if (curr < next) {
        distance += (next - curr);
    } else {
        distance += (pattern.length - curr + next);
    }
    pos = c;
}
console.log('Part 1');
console.log(distance);
