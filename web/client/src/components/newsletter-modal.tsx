'use client';

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { AmpButton } from "@/components/system";

interface NewsletterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const fieldCls =
  "w-full rounded-lg border border-[#C6C0B1] bg-[#FCFBF8] px-3.5 py-2.5 font-sans text-sm text-[#0D122B] placeholder:text-[#7A8099] transition-colors duration-150 focus:border-[#0D122B] focus:outline-none";

export default function NewsletterModal({ isOpen, onClose }: NewsletterModalProps) {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const mutation = useMutation({
    mutationFn: async (data: { email: string; name?: string }) => {
      const response = await apiRequest("POST", "/api/newsletter/subscribe", data);
      return response.json();
    },
    onSuccess: () => {
      setIsSubscribed(true);
      toast({
        title: "Subscribed to studio notes",
        description: "We will email you only when a new note goes live.",
      });
      setTimeout(() => {
        setEmail("");
        setName("");
        setIsSubscribed(false);
        onClose();
      }, 2200);
    },
    onError: (error: Error) => {
      toast({
        title: "Subscription failed",
        description: error.message || "Please try again or email hello@bmkrs.com.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast({
        title: "Email required",
        description: "Enter your email address to subscribe.",
        variant: "destructive",
      });
      return;
    }
    mutation.mutate({ email: email.trim(), name: name.trim() || undefined });
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="rounded-2xl border border-[#DCD7CA] bg-[#FCFBF8] p-7 text-[#0D122B] sm:max-w-md"
        aria-describedby="newsletter-description"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0D122B]">
            Subscribe to studio notes
          </DialogTitle>
          <DialogDescription id="newsletter-description" className="text-sm leading-relaxed text-[#464C68]">
            Practical notes on AI tokenomics, software governance, digital products and brands,
            sent only when we have something worth saying.
          </DialogDescription>
        </DialogHeader>

        {isSubscribed ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" aria-hidden />
            </div>
            <h3 className="font-display text-lg font-bold text-[#0D122B]">You&apos;re on the list</h3>
            <p className="mt-1 text-sm text-[#464C68]">
              Unsubscribe in one click at any time.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-2 space-y-4">
            <div>
              <Label htmlFor="newsletter-email" className="mb-1.5 block text-xs font-semibold text-[#0D122B]">
                Email address <span className="text-[#C2354B]">*</span>
              </Label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@organisation.com"
                required
                className={fieldCls}
                data-testid="input-newsletter-email"
              />
            </div>

            <div>
              <Label htmlFor="newsletter-name" className="mb-1.5 block text-xs font-semibold text-[#0D122B]">
                Name <span className="font-normal text-[#5A607A]">(optional)</span>
              </Label>
              <input
                id="newsletter-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Smith"
                className={fieldCls}
                data-testid="input-newsletter-name"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <AmpButton
                type="button"
                variant="outlineDark"
                size="sm"
                onClick={onClose}
                data-testid="button-newsletter-cancel"
              >
                Cancel
              </AmpButton>
              <AmpButton
                type="submit"
                variant="navy"
                size="sm"
                disabled={mutation.isPending}
                data-testid="button-newsletter-subscribe"
              >
                {mutation.isPending ? "Subscribing..." : "Subscribe"}
                {!mutation.isPending && <ArrowRight className="h-3.5 w-3.5" aria-hidden />}
              </AmpButton>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
