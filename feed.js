function feedMarkup(){return '<div class="shelf"><h2>Все публикации</h2><div class="views"><button data-mode="tiles">Сетка</button><button data-mode="rows">Список</button></div></div><section class="library"></section>'}
function mountFeed(){
 const root=document.querySelector('.library')
 if(!root)return
 const labels={scenes:['Level 01','SceneManager','→'],builds:['Release','Build Profiles','✓'],shortcuts:['Shift  +  F8','Shortcuts','↖'],pool:['Get  /  Release','ObjectPool','↻'],hierarchy:['t:Light','Hierarchy','⌕']}
 const palette=['#e2ddfb','#dceafb','#ffdfc9','#ddf4eb','#f9e3ec']
 const visuals=order.filter(i=>articles[i][3]?.length), notes=order.filter(i=>!articles[i][3]?.length);const mixed=Array.from({length:Math.max(visuals.length,notes.length)},(_,i)=>[notes[i],visuals[i]]).flat().filter(i=>i!==undefined);root.innerHTML=mixed.map((i,k)=>{
 const [tag,title,lead,pics]=articles[i],id=ids[i],key=labels[id]||[tag,'Unity 6','✦']
 const visual=pics.length?'<img loading="lazy" src="'+photoPath(pics[0])+'" alt="">':'<div class="print"><em>'+key[1]+'</em><strong>'+key[0]+'</strong><i>'+key[2]+'</i></div>'
 return '<a class="entry" href="#post-'+id+'" style="--paper:'+palette[k%5]+'"><div class="plate">'+visual+'</div><div class="copyline">'+meta(i)+'<h3>'+title+'</h3><p>'+lead+'</p></div>'+arrow+'</a>'
 }).join('')
 function mode(m){root.className='library '+m;document.querySelectorAll('.views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m))}
 let saved='tiles'
 try{saved=localStorage.feedMode==='rows'?'rows':'tiles'}catch{}
 mode(saved)
 document.querySelectorAll('.views button').forEach(b=>b.onclick=()=>{mode(b.dataset.mode);try{localStorage.feedMode=b.dataset.mode}catch{}})
}

