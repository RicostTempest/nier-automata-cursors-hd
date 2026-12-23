const fs=require('fs'),path=require('path'),{Resvg}=require('@resvg/resvg-js'),{PNG}=require('pngjs')
const root=__dirname, out=root+'/cursors/', media=root+'/'
const names=['Normal','Link','Busy','Text','Horizontal','Precision','Working','Help','Unavailable','Vertical','NWSE','NESW','Move','Alternate','Handwriting','Location','Person'],hot=[[0,1],[0,1],[5,5],[15,15],[16,15],[15,15],[0,1],[0,1],[0,1],[16,15],[16,15],[16,15],[16,15],[8,2],[2,8],[0,1],[0,1]]
const ink='#625e53',iv='#e1ddcf',sand='#cdc8b0',dark='#47443c'
const rect=(x,y,w,h,f,s=ink,b=.8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`
const circ=(x,y,r,f,s='none',b=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`
const line=(d,s,b,f='none')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${b}" stroke-linejoin="round"/>`
function draw(i,t,n=128,still=false){
let p=(1-Math.cos(t*2*Math.PI))/2,a=''
if(i<2||[6,7,8,15,16].includes(i)){
a=line('M.55 .85 19.5 12.8V25.18L17.44 26.52 6.55 24.46Z','#89877e',1,iv)
+line('M5.2 19H13L16.9 11.25M13 19 18.5 25.85','#89877e',1)
+circ(13,19,3,'#38352f')+circ(13,19,2.25,'#47443c')
for(let [x,y] of [[23,19],[10,28]]){
a+=`<rect x="${x+.5}" y="${y+.5}" width="3" height="3" rx=".6" stroke="#89877e" fill="${iv}"/>`
if(!i)a+=`<g opacity="${Math.max(0,Math.cos(6.283*(t-(x===23?.28:.49))))**4*.96}">${rect(x+1,y+1,2,2,'#fffdf0','none')}</g>`
}
if(i===1)for(let j=0;j<3;j++){
let x=[14,19,25][j],y=j===1?0:5
a+=rect(x,y,7,8,'#dad4bb','none')
}
if(i===1)for(let j=0;j<3;j++){
let x=[15,20,26][j],y=j===1?1:6
a+=rect(x,y,5,6,'#3ba99f','none')+`<g opacity="${.65*Math.max(0,Math.cos((t-.48)*6.283-(j-1)*.85))**6}">${rect(x,y,5,6,'#abfff0','none')}</g>`
}
}

const wave=(v)=>Math.max(0,Math.cos(2*Math.PI*v))**6
const fade=(alpha,body)=>'<g opacity="'+alpha+'">'+body+'</g>'
function ring(t){return circ(16,16,14.75,ink,sand,1)+circ(16,16,13,sand)+circ(16,16,7.55,ink)+circ(16,16,5.95,sand)
+'<g transform="rotate('+360*t+' 16 16)">'+line('M16 4 A12 12 0 0 1 28 16',ink,2.6)+'</g>'}
if(i===1){
let q=(t-.16)/.32
if(q>0&&q<1)a+=fade(Math.sin(q*Math.PI)**.5,rect(14.8+6.7*q,16.4-8*q,1.9,1.9,'#71d6c3',dark,.5))
}
if(i===2)a=ring(t)
if(i===3){
a=rect(14,6.75,2,16.5,iv,ink,.65)
for(let y of [4.25,25.75])a+=circ(15,y,2.35,'none',ink,2.3)+circ(15,y,2.35,'none',iv,1.25)
for(let j=0;j<8;j++)a+=fade(.83*wave(t-.12-j*.09),rect(14.32,7.3+j*2,1.36,1.4,ink,'none'))
}
if(i===4){
 // A 48-frame cycle. Both halves travel on the same local axis before rotation.
 const ease=q=>{q=Math.max(0,Math.min(1,q));return q*q*(3-2*q)}
 const travel=ease((t-.05)/.31)-ease((t-.51)/.34)
 const offset=-1.95+3*travel
 for(let s of [1,-1]){
  a+='<g transform="translate(16 15) scale('+s+' 1)'+(still?'':' translate('+offset+' 0)')+'">'+line('M13.4 0 3 -9.2V-3.15H7.2V3.15H3V9.2Z',ink,.95,iv)
  for(let j=0;j<3;j++)a+=fade(.94*wave(still?t-.2-j*.15:t-.12-j*.12),line('M'+(4.4+j*1.55)+' -4.6l1.1 .95 M'+(4.4+j*1.55)+' 4.6l1.1 -.95',ink,.9))
  a+='</g>'
 }
 a+=circ(16,15,2.5,sand,ink,.95)
}
if(i===5){
let u=Math.min(1,t*4,4*(1-t)),q=10-3.5*u*u*(3-2*u)
a=circ(15,15,1.25,iv,dark,.7)
for(let k=0;k<4;k++){
let d='M'+(-q)+' '+(4-q)+'v-4h4'
a+='<g transform="translate(15 15) rotate('+k*90+')">'+line('M0 -13V-3',dark,2.35)+line('M0 -13V-3',iv,1.1)+line(d,dark,2.6)+line(d,u===1?'#68bdb0':iv,1.25)+'</g>'
}
}
if(i===6){
a+='<g transform="translate(12 0) scale(.625)">'+ring(t)+'</g>'
}


// Additional roles use the same ship, border weights and timing as Trial 03.
const group=(xf,body)=>'<g transform="'+xf+'">'+body+'</g>'
const outlined=(d,w=1)=>line(d,dark,w+1.15)+line(d,iv,w)
const red='#da6b55',teal='#68bdb0'
if(i===7){
 const tri='M22.6 1 31 14H14.2Z'
 a+=line(tri,iv,1.15,dark)+circ(22.6,9,2.35,'none',iv,1.05)
 for(const [j,[x,y]] of [[22.6,4.1],[27.7,12],[17.5,12]].entries())
   a+=circ(x,y,1,sand)+fade(wave(t-j*.19),circ(x,y,1.2,teal))
 a+=fade(wave(t-.6),circ(22.6,9,1.1,teal))
}
if(i===8){
 const tri='M15 2.6 29 26.5H1Z'
 a+=line(tri,'#723e34',2.2)+line(tri,red,1.45)
 const alert='M15 10V19 M15 21V23.1'
 a+=line(alert,'#693b31',3)+line(alert,red,2)
 for(let k=0;k<3;k++){
  a+=group('rotate('+k*120+' 15 18.53)',rect(13.65,1.25,2.7,2.7,red,dark,.5)+fade(.9*wave(t*2-k*.11),line('M12.2 7.4 15 2.6 17.8 7.4','#ffbe88',1.5)))
 }
}
if(i>=9&&i<=11){
 a=group('rotate('+[90,45,-45][i-9]+' 16 15)',draw(4,t,128,still).split('32 32">')[1].replace('</svg>',''))
}
if(i===12){
 a=circ(16,15,3.1,iv,ink,1)+circ(16,15,1.35,dark)
 for(let k=0;k<4;k++){
  const arrow='M0 -13.4 4.7 -8.6H2.15V-5.5H-2.15V-8.6H-4.7Z'
  a+=group('translate(16 15) rotate('+k*90+')',line(arrow,ink,.95,iv)
    +outlined('M5.1 -8H8V-5.1',1)
    +fade(.92*wave(t-.14-k*.16),line('M-2.4 -9 0 -11.4 2.4 -9',ink,1.2)))
 }
}
if(i===13){
 const hull='M8.5 1 15.55 21.3 8.5 30 1.45 21.3Z'
 a=line(hull,ink,1.85,dark)+line(hull,iv,1)
 for(let j=0;j<3;j++)a+=fade(.84*wave(t-.15-j*.16),line('M6 '+(18-j*3)+'l2.5 -2 2.5 2',sand,1))
 a+=circ(8.5,22,1.85,iv)+circ(8.5,22,.85,ink)
}
if(i===14){
 const trail='M4 10 16 23Q18 25 20 22L29 13'
 a=line(trail,ink,3.7)+line(trail,iv,2.1)
 a+=line('M2 8 7.5 8.8 8.5 13.5 4 13Z',ink,.9,iv)+circ(5.7,10.9,1.2,dark)
 a+=line('M14.2 23.7 26.2 11.7Q29 9 30.4 12.2L30.6 15 21 24.6 15.8 25.6Z',ink,.9,iv)
 for(let j=0;j<4;j++)a+=fade(.92*wave(t-.14-j*.13),line('M'+(17.6+j*3)+' '+(22-j*3)+'l1.5 1.5',ink,1.25))
}
if(i===15){
 a+=group('translate(22.7 9) rotate(45)',rect(-5.9,-5.9,11.8,11.8,iv,ink,1)+rect(-4.5,-4.5,9,9,dark,'none'))
 for(let k=0;k<4;k++){
  const q=3.45+.85*(1-p)
  a+=group('translate(22.7 9) rotate('+k*90+')',line('M-1.95 '+(-q)+'l1.95 -1.95 1.95 1.95 -1.95 1.95Z',red,.35,red))
 }
 a+=circ(22.7,9,1.15,iv)
}
if(i===16){
 a+=circ(23,8.85,8.15,iv,ink,.85)+circ(23,8.85,6.65,dark)
 a+=circ(23,7.1,2.15,sand)+line('M18.9 12.1Q23 7.6 27.1 12.1',sand,1.6)
 let y=4.6+t*9,w=Math.sqrt(35-(y-8.85)**2)
 a+=fade(Math.sin(Math.PI*t)**2,line('M'+(23-w)+' '+y+'h'+(w*2),teal,1.35))
}

return `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="0 0 32 32">${a}</svg>`
}
const png=s=>new Resvg(s,{font:{loadSystemFonts:false}}).render().asPng()
const B=Buffer.from,cat=Buffer.concat,u=(...v)=>{let b=Buffer.alloc(v.length*4);v.forEach((x,i)=>b.writeUInt32LE(x,i*4));return b}
function cur(i,t,still=false){
let imgs=[],dir=[],sizes=[32,40,48,56,64,80,96,128],off=6+16*sizes.length
for(let n of sizes){
let {data}=PNG.sync.read(png(draw(i,t,n,still))),mask=Buffer.alloc(n*Math.ceil(n/32)*4),pix=Buffer.alloc(n*n*4)
for(let y=0;y<n;y++)for(let x=0;x<n;x++){
let k=4*(y*n+x),l=4*((n-y-1)*n+x)
pix.writeUInt32LE(data.readUInt32LE(l),k);pix[k]=data[l+2];pix[k+2]=data[l]
if(!data[l+3])mask[y*Math.ceil(n/32)*4+(x>>3)]|=128>>(x%8)
}
let img=n>=80?png(draw(i,t,n,still)):cat([u(40,n,n*2,0x200001,0,pix.length,0,0,0,0),pix,mask])
dir.push(cat([B([n,n,0,0,...hot[i].flatMap(x=>[Math.round(x*n/32),0])]),u(img.length,off)]));imgs.push(img);off+=img.length
}
return cat([B([0,0,2,0,sizes.length,0]),...dir,...imgs])
}
const chunk=(id,...parts)=>{let b=cat(parts);return cat([B(id),u(b.length),b,Buffer.alloc(b.length%2)])}
let frames=[]
names.forEach((name,i)=>{
let count=[32,48,32,48,48,48,32][i]||48,rate=[6,2,2,2,2,2,2][i]||2,icons=[]
frames.push({rate,svg:[]})
for(let j=0;j<count;j++){
let t=j/count,c=cur(i,t)
if(!j){fs.writeFileSync(out+name+'.cur',cur(i,t,true));fs.writeFileSync(out+name+'.svg',draw(i,t,128,true))}
icons.push(chunk('icon',c));frames[i].svg.push(draw(i,t))
}
fs.writeFileSync(out+name+'.ani',chunk('RIFF',B('ACON'),chunk('anih',u(36,count,count,0,0,0,1,rate,1)),chunk('LIST',B('fram'),...icons)))
})
const {GIFEncoder,quantize,applyPalette}=require('gifenc')
const gif=GIFEncoder()
const W=1080,H=638
const labels='正常选择 链接选择 忙碌 文本选择 水平调整 精确选择 后台运行 帮助选择 不可用 垂直调整 西北／东南 东北／西南 移动 候选选择 手写 位置选择 人员选择'.split(' ')
const order=[0,1,7,15,16,8,2,6,3,5,13,14,4,9,10,11,12]
const text=(x,y,s,size,color=iv)=>'<text font-family="Microsoft YaHei" x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'">'+s+'</text>'
let panel=rect(0,0,W,H,'#282824','none')
const slots=[]
panel+=text(37,52,'NieR:Automata   /   HACK  HD',33)+text(811,48,'WINDOWS    ·    17  CURSORS',16,sand)
panel+=rect(38,78,1004,1,'#817f72','none')
for(let c=0;c<3;c++){
 const x=38+c*341
 panel+=rect(x,100,322,31,sand,'none')+rect(x+10,109,12,12,dark,'none')
 panel+=text(x+33,122,['01     机体与目标','02     状态与输入','03     窗口与方向'][c],16,dark)
 for(let r=0;r<6;r++){
  const y=139+r*78,idx=order[c*6+r]
  if(idx===undefined){
   panel+=text(x+6,y+33,'32   40   48   56   64   80   96   128 px',15,sand)
   panel+=text(x+6,y+56,'ANI    /    CUR    /    SVG',14,'#aca794')
   continue
  }
  panel+=rect(x,y,322,72,'#373732','none')+rect(x+250,y,72,72,'#eae6d9','none')
  panel+=text(x+15,y+33,labels[idx],18)+text(x+15,y+55,names[idx].toUpperCase(),12,'#b3afa1')
  slots.push({x,y,idx})
 }
}
function render(body,w,h,fonts=false){
 return new Resvg('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'">'+body+'</svg>',{font:{loadSystemFonts:false,fontFiles:fonts?['C:/Windows/Fonts/msyh.ttc']:[]}}).render().pixels
}
const bg=render(panel,W,H,true)
let palette
for(let j=0;j<96;j++){
 const data=Buffer.from(bg)
 for(const {x,y,idx} of slots){
  const {svg,rate}=frames[idx],body=svg[Math.floor(j*2/rate)%svg.length].split('32 32">')[1].replace('</svg>','')
  for(const [sz,left] of [[60,167],[32,270]]){
   const pixels=render(rect(0,0,sz,sz,sz===60?'#373732':'#eae6d9','none')+'<g transform="scale('+sz/32+')">'+body+'</g>',sz,sz)
   for(let row=0;row<sz;row++)pixels.copy(data,4*((y+(72-sz)/2+row)*W+x+left),row*sz*4,(row+1)*sz*4)
  }
 }
 if(!j){
  palette=quantize(data,248).concat([[104,189,176],[113,214,195],[255,190,136],[216,255,236],[159,230,206],[177,243,220],[255,253,240],[252,148,112]])
 }
 gif.writeFrame(applyPalette(data,palette),W,H,{palette,delay:j%3===1?40:30})
}
gif.finish();fs.writeFileSync(media+'preview.gif',gif.bytes())


const resizeGif=GIFEncoder()
for(let j=0;j<48;j++){
 const row=[4,9,10,11].map((i,k)=>'<g transform="translate('+(32+k*144)+' 16) scale(2.5)">'+frames[i].svg[j].split('32 32">')[1].replace('</svg>','')+'</g>').join('')
 const pixels=render(rect(0,0,576,112,'#282925','none')+row,576,112)
 resizeGif.writeFrame(applyPalette(pixels,palette),576,112,{palette,delay:j%3===1?40:30})
}
resizeGif.finish();fs.writeFileSync(media+'resize.gif',resizeGif.bytes())

// Embed the 64px animation strips for offline playback.
const data=names.map(name=>{
const src=fs.readFileSync(out+name+'.ani'),n=src.readUInt32LE(24),rate=src.readUInt32LE(48)
let off=68,x,y,sheet=new PNG({width:n*64,height:64})
for(let j=0;j<n;j++){
 const base=off+8,entry=base+6+4*16,k=base+src.readUInt32LE(entry+12)+40
 if(src[entry]!==64)throw Error(name)
 x=src.readUInt16LE(entry+4);y=src.readUInt16LE(entry+6)
 for(let a=0;a<4096;a++){let s=k+4*a,d=4*((63-(a>>6))*n*64+j*64+a%64);sheet.data[d]=src[s+2];sheet.data[d+1]=src[s+1];sheet.data[d+2]=src[s];sheet.data[d+3]=src[s+3]}
 const len=src.readUInt32LE(off+4);off+=8+len+(len%2)
}
return {n,rate,x,y,url:'data:image/png;base64,'+PNG.sync.write(sheet).toString('base64')}
})
fs.writeFileSync(root+'/Hack-HD-Lab.html',fs.readFileSync(root+'/lab.template.html','utf8').replace('__DATA__',JSON.stringify(data)))
