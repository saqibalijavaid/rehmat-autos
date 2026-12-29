"use client";

import { useState } from "react";
import { useLang } from "./LangProvider";
import { FieldError, FieldLabel, Input, Select, Textarea } from "./Field";
import { WhatsAppIcon } from "./ui";
import { workshopBookingEnquiry } from "@/lib/whatsapp";

type Errors = Partial<Record<"name" | "phone" | "car", string>>;

/**
 * Booking form with no backend. On submit it composes a WhatsApp message and
 * opens it — nothing is stored, nothing is posted, and the demo is fully
 * functional the moment it loads.
 */
export default function WorkshopForm() {
  const { t, lang } = useLang();
  const [values, setValues] = useState({
    name: "",
    phone: "",
    car: "",
    service: "swap",
    problem: "",
    date: "",
  });
  const [errors, setErrors] = useState<Errors>({});

  const set = (key: keyof typeof values) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const serviceLabels: Record<string, string> = {
    swap: t.workshop.form.serviceOptions.swap,
    mechanical: t.workshop.form.serviceOptions.mechanical,
    electrical: t.workshop.form.serviceOptions.electrical,
    suspension: t.workshop.form.serviceOptions.suspension,
    diagnosis: t.workshop.form.serviceOptions.diagnosis,
  };

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!values.name.trim()) next.name = t.workshop.form.errors.name;
    if (!values.phone.trim()) next.phone = t.workshop.form.errors.phone;
    if (!values.car.trim()) next.car = t.workshop.form.errors.car;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const href = workshopBookingEnquiry(
      {
        name: values.name.trim(),
        phone: values.phone.trim(),
        car: values.car.trim(),
        service: serviceLabels[values.service] ?? values.service,
        problem: values.problem.trim() || "-",
        date: values.date || "-",
      },
      lang,
    );
    if (href === "#") return;
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border border-line bg-surface p-5 sm:p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="wf-name" hint={t.common.required}>
            {t.workshop.form.name}
          </FieldLabel>
          <Input
            id="wf-name"
            value={values.name}
            onChange={set("name")}
            placeholder={t.workshop.form.namePlaceholder}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "wf-name-error" : undefined}
          />
          <FieldError id="wf-name-error">{errors.name}</FieldError>
        </div>

        <div>
          <FieldLabel htmlFor="wf-phone" hint={t.common.required}>
            {t.workshop.form.phone}
          </FieldLabel>
          <Input
            id="wf-phone"
            type="tel"
            inputMode="tel"
            value={values.phone}
            onChange={set("phone")}
            placeholder={t.workshop.form.phonePlaceholder}
            autoComplete="tel"
            dir="ltr"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "wf-phone-error" : undefined}
          />
          <FieldError id="wf-phone-error">{errors.phone}</FieldError>
        </div>

        <div>
          <FieldLabel htmlFor="wf-car" hint={t.common.required}>
            {t.workshop.form.car}
          </FieldLabel>
          <Input
            id="wf-car"
            value={values.car}
            onChange={set("car")}
            placeholder={t.workshop.form.carPlaceholder}
            aria-invalid={Boolean(errors.car)}
            aria-describedby={errors.car ? "wf-car-error" : undefined}
          />
          <FieldError id="wf-car-error">{errors.car}</FieldError>
        </div>

        <div>
          <FieldLabel htmlFor="wf-service">{t.workshop.form.service}</FieldLabel>
          <Select id="wf-service" value={values.service} onChange={set("service")}>
            {Object.entries(serviceLabels).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </Select>
        </div>

        <div className="sm:col-span-2">
          <FieldLabel htmlFor="wf-problem" hint={t.common.optional}>
            {t.workshop.form.problem}
          </FieldLabel>
          <Textarea
            id="wf-problem"
            value={values.problem}
            onChange={set("problem")}
            placeholder={t.workshop.form.problemPlaceholder}
            rows={3}
          />
        </div>

        <div>
          <FieldLabel htmlFor="wf-date" hint={t.common.optional}>
            {t.workshop.form.date}
          </FieldLabel>
          <Input id="wf-date" type="date" value={values.date} onChange={set("date")} dir="ltr" />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[0.78rem] leading-relaxed text-navy-400">
          {t.workshop.form.noBackend}
        </p>
        <button
          type="submit"
          className="inline-flex min-h-[2.875rem] shrink-0 items-center justify-center gap-2 rounded-xs border border-wa bg-wa px-5 text-[0.9rem] font-semibold text-navy-900 transition-colors duration-150 ease-out-soft hover:border-wa-dark hover:bg-wa-dark"
        >
          <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
          {t.workshop.form.submit}
        </button>
      </div>
    </form>
  );
}
