import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase, supabaseConfigured } from "@/integrations/supabase/client";
import { ArrowRight } from "lucide-react";
import type { Lang } from "@/i18n";
import { useUI } from "@/i18n/ui";

interface ContactDialogProps {
  children: React.ReactNode;
  lang?: Lang;
}

const ContactDialog = ({ children, lang = "en" }: ContactDialogProps) => {
  const c = useUI(lang).contactForm;
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: c.missingTitle,
        description: c.missingText,
        variant: "destructive",
      });
      return;
    }

    // Without the Supabase backend configured, hand the message to the visitor's mail app.
    if (!supabaseConfigured) {
      const subject = encodeURIComponent(`${c.subjectFrom} ${formData.name}`);
      const body = encodeURIComponent(`${formData.message}\n\n${formData.name}\n${formData.email}`);
      window.location.href = `mailto:hello@leroybrothers.com?subject=${subject}&body=${body}`;
      setOpen(false);
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("send-contact-email", {
        body: formData,
      });

      if (error) throw error;

      toast({
        title: c.sentTitle,
        description: c.sentText,
      });

      setFormData({ name: "", email: "", message: "" });
      setOpen(false);
    } catch (error: any) {
      console.error("Contact form error:", error);
      toast({
        title: c.error,
        description: c.errorText,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg bg-background border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-bold tracking-tight">
            {c.title}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-2">
            <label className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {c.name}
            </label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder={c.namePlaceholder}
              className="bg-transparent border-border focus:border-foreground"
              maxLength={100}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {c.email}
            </label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="your@email.com"
              className="bg-transparent border-border focus:border-foreground"
              maxLength={255}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {c.message}
            </label>
            <Textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder={c.messagePlaceholder}
              className="bg-transparent border-border focus:border-foreground min-h-[120px] resize-none"
              maxLength={2000}
              required
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full font-mono text-xs uppercase tracking-[0.2em] py-6"
          >
            {isLoading ? c.sending : c.send}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ContactDialog;
