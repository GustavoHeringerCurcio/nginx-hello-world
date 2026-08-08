const http = require('http');

// Generate a random ID for this specific server instance when it starts
const serverId = Math.random().toString(36).substring(7);

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    
    res.end(JSON.stringify({ 
        message: "Load Balancing Successful!",
        handledBy: `Server ID: ${serverId}` 
    }));
});

server.listen(3000, () => {
    console.log(`Backend ${serverId} running on port 3000`);
});