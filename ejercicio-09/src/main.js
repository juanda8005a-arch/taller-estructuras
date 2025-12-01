import { buscarHex } from "./utils/search.js";
const nombre='azul';
const resultado=buscarHex(nombre);
console.log(resultado ? resultado : "Color no encontrado");