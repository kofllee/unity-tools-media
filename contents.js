function mountContents(route){
 const article=document.querySelector('article')
 article.dataset.route=route
 const headings=[...article.querySelectorAll('h2')]
 const keys=['guide','code','summary','sources']
 const aside=document.createElement('aside')
 aside.className='contents'
 aside.setAttribute('aria-label','Содержание статьи')
 aside.innerHTML='<button aria-controls="chapters" aria-expanded="false"><i class="spark"></i><span>В статье</span><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m4 7 5 5 5-5"/></svg></button><div id="chapters"></div>'
 const list=aside.lastElementChild,toggle=aside.firstElementChild
 const links=headings.map((h,i)=>{
  h.id=route.slice(1)+'/'+(keys[i]||i)
  h.tabIndex=-1
  const link=document.createElement('a')
  link.href='#'+h.id
  link.textContent=h.textContent
  list.append(link)
  return link
 })
 article.after(aside)
 const compact=matchMedia('(max-width: 1000px)')
 let selected=-1,requested=-1
 function mark(index){
  if(index===selected)return
  selected=index
  links.forEach((link,i)=>i===index?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'))
 }
 function track(){
  const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-3
  const index=headings.findLastIndex(h=>h.getBoundingClientRect().top<=innerHeight*.29)
  const target=headings[requested]
  if(target&&(atEnd||Math.abs(target.getBoundingClientRect().top-parseFloat(getComputedStyle(target).scrollMarginTop))<4))mark(requested)
  else{requested=-1;mark(atEnd?links.length-1:Math.max(0,index))}
 }
 function open(state){
  aside.classList.toggle('expanded',state)
  toggle.setAttribute('aria-expanded',String(state||!compact.matches))
  toggle.disabled=!compact.matches
 }
 toggle.onclick=()=>open(!aside.classList.contains('expanded'))
 function outside(e){if(!aside.contains(e.target))open(false)}
 function escape(e){if(e.key==='Escape'&&aside.classList.contains('expanded')){open(false);toggle.focus()}}
 function sync(){
  requested=headings.findIndex(h=>'#'+h.id===location.hash)
  if(requested>=0)mark(requested)
  else track()
 }
 function resize(){open(false);track()}
 links.forEach((link,i)=>link.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
  e.preventDefault()
  open(false)
  if(location.hash!==link.hash)history.pushState(null,'',link.hash)
  requested=i
  mark(i)
  headings[i].focus({preventScroll:true})
  headings[i].scrollIntoView()
 })
 const events={scroll:track,resize,hashchange:sync,pointerdown:outside,keydown:escape}
 for(const [name,fn] of Object.entries(events))window.addEventListener(name,fn)
 open(false);sync()
 return ()=>{for(const [name,fn] of Object.entries(events))window.removeEventListener(name,fn)}
}
