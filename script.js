const display = document.getElementById('display');

function append(character) {
  display.value += character;
}

function calculate() {
  try {
    display.value = eval(display.value); // For basic arithmetic only
  } catch {
    display.value = 'Error';
  }
}

function clearDisplay() {
  display.value = '';
}
