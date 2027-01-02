import React, { useState } from "react";
import { Megaphone, Copy, Calculator, Link2, Plus, Trash2, MapPin, Target, ExternalLink } from "lucide-react";

const DEFAULT_ADS = [
  {
    id: "ad-1",
    name: "Corte + Barba • Bairro",
    channel: "Instagram / WhatsApp (Meta Ads)",
    objective: "Agendamento no WhatsApp",
    radiusKm: 3,
    budgetDay: 25,
    status: "Ativa",
    copy: "💈 Tá precisando alinhar o corte e a barba? Vagas abertas hoje na Kongo Barbearia! Agende agora pelo WhatsApp e garanta seu horário."
  }
];

export default function TrafegoPago({ barberInfo, formatCurrency, showToast }) {
  const [campaigns, setCampaigns] = useState(() => {
    try { return JSON.parse(localStorage.getItem("kongo_ads_v1") || "null") || DEFAULT_ADS; } catch { return DEFAULT_ADS; }
  });
  const [campName, setCampName] = useState("");
  const [channel, setChannel] = useState("Instagram / WhatsApp (Meta Ads)");
  const [objective, setObjective] = useState("Agendamento no WhatsApp");
  const [radiusKm, setRadiusKm] = useState("3");
  const [budgetDay, setBudgetDay] = useState("20");
  const [customCopy, setCustomCopy] = useState("");

  const [daysRun, setDaysRun] = useState("15");
  const [avgTicket, setAvgTicket] = useState("55");
  const [convRate, setConvRate] = useState("8");

  const [utmSource, setUtmSource] = useState("instagram");
  const [utmCampaign, setUtmCampaign] = useState("corte_barba_local");

  const saveCamps = (next) => {
    setCampaigns(next);
    try { localStorage.setItem("kongo_ads_v1", JSON.stringify(next)); } catch {}
  };

  const copyText = (txt) => {
    navigator.clipboard?.writeText(txt);
    showToast("Copiado para a área de transferência!");
  };

  const handleAddCampaign = (e) => {
    e.preventDefault();
    if (!campName.trim()) return;
    const text = customCopy.trim() || `🔥 ${barberInfo?.name || "Kongo Barbearia"}: ${objective} em até ${radiusKm} km! Horários disponíveis essa semana, chame no WhatsApp.`;
    saveCamps([{
      id: "ad-" + Date.now(),
      name: campName.trim(),
      channel,
      objective,
      radiusKm: Math.max(1, Number(radiusKm) || 3),
      budgetDay: Math.max(5, Number(budgetDay) || 20),
      status: "Ativa",
      copy: text
    }, ...campaigns]);
    setCampName("");
    setCustomCopy("");
    showToast("Campanha salva!");
  };

  const totalInvestment = campaigns.reduce((acc, c) => acc + Number(c.budgetDay || 0), 0) * Math.max(1, Number(daysRun) || 1);
  const estClicks = Math.round(totalInvestment * 1.4);
  const estBookings = Math.max(0, Math.round(estClicks * ((Number(convRate) || 0) / 100)));
  const estRevenue = estBookings * (Number(avgTicket) || 0);
  const roas = totalInvestment > 0 ? (estRevenue / totalInvestment).toFixed(2) : "0.00";
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://kongo-barbearia.vercel.app";
  const utmLink = `${baseUrl}/?utm_source=${encodeURIComponent(utmSource || "meta")}&utm_medium=paid_social&utm_campaign=${encodeURIComponent(utmCampaign || "local")}`;

  return (
    <div className="space-y-4 text-xs">
      <div className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-black text-zinc-950 flex items-center gap-2"><Megaphone className="w-4 h-4 text-amber-500" /> Planejador de Campanhas Pagas</h2>
            <p className="text-zinc-500">Defina canal, objetivo, raio geográfico (km), orçamento diário e copy para veicular seus anúncios.</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-extrabold">{campaigns.length} campanha(s)</span>
        </div>

        <form onSubmit={handleAddCampaign} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 bg-zinc-50 p-3.5 rounded-xl border">
          <div className="space-y-1">
            <label className="font-bold text-zinc-600">Nome da campanha</label>
            <input type="text" placeholder="Ex: Corte + Barba Bairro" value={campName} onChange={(e) => setCampName(e.target.value)} className="w-full px-3 py-2 rounded-xl border bg-white text-xs" required />
          </div>
          <div className="space-y-1">
            <label className="font-bold text-zinc-600">Canal de veiculação</label>
            <select value={channel} onChange={(e) => setChannel(e.target.value)} className="w-full px-3 py-2 rounded-xl border bg-white text-xs font-bold">
              <option>Instagram / WhatsApp (Meta Ads)</option>
              <option>Facebook Ads Local (Meta Ads)</option>
              <option>Google Ads Pesquisa / Maps</option>
              <option>TikTok Ads Local</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="font-bold text-zinc-600">Objetivo / Público</label>
            <select value={objective} onChange={(e) => setObjective(e.target.value)} className="w-full px-3 py-2 rounded-xl border bg-white text-xs font-bold">
              <option>Agendamento no WhatsApp</option>
              <option>Agendamento no Site</option>
              <option>Promoção Terça a Quinta</option>
              <option>Plano Mensal / Assinatura VIP</option>
              <option>Primeiro Corte com Desconto</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="font-bold text-zinc-600">Raio (km)</label>
              <input type="number" min="1" max="50" value={radiusKm} onChange={(e) => setRadiusKm(e.target.value)} className="w-full px-2.5 py-2 rounded-xl border bg-white text-xs font-black" required />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-zinc-600">R$/dia</label>
              <input type="number" min="5" value={budgetDay} onChange={(e) => setBudgetDay(e.target.value)} className="w-full px-2.5 py-2 rounded-xl border bg-white text-xs font-black" required />
            </div>
          </div>
          <input type="text" placeholder="Texto/Copy do anúncio (deixe vazio para gerar automático)" value={customCopy} onChange={(e) => setCustomCopy(e.target.value)} className="sm:col-span-2 lg:col-span-3 px-3 py-2 rounded-xl border bg-white text-xs" />
          <button type="submit" className="px-4 py-2 rounded-xl bg-zinc-950 text-amber-400 font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"><Plus className="w-3.5 h-3.5" /> Criar Campanha</button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1">
            <p className="font-black text-zinc-900">📱 Meta Ads (Instagram / WhatsApp)</p>
            <p className="text-zinc-600">Ideal para Reels e Stories num raio de 2–5 km chamando direto para o WhatsApp.</p>
          </div>
          <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1">
            <p className="font-black text-zinc-900">🔍 Google Ads Pesquisa / Maps</p>
            <p className="text-zinc-600">Captura quem pesquisa "barbearia perto de mim" ou "corte degradê" na hora.</p>
          </div>
          <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1">
            <p className="font-black text-zinc-900">🎬 TikTok Ads Local</p>
            <p className="text-zinc-600">Vídeos curtos de antes/depois e acabamento na navalha para o público jovem local.</p>
          </div>
        </div>

        <div className="space-y-2.5">
          {campaigns.map((c) => (
            <div key={c.id} className="p-3.5 rounded-xl border border-zinc-200 bg-zinc-50 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <strong className="text-sm text-zinc-950">{c.name}</strong>
                    <span className="px-2 py-0.5 rounded-md bg-zinc-200 text-zinc-800 font-bold text-[11px]">{c.channel}</span>
                    <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-bold text-[11px] inline-flex items-center gap-1"><Target className="w-3 h-3" /> {c.objective || "Agendamento no WhatsApp"}</span>
                    <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-900 font-bold text-[11px] inline-flex items-center gap-1"><MapPin className="w-3 h-3" /> Raio {c.radiusKm || 3} km</span>
                    <strong className="text-zinc-900">{formatCurrency(c.budgetDay)}/dia</strong>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => saveCamps(campaigns.map((x) => x.id === c.id ? { ...x, status: x.status === "Ativa" ? "Pausada" : "Ativa" } : x))} className={"px-2.5 py-1 rounded-lg font-extrabold text-[11px] cursor-pointer " + (c.status === "Ativa" ? "bg-emerald-100 text-emerald-800" : "bg-zinc-200 text-zinc-700")}>{c.status}</button>
                  <button type="button" onClick={() => copyText(c.copy)} className="px-2.5 py-1 rounded-lg bg-zinc-950 text-amber-400 font-bold inline-flex items-center gap-1 cursor-pointer"><Copy className="w-3 h-3" /> Copiar Copy</button>
                  <button type="button" onClick={() => saveCamps(campaigns.filter((x) => x.id !== c.id))} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
              <p className="p-2.5 rounded-lg bg-white border text-zinc-700">{c.copy}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-3">
          <h3 className="text-sm font-black text-zinc-950 flex items-center gap-1.5"><Calculator className="w-4 h-4 text-amber-500" /> Calculadora de ROI & Retorno</h3>
          <div className="grid grid-cols-3 gap-2">
            <label className="space-y-1 font-bold text-zinc-600">Dias rodando<input type="number" min="1" value={daysRun} onChange={(e) => setDaysRun(e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg border text-zinc-950 font-black" /></label>
            <label className="space-y-1 font-bold text-zinc-600">Ticket médio (R$)<input type="number" min="10" value={avgTicket} onChange={(e) => setAvgTicket(e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg border text-zinc-950 font-black" /></label>
            <label className="space-y-1 font-bold text-zinc-600">Conversão (%)<input type="number" min="1" max="100" value={convRate} onChange={(e) => setConvRate(e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg border text-zinc-950 font-black" /></label>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="p-3 rounded-xl bg-zinc-50 border"><p className="text-zinc-500">Investimento</p><strong className="text-sm">{formatCurrency(totalInvestment)}</strong></div>
            <div className="p-3 rounded-xl bg-zinc-50 border"><p className="text-zinc-500">Retorno Est.</p><strong className="text-sm text-emerald-600">{formatCurrency(estRevenue)}</strong></div>
            <div className="p-3 rounded-xl bg-zinc-50 border"><p className="text-zinc-500">ROAS Est.</p><strong className="text-sm text-amber-600">{roas}x</strong></div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-3">
          <h3 className="text-sm font-black text-zinc-950 flex items-center gap-1.5"><Link2 className="w-4 h-4 text-amber-500" /> Gerador de Link Rastreável (UTM)</h3>
          <div className="grid grid-cols-2 gap-2">
            <input type="text" placeholder="Origem (ex: instagram)" value={utmSource} onChange={(e) => setUtmSource(e.target.value)} className="px-3 py-2 rounded-xl border text-xs" />
            <input type="text" placeholder="Campanha (ex: corte_local)" value={utmCampaign} onChange={(e) => setUtmCampaign(e.target.value)} className="px-3 py-2 rounded-xl border text-xs" />
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-50 border break-all text-[11px] text-zinc-700">{utmLink}</div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => copyText(utmLink)} className="px-3 py-1.5 rounded-xl bg-zinc-950 text-amber-400 font-extrabold inline-flex items-center gap-1.5 cursor-pointer"><Copy className="w-3.5 h-3.5" /> Copiar Link UTM</button>
            <a href="https://adsmanager.facebook.com" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-xl border border-zinc-300 bg-zinc-50 text-zinc-800 font-extrabold inline-flex items-center gap-1"><ExternalLink className="w-3.5 h-3.5" /> Abrir Meta Ads</a>
          </div>
        </div>
      </div>
    </div>
  );
}
