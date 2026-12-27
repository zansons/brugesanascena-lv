"use client";

import { useMemo, useState } from "react";
import {
  AREA_MAX,
  AREA_MIN,
  BORDER_MAX,
  BORDER_MIN,
  DEFAULT_INPUT,
  LOAD_OPTIONS,
  MATERIAL_OPTIONS,
  REGION_OPTIONS,
  calculate,
  formatEuro,
  formatRange,
  type CalculatorInput,
} from "@/lib/calculator";

const STORAGE_KEY = "brugesana-tame";

export function Calculator({ compact = false }: { compact?: boolean }) {
  const [input, setInput] = useState<CalculatorInput>(DEFAULT_INPUT);
  const result = useMemo(() => calculate(input), [input]);

  function update<K extends keyof CalculatorInput>(key: K, value: CalculatorInput[K]) {
    setInput((current) => ({ ...current, [key]: value }));
  }

  function requestQuotes() {
    const payload = { input, result, savedAt: new Date().toISOString() };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    const params = new URLSearchParams({
      area: String(input.area),
      load: input.load,
      material: input.material,
      border: String(input.borderM),
      region: input.region,
      min: String(result.min),
      max: String(result.max),
    });
    window.location.href = `/kontakti?${params.toString()}#tame`;
  }

  return (
    <section className="card calc" aria-labelledby="kalkulators-virsraksts">
      <div>
        <p className="kicker">Bruģēšanas kalkulators</p>
        <h2 id="kalkulators-virsraksts">Aprēķiniet aptuveno cenu</h2>
        <p className="note">
          Rezultāts parādās uzreiz, pirms kontaktinformācijas norādīšanas. Cenas ir aptuvenas tirgus cenas bez PVN.
        </p>
      </div>

      <div className="calc-grid">
        <div>
          <div className="field">
            <label htmlFor="area">Platība, m²</label>
            <div className="range-row">
              <input
                id="area-slider"
                type="range"
                min={AREA_MIN}
                max={AREA_MAX}
                value={input.area}
                onChange={(event) => update("area", Number(event.target.value))}
                aria-label="Platības slīdnis"
              />
              <input
                id="area"
                type="number"
                min={AREA_MIN}
                max={AREA_MAX}
                value={input.area}
                onChange={(event) => update("area", Number(event.target.value))}
              />
            </div>
          </div>

          <fieldset className="field" style={{ marginTop: 16, border: 0 }}>
            <legend>Slodzes veids</legend>
            <div className="choice-grid">
              {LOAD_OPTIONS.map((option) => (
                <label className="choice" key={option.id}>
                  <input
                    type="radio"
                    name="load"
                    checked={input.load === option.id}
                    onChange={() => update("load", option.id)}
                  />
                  <span>
                    {option.label}
                    <small>{option.hint}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="field" style={{ marginTop: 16, border: 0 }}>
            <legend>Seguma veids</legend>
            <div className="choice-grid two">
              {MATERIAL_OPTIONS.map((option) => (
                <label className="choice" key={option.id}>
                  <input
                    type="radio"
                    name="material"
                    checked={input.material === option.id}
                    onChange={() => update("material", option.id)}
                  />
                  <span>
                    {option.label}
                    <small>{option.hint}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field" style={{ marginTop: 16 }}>
            <label htmlFor="border">Apmaļu garums, m</label>
            <div className="range-row">
              <input
                id="border-slider"
                type="range"
                min={BORDER_MIN}
                max={BORDER_MAX}
                value={input.borderM}
                onChange={(event) => update("borderM", Number(event.target.value))}
                aria-label="Apmaļu garuma slīdnis"
              />
              <input
                id="border"
                type="number"
                min={BORDER_MIN}
                max={BORDER_MAX}
                value={input.borderM}
                onChange={(event) => update("borderM", Number(event.target.value))}
              />
            </div>
          </div>

          <div className="field" style={{ marginTop: 16 }}>
            <label htmlFor="region">Reģions</label>
            <select
              id="region"
              value={input.region}
              onChange={(event) => update("region", event.target.value as CalculatorInput["region"])}
            >
              {REGION_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            <p className="note">Bāzes cenas ir vienādas visā Latvijā. Reģions palīdz nodot pieprasījumu vietējiem bruģētājiem. Vietējos grunts un ūdens apstākļus atzīmējiet papildu darbos.</p>
          </div>

          <fieldset className="field" style={{ marginTop: 16, border: 0 }}>
            <legend>Papildu darbi</legend>
            <label className="check">
              <input
                type="checkbox"
                checked={input.demolition}
                onChange={(event) => update("demolition", event.target.checked)}
              />
              <span>Vecā seguma demontāža un izvešana (+10–18 €/m²)</span>
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={input.drainage}
                onChange={(event) => update("drainage", event.target.checked)}
              />
              <span>Lietus ūdens notekas / trapu izbūve (+350–900 €)</span>
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={input.difficultSoil}
                onChange={(event) => update("difficultSoil", event.target.checked)}
              />
              <span>Sarežģīta vai mitra grunts: ģeotekstils un smilts (+6–12 €/m²)</span>
            </label>
          </fieldset>
        </div>

        <aside className="result" aria-live="polite">
          <p>Aptuvenā cena bez PVN</p>
          <p className="range">{formatRange(result.min, result.max)}</p>
          <p>
            Aptuveni {formatEuro(result.perM2Min)}–{formatEuro(result.perM2Max).replace(" €", "")} €/m²,
            ieskaitot izvēlētos papildu darbus.
          </p>
          <div className="breakdown">
            {result.lines.map((line) => (
              <div key={line.key}>
                <span>
                  {line.label}
                  {line.note ? <small>{line.note}</small> : null}
                </span>
                <strong>{formatRange(line.min, line.max)}</strong>
              </div>
            ))}
          </div>
          <p className="note" style={{ color: "#cfc6ba" }}>
            {result.summary}
          </p>
          <button className="btn btn-primary" type="button" onClick={requestQuotes} style={{ marginTop: 16, width: "100%" }}>
            Saņemt precīzas tāmes no bruģētājiem
          </button>
          {compact ? null : (
            <p className="note" style={{ color: "#cfc6ba", marginTop: 10 }}>
              Poga aizpilda tāmes formu ar šo aprēķinu. Galīgo cenu nosaka objekta apskate.
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}
