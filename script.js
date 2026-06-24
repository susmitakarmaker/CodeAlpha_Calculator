const screen = document.getElementById('screen');

function appendValue(value) {
    if (screen.value === '0' && value !== '.' && value !== '00') {
        screen.value = value;
    } else {
        screen.value += value;
    }
}

function clearScreen() {
    screen.value = '';
}

function backspace() {
    screen.value = screen.value.slice(0, -1);
}

function calculate() {
    try {
        if (screen.value !== '') {
            
            let result = eval(screen.value);
            
            screen.value = Number(Math.round(result + 'e12') + 'e-12');
        }
    } catch (error) {
        screen.value = 'Error';
    }
}

document.addEventListener('keydown', (event) => {
    const key = event.key;
    if ((key >= '0' && key <= '9') || key === '.') {
        appendValue(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendValue(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Backspace') {
        backspace();
    } else if (key === 'Escape') {
        clearScreen();
    }
});
