const person = {name: 'Shahriar', age: 27, job: 'google software engineer', background: {
    department: 'CSE',
    school: 'UIU' },
     Height: 5.8, Skill: 'Html, Css, Js'};
let name, age, job, background, skill, height;
 

// const job = person.job;
[age, job, background] = ['shahriar', 'google software engineer', 'CSE'];

console.log(age, job, background);

const school = person.background.school;
console.log(school)
