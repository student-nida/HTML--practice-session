const http = require("http");

const server = http.createServer((req, res) => {

  res.writeHead(200, {
    "Content-Type": "text/html"
  });

  
  if (req.url === "/") {

    res.write(`
      <html>
      <head>
        <title>Home Page</title>
      </head>
      <body>
        <h1>Welcome to my Home Page</h1>

       <img
       src="https://blog.ccontrols.net/hubfs/AI-Generated%20Media/Images/please%20create%20picture%20of%201%20people%20working%20at%20the%20desk%20%20please%20put%20on%20the%20desk%20two%20monitores%20%20Person%20meds%20to%20look%20like%20profesional%20person%20working%20on%20el-1.png"
       alt="Engineering Workspace" width="500" height="300"/>

        <p>Hello everyone</p>

        <a href="/about">About</a>
        <a href="/contact">Contact</a>
        <a href="/services">Services</a>
      </body>
      </html>
    `);

  }

  
  else if (req.url === "/about") {

    res.write(`
      <h1>About Us</h1>
      <p>This is me, Nida Khan.</p>
       <a href="/">Home</a>
    `);

  }

  
  else if (req.url === "/contact") {

    res.write(`
      <h1>Contact</h1>

      <form action="/submitForm" method="POST">

        <input type="text" name="username" placeholder="Enter your Name">
        <br><br>

        <input type="email" name="email" placeholder="Enter your Email">
        <br><br>

        <input type="password" name="password" placeholder="Enter your password">
        <br><br>

        <button type="submit">Submit</button>

      </form>


      <a href="/">Home</a>
      
    `);

  }

  
  else if (req.url === "/services") {

    res.write(`
      <h1>OurServices</h1>
      
       <a href="/">Home</a>
     
      
    `);

  }
  
else if (req.url === "/submitForm" && req.method === "POST") {

    let body = [];

    req.on("data", (chunks) => {

        console.log("Received Chunks:", chunks);

        body.push(chunks);

    });

    req.on("end", () => {

        const buffer = Buffer.concat(body);

        console.log("Form Data Buffer:", buffer);

        console.log("Form Data String:", buffer.toString());

        res.end("Form Submitted Successfully!");

    });

}
    

  else {
    res.write("404 Page Not Found");
  }

  

});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
