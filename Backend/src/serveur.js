import express from 'express'
import path from 'path'
import { ENV } from './config/env.js'

const app = express()
const __dirname = path.resolve();

app.get("/api/hello",(req,res)=>{
    res.status(200).json({message:"Hello from the server!"});
});

app.get("/test", (req, res) => {
    console.log("REQUÊTE REÇUE");
    res.send("OK");
});


if (ENV.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'client/build')));
}
app.listen(ENV.PORT,()=>console.log(`Server is running on port ${ENV.PORT}`));
