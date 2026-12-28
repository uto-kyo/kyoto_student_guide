// Verify the committed Pages payload, never the working directory's generated files.
import {execFileSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,realpathSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const ref=process.argv[2]??'HEAD';
if(process.argv.length>3)throw new Error('Usage: node tools/check-pages-tree.mjs [commit]');
const sha=execFileSync('git',['rev-parse','--verify','--end-of-options',ref+'^{commit}'],{cwd:root,encoding:'utf8'}).trim();
if(!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(sha))throw new Error('Invalid commit ID');
const tempRoot=realpathSync(tmpdir());
const temp=mkdtempSync(join(tempRoot,'kyoto-pages-tree-'));
try{
 const archive=join(temp,'tree.tar');
 const tree=join(temp,'tree');
 mkdirSync(tree);
 execFileSync('git',['archive','--format=tar','--output='+archive,sha],{cwd:root,stdio:'inherit'});
 execFileSync('tar',['-xf',archive,'-C',tree],{stdio:'inherit'});
 // The generator's check verifies the index, recursive static imports, and the
 // map/Leaflet asset groups without writing anything to this extracted tree.
 execFileSync(process.execPath,[join(tree,'tools','publish.mjs'),'--check'],{cwd:tree,stdio:'inherit'});
 console.log('Verified committed Pages assets: '+sha);
}catch(error){
 console.error('Committed Pages check failed for '+sha);
 process.exitCode=typeof error.status==='number'&&error.status!==0?error.status:1;
}finally{
 // Only remove the new temporary directory created by this process.
 if(dirname(realpathSync(temp))===tempRoot)rmSync(temp,{recursive:true,force:true});
}
