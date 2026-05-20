const http = require('http')

http.createServer((req, res)=>{
    res.writeHead(200, {
        "Content-Type":"text/Html"
    })
    res.write("<h1>welcome to node</h1>")
    res.end()

}).listen(3000, ()=>console.log("Server is Running"))