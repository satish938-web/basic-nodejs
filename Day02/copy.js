const fs = require('fs');
const { json } = require('stream/consumers');
const data = {name:"satish",role:"developer"}
fs.writeFile('a1.json',JSON.stringify(data),
    (err,data)=>{
    if(err) console.log(err.message);
    else console.log("data is written");
})