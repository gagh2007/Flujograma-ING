import { sistemas } from './careers/sistemas.js';
import { produccion } from './careers/produccion.js';
import { mecanica } from './careers/mecanica.js';
import { civil } from './careers/civil.js';
import { electrica } from './careers/electrica.js';
import { quimica } from './careers/quimica.js';
export { MINORS } from './minors.js';
// Solo pensums con créditos individuales completos. Los datos existentes de Sistemas no se modifican.
export const CAREERS = { sistemas, produccion, mecanica, civil };
// No activar hasta resolver las celdas sin créditos y códigos pendientes.
export const PENDING_CAREERS = { electrica, quimica };
