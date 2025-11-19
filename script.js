function calculate(operation) {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;
    const resultElement = document.getElementById('result');

    // Проверка на числа
    if (isNaN(num1) || isNaN(num2) || num1 === '' || num2 === '') {
        resultElement.textContent = 'Ошибка: введите числа!';
        resultElement.style.color = '#ff6b6b';
        return;
    }

    const a = parseFloat(num1);
    const b = parseFloat(num2);
    let result;

    switch(operation) {
        case 'sum':
            result = a + b;
            break;
        case 'subtract':
            result = a - b;
            break;
        case 'multiply':
            result = a * b;
            break;
        case 'divide':
            if (b === 0) {
                resultElement.textContent = 'Ошибка: деление на ноль!';
                resultElement.style.color = '#ff6b6b';
                return;
            }
            result = a / b;
            break;
        default:
            result = 'Неизвестная операция';
    }

    resultElement.textContent = `Результат: ${result}`;
    resultElement.style.color = '#55efc4';
}