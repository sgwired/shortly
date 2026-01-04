const btn = document.getElementById('menu-btn')
const menu = document.getElementById('menu')

const input = document.getElementById('link-input');
const linkForm = document.getElementById('link-form');
const errMsg = document.getElementById('err-msg');

btn.addEventListener('click', navToggle)
linkForm.addEventListener('submit', formSubmit);

// Toggle Mobile Menu
function navToggle() {
  btn.classList.toggle('open')
  menu.classList.toggle('flex')
  menu.classList.toggle('hidden')
}

// Validate a URL
function validURL(str) {
  var pattern = new RegExp(
    '^(https?:\\/\\/)?' + // protocol
      '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' +
      '((\\d{1,3}\\.){3}\\d{1,3}))' +
      '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' +
      '(\\?[;&a-z\\d%_.~+=-]*)?' +
      '(\\#[-a-z\\d_]*)?$',
    'i'
  )
  return !!pattern.test(str)
}

function formSubmit(e) {
    e.preventDefault();
   if (input.value.trim() === '') {
       errMsg.textContent = 'Please enter a link';
       input.classList.add('border-red');
       return;
   } else if (!validURL(input.value.trim())) {
       errMsg.textContent = 'Please enter a valid URL';
       input.classList.add('border-red');
       return;
   }
   errMsg.textContent = '';
   input.classList.remove('border-red');
   alert('URL is valid: ' + input.value.trim());
   // Further processing of the input value can be done here
}