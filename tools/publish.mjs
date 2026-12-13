// Pages serves the repository directly. Write immutable dependencies first and index.html last.
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,existsSync,mkdirSync,readdirSync} from 'node:fs';
import {posix as path} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const check=process.argv.includes('--check');
const digest=data=>createHash('sha256').update(data).digest('hex').slice(0,20);
const read=file=>readFileSync(file,'utf8').replaceAll('\r\n','\n');
const built=new Map();
function emit(file,bytes){
  if(existsSync(file)){
    assert.ok(readFileSync(file).equals(Buffer.from(bytes)),'Changed immutable file: '+file);
  }else{
    assert.ok(!check,'Missing file: '+file+' — run node tools/publish.mjs');
    mkdirSync(path.dirname(file),{recursive:true});
    writeFileSync(file,bytes,{flag:'wx'});
  }
}
// Keep relative URLs inside Leaflet intact. A new map cell doesn't invalidate other cells.
function group(dir){
  const files=readdirSync(dir,{recursive:true,withFileTypes:true}).filter(e=>e.isFile())
    .map(e=>path.join(e.parentPath.replaceAll('\\','/'),e.name)).sort();
  const version=digest(JSON.stringify(files.map(f=>[f,digest(readFileSync(f))])));
  for(const f of files){
    const name='published/'+version+'/'+f;
    emit(name,readFileSync(f));
    built.set(f,name);
  }
}
group('assets/leaflet');
const tiles={};
for(const dir of ['geo','compact']){
  for(const name of readdirSync('data/'+dir).sort()){
    const f='data/'+dir+'/'+name;
    const bytes=dir==='geo'?Buffer.from(read(f)):readFileSync(f);
    const target='published/'+digest(bytes)+'/'+f;
    emit(target,bytes);
    tiles[dir+'/'+name]='../../../'+target;
  }
}
const active=new Set();
function build(f){
  if(built.has(f))return built.get(f);
  assert.ok(/^(assets|data)\/[\w.-]+\.(js|css|svg)$/.test(f),'Unsupported URL: '+f);
  assert.ok(!active.has(f),'Circular module: '+f);
  active.add(f);
  let src=read(f);
  if(f.endsWith('.js')){
    // This project uses only static, one-line relative imports. Reject unsupported forms.
    const pattern=/^import [^\n'"]*from ['"](\.{1,2}\/[\w./-]+\.js)['"];?$/gm;
    assert.doesNotMatch(src.replace(pattern,''),/\bimport\b(?!\.meta\b)|^export .* from ['"]/m,f);
    src=src.replace(pattern,(line,dep)=>line.replace(dep,'../../../'+build(path.join(path.dirname(f),dep))));
    if(f==='assets/streets.js'){
      assert.ok(src.includes('const files=null;'));
      src=src.replace('const files=null;','const files='+JSON.stringify(tiles)+';');
    }
  }else if(f.endsWith('.css'))assert.doesNotMatch(src,/@import|url\(/);
  const name='published/'+digest(src)+'/'+f;
  emit(name,src);
  built.set(f,name);
  active.delete(f);
  return name;
}
const html=read('tools/index.template.html').replace(/((?:src|href)=")((?:assets|data)\/[^"]+)"/g,
  (_,attr,file)=>attr+build(file)+'"');
assert.ok(built.has('assets/app.js'));
if(check)assert.equal(read('index.html'),html,'Run node tools/publish.mjs before publishing');
else writeFileSync('index.html',html);
console.log('Checked',built.size,'assets and',Object.keys(tiles).length,'map files.',built.get('assets/app.js'));
