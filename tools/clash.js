// every script shares one global scope: the same top-level name in two files silently breaks one of them
const fs=require('fs'),path=require('path'),d=path.join(__dirname,'../js'),at={};let bad=0;
for(const f of fs.readdirSync(d)){const s=fs.readFileSync(path.join(d,f),'utf8');for(const m of s.matchAll(/^(?:async )?function\*? ?([\w$]+)|^class ([\w$]+)/gm)){const n=m[1]||m[2];(at[n]=at[n]||[]).push(f)}for(const m of s.matchAll(/^(?:const|let|var) ([\w$]+)=/gm))(at[m[1]]=at[m[1]]||[]).push(f)}
for(const n in at)if(at[n].length>1){bad++;console.log(n,at[n].join(', '))}
console.log(bad?bad+' clashes':'no clashes');process.exit(bad?1:0);
