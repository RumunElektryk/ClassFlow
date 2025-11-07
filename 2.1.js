/*
1, Pokaże się środa
2. Poniedziałek oraz Wtorek
3. Bo nie ma break, wtedy program kontynujuje do napotkania break lub switch

 */
//4
let day = 3;

switch (day) {
    case 1:
        console.log("Poniedziałek");
        break;
    case 2:
        console.log("Wtorek");
        break;
    case 3:
        console.log("Środa");
        break;
    case 4:
        console.log("Czwartek");
        break;
    default:
        console.log("Inny dzień");
}
/*
5. Tak, instrukcja break jest potrzebna bo zostanie wykonyny ,,default" po czwartku
 */