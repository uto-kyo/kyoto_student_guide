import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,cpSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

test('価格だけの改定をHTMLまで伝播し、旧依存を保存し、古い生成物を検出する',t=>{
  const root=fileURLToPath(new URL('../',import.meta.url));
  const cwd=mkdtempSync(path.join(tmpdir(),'kyoto-versions-'));
  t.after(()=>rmSync(cwd,{recursive:true,force:true}));
  for(const name of ['assets','data','tools/index.template.html','tools/publish.mjs'])
    cpSync(path.join(root,name),path.join(cwd,name),{recursive:true});
  const run=(...args)=>execFileSync(process.execPath,['tools/publish.mjs',...args],{cwd,stdio:'pipe'});
  const read=f=>readFileSync(path.join(cwd,f),'utf8');
  const entry=()=>read('index.html').match(/src="(published\/[^"]+\/assets\/app.js)"/)[1];
  const module=(f,file)=>read(f).split("'").find(s=>s.endsWith('/'+file));
  run();
  const app=entry(), old=read(app);
  const source='data/prices.js', edited=read(source).replace('regular":756','regular":757');
  assert.notEqual(edited,read(source));
  writeFileSync(path.join(cwd,source),edited);
  assert.throws(()=>run('--check'),/Missing file/);
  run();run('--check');
  assert.notEqual(entry(),app);
  assert.notEqual(module(app,source),module(entry(),source));
  assert.equal(module(app,'assets/map.js'),module(entry(),'assets/map.js'));
  assert.equal(read(app),old);
  const current=entry();
  run();assert.equal(entry(),current);
  writeFileSync(path.join(cwd,current),'corrupt');
  assert.throws(()=>run('--check'),/Changed immutable file/);
});
