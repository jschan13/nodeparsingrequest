
const fs=require('fs');

const userrequestHandler=(req,res)=>{
  //console.log(req.url,req.headers,req.method);
 // process.exit();

 if(req.url==='/'){
  res.setHeader('Content-Type','text/html');
  res.write('<html>');
  res.write('<head><title>My First Page</title></head>');
  res.write('<body>');
  res.write("<h1>Enter yourr details</h1>");
 res.write('<form action="/submit-details" method="POST">');
  res.write('<input type="text" id="name" name="name" placeholder="Enter your name"<br><br>');
  res.write('<label for="gender">Gender:</label>');
  res.write('<input type="radio" id="male" name="gender" value="male">');
  res.write('<label for="male">Male</label>');
  res.write('<input type="radio" id="female" name="gender" value="female">');
  res.write('<label for="female">Female</label><br></br>');
  res.write('<button type="submit">Submit</button>');
    res.write('</form>');
    res.write('</body>');
  res.write('</html>');
  return res.end();
 }
  else if(req.url==='/products'){
     res.setHeader('Content-Type','text/html');
 res.write('<html>');
  res.write('<head><title>My First Page</title></head>');
  res.write('<body><h1>Checkout our products</h1></body>');
  res.write('</html>');
  return res.end();
  }
  else if(req.url.toLowerCase()==="/submit-details" && req.method=="POST")
    {
      const body=[];
      req.on('data',(chunk)=>{
        console.log(chunk);
        body.push(chunk);
        
      });
      req.on('end',()=>{
        const fullBody=Buffer.concat(body).toString();
       // console.log(fullBody);
        const params=new URLSearchParams(fullBody);
     //   const bodyObject={};
       // for(const [key,value] of params.entries()){
          //bodyObject[key]=value;
       // }
       const bodyObject=Object.fromEntries(params);
        console.log(bodyObject);
        fs.writeFileSync('userdetails.txt',JSON.stringify(bodyObject));
      });

 res.statusCode=302;
 res.setHeader('Location','/');
 return res.end();

     }
 res.setHeader('Content-Type','text/html');
 res.write('<html>');
  res.write('<head><title>My First Page</title></head>');
  res.write('<body><h1>wrong</h1></body>');
  res.write('</html>');
  res.end();
};


module.exports=userrequestHandler;