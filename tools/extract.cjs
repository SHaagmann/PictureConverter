#!/usr/bin/env node
// Offline importer for the RSC7 wall art layouts used in PictureConverter.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const assert = require('node:assert/strict');

function resource(file, version) {
  const bytes = fs.readFileSync(file);
  assert(bytes.toString('ascii', 0, 4) === 'RSC7' && bytes.readUInt32LE(4) === version,
    'Expected RSC7 version ' + version);
  const flags = bytes.readUInt32LE(8);
  // Known system page layouts of the supported PC assets. Refuse unknown page splits.
  const length = new Map([[0x20000,8192],[0xa0020000,8192],[0xa0040000,16384],[0xa0000800,16384]]).get(flags);
  assert(length, 'Unknown system page flags 0x' + flags.toString(16));
  const raw = zlib.inflateRawSync(bytes.subarray(16), {maxOutputLength: 64 * 1024 * 1024});
  assert(raw.length >= length, 'Incomplete system pages');
  const sys = raw.subarray(0, length);
  function ptr(offset) {
    const pos = Number(sys.readBigUInt64LE(offset)) - 0x50000000;
    assert(pos >= 0 && pos < length, 'Invalid system pointer');
    return pos;
  }
  return {sys, ptr, graphics: raw.subarray(length)};
}

function readTexture(file) {
  if (path.extname(file).toLowerCase() === '.dds') {
    const d = fs.readFileSync(file);
    assert(d.toString('ascii',0,4) === 'DDS ' && d.readUInt32LE(4) === 124 &&
      d.toString('ascii',84,88) === 'DXT1', 'Expected legacy DXT1 DDS');
    return {width:d.readUInt32LE(16), height:d.readUInt32LE(12),
      filename:path.parse(file).name, blocks:d.subarray(128)};
  }
  const embedded=path.extname(file).toLowerCase()==='.ydr';
  const {sys,ptr,graphics} = resource(file,embedded?165:13);
  const dict=embedded?ptr(ptr(0x10)+8):0;
  const count=sys.readUInt16LE(dict+0x38);
  assert(count===1 || (embedded && count===2),'Unknown texture dictionary');
  const textures=Array.from({length:count},(_,i)=>ptr(ptr(dict+0x30)+8*i));
  const images=textures.filter(t=>sys.readUInt16LE(t+0x50)>=256);
  assert.equal(images.length,1,'Expected one artwork texture');
  const tex=images[0];

  const name = ptr(tex+0x28), end = sys.indexOf(0,name);
  assert(end > name && end-name < 256, 'Invalid texture name');
  assert.equal(sys.toString('ascii',tex+0x58,tex+0x5c),'DXT1','Expected DXT1');
  const start = Number(sys.readBigUInt64LE(tex+0x70))-0x60000000;
  assert(start >= 0 && start < graphics.length, 'Invalid texture offset');
  return {width:sys.readUInt16LE(tex+0x50), height:sys.readUInt16LE(tex+0x52),
    filename:sys.toString('ascii',name,end), blocks:graphics.subarray(start)};
}

function rgb565(c) {
  const r=c>>11, g=(c>>5)&63, b=c&31;
  return [(r<<3)|(r>>2),(g<<2)|(g>>4),(b<<3)|(b>>2)];
}

// Opaque diffuse DXT1, top mip only. Matches the existing catalog decoder.
function decode({width,height,blocks}) {
  assert((width===512 && [256,512,1024].includes(height)) || (width===256 && height===256), 'Unexpected texture size');
  assert(blocks.length >= width*height/2, 'Truncated DXT1 data');
  const rgba = Buffer.alloc(width*height*4,255);
  for (let j=0; j<width*height/16; j++) {
    const p=j*8, a=blocks.readUInt16LE(p), b=blocks.readUInt16LE(p+2);
    const x=rgb565(a), y=rgb565(b);
    const palette=[x,y,
      x.map((v,i)=>Math.floor(a>b ? (2*v+y[i])/3 : (v+y[i])/2)),
      x.map((v,i)=>a>b ? Math.floor((v+2*y[i])/3) : 0)];
    let mask=blocks.readUInt32LE(p+4);
    for (let k=0;k<16;k++) {
      const row=Math.floor(j/(width/4))*4+(k>>2), col=(j%(width/4))*4+(k&3);
      rgba.set(palette[mask&3],4*(row*width+col));
      mask >>>= 2;
    }
  }
  return rgba;
}

