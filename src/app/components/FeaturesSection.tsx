import React from 'react';
import { Sparkles, Cpu, ShieldCheck } from 'lucide-react';

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-zinc-950" aria-labelledby="features-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          {/* 
            ACCESSIBILIDAD (Jerarquía y Semántica): 
            El <h2> actúa como encabezado principal de la sección, 
            respetando el flujo lógico tras el <h1> del Hero.
          */}
          <h2 id="features-heading" className="text-3xl md:text-5xl font-bold text-white mb-4">
            Innovación en cada detalle
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Descubre las características que hacen del Galaxy S25 el dispositivo más avanzado hasta la fecha.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          {/* 
            ACCESSIBILIDAD:
            Uso de <article> para englobar un bloque de contenido autónomo y significativo.
          */}
          <article className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-zinc-700 transition-colors">
            <div className="w-14 h-14 bg-blue-900/30 text-blue-400 rounded-xl flex items-center justify-center mb-6">
              {/* aria-hidden para íconos meramente decorativos */}
              <Sparkles size={28} aria-hidden="true" />
            </div>
            {/* ACCESSIBILIDAD: <h3> anidado correctamente bajo <h2> */}
            <h3 className="text-2xl font-semibold text-white mb-4">
              ProVisual Engine con AI
            </h3>
            <p className="text-zinc-400 leading-relaxed">
              Fotografía computacional de nivel profesional. Nuestra IA avanzada analiza y optimiza cada píxel en tiempo real para capturar detalles asombrosos, incluso de noche.
            </p>
          </article>

          {/* Feature 2 */}
          <article className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-zinc-700 transition-colors">
            <div className="w-14 h-14 bg-blue-900/30 text-blue-400 rounded-xl flex items-center justify-center mb-6">
              <Cpu size={28} aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">
              Snapdragon 8 Elite (3nm)
            </h3>
            <p className="text-zinc-400 leading-relaxed">
              El procesador más rápido en un Galaxy. Rendimiento multi-núcleo superior, eficiencia térmica mejorada y potencia desbordante para gaming AAA y multitarea extrema.
            </p>
          </article>

          {/* Feature 3 */}
          <article className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-zinc-700 transition-colors">
            <div className="w-14 h-14 bg-blue-900/30 text-blue-400 rounded-xl flex items-center justify-center mb-6">
              <ShieldCheck size={28} aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">
              Armor Aluminum & Victus 2
            </h3>
            <p className="text-zinc-400 leading-relaxed">
              Diseñado para durar. Marco de Armor Aluminum reforzado y pantalla protegida con Corning® Gorilla® Glass Victus 2® contra caídas y arañazos.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
