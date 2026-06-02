import React from 'react';
import { Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section id="hero" className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden" aria-labelledby="hero-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* 
            ACCESSIBILIDAD (Jerarquía de Encabezados):
            El <h1> establece de forma unívoca el propósito principal de la página. 
            Su tamaño visual se controla con CSS (text-5xl, text-7xl), manteniendo la semántica.
          */}
          <h1 id="hero-heading" className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Samsung Galaxy S25: <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
              La Era de la Inteligencia Artificial Avanzada
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-zinc-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Descubre un rendimiento sin precedentes, diseño en Armor Aluminum y el nuevo ProVisual Engine potenciado por IA. Tu vida, más inteligente.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* 
              UX/UI (Ley de Fitts) & Accesibilidad: 
              Botones con un área mínima de interacción de 56x56px, muy superior a los 44x44 mínimos recomendados.
              Contraste de color AA/AAA garantizado y :focus-visible visiblemente robusto.
            */}
            <a 
              href="#comprar" 
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[56px] min-w-[56px] px-8 py-3 bg-blue-600 text-white text-lg font-semibold rounded-full hover:bg-blue-700 transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-white focus-visible:outline-offset-2"
              aria-label="Comprar Samsung Galaxy S25"
            >
              Comprar
            </a>
            
            {/* 
              ACCESSIBILIDAD (ARIA):
              aria-label incluye información descriptiva que podría faltar si sólo se lee "Ver video" fuera de contexto.
              El icono decorativo lleva aria-hidden="true" para no confundir a los lectores de pantalla.
            */}
            <a 
              href="#video" 
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[56px] min-w-[56px] px-8 py-3 bg-zinc-800 text-white text-lg font-semibold rounded-full hover:bg-zinc-700 transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-white focus-visible:outline-offset-2 border border-zinc-700"
              aria-label="Ver video de presentación del Galaxy S25"
            >
              <Play className="mr-2" size={20} aria-hidden="true" />
              Ver video
            </a>
          </div>
        </div>

        <div className="mt-16 md:mt-24 relative max-w-5xl mx-auto">
          {/* 
            ACCESSIBILIDAD (Imágenes):
            Uso estricto del atributo 'alt' para describir la imagen, lo cual es vital 
            cuando la imagen aporta valor al producto (no es meramente decorativa).
          */}
          <div className="rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/20 outline outline-1 outline-zinc-800">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1557774058-c9148bc6e481?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbGVlayUyMG1vZGVybiUyMHNtYXJ0cGhvbmUlMjBwcmVtaXVtfGVufDF8fHx8MTc3OTc2MDQ4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
              alt="Vista frontal del Samsung Galaxy S25 mostrando su diseño premium y pantalla con colores vibrantes."
              className="w-full h-auto object-cover aspect-[16/9] md:aspect-[21/9]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
