import {color1,color2,color3,color4} from "../data/colors.js";
export function buscarHex(nombreColor){
 const lista=[color1,color2,color3,color4];
 for(const c of lista){
   if(c.nombre===nombreColor){ return c.hex; }
 }
 return null;
}