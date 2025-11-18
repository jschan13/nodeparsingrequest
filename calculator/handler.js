
const {sumRequestHandler} = require('./sum')


const requestHandler = (req, res) => {
  console.log(req.url, req.method);
  

if (req.url === '/') {
    res.write(`
      <html>
        <head><title>Pratice Set</title></head>
        <body>
        <h1>Welcome to Calculator</h1>
        <a href="/calculator">Go to Calculator</a>
        </body>
      </html>
    `);
    return res.end();
    }



else if (req.url === '/calculator' ) {
    res.setHeader('Content-Type', 'text/html');
    res.write(`
      <html>
        <head><title>Calculator</title></head>
        <body>
          <form action="/calculator-result" method="POST">
            <input type="number" name="num1" placeholder="First Number" required>
            <input type="number" name="num2" placeholder="Second Number" required>
            <input type="submit" value="sum">
          </form>
        </body>
      </html>
    `);
    return res.end();
  } 





else if (req.url === '/calculator-result' && req.method === 'POST') {
    return sumRequestHandler(req, res);
  }














res.setHeader('Content-Type', 'text/html');
res.write(`
  <html>
    <head><title>Calculator</title></head>
    <body>
      <h1>Page Not Found</h1>
 <a href="/">Go Back to Home</a>
    </body>
  </html>
`);
return res.end ();



  }

  

  exports.requestHandler = requestHandler;