import{readFileSync as r,writeFileSync as w,readdirSync as d}from"fs"
let f=d("/input")[0],k=s=>s.split("\t")[1].replace(/\d+/g,m=>m.padStart(99,0))
w("/output/"+f.slice(0,-3)+".out",r("/input/"+f,"utf8").slice(0,-1).split("\n").sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)|0).join("\n")+"\n")
