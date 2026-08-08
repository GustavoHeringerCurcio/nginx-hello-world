const http = require("http");
const server = http.createServer((req, res) => {
    //Set Headers to indicate we are returning JSON data
    res.writeHead(200, { "Content-Type": "application/json"})

    //Return a simple message and the exact path the user requested
    res.end(JSON.stringify({
        message: "Success! You hit the hidden Node.js API",
        requestedPath: req.url
    }));
});

//The server listens internally on port 3000
server.listen(3000, () => {
    console.log("Backend running on port 3000")
})