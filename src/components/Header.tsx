import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactDialog from "./ContactDialog";
import { locales, langLabels, langNames, localizePath, stripLang, type Lang } from "@/i18n";
import { useUI } from "@/i18n/ui";

interface HeaderProps {
  currentPath?: string;
  lang?: Lang;
  /** The current page in each language it exists in. */
  altPaths?: Partial<Record<Lang, string>>;
}

const Header = ({ currentPath = "/", lang = "en", altPaths = {} }: HeaderProps) => {
  const t = useUI(lang);
  const L = (p: string) => localizePath(p, lang);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // On the homepage the hero already shows the name in full; the header logo appears once the hero is scrolled past.
  const [pastHero, setPastHero] = useState(false);
  const [pathname, setPathname] = useState(currentPath);

  useEffect(() => {
    setPathname(window.location.pathname);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setPastHero(window.scrollY > window.innerHeight * 0.6);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { href: "/project/toile-blanche", label: t.nav.toileBlanche, description: t.nav.toileBlancheDesc },
    { href: "/archive", label: t.nav.archive, description: t.nav.archiveDesc },
    { href: "/exhibitions", label: t.nav.exhibitions, description: t.nav.exhibitionsDesc },
    { href: "/about", label: t.nav.practice, description: "" },
    { href: "/press", label: t.nav.press, description: t.nav.pressDesc },
  ];

  const isHome = stripLang(pathname).replace(/\/$/, "") === "";
  const hideLogo = isHome && !pastHero && !isMenuOpen;

  const isActive = (path: string) => stripLang(pathname).replace(/\/$/, "") === path.replace(/\/$/, "");

  // Same page in another language; falls back to that language's version of the section (essays exist in English only).
  const switchHref = (l: Lang) => {
    if (altPaths[l]) return altPaths[l]!;
    const base = stripLang(pathname);
    return localizePath(base.startsWith("/texts/") ? "/press/" : "/", l);
  };

  const LangSwitch = ({ className = "" }: { className?: string }) => (
    <nav aria-label={t.language} className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] ${className}`}>
      {locales.map((l) => (
        <a
          key={l}
          href={switchHref(l)}
          hrefLang={l}
          lang={l}
          title={langNames[l]}
          aria-current={l === lang ? "true" : undefined}
          className={l === lang ? "text-foreground" : "text-muted-foreground hover:text-foreground transition-colors"}
        >
          {langLabels[l]}
        </a>
      ))}
    </nav>
  );

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-background/95 backdrop-blur-sm' 
            : 'bg-transparent'
        }`}
      >
        <div className="box-content max-w-content mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <a 
              href={L("/")} 
              aria-hidden={hideLogo || undefined}
              tabIndex={hideLogo ? -1 : undefined}
              className={`font-display text-lg md:text-xl font-bold uppercase tracking-[0.1em] hover:opacity-60 transition-opacity duration-500 ${
                hideLogo ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              Leroy Brothers
            </a>

            <div className="flex items-center gap-4 md:gap-6">
            <LangSwitch className="hidden sm:flex" />
            {/* Menu Toggle - Always Visible */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative z-50 w-12 h-12 flex items-center justify-center group"
              aria-label={t.toggleMenu}
            >
              <div className="flex flex-col items-end gap-1.5">
                <motion.span 
                  className="block h-px bg-foreground transition-all duration-300"
                  animate={{ 
                    width: isMenuOpen ? 24 : 24,
                    rotate: isMenuOpen ? 45 : 0,
                    y: isMenuOpen ? 4 : 0
                  }}
                />
                <motion.span 
                  className="block h-px bg-foreground transition-all duration-300"
                  animate={{ 
                    width: isMenuOpen ? 24 : 16,
                    opacity: isMenuOpen ? 0 : 1
                  }}
                />
                <motion.span 
                  className="block h-px bg-foreground transition-all duration-300"
                  animate={{ 
                    width: isMenuOpen ? 24 : 20,
                    rotate: isMenuOpen ? -45 : 0,
                    y: isMenuOpen ? -4 : 0
                  }}
                />
              </div>
            </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-40 bg-background pt-24 md:pt-28"
          >
            <div className="h-full overflow-y-auto flex flex-col px-6 md:px-12 lg:px-24">
              <div className="max-w-content mx-auto w-full my-auto py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                  {/* Main Navigation */}
                  <div className="space-y-2">
                    {navLinks.map((link, index) => (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
                      >
                        <a
                          href={L(link.href)}
                          className={`group block py-3 border-b border-border/30 hover:border-foreground transition-colors duration-500`}
                        >
                          <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground block mb-1">
                            0{index + 1}
                          </span>
                          <span className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight whitespace-nowrap block transition-transform duration-500 group-hover:translate-x-4 ${
                            isActive(link.href) ? 'text-foreground' : 'text-foreground/70 group-hover:text-foreground'
                          }`}>
                            {link.label}
                          </span>
                          {link.description && (
                            <span className="font-mono text-xs text-muted-foreground mt-1 block font-semibold">
                              {link.description}
                            </span>
                          )}
                        </a>
                      </motion.div>
                    ))}
                  </div>

                  {/* Sidebar Info */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="flex flex-col justify-end lg:justify-center space-y-12"
                  >
                    {/* Acquire CTA */}
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground block mb-4">
                        {t.acquireWork}
                      </span>
                      <a
                        href={L("/available")}
                        className="btn-museum"
                      >
                        {t.viewAvailableWorks}
                      </a>
                    </div>

                    {/* Contact */}
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground block mb-4">
                        {t.contact}
                      </span>
                      <ContactDialog lang={lang}>
                        <button className="font-mono text-sm hover:text-muted-foreground transition-colors text-left">
                          hello@leroybrothers.com
                        </button>
                      </ContactDialog>
                    </div>

                    {/* Language */}
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground block mb-4">
                        {t.language}
                      </span>
                      <LangSwitch />
                    </div>

                    {/* Year */}
                    <div className="font-mono text-xs text-muted-foreground">
                      {t.est}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;