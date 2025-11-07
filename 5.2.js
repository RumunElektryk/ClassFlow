let passwords = ["abc", "pass", "secure123", "mypass", "secure1234"];
let index = 0;
let password;
let isValid = false;

do {
    password = passwords[index];
    console.log("Sprawdzam hasło: " + password);


    if (password.length < 8) {
        console.log("Błąd: Hasło za krótkie (min. 8 znaków)\n");
    }

    else if (!/\d/.test(password)) {
        console.log("Błąd: Brak cyfry w haśle\n");
    }

    else {
        console.log("Sukces! Hasło zaakceptowane.");
        isValid = true;
        break;
    }

    index++;

} while (index < passwords.length);

if (!isValid) {
    console.log("Żadne hasło nie spełnia wymagań.");
}
