'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitConsultationRequest, type ConsultationResponse } from "@/lib/api";
import type { InsertConsultationRequest, ServiceInterest } from "@shared/schema";
import { insertConsultationRequestSchema } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, X, CheckCircle2, Clock } from "lucide-react";
import { AmpButton } from "@/components/system";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceType?: string;
}

const serviceOptions = [
  { value: "discovery", label: "Not sure yet, let's talk" },
  { value: "bmkrs-teams", label: "Brand, website or product build" },
  { value: "bmkrs-transformation", label: "AI and automation" },
  { value: "bmkrs-learn", label: "AI tokenomics or EmberNest" },
  { value: "bmkrs-coach", label: "Growth and content" },
  { value: "full-suite", label: "A Crew or delivery leadership" },
];

export default function ConsultationModal({ isOpen, onClose, serviceType }: ConsultationModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertConsultationRequest>({
    resolver: zodResolver(insertConsultationRequestSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      serviceInterest: undefined,
      persona: undefined,
      urgencyLevel: undefined,
      description: "",
      serviceType: serviceType || "",
    },
  });

  const mutation = useMutation({
    mutationFn: submitConsultationRequest,
    onSuccess: (_response: ConsultationResponse) => {
      toast({
        title: "Message received",
        description: "We will reply within two working days.",
      });
      form.reset({
        name: "",
        email: "",
        phone: "",
        company: "",
        serviceInterest: undefined,
        persona: undefined,
        urgencyLevel: undefined,
        description: "",
        serviceType: "",
      });
      onClose();
      queryClient.invalidateQueries({ queryKey: ["/api/consultation-requests"] });
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again or email us directly at hello@bmkrs.com.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertConsultationRequest) => {
    mutation.mutate(data);
  };

  const fieldBase =
    "w-full rounded-lg border bg-[#FCFBF8] px-3.5 py-2.5 text-sm font-sans text-[#0D122B] placeholder:text-[#7A8099] transition-colors duration-150 focus:outline-none";
  const fieldBorderNormal = "border-[#C6C0B1] focus:border-[#0D122B]";
  const fieldBorderError = "border-[#B9253B] focus:border-[#B9253B]";
  const labelClass = "mb-1.5 block text-xs font-semibold text-[#0D122B]";

  const errors = form.formState.errors;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[95vh] w-[95vw] max-w-[860px] gap-0 overflow-hidden rounded-2xl border border-[#DCD7CA] bg-[#FCFBF8] p-0 shadow-[0_28px_72px_rgba(13,18,43,0.28)] [&>button]:hidden">
        <DialogTitle className="sr-only">Ask for a call</DialogTitle>
        <DialogDescription className="sr-only">
          Fill in your details and we will be in touch to arrange a 30-minute discovery call.
        </DialogDescription>

        <div className="flex max-h-[95vh] flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
          {/* Left Midnight Summary */}
          <div className="flex shrink-0 flex-col justify-between bg-[#0D122B] p-7 text-[#F6F4EE] sm:p-9 lg:w-[40%]">
            <div>
              <span className="inline-block rounded-full border border-[#F6F4EE]/16 bg-[#131A3D] px-3 py-1 font-mono text-[11px] text-[#F85C70]">
                Discovery call
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold leading-[1.12] tracking-[-0.02em]">
                Let&apos;s find out if we&apos;re the right fit.
              </h2>
              <p className="mt-3 text-sm leading-[1.65] text-[#F6F4EE]/72">
                No slide decks and no sales pitch. A straightforward conversation with a senior
                owner about what you want to make.
              </p>

              <ul className="mt-8 space-y-3.5 text-sm text-[#F6F4EE]/82">
                {[
                  { icon: Clock, text: "30 minutes, no obligation" },
                  { icon: CheckCircle2, text: "Honest view on scope and rough price" },
                  { icon: CheckCircle2, text: "Reply within two working days" },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-2.5">
                    <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-[#F85C70]" aria-hidden />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 border-t border-[#F6F4EE]/12 pt-4 font-mono text-xs text-[#F6F4EE]/60">
              hello@bmkrs.com · UK &amp; remote
            </p>
          </div>

          {/* Right Paper Form */}
          <div className="flex-1 overflow-y-auto bg-[#FCFBF8] p-7 sm:p-9">
            <div className="mb-6 flex items-center justify-between">
              <p className="font-display text-lg font-bold text-[#0D122B]">Your details</p>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#464C68] transition-colors hover:bg-[#ECE8DD] hover:text-[#0D122B]"
                aria-label="Close consultation form"
                data-testid="button-modal-close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cm-name" className={labelClass}>
                    Full name <span className="text-[#C2354B]">*</span>
                  </label>
                  <input
                    {...form.register("name")}
                    id="cm-name"
                    autoComplete="name"
                    required
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "cm-name-error" : undefined}
                    placeholder="Jane Smith"
                    className={`${fieldBase} ${errors.name ? fieldBorderError : fieldBorderNormal}`}
                    data-testid="input-name"
                  />
                  {errors.name && (
                    <p id="cm-name-error" className="mt-1 text-xs font-medium text-[#B9253B]">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="cm-email" className={labelClass}>
                    Email <span className="text-[#C2354B]">*</span>
                  </label>
                  <input
                    {...form.register("email")}
                    id="cm-email"
                    autoComplete="email"
                    required
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "cm-email-error" : undefined}
                    type="email"
                    placeholder="you@organisation.com"
                    className={`${fieldBase} ${errors.email ? fieldBorderError : fieldBorderNormal}`}
                    data-testid="input-email"
                  />
                  {errors.email && (
                    <p id="cm-email-error" className="mt-1 text-xs font-medium text-[#B9253B]">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cm-company" className={labelClass}>Organisation</label>
                  <input
                    {...form.register("company")}
                    id="cm-company"
                    autoComplete="organization"
                    placeholder="Your organisation"
                    className={`${fieldBase} ${fieldBorderNormal}`}
                    data-testid="input-company"
                  />
                </div>

                <div>
                  <label htmlFor="cm-phone" className={labelClass}>Phone</label>
                  <input
                    {...form.register("phone")}
                    id="cm-phone"
                    autoComplete="tel"
                    type="tel"
                    placeholder="+44"
                    className={`${fieldBase} ${fieldBorderNormal}`}
                    data-testid="input-phone"
                  />
                </div>
              </div>

              <div>
                <label id="cm-service-label" className={labelClass}>
                  Area of interest <span className="text-[#C2354B]">*</span>
                </label>
                <Select
                  value={form.watch("serviceInterest") || undefined}
                  onValueChange={(value) =>
                    form.setValue("serviceInterest", value as ServiceInterest, {
                      shouldValidate: true,
                    })
                  }
                >
                  <SelectTrigger
                    aria-labelledby="cm-service-label"
                    aria-required="true"
                    data-testid="select-service"
                    className={`h-11 w-full rounded-lg border bg-[#FCFBF8] px-3.5 text-sm font-sans text-[#0D122B] ${
                      errors.serviceInterest ? fieldBorderError : fieldBorderNormal
                    }`}
                  >
                    <SelectValue placeholder="Select an area" />
                  </SelectTrigger>
                  <SelectContent>
                    {serviceOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value} data-testid={`option-service-${opt.value}`}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.serviceInterest && (
                  <p className="mt-1 text-xs font-medium text-[#B9253B]">
                    Please select an area of interest
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="cm-description" className={labelClass}>
                  What are you trying to solve?
                </label>
                <textarea
                  {...form.register("description")}
                  id="cm-description"
                  placeholder="Briefly describe the challenge or idea. No need to have it fully formed."
                  rows={3}
                  className={`${fieldBase} ${fieldBorderNormal} resize-none`}
                  data-testid="textarea-description"
                />
              </div>

              <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E7E3D7] pt-4 sm:flex-row sm:items-center">
                <p className="max-w-[260px] text-xs leading-relaxed text-[#5A607A]">
                  Sent straight to hello@bmkrs.com. Never shared with third parties.
                </p>
                <AmpButton
                  type="submit"
                  variant="coral"
                  disabled={mutation.isPending}
                  size="md"
                  className="shrink-0"
                  data-testid="button-submit"
                >
                  {mutation.isPending ? "Sending..." : "Send message"}
                  {!mutation.isPending && <ArrowRight className="h-4 w-4" aria-hidden />}
                </AmpButton>
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
