import React, { useState, useMemo } from "react";
import { Wallet, ArrowUpRight, ArrowDownRight, CheckCircle2, Copy, MessageCircle, Plus, Trash2 } from "lucide-react";

export default function CaixaAutomatizado({ bookings, services, barberInfo, formatCurrency, showToast }) {
  const [commissionPct, setCommissionPct] = useState(() => {
    try { return Number(localStorage.getItem("kongo_comm_pct_v1") || "50"); } catch { return 50; }
  });
  const [expenses, setExpenses] = useState(() => {
    try { return JSON.parse(localStorage.getItem("kongo_cash_expenses_v1") || "[]"); } catch { return []; }
  });
  const [expDesc, setExpDesc] = useState("");
  const [expVal, setExpVal] = useState("");
  const [expMethod, setExpMethod] = useState("PIX");

  const saveExpenses = (next) => {
    setExpenses(next);
    try { localStorage.setItem("kongo_cash_expenses_v1", JSON.stringify(next)); } catch {}
  };

  const priceMap = useMemo(() => {
    const m = {};
    (services || []).forEach((s) => { if (s?.name) m[s.name.toLowerCase()] = Number(s.price || 0); });
    return m;
  }, [services]);

  const autoEntries = useMemo(() => {
    return (bookings || [])
      .filter((b) => b.status === "concluido")
      .map((b, idx) => {
        const rawPrice = Number(b.totalPrice ?? b.price ?? priceMap[String(b.serviceName || "").toLowerCase()] ?? 45);
        const comm = (rawPrice * (Number(commissionPct) || 0)) / 100;
        return {
          id: b.id || "auto-" + idx,
          client: b.clientName || "Cliente",
          service: b.serviceName || "Atendimento",
          method: b.paymentMethod || "PIX",
          gross: rawPrice,
          commission: comm,
          netShop: rawPrice - comm
        };
      });
  }, [bookings, priceMap, commissionPct]);

  const totalGross = autoEntries.reduce((a, x) => a + x.gross, 0);
  const totalComm = autoEntries.reduce((a, x) => a + x.commission, 0);
  const totalOut = expenses.reduce((a, x) => a + Number(x.amount || 0), 0);
  const netBalance = totalGross - totalOut;

  const summaryText = `Fechamento de Caixa • ${barberInfo?.name || "Kongo Barbearia"}\n` +
    `Entradas concluídas (${autoEntries.length}): ${formatCurrency(totalGross)}\n` +
    `Comissões (${commissionPct}%): ${formatCurrency(totalComm)}\n` +
    `Saídas/Despesas: ${formatCurrency(totalOut)}\n` +
    `Saldo Líquido: ${formatCurrency(netBalance)}`;

  const addExpense = (e) => {
    e.preventDefault();
    if (!expDesc.trim() || !expVal) return;
    saveExpenses([{ id: "exp-" + Date.now(), desc: expDesc.trim(), amount: Number(expVal) || 0, method: expMethod }, ...expenses]);
    setExpDesc(""); setExpVal(""); showToast("Saída registrada no caixa!");
  };

  const openWA = () => {
    const num = String(barberInfo?.whatsappNumber || "5511981155647").replace(/\D/g, "");
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(summaryText)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-black text-zinc-950 flex items-center gap-2"><Wallet className="w-4 h-4 text-amber-500" /> Caixa Automatizado & Comissões</h2>
            <p className="font-bold text-amber-600">Entradas automáticas dos atendimentos concluídos, cálculo de comissão e fechamento rápido.</p>
          </div>
          <label className="font-bold flex items-center gap-2">Comissão (%): <input type="number" min="0" max="100" value={commissionPct} onChange={(e) => { const v = Number(e.target.value) || 0; setCommissionPct(v); try { localStorage.setItem("kongo_comm_pct_v1", String(v)); } catch {} }} className="w-16 px-2 py-1 rounded-lg border font-black text-center" /></label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200"><p className="text-emerald-800 font-bold flex items-center gap-1"><ArrowUpRight className="w-3.5 h-3.5" /> Entradas Concluídas</p><p className="text-lg font-black text-emerald-700 mt-0.5">{formatCurrency(totalGross)}</p></div>
          <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200"><p className="text-amber-800 font-bold">Comissões ({commissionPct}%)</p><p className="text-lg font-black text-amber-700 mt-0.5">{formatCurrency(totalComm)}</p></div>
          <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200"><p className="text-rose-800 font-bold flex items-center gap-1"><ArrowDownRight className="w-3.5 h-3.5" /> Saídas / Despesas</p><p className="text-lg font-black text-rose-700 mt-0.5">{formatCurrency(totalOut)}</p></div>
          <div className="p-3.5 rounded-xl bg-zinc-950 text-white"><p className="text-zinc-400 font-bold">Saldo Líquido</p><p className="text-lg font-black text-amber-400 mt-0.5">{formatCurrency(netBalance)}</p></div>
        </div>

        <form onSubmit={addExpense} className="grid grid-cols-1 sm:grid-cols-4 gap-2 bg-zinc-50 p-3 rounded-xl border">
          <input type="text" placeholder="Registrar saída / despesa (ex: Pomada)" value={expDesc} onChange={(e) => setExpDesc(e.target.value)} className="sm:col-span-2 px-3 py-2 rounded-xl border bg-white text-xs" required />
          <input type="number" step="0.01" min="0.01" placeholder="Valor (R$)" value={expVal} onChange={(e) => setExpVal(e.target.value)} className="px-3 py-2 rounded-xl border bg-white text-xs font-black" required />
          <button type="submit" className="px-3 py-2 rounded-xl bg-zinc-950 text-amber-400 font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer"><Plus className="w-3.5 h-3.5" /> Lançar Saída</button>
        </form>

        <div className="space-y-1.5">
          <p className="font-extrabold text-zinc-800 flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Lançamentos Automáticos ({autoEntries.length}):</p>
          {autoEntries.length === 0 && <p className="text-zinc-500">Marque algum agendamento como "concluido" na Agenda para gerar entrada automática aqui.</p>}
          {autoEntries.map((x) => (
            <div key={x.id} className="p-2.5 rounded-xl bg-zinc-50 border flex flex-wrap items-center justify-between gap-2">
              <span><strong>{x.client}</strong> • {x.service} <span className="text-zinc-500">({x.method})</span></span>
              <span className="font-bold text-emerald-700">+{formatCurrency(x.gross)} <span className="text-zinc-500 font-normal">(Comissão: {formatCurrency(x.commission)})</span></span>
            </div>
          ))}
        </div>

        {expenses.length > 0 && (
          <div className="space-y-1.5 pt-2 border-t">
            <p className="font-extrabold text-rose-700">Saídas Manuais:</p>
            {expenses.map((ex) => (
              <div key={ex.id} className="p-2.5 rounded-xl bg-rose-50/50 border border-rose-200 flex items-center justify-between">
                <span>{ex.desc} <span className="text-zinc-500">({ex.method})</span></span>
                <div className="flex items-center gap-2"><strong className="text-rose-700">-{formatCurrency(ex.amount)}</strong><button type="button" onClick={() => saveExpenses(expenses.filter((i) => i.id !== ex.id))} className="text-rose-600 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button></div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-2 border-t">
          <button type="button" onClick={() => { navigator.clipboard?.writeText(summaryText); showToast("Fechamento copiado!"); }} className="px-3.5 py-2 rounded-xl bg-zinc-950 text-amber-400 font-extrabold inline-flex items-center gap-1.5 cursor-pointer"><Copy className="w-3.5 h-3.5" /> Copiar Fechamento</button>
          <button type="button" onClick={openWA} className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-extrabold inline-flex items-center gap-1.5 cursor-pointer"><MessageCircle className="w-3.5 h-3.5" /> Enviar Fechamento no WhatsApp</button>
        </div>
      </div>
    </div>
  );
}
