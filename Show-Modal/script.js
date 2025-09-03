'use strict';
const showModal = document.querySelectorAll('.show-modal');
console.log(showModal);
const myArr = showModal;
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const closeModalIcon = document.querySelector('.close-modal');
function openModal() {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
}
function closeModal() {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
}
for (let i = 0; i < showModal.length; i++) {
  showModal[i].addEventListener('click', openModal);
}
closeModalIcon.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});
