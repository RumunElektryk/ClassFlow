let bankAccount = {
    accountNumber: 12345678,
    balance: 5000,
    owner: "Jan Kowalski",
    type: "Savings",
};
for (let property in bankAccount) {
    console.log(bankAccount[property]);
}