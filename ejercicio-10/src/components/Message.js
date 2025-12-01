import { esValido } from "../validators/textValidator.js";
export class Message {
 constructor(contenido){
   this.contenido = esValido(contenido) ? contenido : "Mensaje inválido";
 }
}