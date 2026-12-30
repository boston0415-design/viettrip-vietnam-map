import './build-query-intent.mjs';
import './validate-road-conditions.mjs';
import { cp, mkdir, rm, access, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { Script } from 'node:vm';

const root=fileURLToPath(new URL('../',import.meta.url));
const output=resolve(root,'dist-pages');
const files=['index.html','guide','assets','_headers','_routes.json','manifest.webmanifest','sw.js'];
for(const file of files)await access(resolve(root,file));
await rm(output,{recursive:true,force:true});
await mkdir(output,{recursive:true});
for(const file of files)await cp(resolve(root,file),resolve(output,file),{recursive:true});

// Keep source scripts separate in development. Only the Pages build uses
// immutable packs. assets/packs and assets/css share the same relative URLs.
const entry=resolve(output,'index.html');
let html=await readFile(entry,'utf8');
const groups=new Map();
let section='map';
const add=(name,path)=>{
  if(!groups.has(name))groups.set(name,[]);
  const files=groups.get(name);
  files.push(path);
  return files.length===1?'<!--pack:'+name+'-->':'';
};
html=html.replace(/<link rel="stylesheet" href="\.\/(assets\/css\/[\w.-]+\.css)(?:\?[^"]*)?">/g,
  (_,file)=>add('style',file));
html=html.replace(/<script( defer)? src="\.\/(assets\/(?:js|vendor)\/[\w.-]+\.js)(?:\?[^"]*)?"><\/script>/g,
  (_,defer,file)=>{
    // Keep the two deferred presence scripts separate from normal scripts.
    // Start the shared DB and Maps SDK before parsing secondary features.
    if(file==='assets/js/10-runtime-guard.js')section='features';
    if(file==='assets/js/ai-place-hours.js')section='travel';
    return add(defer?'presence':section,file);
  });
const packs=resolve(output,'assets/packs');
await mkdir(packs,{recursive:true});
for(const [name,files] of groups){
  const css=name==='style';
  const sources=await Promise.all(files.map(path=>readFile(resolve(output,path),'utf8')));
  const body=sources.map((src,i)=>'/* '+files[i]+' */\n'+src).join(css?'\n':'\n;\n');
  if(!css)new Script(body,{filename:name+'.js'});
  const hash=createHash('sha256').update(body).digest('hex').slice(0,20);
  const filename=name+'.'+hash+(css?'.css':'.js');
  await writeFile(resolve(packs,filename),body);
  const url='./assets/packs/'+filename;
  const tag=css?'<link rel="stylesheet" href="'+url+'">':
    '<script'+(name==='presence'?' defer':'')+' src="'+url+'"></script>';
  html=html.replace('<!--pack:'+name+'-->',tag);
  if(name==='map')html=html.replace('</head>','<link rel="preload" as="script" href="'+url+'" fetchpriority="high">\n</head>');
  console.log(name,files.length,'files ->',filename,Buffer.byteLength(body),'bytes');
}
await writeFile(entry,html);
console.log('Cloudflare Pages output: dist-pages');
