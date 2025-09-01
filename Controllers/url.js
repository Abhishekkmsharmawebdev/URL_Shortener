  
  import {Url} from "../Models/Url.js"
  import shortid
    from "shortid";
  export const shortUrl=async(req,res)=>{
const longUrl = req.body.longUrl;

const shortCode
 = shortid.generate();
 const shortUrl =`http://localhost:1000/${shortCode}`



 // save to dataabase

 const newUrl = new Url({shortCode
    ,longUrl
 })
 await newUrl.save();
 console.log("shorturl saved",newUrl)
 res.render("index.ejs",{shortUrl});
} 

export const getOriginalUrl = async(req,res)=>{
 
const  shortCode = req.params.shortCode


// find on database


const OriginalUrl = await Url.findOne({shortCode

})

if(OriginalUrl){
    res.redirect(OriginalUrl.longUrl)
}else{
    res.json({message:"invalid shortcode "

});

}
//    res.json({message:"longUrl",shorCode:shortCode})

}