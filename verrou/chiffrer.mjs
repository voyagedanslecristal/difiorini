// Ferme un site : chiffre chaque fichier avant la mise en ligne.
// Usage : VERROU_MOT_DE_PASSE=… node chiffrer.mjs <site préparé> <sortie>
// Sans mot de passe valable il s'arrête, pour que rien ne parte en clair.
import {createHmac,createCipheriv,pbkdf2Sync} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync,readdirSync,rmSync,existsSync} from 'node:fs';
import {join,relative,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const [src,out]=process.argv.slice(2),ici=dirname(fileURLToPath(import.meta.url)),mdp=(process.env.VERROU_MOT_DE_PASSE||'').normalize('NFC');
if(!src||!out||!existsSync(src)){console.error('Dossier manquant.');process.exit(1)}
if([...mdp].length<16){console.error('Mot de passe absent ou trop court (16 caractères au moins) : rien n’est publié.');process.exit(1)}
// Sel fixe et public : la clé rangée sur l'appareil reste bonne d'une publication à l'autre.
const sel='5b1f0c6ad2e94873a6c0be41f7d8392e',tours=1000000,bits=pbkdf2Sync(mdp,Buffer.from(sel,'hex'),tours,64,'sha256'),K=bits.subarray(0,32),N=bits.subarray(32);
const I=createHmac('sha256',N).update('vecteur').digest();
const mac=(k,...d)=>{const h=createHmac('sha256',k);d.forEach(x=>h.update(x));return h.digest()};
function sceller(p,b){const nomb=Buffer.from(p),iv=mac(I,String(nomb.length)+':',nomb,b).subarray(0,12),c=createCipheriv('aes-256-gcm',K,iv);if(p)c.setAAD(nomb);return Buffer.concat([iv,c.update(b),c.final(),c.getAuthTag()])}
rmSync(out,{recursive:true,force:true});mkdirSync(join(out,'x'),{recursive:true});
let n=0;
for(const e of readdirSync(src,{recursive:true,withFileTypes:true})){if(!e.isFile())continue;
  const f=join(e.parentPath,e.name),p=relative(src,f).split(sep).join('/').normalize('NFC');
  if(p==='CNAME'||p.startsWith('.git'))continue;
  writeFileSync(join(out,'x',mac(N,p).subarray(0,20).toString('hex')),sceller(p,readFileSync(f)));n++}
const page=readFileSync(join(ici,'page.html'),'utf8').replace('/*REGLAGES*/',()=>JSON.stringify({sel,tours,temoin:sceller('',Buffer.from('ouvert')).toString('hex')}));
for(const p of ['index.html','404.html'])writeFileSync(join(out,p),page);
writeFileSync(join(out,'sw-verrou.js'),readFileSync(join(ici,'sw.js')));
writeFileSync(join(out,'verrou.json'),'{}');writeFileSync(join(out,'.nojekyll'),'');writeFileSync(join(out,'robots.txt'),'User-agent: *\nDisallow: /\n');
if(existsSync(join(src,'CNAME')))writeFileSync(join(out,'CNAME'),readFileSync(join(src,'CNAME')));
console.log(n+' fichiers chiffrés');
