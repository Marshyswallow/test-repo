const express=require("express")
const app=express()

const users=[{
  name:"john",
  kidneys:[{
    healthy:false,
  }]
}];

app.use(express.json()) 
app.get('/',function(req,res){
  const johnKidneys=users[0].kidneys
  const noOfKidneys=johnKidneys.length
  const noOfHealthyKIdneys=johnKidneys.filter(h=>h.healthy).length
  const noOfUnhealthyKidneys=noOfKidneys-noOfHealthyKIdneys

  res.json({
    noOfKidneys,
    noOfHealthyKIdneys,
    noOfUnhealthyKidneys
  })
})

app.post('/',function(req,res){
  const isHealthy=req.body.isHealthy
  users[0].kidneys.push({
    healthy:isHealthy
  })

  res.json({
    msg:"done!"
  })
})

app.put('/', function(req, res) {
  for (let i = 0; i < users[0].kidneys.length; i++) {
    users[0].kidneys[i].healthy = true;
  }

  res.json({
    msg: "All kidneys are now healthy"
  });
});

app.delete('/',function(req,res){
  if(unhealthyKidney){
    users[0].kidneys=users[0].kidneys.filter(h=>h.healthy)
  res.json({
    msg:"all kidneys are now healthy"
  })
}
else{
  res.statusCode(411).json({
    msg:"you have no bad kidneys"
  })
}
  
})

function isthereOneunhealthy(){
  let unhealthyKidney=false;
  for(let i=0;i<users[0].kidneys.length;i++){
    if(!users[0].kidneys.healthy){
      unhealthyKidney=true;
    }
  }
  return unhealthyKidney;
}

app.listen(3000,function(){
  console.log('hello world!')
})