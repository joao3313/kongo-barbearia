import React, { useState } from "react";
import { Plus, Trash2, KeyRound, Eye, EyeOff } from "lucide-react";

const DEFAULTS = {
  "Categorias de Contas a pagar": ["Aluguel & Condomínio", "Energia & Água", "Produtos & Insumos", "Comissões", "Marketing"],
  "Categorias de Contas a receber": ["Serviços de Barbearia", "Venda de Produtos", "Planos de Assinatura", "Pacotes"],
  "Comissões por meta": ["Meta R$ 3.000 -> +5% bônus", "Meta R$ 5.000 -> +10% bônus"],
  "Formas de pagamento": ["PIX", "Cartão de Crédito", "Cartão de Débito", "Dinheiro", "Assinatura / Clube"],
  "Fornecedores": ["Kongo Grooming Distribuidora", "Cosméticos SP Atacado"],
  "Grupo de serviços": ["Cabelo", "Barba", "Combos", "Química", "Estética", "Acabamento"],
  "Grupo de produtos": ["Finalizadores & Pomadas", "Cuidados com a Barba", "Shampoos & Tratamento", "Acessórios"],
  "Grupo de assinaturas": ["Planos Mensais Corte", "Planos Corte + Barba", "Planos VIP / Diamante"],
  "Matriz de comissões": ["Corte 50% / Barba 50%", "Produtos 15%", "Assinaturas 40%"],
  "Modelos de contrato": ["Contrato Mensal Clube Kongo", "Termo de Uso Pacote de Serviços"],
  "Motivos de cancelamento": ["Imprevisto pessoal", "Reagendado para outra data", "Atraso", "Cliente não compareceu (No-show)"],
  "Perfis de acesso": ["Administrador (Acesso Total)", "Barbeiro (Agenda & Comissões)", "Recepção (Agenda & Caixa)"],
  "Origens de Cliente": ["Instagram", "Google Maps / Busca", "Indicação de Amigo", "Passou na frente da barbearia", "WhatsApp"]
};

const MODULES_LIST = ["agenda", "ordens", "clientes", "colaboradores", "financeiro", "produtos", "servicos", "relatorios"];

