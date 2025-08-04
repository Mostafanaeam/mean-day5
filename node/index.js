// // first way
// let x = 100;

// function printmos(mos){
//     console.log(mos)
// }

// let obj={
//     id:1,
//     name:'mostafa'
// }
// module.exports={x,obj,printmos}

// // second way

// module.exports = {
//     x: 180,
//     obj: {
//       id: 1,
//       name: "mostafa",
//     },
//     printmos: (mos) => {
//       console.log(mos);
//     },
//   };

// //   third way

// let y = {}

// y.x = 100;

// y.printmos = (mos) => {
//     console.log(mos);
//   }

// y.obj = {
//     id: 1,
//     nae: "mostafa",
//   }

// module.exports = y

// console.log(__filename)
// console.log(__dirname)

// const fs = require('fs')
// console.log(fs)

// let data = fs.readFileSync('./alpha.txt' , {encoding:'utf-8'})
// let data1 = JSON.parse(fs.readFileSync('./todo.json'))

// console.log(data)
// console.log(data1)
// fs.readFileSync('./alpha.txt' , {encoding:'utf-8'},function(err,data){
//     if(err){
//         console.log(err.message);
//     }
//     console.log(data);
// })

// let newText = "\n go to hell bro"
// console.log("finish")
// fs.appendFile('./alpha.txt' , newText, (err)=>{
//     if(err){
//         console.log(err)
//     }else{
//         console.log("go to hell")
//     }
// })

// const fs = require('fs');
// const arr=process.argv

// let [,,command]=process.argv
// console.log(command)
// if(command=="create"){
// const [,,,title]=process.argv
// var todo=JSON.parse(fs.readFileSync('todo.json','utf-8'))
// todo.push({title:title})
// fs.writeFileSync("todo.json",JSON.strigify({title:title}))
// }else if(command=="delete"){
// }
/////////////////////////////////////////

const fs = require("fs");

// fs.appendFile("./data.tet", "Hello world", (err) => {
//   if (err) console.log(err);
//   console.log("File");
// });

const command = process.argv[2];

let todo = JSON.parse(fs.readFileSync("./todo.json"));
const id = process.argv[3];

switch (command) {
  case "update":
    const newN = process.argv[4];
    todo.forEach((name, i) => {
      if (name.id == id) todo[i].name = newN;
    });

    fs.writeFile("./todo.json", JSON.stringify(todo), (err) => {
      if (err) console.log(err);
      else console.log("Done");
    });

    break;
  case "delete":
    todo = todo.filter((name) => {
      if (name.id == id) {
        return false;
      }
      return true;
    });

    fs.writeFile("./names.json", JSON.stringify(names), (err) => {
      if (err) console.log(err);
      else console.log("Done");
    });

    break;

  default:
    break;
}
