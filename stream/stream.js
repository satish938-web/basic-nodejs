import fs, { createReadStream }  from 'fs'
let res=createReadStream('./file.txt',{
    highWaterMark:100,
   encoding: "utf-8"
})
// console.log(res);
// res.on("data",(chunk =>{
//     console.log(chunk);
// }))
// res.on('end',()=>{
//     console.log("file read completed");
// })

// ! file Readwith readable event

// res.on('readable',()=>{
// let chunk;
// while((chunk=res.read()!=null)){
//     console.log(chunk);
// }
// })
res.on("data", (chunk) => {
  console.log("chunk size:", chunk.length);
  console.log(chunk);
});