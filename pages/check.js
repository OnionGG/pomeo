// Checks that every record in this folder matches the game. Run: node pages/check.js
const fs=require('fs'),path=require('path');global.window={};require('../data.js');
const files=fs.readdirSync(__dirname).filter(f=>/^\d+-.*\.md$/.test(f)).sort(),index=fs.readFileSync(path.join(__dirname,'README.md'),'utf8'),bad=[];
const low=w=>w.replace(/^[^\p{L}’]+|[^\p{L}]+$/gu,'').toLowerCase();
if(files.length!==window.PAGES.length)bad.push(`${files.length} records for ${window.PAGES.length} pages`);
window.PAGES.forEach((p,i)=>{const f=files[i];if(!f)return;const t=fs.readFileSync(path.join(__dirname,f),'utf8'),no=(what,ok)=>ok||bad.push(`${f}: ${what}`),part=h=>(t.split(`\n## ${h}\n\n`)[1]||'').split('\n## ')[0].trim();
  no('number or title',t.startsWith(`# ${i+1}. ${p.book}\n`));no('author',t.includes(`| Author | ${p.by} (`));no('year',t.includes(`| First published | ${p.year} |`));no('page text',part('Page')===p.text);no('challenge',part('Challenge')===p.rule);no('fact',part('Fact').startsWith(p.fact));no('missing from README',index.includes(`(${f})`));
  const w=p.text.split(/\s+/).map(low);no('needs five sample poems',p.poems.length===5);
  for(const s of p.poems){no(`sample not in record: ${s}`,t.includes(`- ${s}\n`));let k=-1;no(`sample not on the page in order: ${s}`,s.split(' ').every(q=>(k=w.indexOf(low(q),k+1))>=0))}
  no('no sample meets the challenge',p.poems.some(s=>p.ok(s.split(' ').map(low))))});
console.log(bad.length?bad.join('\n'):`All ${window.PAGES.length} pages match their records.`);process.exitCode=bad.length?1:0;
