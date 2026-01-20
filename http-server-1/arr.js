const input=[1,2,3,4,5,6]
function transform(a){
  return a*2
}

const ans1=input.filter(i=>i%2==0)
console.log(ans1)
const ans=input.map(transform)
console.log(ans)