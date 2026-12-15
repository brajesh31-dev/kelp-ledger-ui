import {copyFile,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const sha=process.env.GITHUB_SHA??execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
if(!/^[a-f0-9]{40}$/.test(sha))throw new Error('Invalid source SHA');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await rm('dist',{recursive:true,force:true});
await mkdir('dist/docs',{recursive:true});
for(const f of ['index.html','gallery.css','kelp-ledger-ui.js','LICENSE','NOTICE.md','README.md','CONTRIBUTING.md','SECURITY.md','CHANGELOG.md','docs/kelp-banner.svg','docs/ARCHITECTURE.md','docs/ACCESSIBILITY.md','llms.txt','llm.txt','QUICKSTART.md','AUTHORS.md','MAINTAINERS.md','CODE_OF_CONDUCT.md','SUPPORT.md','PRIVACY.md','DISCLAIMER.md','COMPATIBILITY.md','RELEASE.md','docs/README.md','docs/INTERACTION.md','docs/INTEGRATION.md','docs/STOCK-MATH.md','docs/VERIFICATION.md','docs/PROJECT-CHECKLIST.md'])await copyFile(f,'dist/'+f);
for(const dir of ['stock-correction','reorder-threshold','dated-reconcile','lot-expiry','shelf-capacity','receipt-inspection','cycle-count','transfer-planner','shrinkage-trend','lead-time-spread']){
 await mkdir('dist/'+dir);
 for(const name of ['index.html',dir+'.js','README.md','LICENSE'])await copyFile(dir+'/'+name,'dist/'+dir+'/'+name);
}
await mkdir('dist/examples/stock-note',{recursive:true});
for(const f of ['index.html','note.css','note.js'])await copyFile('examples/stock-note/'+f,'dist/examples/stock-note/'+f);
await writeFile('dist/.nojekyll','');
await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
