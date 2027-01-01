(async()=>{
 const el=id=>document.getElementById(id);
 const entries=el('entries'), editor=el('editor'), choice=el('choice'),
 title=el('headline'), date=el('posted'), body=el('copy'), file=el('importer'),
 feedback=el('feedback'), preview=el('preview');

 // Blog files are loaded as ordinary scripts, so this works on GitHub Pages
 // and when index.html is opened directly from a local folder.
 window.portfolioPosts=[];
 const files=Array.isArray(window.portfolioPostFiles)?window.portfolioPostFiles:[];
 let loadFailed=!Array.isArray(window.portfolioPostFiles);
 const loaded=await Promise.all(files.map(path=>new Promise(resolve=>{
   const script=document.createElement('script');
   script.src=path;
   script.onload=()=>resolve(true);
   script.onerror=()=>resolve(false);
   document.head.append(script);
 })));
 loadFailed=loadFailed||loaded.some(ok=>!ok)||window.portfolioPosts.length!==files.length;
 const fileById=new Map();
 for(const post of window.portfolioPosts){
   const template=document.createElement('template');
   template.innerHTML=post.html;
   const article=template.content.firstElementChild;
   if(!article||!article.matches('article[id]')){loadFailed=true;continue}
   fileById.set(article.id,post.file);
   entries.append(article);
 }
 const stamp=p=>p.querySelector('time').dateTime;
 for(const post of Array.from(entries.children).sort((x,y)=>stamp(y).localeCompare(stamp(x))))entries.append(post);
 if(loadFailed){
   el('empty').hidden=false;
   el('empty').textContent='Some blog files could not be loaded. Check that the blogs folder is next to index.html.';
 }
 function linkify(root){
   for(const a of Array.from(root.querySelectorAll('article'))){
     const t=a.querySelector('time');
     t.textContent=new Date(t.dateTime+'T12:00:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
   }
 }
 linkify(entries);
 if(!loadFailed)el('empty').hidden=!!entries.children.length;
 function follow(){
   const target=el(location.hash.slice(1));
   if(target && entries.contains(target) && target.matches('article')){
     target.querySelector('details').open=true;
     target.scrollIntoView();
   }
 }
 addEventListener('hashchange',follow);follow();
 if(location.protocol!=='file:'||loadFailed)return;
 editor.hidden=false;
 for(const post of entries.children)choice.add(new Option(post.querySelector('h3').textContent,post.id));
 const picker=el('photos'),tray=el('tray'), photos=new Map();
 function attach(key,src,caption='',alt=''){
   const row=document.createElement('div');
   row.innerHTML='<img alt=""><strong></strong><label>Caption<input></label><label>Image description for screen readers<input></label><button type="button">Remove photo</button>';
   row.querySelector('img').src=src;
   row.querySelector('strong').textContent=key;
   const [cap,desc]=row.querySelectorAll('input');
   cap.value=caption;desc.value=alt;
   row.querySelector('button').onclick=()=>{
     body.value=body.value.split(key).join('');
     row.remove();photos.delete(key);preview.replaceChildren();
   };
   tray.append(row);photos.set(key,{src,cap,desc});
 }
 function restore(old){
   photos.clear();tray.replaceChildren();
   if(!old)return '';
   return Array.from(old.querySelector('.prose').childNodes,n=>{
     if(n.nodeType===3)return n.textContent;
     const img=n.querySelector('img'),key=n.dataset.key;
     if(!photos.has(key))attach(key,img.getAttribute('src'),n.querySelector('figcaption')?.textContent||'',img.alt);
     return key;
   }).join('');
 }
 picker.onchange=async()=>{
   const files=Array.from(picker.files),failed=[];
   picker.disabled=true;choice.disabled=true;body.readOnly=true;file.disabled=true;
   feedback.textContent='Preparing photos…';
   for(const f of files){
     const url=URL.createObjectURL(f);
     try{
       const img=new Image();img.src=url;await img.decode();
       const c=document.createElement('canvas'),scale=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));
       c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));
       const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);
       let i=1;while(photos.has('[photo '+i+']')||body.value.includes('[photo '+i+']'))i++;
       const key='[photo '+i+']';
       attach(key,c.toDataURL('image/jpeg',.86));
       const pos=body.selectionEnd;body.setRangeText(key,pos,pos,'end');
     }catch{failed.push(f.name)}finally{URL.revokeObjectURL(url)}
   }
   picker.disabled=choice.disabled=body.readOnly=file.disabled=false;picker.value='';
   preview.replaceChildren();
   feedback.textContent=failed.length?'Could not load '+failed.join(', ')+'. Try JPG or PNG.':'Move a [photo #] marker to reposition its photo.';
 };
 function illustrate(container){
   const text=body.value.trim();
   for(const key of photos.keys())if(!text.includes(key)){
     feedback.textContent='Restore '+key+' in your text or click Remove photo.';return false;
   }
   for(const part of text.split(/(\[photo \d+\])/g)){
     const item=photos.get(part);
     if(!item){container.append(part);continue}
     const fig=document.createElement('figure'),img=new Image();
     fig.dataset.key=part;img.setAttribute('src',item.src);img.alt=item.desc.value.trim()||item.cap.value.trim();img.loading='lazy';fig.append(img);
     if(item.cap.value.trim()){
       const label=document.createElement('figcaption');label.textContent=item.cap.value.trim();fig.append(label);
     }
     container.append(fig);
   }
   return true;
 }
 function resetPost(){
   const old=el(choice.value);
   title.value=old?old.querySelector('h3').textContent:'';
   date.value=old?old.querySelector('time').dateTime:new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
   body.value=restore(old);
   file.value='';preview.replaceChildren();feedback.textContent='';
 }
 choice.onchange=resetPost;resetPost();
 file.onchange=async()=>{
   const selected=file.files[0];if(!selected)return;
   if(!/\.txt$/i.test(selected.name)){feedback.textContent='Please choose a plain text (.txt) file.';return}
   if(body.value && !confirm('Replace the current article text with the file contents?'))return;
   try{
     const content=await selected.text();
     if(selected!==file.files[0])return;
     body.value=content;
     if(!title.value)title.value=selected.name.slice(0,-4).replace(/[_-]/g,' ').slice(0,160);
     feedback.textContent='Imported. Check the title and date before downloading.';
     preview.replaceChildren();
   }catch{feedback.textContent='Could not read this file. Paste the text below.'}
 };
 function build(){if(picker.disabled)return;
   if(!el('compose').reportValidity())return;
   if(!title.value.trim()||!body.value.trim()){feedback.textContent='Enter a title and article text.';return}
   const a=document.createElement('article');
   a.id=choice.value||'post-'+Date.now();
   a.innerHTML='<details><summary><time></time><h3></h3></summary><div class="prose"></div><a>Post link ↗</a></details>';
   a.querySelector('time').dateTime=date.value;
   a.querySelector('time').textContent=date.value;
   a.querySelector('h3').textContent=title.value.trim();
   if(!illustrate(a.querySelector('.prose')))return;
   a.querySelector('a').href='#'+a.id;
   return a;
 }
 el('compose').onsubmit=e=>{
   e.preventDefault();const a=build();if(!a)return;
   a.querySelector('details').open=true;
   a.removeAttribute('id');a.querySelector('a').remove();preview.replaceChildren(a);linkify(preview);
   feedback.textContent='Preview only. Download to save your changes.';
   preview.scrollIntoView({block:'nearest'});
 };

 // Create a standards-compatible ZIP without external libraries.
 const utf8=new TextEncoder();
 const crcTable=Uint32Array.from({length:256},(_,i)=>{
   let c=i;
   for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;
   return c>>>0;
 });
 function crc32(bytes){
   let c=0xffffffff;
   for(const b of bytes)c=crcTable[(c^b)&255]^(c>>>8);
   return (c^0xffffffff)>>>0;
 }
 function zipStore(files){
   const chunks=[], directory=[];
   let offset=0,dirLength=0;
   const now=new Date();
   const dosDate=((Math.max(1980,now.getFullYear())-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate();
   const dosTime=(now.getHours()<<11)|(now.getMinutes()<<5)|(now.getSeconds()>>1);
   for(const [name,bytes] of files){
     const filename=utf8.encode(name),crc=crc32(bytes);
     const local=new Uint8Array(30+filename.length),v=new DataView(local.buffer);
     v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);
     v.setUint16(10,dosTime,true);v.setUint16(12,dosDate,true);
     v.setUint32(14,crc,true);v.setUint32(18,bytes.length,true);v.setUint32(22,bytes.length,true);
     v.setUint16(26,filename.length,true);local.set(filename,30);
     chunks.push(local,bytes);
     const central=new Uint8Array(46+filename.length),d=new DataView(central.buffer);
     d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint16(8,0x800,true);
     d.setUint16(12,dosTime,true);d.setUint16(14,dosDate,true);d.setUint32(16,crc,true);
     d.setUint32(20,bytes.length,true);d.setUint32(24,bytes.length,true);d.setUint16(28,filename.length,true);
     d.setUint32(42,offset,true);central.set(filename,46);
     directory.push(central);dirLength+=central.length;offset+=local.length+bytes.length;
   }
   const end=new Uint8Array(22),e=new DataView(end.buffer);
   e.setUint32(0,0x06054b50,true);e.setUint16(8,files.size,true);e.setUint16(10,files.size,true);
   e.setUint32(12,dirLength,true);e.setUint32(16,offset,true);
   return new Blob([...chunks,...directory,end],{type:'application/zip'});
 }
 function asTemplate(text){
   return text.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${');
 }
 el('savePost').onclick=()=>{
   const a=build();if(!a)return;
   const files=new Map();
   let photoNumber=0;
   for(const img of a.querySelectorAll('.prose img')){
     const src=img.getAttribute('src');
     if(!src.startsWith('data:'))continue;
     const name='images/'+a.id+'-'+Date.now()+'-'+(++photoNumber)+'.jpg';
     const raw=atob(src.split(',')[1]);
     files.set(name,Uint8Array.from(raw,c=>c.charCodeAt(0)));
     img.setAttribute('src',name);
   }
   const path=fileById.get(a.id)||'blogs/'+a.id+'.js';
   const manifest=[...new Set([...window.portfolioPostFiles,path])];
   const post='// Edit article text and image references below.\nwindow.portfolioPosts.push({file: '+JSON.stringify(path)+', html: `'+asTemplate(a.outerHTML)+'`});\n';
   files.set(path,utf8.encode(post));
   files.set('blogs/posts.js',utf8.encode('// Add new blog filenames to this list (the local editor does this automatically).\nwindow.portfolioPostFiles = '+JSON.stringify(manifest,null,2)+';\n'));
   const url=URL.createObjectURL(zipStore(files));
   const link=document.createElement('a');link.href=url;link.download='portfolio-blog-update.zip';link.click();
   setTimeout(()=>URL.revokeObjectURL(url),30000);
   feedback.textContent='Extract the ZIP into your portfolio folder, allowing replacements. Reopen index.html to verify. Upload the updated blogs and images files to GitHub.';
 };
})();
