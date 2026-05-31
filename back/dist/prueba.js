"use strict";
// const num1: number = 1;
// const num2: number = 10;
const user1 = {
    name: `Santiago`,
    surname: "Toso",
    email: "santiagotoso@gmail.com",
    age: 45,
    IAddress: {
        street: "Rua da Curvina",
        city: "Mata de São João",
        country: "Brasil",
    },
};
const user2 = {
    name: "Valentin",
    surname: "Toso",
    email: "vtoso@gmail.com",
    age: 11,
    IAddress: {
        street: "Ladeira do Castelo 80",
        city: "Mata de São João",
        country: "Brasil",
    },
};
// console.log("${user1.name} is, ${user1.age}", user2);
console.log(`${user1.name} ${user1.surname} vive em ${user1.IAddress.street}`, user2);
