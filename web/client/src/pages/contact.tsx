'use client';

import { memo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { submitConsultationRequest, type ConsultationResponse } from "@/lib/api";
import type { InsertConsultationRequest } from "@shared/schema";
import { insertConsultationRequestSchema } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, ArrowRight, ArrowUpRight, Calendar, Send, Users } from "lucide-react";
import { AmpButton, Container, PageShell } from "@/components/system";
import { BmkCard } from "@/components/bmk/ui";
import { benchUrls } from "@/lib/bench";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ContactProps {
  onOpenConsultation: (serviceType?: string) => void;
}

const contactFormSchema = insertConsultationRequestSchema.extend({
  company: z.string().trim().min(1, "Enter your organisation"),
  description: z.string().trim().min(1, "Tell us a little about what you need"),
});

const fieldCls =
  "w-full rounded-lg border border-[#C6C0B1] bg-[#FCFBF8] px-4 py-3 font-sans text-sm text-[#0D122B] placeholder:text-[#7A8099] transition-colors duration-150 focus:border-[#0D122B] focus:outline-none";

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "";

const Contact = memo(function Contact({ onOpenConsultation }: ContactProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showCalendar, setShowCalendar] = useState(false);
  const callLabel = BOOKING_URL ? "Book a 30-minute call" : "Ask for a 30-minute call";
  const bookCall = () => (BOOKING_URL ? setShowCalendar(true) : onOpenConsultation("discovery"));

  const form = useForm<InsertConsultationRequest>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      serviceInterest: "discovery",
      persona: undefined,
      urgencyLevel: "exploring",
      description: "",
      serviceType: "",
    },
  });

  const mutation = useMutation({
    mutationFn: submitConsultationRequest,
    onSuccess: (response: ConsultationResponse) => {
      const hasWarnings = response.warnings && response.warnings.length > 0;
      toast({
        title: hasWarnings ? "Message received" : "Message sent",
        description: "We will be in touch within two working days.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/consultation-requests"] });
    },
    onError: () => {
      toast({
        title: "Message not sent",
        description: "Please try again or email us directly at hello@bmkrs.com.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertConsultationRequest) => {
    mutation.mutate(data);
  };

  return (
    <PageShell className="bg-[#F6F4EE]">
      {/* Hero */}
      <section className="bg-[#0D122B] pb-16 pt-14 text-[#F6F4EE] lg:pb-22 lg:pt-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1
                className="font-display text-[clamp(2.3rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] [font-stretch:106%]"
                data-testid="text-contact-title"
              >
                Got an idea?
                <span className="mt-1.5 block text-[#F85C70]">Let&apos;s make it real.</span>
              </h1>
              <p className="mt-6 max-w-[54ch] text-base leading-[1.68] text-[#F6F4EE]/80 sm:text-lg">
                A brand, a product, an AI build or a bill that needs taming. Tell us what
                you&apos;re working on and you&apos;ll get a straight answer, and a rough price, on
                the first call.
              </p>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <AmpButton size="lg" variant="coral" onClick={bookCall} data-testid="button-book-call">
                  <Calendar className="h-4 w-4" aria-hidden />
                  {callLabel}
                </AmpButton>
                <AmpButton
                  variant="outlineLight"
                  size="lg"
                  onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
                  data-testid="button-send-message"
                >
                  Write a message
                </AmpButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <dl className="grid grid-cols-1 divide-y divide-[#F6F4EE]/12 overflow-hidden rounded-xl border border-[#F6F4EE]/12 bg-[#131A3D] sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:grid-cols-1 lg:divide-x-0 lg:divide-y">
                {[
                  { label: "Direct email", value: "hello@bmkrs.com", href: "mailto:hello@bmkrs.com" },
                  { label: "Response time", value: "Within two working days" },
                  { label: "First call", value: "30 minutes, zero slide decks" },
                ].map((f) => (
                  <div key={f.label} className="flex items-center justify-between gap-4 px-5 py-4">
                    <dt className="font-mono text-xs text-[#F6F4EE]/60">{f.label}</dt>
                    <dd className="text-sm font-semibold">
                      {f.href ? (
                        <a href={f.href} className="text-[#F85C70] hover:underline" data-testid="text-email-hello">
                          {f.value}
                        </a>
                      ) : (
                        f.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* Form + Sidebar */}
      <section id="contact-form" className="py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#DCD7CA] bg-[#FCFBF8] p-7 sm:p-9 lg:p-11">
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0D122B] sm:text-3xl">
                  Tell us what you&apos;re working on
                </h2>
                <p className="mt-2.5 text-base leading-[1.65] text-[#464C68]">
                  A few lines is plenty. What you want to make, roughly when, and anything keeping
                  you up at night. If we&apos;re not the right team, we&apos;ll tell you who is.
                </p>

                <form
                  onSubmit={form.handleSubmit(onSubmit, () =>
                    toast({
                      title: "Check the form",
                      description: "Please fill in the highlighted fields and try again.",
                      variant: "destructive",
                    }),
                  )}
                  className="mt-8 space-y-6"
                  noValidate
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="name" className="mb-2 block text-sm font-semibold text-[#0D122B]">
                        Full name <span className="text-[#C2354B]">*</span>
                      </Label>
                      <input
                        id="name"
                        autoComplete="name"
                        required
                        aria-invalid={form.formState.errors.name ? true : undefined}
                        aria-describedby={form.formState.errors.name ? "name-error" : undefined}
                        className={fieldCls}
                        placeholder="Jane Smith"
                        data-testid="input-name"
                        {...form.register("name")}
                      />
                      {form.formState.errors.name && (
                        <p id="name-error" className="mt-1.5 text-xs font-medium text-[#B9253B]">
                          {form.formState.errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#0D122B]">
                        Email address <span className="text-[#C2354B]">*</span>
                      </Label>
                      <input
                        id="email"
                        autoComplete="email"
                        required
                        aria-invalid={form.formState.errors.email ? true : undefined}
                        aria-describedby={form.formState.errors.email ? "email-error" : undefined}
                        type="email"
                        className={fieldCls}
                        placeholder="jane@organisation.com"
                        data-testid="input-email"
                        {...form.register("email")}
                      />
                      {form.formState.errors.email && (
                        <p id="email-error" className="mt-1.5 text-xs font-medium text-[#B9253B]">
                          {form.formState.errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="company" className="mb-2 block text-sm font-semibold text-[#0D122B]">
                        Organisation <span className="text-[#C2354B]">*</span>
                      </Label>
                      <input
                        id="company"
                        autoComplete="organization"
                        required
                        aria-invalid={form.formState.errors.company ? true : undefined}
                        aria-describedby={form.formState.errors.company ? "company-error" : undefined}
                        className={fieldCls}
                        placeholder="Your organisation"
                        data-testid="input-company"
                        {...form.register("company")}
                      />
                      {form.formState.errors.company && (
                        <p id="company-error" className="mt-1.5 text-xs font-medium text-[#B9253B]">
                          {form.formState.errors.company.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="phone" className="mb-2 block text-sm font-semibold text-[#0D122B]">
                        Phone number <span className="font-normal text-[#5A607A]">(optional)</span>
                      </Label>
                      <input
                        id="phone"
                        autoComplete="tel"
                        type="tel"
                        className={fieldCls}
                        placeholder="+44 20 7946 0000"
                        data-testid="input-phone"
                        {...form.register("phone")}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description" className="mb-2 block text-sm font-semibold text-[#0D122B]">
                      How can we help? <span className="text-[#C2354B]">*</span>
                    </Label>
                    <textarea
                      id="description"
                      required
                      aria-invalid={form.formState.errors.description ? true : undefined}
                      aria-describedby={form.formState.errors.description ? "description-error" : undefined}
                      rows={5}
                      className={`${fieldCls} resize-y`}
                      placeholder="Tell us about the product, brand or AI challenge you are tackling..."
                      data-testid="textarea-description"
                      {...form.register("description")}
                    />
                    {form.formState.errors.description && (
                      <p id="description-error" className="mt-1.5 text-xs font-medium text-[#B9253B]">
                        {form.formState.errors.description.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="persona" className="mb-2 block text-sm font-semibold text-[#0D122B]">
                      How did you hear about us?
                    </Label>
                    <Select
                      onValueChange={(value) => form.setValue("persona", value)}
                      defaultValue={form.watch("persona")}
                    >
                      <SelectTrigger
                        id="persona"
                        aria-label="How did you hear about us?"
                        className="h-11 rounded-lg border border-[#C6C0B1] bg-[#FCFBF8] px-4 font-sans text-sm text-[#0D122B]"
                        data-testid="select-persona"
                      >
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="search">Search engine</SelectItem>
                        <SelectItem value="referral">Recommended by a colleague</SelectItem>
                        <SelectItem value="social">Social media</SelectItem>
                        <SelectItem value="event">Networking event</SelectItem>
                        <SelectItem value="article">Studio note or article</SelectItem>
                        <SelectItem value="previous">Worked with bmkrs before</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <AmpButton
                    type="submit"
                    variant="navy"
                    size="lg"
                    disabled={mutation.isPending}
                    fullWidth
                    data-testid="button-submit-contact"
                  >
                    {mutation.isPending ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#F6F4EE]/30 border-t-[#F6F4EE]" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden />
                        Send message
                      </>
                    )}
                  </AmpButton>
                </form>
              </div>
            </div>

            {/* Right column options */}
            <div className="space-y-5 lg:col-span-5">
              <BmkCard className="p-7">
                <h3 className="font-display text-xl font-bold text-[#0D122B]">Prefer to talk it through?</h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#464C68]">
                  Thirty minutes with one of the senior owners. Honest view on scope, sequencing and rough price.
                </p>
                <button
                  type="button"
                  onClick={bookCall}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#C2354B] hover:text-[#0D122B]"
                  data-testid="button-book-call-sidebar"
                >
                  <Calendar className="h-4 w-4" aria-hidden />
                  <span>{callLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </button>
              </BmkCard>

              <BmkCard dark className="p-7">
                <div className="flex items-center gap-2 font-mono text-xs text-[#F85C70]">
                  <Users className="h-4 w-4" aria-hidden />
                  <span>The Bench · app.bmkrs.com</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#F6F4EE]">
                  Hiring a vetted specialist, or applying to join?
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#F6F4EE]/74">
                  Need a senior designer, engineer or AI builder matched personally, or want to join our partner Bench?
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={benchUrls.hire}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F85C70] hover:text-[#F6F4EE]"
                  >
                    Hire from the Bench <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                  <span className="text-[#F6F4EE]/30" aria-hidden>·</span>
                  <a
                    href={benchUrls.apply}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F6F4EE]/85 hover:text-[#F85C70]"
                  >
                    Apply as a partner <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
              </BmkCard>

              <BmkCard className="p-7">
                <h3 className="font-display text-xl font-bold text-[#0D122B]">Direct contacts</h3>
                <ul className="mt-4 space-y-3 text-sm">
                  <li className="flex items-center justify-between gap-4 border-b border-[#E7E3D7] pb-3">
                    <span className="text-[#464C68]">General &amp; projects</span>
                    <a href="mailto:hello@bmkrs.com" className="inline-flex items-center gap-1.5 font-semibold text-[#C2354B] hover:text-[#0D122B]">
                      <Mail className="h-3.5 w-3.5" aria-hidden />
                      hello@bmkrs.com
                    </a>
                  </li>
                  <li className="flex items-center justify-between gap-4">
                    <span className="text-[#464C68]">Partnerships</span>
                    <a href="mailto:partnerships@bmkrs.com" className="inline-flex items-center gap-1.5 font-semibold text-[#C2354B] hover:text-[#0D122B]">
                      <Mail className="h-3.5 w-3.5" aria-hidden />
                      partnerships@bmkrs.com
                    </a>
                  </li>
                </ul>
              </BmkCard>
            </div>
          </div>
        </Container>
      </section>

      <Dialog open={Boolean(BOOKING_URL) && showCalendar} onOpenChange={setShowCalendar}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-auto bg-[#FCFBF8]">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-bold text-[#0D122B]">
              Book a call
            </DialogTitle>
            <DialogDescription className="font-sans text-sm text-[#464C68]">
              Thirty minutes to talk through what you want to make. No deck, no commitment.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <iframe
              src={BOOKING_URL}
              width="100%"
              height="800"
              frameBorder="0"
              title="Book a call with bmkrs"
              aria-label="Google Calendar scheduler"
              data-testid="iframe-google-calendar"
            />
          </div>
        </DialogContent>
      </Dialog>
    </PageShell>
  );
});

export default Contact;
