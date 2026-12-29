const startup=document.getElementById('startup');
const start=()=>void import('./main');

if(startup)window.addEventListener('startup-finished',start,{once:true});
else start();
