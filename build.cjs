const fs=require('fs'),path=require('path'),{Resvg}=require('@resvg/resvg-js'),{PNG}=require('pngjs')
const root=__dirname, out=root+'/cursors/', media=root+'/'
const names=['Normal','Link','Busy','Text','Horizontal','Precision','Working'],hot=[[0,1],[0,1],[5,5],[15,15],[16,15],[15,15],[0,1]]
const ink='#625e53',iv='#e1ddcf',sand='#cdc8b0',dark='#47443c'
const rect=(x,y,w,h,f,s=ink,b=.8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`
const circ=(x,y,r,f,s='none',b=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`
const line=(d,s,b,f='none')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${b}" stroke-linejoin="round"/>`
function draw(i,t,n=128){
let p=(1-Math.cos(t*2*Math.PI))/2,a=''
if(i<2||i===6){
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
for(let s of [1,-1]){
a+='<g transform="translate(16 15) scale('+s+' 1)">'+line('M13.4 0 3 -9.2V-3.15H7.2V3.15H3V9.2Z',ink,.95,iv)
for(let j=0;j<3;j++)a+=fade(.94*wave(t-.2-j*.15),line('M'+(4.4+j*1.55)+' -4.6l1.1 .95 M'+(4.4+j*1.55)+' 4.6l1.1 -.95',ink,.9))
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

return `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="0 0 32 32">${a}</svg>`
}
const png=s=>new Resvg(s,{font:{loadSystemFonts:false}}).render().asPng()
const B=Buffer.from,cat=Buffer.concat,u=(...v)=>{let b=Buffer.alloc(v.length*4);v.forEach((x,i)=>b.writeUInt32LE(x,i*4));return b}
function cur(i,t){
let imgs=[],dir=[],sizes=[32,40,48,56,64,80,96,128],off=6+16*sizes.length
for(let n of sizes){
let {data}=PNG.sync.read(png(draw(i,t,n))),mask=Buffer.alloc(n*Math.ceil(n/32)*4),pix=Buffer.alloc(n*n*4)
for(let y=0;y<n;y++)for(let x=0;x<n;x++){
let k=4*(y*n+x),l=4*((n-y-1)*n+x)
pix.writeUInt32LE(data.readUInt32LE(l),k);pix[k]=data[l+2];pix[k+2]=data[l]
if(!data[l+3])mask[y*Math.ceil(n/32)*4+(x>>3)]|=128>>(x%8)
}
let img=n>=80?png(draw(i,t,n)):cat([u(40,n,n*2,0x200001,0,pix.length,0,0,0,0),pix,mask])
dir.push(cat([B([n,n,0,0,...hot[i].flatMap(x=>[Math.round(x*n/32),0])]),u(img.length,off)]));imgs.push(img);off+=img.length
}
return cat([B([0,0,2,0,sizes.length,0]),...dir,...imgs])
}
const chunk=(id,...parts)=>{let b=cat(parts);return cat([B(id),u(b.length),b,Buffer.alloc(b.length%2)])}
let frames=[]
names.forEach((name,i)=>{
let count=[32,48,32,48,48,48,32][i],rate=[6,2,2,2,2,2,2][i],icons=[]
frames.push({rate,svg:[]})
for(let j=0;j<count;j++){
let t=j/count,c=cur(i,t)
if(!j){fs.writeFileSync(out+name+'.cur',c);fs.writeFileSync(out+name+'.svg',draw(i,t))}
icons.push(chunk('icon',c));frames[i].svg.push(draw(i,t))
}
fs.writeFileSync(out+name+'.ani',chunk('RIFF',B('ACON'),chunk('anih',u(36,count,count,0,0,0,1,rate,1)),chunk('LIST',B('fram'),...icons)))
})
const {GIFEncoder,quantize,applyPalette}=require('gifenc')
const gif=GIFEncoder()
let palette
for(let j=0;j<96;j++){
const svg='<svg xmlns="http://www.w3.org/2000/svg" width="896" height="194">'+rect(0,0,896,134,'#292a2c','none')+rect(0,134,896,60,'#eeeade','none')+frames.map(({svg,rate},i)=>[96,40].map((size,h)=>'<g transform="translate('+(128*i+(128-size)/2)+' '+(h?144:19)+') scale('+size/32+')">'+svg[Math.floor(j*2/rate)%svg.length].split('32 32">')[1].replace('</svg>','')+'</g>').join('')).join('')+'</svg>'
let data=new Resvg(svg,{font:{loadSystemFonts:false}}).render().pixels
if(j===0)palette=quantize(data,256)
gif.writeFrame(applyPalette(data,palette),896,194,{palette,delay:j%3===1?40:30})
}
gif.finish();fs.writeFileSync(media+'preview.gif',gif.bytes())
