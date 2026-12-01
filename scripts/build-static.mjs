/* Production builder for the standalone Learning Resources website. */
import {mkdir,cp,readFile,writeFile,rm,stat} from 'node:fs/promises';
import {join} from 'node:path';
import {transform} from 'esbuild';

const build=112,out='dist';
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
const files=['index.html','sw.js','manifest.webmanifest','version.json','math-hub.js','sat-hub.js','psikotes-hub.js','english-resources.js','learning-library.js'];
for(const file of files)await cp(file,join(out,file));
await cp('assets',join(out,'assets'),{recursive:true});
const script=await readFile('resources-app.js','utf8');
const minified=await transform(script,{loader:'js',minify:true,target:'es2022',legalComments:'none'});
await writeFile(join(out,'resources-app.min.js'),minified.code);
const css=await readFile('resources.css','utf8');
const compact=await transform(css,{loader:'css',minify:true,target:'chrome110',legalComments:'none'});
await writeFile(join(out,'resources.css'),compact.code);
const htmlFile=join(out,'index.html');
const html=await readFile(htmlFile,'utf8');
const ref='resources-app.js?v='+build;
if(!html.includes(ref))throw Error('Unexpected Learning Resources entry point');
await writeFile(htmlFile,html.replace(ref,'resources-app.min.js?v='+build));
const swFile=join(out,'sw.js');
const sw=await readFile(swFile,'utf8');
if(!sw.includes("'./resources-app.js?v="+build+"'"))throw Error('Missing application asset in offline cache');
await writeFile(swFile,sw.replace("'./resources-app.js?v="+build+"'","'./resources-app.min.js?v="+build+"'"));
const sourceSize=(await stat('resources-app.js')).size+(await stat('resources.css')).size;
const outputSize=(await stat(join(out,'resources-app.min.js'))).size+(await stat(join(out,'resources.css'))).size;
console.log('Desca Learning Resources v'+build+': '+sourceSize+' → '+outputSize+' bytes ('+(100-outputSize/sourceSize*100).toFixed(1)+'% reduction across the application and styles).');
