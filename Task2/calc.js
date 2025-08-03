const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
let currentInput = '';

function updateDisplay() {
  display.value = currentInput || '0';
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;

    if (button.id === 'clear') {
      currentInput = '';
    } else if (button.id === 'equal') {
      try {
        currentInput = eval(currentInput).toString();
      } catch (error) {
        currentInput = 'Error';
      }
    } else {
      if (currentInput === 'Error') currentInput = '';
      currentInput += value;
    }

    updateDisplay();
  });
});

updateDisplay();
