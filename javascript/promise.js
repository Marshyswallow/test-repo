const fs= require('fs');

function kiratsReadfile(){
  return new Promise(function (resolve,reject){
    fs.readFile("a.txt",'utf-8',function(err,data){
      if (err) reject(err)
        else resolve(data)
    })
  })
}

kiratsReadfile().then(function(data){
  console.log("file content")
  console.log(data)
})
.catch(function(err){
  console.log("error reading file",err)
})