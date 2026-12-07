const fs = require('fs');

function backtrack({ goal, values }, ops) {
    let iter = 0;
    let test = values[iter++];
    for (const op of ops) {
        if (op === '+') {
            test += values[iter++];
        } else if (op === '*') {
            test *= values[iter++];
        } else {
            test = BigInt(`${test.toString()}${values[iter++].toString()}`);
        }
    }
    if (test === goal && ops.length === values.length - 1) {
        return goal;
    } else if (test > goal || ops.length === values.length - 1) {
        return false;
    }
    const candidate = [...ops, '*'];
    while (true) {
        const result = backtrack({ goal, values }, candidate);
        if (result) {
            return result;
        } else if (candidate[candidate.length - 1] === '*') {
            candidate[candidate.length - 1] = '+';
        } else if (candidate[candidate.length - 1] === '+') {
            candidate[candidate.length - 1] = '||';
        } else {
            return false;
        }
    }
}

const sum = fs.readFileSync('input.txt', 'utf-8').trim().split('\n').map(line => {
    const [goalStr, valuesStr] = line.split(': ');
    const goal = BigInt(goalStr);
    const values = valuesStr.split(' ').map(val => BigInt(val));
    const result = backtrack({ goal, values }, []);
    return result ? result : 0n;
}).reduce((prev, curr) => prev + curr, 0n);
console.log('Part 2');
console.log(sum);
