// ---

// ### 2. Paste Vanilla JavaScript into `public/js/main.js`
// Open `group01/usiu-lost-and-found/public/js/main.js` and paste this plain client-side JavaScript. It automatically sets today's date as the maximum selectable date on report forms, validates USIU-Africa email formatting smoothly, and adds a confirmation prompt before marking an item as returned:

// ```javascript
document.addEventListener('DOMContentLoaded', () => {
  // 1. Default dateOccurred to today and prevent selecting future dates
  const dateInput = document.getElementById('dateOccurred');
  if (dateInput) {
    const today = new Date().toISOString().split('T');
    dateInput.max = today;
    if (!dateInput.value) {
      dateInput.value = today;
    }
  }

  // 2. Gentle USIU-Africa email check on report and claim forms
  const emailInputs = document.querySelectorAll('input[type="email"]');
  emailInputs.forEach((input) => {
    input.addEventListener('blur', () => {
      const val = input.value.trim().toLowerCase();
      if (val && !val.endsWith('@usiu.ac.ke')) {
        input.setCustomValidity('Please use your official @usiu.ac.ke email address.');
      } else {
        input.setCustomValidity('');
      }
    });

    input.addEventListener('input', () => {
      input.setCustomValidity('');
    });
  });

  // 3. Confirm before permanently marking an item as returned
  const returnForm = document.querySelector('.return-confirm-form');
  if (returnForm) {
    returnForm.addEventListener('submit', (e) => {
      const confirmed = window.confirm(
        'Confirm that ownership details match and the item has been safely handed over?'
      );
      if (!confirmed) {
        e.preventDefault();
      }
    });
  }
});