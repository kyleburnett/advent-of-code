const fs = require('fs');

const str = fs.readFileSync('input.txt', 'utf-8').trim();
let currId = 0;
let type = 0;
const memory = [];
for (let i = 0; i < str.length; ++i) {
    const num = parseInt(str[i], 10);
    if (type === 0) {
        memory.push(...(new Array(num).fill(currId++)));
    } else {
        memory.push(...(new Array(num).fill('.')));
    }
    type = ++type % 2;
}
let iterIdx = 0;
let swapIdx = memory.length - 1;
let checksum = 0;
while (iterIdx <= swapIdx) {
    if (memory[iterIdx] === '.') {
        while (memory[swapIdx] === '.') {
            swapIdx--;
        }
        memory[iterIdx] = memory[swapIdx--];
    }
    checksum += iterIdx * memory[iterIdx];
    iterIdx++;
}
console.log('Part 1');
console.log(checksum);
