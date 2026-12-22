import { useState } from "react";
import { ArrowRight, Instagram, ShoppingCart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ContactDialog from "./ContactDialog";
import { localizePath, type Lang } from "@/i18n";
import { useUI } from "@/i18n/ui";

const Footer = ({ lang = "en" }: { lang?: Lang }) => {
  const t = useUI(lang);
  const f = t.footer;
  const L = (p: string) => localizePath(p, lang);
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setError(null);
    setIsLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          first_name: firstName.trim() || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      const message = (data as { error?: string })?.error;

      if (res.ok) {
        window.dispatchEvent(new Event("studio-letter-signup"));
        setSubscribed(true);
        setFirstName("");
        setEmail("");
      } else {
        const displayMessage = message ?? f.genericError;
        setError(displayMessage);
        toast({
          title: res.status === 422 || res.status === 400 ? f.alreadySubscribed : f.error,
          description: displayMessage,
          variant: res.status >= 500 ? "destructive" : "default",
        });
      }
    } catch (err) {
      console.error("Subscription error:", err);
      const displayMessage = f.networkError;
      setError(displayMessage);
      toast({
        title: f.error,
        description: displayMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="border-t border-border bg-foreground text-background">
      {/* Newsletter Section */}
      <div id="studio-letter" className="border-b border-background/10 scroll-mt-24">
        <div className="box-content max-w-content mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-background/50 block mb-4">
                {f.studioLetter}
              </span>
              <h3 className="font-display text-3xl md:text-4xl font-bold mb-4">
                {f.headline}
              </h3>
              <p className="text-background/60 text-sm max-w-md">
                {f.intro}
              </p>
            </div>
            
            <div>
              {subscribed ? (
                <div className="font-mono text-sm text-background/80">
                  {f.subscribed}
                </div>
              ) : (
                <>
                  {error && (
                    <p className="text-sm text-red-300 mb-4 font-mono" role="alert">
                      {error}
                    </p>
                  )}
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="text"
                      name="firstName"
                      autoComplete="given-name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder={f.firstName}
                      className="flex-1 min-w-0 bg-transparent border border-background/30 px-6 py-4 font-mono text-sm text-background placeholder:text-background/40 focus:outline-none focus:border-background transition-colors"
                    />
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={f.email}
                      className="flex-1 min-w-0 bg-transparent border border-background/30 px-6 py-4 font-mono text-sm text-background placeholder:text-background/40 focus:outline-none focus:border-background transition-colors"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.25em] border border-background px-8 py-4 hover:bg-background hover:text-foreground transition-all duration-500 disabled:opacity-50"
                  >
                    {isLoading ? "..." : f.subscribe}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="box-content max-w-content mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href={L("/")} className="font-display text-2xl font-bold uppercase tracking-[0.1em] block mb-6">
              Leroy Brothers
            </a>
            <p className="text-sm text-background/60 leading-relaxed max-w-sm">
              {f.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-background/50 block mb-6">
              {f.navigate}
            </span>
            <nav className="flex flex-col gap-4">
              <a 
                href={L("/project/toile-blanche")} 
                className="text-sm text-background/70 hover:text-background transition-colors"
              >
                {t.nav.toileBlanche}
              </a>
              <a 
                href={L("/archive")} 
                className="text-sm text-background/70 hover:text-background transition-colors"
              >
                {t.nav.archive}
              </a>
              <a 
                href={L("/press")} 
                className="text-sm text-background/70 hover:text-background transition-colors"
              >
                {t.nav.press}
              </a>
              <a 
                href={L("/exhibitions")} 
                className="text-sm text-background/70 hover:text-background transition-colors"
              >
                {t.nav.exhibitions}
              </a>
              <a 
                href={L("/about")} 
                className="text-sm text-background/70 hover:text-background transition-colors"
              >
                {t.nav.practice}
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-background/50 block mb-6">
              {f.connect}
            </span>
            <div className="flex flex-col gap-4">
              <ContactDialog lang={lang}>
                <button className="text-sm text-background/70 hover:text-background transition-colors font-mono text-left">
                  hello@leroybrothers.com
                </button>
              </ContactDialog>
              <a 
                href="https://www.leroybrothers.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-background/70 hover:text-background transition-colors"
              >
                leroybrothers.com
              </a>
              <a 
                href={L("/available")}
                className="inline-flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors"
              >
                {f.acquireWorks}
                <ShoppingCart className="w-[18px] h-[18px]" strokeWidth={2.5} />
              </a>
              <a 
                href="https://www.instagram.com/leroybrothers/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors"
              >
                {f.followUs}
                <Instagram className="w-5 h-5" strokeWidth={2.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-background/10">
          <p className="font-mono text-xs text-background/40">
            © {new Date().getFullYear()} Leroy Brothers. {f.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;