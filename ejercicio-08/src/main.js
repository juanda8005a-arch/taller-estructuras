import { CONFIG } from "./config/settings.js";
import { cambiarTema } from "./modules/themeSwitcher.js";
console.log(CONFIG.tema);
cambiarTema();
console.log(CONFIG.tema);