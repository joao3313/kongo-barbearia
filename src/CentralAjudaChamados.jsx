import React, { useState } from "react";
import { BookOpen, Database, HelpCircle, LifeBuoy, Lock, Unlock, Plus, CheckCircle2, MessageCircle, Download, Upload, Search, AlertTriangle } from "lucide-react";

const GUIA_RAPIDO = [
    {
        titulo: "1. Agenda e Encaixes Rápidos",
        passos: [
            "Acesse o menu Agenda no painel lateral e escolha a data no topo.",
            "No modo Grade, clique em qualquer horário livre (+ Encaixar) para agendar um cliente na hora.",
            "Para finalizar um atendimento, clique em OK no card do agendamento ou use a estrela amarela para enviar o link de avaliação do Google no WhatsApp."
        ]
    },
    {
        titulo: "2. Ordens de Serviço e Caixa",
        passos: [
            "Em Ordens de serviço, acompanhe os atendimentos do dia e clique em Fechar para concluir e somar no faturamento.",
            "Em Contas a pagar / receber, registre entradas extras ou despesas (insumos, aluguel, produtos) para manter o saldo atualizado."
        ]
    },
    {
        titulo: "3. Serviços, Produtos e Equipe",
        passos: [
            "Cadastre novos cortes/combos em Serviços informando nome, valor e duração.",
            "Controle a quantidade disponível em Produtos ajustando o campo de estoque.",
            "Em Colaboradores, defina a porcentagem de comissão de cada barbeiro e registre férias ou folgas."
        ]
    }
];

const FAQ_LIST = [
    {
        pergunta: "Um horário não aparece disponível para agendar. O que verificar?",
        resposta: "Confira se a data selecionada no topo está correta e verifique em Colaboradores > Folgas & Exceções se não há bloqueio ativo para o profissional ou para toda a barbearia."
    },
    {
        pergunta: "Onde os dados do sistema ficam salvos?",
        resposta: "Os dados ficam armazenados localmente no navegador deste dispositivo (localStorage). Evite limpar os dados de navegação/cache sem antes exportar um backup."
    },
    {
        pergunta: "Como exportar clientes ou agendamentos para planilha?",
        resposta: "Acesse Clientes ou Relatórios e clique no botão CSV. O arquivo abre diretamente no Excel ou Google Planilhas."
    },
    {
        pergunta: "Como alterar o WhatsApp ou endereço exibido no site público?",
        resposta: "Verifique os dados da unidade em Site e App ou Minha Unidade no menu Administração."
    }
];

