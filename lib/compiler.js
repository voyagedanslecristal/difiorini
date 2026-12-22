/* Le site s'ouvre plus vite quand sa partie <script type="text/babel"> est déjà traduite.
   Après toute modification de index.html : node lib/compiler.js
   Écrit app/<empreinte>.js et met à jour le préchargement dans index.html. Si on l'oublie, rien ne casse :
   la page ne trouve pas le fichier de cette empreinte et traduit elle-même le code, comme avant (plus lentement). */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),Babel=require('./babel.min.js');
const f=path.join(R,'index.html');let s=fs.readFileSync(f,'utf8');
const src=s.match(/<script type="text\/babel">([\s\S]*?)<\/script>/)[1].replace(/\r\n?/g,'\n');
let h=2166136261;for(let i=0;i<src.length;i++)h=Math.imul(h^src.charCodeAt(i),16777619)>>>0;h=h.toString(16).padStart(8,'0');
const js=Babel.transform(src,{presets:['react','env'],sourceType:'script',compact:true,comments:false}).code;
const d=path.join(R,'app');fs.mkdirSync(d,{recursive:true});
for(const x of fs.readdirSync(d))if(/^[0-9a-f]{8}\.js$/.test(x)&&x!==h+'.js')fs.unlinkSync(path.join(d,x));
fs.writeFileSync(path.join(d,h+'.js'),js);
s=s.replace(/(<link id="app-pre" rel="preload" as="script" href="\/app\/)[^"]*/,'$1'+h+'.js');fs.writeFileSync(f,s);
console.log('app/'+h+'.js',js.length);