export default function BasicCadastros({ activeSub, onSelectSub, coupons, setCoupons, showToast }) {
  const [store, setStore] = useState(() => {
    try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem("kongo_basic_cadastros_v1") || "{}") }; } catch { return DEFAULTS; }
  });
  const [inputVal, setInputVal] = useState("");
  const [newRoleName, setNewRoleName] = useState("");
  const [cpCode, setCpCode] = useState("");
  const [cpPct, setCpPct] = useState("10");
  const [uName, setUName] = useState("");
  const [uLogin, setULogin] = useState("");
  const [uPassword, setUPassword] = useState("");
  const [uRole, setURole] = useState("Barbeiro (Agenda & Comissões)");
  const [editingUserId, setEditingUserId] = useState(null);
  const [editingPassword, setEditingPassword] = useState("");
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [accessUsers, setAccessUsers] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("kongo_access_users_v1") || "null");
      if (Array.isArray(saved) && saved.length > 0) return saved.map((u) => ({ ...u, password: u.password || "kongo2026" }));
      return [
        { id: "usr-1", name: "Admin Principal", login: "admin@kongo", password: localStorage.getItem("kongo_custom_admin_pass") || "kongo2026", role: "Administrador (Acesso Total)", active: true },
        { id: "usr-2", name: "Barbeiro Operacional", login: "barbeiro@kongo", password: "kongo2026", role: "Barbeiro (Agenda & Comissões)", active: true }
      ];
    } catch { return []; }
  });

  const [permsMap, setPermsMap] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("kongo_role_perms_v1") || "null") || {
        "Administrador (Acesso Total)": MODULES_LIST,
        "Barbeiro (Agenda & Comissões)": ["agenda", "clientes", "colaboradores"],
        "Recepção (Agenda & Caixa)": ["agenda", "ordens", "clientes", "financeiro"]
      };
    } catch { return {}; }
  });

  const allTabs = ["Descontos", ...Object.keys(DEFAULTS)];
  const currentTab = allTabs.includes(activeSub) ? activeSub : "Categorias de Contas a pagar";
  const saveStore = (next) => { setStore(next); try { localStorage.setItem("kongo_basic_cadastros_v1", JSON.stringify(next)); } catch {} };
  const saveUsers = (next) => {
    setAccessUsers(next);
    try {
      localStorage.setItem("kongo_access_users_v1", JSON.stringify(next));
      const adminEntry = next.find((item) => item.id === "usr-1" || String(item.login || "").toLowerCase().startsWith("admin"));
      if (adminEntry?.password) localStorage.setItem("kongo_custom_admin_pass", adminEntry.password);
    } catch {}
  };
  const togglePerm = (role, mod) => {
    const cur = permsMap[role] || [];
    const next = { ...permsMap, [role]: cur.includes(mod) ? cur.filter((m) => m !== mod) : [...cur, mod] };
    setPermsMap(next); try { localStorage.setItem("kongo_role_perms_v1", JSON.stringify(next)); } catch {}
    showToast("Permissão atualizada!");
  };
  const handleSaveUserPassword = (userId) => {
    const nextPass = editingPassword.trim();
    if (!nextPass) { showToast("Digite uma nova senha ou PIN."); return; }
    const target = accessUsers.find((item) => item.id === userId);
    saveUsers(accessUsers.map((item) => (item.id === userId ? { ...item, password: nextPass } : item)));
    setEditingUserId(null); setEditingPassword("");
    showToast("Senha atualizada para " + (target?.name || "usuário") + "!");
  };
  return (
    <div className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-3">
        <div><h2 className="text-base font-black text-zinc-950">{currentTab}</h2><p className="text-xs text-zinc-500">Gerencie os registros deste cadastro básico do sistema.</p></div>
        <select value={currentTab} onChange={(e) => onSelectSub(e.target.value)} className="px-3 py-1.5 rounded-xl border border-zinc-300 text-xs font-bold bg-zinc-50">
          {allTabs.map((k) => <option key={k} value={k}>{k}</option>)}
        </select>
      </div>
      {currentTab === "Perfis de acesso" ? (
        <div className="space-y-4 text-xs">
          <div className="p-4 rounded-xl border border-zinc-200 bg-zinc-50 space-y-2.5">
            <h3 className="text-sm font-black text-zinc-950">1. Adicionar Novo Perfil de Acesso</h3>
            <form onSubmit={(e) => {
              e.preventDefault(); const name = newRoleName.trim(); if (!name) return;
              const curList = store["Perfis de acesso"] || [];
              if (!curList.includes(name)) { saveStore({ ...store, "Perfis de acesso": [...curList, name] }); setURole(name); showToast("Perfil criado: " + name); }
              setNewRoleName("");
            }} className="flex gap-2">
              <input type="text" placeholder="Nome do novo perfil (ex: Gerente, Financeiro)" value={newRoleName} onChange={(e) => setNewRoleName(e.target.value)} className="flex-1 px-3 py-2 rounded-xl border bg-white text-xs" required />
              <button type="submit" className="px-4 py-2 rounded-xl bg-zinc-950 text-amber-400 font-extrabold inline-flex items-center gap-1 cursor-pointer"><Plus className="w-3.5 h-3.5" /> Criar Perfil</button>
            </form>
          </div>
          <div className="p-4 rounded-xl border border-amber-300 bg-amber-50/50 space-y-3">
            <h3 className="text-sm font-black text-zinc-950">2. Criar Novo Acesso de Usuário (Liberar / Negar)</h3>
            <form onSubmit={(e) => {
              e.preventDefault(); if (!uName.trim() || !uLogin.trim()) return;
              saveUsers([{ id: "usr-" + Date.now(), name: uName.trim(), login: uLogin.trim(), password: uPassword.trim() || "kongo2026", role: uRole, active: true }, ...accessUsers]);
              setUName(""); setULogin(""); setUPassword(""); showToast("Novo acesso e senha criados!");
            }} className="grid grid-cols-1 sm:grid-cols-5 gap-2">
              <input type="text" placeholder="Nome do usuário" value={uName} onChange={(e) => setUName(e.target.value)} className="px-3 py-2 rounded-xl border bg-white text-xs" required />
              <input type="text" placeholder="Login / e-mail / PIN" value={uLogin} onChange={(e) => setULogin(e.target.value)} className="px-3 py-2 rounded-xl border bg-white text-xs" required />
              <input type="password" placeholder="Senha / PIN (padrão: kongo2026)" value={uPassword} onChange={(e) => setUPassword(e.target.value)} className="px-3 py-2 rounded-xl border bg-white text-xs" />
              <select value={uRole} onChange={(e) => setURole(e.target.value)} className="px-3 py-2 rounded-xl border bg-white text-xs font-bold">{(store["Perfis de acesso"] || []).map((r, i) => <option key={i} value={r}>{r}</option>)}</select>
              <button type="submit" className="px-3 py-2 rounded-xl bg-zinc-950 text-amber-400 font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer"><Plus className="w-3.5 h-3.5" /> Criar Acesso</button>
            </form>
            <div className="space-y-2">
              {accessUsers.map((u) => {
                const isEditing = editingUserId === u.id; const isVisible = Boolean(visiblePasswords[u.id]);
                return (
                  <div key={u.id} className="p-3 rounded-xl bg-white border border-zinc-200 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-extrabold text-zinc-900">{u.name} <span className="text-zinc-500 font-normal">({u.login})</span></p>
                        <p className="text-[11px] text-zinc-600">Perfil: <strong>{u.role}</strong> • Senha/PIN: <strong className="font-mono text-zinc-900">{isVisible ? (u.password || "kongo2026") : "••••••"}</strong></p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button type="button" onClick={() => setVisiblePasswords((prev) => ({ ...prev, [u.id]: !prev[u.id] }))} className="px-2.5 py-1 rounded-lg border border-zinc-300 text-zinc-700 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer">{isVisible ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}{isVisible ? "Ocultar" : "Ver senha"}</button>
                        <button type="button" onClick={() => { if (isEditing) { setEditingUserId(null); setEditingPassword(""); } else { setEditingUserId(u.id); setEditingPassword(u.password || "kongo2026"); } }} className="px-2.5 py-1 rounded-lg bg-zinc-950 text-amber-400 font-extrabold text-[11px] inline-flex items-center gap-1 cursor-pointer"><KeyRound className="w-3 h-3" />{isEditing ? "Fechar" : "Alterar senha"}</button>
                        <button type="button" onClick={() => saveUsers(accessUsers.map((item) => item.id === u.id ? { ...item, active: !item.active } : item))} className={"px-2.5 py-1 rounded-lg font-extrabold text-[11px] cursor-pointer " + (u.active ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800")}>{u.active ? "Acesso Liberado" : "Acesso Negado"}</button>
                        <button type="button" onClick={() => saveUsers(accessUsers.filter((item) => item.id !== u.id))} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                    {isEditing && (
                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-100">
                        <input type="text" placeholder="Nova senha ou PIN" value={editingPassword} onChange={(e) => setEditingPassword(e.target.value)} className="flex-1 min-w-[180px] px-3 py-1.5 rounded-lg border border-zinc-300 text-xs bg-zinc-50" />
                        <button type="button" onClick={() => handleSaveUserPassword(u.id)} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-extrabold text-xs cursor-pointer">Salvar senha</button>
                        <button type="button" onClick={() => { setEditingUserId(null); setEditingPassword(""); }} className="px-3 py-1.5 rounded-lg bg-zinc-100 text-zinc-700 font-bold text-xs cursor-pointer">Cancelar</button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="space-y-2.5">
            <h3 className="text-sm font-black text-zinc-950">3. Permissões por Perfil</h3>
            {(store["Perfis de acesso"] || []).map((role, rIdx) => {
              const allowed = permsMap[role] || [];
              return (
                <div key={rIdx} className="p-3.5 rounded-xl border border-zinc-200 bg-zinc-50 space-y-2">
                  <div className="flex items-center justify-between"><strong className="text-sm">{role}</strong><button type="button" onClick={() => saveStore({ ...store, "Perfis de acesso": (store["Perfis de acesso"] || []).filter((_, i) => i !== rIdx) })} className="p-1 text-rose-600 hover:bg-rose-100 rounded cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button></div>
                  <div className="flex flex-wrap gap-1.5">{MODULES_LIST.map((mod) => { const on = allowed.includes(mod); return <button key={mod} type="button" onClick={() => togglePerm(role, mod)} className={"px-2.5 py-1 rounded-lg font-extrabold uppercase text-[10px] cursor-pointer border " + (on ? "bg-emerald-600 text-white border-emerald-700" : "bg-white text-rose-600 border-rose-200")}>{on ? "✓ " : "✕ "}{mod}</button>; })}</div>
                </div>
              );
            })}
          </div>
        </div>
      ) : currentTab === "Descontos" ? (
        <div className="space-y-3">
          <form onSubmit={(e) => {
            e.preventDefault(); if (!cpCode.trim()) return;
            const next = [{ id: "cp-" + Date.now(), code: cpCode.trim().toUpperCase(), percent: Number(cpPct) || 10 }, ...coupons];
            setCoupons(next); try { localStorage.setItem("kongo_coupons_v1", JSON.stringify(next)); } catch {}
            setCpCode(""); showToast("Cupom criado!");
          }} className="flex flex-wrap gap-2">
            <input type="text" placeholder="Código (ex: VIP15)" value={cpCode} onChange={(e) => setCpCode(e.target.value)} className="px-3 py-2 rounded-xl border text-xs uppercase" required />
            <input type="number" min="1" max="100" value={cpPct} onChange={(e) => setCpPct(e.target.value)} className="w-24 px-3 py-2 rounded-xl border text-xs" />
            <button type="submit" className="px-4 py-2 rounded-xl bg-zinc-950 text-amber-400 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"><Plus className="w-3.5 h-3.5" /> Criar Desconto</button>
          </form>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {coupons.map((cp) => (
              <div key={cp.id} className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between text-xs font-extrabold">
                <span>🎟️ {cp.code} ({cp.percent}% OFF)</span>
                <button type="button" onClick={() => { const next = coupons.filter((x) => x.id !== cp.id); setCoupons(next); try { localStorage.setItem("kongo_coupons_v1", JSON.stringify(next)); } catch {} }} className="text-rose-600 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <form onSubmit={(e) => {
            e.preventDefault(); if (!inputVal.trim()) return;
            saveStore({ ...store, [currentTab]: [...(store[currentTab] || []), inputVal.trim()] });
            setInputVal(""); showToast("Item cadastrado!");
          }} className="flex gap-2">
            <input type="text" placeholder={`Novo item em ${currentTab}...`} value={inputVal} onChange={(e) => setInputVal(e.target.value)} className="flex-1 px-3 py-2 rounded-xl border text-xs" required />
            <button type="submit" className="px-4 py-2 rounded-xl bg-zinc-950 text-amber-400 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"><Plus className="w-3.5 h-3.5" /> Adicionar</button>
          </form>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {(store[currentTab] || []).map((item, idx) => (
              <div key={idx} className="p-3 rounded-xl border border-zinc-200 bg-zinc-50 flex items-center justify-between gap-2 text-xs font-bold">
                <span className="truncate">{item}</span>
                <button type="button" onClick={() => saveStore({ ...store, [currentTab]: (store[currentTab] || []).filter((_, i) => i !== idx) })} className="p-1 text-rose-600 hover:bg-rose-100 rounded cursor-pointer shrink-0"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
