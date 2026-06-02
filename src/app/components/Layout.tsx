import React, { useCallback, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useLiveRegion } from './LiveRegion';

const NAV_LINKS = [
  { href: '#hero', label: 'Galaxy S25' },
  { href: '#features', label: 'Características' },
  { href: '#specs', label: 'Especificaciones' },
  { href: '#video', label: 'Video' },
  { href: '#comprar', label: 'Comprar' },
] as const;

export function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { announce } = useLiveRegion();

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useFocusTrap(menuRef, isMenuOpen, closeMenu);

  const handleSkipToContent = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const heading = document.getElementById('hero-heading');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: false });
    }
  };

  const handleNavClick = () => {
    if (isMenuOpen) closeMenu();
  };

  const handleNewsletterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email') ?? '').trim();

    if (!email) {
      announce('Introduce un correo electrónico válido para suscribirte.', 'assertive');
      return;
    }

    announce(`Gracias. Te has suscrito correctamente con el correo ${email}.`, 'polite');
    event.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-blue-600/30">
      <a
        href="#hero-heading"
        className="skip-link"
        onClick={handleSkipToContent}
      >
        Saltar al contenido principal
      </a>

      <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <a
                href="#hero"
                className="text-2xl font-bold tracking-tighter min-h-[44px] min-w-[44px] inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 focus-visible:outline-offset-4 rounded-sm"
                aria-label="Samsung, ir al inicio de la página"
              >
                SAMSUNG
              </a>
            </div>

            <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium hover:text-blue-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 focus-visible:outline-offset-4 rounded-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden md:flex">
              <a
                href="#comprar"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-white focus-visible:outline-offset-2"
                aria-label="Comprar ahora el Samsung Galaxy S25"
              >
                Comprar ahora
              </a>
            </div>

            <div className="md:hidden flex items-center">
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setIsMenuOpen((open) => !open)}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
                aria-label={isMenuOpen ? 'Cerrar menú principal' : 'Abrir menú principal'}
              >
                {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <nav
            ref={menuRef}
            id="mobile-navigation"
            className="md:hidden bg-zinc-900 border-b border-zinc-800"
            aria-label="Navegación móvil"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="block min-h-[44px] px-3 py-3 rounded-md text-base font-medium hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#comprar"
                onClick={handleNavClick}
                className="mt-4 block text-center min-h-[44px] px-4 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 focus-visible:outline focus-visible:outline-4 focus-visible:outline-white"
              >
                Comprar ahora
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content">
        {children}
      </main>

      <footer className="bg-zinc-900 py-12 border-t border-zinc-800 mt-24" aria-label="Pie de página">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div>
              <h2 className="text-xl font-bold text-white mb-4">Mantente informado</h2>
              <p className="text-zinc-400 mb-6">
                Recibe las últimas noticias y ofertas exclusivas sobre el Galaxy S25.
              </p>
              <form
                className="flex flex-col sm:flex-row gap-3"
                onSubmit={handleNewsletterSubmit}
                aria-label="Formulario de suscripción al boletín"
              >
                <div className="flex-1">
                  <label htmlFor="email-newsletter" className="sr-only">
                    Correo electrónico para boletín
                  </label>
                  <input
                    type="email"
                    id="email-newsletter"
                    name="email"
                    autoComplete="email"
                    placeholder="Tu correo electrónico"
                    className="w-full h-[44px] px-4 rounded-md bg-zinc-950 border border-zinc-800 text-white placeholder:text-zinc-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
                    required
                    aria-required="true"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] px-6 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 focus-visible:outline-offset-2"
                >
                  Suscribirse
                </button>
              </form>
            </div>
            <div className="flex flex-col justify-center items-start md:items-end gap-6">
              <nav aria-label="Redes sociales">
                <ul className="flex flex-wrap gap-4 list-none p-0 m-0">
                  <li>
                    <a
                      href="#"
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-zinc-400 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 rounded-md"
                      aria-label="Visitar Facebook de Samsung"
                    >
                      Facebook
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-zinc-400 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 rounded-md"
                      aria-label="Visitar Twitter de Samsung"
                    >
                      Twitter
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-zinc-400 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 rounded-md"
                      aria-label="Visitar Instagram de Samsung"
                    >
                      Instagram
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>

          <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
            <p className="text-zinc-400 text-sm">
              &copy; 2026 Samsung Electronics Co., Ltd. Todos los derechos reservados.
            </p>
            <nav aria-label="Enlaces legales">
              <ul className="flex gap-6 text-sm justify-center list-none p-0 m-0">
                <li>
                  <a
                    href="#"
                    className="min-h-[44px] inline-flex items-center text-zinc-400 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 rounded-sm"
                  >
                    Privacidad
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="min-h-[44px] inline-flex items-center text-zinc-400 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 rounded-sm"
                  >
                    Legales
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
