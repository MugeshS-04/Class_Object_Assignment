const { DateTime } = require('luxon')

class Student {
    //private - not accessable outside
    #name
    #rollno
    #dept
    #gender
    #age
    #marks
    #phno
    reg_time
    constructor(name, rollno, dept, unv_loc, gender, age, marks, phno) {
        this.#name = name
        this.#rollno = rollno
        this.#dept = dept
        this.#gender = gender
        this.#age = age
        this.#marks = marks
        this.#phno = phno
        this.reg_time = DateTime.now().toFormat("yyyy-MM-dd HH:mm:ss z")
        this.setlocation(unv_loc)
    }
    
    getDetails() {
        return {name : this.#name, rollno : this.#rollno, dept : this.#dept, age : this.#age, gender : this.#gender, marks : this.#marks, phno : this.#phno, reg_time : this.reg_time}
    }

    getMarks() {
        return {name : this.#name, rollno: this.#rollno, marks : this.#marks}
    }

    setMarks(marks1) {
        Object.assign(this.#marks, marks1)
    }

    setlocation(unv_loc)
    {
        if(unv_loc == "india")
        {
            let obj = DateTime.fromFormat(this.reg_time, "yyyy-MM-dd HH:mm:ss z")
            this.reg_time = obj.setZone("Asia/Kolkata").toFormat("yyyy-MM-dd HH:mm:ss z")
        }
        else if(unv_loc == "america")
        {
            let obj = DateTime.fromFormat(this.reg_time, "yyyy-MM-dd HH:mm:ss z")
            this.reg_time = obj.setZone("America/Los_Angeles").toFormat("yyyy-MM-dd HH:mm:ss z")
        }
        else{
            let obj = DateTime.fromFormat(this.reg_time, "yyyy-MM-dd HH:mm:ss z")
            this.reg_time = obj.setZone("UTC").toFormat("yyyy-MM-dd HH:mm:ss z")
        }
    }

}

let stud1= new Student("Mugesh S", "22CSR123", "CSE", "america", "Male", 21, {OS : 88, CV : 90, CN : 72, OOPS : 80}, "8248073370");

console.log(stud1.getDetails())
stud1.setlocation()
stud1.setMarks({OS : 45});
stud1.setlocation("america")
console.log(stud1.getDetails())
stud1.setlocation("utc")
console.log(stud1.getDetails())
console.log(stud1.getMarks())

//no direct access
//console.log(stud1.#name)

