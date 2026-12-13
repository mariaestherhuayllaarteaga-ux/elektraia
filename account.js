document.querySelector('#openAccount').onclick=()=>document.querySelector('#accountModal').classList.add('open');
document.querySelector('#closeAccount').onclick=()=>document.querySelector('#accountModal').classList.remove('open');
document.querySelector('#accountModal').onclick=e=>{if(e.target.id==='accountModal')e.currentTarget.classList.remove('open')};
document.querySelector('#googleSignIn').onclick=()=>toast('La conexión segura con Google se habilitará en el desarrollo.');
document.querySelector('#accountForm').onsubmit=e=>{e.preventDefault();toast('Prototipo: no se creó ni guardó una cuenta real.');document.querySelector('#accountModal').classList.remove('open')};
