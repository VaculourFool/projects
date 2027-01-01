// The demo loads only after a tap: in a window on a computer, as its own page on a phone (its map needs the swipes).
{const a=document.querySelector('.try'),d=document.getElementById('demo');
if(d.showModal)a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||innerWidth<900||innerHeight<560||matchMedia('(pointer:coarse)').matches)return;e.preventDefault();
 const f=document.createElement('iframe');f.title='Demo of the Farm app';f.src=a.getAttribute('href');d.querySelector('div').replaceChildren(f);d.showModal();document.documentElement.style.overflow='hidden'});
d.addEventListener('close',()=>{d.querySelector('div').replaceChildren();document.documentElement.style.overflow='';a.focus({preventScroll:true})});
d.addEventListener('click',e=>{if(e.target===d)d.close()});d.querySelector('button').addEventListener('click',()=>d.close())}
