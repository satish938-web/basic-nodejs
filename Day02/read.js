import fs from 'fs';
// fs.readFile('a1.json','utf-8',(err,data)=>{
//     if(err) console.log(err.message);
//      const user = JSON.parse(data);
//      console.log(user);
    
// })
// fs.readFile('photo.jpg',(err,data)=>{
//     if(err) throw err;
//     console.log(data);
// })
const user = { name: "Ram", age: 25 };
fs.appendFile('data.json',JSON.stringify(user,2,2)
,
()=>{
    console.log("data appended");
}
)