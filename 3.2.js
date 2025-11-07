let sum = 0;

for (let i = 1; i <= 100; i++) {
    sum = sum + i;
}
console.log("Suma liczb od 1 do 100 wynosi: " + sum);
let average = sum / 100;
console.log("Średnia arytmetyczna liczb od 1 do 100 wynosi: " + average);
let evenSum = 0;
for (let i = 2; i <= 100; i = i + 2) {
    evenSum = evenSum + i;
}
console.log("Suma liczb parzystych od 1 do 100 wynosi: " + evenSum);