function png(texture) {
  const {width,height}=texture, pixels=decode(texture);
  function chunk(name,data) {
    const buf=Buffer.alloc(12+data.length);
    buf.writeUInt32BE(data.length);
    buf.write(name,4);
    data.copy(buf,8);
    buf.writeUInt32BE(zlib.crc32(buf.subarray(4,-4)),buf.length-4);
    return buf;
  }
  const header=Buffer.alloc(13), stride=width*4;
  header.writeUInt32BE(width);
  header.writeUInt32BE(height,4);
  header.set([8,6],8);
  const scan=Buffer.alloc((stride+1)*height);
  for(let i=0;i<height;i++) pixels.copy(scan,i*(stride+1)+1,i*stride,(i+1)*stride);
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),
    chunk('IDAT',zlib.deflateSync(scan)),chunk('IEND',Buffer.alloc(0))]);
}

function bounds(points,x,y) {
  const a=points.map(p=>p[x]), b=points.map(p=>p[y]);
  return [Math.min(...a),Math.min(...b),Math.max(...a),Math.max(...b)].map(v=>v+0);
}

function geometry(file,columns,rows) {
  const {sys,ptr}=resource(file,165);
  const list=ptr(0x50);
  assert.equal(sys.readUInt16LE(list+8),1,'Expected one high LOD model');
  const model=ptr(ptr(list));
  const nGeo=sys.readUInt16LE(model+16);
  assert(nGeo===1 || nGeo===2,'Unknown geometry count');
  const meshes=Array.from({length:nGeo},(_,i)=>ptr(ptr(model+8)+8*i));
  const panels=meshes.filter(g=>sys.readUInt16LE(g+0x60)===4);
  if(nGeo===2)assert(panels.length===1 && meshes.some(g=>sys.readUInt16LE(g+0x60)===52),'Unknown frame');
  const geo=nGeo===1?meshes[0]:panels[0], start=ptr(geo+0x78);
  const count=sys.readUInt16LE(geo+0x60);
  assert.equal(sys.readUInt16LE(geo+0x70),36,'Unsupported vertex layout');
  assert(start+count*36<=sys.length,'Truncated geometry');
  const framed=[4,56,136].includes(count);
  assert(Number.isInteger(columns)&&columns>0&&Number.isInteger(rows)&&rows>0&&
    (framed ? rows===1 && columns===(count===136?3:1) : columns*rows*24===count),'Grid size does not match model');
  const faces=[], options={};
  for(let n=0;n<count;n+=4) {
    const points=Array.from({length:4},(_,i)=>{
      const p=start+36*(n+i);
      const values=[0,4,8,12,16,20,28,32].map(off=>sys.readFloatLE(p+off));
      assert(values.every(Number.isFinite),'Invalid vertex');
      values[6]*=512;
      values[7]*=512;
      return values;
    });
    faces.push({points,ny:points[0][4],xyz:bounds(points,0,2),uv:bounds(points,6,7)});
  }
  // Exclude narrow bevels and frame strips in the two combined meshes.
  const fronts=faces.filter(f=>f.ny===-1 && (!framed ||
    (f.uv[2]-f.uv[0]>150 && f.uv[3]-f.uv[1]>300 &&
     f.points.every(p=>[f.xyz[0],f.xyz[2]].includes(p[0]) && [f.xyz[1],f.xyz[3]].includes(p[2]))))).sort((a,b)=>b.xyz[3]-a.xyz[3]);
  assert.equal(fronts.length,rows*columns,'Expected flat fronts facing -Y');
  const uv=[], edges=[];
  for(let row=0;row<rows;row++){
    const line=fronts.slice(row*columns,(row+1)*columns).sort((a,b)=>a.xyz[0]-b.xyz[0]);
    for(const face of line) {
      const [x,z,X,Z]=face.xyz, [u,v,U,V]=face.uv;
      assert(X>x && Z>z && U>u && V>v && u>=-30 && v>=-14 && U<=513 && V<=526);
      const matches=map=>face.points.every(p=>{
        const [a,b]=map(p[0]===X,p[2]===z);
        return Math.abs(p[6]-(a?U:u))<1.5 && Math.abs(p[7]-(b?V:v))<1.5;
      });
      if(!matches((a,b)=>[a,b])){
        assert.equal(fronts.length,1);
        if(matches((a,b)=>[!a,b]))options.orientation='mirror';
        else if(matches((a,b)=>[b,!a]))options.orientation='clockwise';
        else throw Error('Unsupported UV orientation');
      }
      const sides=faces.filter(f=>f.ny===0 && f.xyz[0]>=x && f.xyz[1]>=z &&
        f.xyz[2]<=X && f.xyz[3]<=Z);
      if(!framed)assert.equal(sides.length,4,'Check edge geometry manually');
      edges.push(sides.map(f=>({normal:f.points[0].slice(3,6),uv:f.uv})));
      // A single canvas owns the entire atlas, including shared or wrapped UVs.
      const outer=fronts.length===1 ? [0,0,512,512] :
        bounds([face,...sides].flatMap(f=>f.points),6,7);
      const front=face.uv.slice();
      if(!options.orientation)for(const i of [1,3]) front[i]=face.points.filter(p=>p[2]===(i===1?Z:z))
        .reduce((sum,p)=>sum+p[7]/2,0);
      // Work in upright atlas coordinates. Undo this mapping on export.
      if(options.orientation==='mirror')front.splice(0,4,512-U,v,512-u,V);
      if(options.orientation==='clockwise')front.splice(0,4,512-V,u,512-v,U);
      // 11a repeats both horizontal edges. Centre the unique part of its atlas.
      if(front[0]<-1 && front[2]<=512 && fronts.length===1){
        options.shiftX=-front[0];
        front[2]-=front[0];front[0]=0;
      }
      if(front[1]<-1 || front[3]>513 || front[2]>513)options.repeatedEdges=true;
      for(let i=0;i<4;i++)front[i]=Math.max(0,Math.min(512,front[i]));
      const ratio=(X-x)/(Z-z);
      uv.push([...front,...outer,fronts.length===1 ? ratio : Number(ratio.toFixed(7))]);
    }
  }
  if(columns===3 && rows===1){
    // Shared side UVs must not let one photo overwrite the next panel.
    for(const [i,v] of uv.entries()){
      v[4]=i?(uv[i-1][2]+v[0])/2:0;
      v[6]=i<2?(v[2]+uv[i+1][0])/2:512;
      v[5]=0;v[7]=512;
      assert(v[4]<=v[0] && v[6]>=v[2],'Overlapping fronts');
    }
    const top=Math.floor(Math.min(...uv.map(v=>v[1])));
    if(top && edges.flat().every(s=>s.uv[3]<=top))options.keepTop=top;
  }
  if(count===56)options.keepRight=Math.ceil(uv[0][2]);
  return {uv,edges,options};
}

