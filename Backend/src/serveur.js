import express from 'express'

const app = express()

app.get("/api/hello",(req,res)=>{
    res.status(200).json({message:"Hello from the server!"});
});

app.get("/test", (req, res) => {
    console.log("REQUÊTE REÇUE");
    res.send("OK");
});

app.listen(3000,()=>console.log('Server is running on port 3000'));

