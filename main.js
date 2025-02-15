const btn = document.querySelectorAll('.btn-modal');
const modal = document.querySelectorAll('.bloc-modal');
const close = document.querySelectorAll('.close');
const index =  document.querySelectorAll('.bloc-modal img');

btns.forEach(btn => {
  btn.addEventListener ('click', (e)  =>{
    index.src = `img/image-${e.target.getAttribute('data-index')}.jpg`;
    modal.classList.add('active-model');
  })
})

close.addEventListener('click', () => {
  modal.classList.remove('active-model');
})



const closeButtons = document.querySelectorAll('.close');

closeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const blocImg = button.parentElement;
    blocImg.style.display = 'none';
  });
});