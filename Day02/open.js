const fs = require('fs');
if (!fs.existsSync("file")) {
  fs.mkdirSync("file");
}

fs.renameSync('file.text','file/readmd.text');
console.log('file successfully renamed');