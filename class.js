class Student{
    constructor(sId, sName){
        this.id = sId;
        this.name = sName
        this.school = 'United International University';
    }
}

const student1 = new Student(1, 'Shahriar');
const student2 = new Student(2, 'Sojib');
const student3 = new Student(3, 'Moon');
console.log(student1, student2, student3);