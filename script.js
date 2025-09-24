document.addEventListener('DOMContentLoaded',()=>{console.log('Site chargé avec 100 médicaments.');});
// Ajoute à la fin de script.js
document.getElementById('toggleTheme').onclick = function() {
  document.body.classList.toggle('dark-mode');
};