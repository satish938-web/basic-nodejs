// const buf = Buffer.from('hcwl');
// console.log(buf);
// const buf = Buffer.from([68, 65])
// const buf1 = Buffer.from("Hello");
// const buf2 = Buffer.from(buf1);
// const buf1 = Buffer.from([65,66,67])
// console.log(buf1.toString());
// console.log(buf2.toString());
// const buf = Buffer.alloc(10);
// const buf = Buffer.allocUnsafe(10);
// buf.fill(0);

// console.log(buf);
// const buf = Buffer.alloc(10);

// buf.write("Hello");
// buf.write("World",5);

// console.log(buf.toString()); // HelloWorld
// const buf = Buffer.alloc(10);

// buf.write("Hi", 0, 10, "ascii");
// console.log(buf.toString());
// const buf = Buffer.alloc(6);

// buf.write("NodeJS");
// buf.write("Hi", 0);

// console.log(buf.toString()); // HiodeJS
const fs = require("fs");

const stream = fs.createReadStream("read.md",{
    highWaterMark:5
});

stream.on("data", (chunk) => {
  console.log(chunk.toString());
});
