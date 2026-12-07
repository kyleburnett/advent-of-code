const fs = require('fs');

const program = fs.readFileSync('input.txt', 'utf-8').trim();
const instructions = {};
const pattern = 'roygbv';
const distancePriorities = {};
let pos = 'r';
for (let i = 0; i < program.length; ++i) {
    const c = program[i];
    if (typeof instructions[c] === 'undefined') {
        instructions[c] = 0;
    }
    instructions[c]++;
}
for (let i = 0; i < pattern.length; ++i) {
    const c = pattern[i];
    distancePriorities[c] = [c];
    for (let next = ((i - 1) < 0 ? 5 : (i - 1)); next !== i; next = ((next - 1) < 0 ? 5 : (next - 1))) {
        distancePriorities[c].push(pattern[next]);
    }
}
let distance = 0;
while (true) {
    let done = true;
    for (let i = 0; i < pattern.length; ++i) {
        const c = pattern[i];
        if (instructions[c] > 0) {
            done = false;
            break;
        }
    }
    if (done) break;
    const priorities = distancePriorities[pos];
    for (let i = 0; i < priorities.length; ++i) {
        const p = priorities[i];
        if (instructions[p] > 0) {
            instructions[p]--;
            pos = p;
            distance += (6 - i);
            break;
        }
    }
}
console.log('Part 2');
console.log(distance);
