// Keep the raw ODbL JSON available for reuse and older browsers.
import {gzipSync,gunzipSync} from 'node:zlib';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {compact} from '../data/compact.js';
const check=process.argv.includes('--check');
const root=new URL('../data/',import.meta.url);
if(!check)mkdirSync(new URL('compact/',root),{recursive:true});
for(const key of compact){
  // Match the canonical LF bytes used by publish.mjs, even in older Windows checkouts.
  const json=Buffer.from(readFileSync(new URL('geo/'+key+'.json',root),'utf8').replaceAll('\r\n','\n'));
  const file=new URL('compact/'+key+'.gz',root);
  if(!check)writeFileSync(file,gzipSync(json,{level:9}));
  assert.deepEqual(gunzipSync(readFileSync(file)),json,key);
}
console.log('Verified gzip data for',compact.length,'map cells.');
