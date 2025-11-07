let num1 = 10;
let num2 = 5;
let operator = "+"; // zmień np. na "-", "*", "/", "%"

switch (operator) {
    case "+":
        console.log(`${num1} + ${num2} = ${num1 + num2}`);
        break;

    case "-":
        console.log(`${num1} - ${num2} = ${num1 - num2}`);
        break;

    case "*":
        console.log(`${num1} * ${num2} = ${num1 * num2}`);
        break;

    case "/":
        if (num2 === 0) {
            console.log("Błąd: Dzielenie przez zero");
        } else {
            console.log(`${num1} / ${num2} = ${num1 / num2}`);
        }
        break;

    default:
        console.log("Błąd: Nieznany operator");
}
