import React, { useState, useMemo } from "react";
import BasicCadastros from "./BasicCadastros.jsx";
import AdminExtras from "./AdminExtras.jsx";
import AlavancarBarbearia from "./AlavancarBarbearia.jsx";
import TrafegoPago from "./TrafegoPago.jsx";
import CaixaAutomatizado from "./CaixaAutomatizado.jsx";
import CentralAjudaChamados from "./CentralAjudaChamados.jsx";
import { Calendar, ClipboardList, Users, UserCheck, Scissors, ShoppingBag, Crown, DollarSign, BarChart3, MessageCircle, Settings, LogOut, Download, Star, Menu, X, Search, FolderCog, ChevronRight, Sparkles, Trophy, Target, Megaphone, Plus , Percent, Receipt, Package, Contact, Database , Filter } from "lucide-react";

const TIME_GRID = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30"];
const BASIC_ITEMS = [
    { id: "basicos", label: "Categorias de Contas a pagar" },
    { id: "basicos", label: "Categorias de Contas a receber" },
    { id: "basicos", label: "Comissões por meta" },
    { id: "basicos", label: "Descontos" },
    { id: "basicos", label: "Formas de pagamento" },
    { id: "basicos", label: "Fornecedores" },
    { id: "basicos", label: "Grupo de serviços" },
    { id: "basicos", label: "Grupo de produtos" },
    { id: "basicos", label: "Grupo de assinaturas" },
    { id: "basicos", label: "Matriz de comissões" },
    { id: "basicos", label: "Modelos de contrato" },
    { id: "basicos", label: "Motivos de cancelamento" },
    { id: "basicos", label: "Perfis de acesso" },
    { id: "basicos", label: "Origens de Cliente" }
];
const REL_ITEMS = [
    { id: "assinaturas", label: "Assinaturas" }, { id: "clientes", label: "Acompanhamentos" },
    { id: "agenda", label: "Agendamentos" }, { id: "ordens", label: "Atendimentos" },
    { id: "mensagens", label: "Avaliações" }, { id: "financeiro", label: "Caixas" },
    { id: "financeiro", label: "Carteira e Créditos" }, { id: "clientes", label: "Clientes" },
    { id: "produtos", label: "Estoque" }, { id: "relatorios", label: "Estatísticas" },
    { id: "relatorios", label: "Exportações" }, { id: "financeiro", label: "Faturamento" },
    { id: "mensagens", label: "Mensagens Whatsapp API" }, { id: "ordens", label: "Ordens de serviço" },
    { id: "assinaturas", label: "Pacotes" }
];

