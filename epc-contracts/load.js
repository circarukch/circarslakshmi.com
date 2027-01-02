(function(){
// ---- FIGURES ----------------------------------------------------------------
// One entry per choice: [capacity in TPH, market, [[machine, HP of one, model or size], ...]].
// A choice without a list is shown as "Coming soon" and cannot be picked. Add its list to open it.
// List the machines in the order the grain meets them. A name that comes up twice is shown as "after <machine above it>".
var LIST=[
[2,'Non Trading',[
['Loading Elevator',2,'AA 08'],
['Paddy Sieve',2,'8 x 4 Double Deck'],
['Elevator',1.5,'AA 06'],
['Paddy Cleaner',5,'Drum Sieve + Inbuilt Blower + Destoner'],
['Elevator',1.5,'AA 06'],
['Manual Rubber Sheller',10,'10 Inch AL Drum Rubber Rolls'],
['Husk Aspirator',3,'36 Inches SS'],
['Elevator',1.5,'AA 06'],
['Separator',2,'8 Tray Counter Weight Model'],
['Elevator (for full rice)',1,'AA 05'],
['Elevator (for mixture)',1.5,'AA 06'],
['Magnetic Cleaner',1.5,'600 MM Width'],
['Whitener',15,'5 Stones'],
['Bran Blower',5,'Cast Iron BB 8'],
['Cheeru Blower',3,'Cast Iron BB 6'],
['Elevator',1,'AA 05'],
['Rice Grader',1.5,'8 x 3 Double Deck'],
['Elevator',1,'AA 05']
]],
[2,'Trading',[
['Loading Elevator',2,'AA 08'],
['Paddy Sieve',2,'8 x 4 Double Deck'],
['Elevator',1.5,'AA 06'],
['Paddy Cleaner',5,'Drum Sieve + Inbuilt Blower + Destoner'],
['Elevator',1.5,'AA 06'],
['Manual Rubber Sheller',10,'10 Inch AL Drum Rubber Rolls'],
['Husk Aspirator',3,'36 Inches SS'],
['Elevator',1.5,'AA 06'],
['Separator',2,'8 Tray Counter Weight Model'],
['Elevator (for full rice)',1,'AA 05'],
['Elevator (for mixture)',1.5,'AA 06'],
['Magnetic Cleaner',1.5,'600 MM Width'],
['Whitener',20,'5 Stones'],
['Elevator',1,'AA 05'],
['Super Glazer',30,'Poly M3'],
['Bran Blower',7.5,'Cast Iron BB 10'],
['Cheeru Blower',5,'Cast Iron BB 8'],
['Elevator',1,'AA 05'],
['Rice Shifter',1.5,'5 Trays and 4 Outputs'],
['Elevator',1,'AA 05'],
['Compressor',10,'120 Channels, 2 Chute'],
['Elevator',1,'AA 05']
]],
[4,'CMR'],
[4,'Private Market'],
[6,'CMR'],
[6,'Private Market'],
[8,'CMR'],
[8,'Private Market']
];
var HP=1.33; // HP in one kW, as in Circars' own sheet
// -----------------------------------------------------------------------------
var d=document,T=d.getElementById('load'),$=function(s){return T.querySelector(s)},now=null,MAX=99;
var caps=$('.caps'),step=$('.step2'),box=$('.mlist');
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function n(v){return String(Math.round(v*10)/10)}
function name(c){return 'Up to '+c[0]+' TPH, '+c[1]}
function input(type,cls,val){var l=el('label',cls),i=el('input');i.type=type;i.value=val;l.appendChild(i);return l}
LIST.forEach(function(c){if(c[2])c[2]=c[2].map(function(m,i,all){
var twin=all.filter(function(o){return o[0]===m[0]}).length>1;
return {name:m[0],hp:m[1],spec:m[2]||'',qty:1,on:false,after:twin&&i?'after '+all[i-1][0]:''}})});
LIST.forEach(function(c,i){var l=input('radio','cap',i),s=el('span');l.firstChild.name='cap';s.appendChild(el('b','','Up to '+c[0]+' TPH'));s.appendChild(d.createTextNode(c[1]));if(!c[2]){l.firstChild.disabled=true;l.className+=' off';s.appendChild(el('i','','Coming soon'))}l.appendChild(s);caps.appendChild(l)});
function kw(h){return n(h/HP)+' kW'}
function power(m){var t=m.hp*m.qty;return m.qty>1?n(m.hp)+' HP each, '+n(t)+' HP ('+kw(t)+') in all':n(t)+' HP ('+kw(t)+')'}
function total(){
var on=now[2].filter(function(m){return m.on}),hp=on.reduce(function(a,m){return a+m.hp*m.qty},0),all=on.reduce(function(a,m){return a+m.qty},0);
$('.kw').textContent=kw(hp);$('.hp').textContent=n(hp)+' HP';
$('.cnt').textContent=on.length?on.length+' of '+now[2].length+' ticked'+(all>on.length?', '+all+' machines':''):'Tick a machine to start';
$('.all').textContent=on.length===now[2].length?'Clear all':'Tick all';
var a=$('.send');a.hidden=$('.pdf').hidden=!on.length;$('.sum').classList.toggle('has',on.length>0);
a.href='https://wa.me/919949000200?text='+encodeURIComponent('Rice mill enquiry: '+name(now)+'\n'+on.map(function(m){return '- '+(m.qty>1?m.qty+' x ':'')+m.name+(m.after?' '+m.after:'')+(m.spec?', '+m.spec:'')+', '+power(m)}).join('\n')+'\nConnected load estimate: '+kw(hp)+' ('+n(hp)+' HP)');
}
function list(){
box.textContent='';$('.chosen').textContent=name(now);
now[2].forEach(function(m){
var w=el('div','mach'),l=input('checkbox','',m.name),id=m.name+(m.after?' '+m.after:''),t=el('span','',m.name),p=el('em'),s=el('div','qty'),c=l.firstChild,a=el('button','','\u2212'),b=el('button','','+'),v=el('input');
c.checked=m.on;var k=[m.spec,m.after].filter(Boolean).join(', ');if(k)t.appendChild(el('em','',k.charAt(0).toUpperCase()+k.slice(1)));t.appendChild(p);l.appendChild(t);
c.addEventListener('change',function(){m.on=c.checked;total()});
function set(x,keep){x=Math.max(1,Math.min(MAX,parseInt(x,10)||1));m.qty=x;if(!keep)v.value=x;a.disabled=x<=1;b.disabled=x>=MAX;p.textContent=power(m)}
// changing the number of a machine also ticks it
function pick(x,keep){set(x,keep);m.on=c.checked=true;total()}
a.type=b.type='button';a.setAttribute('aria-label','One less '+id);b.setAttribute('aria-label','One more '+id);
v.type='text';v.inputMode='numeric';v.maxLength=2;v.autocomplete='off';v.setAttribute('aria-label','Number of '+id);
a.onclick=function(){pick(m.qty-1)};b.onclick=function(){pick(m.qty+1)};
v.onfocus=function(){v.select()};v.oninput=function(){pick(v.value,true)};v.onblur=function(){set(v.value)};
set(m.qty);s.appendChild(a);s.appendChild(v);s.appendChild(b);w.appendChild(l);w.appendChild(s);box.appendChild(w)});
total()}
caps.addEventListener('change',function(e){now=LIST[+e.target.value];[].forEach.call(caps.children,function(l){l.classList.toggle('sel',l.firstChild.checked)});step.hidden=false;T.querySelector('.tool').classList.add('on');list()});
$('.all').addEventListener('click',function(){var f=this.textContent==='Tick all';now[2].forEach(function(m){m.on=f});list()});
// ---- PDF: a small A4 writer, made in the customer's browser, nothing is sent anywhere ----
function save(blob,file){var a=el('a'),u=URL.createObjectURL(blob);a.href=u;a.download=file;d.body.appendChild(a);a.click();d.body.removeChild(a);setTimeout(function(){URL.revokeObjectURL(u)},60000)}
function logo(){try{var g=d.querySelector('.logo img'),c=el('canvas'),x=c.getContext('2d');c.width=g.naturalWidth;c.height=g.naturalHeight;if(!c.width)return null;x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(g,0,0);return {w:c.width,h:c.height,b:atob(c.toDataURL('image/jpeg',.92).split(',')[1])}}catch(e){return null}}
function pdf(){
var on=now[2].filter(function(m){return m.on}),L=logo(),pages=[],o,y,hp=0,cnt=0;
var RED='.784 .122 .149',INK='.067 .071 .078',GREY='.357 .369 .4';
function esc(t){return String(t).replace(/[^\x20-\x7e]/g,' ').replace(/[\\()]/g,'\\$&')}
function text(x,t,size,bold,col){o.push('BT '+(col||INK)+' rg /F'+(bold?2:1)+' '+size+' Tf '+x.toFixed(2)+' '+y+' Td ('+esc(t)+') Tj ET')}
// right-aligned numbers: in Helvetica each digit is .556 wide, a point .278
function num(x,t,size,bold){var w=0;t.split('').forEach(function(c){w+=c==='.'?.278:.556});text(x-w*size,t,size,bold)}
var W=el('canvas').getContext('2d');function wide(t,size){W.font=size+'px Helvetica,Arial,sans-serif';return W.measureText(t).width}
function line(col){o.push(col+' RG .7 w 48 '+(y-7)+' m 547 '+(y-7)+' l S')}
function head(){y-=6;text(48,'Machine',10,true,GREY);text(316,'Number',10,true,GREY);text(378,'HP each',10,true,GREY);text(454,'HP',10,true,GREY);text(526,'kW',10,true,GREY);line(INK);y-=22}
function page(){o=[];pages.push(o);y=780}
page();
if(L)o.push('q '+(92*L.w/L.h).toFixed(2)+' 0 0 92 '+(547-92*L.w/L.h).toFixed(2)+' 708 cm /Im Do Q');
y=786;text(48,'Circars Lakshmi Mill Stores',15,true);y-=3;
['12-10-58, Circars House','One Town, Vijayawada 520001','Andhra Pradesh','GSTIN 37AACFC0544M1ZH','Call or WhatsApp +91 99490 00200     circars@naganna.in     circarslakshmi.com'].forEach(function(t){y-=14;text(48,t,10,false,GREY)});
y=672;text(48,'Connected load estimate',22,true);y-=22;text(48,'Rice mill: '+name(now),12);
var t=new Date(),M='January February March April May June July August September October November December'.split(' ');y-=17;text(48,'Date: '+t.getDate()+' '+M[t.getMonth()]+' '+t.getFullYear(),12,false,GREY);y-=30;head();var gap=Math.max(18,Math.min(22,Math.floor((y-120)/on.length*100)/100)); // closer rows keep a long list on one page
on.forEach(function(m){if(y<110){page();head()}var h=m.hp*m.qty;hp+=h;cnt+=m.qty;var nm=m.name+(m.after?' ('+m.after+')':'');text(48,nm,10.5);if(m.spec)text(54+wide(nm,10.5),m.spec,8.5,false,GREY);num(352,String(m.qty),10.5);num(416,n(m.hp),10.5);num(468,n(h),10.5);num(547-7,(h/HP).toFixed(2),10.5);line('.86 .867 .882');y=+(y-gap).toFixed(2)});
if(y<120)page();
y-=6;text(48,'Total',12,true);num(352,String(cnt),12,true);num(468,n(hp),12,true);num(540,(hp/HP).toFixed(2),12,true);
y-=40;text(48,'Connected load: '+kw(hp)+' / '+n(hp)+' HP',16,true,RED);
y-=24;text(48,'This is an estimate. We confirm the final load when we design your mill.',10,false,GREY);
var out='%PDF-1.4\n%\xe2\xe3\xcf\xd3\n',at=[],N=5+(L?1:0),kids=pages.map(function(_,i){return (N+i*2)+' 0 R'}).join(' ');
function obj(i,body){at[i]=out.length;out+=i+' 0 obj\n'+body+'\nendobj\n'}
obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Count '+pages.length+'/Kids['+kids+']>>');
obj(3,'<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>');obj(4,'<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>');
if(L)obj(5,'<</Type/XObject/Subtype/Image/Width '+L.w+'/Height '+L.h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+L.b.length+'>>\nstream\n'+L.b+'\nendstream');
pages.forEach(function(p,i){var c=p.join('\n');obj(N+i*2,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>'+(L?'/XObject<</Im 5 0 R>>':'')+'>>/Contents '+(N+i*2+1)+' 0 R>>');obj(N+i*2+1,'<</Length '+c.length+'>>\nstream\n'+c+'\nendstream')});
var x=out.length,k=N+pages.length*2;out+='xref\n0 '+k+'\n0000000000 65535 f \n';for(var i=1;i<k;i++)out+=('000000000'+at[i]).slice(-10)+' 00000 n \n';
out+='trailer\n<</Size '+k+'/Root 1 0 R>>\nstartxref\n'+x+'\n%%EOF';
var u=new Uint8Array(out.length);for(i=0;i<out.length;i++)u[i]=out.charCodeAt(i);
return new Blob([u],{type:'application/pdf'})}
$('.pdf').addEventListener('click',function(){save(pdf(),'circars-connected-load.pdf')});
T.hidden=false;
})()
