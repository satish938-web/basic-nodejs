const fs = require('fs');
const user ={name:"satish",age:23,role:"developer"}
fs.writeFileSync('user1.json',JSON.stringify(user,null,2))
const buffer = Buffer.from('Binary Data Example');
fs.writeFileSync('buffer.txt',buffer,{encoding:'utf-8'});
fs.writeFileSync("file2.txt", "Hello Encoding", { encoding: "utf-8" });
fs.writeFileSync("file3.txt", "Overwrite content", { flag: "w" });
fs.writeFileSync("file3.txt", " Appended content", { flag: "a" });
