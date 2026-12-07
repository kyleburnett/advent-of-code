const fs = require('fs');

let stones = fs.readFileSync('input.txt', 'utf-8').trim().split(' ').map(num => parseInt(num, 10));
const BLINKS = 25;
for (let i = 0; i < BLINKS; ++i) {
    let newStones = [];
    for (const stone of stones) {
        const str = stone.toString();
        if (stone === 0) {
            newStones.push(1);
        } else if (str.length % 2 === 0) {
            const left = str.slice(0, str.length / 2);
            const right = str.slice(str.length / 2);
            newStones.push(parseInt(left, 10), parseInt(right, 10));
        } else {
            newStones.push(stone * 2024);
        }
    }
    stones = newStones;
}
console.log('Part 1');
console.log(stones.length);
