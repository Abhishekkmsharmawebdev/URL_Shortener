import express from "express"
import mongoose from "mongoose"
import {shortUrl,getOriginalUrl} from "./Controllers/url.js"

const app = express();
app.use(express.urlencoded({extended:true}))

mongoose.connect("mongodb+srv://abhishekkmgkp01_db_user:N6oxXvL9A4jHkitr@cluster0.oau2xgz.mongodb.net/",{
    dbName:"Nodejs_Mastery_Course"
}).then(()=>console.log("mongodb is connect.....!")).catch((err)=>console.log(err))


//rendering ejs file 

app.get('/',(req,res)=>{
    res.render("index.ejs",{shortUrl:null})
})
//shorting url logics

app.post('/short',shortUrl
)


// dynamic routing short url se longurl means to redirect to original url 
app.get('/:shortCode',getOriginalUrl)

const port =1000;

app.listen(port,()=>console.log(`server is ruuning at ${port}`))