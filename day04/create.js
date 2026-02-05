import fs from 'fs';
// try{
//     fs.writeFileSync('basic.text',"\nयटटय\n",{flag:"ax"});
//     console.log("file created");
// }
// catch(err){
//  console.log(err.code);
// }

// ?async method

// fs.writeFileSync('basic1.text1',"this is synchronous",(err)=>{
//  if(err) console.log(err.code);
//  console.log("file created");
// })

// ? then catch
// fs.promises.writeFile("basic.text1","this is then catch")
// .then(()=>console.log("created"))
// .catch((err)=>{console.log(err.code)})

// ? async await
// const data={"name":"satish","role":"developer"}
// try{
//     await fs.promises.writeFile("basic.json",JSON.stringify(data));
// } catch(err){
//     console.log(err.code);
// }
// console.log("message1");


// ? readfile

// const data = fs.readFileSync('basic.text','utf-8');
// console.log(data);

// ? using try catch
// try {
//     const data = fs.readFileSync('basic.text','utf-8')
//     console.log(data);
// } catch (error) {
//     console.log(error.code);
// }


// ! async
// console.log("message1");
// fs.readFile('basic.text','utf-8',(err,data)=>{
//     if(err) throw err;
//     console.log(data);
// })
// console.log("message2");

// ? then catch
// fs.promises.readFile('basic.text1','utf-8')
// .then(data => console.log(data))
// .catch(err => console.log(err.code))

// ? asyn await
// try {
//    const data =  await fs.promises.readFile('basic.json','utf-8');
//    console.log(JSON.parse(data));
// } catch (error) {
//      error.log(error)
// }

// ? appending /updating file name  ---- sync
// try {
//     fs.appendFileSync("basic.text1","this is anther data ⭐")
//     console.log('data is append');
// } catch (error) {
//     console.log(error);
// }


// ? using callback  ---- async
// fs.appendFile('basic.text1','this is another file appending using then catch',(err)=>{
//     if(err) console.log(err.code);
//     console.log('data is appending');
// })

// ? using then catch
// fs.promises.appendFile('basic.text1','this is another file appending using then catch\n')
// .then(()=>console.log('data is append')).catch(err=>console.log(err))

// ? sync await
// try {
//     await fs.promises.appendFile('basic.text1','\nthis is way to appending data using  await');
//     console.log('data appended');

// } catch (error) {
//     console.log(error.code);
// }

// ! Deleting  a file
// ? sync way
// try {
//     fs.unlinkSync('basic.text');
//     console.log('file deleted');
    
// } catch (error) {
//     if(error.code==='ENOENT')
//         console.log("file doesn't exist");
// }

// ? async way 
// !(1)
// fs.unlink('basic.text1',(err)=>{
//     console.log(err)})

//! 2
// then catch
// fs.promises.unlink('react.text')
// .then(()=>console.log('file has been delete'))
// .catch((err)=>{console.log(err)})

// !(3) async await
// try {
//     await fs.promises.unlink('basic.json');
//     console.log('deleted file');
// } catch (error) {
//      console.log(error.code);
// }


// ?  Rename   =>  it is method to move and rename file and folder 
//* sync method

// ! (1) 
// try {
//     fs.renameSync('backupdata.js','folderbackupdata.js');
// } catch (error) {
//     console.log(error);
// }


// !  using async
//   fs.rename('folderbackupdata.js','folder.js' ,()=>{});

// ! using then catch
// fs.promises.rename('folder.js','file.js').then(()=>{console.log("file renamed")}).catch(err =>console.log(err))

// ! using async await
// try {
//       await fs.promises.rename('file.js','files.js');
//       console.log('renamed');
// } catch (error) {
//     console.log(error);
// }