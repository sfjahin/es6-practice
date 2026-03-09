// function doubleIt(num) {
//     return num *2;
// }

// console.log(doubleIt(5));

// const triple = function tripleIt(num){
//     return num * 3;
// }

// console.log(triple(5));

//arrow function

const give5 = () => 5;
const doubleIt = num => num * 2;
const add = (x, y) => x + y;
const bishalFunction = (x, y) => {
    const mul = x * 2;
    const sum = x + y;
    const result = mul + sum;
    return result;
}

console.log(give5());
console.log(doubleIt(5));
console.log(add(100, 100));
console.log(bishalFunction(2, 3));