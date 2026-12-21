function feedMarkup(items){
 return '<h2 class="fresh">Все публикации</h2><div class="feed">'+items+'</div>'
}

// Fit the entire list to a vertical arc. Only the document scrolls.
function mountFeed(){
 const cards=document.querySelectorAll('.feed .card')
 cards.forEach((card,i)=>{
  const t=cards.length>1?2*i/(cards.length-1)-1:0
  card.style.setProperty('--bend',1-Math.sqrt(1-.94*t*t))
  card.style.setProperty('--angle',(t*12)+'deg')
 })
}
