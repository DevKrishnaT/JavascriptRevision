// simple funtion

function add(num1, num2) {
  return num1 + num2;
}

add(10 + 421235235);

// fucntion hold evariable

let isSame = function isSameValue(x, y) {
  return x === y;
};

console.log(isSame(1, 1));

// Arrow Function

let canVisit = (x) => {
  return x >= 18;
};

console.log(canVisit(23));
