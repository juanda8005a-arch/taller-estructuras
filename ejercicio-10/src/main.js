import { Message } from "./components/Message.js";
const msg1 = new Message("Este es un mensaje muy largo que supera los cincuenta caracteres permitidos por el sistema.");
const msg2 = new Message("Hola mundo");
console.log(msg1);
console.log(msg2);