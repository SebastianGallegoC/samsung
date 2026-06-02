export function VideoSection() {
  return (
    <section
      id="video"
      className="py-24 bg-zinc-950"
      aria-labelledby="video-heading"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 id="video-heading" className="text-3xl md:text-5xl font-bold text-white mb-4">
            Video de presentación
          </h2>
          <p id="video-description" className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Conoce el diseño, la cámara con IA y el rendimiento del Galaxy S25 en este resumen audiovisual.
          </p>
        </div>

        <figure className="rounded-2xl overflow-hidden border border-zinc-800 bg-black">
          <video
            controls
            preload="metadata"
            poster="https://images.unsplash.com/photo-1557774058-c9148bc6e481?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbGVlayUyMG1vZGVybiUyMHNtYXJ0cGhvbmUlMjBwcmVtaXVtfGVufDF8fHx8MTc3OTc2MDQ4M3ww&ixlib=rb-4.1.0&q=80&w=1080"
            className="w-full aspect-video"
            aria-describedby="video-description video-transcript"
          >
            <source
              src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
              type="video/mp4"
            />
            <track
              kind="captions"
              srcLang="es"
              label="Español"
              src="/captions/galaxy-s25.vtt"
              default
            />
            Tu navegador no soporta la reproducción de video. Consulta la transcripción más abajo.
          </video>
          <figcaption className="sr-only">
            Video promocional del Samsung Galaxy S25 mostrando diseño, cámara y rendimiento.
          </figcaption>
        </figure>

        <details className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <summary className="text-lg font-semibold text-white cursor-pointer min-h-[44px] flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 focus-visible:outline-offset-2 rounded-sm">
            Transcripción del video
          </summary>
          <div
            id="video-transcript"
            className="mt-4 text-zinc-300 leading-relaxed space-y-4"
          >
            <p>
              [00:00] Bienvenido al universo Galaxy S25. Un smartphone diseñado para integrar
              inteligencia artificial en cada interacción diaria.
            </p>
            <p>
              [00:15] Observa el marco en Armor Aluminum y la pantalla Dynamic AMOLED 2X de 120 Hz,
              optimizada para fluidez y legibilidad bajo cualquier luz.
            </p>
            <p>
              [00:30] El ProVisual Engine analiza cada escena en tiempo real para mejorar contraste,
              nitidez y retrato nocturno sin intervención manual.
            </p>
            <p>
              [00:45] Por dentro, el Snapdragon 8 Elite ofrece potencia para gaming, edición y
              multitarea extrema con mayor eficiencia energética.
            </p>
            <p>
              [01:00] Galaxy S25. La era de la inteligencia artificial avanzada en tu bolsillo.
            </p>
          </div>
        </details>
      </div>
    </section>
  );
}
