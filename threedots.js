const ages = [2, 3, 4, 6, 7];
const ages2 = [2, 3, 4, 6, 7];
const ages3 = [2, 3, 4, 6, 7];

const agesAll = ages.concat(ages2).concat(ages3).concat([69]);
const agesAll2 = [ages, ages2, ages3];
const agesAll3 = [...ages, ...ages2, ...ages3];

// console.log(agesAll);
// console.log(agesAll2);
// console.log(agesAll3);

const max = Math.max(...agesAll3);

console.log(max);