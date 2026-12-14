import { Playfair_Display } from "next/font/google";
import { LEMA } from "@/lib/site";
import { contenedor } from "./ui";

// Serif cursiva de alto contraste (tipo didone, como la línea editorial de la marca), solo para el lema.
const cursiva = Playfair_Display({ subsets: ["latin"], style: "italic", weight: "500", display: "swap", preload: false });

/**
 * Lema de marca como elemento gráfico del footer (solo en el inicio). Las dos líneas van al mismo
 * tamaño y alternan tipografía: condensada de titulares + serif cursiva naranja.
 *   Recuperar tu pie | es posible.
 *   Revisa con nosotros | si tu contrato de promesa tiene salida legal.
 * El texto sale de LEMA en lib/site.ts.
 */
export function LemaFooter() {
  const [inicio, matiz] = partir(LEMA.titular, "es posible.");
  const [accion, condicion] = partir(LEMA.invitacion, "si tu contrato");
  const normal = "font-display font-bold tracking-[-0.02em] [font-stretch:78%]";
  const especial = `${cursiva.className} font-medium tracking-[-0.01em] text-naranja`;
  return (
    <div className="border-b border-blanco/10">
      <p className={`${contenedor} py-10 text-[clamp(21px,2.3vw,32px)] leading-[1.2] text-balance sm:py-12`}>
        <span className="block">
          <span className={`${normal} text-blanco/90`}>{inicio}</span>
          <span className={especial}>{matiz}</span>
        </span>
        <span className="mt-1 block">
          <span className={especial}>{accion}</span>
          <span className={`${normal} text-blanco/70`}>{condicion}</span>
        </span>
      </p>
    </div>
  );
}

/** Corta un texto antes de `desde`, para dar a cada parte su tipografía. */
function partir(texto: string, desde: string): [string, string] {
  const i = texto.indexOf(desde);
  return i < 0 ? [texto, ""] : [texto.slice(0, i), texto.slice(i)];
}
