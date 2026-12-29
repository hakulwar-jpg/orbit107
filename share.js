for(const button of document.querySelectorAll('[data-orbit-share]')){
 const link='https://hakulwar-jpg.github.io/orbit107/tower/campaign.html?challenge=1&src=share';
 button.onclick=async()=>{
  try{await navigator.clipboard.writeText(link);button.textContent='Ссылка скопирована ✓'}
  catch{prompt('Ссылка на испытание дня',link)}
 }
}