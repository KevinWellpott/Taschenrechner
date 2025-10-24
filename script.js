// --- GLOBALE VARIABLEN ---
let currentResult = '';


// --- FUNKTION: Zahl oder Operator hinzufügen ---
function appendOperation(op) {
    const display = document.getElementById('resultArea');

    // Wenn "x" gedrückt wird → rechnerisch "*"
    if (op === 'x' || op === 'X') op = '*';

    display.innerHTML += op;
}


// --- BUTTONS definieren (IDs müssen im HTML existieren!) ---
const buttons = [
  'btn-', 'btn,', 'btn/', 'btn*', 'btn+',
  'btn0', 'btn1', 'btn2', 'btn3', 'btn4', 'btn5', 'btn6', 'btn7', 'btn8', 'btn9'
];

buttons.forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return; // falls Button nicht existiert
    btn.addEventListener('click', () => {
        appendOperation(id.replace('btn', ''));
    });
});


// --- GLEICHZEICHEN (=) BUTTON ---
const equalButton = document.getElementById('result'); // dein = Button
equalButton.addEventListener('click', calculateResult);


// --- FUNKTION: Ausdruck berechnen ---
function calculateResult() {
    const display = document.getElementById('resultArea');
    const expr = display.innerHTML;

    console.log('Berechne:', expr);

    try {
        currentResult = eval(expr);
        display.innerHTML = currentResult;
    } catch (error) {
        display.innerHTML = 'Error';
    }
}


// DEL-Button suchen
const delButton = document.getElementById('delbtn');
delButton.addEventListener('click', deleteAll);

function deleteAll() {
  const display = document.getElementById('resultArea');
  const text = display.innerHTML = '';

  if (text.length > 0) {
    display.innerHTML = text.slice(0, -1);
  }
}
