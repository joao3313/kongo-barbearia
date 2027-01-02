import React, { useState } from "react";
import { MessageCircle, Copy, CheckCircle2, Sparkles, Trophy, Target } from "lucide-react";

export default function AlavancarBarbearia({ section, bookings, clientsCRM, services, barberInfo, formatCurrency, showToast }) {
  const [daysLimit, setDaysLimit] = useState(25);
  const [comboDiscount, setComboDiscount] = useState(15);
  const [dailyGoal, setDailyGoal] = useState(() => {
    try { return Number(localStorage.getItem("kongo_daily_goal_v1") || "600"); } catch { return 600; }
  });
  const [invitedIds, setInvitedIds] = useState([]);

  const cleanPhone = (p) => String(p || "").replace(/\D/g, "");
  const openWA = (phone, msg) => {
    const num = cleanPhone(phone) || cleanPhone(barberInfo?.whatsappNumber) || "5511981155647";
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };
  const copyText = (txt) => {
    navigator.clipboard?.writeText(txt);
    showToast("Texto copiado!");
  };

  if (section === "alavancar_reativar") {
    const now = Date.now();
    const list = (clientsCRM || []).filter((c) => {
      if (!c.lastVisit) return true;
      const diffDays = Math.floor((now - new Date(c.lastVisit).getTime()) / 86400000);
      return diffDays >= Number(daysLimit || 25);
    });
    return (
      <div className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div><h2 className="text-base font-black text-zinc-950">1. Reativar Clientes Ausentes</h2><p className="text-zinc-500">Chame clientes que não aparecem há mais de {daysLimit} dias.</p></div>
          <label className="font-bold flex items-center gap-2">Dias sem visitar: <input type="number" min="7" max="180" value={daysLimit} onChange={(e) => setDaysLimit(e.target.value)} className="w-16 px-2 py-1 rounded-lg border font-black text-center" /></label>
        </div>
        <div className="space-y-2">
          {list.length === 0 && <p className="text-zinc-500">Nenhum cliente ausente acima desse prazo no momento.</p>}
          {list.map((c, i) => {
            const msg = `Fala ${c.name || "parceiro"}! Sentimos sua falta na ${barberInfo?.name || "Kongo Barbearia"}. Bora garantir o visual essa semana?`;
            return (
              <div key={c.id || i} className="p-3 rounded-xl border bg-zinc-50 flex flex-wrap items-center justify-between gap-2">
                <div><strong>{c.name || "Cliente"}</strong> <span className="text-zinc-500">• {c.phone || "Sem telefone"}</span></div>
                <button type="button" onClick={() => openWA(c.phone, msg)} className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-extrabold inline-flex items-center gap-1.5 cursor-pointer"><MessageCircle className="w-3.5 h-3.5" /> Chamar no WhatsApp</button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (section === "alavancar_horarios") {
    const activeCount = (bookings || []).filter((b) => b.status !== "cancelado").length;
    const freeSlots = Math.max(0, 12 - activeCount);
    const promoText = `🔥 ${barberInfo?.name || "Kongo Barbearia"}: Temos ${freeSlots} horários disponíveis hoje! Garanta seu corte ou barba antes de lotar.`;
    return (
      <div className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-4 text-xs">
        <h2 className="text-base font-black text-zinc-950">2. Preencher Horários Vagos</h2>
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
          <p className="font-extrabold text-zinc-900">Estimativa de vagas livres hoje: {freeSlots} horários</p>
          <p className="p-3 rounded-xl bg-white border text-zinc-700">{promoText}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button type="button" onClick={() => copyText(promoText)} className="px-3 py-1.5 rounded-xl bg-zinc-950 text-amber-400 font-extrabold inline-flex items-center gap-1.5 cursor-pointer"><Copy className="w-3.5 h-3.5" /> Copiar para Stories / WhatsApp</button>
            <button type="button" onClick={() => openWA("", promoText)} className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-extrabold inline-flex items-center gap-1.5 cursor-pointer"><MessageCircle className="w-3.5 h-3.5" /> Enviar no WhatsApp</button>
          </div>
        </div>
      </div>
    );
  }

  if (section === "alavancar_combos") {
    const sampleNames = (services || []).slice(0, 2).map((s) => s.name).join(" + ") || "Corte + Barba";
    const comboMsg = `💈 Combo especial ${barberInfo?.name || "Kongo Barbearia"}: ${sampleNames} com ${comboDiscount}% de desconto no seu próximo horário!`;
    return (
      <div className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div><h2 className="text-base font-black text-zinc-950 flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-amber-500" /> 3. Combos & Upsell</h2><p className="text-zinc-500">Aumente o ticket médio oferecendo combos com vantagem.</p></div>
          <label className="font-bold flex items-center gap-2">Desconto (%): <input type="number" min="5" max="50" value={comboDiscount} onChange={(e) => setComboDiscount(e.target.value)} className="w-16 px-2 py-1 rounded-lg border font-black text-center" /></label>
        </div>
        <div className="p-4 rounded-xl bg-zinc-50 border space-y-2">
          <p className="font-extrabold text-zinc-900">Oferta sugerida: {sampleNames}</p>
          <p className="p-3 rounded-xl bg-white border text-zinc-700">{comboMsg}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => copyText(comboMsg)} className="px-3 py-1.5 rounded-xl bg-zinc-950 text-amber-400 font-extrabold inline-flex items-center gap-1.5 cursor-pointer"><Copy className="w-3.5 h-3.5" /> Copiar Oferta</button>
            <button type="button" onClick={() => openWA("", comboMsg)} className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-extrabold inline-flex items-center gap-1.5 cursor-pointer"><MessageCircle className="w-3.5 h-3.5" /> Enviar no WhatsApp</button>
          </div>
        </div>
      </div>
    );
  }

  if (section === "alavancar_vip") {
    const doneList = (bookings || []).filter((b) => b.status === "concluido");
    const topClients = [...(clientsCRM || [])].sort((a, b) => Number(b.totalSpent || 0) - Number(a.totalSpent || 0)).slice(0, 5);
    return (
      <div className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-4 text-xs">
        <h2 className="text-base font-black text-zinc-950 flex items-center gap-1.5"><Trophy className="w-4 h-4 text-amber-500" /> 4. Avaliações & Ranking VIP</h2>
        <div className="space-y-2">
          <p className="font-extrabold text-zinc-800">Convidar clientes concluídos para avaliar:</p>
          {doneList.length === 0 && <p className="text-zinc-500">Nenhum atendimento concluído ainda.</p>}
          {doneList.map((b, i) => {
            const id = b.id || String(i);
            const sent = invitedIds.includes(id);
            const txt = `Valeu pela preferência, ${b.clientName || "cliente"}! Como ficou o atendimento na ${barberInfo?.name || "Kongo Barbearia"}? Deixe sua avaliação!`;
            return (
              <div key={id} className="p-3 rounded-xl border bg-zinc-50 flex flex-wrap items-center justify-between gap-2">
                <div><strong>{b.clientName || "Cliente"}</strong> <span className="text-zinc-500">• {b.serviceName || "Serviço"}</span></div>
                <button type="button" onClick={() => { setInvitedIds((p) => [...p, id]); openWA(b.clientPhone, txt); }} className={"px-3 py-1.5 rounded-xl font-extrabold inline-flex items-center gap-1.5 cursor-pointer " + (sent ? "bg-emerald-100 text-emerald-800" : "bg-zinc-950 text-amber-400")}>
                  <CheckCircle2 className="w-3.5 h-3.5" /> {sent ? "Convite Enviado" : "Pedir Avaliação"}
                </button>
              </div>
            );
          })}
        </div>
        <div className="space-y-1.5 pt-2 border-t">
          <p className="font-extrabold text-zinc-800">Top Clientes VIP:</p>
          {topClients.map((c, idx) => (
            <div key={c.id || idx} className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between">
              <span>#{idx + 1} <strong>{c.name || "Cliente"}</strong> ({c.visits || 1} visitas)</span>
              <strong className="text-amber-700">{formatCurrency(c.totalSpent || 0)}</strong>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === "alavancar_metas") {
    const active = (bookings || []).filter((b) => b.status !== "cancelado");
    const revenue = active.reduce((acc, b) => acc + Number(b.totalPrice || 0), 0);
    const ticket = active.length ? revenue / active.length : 0;
    const pct = Math.min(100, Math.round((revenue / Math.max(1, Number(dailyGoal) || 600)) * 100));
    return (
      <div className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-black text-zinc-950 flex items-center gap-1.5"><Target className="w-4 h-4 text-amber-500" /> 5. Metas & Ocupação</h2>
          <label className="font-bold flex items-center gap-2">Meta Diária (R$): <input type="number" min="50" value={dailyGoal} onChange={(e) => { const v = Number(e.target.value) || 600; setDailyGoal(v); try { localStorage.setItem("kongo_daily_goal_v1", String(v)); } catch {} }} className="w-24 px-2 py-1 rounded-lg border font-black text-right" /></label>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-zinc-50 border"><p className="text-zinc-500 font-bold">Faturamento Atual</p><p className="text-lg font-black mt-0.5">{formatCurrency(revenue)}</p></div>
          <div className="p-3.5 rounded-xl bg-zinc-50 border"><p className="text-zinc-500 font-bold">Ticket Médio</p><p className="text-lg font-black text-amber-600 mt-0.5">{formatCurrency(ticket)}</p></div>
          <div className="p-3.5 rounded-xl bg-zinc-50 border"><p className="text-zinc-500 font-bold">Atingimento da Meta</p><p className="text-lg font-black text-emerald-600 mt-0.5">{pct}%</p></div>
        </div>
        <div className="w-full h-3 rounded-full bg-zinc-100 overflow-hidden border">
          <div className="h-full bg-gradient-to-r from-amber-400 to-emerald-500 transition-all" style={{ width: pct + "%" }} />
        </div>
      </div>
    );
  }

  return null;
}
