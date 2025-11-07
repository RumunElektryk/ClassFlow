/*
1. Kod WHILE zadziała poprawnie
2. Bo po zakończeniu pętli i znika, znaczy no nie istnieje i wyrzuca taki bład
ReferenceError: i is not defined
3. Będzie miało wartość 3
4. Zadeklarować zmienna przed pętlą żeby istniała tak jakby osobno

 */
let i;
for (i = 0; i < 3; i++) {
    console.log(i);
}
console.log("Po pętli for, i = " + i);

/*
5. Zadeklarować zmienną wewnątrz bloków
 */
{
    let j = 0;
    while (j < 3) {
        console.log(j);
        j++;
    }
}
console.log(j); // tutaj wywali bład

