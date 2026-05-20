const http = require("http")

const server = http.createServer((req, res)=>{
    res.end("Server is Runing")
})

server.listen(3000, ()=>{
    console.log("Server start");
    
})