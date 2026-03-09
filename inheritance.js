class Parent{
    constructor(){
        this.motherName = "Hasina";
    }
}

class Child extends Parent{
    constructor(cName){
        super();
        this.child = cName;
    }
    getFullName(){
        return this.motherName + ' is mother of ' + this.child;
    }
}

const child1 = new Child('Joy');
const child2 = new Child('Rasel');

console.log(child1, child2, child2.getFullName());