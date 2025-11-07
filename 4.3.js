let attempts = 0;

while (true) {
    attempts++;

    let number = Math.floor(Math.random() * 10) + 1;

    console.log("Próba " + attempts + ": wylosowano " + number);

    if (number === 7) {
        console.log("Sukces! Wylosowano 7 po " + attempts + " próbach.");
        break; 
    }
}
