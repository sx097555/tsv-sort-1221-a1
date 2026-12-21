import f from'fs'
let[n]=f.readdirSync('/input')
f.writeFileSync('/output/'+n.slice(0,-2)+'out',(f.readFileSync('/input/'+n)+'').match(/.+/g).map((r,i)=>[r.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))+'\0',i+1e5,r]).sort().map(x=>x[2]+'\n').join``)
