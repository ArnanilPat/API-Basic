 let express = require("express");

 let app = express();

 app.use(express.json()) // middleware ( use rest API) ********

 const notes = []


 app.post("/notes",(req,res)=>{

    console.log(req.body)

    notes.push(req.body)

    res.send("note created")
 })



 app.get("/notes",(req,res)=>{

    res.send(notes)

 })



 app.listen(3000,()=>{
    console.log("server is runnng on port 3000")
 })