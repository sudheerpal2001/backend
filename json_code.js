const fs = require("fs")

const students ={
    name:"sudheer",
    "course":"mern"
}

fs.writeFile('student.json', JSON.stringify(students, null,2), (err)=>{
    if (err) {
        throw err
    }
    console.log("file created");
    
})