function feedMarkup(){return '<div class="shelf"><h2>Все публикации</h2><div class="views"><button data-mode="tiles">Сетка</button><button data-mode="rows">Список</button></div></div><section class="library"></section>'}
function mountFeed(){
 const root=document.querySelector('.library')
 if(!root)return
 const visuals=order.filter(i=>articles[i][3]?.length), notes=order.filter(i=>!articles[i][3]?.length);const mixed=Array.from({length:Math.max(visuals.length,notes.length)},(_,i)=>[notes[i],visuals[i]]).flat().filter(i=>i!==undefined);root.innerHTML=mixed.map((i,k)=>{

 const [,title,lead]=articles[i],id=ids[i]
 const src=coverFor(i),kind=src?'with-cover':'shape'
 const visual='<img loading="lazy" src="'+artFor(i)+'" alt="">'
 return '<a class="entry '+kind+'" data-index="'+String(k+1).padStart(2,'0')+'" href="#post-'+id+'"><div class="artwork">'+visual+'</div><div class="plate">'+visual+'</div><div class="copyline">'+meta(i)+'<h3>'+title+'</h3><p>'+lead+'</p></div>'+arrow+'</a>'
 }).join('')
 function mode(m){root.className='library '+m;document.querySelectorAll('.views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m))}
 let saved='tiles'
 try{saved=localStorage.feedMode==='rows'?'rows':'tiles'}catch{}
 mode(saved)
 document.querySelectorAll('.views button').forEach(b=>b.onclick=()=>{mode(b.dataset.mode);try{localStorage.feedMode=b.dataset.mode}catch{}})
}



function coverFor(i){
 const v=articles[i][12]
 if(v==='shape')return ''
 if(v?.startsWith('data:image/webp;base64,'))return v
 const pic=articles[i][3]?.[Number(v||0)]
 return pic?photoPath(pic):''
}
function featureVisual(){
 return '<div class="lead-star" aria-hidden="true"><img src="site/form1.webp" alt=""><canvas></canvas></div>'
}


function artFor(i){
 const src=coverFor(i)
 if(src)return src
 const shapes=['form3.webp','form1.webp','mesh.svg','form2.webp','form0.webp']
 return 'site/'+shapes[order.filter(n=>!coverFor(n)).indexOf(i)%shapes.length]
}
function articleCover(i){
 const src=artFor(i),photo=articles[i][3]?.find(p=>photoPath(p)===src)
 const caption=safe(photo?.caption||'')
 return '<figure class="article-cover '+(coverFor(i)?'with-cover':'shape')+'"><img src="'+src+'" alt="'+caption+'">'+'</figure>'
}
function readingMeta(i){
 const n=articles[i][13],label=n==null?'Просмотры пока недоступны':'Просмотры: '+n
 const icon='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>'
 return meta(i).replace(/<\/div>$/, '<span class="read-count" title="'+label+'" aria-label="'+label+'">'+icon+(n==null?'—':n.toLocaleString('ru-RU'))+'</span></div>')
}
if(location.hostname==='kofllee.github.io')window.addEventListener('DOMContentLoaded',()=>{
 fetch('./views.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).then(data=>{
 for(const [i,id] of ids.entries())if(Number.isSafeInteger(data[id]))articles[i][13]=data[id]
 const i=ids.indexOf(location.hash.slice(6).split('/')[0])
 const el=document.querySelector('article .read-count')
 if(el&&i>=0&&Number.isSafeInteger(data[ids[i]])){
 el.lastChild.textContent=data[ids[i]].toLocaleString('ru-RU')
 el.title='Просмотры: '+data[ids[i]];el.setAttribute('aria-label',el.title)
 }
 }).catch(()=>{})
})
