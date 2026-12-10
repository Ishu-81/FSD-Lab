const http = require('http');
console.log('Hello Welcome to FSD');
const server = http.createServer(
    (req, res) => {
        res.end('Welcome to FSD.Hello World!-24WH1A0581_A.Ishwarya');
    });
server.listen(3000, () => {
    console.log('Server is running on port 3000');
});

