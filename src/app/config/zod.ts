import { z } from "zod";

/**
 * La CSP prohíbe `eval`: sin `jitless`, Zod prueba `new Function` y el navegador
 * registra una violación. Debe importarse antes que cualquier esquema.
 */
z.config({ jitless: true });
