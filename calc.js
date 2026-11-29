const display = document.querySelector('.display input');
const buttons = document.querySelector('.buttons');
let text = '';
buttons.addEventListener('click', (event) => {
    if (event.target.tagName !== 'BUTTON') return;
    const value = event.target.textContent;
    if (value === 'C') {
        text = '';
        display.value = '0';
    } else if (value === '=') {
        text = String(eval(text));
        display.value = text;
    } else {
        text += value;
        display.value = text;
    }
})