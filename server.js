const express = require("express");
const app=express();
const port=process.env.PORT || 3000;
app.use(express.static("frontend"));
console.log("i'm in server.js");
console.log("i'm in college");
app.listen(port, function() {
    console.log("server is running on port: http://localhost:"+port);
});