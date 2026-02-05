function printName(){
    console.log("hello");
};
 let obj={
    name:"satish",
    pin:12344,
 }

//  you can export only on thing at a times
//  module.export=printName;


//  ! then use this
module.export={
    printName,
    obj
}