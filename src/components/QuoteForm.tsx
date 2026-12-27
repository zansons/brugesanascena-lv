"use client";

import { FormEvent, useEffect, useState } from "react";
import { REGION_OPTIONS, formatRange } from "@/lib/calculator";

type Prefill = {
  area?: string;
  material?: string;
  load?: string;
  region?: string;
  min?: string;
  max?: string;
  summary?: string;
};

export function QuoteForm({ source = "kontakti" }: { source?: string }) {
  const [prefill, setPrefill] = useState<Prefill>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const stored = sessionStorage.getItem("brugesana-tame");
    let summary = "";
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as { result?: { summary?: string; min?: number; max?: number } };
        summary = parsed.result?.summary ?? "";
      } catch {
        summary = "";
      }
    }
    setPrefill({
      area: params.get("area") ?? "",
      material: params.get("material") ?? "",
      load: params.get("load") ?? "",
      region: params.get("region") ?? "",
      min: params.get("min") ?? "",
      max: params.get("max") ?? "",
      summary,
    });
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const honeypot = String(data.get("company") ?? "").trim();
    if (honeypot) {
      setStatus("ok");
      setMessage("Paldies! Jūsu pieprasījums ir saņemts.");
      form.reset();
      return;
    }
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    if (name.length < 2) {
      setStatus("err");
      setMessage("Lūdzu, ierakstiet vārdu (vismaz 2 rakstzīmes).");
      return;
    }
    if (phone.replace(/\D/g, "").length < 8) {
      setStatus("err");
      setMessage("Lūdzu, ierakstiet derīgu tālruņa numuru.");
      return;
    }
    if (!email.includes("@")) {
      setStatus("err");
      setMessage("Lūdzu, ierakstiet derīgu e-pasta adresi.");
      return;
    }
    if (!data.get("consent")) {
      setStatus("err");
      setMessage("Lai nosūtītu pieprasījumu, jāpiekrīt datu izmantošanai tāmes sagatavošanai.");
      return;
    }
    setStatus("sending");
    setMessage("");

    const regionVal = String(data.get("region") ?? "").trim();
    const regionLabel = REGION_OPTIONS.find((r) => r.id === regionVal)?.label ?? (regionVal || "Nav norādīts");
    const areaVal = String(data.get("area") ?? "").trim();
    const materialVal = String(data.get("material") ?? "").trim();
    const loadVal = String(data.get("loadType") ?? "").trim();
    const estMin = String(data.get("estimateMin") ?? "").trim();
    const estMax = String(data.get("estimateMax") ?? "").trim();
    const estSummary = String(data.get("estimateSummary") ?? "").trim();
    const notesVal = String(data.get("notes") ?? "").trim();

    try {
      const response = await fetch("https://formsubmit.co/ajax/zanis.peiners@gmail.com", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Jauns tāmes pieprasījums (BruģēšanasCena.lv) — ${regionLabel}${areaVal ? `, ${areaVal} m²` : ""}`,
          _template: "table",
          _captcha: "false",
          _replyto: email,
          Vārds: name,
          Tālrunis: phone,
          "E-pasts": email,
          Reģions: regionLabel,
          "Platība (m²)": areaVal || "Nav norādīta",
          Materiāls: materialVal || "Nav norādīts",
          Slodze: loadVal || "Nav norādīta",
          "Aprēķinātā cena (bez PVN)": estMin && estMax ? `${estMin}–${estMax} €` : "Nav aprēķināta",
          "Kalkulatora kopsavilkums": estSummary || "—",
          Piezīmes: notesVal || "—",
          Avots: source,
          Lapa: typeof window !== "undefined" ? window.location.href : "https://brugesanascena.lv/kontakti/",
        }),
      });
      const json = (await response.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
      if (!response.ok || json.success === "false" || json.success === false) {
        setStatus("err");
        setMessage(
          "Pieprasījumu neizdevās nosūtīt automātiski. Lūdzu, mēģiniet vēlreiz vai rakstiet tieši uz zanis.peiners@gmail.com.",
        );
        return;
      }
      setStatus("ok");
      setMessage("Paldies! Jūsu tāmes pieprasījums ir saņemts. Sazināsimies ar jums tuvākajā laikā.");
      form.reset();
    } catch {
      setStatus("err");
      setMessage(
        "Savienojums neizdevās. Lūdzu, mēģiniet vēlreiz vai rakstiet tieši uz zanis.peiners@gmail.com.",
      );
    }
  }

  const estimateLabel =
    prefill.min && prefill.max ? formatRange(Number(prefill.min), Number(prefill.max)) : "";

  return (
    <form className="card" id="tame" onSubmit={onSubmit} noValidate>
      <h2>Tāmes pieprasījums</h2>
      <p className="note">
        Aizpildiet formu, un mēs nodosim pieprasījumu pārbaudītiem bruģētājiem. Pakalpojums ir bez maksas.
      </p>

      {prefill.summary || estimateLabel ? (
        <p className="alert alert-ok" style={{ marginTop: 12 }}>
          Kalkulatora kopsavilkums: {prefill.summary || estimateLabel}
        </p>
      ) : null}

      <div className="hp" aria-hidden="true">
        <label htmlFor="company">Uzņēmums</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field" style={{ marginTop: 14 }}>
        <label htmlFor="name">Vārds</label>
        <input id="name" name="name" required minLength={2} maxLength={80} autoComplete="name" />
      </div>
      <div className="field" style={{ marginTop: 12 }}>
        <label htmlFor="phone">Tālrunis</label>
        <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="2XXXXXXX" />
      </div>
      <div className="field" style={{ marginTop: 12 }}>
        <label htmlFor="email">E-pasts (nav obligāts)</label>
        <input id="email" name="email" type="email" autoComplete="email" />
      </div>
      <div className="field" style={{ marginTop: 12 }}>
        <label htmlFor="region-form">Reģions</label>
        <select id="region-form" name="region" required defaultValue={prefill.region || "riga"} key={prefill.region || "riga"}>
          {REGION_OPTIONS.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      <div className="field" style={{ marginTop: 12 }}>
        <label htmlFor="area-form">Platība, m²</label>
        <input id="area-form" name="area" type="number" min={1} max={5000} defaultValue={prefill.area} key={`area-${prefill.area}`} />
      </div>

      <input type="hidden" name="material" value={prefill.material ?? ""} />
      <input type="hidden" name="loadType" value={prefill.load ?? ""} />
      <input type="hidden" name="estimateMin" value={prefill.min ?? ""} />
      <input type="hidden" name="estimateMax" value={prefill.max ?? ""} />
      <input type="hidden" name="estimateSummary" value={prefill.summary ?? ""} />

      <div className="field" style={{ marginTop: 12 }}>
        <label htmlFor="notes">Piezīmes par objektu</label>
        <textarea
          id="notes"
          name="notes"
          maxLength={1200}
          placeholder="Piemēram, piebrauktuve, vecais segums, vēlamais bruģa veids"
        />
      </div>

      <label className="check">
        <input type="checkbox" name="consent" required />
        <span>Piekrītu, ka mani dati tiks izmantoti tikai šī tāmes pieprasījuma apstrādei.</span>
      </label>

      <button className="btn btn-primary" type="submit" disabled={status === "sending"} style={{ width: "100%" }}>
        {status === "sending" ? "Nosūta…" : "Nosūtīt tāmes pieprasījumu"}
      </button>

      {message ? (
        <p className={`alert ${status === "ok" ? "alert-ok" : "alert-err"}`} style={{ marginTop: 12 }} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
