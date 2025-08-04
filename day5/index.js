// for (let i = 0; i <= 10; i++) {
//   console.log(i);
// }

// document.write("hello");

// let x=10
// console.log(x);

// for(let i =0 ;i<5;i++){
//     console.log(i);
// }

// setTimeout(function(){
// let x=10
// console.log(x)
// },2000)

// setTimeout(function(){

//     console.log("heba");

// },2000)
// console.log(global);

// console.log(window);  error

// console.log(document);

////////////////////////////////////////////////////////////////////////////////////////////////
// import custom modules
// let { printms, h, obj } = require("./index1");
// printms("ali");
// console.log(obj);
// obj.id = 10;
// obj.name = "ali";
// console.log(obj);
// console.log(h);

// let {printMsg,y,obj} =require("./index1")

//  printMsg("heba")

//  console.log(y);

//  console.log(obj);
// (function(){

//     let {printMsg,y,obj} =require("./index1")

//  printMsg("heba")

//  console.log(y);

//  console.log(obj);
// })(requie,module,exporte,__filename,__dirname)

//require   function
//module   module.exports
//exports   object for exports
// console.log(__filename)
//console.log(__dirname)
/////////////////////////////////////////////////
//require >> import
// sync read file
//const fs =require('fs')
// console.log(fs)
// let data=fs.readFileSync('./data.txt',{encoding:'utf8'})
// let data1=JSON.parse(fs.readFileSync('./todo.json'))
// console.log(data)
// console.log(data1)


// let data = fs.readFileSync('./data.txt',{encoding: 'utf8'})

// console.log(data);

// console.log("finished");

//async read file
// fs.readFile('./data.txt',{encoding: 'utf8'},function(err,data){
//     if(err){
//         console.log(err.message);
//     }
//     console.log(data);

// })
// console.log("finished");
///////////////////////////////////////
// sync write file

 //let newTxt="\n Hello world from node js\n "
// fs.writeFileSync('./data.txt',newTxt)
// console.log("finsh")
// fs.appendFileSync('./data.txt',newTxt)

// fs.writeFileSync('./data.txt',newTxt)
// console.log("finished");
// fs.appendFileSync('./data.txt',newTxt)
// console.log("finished");

// fs.writeFile('./data.txt',newTxt,(err)=>{
// if(err){
//     console.log("sorry",err)
// }else{
//     console.log("sucsses")
// }
// })
// fs.appendFile('./data.txt',newTxt,(err)=>{
//     if(err){
//             console.log("sorry",err)
//         }else{
//             console.log("sucsses")
//         }  
// })
////////////////////////////////////////////////////////////////////
//process
const fs =require('fs')
const arr=process.argv
// console.log(arr)
let [,,command]=process.argv
console.log(command)
// if(command=="create"){
//const [,,,title]=process.argv
// var todo=JSON.parse(fs.readFileSync('todo.json','utf-8'))
// todo.push({title:title})
//fs.writeFileSync("todo.json",JSON.strigify({title:title}))
// }else if(command=="list"){
// var todo=JSON.parse(fs.readFileSync('todo.json','utf-8'))

//}else if(command=="delete"){
//}
