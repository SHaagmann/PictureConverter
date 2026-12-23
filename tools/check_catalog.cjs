'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {test} = require('node:test');
const {decode} = require('./extract.cjs');

const root = path.join(__dirname,'..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const entries = Function(read('catalog.js')+'\nreturn paintings')();
const html = read('index.html');
const code = html.split('<script>')[1].split('</script>')[0];

test('editor syntax and catalog identities',()=>{
  new Function(code);
  assert.doesNotMatch(html,/id="(?:review|reviewed|reviewStatus|test)"|Messraster als PNG|reviewText\(/);
  assert.match(html,/id="save"/);
  assert.match(html,/id="preview"/);
  assert(entries.length);
  for (const key of ['id','name','image','stateV','model']) {
    assert.equal(new Set(entries.map(p=>p[key])).size,entries.length,key);
  }
  assert.match(html,/catalog\.js\?v=[^"]+/);
  assert.match(code,/const byteLimit=2000000/);
});

test('StateV aliases, orientation and reserved edges',()=>{
  const byId=id=>entries.find(p=>p.id===id);
  assert.equal(byId('01a').stateV,'wallArt1');
  assert.equal(byId('ch_01a').stateV,'wallArt01');
  assert.equal(byId('ch_01a').textureHeight,1024);
  assert.equal(byId('11a').orientation,'clockwise');
  for(const id of ['18a','49a'])assert.equal(byId(id).orientation,'mirror');
  for(const id of ['33a','34a','140a','141a','142a','143a']){
    const p=byId(id);
    assert.equal(p.columns,3);
    assert.equal(p.rows,1);
    if(id==='140a'||id==='141a')assert(p.keepTop>0 && p.uv.every(v=>v[1]>=p.keepTop));
  }
  assert(byId('57a').keepRight>=byId('57a').uv[0][2]);
});

for (const p of entries) test(p.id+' · '+p.name,()=>{
  assert.match(p.stateV,/^wallArt\d+[a-z]?$/);
  assert.match(p.model,/^(vw|ch)_prop_\1_wallart_\d+[a-z](_01a)?$/);
  assert.match(p.id,/^[a-z0-9_-]+$/i);
  assert.equal(p.image,'assets/'+p.id+'.png');
  const bytes=fs.readFileSync(path.join(root,p.image));
  assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(bytes.readUInt32BE(16),p.textureWidth??512);
  assert.equal(bytes.readUInt32BE(20),p.textureHeight??512);
  assert(p.filename && p.name);
  assert([p.columns,p.rows].every(n=>Number.isInteger(n)&&n>0));
  assert.equal(p.columns*p.rows,p.uv.length);
  const rect=([l,t,r,b])=>assert(l>=0&&t>=0&&l<r&&t<b&&r<=512&&b<=512);
  rect(p.statePic.rect);
  assert(['ingame','estimated','grid'].includes(p.statePic.calibration));
  for (const [i,v] of p.uv.entries()){
    assert(v.length===9&&v.every(Number.isFinite)&&v[8]>0);
    rect(v);
    rect(v.slice(4));
    assert(v[4]<=v[0]&&v[5]<=v[1]&&v[6]>=v[2]&&v[7]>=v[3]);
    if(i%p.columns) assert(Math.abs(v[4]-p.uv[i-1][6])<0.01,'horizontal seam');
    if(i>=p.columns) assert(Math.abs(v[5]-p.uv[i-p.columns][7])<0.01,'vertical seam');
  }
});

test('DXT1 palette, row order and truncated input',()=>{
  const blocks=Buffer.alloc(512*256/2);
  blocks.writeUInt16LE(0xf800,0);
  blocks.writeUInt16LE(0x001f,2);
  blocks[4]=0xe4;
  const pixels=decode({width:512,height:256,blocks});
  assert.deepEqual([...pixels.subarray(0,16)],[255,0,0,255,0,0,255,255,170,0,85,255,85,0,170,255]);
  assert.equal(pixels[512*4],255);
  assert.throws(()=>decode({width:512,height:256,blocks:blocks.subarray(1)}),/Truncated/);
});
