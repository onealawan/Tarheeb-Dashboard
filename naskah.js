/* Editor bersama untuk SOP, Formulir, dan Profil */
const $=s=>document.querySelector(s),P=$('#paper'),NM=document.body.dataset.nama,J=document.body.dataset.judul,SB=document.body.dataset.sub;
$('#bar').innerHTML='<p class="ed">Ketuk teks untuk mengubahnya. Tekan Enter di daftar untuk menambah nomor.</p><button class="ed" id="ub">Urungkan</button><button class="ed" id="bd">Tebal</button><button class="ed" id="tb">+ Baris</button><button class="ed" id="hp">Hapus baris</button><button id="pdf" hidden>PDF</button>';
let H=[P.innerHTML],tm=null,akhir=null;
function fit(){const w=$('#wrap'),s=Math.min(1,w.clientWidth/794);P.style.transform=s<1?'scale('+s+')':'';w.style.height=P.offsetHeight*s+'px'}
function catat(){if(H[H.length-1]!==P.innerHTML){H.push(P.innerHTML);if(H.length>40)H.shift()}}
function ubah(){fit();if(window.__ubah)window.__ubah(P.innerHTML)}
window.muat=h=>{P.innerHTML=h;H=[h];fit()};
window.baca=()=>{document.body.classList.add('baca');document.body.classList.remove('edit');P.contentEditable='false';fit()};
P.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(catat,600);ubah()});
document.addEventListener('paste',e=>{if(P.isContentEditable&&P.contains(e.target)){e.preventDefault();document.execCommand('insertText',false,(e.clipboardData||window.clipboardData).getData('text/plain'))}});
document.addEventListener('selectionchange',()=>{const n=getSelection().anchorNode;if(n&&P.contains(n))akhir=(n.nodeType===1?n:n.parentElement).closest('li,tr')});
document.querySelectorAll('#bar button').forEach(b=>b.onmousedown=e=>e.preventDefault());
$('#bd').onclick=()=>document.execCommand('bold');
$('#ub').onclick=()=>{clearTimeout(tm);catat();if(H.length<2)return;H.pop();P.innerHTML=H[H.length-1];akhir=null;ubah()};
const perlu=()=>{if(akhir&&P.contains(akhir))return akhir;alert('Ketuk dulu baris daftar atau tabel yang dimaksud.');return null};
$('#tb').onclick=()=>{const r=perlu();if(!r)return;catat();const n=r.cloneNode(true);if(n.tagName==='LI')n.textContent='Tulis langkah di sini.';else n.querySelectorAll('td').forEach(c=>{if(c.querySelector('.fld'))c.querySelector('.fld').textContent='';else c.textContent='Tulis di sini'});if(r.querySelector('th')){alert('Ketuk baris isi tabel, bukan judulnya.');return}r.after(n);akhir=n;catat();ubah();n.scrollIntoView({block:'center'})};
$('#hp').onclick=()=>{const r=perlu();if(!r)return;if(r.querySelector('th')||r.parentElement.children.length<2){alert('Baris ini tidak bisa dihapus.');return}catat();r.remove();akhir=null;catat();ubah()};
addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);fit();
const WR='#fbf7f0',K=210/794;
async function buat(){const sel=$('#wrap'),E=document.body.classList.contains('edit');document.body.classList.remove('edit');P.style.transform='';sel.style.height='auto';if(document.activeElement)document.activeElement.blur();getSelection().removeAllRanges();
 const F=[...P.querySelectorAll('.fld')],Fv=F.map(f=>f.textContent.trim());
 try{await document.fonts.ready;F.forEach(f=>f.dataset.v=f.innerHTML);F.forEach(f=>f.textContent='');
 const base=P.getBoundingClientRect().top,R=e=>{const r=e.getBoundingClientRect();return[r.top-base,r.bottom-base]},MAX=974,pg=[];
 for(const blok of P.children){if(blok.classList.contains('hal')){const[a,b]=R(blok);pg.push({a,b,penuh:1});continue}
  const U=[...blok.querySelectorAll('h2,h3,p,li,tr,.note,.r,.ck,.pb')].filter(e=>!(e.tagName==='P'&&e.closest('.note'))&&!(e.closest('.sig')&&e.previousElementSibling));let[ps]=R(blok);const st=[ps+18];ps=st[0];
  U.forEach((e,i)=>{let[t,b]=R(e);if(e.closest('.sig'))b=R(e.closest('table'))[1];if(e.classList.contains('pb')){if(t>ps+5){st.push(t);ps=t}return}if(/^H[23]$/.test(e.tagName)&&U[i+1])b=Math.max(b,R(U[i+1])[1]);if(b-ps>MAX&&t>ps+5){st.push(t);ps=t}});
  st.push(R(blok)[1]-(40));for(let i=0;i<st.length-1;i++)if(st[i+1]-st[i]>8)pg.push({a:st[i],b:st[i+1]})}
 const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',compress:true}),isi=pg.filter(x=>!x.penuh).length;let no=0;
 for(let k=0;k<pg.length;k++){const q=pg[k],h=q.b-q.a;if(k)pdf.addPage();const cv=await html2canvas(P,{scale:2,backgroundColor:WR,x:0,y:q.a,width:794,height:h,windowWidth:794,logging:false}),im=cv.toDataURL('image/jpeg',.9);cv.width=cv.height=0;
  if(q.penuh){const s=Math.min(1,1123/h);pdf.setFillColor(251,247,240);pdf.rect(0,0,210,297,'F');pdf.addImage(im,'JPEG',(210-210*s)/2,0,210*s,Math.min(297,h*K*s)+(s===1&&h>=1122?.3:0));q.y=0;q.s=s;continue}
  no++;pdf.setFillColor(251,247,240);pdf.rect(0,0,210,297,'F');q.s=Math.min(1,258/(h*K));q.y=24;pdf.addImage(im,'JPEG',(210-210*q.s)/2,q.y,210*q.s,h*K*q.s);
  pdf.setFillColor(42,26,15);pdf.rect(0,0,3.9,297,'F');pdf.setFillColor(176,141,85);pdf.rect(3.9,0,.6,297,'F');pdf.setFont('times','bold');pdf.setFontSize(15);pdf.setTextColor(42,26,15);pdf.text('TARHEEB',16.2,13.6,{charSpace:.7});pdf.setFont('helvetica','normal');pdf.setFontSize(6.2);pdf.setTextColor(176,141,85);pdf.text('HARAMAIN HOSPITALITY',16.2,17.2,{charSpace:.55});
  pdf.setFontSize(8.5);pdf.setTextColor(122,104,86);pdf.text(J,193.8,13.6,{align:'right'});pdf.text(SB,193.8,17.4,{align:'right'});pdf.setDrawColor(42,26,15);pdf.setLineWidth(.45);pdf.line(16.2,20.2,193.8,20.2);pdf.setLineWidth(.15);pdf.line(16.2,21.2,193.8,21.2);pdf.setDrawColor(217,199,165);pdf.line(16.2,284,193.8,284);pdf.text('TARHEEB Haramain Hospitality',16.2,288.5);pdf.text('Halaman '+no+' dari '+isi,193.8,288.5,{align:'right'})}
 /* kolom isian tetap bisa diketik di PDF */
 const A=pdf.AcroForm,taruh=(e,mk)=>{const r=e.getBoundingClientRect(),t=r.top-base,l=r.left-P.getBoundingClientRect().left,i=pg.findIndex(q=>t>=q.a-1&&t<q.b);if(i<0)return;const q=pg[i],s=q.s,o=(210-210*s)/2;pdf.setPage(i+1);const f=mk();f.Rect=[o+l*K*s,q.y+(t-q.a)*K*s,r.width*K*s,r.height*K*s];pdf.addField(f)};
 F.forEach((e,i)=>taruh(e,()=>{const f=new A.TextField();f.fieldName='isian'+(i+1);f.fontName='helvetica';f.fontSize=9.5;f.maxFontSize=9.5;f.multiline=e.classList.contains('t');f.value=Fv[i];return f}));
 [...P.querySelectorAll('.cb')].forEach((e,i)=>taruh(e,()=>{const f=new A.CheckBox();f.fieldName='centang'+(i+1);f.appearanceState='Off';return f}));
 return pdf.output('blob')}finally{F.forEach(f=>{f.innerHTML=f.dataset.v||'';delete f.dataset.v});if(E)document.body.classList.add('edit');fit()}}
const b=$('#pdf');b.hidden=false;if(parent!==window)b.style.display='none';b.onclick=async()=>{const t=b.textContent;b.disabled=true;b.textContent='Menyiapkan…';try{const d=await buat(),f=NM+'.pdf';if(window.__share){const s=window.__share;s(f,d)}else{const a=document.createElement('a');a.href=URL.createObjectURL(d);a.download=f;document.body.appendChild(a);a.click();a.remove()}}catch(e){console.error(e);if(window.__gagal)window.__gagal(e);else alert('PDF gagal dibuat: '+(e&&e.message||e))}finally{b.disabled=false;b.textContent=t}};
