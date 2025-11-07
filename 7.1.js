/*
1. Wyświetli się Brand, Model, Year, Color
2. Dodać na końcu [coChcemyŻebyWypisało"] np.

 */
let car = {

    brand: "Toyota",

    model: "Corolla",

    year: 2020,

    color: "blue"

};



for (let property in car) {

    console.log(car[property]);

}