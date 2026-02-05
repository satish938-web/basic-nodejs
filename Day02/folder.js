import fs from 'fs';
// try{
//     await fs.mkdir("uploads/data",{recursive:true});
//     console.log("folder created ");
// }
// catch(err){
//     console.log(err.code);
// }
// const fsp = fs.mkdir("uploads/data1",{recursive:true})
// fsp.then(()=>{
// console.log("created");
// }).catch((err)=>console.log(err))

fs.rm("file",{ recursive: true, force: true },(err)=>{if(err) console.log(err.code)})