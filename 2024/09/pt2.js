const fs = require('fs');

const str = fs.readFileSync('input.txt', 'utf-8').trim();
let currId = 0;
let type = 0;
const memory = [];
for (let i = 0; i < str.length; ++i) {
    const num = parseInt(str[i], 10);
    if (type === 0) {
        memory.push([num, currId++]);
    } else if (num > 0) {
        memory.push([num, '.']);
    }
    type = ++type % 2;
}
while (--currId > 0) {
    const swapIdx = memory.findIndex(([, id]) => id === currId);
    const [size, id] = memory[swapIdx];
    const availIdx = memory.findIndex(([availSize, id], idx) => {
        return id === '.' && availSize >= size && idx < swapIdx;
    });
    if (availIdx >= 0) {
        const [availSize] = memory[availIdx];
        memory.splice(swapIdx, 1, [size, '.']);
        memory.splice(availIdx, 1, [size, id], [availSize - size, '.']);
    }
}
let idx = 0;
let checksum = 0;
for (const [num, id] of memory) {
    for (let i = 0; i < num; ++i) {
        if (id !== '.') {
            checksum += (id * idx);
        }
        idx++
    }
}
console.log('Part 2');
console.log(checksum);
