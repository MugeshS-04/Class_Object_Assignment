class Student {
    //private - not accessable outside
    #name
    #rollno
    #dept
    #gender
    #age
    #marks
    #phno
    constructor(name, rollno, dept, gender, age, marks, phno) {
        this.#name = name
        this.#rollno = rollno
        this.#dept = dept
        this.#gender = gender
        this.#age = age
        this.#marks = marks
        this.#phno = phno
    }
    
    getDetails() {
        return {name : this.#name, rollno : this.#rollno, dept : this.#dept, age : this.#age, gender : this.#gender, marks : this.#marks, phno : this.#phno}
    }

    getMarks() {
        return {name : this.#name, rollno: this.#rollno, marks : this.#marks}
    }

    setMarks(marks1) {
        Object.assign(this.#marks, marks1)
    }

}

let stud1= new Student("Mugesh S", "22CSR123", "CSE", "Male", 21, {OS : 88, CV : 90, CN : 72, OOPS : 80}, "8248073370");

console.log(stud1.getDetails())
stud1.setMarks({OS : 45});
console.log(stud1.getMarks())

//no direct access
//console.log(stud1.#name)

