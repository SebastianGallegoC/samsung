import { useId, useState } from 'react';
import { useLiveRegion } from './LiveRegion';

const STORAGE_OPTIONS = [
  { id: '256gb', label: '256 GB', price: '899 €' },
  { id: '512gb', label: '512 GB', price: '999 €' },
  { id: '1tb', label: '1 TB', price: '1.149 €' },
] as const;

export function PurchaseSection() {
  const groupId = useId();
  const { announce } = useLiveRegion();
  const [selectedStorage, setSelectedStorage] = useState<string>(STORAGE_OPTIONS[0].id);

  const selectedOption =
    STORAGE_OPTIONS.find((option) => option.id === selectedStorage) ?? STORAGE_OPTIONS[0];

  return (
    <section
      id="comprar"
      className="py-24 bg-zinc-900 border-y border-zinc-800"
      aria-labelledby="comprar-heading"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 id="comprar-heading" className="text-3xl md:text-5xl font-bold text-white mb-4">
            Comprar Galaxy S25
          </h2>
          <p className="text-xl text-zinc-400">
            Elige la capacidad de almacenamiento y reserva tu dispositivo.
          </p>
        </div>

        <fieldset className="border border-zinc-700 rounded-2xl p-6 md:p-8 bg-zinc-950/50">
          <legend className="text-lg font-semibold text-white px-2">
            Capacidad de almacenamiento
          </legend>

          <ul className="mt-6 space-y-3 list-none p-0 m-0">
            {STORAGE_OPTIONS.map((option) => {
              const inputId = `${groupId}-${option.id}`;
              const isSelected = selectedStorage === option.id;

              return (
                <li key={option.id}>
                  <div
                    className={`flex items-center gap-4 min-h-[56px] px-5 py-4 rounded-xl border transition-colors ${
                      isSelected
                        ? 'border-blue-500 bg-blue-950/30'
                        : 'border-zinc-700 bg-zinc-900 hover:border-zinc-600'
                    }`}
                  >
                    <input
                      type="radio"
                      id={inputId}
                      name={`${groupId}-storage`}
                      value={option.id}
                      checked={isSelected}
                      onChange={() => setSelectedStorage(option.id)}
                      className="size-5 shrink-0 accent-blue-500"
                    />
                    <label
                      htmlFor={inputId}
                      className="flex flex-1 items-center justify-between gap-4 cursor-pointer text-left"
                    >
                      <span className="text-lg font-medium text-white">{option.label}</span>
                      <span className="text-lg font-semibold text-blue-400">{option.price}</span>
                    </label>
                  </div>
                </li>
              );
            })}
          </ul>
        </fieldset>

        <div className="mt-8 text-center">
          <p className="text-2xl font-bold text-white mb-2">
            Precio total: {selectedOption.price}
          </p>
          <p className="text-zinc-400 mb-8">
            Galaxy S25, {selectedOption.label}. Envío gratuito y devolución en 14 días.
          </p>
          <button
            type="button"
            className="inline-flex items-center justify-center min-h-[56px] min-w-[56px] px-10 py-3 bg-blue-600 text-white text-lg font-semibold rounded-full hover:bg-blue-700 transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-white focus-visible:outline-offset-2"
            onClick={() =>
              announce(
                `Reserva registrada para Galaxy S25 de ${selectedOption.label} por ${selectedOption.price}.`,
                'polite',
              )
            }
          >
            Reservar Galaxy S25 de {selectedOption.label} por {selectedOption.price}
          </button>
        </div>
      </div>
    </section>
  );
}
