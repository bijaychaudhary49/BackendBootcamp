// Day one: Filesystem and HTTP

// common js
// const filesystem  = require ('fs')

// ES module
// import filesystem from "fs"

// filesystem CRUD operation
const fs = require("fs");

// Write
// fs.writeFile(__filename, data, callbacks)
// way of creating file
// fs.writeFile("data.txt", "This is the day 1", (error) => {
//   if (error) {
//     console.log("error=", error);
//   } else {
//     console.log("file created");
//   }
// });

// append / update
// fs.appendFile("data.txt", "\nupdating the file", (error) => {
//   if (error) {
//     console.log("error=", error);
//   } else {
//     console.log("data updated");
//   }
// });

// copy
// fs.copyFile("data.txt","./copy/data-copy.txt", (error)=>{
//  if (error) {
//     console.log("error=", error);
//   } else {
//     console.log("file copied successfully");
//   }
// })

// unlink or delete
// fs.unlink("data-copy.txt", (e)=>{
//     if(e){
//         console.log("error", e)
//     }
//     else{
//         console.log("file deleted successfully")
//     }
// })

// rm or rmdir

// rm used to remove the file inside the folder only
// fs.rm("./copy/data-copy.txt",(e)=>{
//     if(e){
//         console.log("error", e)
//     }
//     else{
//         console.log("file deleted successfully")
//     }})

// rmdir = removes empty folder only
// fs.rmdir("./copy", (e) => {
//   if (e) {
//     console.log("error", e);
//   } else {
//     console.log("file deleted successfully");
//   }
// });


// fs.rmdir("./copy",{recursive:true}, (e) => {
//   if (e) {
//     console.log("error", e);
//   } else {
//     console.log("folder deleted successfully");
//   }
// });

// read
// first it creates buffer and to show that buffer we use toString() method to convert the buffer value into string 
// fs.readFile("data.txt",(error, data)=>{
//     if(error){
//         console.log("error",error)
//     }else{
//         console.log("read file", data.toString())
//     }
// })


