// file system 

const fs = require("fs")

// fs.writeFile('demo.txt', 'this is node js file system',(err)=>{
//     if(err){
//       return  console.log("Error");
        
//     }
//     console.log("File Create");
    
// })

// fs.writeFileSync('demo1.txt', " hello this is node")
// console.log("file created");

// ! make folder

// fs.mkdir("MyFolder", (err)=>{
//     if(err){
//         throw err
//     }
//     console.log("Folder created");
    
// })

// ! read file

// fs.readFile("demo.txt", 'utf-8', (err, data)=>{
//     if(err){
//         throw err
//     }
//     console.log(data);
    
// })

// ! update file

// fs.appendFile("demo.txt", "\nthis is demo file updated", (err)=>{
//     if (err) {
//        throw err 
//     }
//     console.log("file updated");
    
// } )

//! delete file

// fs.unlink("demo.txt", (err)=>{
//     if (err) {
//        throw err 
//     }
//     console.log("file deleted");
    
// })