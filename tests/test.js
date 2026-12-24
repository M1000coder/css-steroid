const fs=require('fs'),path=require('path'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const m=html.match(/<script id="logic">([\s\S]*?)<\/script>/);
assert(m,'logic script found');
assert(!/<script[^>]+src=|<link[^>]+href=["']https?:/i.test(html),'no external scripts or styles');
const Logic=new Function(m[1]+';return Logic;')();
let n=0; const t=(name,fn)=>{fn();n++;console.log('ok -',name)};

t('hex parsing',()=>{assert.deepStrictEqual(Logic.hexToRgb('#ff8000'),{r:255,g:128,b:0});assert.strictEqual(Logic.hexToRgb('nope'),null);assert(Logic.isValidHex('#123abc'))});
t('rgba opacity',()=>assert.strictEqual(Logic.rgba('#000000',50),'rgba(0, 0, 0, 0.50)'));
t('linear gradient',()=>assert.strictEqual(Logic.gradientCss({gtype:'linear',angle:90,c1:'#111111',c2:'#222222'}),'linear-gradient(90deg, #111111, #222222)'));
t('radial gradient',()=>assert(Logic.gradientCss({gtype:'radial',c1:'#111111',c2:'#222222'}).startsWith('radial-gradient(circle')));
t('shadow inset',()=>assert(Logic.shadowCss({sinset:true,sx:1,sy:2,sblur:3,sspread:4,scolor:'#000000',sopacity:100}).startsWith('inset 1px 2px 3px 4px')));
t('uniform radius collapses',()=>assert.strictEqual(Logic.radiusCss({r1:8,r2:8,r3:8,r4:8}),'8px'));
t('mixed radius',()=>assert.strictEqual(Logic.radiusCss({r1:1,r2:2,r3:3,r4:4}),'1px 2px 3px 4px'));
t('grid layout',()=>{const l=Logic.layoutCss({display:'grid',gap:10,cols:4,align:'center'});assert(l.some(x=>x.includes('repeat(4, 1fr)')))});
t('flex layout',()=>{const l=Logic.layoutCss({display:'flex',gap:8,direction:'column',wrap:'nowrap',justify:'center',align:'stretch'});assert(l.includes('flex-direction: column;'))});
t('build css has both classes',()=>{const c=Logic.buildCss(Logic.DEFAULTS);assert(c.includes('.component')&&c.includes('.layout')&&c.includes('box-shadow'))});
t('presets valid',()=>{for(const p of Object.values(Logic.PRESETS)){assert(Logic.isValidHex(p.c1)&&Logic.isValidHex(p.c2))}});
t('normalise coerces',()=>{const s=Logic.normalise({angle:'45',sinset:1});assert.strictEqual(s.angle,45);assert.strictEqual(s.sinset,true)});

console.log(`\n${n} tests passed for css-steroid`);
