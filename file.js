const fs = require("fs");
try{
const message = "Hello FSD,this is file module";
fs.writeFileSync("abc.text",message,'utf-8');
console.log("content is written");
}catch(err){
    console.log("error in writing",err);
}
const data = fs.readFileSync("abc.text",'utf-8');
console.log("24WH1A0597 :",data);
