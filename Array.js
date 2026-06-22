let arr = [10, 12, 3, 4, 5, 2, 5, 3, 45, 42];

console.log(arr.join(" "));
arr.push(37);
console.log(arr.join(" "));
arr.pop();
console.log(arr.join(" "));
arr.unshift(20);
console.log(arr.join(" "));
arr.shift();
console.log(arr.join(" "));
console.log(arr.includes(10));
console.log(arr.indexOf(10));
console.log(arr.lastIndexOf(3));
console.log(arr.filter((x) => x % 2 != 0));
let sum = arr.reduce((acc , x) => acc + x , 0);
console.log(sum);


console.log(arr.sort((a , b) => a - b));
console.log(arr.sort((a , b) => b - a));


let copy = [...arr]

console.log(copy);
