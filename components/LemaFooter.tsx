import { Playfair_Display } from "next/font/google";
import { LEMA } from "@/lib/site";
import { contenedor } from "./ui";

// Serif cursiva de alto contraste (tipo didone, como la línea editorial de la marca), solo para el lema.
const cursiva = Playfair_Display({ subsets: ["latin"], style: "italic", weight: "500", display: "swap", preload: false });

/**
 * Lema de marca como elemento gráfico del footer (solo en el inicio): la parte "dicha" en la condensada
 * de titulares, la parte "matizada" en serif cursiva. El texto sale de LEMA en lib/site.ts.
 */
export function LemaFooter() {
  const [inicio, matiz] = partir(LEMA.titular, "es posible.");
  const [accion, condicion] = partir(LEMA.invitacion, "si tu contrato");
  return (
    <div className="border-b border-blanco/10">
      <p className={`${contenedor} py-14 sm:py-20`}>
        <span className="block font-display text-[clamp(46px,8.4vw,128px)] leading-[0.92] font-extrabold tracking-[-0.025em] uppercase [font-stretch:72%]">
          {inicio}
          <span className={`${cursiva.className} ml-[0.18em] text-[0.82em] font-medium tracking-[-0.01em] text-naranja normal-case`}>
            {matiz}
          </span>
        </span>
        <span className="mt-5 block max-w-[34ch] text-[clamp(22px,2.8vw,40px)] leading-[1.15] sm:mt-7">
          <span className="font-display font-bold tracking-[-0.01em] [font-stretch:78%]">{accion}</span>
          <span className={`${cursiva.className} text-blanco/80`}>{condicion}</span>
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