export default function CentralAjudaChamados({ pin = "3313", barberInfo, showToast }) {
    const [tab, setTab] = useState("guia");
    const [searchFaq, setSearchFaq] = useState("");
    const [pinInput, setPinInput] = useState("");
    const [unlocked, setUnlocked] = useState(false);

    const [tickets, setTickets] = useState(() => {
        try { return JSON.parse(localStorage.getItem("kongo_help_tickets_v1") || "[]"); } catch { return []; }
    });
    const [tituloChamado, setTituloChamado] = useState("");
    const [categoriaChamado, setCategoriaChamado] = useState("Dúvida de Uso");
    const [descricaoChamado, setDescricaoChamado] = useState("");

    const saveTickets = (next) => {
        setTickets(next);
        try { localStorage.setItem("kongo_help_tickets_v1", JSON.stringify(next)); } catch { }
    };

    const handleUnlock = (e) => {
        e.preventDefault();
        if (pinInput.trim() === String(pin)) {
            setUnlocked(true);
            setPinInput("");
            showToast?.("Acesso liberado na Central de Chamados!");
        } else {
            showToast?.("PIN incorreto. Tente novamente.");
        }
    };

    const handleCreateTicket = (e) => {
        e.preventDefault();
        if (!tituloChamado.trim() || !descricaoChamado.trim()) return;
        const novo = {
            id: "CH-" + String(Date.now()).slice(-5),
            titulo: tituloChamado.trim(),
            categoria: categoriaChamado,
            descricao: descricaoChamado.trim(),
            status: "aberto",
            data: new Date().toLocaleDateString("pt-BR")
        };
        saveTickets([novo, ...tickets]);
        setTituloChamado("");
        setDescricaoChamado("");
        showToast?.("Chamado " + novo.id + " registrado!");
    };

    const toggleTicketStatus = (id) => {
        saveTickets(tickets.map((t) => (t.id === id ? { ...t, status: t.status === "aberto" ? "resolvido" : "aberto" } : t)));
    };

    const handleExportBackup = () => {
        const dump = {};
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.startsWith("kongo_")) {
                dump[k] = localStorage.getItem(k);
            }
        }
        const blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `backup-kongo-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast?.("Backup JSON exportado!");
    };

    const handleImportBackup = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const parsed = JSON.parse(ev.target?.result || "{}");
                let count = 0;
                Object.entries(parsed).forEach(([k, v]) => {
                    if (k.startsWith("kongo_") && typeof v === "string") {
                        localStorage.setItem(k, v);
                        count++;
                    }
                });
                showToast?.(`Importação concluída (${count} blocos). Recarregue a página para atualizar.`);
            } catch {
                showToast?.("Arquivo inválido. Use um backup JSON válido.");
            }
        };
        reader.readAsText(file);
        e.target.value = "";
    };

    const sendWhatsAppSupport = () => {
        const raw = String(barberInfo?.whatsappNumber || "").replace(/\D/g, "");
        const msg = encodeURIComponent(`Olá! Preciso de suporte técnico no painel da ${barberInfo?.name || "Kongo Barbearia"}.`);
        window.open(raw ? `https://wa.me/${raw}?text=${msg}` : `https://wa.me/?text=${msg}`, "_blank", "noopener,noreferrer");
    };

    const filteredFaq = FAQ_LIST.filter(
        (item) =>
            item.pergunta.toLowerCase().includes(searchFaq.toLowerCase()) ||
            item.resposta.toLowerCase().includes(searchFaq.toLowerCase())
    );

    const tabBtn = (id) =>
        "px-3.5 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer " +
        (tab === id ? "bg-zinc-950 text-amber-400" : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200");

    return (
        <div className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4">
                <div>
                    <h2 className="text-base font-black text-zinc-900">Central de Ajuda, Migração & Chamados</h2>
                    <p className="text-xs text-zinc-500">Manual operacional, backup/importação de base e suporte técnico da unidade.</p>
                </div>
                <button type="button" onClick={sendWhatsAppSupport} className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer">
                    <MessageCircle className="w-3.5 h-3.5" /> Suporte WhatsApp
                </button>
            </div>

            <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => setTab("guia")} className={tabBtn("guia")}><BookOpen className="w-3.5 h-3.5" /> Guia Rápido</button>
                <button type="button" onClick={() => setTab("migracao")} className={tabBtn("migracao")}><Database className="w-3.5 h-3.5" /> Migração & Backup</button>
                <button type="button" onClick={() => setTab("faq")} className={tabBtn("faq")}><HelpCircle className="w-3.5 h-3.5" /> Perguntas Frequentes</button>
                <button type="button" onClick={() => setTab("chamados")} className={tabBtn("chamados")}><LifeBuoy className="w-3.5 h-3.5" /> Chamados Técnicos</button>
            </div>

            {tab === "guia" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {GUIA_RAPIDO.map((bloco, idx) => (
                        <div key={idx} className="p-4 rounded-xl border border-zinc-200 bg-zinc-50 space-y-2.5">
                            <h3 className="text-xs font-black text-zinc-900 uppercase tracking-wide">{bloco.titulo}</h3>
                            <ul className="space-y-2 text-xs text-zinc-700 list-disc pl-4">
                                {bloco.passos.map((p, i) => <li key={i}>{p}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            )}

            {tab === "migracao" && (
                <div className="space-y-4 text-xs">
                    <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/70 space-y-2">
                        <p className="font-black text-amber-900 flex items-center gap-1.5">
                            <AlertTriangle className="w-4 h-4 text-amber-600" /> Como trazer dados de outro sistema para a Kongo Barbearia
                        </p>
                        <ol className="list-decimal pl-5 space-y-1.5 text-zinc-800">
                            <li><strong>Exporte do sistema antigo:</strong> baixe os relatórios de Clientes, Serviços, Produtos e Histórico de Agendamentos em formato <strong>CSV</strong> ou <strong>Excel</strong>.</li>
                            <li><strong>Padronize os campos:</strong> garanta que datas estejam no formato <code>AAAA-MM-DD</code>, telefones com DDD e valores numéricos sem símbolos.</li>
                            <li><strong>Faça um backup antes:</strong> clique em <em>Exportar Backup JSON</em> abaixo para salvar o estado atual do painel antes de qualquer importação.</li>
                            <li><strong>Restaure ou migre:</strong> use o botão <em>Importar Backup JSON</em> para carregar uma base convertida para o formato do painel.</li>
                        </ol>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <button type="button" onClick={handleExportBackup} className="px-4 py-2.5 rounded-xl bg-zinc-950 text-amber-400 font-extrabold inline-flex items-center gap-2 cursor-pointer">
                            <Download className="w-4 h-4" /> Exportar Backup JSON
                        </button>
                        <label className="px-4 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 text-zinc-900 font-extrabold inline-flex items-center gap-2 cursor-pointer">
                            <Upload className="w-4 h-4" /> Importar Backup JSON
                            <input type="file" accept=".json" onChange={handleImportBackup} className="hidden" />
                        </label>
                    </div>
                </div>
            )}

            {tab === "faq" && (
                <div className="space-y-3 text-xs">
                    <div className="relative max-w-sm">
                        <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-2.5" />
                        <input
                            type="text"
                            placeholder="Filtrar dúvidas..."
                            value={searchFaq}
                            onChange={(e) => setSearchFaq(e.target.value)}
                            className="w-full pl-8 pr-3 py-2 rounded-xl border border-zinc-300 text-xs"
                        />
                    </div>
                    <div className="space-y-2.5">
                        {filteredFaq.map((item, idx) => (
                            <div key={idx} className="p-3.5 rounded-xl border border-zinc-200 bg-zinc-50 space-y-1">
                                <p className="font-black text-zinc-900">{item.pergunta}</p>
                                <p className="text-zinc-600 leading-relaxed">{item.resposta}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {tab === "chamados" && (
                <div className="space-y-4 text-xs">
                    {!unlocked ? (
                        <form onSubmit={handleUnlock} className="max-w-sm p-4 rounded-xl border border-zinc-200 bg-zinc-50 space-y-3">
                            <p className="font-black text-zinc-900 flex items-center gap-1.5">
                                <Lock className="w-4 h-4 text-amber-600" /> Área Restrita — Informe o PIN de Suporte
                            </p>
                            <div className="flex gap-2">
                                <input
                                    type="password"
                                    placeholder="Digite o PIN"
                                    value={pinInput}
                                    onChange={(e) => setPinInput(e.target.value)}
                                    className="flex-1 px-3 py-2 rounded-xl border border-zinc-300 bg-white text-xs"
                                />
                                <button type="submit" className="px-4 py-2 rounded-xl bg-zinc-950 text-amber-400 font-extrabold cursor-pointer">
                                    Liberar
                                </button>
                            </div>
                        </form>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <p className="font-black text-emerald-700 flex items-center gap-1.5">
                                    <Unlock className="w-4 h-4" /> Central de Chamados Desbloqueada
                                </p>
                                <button type="button" onClick={() => setUnlocked(false)} className="text-zinc-500 hover:text-zinc-800 underline cursor-pointer">
                                    Bloquear
                                </button>
                            </div>

                            <form onSubmit={handleCreateTicket} className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 p-4 rounded-xl border border-zinc-200 bg-zinc-50">
                                <input
                                    type="text"
                                    placeholder="Assunto do chamado"
                                    value={tituloChamado}
                                    onChange={(e) => setTituloChamado(e.target.value)}
                                    className="px-3 py-2 rounded-xl border border-zinc-300 bg-white text-xs"
                                    required
                                />
                                <select
                                    value={categoriaChamado}
                                    onChange={(e) => setCategoriaChamado(e.target.value)}
                                    className="px-3 py-2 rounded-xl border border-zinc-300 bg-white text-xs font-bold"
                                >
                                    <option value="Dúvida de Uso">Dúvida de Uso</option>
                                    <option value="Migração de Base">Migração de Base</option>
                                    <option value="Ajuste no Sistema">Ajuste no Sistema</option>
                                    <option value="Erro / Bug">Erro / Bug</option>
                                </select>
                                <input
                                    type="text"
                                    placeholder="Descreva o que precisa..."
                                    value={descricaoChamado}
                                    onChange={(e) => setDescricaoChamado(e.target.value)}
                                    className="px-3 py-2 rounded-xl border border-zinc-300 bg-white text-xs"
                                    required
                                />
                                <button type="submit" className="px-3 py-2 rounded-xl bg-zinc-950 text-amber-400 font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer">
                                    <Plus className="w-3.5 h-3.5" /> Abrir Chamado
                                </button>
                            </form>

                            <div className="space-y-2">
                                {tickets.length === 0 ? (
                                    <p className="text-zinc-500">Nenhum chamado registrado até o momento.</p>
                                ) : (
                                    tickets.map((t) => (
                                        <div key={t.id} className="p-3 rounded-xl border border-zinc-200 bg-white flex flex-wrap items-center justify-between gap-2">
                                            <div>
                                                <p className="font-black text-zinc-900">
                                                    {t.id} • {t.titulo} <span className="text-[11px] font-normal text-zinc-500">({t.categoria} • {t.data})</span>
                                                </p>
                                                <p className="text-zinc-600">{t.descricao}</p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => toggleTicketStatus(t.id)}
                                                className={`px-3 py-1 rounded-lg font-extrabold inline-flex items-center gap-1 cursor-pointer ${
                                                    t.status === "resolvido" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                                                }`}
                                            >
                                                <CheckCircle2 className="w-3.5 h-3.5" /> {t.status === "resolvido" ? "Resolvido" : "Aberto"}
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}