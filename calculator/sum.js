const sumRequestHandler = (req, res) => {
console.log('Inside sumRequestHandler',req.url);
const body = [];
req.on('data', (chunk) =>  body.push(chunk));
req.on('end', () => {
  const bodyStr = Buffer.concat(body).toString();
  const params = new URLSearchParams(bodyStr);
  const bodyObj = Object.fromEntries(params);
  const result = parseFloat(bodyObj.num1) + parseFloat(bodyObj.num2);
  console.log('Sum is:', result);

  res.setHeader('Content-Type', 'text/html');
res.write(`
  <html>
    <head><title>Calculator</title></head>
    <body>
      <h1>Your Sum is ${result}</h1>
 <a href="/">Go Back to Home</a>
    </body>
  </html>
`);
return res.end();
});




}





exports.sumRequestHandler = sumRequestHandler;
