"use client";

import { useState } from "react";
import { useLang } from "./LangProvider";
import { FieldLabel, Select } from "./Field";
import { ButtonAnchor, WhatsAppIcon } from "./ui";
import { makes, partTypes, years } from "@/data/vehicles";
import { partFinderEnquiry } from "@/lib/whatsapp";

/**
 * Four dropdowns → one WhatsApp link. There is no server in this: the message
 * is composed in the browser and the customer sends it themselves, which is
 * exactly how these businesses already take enquiries.
 */
export default function PartFinder() {
  const { t, L, lang } = useLang();
  const [makeId, setMakeId] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [partId, setPartId] = useState("");

  const selectedMake = makes.find((m) => m.id === makeId);
  const models = selectedMake?.models ?? [];
  const part = partTypes.find((p) => p.id === partId);

  const complete = Boolean(selectedMake && model && year && part);

  const href =
    complete && selectedMake && part
      ? partFinderEnquiry(
          { part: L(part.label), make: selectedMake.name, model, year },
          lang,
        )
      : undefined;

  const previewText =
    complete && selectedMake && part
      ? lang === "ur"
        ? `السلام علیکم، مجھے ${selectedMake.name} ${model} ${year} کے لیے ${L(part.label)} چاہیے۔ کیا دستیاب ہے؟ (via website)`
        : `Assalam o Alaikum, I need a ${L(part.label)} for ${selectedMake.name} ${model} ${year}. Is it available? (via website)`
      : undefined;

  return (
    <div className="border border-line bg-surface">
      <div className="grid gap-4 border-b border-line p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-4">
        <div>
          <FieldLabel htmlFor="finder-make">{t.home.finder.make}</FieldLabel>
          <Select
            id="finder-make"
            value={makeId}
            onChange={(e) => {
              setMakeId(e.target.value);
              setModel("");
            }}
          >
            <option value="">{t.home.finder.selectMake}</option>
            {makes.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <FieldLabel htmlFor="finder-model">{t.home.finder.model}</FieldLabel>
          <Select
            id="finder-model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            disabled={!selectedMake}
          >
            <option value="">
              {selectedMake ? t.home.finder.selectModel : t.home.finder.selectMakeFirst}
            </option>
            {models.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <FieldLabel htmlFor="finder-year">{t.home.finder.year}</FieldLabel>
          <Select id="finder-year" value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="">{t.home.finder.selectYear}</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <FieldLabel htmlFor="finder-part">{t.home.finder.part}</FieldLabel>
          <Select id="finder-part" value={partId} onChange={(e) => setPartId(e.target.value)}>
            <option value="">{t.home.finder.selectPart}</option>
            {partTypes.map((p) => (
              <option key={p.id} value={p.id}>
                {L(p.label)}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-4 bg-surface-2 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="min-w-0 flex-1">
          <p className="eyebrow">{t.home.finder.preview}</p>
          <p className="mt-2 text-[0.875rem] leading-relaxed text-navy-600">
            {previewText ?? (
              <span className="text-navy-400">{t.home.finder.incomplete}</span>
            )}
          </p>
        </div>

        {href ? (
          <ButtonAnchor
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            tone="wa"
            className="shrink-0"
          >
            <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
            {t.home.finder.submit}
          </ButtonAnchor>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex min-h-[2.875rem] shrink-0 cursor-not-allowed items-center justify-center gap-2 rounded-xs border border-line-strong bg-surface-3 px-5 text-[0.9rem] font-semibold text-navy-400"
          >
            <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
            {t.home.finder.submit}
          </button>
        )}
      </div>
    </div>
  );
}
