import {producto1,producto2,producto3} from "./modules/productos.js";
import {calcularTotal} from "./modules/calculador.js";
[producto1,producto2,producto3].forEach(p=>{
 console.log(`El producto ${p.nombre} cuesta $${calcularTotal(p.precio)} con impuesto`);
});