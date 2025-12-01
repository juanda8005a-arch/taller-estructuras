import { Player } from "./models/Player.js";
const p1 = new Player("Luis", 20, 3);
const p2 = new Player("Ana", 15, 5);
console.log(p1, p2);
console.log(p1.puntajeFinal > p2.puntajeFinal ? p1.nombre+" ganó" : p2.nombre+" ganó");