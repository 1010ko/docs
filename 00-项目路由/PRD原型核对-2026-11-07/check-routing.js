const fs=require('fs'),path=require('path');
const DOCS='D:/fml/docs-master/docs', PROTO='D:/fml/prototype-master/prototype';
const R=path.join(DOCS,'00-项目路由/FuloMa目录路由.md');
const lines=fs.readFileSync(R,'utf8').split(/\r?\n/);
let end='',sec='';const badP=[],badD=[],regP=new Set(),regD=new Set();
const endMap={'平台端':'admin','企业端':'enterprise','供应商端':'supplier','商户端':'merchant','消费端':'consumer'};
let endDir='';
lines.forEach((l,i)=>{
 const m=l.match(/^## (.+)/); if(m){ sec=m[1]; for(const k in endMap) if(sec.startsWith(k+'（')){end=k;endDir=endMap[k];} }
 if(!l.startsWith('|')) return;
 const cells=l.split('|').slice(1,-1).map(s=>s.trim());
 // prototype refs
 (l.match(/[a-z]+\/[a-z0-9-]+\.html|(?<![\/\w])[a-z0-9-]+\.html/g)||[]).forEach(p=>{
   let full=p.includes('/')?p:(endDir+'/'+p); if(/^(prototype|layout)\//.test(full)) return;
   regP.add(full); if(!fs.existsSync(path.join(PROTO,full))) badP.push(`${i+1} [${end}] ${p}`);
 });
 (l.match(/\.\.\/[^`|)]+?\.md/g)||[]).forEach(d=>{
   const full=path.normalize(path.join(DOCS,'00-项目路由',d)); regD.add(full);
   if(!fs.existsSync(full)) badD.push(`${i+1} [${end}] ${d}`);
 });
});
console.log('== 失效原型路径 '+badP.length); badP.forEach(x=>console.log(x));
console.log('== 失效 PRD 路径 '+badD.length); badD.forEach(x=>console.log(x));
console.log('== 未登记原型页');
for(const e of Object.values(endMap)) fs.readdirSync(path.join(PROTO,e)).filter(f=>f.endsWith('.html')).forEach(f=>{ if(!regP.has(e+'/'+f)) console.log(e+'/'+f)});
console.log('== 未登记 PRD');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(d,x.name)):[path.join(d,x.name)]);
['01-平台端','02-企业端','03-供应商端','04-商户端','05-消费端'].forEach(e=>walk(path.join(DOCS,e)).filter(f=>f.endsWith('.md')&&!/99-归档/.test(f)).forEach(f=>{if(!regD.has(path.normalize(f))) console.log(path.relative(DOCS,f))}));
