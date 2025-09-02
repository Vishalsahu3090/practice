let arr = [1, 2, 3, 4, 5];

arr.push(6); // [1, 2, 3, 4, 5, 6]

arr.pop(); // [1, 2, 3, 4, 5]

arr.unshift(0); // [0, 1, 2, 3, 4, 5]

arr.shift(); // [1, 2, 3, 4, 5]

let squared = arr.map(num => num * num); // [1, 4, 9, 16, 25]

let evens = arr.filter(num => num % 2 === 0); // [2, 4]

let sum = arr.reduce((acc, curr) => acc + curr, 0); // 15

arr.forEach((num, index) => {
  console.log(`Index ${index}: ${num}`);
});

let found = arr.find(num => num > 3); // 4

let hasEven = arr.some(num => num % 2 === 0); // true

let allPositive = arr.every(num => num > 0); // true

let includesThree = arr.includes(3); // true

let index = arr.indexOf(4); // 3

let sliced = arr.slice(1, 4); // [2, 3, 4]

arr.splice(2, 1, 99); // removes 3, adds 99 => [1, 2, 99, 4, 5]

arr.sort((a, b) => a - b); // [1, 2, 4, 5, 99]

arr.reverse(); // [99, 5, 4, 2, 1]

let combined = arr.concat([100, 101]); // [99, 5, 4, 2, 1, 100, 101]

let joined = arr.join('-'); // "99-5-4-2-1"

let nested = [1, [2, 3], [4, [5]]];
let flat = nested.flat(Infinity); // [1, 2, 3, 4, 5]

let x = 1, y = 2;
[x, y] = [y, x];
console.log(x, y); // 2 1

console.log([1, 2] + [1, 2]); // 1,21,2



