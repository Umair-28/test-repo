const http = require('http')
const fs = require("fs")

const server = http.createServer()

server.on('listening', () => console.log("Server is listening/.."))

server.on('request', (req,res) => {
    if(req.url === "/"){
        res.end(fs.readFileSync("index.html"))
        return
    }
    
    if(req.url == "/upload"){
        const name = req.headers['file-name']
        req.on('data', chunck => {
            fs.appendFileSync(name,chunck)
            console.log("recevied chuck", chunck.length)
        })
        res.end("UPLOADED!!!")
    }    
})

server.listen(8000)