export default function AdminPanel(props) {
    const {
        bookings, setBookings, services, professionals, products, plans,
        dayOffExceptions, onAddDayOff, onRemoveDayOff, excProfId, setExcProfId,
        excStartDate, setExcStartDate, excEndDate, setExcEndDate, excReason, setExcReason,
        adminDateFilter, setAdminDateFilter, newServiceName, setNewServiceName,
        newServicePrice, setNewServicePrice, newServiceDuration, setNewServiceDuration,
        onAddService, onDeleteService, onSendGoogleReview, onExitAdmin, showToast,
        formatCurrency, formatDateBR, formatWhatsAppPhone, barberInfo
    } = props;

    const [section, setSection] = useState(() => {
        try { return localStorage.getItem("kongo_admin_section_v1") || "agenda"; } catch { return "agenda"; }
    });
    React.useEffect(() => {
        try { localStorage.setItem("kongo_admin_section_v1", section); } catch { }
    }, [section]);

    const [basicSub, setBasicSub] = useState("Categorias de Contas a pagar");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openBasicCadastros, setOpenBasicCadastros] = useState(true);
    const [openRelatoriosMenu, setOpenRelatoriosMenu] = useState(false);
    const [agendaMode, setAgendaMode] = useState("grade");
    const [clientSearch, setClientSearch] = useState("");
    const [quickSlot, setQuickSlot] = useState(null);
    const [quickClient, setQuickClient] = useState("");
    const [quickPhone, setQuickPhone] = useState("");
    const [quickServiceId, setQuickServiceId] = useState(services[0]?.id || "");
    const [cashEntries, setCashEntries] = useState(() => {
        try { return JSON.parse(localStorage.getItem("kongo_cash_entries_v1") || "[]"); } catch { return []; }
    });
    const [entryType, setEntryType] = useState("despesa");
    const [entryDesc, setEntryDesc] = useState("");
    const [entryVal, setEntryVal] = useState("");
    const [payPeriod, setPayPeriod] = useState("mes_atual");
    const [payCollaborator, setPayCollaborator] = useState("");
    const [payReportType, setPayReportType] = useState("sintetico");
    const [paySearchRun, setPaySearchRun] = useState(false);
    const [quickActionMenuOpen, setQuickActionMenuOpen] = useState(false);
    const [quickActionModal, setQuickActionModal] = useState(null);
    const [qaClient, setQaClient] = useState("");
    const [qaPhone, setQaPhone] = useState("");
    const [qaProfId, setQaProfId] = useState(professionals?.[0]?.id || "");
    const [qaServiceId, setQaServiceId] = useState(services?.[0]?.id || "");
    const [qaItemName, setQaItemName] = useState("");
    const [qaAmount, setQaAmount] = useState("");
    const [entryCategory, setEntryCategory] = useState("Insumos / Produtos");
    const [commissions, setCommissions] = useState(() => {
        try { return JSON.parse(localStorage.getItem("kongo_commissions_v1") || '{"prof-1":50,"prof-2":50}'); } catch { return { "prof-1": 50, "prof-2": 50 }; }
    });
    const [stockMap, setStockMap] = useState(() => {
        try { return JSON.parse(localStorage.getItem("kongo_stock_v1") || "{}"); } catch { return {}; }
    });
    const [coupons, setCoupons] = useState(() => {
        try { return JSON.parse(localStorage.getItem("kongo_coupons_v1") || '[{"id":"cp-1","code":"KONGO10","percent":10}]'); } catch { return []; }
    });
    const [newCouponCode, setNewCouponCode] = useState("");
    const [newCouponPct, setNewCouponPct] = useState("10");

    const saveCash = (next) => {
        setCashEntries(next);
        try { localStorage.setItem("kongo_cash_entries_v1", JSON.stringify(next)); } catch { }
    };
    const updComm = (id, pct) => {
        const next = { ...commissions, [id]: Number(pct) || 0 };
        setCommissions(next);
        try { localStorage.setItem("kongo_commissions_v1", JSON.stringify(next)); } catch { }
    };
    const updStock = (id, qty) => {
        const next = { ...stockMap, [id]: Math.max(0, Number(qty) || 0) };
        setStockMap(next);
        try { localStorage.setItem("kongo_stock_v1", JSON.stringify(next)); } catch { }
    };

    const dayBookings = useMemo(() => bookings.filter((b) => b.date === adminDateFilter), [bookings, adminDateFilter]);
    const dayRevenue = useMemo(() => dayBookings.filter((b) => b.status !== "cancelado").reduce((a, b) => a + Number(b.totalPrice || 0), 0), [dayBookings]);
    const completedRevenue = useMemo(() => dayBookings.filter((b) => b.status === "concluido").reduce((a, b) => a + Number(b.totalPrice || 0), 0), [dayBookings]);

    const clientsCRM = useMemo(() => {
        const map = new Map();
        bookings.forEach((b) => {
            const k = (b.clientPhone || b.clientName || "").replace(/\D/g, "") || b.clientName;
            if (!k) return;
            const p = map.get(k) || { name: b.clientName || "Cliente", phone: b.clientPhone || "", visits: 0, spent: 0, lastDate: b.date };
            if (b.status !== "cancelado") {
                p.visits += 1;
                p.spent += Number(b.totalPrice || 0);
            }
            if (b.date > p.lastDate) p.lastDate = b.date;
            map.set(k, p);
        });
        const list = Array.from(map.values());
        const q = clientSearch.trim().toLowerCase();
        return q ? list.filter((c) => c.name.toLowerCase().includes(q) || c.phone.toLowerCase().includes(q)) : list;
    }, [bookings, clientSearch]);

    const submitQuickAction = (e) => {
        e.preventDefault();
        const clientLabel = qaClient.trim() || "SEM CADASTRO";
        const phoneLabel = qaPhone.trim() ? formatWhatsAppPhone(qaPhone) : "(11) 00000-0000";
        const valNum = Math.max(0, Number(String(qaAmount || "0").replace(",", ".")) || 0);
        if (quickActionModal === "os") {
            const srv = (services || []).find((s) => String(s.id) === String(qaServiceId)) || (services || [])[0];
            const prof = (professionals || []).find((pr) => String(pr.id) === String(qaProfId)) || (professionals || [])[0];
            const finalPrice = valNum > 0 ? valNum : Number(srv?.price || 0);
            setBookings((prev) => [{ id: "os-" + Date.now(), clientName: clientLabel, clientPhone: phoneLabel, professionalId: prof?.id || "prof-1", professionalName: prof?.name || "Profissional", services: srv ? [srv] : [], date: adminDateFilter, time: new Date().toTimeString().slice(0, 5), totalPrice: finalPrice, status: "confirmado" }, ...(prev || [])]);
            if (typeof showToast === "function") showToast("Nova ordem de serviço avulsa criada!");
            setQuickActionModal(null);
            go("ordens");
            return;
        }
        const key = quickActionModal === "pacote" ? "kongo_sold_packages_v1" : "kongo_sold_subscriptions_v1";
        try {
            const cur = JSON.parse(localStorage.getItem(key) || "[]");
            cur.unshift({ id: "sale-" + Date.now(), clientName: clientLabel, clientPhone: phoneLabel, itemName: qaItemName.trim(), amount: valNum, date: adminDateFilter });
            localStorage.setItem(key, JSON.stringify(cur));
        } catch {}
        if (typeof showToast === "function") showToast(quickActionModal === "pacote" ? "Nova venda de pacote registrada!" : "Nova venda de assinatura registrada!");
        setQuickActionModal(null);
        go(quickActionModal === "pacote" ? "pacotes" : "assinaturas");
    };

    const handleQuick = (e) => {
        e.preventDefault();
        if (!quickSlot) return;
        const srv = services.find((s) => s.id === quickServiceId) || services[0];
        setBookings((prev) => [{
            id: "bk-" + Date.now(),
            clientName: quickClient.trim() || "SEM CADASTRO",
            clientPhone: quickPhone.trim() ? formatWhatsAppPhone(quickPhone) : "(11) 00000-0000",
            professionalId: quickSlot.profId,
            professionalName: quickSlot.profName,
            services: srv ? [srv] : [],
            date: adminDateFilter,
            time: quickSlot.time,
            totalPrice: srv ? Number(srv.price) : 0,
            status: "confirmado"
        }, ...prev]);
        setQuickSlot(null);
        setQuickClient("");
        setQuickPhone("");
        showToast("Horário encaixado!");
    };

    const handleCash = (e) => {
        e.preventDefault();
        if (!entryDesc.trim() || !entryVal) return;
        saveCash([{
            id: "fin-" + Date.now(),
            type: entryType,
            description: entryDesc.trim(),
            category: entryCategory,
            amount: parseFloat(entryVal),
            date: adminDateFilter
        }, ...cashEntries]);
        setEntryDesc("");
        setEntryVal("");
        showToast("Lançamento salvo!");
    };

    const exportCSV = (filename, headers, rows) => {
        const csv = "\uFEFF" + [headers.join(";"), ...rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(";"))].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
        showToast("Exportado " + filename);
    };

    const go = (sec) => { setSection(sec); setMobileMenuOpen(false); };
    const cls = (sec) =>
        "group w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] transition-all duration-150 cursor-pointer " +
        (section === sec
            ? "bg-gradient-to-r from-amber-400/20 via-amber-400/10 to-transparent text-amber-300 font-bold border-l-2 border-amber-400 shadow-sm"
            : "text-zinc-300 hover:text-white hover:bg-white/[0.06]");

    const ico = (sec) =>
        "w-7 h-7 rounded-lg flex items-center justify-center transition-colors shrink-0 " +
        (section === sec ? "bg-amber-400 text-zinc-950 shadow-sm" : "bg-white/[0.05] text-zinc-400 group-hover:text-amber-300 group-hover:bg-white/[0.09]");

    const formatDisplayPhone = (raw) => {
        const d = String(raw || "").replace(/\D/g, "");
        if (d.length === 13 && d.startsWith("55")) {
            return "+" + d.slice(0, 2) + " (" + d.slice(2, 4) + ") " + d.slice(4, 9) + "-" + d.slice(9);
        }
        if (d.length === 11) {
            return "+55 (" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
        }
        return raw || "—";
    };

    const renderSidebar = () => (
        <aside className="w-72 bg-[#13171d] text-zinc-200 flex flex-col shrink-0 min-h-full select-none border-r border-zinc-800/90 shadow-2xl">
            <div className="px-4 py-4 border-b border-zinc-800/90 flex items-center justify-between bg-gradient-to-r from-[#181e26] to-[#13171d]">
                <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-300 to-amber-500 text-zinc-950 flex items-center justify-center font-black text-sm shadow-md shadow-amber-500/20">
                        <Scissors className="w-4 h-4" />
                    </div>
                    <div>
                        <p className="text-xs font-black tracking-wider text-white uppercase flex items-center gap-1">Kongo Barbearia <Sparkles className="w-3 h-3 text-amber-400" /></p>
                        <p className="text-[11px] text-amber-400/90 font-semibold">Painel Executivo</p>
                    </div>
                </div>
                <button type="button" onClick={() => setMobileMenuOpen(false)} className="lg:hidden p-1.5 rounded-lg bg-zinc-800 text-zinc-300 hover:text-white cursor-pointer"><X className="w-4 h-4" /></button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
                <div className="space-y-1">
                    <button type="button" onClick={() => go("agenda")} className={cls("agenda")}>
                        <span className="flex items-center gap-2.5"><span className={ico("agenda")}><Calendar className="w-3.5 h-3.5" /></span>Agenda</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-400/15 text-amber-300">{dayBookings.length}</span>
                    </button>
                    <button type="button" onClick={() => go("ordens")} className={cls("ordens")}>
                        <span className="flex items-center gap-2.5"><span className={ico("ordens")}><ClipboardList className="w-3.5 h-3.5" /></span>Ordens de serviço</span>
                    </button>
                </div>

                <div className="pt-2 border-t border-zinc-800/80 space-y-1">
                    <p className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">Cadastros</p>
                    <button type="button" onClick={() => setOpenBasicCadastros((v) => !v)} className="group w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] text-zinc-200 hover:bg-white/[0.06] transition-all cursor-pointer">
                        <span className="flex items-center gap-2.5"><span className={ico("basicos")}><FolderCog className="w-3.5 h-3.5" /></span>Cadastros básicos</span>
                        <ChevronRight className={"w-4 h-4 text-zinc-500 transition-transform duration-200 " + (openBasicCadastros ? "rotate-90 text-amber-400" : "")} />
                    </button>
                    {openBasicCadastros && (
                        <div className="ml-5 pl-3 border-l border-zinc-800 py-1 space-y-0.5">
                            {BASIC_ITEMS.map((it, i) => (
                                <button key={i} type="button" onClick={() => { setBasicSub(it.label); go(it.id); }} className={"w-full text-left px-2.5 py-1.5 rounded-lg text-[12px] transition-colors cursor-pointer truncate " + (section === "basicos" && basicSub === it.label ? "bg-amber-400/15 text-amber-300 font-bold" : "text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]")}>
                                    {it.label}
                                </button>
                            ))}
                        </div>
                    )}

                    <button type="button" onClick={() => go("clientes")} className={cls("clientes")}>
                        <span className="flex items-center gap-2.5"><span className={ico("clientes")}><Users className="w-3.5 h-3.5" /></span>Clientes</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-zinc-800 text-zinc-300">{clientsCRM.length}</span>
                    </button>
                    <button type="button" onClick={() => go("colaboradores")} className={cls("colaboradores")}><span className="flex items-center gap-2.5"><span className={ico("colaboradores")}><UserCheck className="w-3.5 h-3.5" /></span>Colaboradores</span></button>
                    <button type="button" onClick={() => go("financeiro")} className={cls("financeiro")}><span className="flex items-center gap-2.5"><span className={ico("financeiro")}><DollarSign className="w-3.5 h-3.5" /></span>Contas a pagar / receber</span></button>
                    <button type="button" onClick={() => go("pagamentos")} className={cls("pagamentos")}><span className="flex items-center gap-2.5"><span className={ico("pagamentos")}><DollarSign className="w-3.5 h-3.5" /></span>Pagamentos</span></button>
                    <button type="button" onClick={() => go("pacotes")} className={cls("pacotes")}><span className="flex items-center gap-2.5"><span className={ico("pacotes")}><Crown className="w-3.5 h-3.5" /></span>Pacotes</span></button>
                    <button type="button" onClick={() => go("assinaturas")} className={cls("assinaturas")}><span className="flex items-center gap-2.5"><span className={ico("assinaturas")}><DollarSign className="w-3.5 h-3.5" /></span>Planos de Assinatura</span></button>
                    <button type="button" onClick={() => go("produtos")} className={cls("produtos")}><span className="flex items-center gap-2.5"><span className={ico("produtos")}><ShoppingBag className="w-3.5 h-3.5" /></span>Produtos</span></button>
                    <button type="button" onClick={() => go("servicos")} className={cls("servicos")}><span className="flex items-center gap-2.5"><span className={ico("servicos")}><Scissors className="w-3.5 h-3.5" /></span>Serviços</span></button>
                </div>

                <div className="pt-2 border-t border-zinc-800/80 space-y-1">
                    <p className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">Administração</p>
                    <button type="button" onClick={() => setOpenRelatoriosMenu((v) => !v)} className="group w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] text-zinc-200 hover:bg-white/[0.06] transition-all cursor-pointer">
                        <span className="flex items-center gap-2.5"><span className={ico("relatorios")}><BarChart3 className="w-3.5 h-3.5" /></span>Relatórios</span>
                        <ChevronRight className={"w-4 h-4 text-zinc-500 transition-transform duration-200 " + (openRelatoriosMenu ? "rotate-90 text-amber-400" : "")} />
                    </button>
                    {openRelatoriosMenu && (
                        <div className="ml-5 pl-3 border-l border-zinc-800 py-1 space-y-0.5">
                            {REL_ITEMS.map((it, i) => (
                                <button key={i} type="button" onClick={() => go(it.id)} className="w-full text-left px-2.5 py-1.5 rounded-lg text-[12px] text-zinc-400 hover:text-amber-300 hover:bg-white/[0.04] transition-colors cursor-pointer truncate">{it.label}</button>
                            ))}
                        </div>
                    )}

                    <button type="button" onClick={() => go("dashboards")} className={cls("dashboards")}><span className="flex items-center gap-2.5"><span className={ico("dashboards")}><BarChart3 className="w-3.5 h-3.5" /></span>Dashboards</span><ChevronRight className="w-4 h-4 text-zinc-600" /></button>
                    <button type="button" onClick={() => go("mensagens")} className={cls("mensagens")}><span className="flex items-center gap-2.5"><span className={ico("mensagens")}><MessageCircle className="w-3.5 h-3.5" /></span>Mensagens e Notificações</span><ChevronRight className="w-4 h-4 text-zinc-600" /></button>
                    <button type="button" onClick={() => go("site_app")} className={cls("site_app")}><span className="flex items-center gap-2.5"><span className={ico("site_app")}><Settings className="w-3.5 h-3.5" /></span>Site e App</span></button>
                    <button type="button" onClick={() => go("conta")} className={cls("conta")}><span className="flex items-center gap-2.5"><span className={ico("conta")}><FolderCog className="w-3.5 h-3.5" /></span>Minha Unidade</span></button>
                    <button type="button" onClick={() => go("conta")} className={cls("conta")}><span className="flex items-center gap-2.5"><span className={ico("conta")}><Users className="w-3.5 h-3.5" /></span>Minha conta</span></button>
                    <button type="button" onClick={() => go("relatorios")} className={cls("relatorios")}><span className="flex items-center gap-2.5"><span className={ico("relatorios")}><Download className="w-3.5 h-3.5" /></span>Exportações</span></button>
                    <button type="button" onClick={() => go("ajuda")} className={cls("ajuda")}><span className="flex items-center gap-2.5"><span className={ico("ajuda")}><MessageCircle className="w-3.5 h-3.5" /></span>Ajuda</span></button>
                </div>

                <div className="pt-2 border-t border-zinc-800/80 space-y-1">
                    <p className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-widest text-amber-400">Alavancar Barbearia</p>
                    <button type="button" onClick={() => go("alavancar_reativar")} className={cls("alavancar_reativar")}><span className="flex items-center gap-2.5"><span className={ico("alavancar_reativar")}><MessageCircle className="w-3.5 h-3.5" /></span>Reativar Clientes</span></button>
                    <button type="button" onClick={() => go("alavancar_horarios")} className={cls("alavancar_horarios")}><span className="flex items-center gap-2.5"><span className={ico("alavancar_horarios")}><Sparkles className="w-3.5 h-3.5" /></span>Horários Vagos</span></button>
                    <button type="button" onClick={() => go("alavancar_combos")} className={cls("alavancar_combos")}><span className="flex items-center gap-2.5"><span className={ico("alavancar_combos")}><Crown className="w-3.5 h-3.5" /></span>Combos & Upsell</span></button>
                    <button type="button" onClick={() => go("alavancar_vip")} className={cls("alavancar_vip")}><span className="flex items-center gap-2.5"><span className={ico("alavancar_vip")}><Trophy className="w-3.5 h-3.5" /></span>Avaliações & VIP</span></button>
                    <button type="button" onClick={() => go("alavancar_metas")} className={cls("alavancar_metas")}><span className="flex items-center gap-2.5"><span className={ico("alavancar_metas")}><Target className="w-3.5 h-3.5" /></span>Metas & Ocupação</span></button>
                    <button type="button" onClick={() => go("trafego_pago")} className={cls("trafego_pago")}><span className="flex items-center gap-2.5"><span className={ico("trafego_pago")}><Megaphone className="w-3.5 h-3.5" /></span>Tráfego Pago</span></button>
                </div>
            </div>

            <div className="p-3 border-t border-zinc-800/90 bg-[#0f1318]">
                <button type="button" onClick={onExitAdmin} className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-zinc-950 text-xs font-black shadow-md shadow-amber-500/15 transition-all cursor-pointer">
                    <LogOut className="w-4 h-4" /> Voltar ao Site Público
                </button>
            </div>
        </aside>
    );

    return (
        <div className="min-h-screen bg-zinc-100 text-zinc-900 flex flex-col lg:flex-row">
            <div className="hidden lg:flex">{renderSidebar()}</div>
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-50 bg-black/60 flex lg:hidden">
                    {renderSidebar()}
                    <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
                </div>
            )}
            <div className="flex-1 flex flex-col min-w-0">
                <header className="bg-zinc-950 text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800">
                    <div className="flex items-center gap-3">
                        <button type="button" onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 rounded-lg bg-zinc-800 text-amber-400 cursor-pointer"><Menu className="w-5 h-5" /></button>
                        <div>
                            <h1 className="text-sm sm:text-base font-black">Painel Administrativo • Kongo Barbearia</h1>
                            <p className="text-[11px] text-amber-400">Data: {formatDateBR(adminDateFilter)}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <input type="date" value={adminDateFilter} onChange={(e) => setAdminDateFilter(e.target.value)} className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs font-bold text-white" />
                        <div className="relative">
                            <button type="button" onClick={() => setQuickActionMenuOpen((v) => !v)} className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-400 border border-zinc-700 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"><Plus className="w-3.5 h-3.5" /> Novo</button>
                            {quickActionMenuOpen && (
                                <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white text-zinc-900 shadow-xl border border-zinc-200 py-1.5 z-50 text-xs">
                                    <button type="button" onClick={() => { setQuickActionMenuOpen(false); setQaClient(""); setQaPhone(""); setQaItemName(""); setQaAmount(""); setQuickActionModal("os"); }} className="w-full px-3.5 py-2.5 text-left hover:bg-zinc-100 font-semibold cursor-pointer" className="w-full px-3.5 py-2.5 text-left hover:bg-zinc-100 font-semibold flex items-center gap-2.5 cursor-pointer"><Receipt className="w-4 h-4 text-zinc-500" /><span>Nova ordem de serviço avulsa</span></button>
                                    <button type="button" onClick={() => { setQuickActionMenuOpen(false); setQaClient(""); setQaPhone(""); setQaItemName("Pacote 4 Cortes Mensais"); setQaAmount("140"); setQuickActionModal("pacote"); }} className="w-full px-3.5 py-2.5 text-left hover:bg-zinc-100 font-semibold cursor-pointer" className="w-full px-3.5 py-2.5 text-left hover:bg-zinc-100 font-semibold flex items-center gap-2.5 cursor-pointer"><Package className="w-4 h-4 text-zinc-500" /><span>Nova venda de pacote</span></button>
                                    <button type="button" onClick={() => { setQuickActionMenuOpen(false); setQaClient(""); setQaPhone(""); setQaItemName(plans?.[0]?.name || "Plano Mensal"); setQaAmount(String(plans?.[0]?.price || "99")); setQuickActionModal("assinatura"); }} className="w-full px-3.5 py-2.5 text-left hover:bg-zinc-100 font-semibold cursor-pointer" className="w-full px-3.5 py-2.5 text-left hover:bg-zinc-100 font-semibold flex items-center gap-2.5 cursor-pointer"><Contact className="w-4 h-4 text-zinc-500" /><span>Nova venda de assinatura</span></button>
                                </div>
                            )}
                        </div>
                        <button type="button" onClick={onExitAdmin} className="px-3 py-1.5 rounded-xl bg-amber-400 text-zinc-950 text-xs font-extrabold cursor-pointer">Ver Site</button>
                    </div>
                </header>

                <main className="p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        <div className="bg-white p-4 rounded-2xl border border-zinc-200"><p className="text-[11px] font-bold text-zinc-500">Agendamentos</p><p className="text-2xl font-black mt-1">{dayBookings.length}</p></div>
                        <div className="bg-white p-4 rounded-2xl border border-zinc-200"><p className="text-[11px] font-bold text-zinc-500">Previsto</p><p className="text-2xl font-black text-blue-600 mt-1">{formatCurrency(dayRevenue)}</p></div>
                        <div className="bg-white p-4 rounded-2xl border border-zinc-200"><p className="text-[11px] font-bold text-zinc-500">Concluído</p><p className="text-2xl font-black text-emerald-600 mt-1">{formatCurrency(completedRevenue)}</p></div>
                        <div className="bg-white p-4 rounded-2xl border border-zinc-200"><p className="text-[11px] font-bold text-zinc-500">Clientes</p><p className="text-2xl font-black text-amber-600 mt-1">{clientsCRM.length}</p></div>
                    </div>

                    {section === "agenda" && (
                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2 bg-white p-4 rounded-2xl border border-zinc-200">
                                <h2 className="text-base font-black">Agenda por Profissional</h2>
                                <div className="flex gap-2">
                                    <button type="button" onClick={() => setAgendaMode("grade")} className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${agendaMode === "grade" ? "bg-zinc-950 text-amber-400" : "bg-zinc-100"}`}>Grade</button>
                                    <button type="button" onClick={() => setAgendaMode("lista")} className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${agendaMode === "lista" ? "bg-zinc-950 text-amber-400" : "bg-zinc-100"}`}>Lista</button>
                                </div>
                            </div>
                            {agendaMode === "grade" ? (
                                <div className="bg-white rounded-2xl border border-zinc-200 overflow-x-auto">
                                    <table className="w-full border-collapse text-xs min-w-[520px]">
                                        <thead><tr className="bg-zinc-100 border-b"><th className="w-20 py-3 px-3 text-left border-r">Hora</th>{professionals.map((p) => <th key={p.id} className="py-3 px-4 text-center font-black border-r last:border-r-0">{p.name.toLowerCase()}</th>)}</tr></thead>
                                        <tbody>{TIME_GRID.map((slot) => (<tr key={slot} className="border-b border-zinc-100"><td className="py-2 px-3 font-bold text-zinc-500 border-r bg-zinc-50">{slot}</td>{professionals.map((prof) => {
                                            const bk = dayBookings.find((b) => b.professionalId === prof.id && b.time === slot && b.status !== "cancelado");
                                            if (!bk) return <td key={prof.id} onClick={() => setQuickSlot({ profId: prof.id, profName: prof.name, time: slot })} className="py-2 px-3 border-r last:border-r-0 cursor-pointer text-[11px] text-transparent hover:text-zinc-400">+ Encaixar</td>;
                                            return (<td key={prof.id} className="p-1.5 border-r last:border-r-0"><div className={`rounded-lg px-2.5 py-1.5 text-white flex items-center justify-between gap-2 ${bk.status === "concluido" ? "bg-emerald-600" : "bg-blue-600"}`}><div className="min-w-0"><p className="font-extrabold text-[11px] truncate">{bk.time} - {bk.clientName}</p><p className="text-[10px] truncate">{bk.services.map((s) => s.name).join(", ")}</p></div><div className="flex gap-1 shrink-0">{bk.status !== "concluido" && <button type="button" onClick={() => setBookings((prev) => prev.map((i) => i.id === bk.id ? { ...i, status: "concluido" } : i))} className="px-1.5 py-0.5 rounded bg-white/20 text-[10px] font-black cursor-pointer">OK</button>}<button type="button" onClick={() => onSendGoogleReview(bk)} className="p-1 rounded bg-amber-400 text-zinc-950 cursor-pointer"><Star className="w-3 h-3 fill-zinc-950" /></button></div></div></td>);
                                        })}</tr>))}</tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                    {professionals.map((prof) => {
                                        const list = dayBookings.filter((b) => b.professionalId === prof.id);
                                        return (
                                            <div key={prof.id} className="bg-white p-4 rounded-2xl border space-y-2">
                                                <h3 className="font-black text-sm">{prof.name} ({list.length})</h3>
                                                {list.map((bk) => (
                                                    <div key={bk.id} className="p-3 rounded-xl bg-zinc-50 border text-xs flex items-center justify-between gap-2">
                                                        <div><strong>{bk.time}</strong> • {bk.clientName} ({bk.status})</div>
                                                        <div className="flex gap-1.5">
                                                            {bk.status === "confirmado" && <button type="button" onClick={() => setBookings((prev) => prev.map((i) => i.id === bk.id ? { ...i, status: "concluido" } : i))} className="px-2 py-1 rounded bg-emerald-600 text-white font-bold cursor-pointer">Concluir</button>}
                                                            <button type="button" onClick={() => onSendGoogleReview(bk)} className="px-2 py-1 rounded bg-amber-100 font-bold cursor-pointer">Google</button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {quickSlot && (
                                <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
                                    <form onSubmit={handleQuick} className="bg-white rounded-2xl max-w-sm w-full p-5 space-y-3">
                                        <div className="flex justify-between"><h3 className="font-black text-sm">Encaixe • {quickSlot.profName} ({quickSlot.time})</h3><button type="button" onClick={() => setQuickSlot(null)} className="font-bold cursor-pointer">✕</button></div>
                                        <input type="text" placeholder="Nome" value={quickClient} onChange={(e) => setQuickClient(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs" />
                                        <input type="tel" placeholder="WhatsApp" value={quickPhone} onChange={(e) => setQuickPhone(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs" />
                                        <select value={quickServiceId} onChange={(e) => setQuickServiceId(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs bg-white">{services.map((s) => <option key={s.id} value={s.id}>{s.name} - {formatCurrency(s.price)}</option>)}</select>
                                        <button type="submit" className="w-full py-2.5 rounded-xl bg-zinc-950 text-amber-400 font-extrabold text-xs cursor-pointer">Salvar</button>
                                    </form>
                                </div>
                            )}
                        </div>
                    )}

                    {section === "ordens" && <div className="bg-white p-5 rounded-2xl border space-y-3"><h2 className="text-base font-black">Ordens de Serviço ({formatDateBR(adminDateFilter)})</h2>{dayBookings.map((bk) => <div key={bk.id} className="p-3 rounded-xl border bg-zinc-50 flex items-center justify-between text-xs"><div><strong>OS #{bk.id.slice(-4)}</strong> • {bk.clientName} ({bk.professionalName} às {bk.time}) — <strong>{formatCurrency(bk.totalPrice)}</strong></div>{bk.status === "confirmado" && <button type="button" onClick={() => setBookings((prev) => prev.map((i) => i.id === bk.id ? { ...i, status: "concluido" } : i))} className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold cursor-pointer">Fechar</button>}</div>)}</div>}
                    {section === "clientes" && <div className="bg-white p-5 rounded-2xl border space-y-4"><div className="flex flex-wrap justify-between gap-2"><h2 className="text-base font-black">Clientes ({clientsCRM.length})</h2><div className="flex gap-2"><div className="relative"><Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-2" /><input type="text" placeholder="Buscar..." value={clientSearch} onChange={(e) => setClientSearch(e.target.value)} className="pl-8 pr-3 py-1.5 rounded-xl border text-xs" /></div><button type="button" onClick={() => exportCSV("clientes-kongo.csv", ["Nome", "WhatsApp", "Visitas", "Gasto"], clientsCRM.map((c) => [c.name, c.phone, c.visits, formatCurrency(c.spent)]))} className="px-3 py-1.5 rounded-xl bg-zinc-950 text-amber-400 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"><Download className="w-3.5 h-3.5" /> CSV</button></div></div><div className="grid grid-cols-1 md:grid-cols-2 gap-3">{clientsCRM.map((c, i) => <div key={i} className="p-3 rounded-xl border bg-zinc-50 text-xs"><p className="font-extrabold">{c.name}</p><p className="text-zinc-600">{c.phone} • <strong>{c.visits}</strong> visita(s) • <strong>{formatCurrency(c.spent)}</strong></p></div>)}</div></div>}
                    {section === "colaboradores" && <div className="space-y-4"><div className="bg-white p-5 rounded-2xl border space-y-3"><h2 className="text-base font-black">Comissões</h2><div className="grid grid-cols-1 md:grid-cols-2 gap-3">{professionals.map((prof) => { const pct = commissions[prof.id] ?? 50; const sum = dayBookings.filter((b) => b.professionalId === prof.id && b.status === "concluido").reduce((a, b) => a + Number(b.totalPrice || 0), 0); return <div key={prof.id} className="p-3.5 rounded-xl border bg-zinc-50 space-y-2 text-xs"><div className="flex items-center justify-between"><strong className="text-sm">{prof.name}</strong><label className="font-bold">% <input type="number" min="0" max="100" value={pct} onChange={(e) => updComm(prof.id, e.target.value)} className="w-16 px-2 py-1 rounded border bg-white text-right font-black ml-1" /></label></div><p className="text-emerald-700 font-extrabold">Comissão: {formatCurrency((sum * pct) / 100)}</p></div>; })}</div></div><div className="bg-white p-5 rounded-2xl border space-y-3"><h3 className="text-base font-black">Folgas & Exceções</h3><form onSubmit={onAddDayOff} className="grid grid-cols-1 sm:grid-cols-5 gap-2.5"><select value={excProfId} onChange={(e) => setExcProfId(e.target.value)} className="px-3 py-2 rounded-xl border text-xs font-bold bg-white">{professionals.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}<option value="all">Todos</option></select><input type="date" value={excStartDate} onChange={(e) => setExcStartDate(e.target.value)} className="px-3 py-2 rounded-xl border text-xs" required /><input type="date" min={excStartDate} value={excEndDate} onChange={(e) => setExcEndDate(e.target.value)} className="px-3 py-2 rounded-xl border text-xs" required /><select value={excReason} onChange={(e) => setExcReason(e.target.value)} className="px-3 py-2 rounded-xl border text-xs font-bold bg-white"><option value="Férias">Férias</option><option value="Doente / Atestado">Doente / Atestado</option><option value="Folga Repentina">Folga Repentina</option></select><button type="submit" className="px-3 py-2 rounded-xl bg-zinc-950 text-amber-400 text-xs font-extrabold cursor-pointer">+ Folga</button></form><div className="grid grid-cols-1 sm:grid-cols-3 gap-2">{(dayOffExceptions || []).map((ex) => <div key={ex.id} className="p-2.5 rounded-xl border border-rose-200 bg-rose-50 flex items-center justify-between text-xs"><div><strong>{ex.profName}</strong> • {ex.reason}<p className="text-[11px]">{formatDateBR(ex.startDate)} a {formatDateBR(ex.endDate)}</p></div><button type="button" onClick={() => onRemoveDayOff(ex.id)} className="px-2 py-1 rounded bg-white border text-rose-700 text-[11px] font-bold cursor-pointer">X</button></div>)}</div></div></div>}
                    {section === "servicos" && <div className="bg-white p-5 rounded-2xl border space-y-4"><h2 className="text-base font-black">Serviços ({services.length})</h2><form onSubmit={onAddService} className="grid grid-cols-1 sm:grid-cols-4 gap-2.5"><input type="text" placeholder="Nome" value={newServiceName} onChange={(e) => setNewServiceName(e.target.value)} className="px-3 py-2 rounded-xl border text-xs" required /><input type="number" step="0.01" placeholder="Valor" value={newServicePrice} onChange={(e) => setNewServicePrice(e.target.value)} className="px-3 py-2 rounded-xl border text-xs" required /><input type="text" placeholder="Duração" value={newServiceDuration} onChange={(e) => setNewServiceDuration(e.target.value)} className="px-3 py-2 rounded-xl border text-xs" /><button type="submit" className="px-3 py-2 rounded-xl bg-zinc-950 text-amber-400 text-xs font-extrabold cursor-pointer">+ Adicionar</button></form><div className="grid grid-cols-1 sm:grid-cols-3 gap-2">{services.map((srv) => <div key={srv.id} className="p-3 rounded-xl border bg-zinc-50 flex items-center justify-between text-xs"><div><strong>{srv.name}</strong><p className="text-zinc-600">{formatCurrency(srv.price)} • {srv.duration}</p></div><button type="button" onClick={() => onDeleteService(srv.id)} className="px-2 py-1 rounded bg-rose-100 text-rose-700 text-[11px] font-bold cursor-pointer">Excluir</button></div>)}</div></div>}
                    {section === "produtos" && <div className="bg-white p-5 rounded-2xl border space-y-3"><h2 className="text-base font-black">Produtos & Estoque</h2><div className="grid grid-cols-1 md:grid-cols-2 gap-3">{products.map((p) => <div key={p.id} className="p-3 rounded-xl border bg-zinc-50 flex items-center justify-between text-xs"><div><strong>{p.name}</strong><p className="text-zinc-600">{formatCurrency(p.price)}</p></div><label className="font-bold">Estoque: <input type="number" min="0" value={stockMap[p.id] ?? 10} onChange={(e) => updStock(p.id, e.target.value)} className="w-16 px-2 py-1 rounded border bg-white text-right font-black ml-1" /></label></div>)}</div></div>}
                    {section === "assinaturas" && <div className="bg-white p-5 rounded-2xl border space-y-3"><h2 className="text-base font-black">Planos de Assinatura</h2><div className="grid grid-cols-1 sm:grid-cols-3 gap-3">{plans.map((pl) => <div key={pl.id} className="p-3.5 rounded-xl border bg-zinc-50 space-y-1 text-xs"><strong className="text-sm">{pl.name}</strong><p className="font-black text-amber-600">{formatCurrency(pl.price)}{pl.period}</p></div>)}</div></div>}
                    {section === "financeiro" && <div className="bg-white p-5 rounded-2xl border space-y-4"><h2 className="text-base font-black">Contas a Pagar / Receber</h2><form onSubmit={handleCash} className="grid grid-cols-1 sm:grid-cols-5 gap-2.5"><select value={entryType} onChange={(e) => setEntryType(e.target.value)} className="px-3 py-2 rounded-xl border text-xs font-bold bg-white"><option value="despesa">Saída / Pagar</option><option value="receita">Entrada / Receber</option></select><input type="text" placeholder="Descrição" value={entryDesc} onChange={(e) => setEntryDesc(e.target.value)} className="px-3 py-2 rounded-xl border text-xs" required /><input type="text" placeholder="Categoria" value={entryCategory} onChange={(e) => setEntryCategory(e.target.value)} className="px-3 py-2 rounded-xl border text-xs" /><input type="number" step="0.01" placeholder="Valor" value={entryVal} onChange={(e) => setEntryVal(e.target.value)} className="px-3 py-2 rounded-xl border text-xs" required /><button type="submit" className="px-3 py-2 rounded-xl bg-zinc-950 text-amber-400 text-xs font-extrabold cursor-pointer">Lançar</button></form><div className="space-y-2">{cashEntries.map((it) => <div key={it.id} className="p-3 rounded-xl border bg-zinc-50 flex items-center justify-between text-xs"><span><strong>{it.description}</strong> ({it.category})</span><strong className={it.type === "receita" ? "text-emerald-700" : "text-rose-700"}>{it.type === "receita" ? "+" : "-"} {formatCurrency(it.amount)}</strong></div>)}</div></div>}
                    {section === "pagamentos" && (() => {
                        const now = new Date();
                        const currentYM = now.toISOString().slice(0, 7);
                        const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
                        const prevYM = prevDate.toISOString().slice(0, 7);
                        const todayISO = now.toISOString().slice(0, 10);

                        const filteredPay = (bookings || []).filter((b) => {
                            if (b.status === "cancelado") return false;
                            const bDate = String(b.date || "");
                            if (payPeriod === "mes_atual" && !bDate.startsWith(currentYM)) return false;
                            if (payPeriod === "mes_anterior" && !bDate.startsWith(prevYM)) return false;
                            if (payPeriod === "hoje" && bDate !== todayISO) return false;
                            if (payCollaborator && String(b.professionalId) !== String(payCollaborator) && String(b.professionalName) !== String(payCollaborator)) return false;
                            return true;
                        });

                        const totalPay = filteredPay.reduce((acc, b) => acc + Number(b.totalPrice || 0), 0);

                        const syntheticByProf = Object.values(
                            filteredPay.reduce((acc, b) => {
                                const key = b.professionalName || "Sem colaborador";
                                if (!acc[key]) acc[key] = { name: key, count: 0, total: 0 };
                                acc[key].count += 1;
                                acc[key].total += Number(b.totalPrice || 0);
                                return acc;
                            }, {})
                        );

                        return (
                            <div className="space-y-4 text-xs">
                                <div className="bg-white p-5 rounded-2xl border space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h2 className="text-lg font-black text-zinc-900 inline-flex items-center gap-2"><Percent className="w-5 h-5 text-zinc-800" /><span>Pagamentos</span></h2>
                                    </div>

                                    <div className="border rounded-xl p-4 space-y-4 bg-zinc-50/50">
                                        <p className="font-extrabold text-zinc-800 inline-flex items-center gap-1.5"><Filter className="w-4 h-4 text-zinc-700" /><span>Filtros</span></p>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="space-y-1">
                                                <label className="block font-bold text-zinc-700">Período</label>
                                                <select
                                                    value={payPeriod}
                                                    onChange={(e) => setPayPeriod(e.target.value)}
                                                    className="w-full px-3 py-2 rounded-lg border bg-white text-xs text-zinc-800"
                                                >
                                                    <option value="mes_atual">Mês atual</option>
                                                    <option value="mes_anterior">Mês anterior</option>
                                                    <option value="hoje">Hoje</option>
                                                    <option value="todos">Todos os períodos</option>
                                                </select>
                                            </div>

                                            <div className="space-y-1">
                                                <label className="block font-bold text-zinc-700">Colaborador</label>
                                                <select
                                                    value={payCollaborator}
                                                    onChange={(e) => setPayCollaborator(e.target.value)}
                                                    className="w-full px-3 py-2 rounded-lg border bg-white text-xs text-zinc-800"
                                                >
                                                    <option value="">Selecione...</option>
                                                    {(professionals || []).map((p) => (
                                                        <option key={p.id} value={p.id}>{p.name}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className="block font-bold text-zinc-700">Tipo de relatório</label>
                                            <div className="flex flex-wrap items-center gap-6">
                                                <label className="inline-flex items-center gap-2 cursor-pointer text-zinc-800">
                                                    <input
                                                        type="radio"
                                                        name="payReportType"
                                                        value="sintetico"
                                                        checked={payReportType === "sintetico"}
                                                        onChange={(e) => setPayReportType(e.target.value)}
                                                    />
                                                    <span>Relatório sintético</span>
                                                </label>
                                                <label className="inline-flex items-center gap-2 cursor-pointer text-zinc-800">
                                                    <input
                                                        type="radio"
                                                        name="payReportType"
                                                        value="analitico"
                                                        checked={payReportType === "analitico"}
                                                        onChange={(e) => setPayReportType(e.target.value)}
                                                    />
                                                    <span>Relatório analítico</span>
                                                </label>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                                            <button
                                                type="button"
                                                onClick={() => setPaySearchRun(true)}
                                                className="px-4 py-2 rounded-lg border bg-white hover:bg-zinc-100 text-zinc-800 font-bold inline-flex items-center gap-1.5 cursor-pointer"
                                            >
                                                <Search className="w-3.5 h-3.5" />
                                                Pesquisar
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => exportCSV(
                                                    "pagamentos-" + payReportType + ".csv",
                                                    ["Data", "Hora", "Cliente", "Colaborador", "Valor", "Status"],
                                                    filteredPay.map((b) => [formatDateBR(b.date), b.time, b.clientName, b.professionalName, formatCurrency(b.totalPrice), b.status])
                                                )}
                                                className="px-3 py-2 rounded-lg border bg-white hover:bg-zinc-100 text-zinc-800 font-bold inline-flex items-center gap-1.5 cursor-pointer"
                                            >
                                                <Download className="w-3.5 h-3.5" />
                                                Exportar
                                            </button>
                                        </div>
                                    </div>

                                    {!paySearchRun ? (
                                        <p className="text-center text-zinc-400 py-8">
                                            Selecione os filtros e clique em Pesquisar ou Exportar
                                        </p>
                                    ) : filteredPay.length === 0 ? (
                                        <p className="text-center text-zinc-500 py-6 border rounded-xl bg-zinc-50">
                                            Nenhum pagamento encontrado para os filtros selecionados.
                                        </p>
                                    ) : payReportType === "sintetico" ? (
                                        <div className="space-y-2">
                                            <div className="p-3 rounded-xl border bg-zinc-50 flex items-center justify-between font-bold">
                                                <span>Total no período ({filteredPay.length} atendimento(s))</span>
                                                <span className="text-emerald-700">{formatCurrency(totalPay)}</span>
                                            </div>
                                            {syntheticByProf.map((row) => (
                                                <div key={row.name} className="p-3 rounded-xl border bg-white flex items-center justify-between">
                                                    <div>
                                                        <strong>{row.name}</strong>
                                                        <span className="text-zinc-500 ml-2">({row.count} atendimento(s))</span>
                                                    </div>
                                                    <strong className="text-zinc-900">{formatCurrency(row.total)}</strong>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="space-y-2">
                                            <div className="p-3 rounded-xl border bg-zinc-50 flex items-center justify-between font-bold">
                                                <span>Total analítico ({filteredPay.length} registro(s))</span>
                                                <span className="text-emerald-700">{formatCurrency(totalPay)}</span>
                                            </div>
                                            {filteredPay.map((b) => (
                                                <div key={b.id} className="p-3 rounded-xl border bg-white flex flex-wrap items-center justify-between gap-2">
                                                    <div>
                                                        <strong>{b.clientName}</strong> • {b.professionalName}
                                                        <p className="text-zinc-500">{formatDateBR(b.date)} às {b.time} — {(b.services || []).map((s) => s.name).join(", ")}</p>
                                                    </div>
                                                    <strong className="text-zinc-900">{formatCurrency(b.totalPrice)}</strong>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })()}
                    {section === "basicos" && <BasicCadastros activeSub={basicSub} onSelectSub={setBasicSub} coupons={coupons} setCoupons={setCoupons} newCouponCode={newCouponCode} setNewCouponCode={setNewCouponCode} newCouponPct={newCouponPct} setNewCouponPct={setNewCouponPct} showToast={showToast} />}
                    {section === "relatorios" && <div className="bg-white p-5 rounded-2xl border space-y-3"><h2 className="text-base font-black">Relatórios & Exportações</h2><button type="button" onClick={() => exportCSV(`agendamentos-${adminDateFilter}.csv`, ["Data", "Hora", "Cliente", "Profissional", "Valor", "Status"], dayBookings.map((b) => [formatDateBR(b.date), b.time, b.clientName, b.professionalName, formatCurrency(b.totalPrice), b.status]))} className="px-4 py-2.5 rounded-xl bg-zinc-950 text-amber-400 text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer"><Download className="w-4 h-4" /> Exportar Dia (CSV)</button></div>}
                    {section === "mensagens" && <div className="bg-white p-5 rounded-2xl border space-y-3"><h2 className="text-base font-black">Mensagens & Avaliações</h2>{dayBookings.map((bk) => <div key={bk.id} className="p-3 rounded-xl border bg-zinc-50 flex items-center justify-between text-xs"><span><strong>{bk.time}</strong> • {bk.clientName}</span><button type="button" onClick={() => onSendGoogleReview(bk)} className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-bold cursor-pointer">Avaliação Google</button></div>)}</div>}
                    {section === "trafego_pago" && <TrafegoPago barberInfo={barberInfo} formatCurrency={formatCurrency} showToast={showToast} />}
                    {section === "ajuda" && <CentralAjudaChamados pin="3313" barberInfo={barberInfo} showToast={showToast} />}
                    <AlavancarBarbearia section={section} bookings={bookings} clientsCRM={clientsCRM} services={services} barberInfo={barberInfo} formatCurrency={formatCurrency} showToast={showToast} />
                    {section === "financeiro" && <CaixaAutomatizado bookings={bookings} services={services} barberInfo={barberInfo} formatCurrency={formatCurrency} showToast={showToast} />}
                    <AdminExtras section={section} bookings={bookings} services={services} products={products} plans={plans} formatCurrency={formatCurrency} showToast={showToast} />

                    {section === "site_app" && (
                        <div className="bg-white p-5 rounded-2xl border space-y-4 text-xs">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <h2 className="text-base font-black">Configurações do Site & App Público</h2>
                                    <p className="text-zinc-500">Gerencie a visualização pública e o acesso rápido ao site da barbearia.</p>
                                </div>
                                <button type="button" onClick={onExitAdmin} className="px-4 py-2 rounded-xl bg-zinc-950 text-amber-400 font-extrabold cursor-pointer">
                                    Abrir Site Público Agora
                                </button>
                            </div>
                            <div className="p-4 rounded-xl bg-zinc-50 border space-y-1.5">
                                <p><strong>Barbearia:</strong> {barberInfo?.name || "Kongo Barbearia"}</p>
                                <p><strong>Endereço:</strong> {barberInfo?.address || "—"}</p>
                                <p><strong>WhatsApp:</strong> {formatDisplayPhone(barberInfo?.whatsappNumber)}</p>
                            </div>
                        </div>
                    )}

                    {section === "conta" && (
                        <div className="bg-white p-5 rounded-2xl border space-y-1.5 text-xs">
                            <h2 className="text-base font-black">Minha Unidade • {barberInfo?.name || "Kongo Barbearia"}</h2>
                            <p><strong>Endereço:</strong> {barberInfo?.address || "—"}</p>
                            <p><strong>WhatsApp:</strong> {formatDisplayPhone(barberInfo?.whatsappNumber)}</p>
                        </div>
                    )}
                </main>
            </div>
        
            {quickActionModal && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 text-xs">
                    <form onSubmit={submitQuickAction} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 shadow-2xl">
                        <div className="flex items-center justify-between border-b pb-2.5">
                            <h3 className="font-black text-sm text-zinc-900">{quickActionModal === "os" ? "Nova ordem de serviço avulsa" : quickActionModal === "pacote" ? "Nova venda de pacote" : "Nova venda de assinatura"}</h3>
                            <button type="button" onClick={() => setQuickActionModal(null)} className="font-bold text-zinc-500 cursor-pointer">✕</button>
                        </div>
                        <input type="text" placeholder="Nome do cliente" value={qaClient} onChange={(e) => setQaClient(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs" />
                        <input type="tel" placeholder="WhatsApp" value={qaPhone} onChange={(e) => setQaPhone(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs" />
                        {quickActionModal === "os" ? (
                            <>
                                <select value={qaProfId} onChange={(e) => setQaProfId(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs bg-white">{(professionals || []).map((pr) => <option key={pr.id} value={pr.id}>{pr.name}</option>)}</select>
                                <select value={qaServiceId} onChange={(e) => setQaServiceId(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs bg-white">{(services || []).map((s) => <option key={s.id} value={s.id}>{s.name} - {formatCurrency(s.price)}</option>)}</select>
                            </>
                        ) : (
                            <input type="text" value={qaItemName} onChange={(e) => setQaItemName(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs" required />
                        )}
                        <input type="number" step="0.01" min="0" placeholder="Valor (R$)" value={qaAmount} onChange={(e) => setQaAmount(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs" />
                        <div className="flex justify-end gap-2 pt-2">
                            <button type="button" onClick={() => setQuickActionModal(null)} className="px-3.5 py-2 rounded-xl border font-bold text-zinc-700 cursor-pointer">Cancelar</button>
                            <button type="submit" className="px-4 py-2 rounded-xl bg-zinc-950 text-amber-400 font-extrabold cursor-pointer">Salvar</button>
                        </div>
                    </form>
                </div>
            )}
</div>
    );
}