function extract(model,texture,id,name,columns=1,rows=1) {
  assert(/^[a-z0-9_-]+$/i.test(id) && name.trim(), 'Invalid ID or title');
  const tex=readTexture(texture);
  assert(/^[a-z0-9_-]+$/i.test(tex.filename),'Check texture name');
  const {uv,edges,options}=geometry(model,columns,rows);
  const entry={id,name,image:'assets/'+id+'.png',filename:tex.filename,
    ...(tex.width===512?{}:{textureWidth:tex.width}),
    ...(tex.height===512?{}:{textureHeight:tex.height}),columns,rows,...options,
    statePic:{rect:[0,112,512,400],calibration:'estimated'},uv};
  return {entry,edges,image:png(tex)};
}
module.exports={extract,decode,readTexture,geometry};
if(require.main===module) {
  try {
    const [model,texture,id,name,out,cols='1',rows='1']=process.argv.slice(2);
    assert(out,'Usage: node tools/extract.cjs model.ydr texture.ytd|texture.dds|model.ydr id "Title" new-directory [columns rows]');
    const {entry,edges,image}=extract(model,texture,id,name,Number(cols),Number(rows));
    fs.mkdirSync(out);
    fs.mkdirSync(path.join(out,'assets'));
    fs.writeFileSync(path.join(out,entry.image),image);
    for(const [key,data] of Object.entries({entry,edges}))
      fs.writeFileSync(path.join(out,key+'.json'),JSON.stringify(data,null,2)+'\n');
    console.log('Created draft in',out,'— check image, side UVs and StatePic grid.');
  } catch(error) {
    console.error(error.message);
    process.exitCode=1;
  }
}
