const fs=require('fs'), cp=require('child_process'), postcss=require('postcss');
const temp='public/assets/carousel-squeeze.generated.css';
cp.execFileSync(process.execPath,['node_modules/@tailwindcss/cli/dist/index.mjs','-i','src/styles/carousel-squeeze.input.css','-o',temp,'--minify'],{stdio:'inherit'});
const root=postcss.parse(fs.readFileSync(temp,'utf8'));
root.walkAtRules('layer',r=>{if(r.nodes)r.replaceWith(...r.nodes);else r.remove()});
root.walkRules(r=>{if(r.parent.type==='atrule'&&r.parent.name.includes('keyframes'))return;if(r.selector.includes(':root')||r.selector.includes(':host')||r.selector.includes('&'))return;r.selectors=r.selectors.map(s=>'.squeeze-showcase '+s)});
fs.writeFileSync('public/assets/carousel-squeeze.css',root.toString());fs.unlinkSync(temp);
