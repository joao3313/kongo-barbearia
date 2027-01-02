import AdminPanel from "./AdminPanel.jsx";
import React, { useState, useEffect, useMemo } from 'react';
import {
    Calendar,
    Clock,
    MapPin,
    Search,
    User,
    Crown,
    Star,
    CheckCircle2,
    ChevronRight,
    Images,
    Lock,
} from 'lucide-react';

const BARBER_INFO = {
    name: 'Kongo barbearia',
    shortName: 'KONGO BARBEARIA',
    address: 'Rua Sebastião Meira Barros, 1070 / barbearia - Parque Fernanda, São Paulo, SP',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Sebasti%C3%A3o+Meira+Barros,+1070,+Parque+Fernanda,+S%C3%A3o+Paulo,+SP',
    mapsEmbedUrl: 'https://maps.google.com/maps?q=Rua%20Sebastiao%20Meira%20Barros,%201070,%20Parque%20Fernanda,%20Sao%20Paulo,%20SP&t=&z=16&ie=UTF8&iwloc=&output=embed',
    whatsappNumber: '5511981155647',
    instagramUrl: 'https://www.instagram.com/kongo.barbearia/',
    googleReviewUrl: 'https://www.google.com/maps/search/?api=1&query=Kongo+Barbearia+Rua+Sebastiao+Meira+Barros+1070+Parque+Fernanda+Sao+Paulo',
    referenceUrl: 'https://kongobarbearia.bemp.online/4090-kongo-barbearia',
};

const ONLINE_PAYMENT_URL = "https://www.asaas.com/000/c/vyd4fqm9kms8pjws";

const OPENING_HOURS = [
    { day: 'Segunda', hours: '09:30 - 18:30', dayIndex: 1 },
    { day: 'Terça', hours: '09:00 - 20:00', dayIndex: 2 },
    { day: 'Quarta', hours: '09:00 - 20:00', dayIndex: 3 },
    { day: 'Quinta', hours: '09:00 - 20:00', dayIndex: 4 },
    { day: 'Sexta', hours: '08:30 - 20:00', dayIndex: 5 },
    { day: 'Sábado', hours: '08:30 - 19:30', dayIndex: 6 },
    { day: 'Domingo', hours: '09:30 - 13:00', dayIndex: 0 },
];

const INITIAL_SERVICES = [
    { id: "srv-1", name: "PROGRESSIVA", price: 80.0, duration: "15min", category: "Química" },
    { id: "srv-2", name: "Barba", price: 30.0, duration: "15min", category: "Barba" },
    { id: "srv-3", name: "COMBO 3 EM 1", price: 75.0, duration: "25min", category: "Combos" },
    { id: "srv-4", name: "Corte", price: 40.0, duration: "25min", category: "Cabelo" },
    { id: "srv-5", name: "Corte e Barba", price: 65.0, duration: "20min", category: "Combos" },
    { id: "srv-6", name: "CORTE E SOBRANCELHA", price: 50.0, duration: "15min", category: "Combos" },
    { id: "srv-7", name: "CORTE + MAQUINA NA BARBA", price: 50.0, duration: "20min", category: "Combos" },
    { id: "srv-8", name: "CORTE + PLATINADO", price: 180.0, duration: "30min", category: "Química" },
    { id: "srv-9", name: "hidratação", price: 35.0, duration: "10min", category: "Tratamento" },
    { id: "srv-10", name: "LIMPEZA DE PELE", price: 30.0, duration: "20min", category: "Estética" },
    { id: "srv-11", name: "LIMPEZA NAZAL", price: 20.0, duration: "20min", category: "Estética" },
    { id: "srv-12", name: "LUZES COMUM", price: 50.0, duration: "20min", category: "Química" },
    { id: "srv-13", name: "LUZES PLATINADA", price: 70.0, duration: "30min", category: "Química" },
    { id: "srv-14", name: "PASSAR MAQUINA NA BARBA", price: 15.0, duration: "10min", category: "Barba" },
    { id: "srv-15", name: "PENTEADO", price: 15.0, duration: "10min", category: "Acabamento" },
    { id: "srv-16", name: "PEZINHO", price: 10.0, duration: "10min", category: "Acabamento" },
    { id: "srv-17", name: "RELAXAMENTO", price: 40.0, duration: "10min", category: "Química" },
    { id: "srv-18", name: "SOBRANCELHA", price: 12.0, duration: "10min", category: "Acabamento" },
];

const INITIAL_PRODUCTS = [
    {
        id: 'prd-k1',
        brand: 'KONGO BARBEARIA',
        name: 'GELATINA PARA CACHOS',
        description: 'Definição duradoura, controle de frizz e brilho natural para cabelos cacheados e crespos.',
        price: 25.0,
        points: null,
    },
    {
        id: 'prd-k2',
        brand: 'KONGO BARBEARIA',
        name: 'KIT HIDRATAÇÃO',
        description: 'Tratamento completo para recuperação, maciez e alinhamento dos fios.',
        price: 65.0,
        points: null,
    },
    {
        id: 'prd-k3',
        brand: 'ACESSÓRIOS',
        name: 'PENTE GARFO',
        description: 'Ideal para dar volume, alinhar e finalizar cortes afro, crespos e cacheados.',
        price: 22.0,
        points: null,
    },
    {
        id: 'prd-k4',
        brand: 'KONGO GROOMING',
        name: 'POMADA',
        description: 'Modelagem profissional com fixação firme e acabamento limpo.',
        price: 25.0,
        points: '1 pontos',
    },
    {
        id: 'prd-k5',
        brand: 'KONGO GROOMING',
        name: 'POMADA EM PÓ',
        description: 'Efeito matte instantâneo, volume na raiz e textura seca sem pesar nos fios.',
        price: 30.0,
        points: null,
    },
    {
        id: 'prd-k6',
        brand: 'TRATAMENTO',
        name: 'SHAMPOO CASPA',
        description: 'Limpeza profunda do couro cabeludo com ação refrescante e controle da descamação.',
        price: 40.0,
        points: null,
    },
    {
        id: 'prd-2',
        brand: 'KONGO BEARD',
        name: 'Óleo Hidratante para Barba 30ml',
        description: 'Hidrata os fios da barba, evita coceira e deixa aroma amadeirado.',
        price: 38.0,
        points: null,
    },
    {
        id: 'prd-3',
        brand: 'KONGO GROOMING',
        name: 'Balm Pós-Barba Refrescante 100ml',
        description: 'Acalma a pele após o barbear com toque seco e mentolado.',
        price: 35.0,
        points: null,
    },
];

const SUBSCRIPTION_PLANS = [
    { id: "plan-1", name: "BLACK99", price: 99.9, period: "/mês", highlight: false, benefits: ["Cortes de cabelo ilimitados durante o mês", "Agendamento prioritário pelo site", "10% de desconto em produtos"] },
    { id: "plan-2", name: "Black corte+barba", price: 149.9, period: "/mês", highlight: true, benefits: ["Corte e Barba ilimitados o mês inteiro", "Agendamento prioritário pelo site", "10% de desconto em produtos"] },
    { id: "plan-3", name: "CORTE PAI E FILHO", price: 129.9, period: "/mês", highlight: false, benefits: ["Cortes mensais para Pai e Filho", "Atendimento no Espaço Kids com carrinhos", "Agendamento prioritário"] },
    { id: "plan-4", name: "DIAMANTE", price: 220.0, period: "/mês", highlight: true, benefits: ["Corte, Barba e Sobrancelha ilimitados", "Hidratação capilar inclusa no mês", "15% de desconto em produtos", "Bebida cortesia a cada visita"] },
    { id: "plan-5", name: "Na Régua", price: 180.0, period: "/mês", highlight: false, benefits: ["Corte, Barba e Pezinho ilimitados", "Visual sempre alinhado toda semana", "10% de desconto em produtos"] },
    { id: "plan-6", name: "Plano Cheke mate", price: 270.0, period: "/mês", highlight: false, benefits: ["Experiência VIP completa Kongo Barbearia", "Todos os serviços de cabelo e barba inclusos", "20% de desconto em produtos exclusivos"] },
    { id: "plan-7", name: "Premium", price: 119.9, period: "/mês", highlight: false, benefits: ["Cortes ilimitados + Sobrancelha na navalha", "Agendamento prioritário pelo site", "10% de desconto em produtos"] },
    { id: "plan-8", name: "Premium corte+barba", price: 169.9, period: "/mês", highlight: false, benefits: ["Corte, Barba e Sobrancelha ilimitados", "Toalha quente e barboterapia inclusa", "15% de desconto em produtos"] },
    { id: "plan-9", name: "Sempre alinhado", price: 160.0, period: "/mês", highlight: false, benefits: ["Manutenção semanal de corte e acabamento", "Barba alinhada durante todo o mês", "Agendamento prioritário"] },
];

const INITIAL_PROFESSIONALS = [
    {
        id: "prof-1",
        name: "SAMUKA",
        role: "Barbeiro Master • Degradê & Química",
        avatarInitials: "SM",
        photo: "/samuka.jpg.png",
        rating: "5.0",
        specialties: ["Corte", "PROGRESSIVA", "COMBO 3 EM 1", "Barba"],
    },
    {
        id: "prof-2",
        name: "SILAS",
        role: "Barbeiro • Barboterapia & Corte Infantil",
        avatarInitials: "SL",
        photo: "/sila.jpg.png",
        rating: "5.0",
        specialties: ["Barba", "Corte", "Corte Infantil (Carrinho)", "Sobrancelha na Navalha"],
    },
];

const GALLERY_PHOTOS = [
    {
        id: "gal-banner",
        title: "Ambiente Kongo Barbearia & Sinuca",
        url: "https://i.postimg.cc/K83XYhYH/banner1.jpg",
    },
    {
        id: "gal-1",
        title: "Kongo Barbearia - Foto 1",
        url: "https://i.postimg.cc/ThqDV42T/foto1-jpg.png",
    },
    {
        id: "gal-2",
        title: "Kongo Barbearia - Foto 2",
        url: "https://i.postimg.cc/mhNHY5Zb/foto2-jpg.png",
    },
    {
        id: "gal-3",
        title: "Kongo Barbearia - Foto 3",
        url: "https://i.postimg.cc/RqQH7DC0/foto3-jpg.png",
    },
    {
        id: "gal-4",
        title: "Kongo Barbearia - Foto 4",
        url: "https://i.postimg.cc/DmdXrMfv/foto4-jpg.png",
    },
    {
        id: "gal-5",
        title: "Kongo Barbearia - Foto 5",
        url: "https://i.postimg.cc/0rdwYB55/foto5-jpg.png",
    },
    {
        id: "gal-6",
        title: "Kongo Barbearia - Foto 6",
        url: "https://i.postimg.cc/7bM23WPY/foto6-jpg.png",
    },
];

const TIME_SLOTS = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
];

const formatCurrency = (val) =>
    Number(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const getTodayISO = () => {
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offset).toISOString().split('T')[0];
};

const formatDateBR = (isoDate) => {
    if (!isoDate) return '';
    const [y, m, d] = isoDate.split('-');
    return `${d}/${m}/${y}`;
};

function InstagramIcon({ className = "w-3.5 h-3.5" }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
    );
}

function WhatsAppIcon({ className = "w-3.5 h-3.5" }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.458 3.475 1.328 4.988L2 22l5.184-1.359a9.93 9.93 0 0 0 4.847 1.258h.004c5.515 0 9.968-4.453 9.968-9.969A9.91 9.91 0 0 0 19.08 4.91 9.903 9.903 0 0 0 12.031 2zm5.816 14.273c-.246.692-1.428 1.324-1.978 1.406-.506.076-1.147.108-1.852-.116-.428-.136-.977-.318-1.682-.622-2.961-1.278-4.895-4.262-5.043-4.459-.148-.197-1.205-1.603-1.205-3.058 0-1.454.762-2.169 1.032-2.465.271-.296.591-.37.788-.37.197 0 .394.002.566.01.182.009.425-.069.665.507.246.591.837 2.046.911 2.194.074.148.123.32.025.517-.099.197-.148.32-.296.493-.148.172-.311.385-.444.517-.148.148-.302.308-.13.604.173.296.766 1.264 1.645 2.047 1.13 1.007 2.083 1.319 2.379 1.467.296.148.468.123.64-.074.173-.197.739-.862.936-1.158.197-.296.394-.246.665-.148.271.099 1.724.813 2.02.961.296.148.493.222.566.345.074.123.074.714-.172 1.406z" />
        </svg>
    );
}

function KongoLogo({ size = 'md' }) {
    const isLarge = size === 'lg';
    const [useFallbackSvg, setUseFallbackSvg] = useState(false);

    return (
        <div className="w-full h-full flex flex-col items-center justify-center select-none">
            {!useFallbackSvg ? (
                <img
                    src="/logo-kongo.png"
                    alt="Kongo Barbearia"
                    onError={() => setUseFallbackSvg(true)}
                    className={isLarge ? 'h-36 sm:h-40 w-auto object-contain drop-shadow-md scale-105' : 'w-18 h-18 sm:w-20 sm:h-20 object-contain scale-125 drop-shadow-sm'}
                />
            ) : (
                <svg
                    viewBox={isLarge ? '45 12 330 268' : '125 14 170 212'}
                    className={isLarge ? 'w-64 sm:w-72 h-auto drop-shadow-md' : 'w-16 h-16 sm:w-18 sm:h-18 drop-shadow-sm'}
                    aria-label="Kongo Barbearia"
                >
                    <defs>
                        <linearGradient id="kongoGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#92400e" />
                            <stop offset="22%" stopColor="#f59e0b" />
                            <stop offset="42%" stopColor="#fef08a" />
                            <stop offset="58%" stopColor="#b45309" />
                            <stop offset="78%" stopColor="#fde047" />
                            <stop offset="100%" stopColor="#78350f" />
                        </linearGradient>
                        <linearGradient id="kongoGoldBright" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#b45309" />
                            <stop offset="45%" stopColor="#facc15" />
                            <stop offset="70%" stopColor="#fef9c3" />
                            <stop offset="100%" stopColor="#a16207" />
                        </linearGradient>
                    </defs>

                    <path
                        d="M168 68 L155 34 L184 50 L210 20 L236 50 L265 34 L252 68 Z"
                        fill="url(#kongoGoldBright)"
                    />
                    <rect x="169" y="71" width="82" height="6" rx="2" fill="url(#kongoGoldGrad)" />

                    <path
                        d="M132 85 L174 85 L174 128 L206 105 L206 126 L181 142 L206 160 L206 218 L188 205 L188 164 L174 154 L174 195 L146 175 L146 102 L132 85 Z"
                        fill="url(#kongoGoldGrad)"
                    />
                    <path
                        d="M214 85 L288 85 L274 102 L265 102 L265 135 L254 144 L268 153 L268 182 L214 218 L214 197 L249 174 L249 156 L228 156 L228 139 L247 139 L247 104 L232 104 L232 184 L214 195 Z"
                        fill="url(#kongoGoldGrad)"
                    />

                    {isLarge && (
                        <text
                            x="210"
                            y="265"
                            textAnchor="middle"
                            fill="url(#kongoGoldGrad)"
                            fontFamily="Georgia, 'Times New Roman', serif"
                            fontWeight="bold"
                            fontSize="31"
                            letterSpacing="2.5"
                        >
                            KONGO BARBEARIA
                        </text>
                    )}
                </svg>
            )}
        </div>
    );
}

function getProfessionalWhatsAppNumber(profName) {
    const n = String(profName || "").toUpperCase();
    if (n.includes("SAMUKA")) return BARBER_INFO.whatsappNumber;
    if (n.includes("SILAS")) return BARBER_INFO.whatsappNumber;
    return BARBER_INFO.whatsappNumber;
}

function buildCancelWhatsAppUrl(bk) {
    const phone = getProfessionalWhatsAppNumber(bk.professionalName);
    const srvLines = (bk.services || []).map((s) => "• " + s.name + " (" + formatCurrency(s.price) + ")").join("\n");
    const text =
        "❌ *CANCELAMENTO DE AGENDAMENTO - KONGO BARBEARIA*\n\n" +
        "Profissional: *" + bk.professionalName + "*\n" +
        "Cliente: *" + bk.clientName + "* (" + bk.clientPhone + ")\n" +
        "Data e Horário cancelado: *" + formatDateBR(bk.date) + "* às *" + bk.time + "*\n" +
        "Serviços:\n" + srvLines;
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
}

function getClosedBookingReason(dateStr, timeSlot) {
    if (!dateStr) return null;
    const parts = String(dateStr).split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    const targetDate = new Date(parts[0], parts[1] - 1, parts[2]);
    const dayOfWeek = targetDate.getDay();
    const schedule = OPENING_HOURS.find((h) => h.dayIndex === dayOfWeek);
    if (!schedule) return "Barbearia fechada nesta data.";

    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const targetMidnight = new Date(parts[0], parts[1] - 1, parts[2]);

    if (targetMidnight < todayMidnight) {
        return "Não é possível agendar em uma data que já passou.";
    }

    const [, endStr] = schedule.hours.split(" - ");
    const [eh, em] = endStr.split(":").map(Number);
    const closeMinutes = eh * 60 + em;

    if (targetMidnight.getTime() === todayMidnight.getTime()) {
        const nowMinutes = now.getHours() * 60 + now.getMinutes();
        if (nowMinutes >= closeMinutes) {
            return "Salão fechado (" + schedule.day + " fecha às " + endStr + "). Agende para o próximo dia disponível.";
        }
        if (timeSlot) {
            const [sh, sm] = String(timeSlot).split(":").map(Number);
            const slotMinutes = sh * 60 + sm;
            if (slotMinutes <= nowMinutes) {
                return "O horário " + timeSlot + " já passou para hoje.";
            }
        }
    }

    if (timeSlot) {
        const [sh, sm] = String(timeSlot).split(":").map(Number);
        const slotMinutes = sh * 60 + sm;
        if (slotMinutes >= closeMinutes) {
            return "O horário " + timeSlot + " é após o fechamento (" + endStr + ").";
        }
    }

    return null;
}

function getDayOffReason(profId, dateStr) {
    if (!profId || !dateStr) return null;
    const s = String(dateStr).trim().slice(0, 10);
    let iso = s;
    let dayOfWeek = -1;
    if (s.includes("-")) {
        const p = s.split("-").map(Number);
        if (p.length === 3 && !p.some(isNaN)) {
            dayOfWeek = new Date(p[0], p[1] - 1, p[2]).getDay();
        }
    } else if (s.includes("/")) {
        const p = s.split("/").map(Number);
        if (p.length === 3 && !p.some(isNaN)) {
            dayOfWeek = new Date(p[2], p[1] - 1, p[0]).getDay();
            iso = String(p[2]).padStart(4, "0") + "-" + String(p[1]).padStart(2, "0") + "-" + String(p[0]).padStart(2, "0");
        }
    }
    const prof = INITIAL_PROFESSIONALS.find((p) => p.id === profId || String(p.name).toUpperCase().includes(String(profId).toUpperCase()));
    const profName = prof ? prof.name.toUpperCase() : String(profId).toUpperCase();
    const resolvedId = prof ? prof.id : profId;

    try {
        const raw = localStorage.getItem("kongo_dayoff_exceptions_v1");
        const exceptions = raw ? JSON.parse(raw) : [];
        const match = exceptions.find((ex) => {
            const sameProf = ex.profId === "all" || ex.profId === resolvedId;
            const start = ex.startDate || ex.date;
            const end = ex.endDate || ex.startDate || ex.date;
            return sameProf && start && iso >= start && iso <= end;
        });
        if (match) {
            const label = prof ? prof.name : "Profissional";
            return label + " indisponível (" + (match.reason || "Folga / Exceção") + ").";
        }
    } catch { }

    if (dayOfWeek === -1) return null;
    if (profName.includes("SAMUKA") && dayOfWeek === 1) return "SAMUKA está de folga às segundas-feiras.";
    if (profName.includes("SILAS") && dayOfWeek === 3) return "SILAS está de folga às quartas-feiras.";
    return null;
}

function getAlternativeProfessional(profId) {
    const list = typeof INITIAL_PROFESSIONALS !== "undefined" ? INITIAL_PROFESSIONALS : [];
    return list.find((p) => p.id !== profId) || list[0];
}

function resolveSmartServices(currentIds, clickedId, catalog) {
    const list = Array.isArray(catalog) ? catalog : [];
    if (currentIds.includes(clickedId)) {
        return { nextIds: currentIds.filter((id) => id !== clickedId), msg: null, added: false };
    }
    const norm = (s) => String(s || "").toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    const getComponents = (name) => {
        const n = norm(name);
        if (n.includes("COMBO 3 EM 1")) return ["CORTE", "BARBA", "SOBRANCELHA"];
        if (n.includes("CORTE E BARBA")) return ["CORTE", "BARBA"];
        if (n.includes("CORTE E SOBRANCELHA") || n.includes("CORTE E SOBRANCEL")) return ["CORTE", "SOBRANCELHA"];
        if (n.includes("CORTE + MAQUINA NA BARBA")) return ["CORTE", "PASSAR MAQUINA NA BARBA"];
        if (n.includes("CORTE + PLATINADO")) return ["CORTE", "PLATINADO"];
        if (n === "CORTE") return ["CORTE"];
        if (n === "BARBA") return ["BARBA"];
        if (n === "SOBRANCELHA") return ["SOBRANCELHA"];
        if (n.includes("PASSAR MAQUINA NA BARBA")) return ["PASSAR MAQUINA NA BARBA"];
        return [n];
    };
    const clickedSrv = list.find((s) => s.id === clickedId);
    if (!clickedSrv) return { nextIds: [...currentIds, clickedId], msg: null, added: true };
    const clickedComps = getComponents(clickedSrv.name);
    const selectedSrvs = currentIds.map((id) => list.find((s) => s.id === id)).filter(Boolean);
    const coveringCombo = selectedSrvs.find((sel) => {
        const selComps = getComponents(sel.name);
        return selComps.length > clickedComps.length && clickedComps.every((comp) => selComps.includes(comp));
    });
    if (coveringCombo) {
        return {
            nextIds: currentIds,
            msg: clickedSrv.name + " já está incluso em " + coveringCombo.name + " (sem cobrança duplicada)!",
            added: false,
        };
    }
    const absorbed = selectedSrvs.filter((sel) => {
        const selComps = getComponents(sel.name);
        return clickedComps.length > selComps.length && selComps.every((comp) => clickedComps.includes(comp));
    });
    if (absorbed.length > 0) {
        const absorbedIds = absorbed.map((a) => a.id);
        const prevSum = absorbed.reduce((acc, a) => acc + Number(a.price || 0), 0);
        const diff = Number(clickedSrv.price || 0) - prevSum;
        const diffLabel = diff >= 0 ? "+ " + formatCurrency(diff) : "desconto de " + formatCurrency(Math.abs(diff));
        const nextIds = currentIds.filter((id) => !absorbedIds.includes(id)).concat(clickedId);
        return {
            nextIds,
            msg: clickedSrv.name + " aplicado substituindo " + absorbed.map((a) => a.name).join(" + ") + " (" + diffLabel + ")!",
            added: true,
        };
    }
    return {
        nextIds: [...currentIds, clickedId],
        msg: clickedSrv.name + " adicionado! Selecione mais serviços ou clique em Finalizar.",
        added: true,
    };
}

function formatWhatsAppPhone(value) {
    const digits = String(value || "").replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "").slice(0, 11);
    if (!digits) return "";
    if (digits.length <= 2) return "(" + digits;
    if (digits.length <= 6) return "(" + digits.slice(0, 2) + ") " + digits.slice(2);
    if (digits.length <= 10) return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 6) + "-" + digits.slice(6);
    return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 7) + "-" + digits.slice(7);
}

/**
 * Gera a URL de aviso no WhatsApp (wa.me) quando um agendamento é alterado ou cancelado.
 * - Normaliza o telefone (somente dígitos + DDI 55).
 * - Monta a mensagem com cliente, profissional, data/hora e serviços.
 */
const buildBookingWhatsAppUrl = (b, type, shop = "") => {
  const d = String(b?.phone || shop || "").replace(/\D/g, "");
  const ph = d.startsWith("55") ? d : `55${d}`;
  const sv = Array.isArray(b?.services) ? b.services.map((s) => s.name || s).join(", ") : (b?.serviceName || "Serviço");
  const head = type === "cancel" ? "❌ *AGENDAMENTO CANCELADO — Kongo Barbearia*" : "🔄 *AGENDAMENTO ALTERADO — Kongo Barbearia*";
  const msg = encodeURIComponent([head, `Cliente: ${b?.clientName || b?.name || "Cliente"}`, `Profissional: ${b?.professional || b?.barber || "Equipe"}`, `Data/Hora: ${b?.date || ""} às ${b?.time || ""}`, `Serviços: ${sv}`].join("\n"));
  return d ? `https://wa.me/${ph}?text=${msg}` : `https://wa.me/?text=${msg}`;
};
/**
 * Gera a URL do Google Agenda (action=TEMPLATE) para registrar alteração ou cancelamento.
 * - Aceita data em DD/MM/YYYY ou YYYY-MM-DD.
 * - Define duração padrão de 45 minutos a partir do horário selecionado.
 */
const buildGoogleCalendarUrl = (b, type) => {
  const raw = String(b?.date || "");
  const [y, m, d] = raw.includes("/") ? raw.split("/").reverse() : raw.split("-");
  const [hh = "09", mm = "00"] = String(b?.time || "09:00").split(":");
  if (!y || !m || !d) return "https://calendar.google.com/calendar/render";
  const s = new Date(Number(y), Number(m) - 1, Number(d), Number(hh), Number(mm), 0);
  const e = new Date(s.getTime() + 45 * 60 * 1000);
  const f = (dt) => `${dt.getFullYear()}${String(dt.getMonth()+1).padStart(2,"0")}${String(dt.getDate()).padStart(2,"0")}T${String(dt.getHours()).padStart(2,"0")}${String(dt.getMinutes()).padStart(2,"0")}00`;
  const title = encodeURIComponent(`${type === "cancel" ? "[CANCELADO] " : "[ALTERADO] "}Kongo Barbearia - ${b?.clientName || b?.name || "Cliente"}`);
  const details = encodeURIComponent(`Profissional: ${b?.professional || b?.barber || ""}\nWhatsApp: ${b?.phone || ""}`);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${f(s)}/${f(e)}&details=${details}`;
};
/**
 * Valida o login do modal 'Acesso Administrativo'.
 * 1) Consulta usuários cadastrados em localStorage ('kongo_access_users_v1') com active !== false.
 * 2) Aceita login completo ou apenas o trecho antes de '@'.
 * 3) Como fallback, valida 'admin' / 'admin@kongo' com 'kongo_custom_admin_pass' ou 'kongo2026'.
 */
const kongoVerifyAdminLogin = (loginInput, passInput, fallbackAdminPass) => {
  const login = String(loginInput || "").trim().toLowerCase();
  const pass = String(passInput || "").trim();
  if (!login || !pass) return null;
  try {
    const users = JSON.parse(localStorage.getItem("kongo_access_users_v1") || "[]");
    if (Array.isArray(users)) {
      const matched = users.find((u) => {
        if (!u || u.active === false) return false;
        const uLogin = String(u.login || u.user || u.email || "").trim().toLowerCase();
        const uPass = String(u.password ?? u.pin ?? "kongo2026").trim();
        const loginOk = uLogin === login || uLogin.split("@")[0] === login;
        return loginOk && uPass === pass;
      });
      if (matched) return matched;
    }
  } catch {}
  let customAdminPass = "";
  try { customAdminPass = localStorage.getItem("kongo_custom_admin_pass") || ""; } catch {}
  const adminPass = customAdminPass || fallbackAdminPass || "kongo2026";
  if ((login === "admin" || login === "admin@kongo") && pass === adminPass) {
    return { id: "usr-1", name: "Admin Principal", login: "admin@kongo", role: "Administrador (Acesso Total)", active: true };
  }
  return null;
};
export default function App() {
    const [activeTab, setActiveTab] = useState(() => {
        try {
            return localStorage.getItem('kongo_active_tab') || 'servicos';
        } catch {
            return 'servicos';
        }
    });

    const [searchTerm, setSearchTerm] = useState('');
    const [services, setServices] = useState(() => {
        try {
            const saved = localStorage.getItem('kongo_services_v2');
            return saved ? JSON.parse(saved) : INITIAL_SERVICES;
        } catch {
            return INITIAL_SERVICES;
        }
    });

    const [bookings, setBookings] = useState(() => {
        try {
            const saved = localStorage.getItem('kongo_bookings_v1');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const [selectedProducts, setSelectedProducts] = useState([]);
    const [onlinePaymentMethod, setOnlinePaymentMethod] = useState("PIX Online");
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [awaitingAsaasPayment, setAwaitingAsaasPayment] = useState(false);
    const [paymentReceipt, setPaymentReceipt] = useState(null);
    const [paymentModalInfo, setPaymentModalInfo] = useState({ title: "", amount: 0 });
    const [isGalleryOpen, setIsGalleryOpen] = useState(false);

    const [checkingAsaasStatus, setCheckingAsaasStatus] = useState(false);
    const [asaasPaymentId] = useState("");
    const [receiptProofFile, setReceiptProofFile] = useState(null);
    const [paymentDeclarationChecked, setPaymentDeclarationChecked] = useState(false);
    const [proofError, setProofError] = useState("");
    const [receiptSentToWhatsApp, setReceiptSentToWhatsApp] = useState(false);

    // Modal de Agendamento
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const [selectedServiceIds, setSelectedServiceIds] = useState([]);
    const [selectedProfId, setSelectedProfId] = useState(INITIAL_PROFESSIONALS[0].id);
    const [bookingDate, setBookingDate] = useState(getTodayISO());
    const [bookingTime, setBookingTime] = useState('');
    const [clientName, setClientName] = useState('');
    const [clientPhone, setClientPhone] = useState('');
    const [confirmedBooking, setConfirmedBooking] = useState(null);
    const [isConsultOpen, setIsConsultOpen] = useState(false);
    const [calendarSyncNotice, setCalendarSyncNotice] = useState(null);
    const [consultQuery, setConsultQuery] = useState("");
    const [editingBookingId, setEditingBookingId] = useState(null);
    const [confirmCancelId, setConfirmCancelId] = useState(null);
    const [editProfId, setEditProfId] = useState("");
    const [editDate, setEditDate] = useState("");
    const [editTime, setEditTime] = useState("");

    // Admin / Minha Conta
    const [isAdminView, setIsAdminView] = useState(() => {
        try {
            return localStorage.getItem("kongo_admin_view") === "true";
        } catch {
            return false;
        }
    });
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [isClientMenuOpen, setIsClientMenuOpen] = useState(false);
    const [clientModalSection, setClientModalSection] = useState(null);
    const [clientProfile, setClientProfile] = useState(() => {
        try {
            const saved = localStorage.getItem("kongo_client_profile_v1");
            return saved ? JSON.parse(saved) : { name: "", phone: "", email: "", password: "", balance: 0, plan: "Nenhum plano ativo" };
        } catch {
            return { name: "", phone: "", email: "", password: "", balance: 0, plan: "Nenhum plano ativo" };
        }
    });
    const [clientLoggedIn, setClientLoggedIn] = useState(() => {
        try { return localStorage.getItem("kongo_client_auth") === "true"; } catch { return false; }
    });
    const [clientNewPass, setClientNewPass] = useState("");
    const [isAdmin] = useState(() => localStorage.getItem("kongo_admin_auth") === "true");
    const [adminUser, setAdminUser] = useState(() => localStorage.getItem("kongo_saved_user") || "");
    const [adminPass, setAdminPass] = useState(() => localStorage.getItem("kongo_saved_pass") || "");
    const [rememberLogin, setRememberLogin] = useState(() => localStorage.getItem("kongo_remember_login") !== "false");
    const [showForgotPass, setShowForgotPass] = useState(false);
    const [adminPassword, setAdminPassword] = useState(() => localStorage.getItem("kongo_custom_admin_pass") || (typeof localStorage !== "undefined" && localStorage.getItem("kongo_custom_admin_pass") || "kongo2026"));
    const [newAdminPassInput, setNewAdminPassInput] = useState("");
    const [loginError, setLoginError] = useState('');
    const [adminDateFilter, setAdminDateFilter] = useState(getTodayISO());
    const [newServiceName, setNewServiceName] = useState('');
    const [newServicePrice, setNewServicePrice] = useState('');
    const [newServiceDuration, setNewServiceDuration] = useState('30min');
    const [dayOffExceptions, setDayOffExceptions] = useState(() => {
        try {
            const saved = localStorage.getItem("kongo_dayoff_exceptions_v1");
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });
    const [excProfId, setExcProfId] = useState(INITIAL_PROFESSIONALS[0].id);
    const [excStartDate, setExcStartDate] = useState(getTodayISO());
    const [excEndDate, setExcEndDate] = useState(getTodayISO());
    const [excReason, setExcReason] = useState("Férias");

    const [toastMsg, setToastMsg] = useState('');

    const showToast = (msg) => {
        setToastMsg(msg);
        setTimeout(() => setToastMsg(''), 3500);
    };

    useEffect(() => {
        try {
            localStorage.setItem("kongo_admin_view", String(isAdminView));
        } catch { }
    }, [isAdminView]);

    useEffect(() => {
        try {
            localStorage.setItem('kongo_active_tab', activeTab);
        } catch { }
    }, [activeTab]);

    useEffect(() => {
        try {
            localStorage.setItem('kongo_services_v2', JSON.stringify(services));
        } catch { }
    }, [services]);

    useEffect(() => {
        try {
            localStorage.setItem("kongo_dayoff_exceptions_v1", JSON.stringify(dayOffExceptions));
        } catch { }
    }, [dayOffExceptions]);

    useEffect(() => {
        try {
            localStorage.setItem('kongo_bookings_v1', JSON.stringify(bookings));
        } catch { }
    }, [bookings]);

    const filteredServices = useMemo(() => {
        const q = searchTerm.trim().toLowerCase();
        if (!q) return services;
        return services.filter(
            (s) => s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
        );
    }, [services, searchTerm]);

    const selectedServicesList = useMemo(
        () => services.filter((s) => selectedServiceIds.includes(s.id)),
        [services, selectedServiceIds]
    );

    const bookingTotal = useMemo(
        () => selectedServicesList.reduce((acc, s) => acc + Number(s.price), 0),
        [selectedServicesList]
    );

    const productsTotal = useMemo(
        () => selectedProducts.reduce((acc, p) => acc + Number(p.price || 0) * Number(p.qty || 1), 0),
        [selectedProducts]
    );

    const isProofReady = Boolean(
        paymentReceipt?.verifiedPaid ||
        receiptSentToWhatsApp ||
        (paymentDeclarationChecked && receiptProofFile)
    );
    const isPaidButtonBlocked = !isProofReady;

    const buildReceiptWhatsAppUrl = (rc) => {
        if (!rc) return "https://wa.me/" + BARBER_INFO.whatsappNumber;
        const header = rc.verifiedPaid
            ? "✅ *COMPROVANTE DE PAGAMENTO CONFIRMADO - KONGO BARBEARIA*"
            : "⏳ *ENVIO DE COMPROVANTE (AGUARDANDO CONFERÊNCIA) - KONGO BARBEARIA*";
        const lines = [
            header,
            "Protocolo: *" + rc.code + "*",
            "Emitido em: " + rc.issuedAt,
            "Cliente: *" + rc.clientName + "*" + (rc.clientPhone ? " (" + rc.clientPhone + ")" : ""),
            rc.professionalName ? "Profissional: *" + rc.professionalName + "*" : "",
            rc.bookingDate ? "Agendamento: *" + rc.bookingDate + "*" + (rc.bookingTime ? " às *" + rc.bookingTime + "*" : "") : "",
            "Serviço/Item: *" + rc.items + "*",
            "Valor: *" + formatCurrency(rc.amount) + "*",
            "Forma de Pagamento: *" + rc.method + " (Asaas)*",
            rc.proofFileName ? "Comprovante: *" + rc.proofFileName + "*" : "",
        ].filter(Boolean).join("\n");
        return "https://wa.me/" + BARBER_INFO.whatsappNumber + "?text=" + encodeURIComponent(lines);
    };

    const handleProofFileChange = (e) => {
        const file = e.target.files && e.target.files[0];
        setProofError("");
        if (!file) {
            setReceiptProofFile(null);
            return;
        }
        const allowed = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
        if (!allowed.includes(file.type)) {
            setProofError("Envie apenas imagem (JPG, PNG, WEBP) ou PDF do comprovante.");
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            setProofError("O comprovante deve ter no máximo 5 MB.");
            return;
        }
        setReceiptProofFile({ name: file.name, sizeKb: Math.round(file.size / 1024), type: file.type });
    };

    const handleRequestReceiptWithProof = async () => {
        setProofError("");
        let apiConfirmed = false;
        let apiStatusText = "SEM_CONFIRMACAO_API";

        if (asaasPaymentId) {
            setCheckingAsaasStatus(true);
            try {
                const resp = await fetch("/api/asaas-status?id=" + encodeURIComponent(asaasPaymentId));
                const data = await resp.json().catch(() => ({}));
                apiStatusText = data.status || "NAO_CONFIRMADO";
                apiConfirmed = Boolean(resp.ok && data.isPaid);
            } catch {
                apiStatusText = "ERRO_CONSULTA";
            } finally {
                setCheckingAsaasStatus(false);
            }
        }

        if (!apiConfirmed && (!paymentDeclarationChecked || !receiptProofFile)) {
            setProofError("Obrigatório: marque a confirmação e anexe o comprovante (imagem ou PDF) para enviar à conferência.");
            return;
        }

        const now = new Date();
        const issuedAt = now.toLocaleDateString("pt-BR") + " às " + now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
        const code = "KNG-" + String(Date.now()).slice(-6);
        const profObj = INITIAL_PROFESSIONALS.find((pr) => pr.id === selectedProfId);

        setReceiptSentToWhatsApp(false);
        setPaymentReceipt({
            code,
            issuedAt,
            verifiedPaid: apiConfirmed,
            statusLabel: apiConfirmed ? "PAGO" : "AGUARDANDO CONFERÊNCIA",
            apiStatusText,
            proofFileName: receiptProofFile ? receiptProofFile.name : "Confirmado via API Asaas",
            clientName: (confirmedBooking?.clientName || clientName || "Cliente").trim(),
            clientPhone: confirmedBooking?.clientPhone || clientPhone || "",
            professionalName: confirmedBooking?.professionalName || profObj?.name || "Equipe Kongo",
            bookingDate: confirmedBooking?.date ? formatDateBR(confirmedBooking.date) : (bookingDate ? formatDateBR(bookingDate) : ""),
            bookingTime: confirmedBooking?.time || bookingTime || "",
            items: paymentModalInfo.title || selectedServicesList.map((s) => s.name).join(", ") || "Atendimento Kongo Barbearia",
            amount: Number(paymentModalInfo.amount || bookingTotal || 0),
            method: onlinePaymentMethod || "Pagamento Online Asaas",
        });
        setAwaitingAsaasPayment(false);
        showToast("Comprovante " + code + " registrado para conferência.");
    };

    const openDynamicAsaasCheckout = async () => {
        const amount = Number(paymentModalInfo.amount || 0);
        const fallbackUrl = ONLINE_PAYMENT_URL || "https://www.asaas.com/000/c/vyd4fqm9kms8pjws";
        if (amount < 5) {
            window.open(fallbackUrl, "_blank", "noopener,noreferrer");
            return;
        }
        try { navigator.clipboard?.writeText(amount.toFixed(2).replace(".", ",")); } catch { }
        let targetUrl = fallbackUrl;
        try {
            const isCard = String(onlinePaymentMethod || "").toLowerCase().includes("cart");
            const isPix = String(onlinePaymentMethod || "").toLowerCase().includes("pix");
            const billingType = isCard ? "CREDIT_CARD" : isPix ? "PIX" : "UNDEFINED";
            const resp = await fetch("/api/asaas-checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    customerName: clientName || confirmedBooking?.clientName || "Cliente Kongo Barbearia",
                    customerPhone: clientPhone || confirmedBooking?.clientPhone || "",
                    description: "Kongo Barbearia - " + (paymentModalInfo.title || "Atendimento"),
                    value: amount,
                    billingType,
                }),
            });
            const data = await resp.json().catch(() => ({}));
            if (resp.ok && data.invoiceUrl) {
                targetUrl = data.invoiceUrl;
            }
        } catch { }
        setAwaitingAsaasPayment(true);
        window.open(targetUrl, "_blank", "noopener,noreferrer");
    };

    const openBookingModal = (preselectedServiceId = null, preselectedProfId = null) => {
        setConfirmedBooking(null);
        if (preselectedServiceId) {
            setSelectedServiceIds([preselectedServiceId]);
        } else if (selectedServiceIds.length === 0 && services.length > 0) {
            setSelectedServiceIds([services[0].id]);
        }
        if (preselectedProfId) {
            setSelectedProfId(preselectedProfId);
        }
        setBookingTime('');
        setIsBookingOpen(true);
    };

    const toggleProductSelection = (prod) => {
        setSelectedProducts((prev) => {
            const exists = prev.some((p) => p.id === prod.id);
            if (exists) {
                return prev.filter((p) => p.id !== prod.id);
            }
            return [...prev, { ...prod, qty: 1 }];
        });
    };

    const foundBookings = useMemo(() => {
        const q = consultQuery.trim().toLowerCase();
        const digits = q.replace(/\D/g, "");
        if (!q) return [];
        return bookings.filter((b) => {
            const bDigits = (b.clientPhone || "").replace(/\D/g, "");
            const matchPhone = digits.length >= 4 && bDigits.includes(digits);
            const matchName = q.length >= 2 && (b.clientName || "").toLowerCase().includes(q);
            return matchPhone || matchName;
        });
    }, [bookings, consultQuery]);

    /**
 * Ativa a edição de um agendamento na consulta, carregando profissional, data e hora atuais.
 */
const startEditingBooking = (bk) => {
        setEditingBookingId(bk.id);
        setEditProfId(bk.professionalId);
        setEditDate(bk.date);
        setEditTime(bk.time);
    };

    /**
 * Salva a alteração de profissional/data/hora de um agendamento na consulta,
 * após validar se o horário não está ocupado para o profissional escolhido.
 */
const handleSaveBookingEdit = (bkId) => {
        const offReason = getDayOffReason(editProfId, editDate);
        if (offReason) {
            showToast(offReason + " Escolha outra data ou outro profissional.");
            return;
        }
        if (!editDate || !editTime) {
            showToast("Selecione uma data e um horário disponível.");
            return;
        }
        const isBusy = bookings.some(
            (b) =>
                b.id !== bkId &&
                b.date === editDate &&
                b.professionalId === editProfId &&
                b.time === editTime &&
                b.status !== "cancelado"
        );
        if (isBusy) {
            showToast("Este horário já está ocupado para este profissional.");
            return;
        }
        const prof = INITIAL_PROFESSIONALS.find((p) => p.id === editProfId) || INITIAL_PROFESSIONALS[0];
        setBookings((prev) =>
            prev.map((b) =>
                b.id === bkId
                    ? {
                        ...b,
                        professionalId: prof.id,
                        professionalName: prof.name,
                        date: editDate,
                        time: editTime,
                        status: "confirmado",
                    }
                    : b
            )
        );
        setEditingBookingId(null);
        showToast("Agendamento alterado com sucesso!");
    };

    const buildClientDayOffNoticeUrl = (bk, reasonText) => {
        const digits = String(bk.clientPhone || "").replace(/\D/g, "");
        const fullPhone = digits.startsWith("55") ? digits : "55" + digits;
        const srvNames = (bk.services || []).map((s) => s.name).join(", ");
        const msg =
            "Olá *" + bk.clientName + "*! Informamos que o profissional *" + bk.professionalName +
            "* não poderá atender na data do seu agendamento (*" + formatDateBR(bk.date) + "* às *" + bk.time +
            "* — " + srvNames + ") devido a: *" + reasonText +
            "*. Por favor, acesse nosso site na aba Consultar Agendamento para reagendar para outro dia ou horário. Ou agende com o outro profissional.";
        return "https://wa.me/" + fullPhone + "?text=" + encodeURIComponent(msg);
    };

    const formatConfirmedDateBR = (dateStr) => {
        if (!dateStr) return "";
        const parts = String(dateStr).slice(0, 10).split("-");
        if (parts.length !== 3) return String(dateStr);
        return parts[2] + "/" + parts[1] + "/" + parts[0];
    };

    const getConfirmedProfessionalWhatsAppHref = (bk) => {
        if (!bk) return "https://wa.me/5511999999999";
        const digits = String(bk.professionalPhone || "").replace(/\D/g, "");
        const fallbackMap = {
            SAMUKA: "5511964671176",
            SILAS: "5511964671176"
        };
        const key = String(bk.professionalName || "").toUpperCase();
        const rawNum = digits || getProfessionalWhatsAppNumber(bk.professionalName) || fallbackMap[key] || "5511964671176";
        const fullPhone = rawNum.startsWith("55") ? rawNum : "55" + rawNum;
        const srvList = (bk.services || []).map((s) => s.name).join(", ");
        const msg =
            "Olá *" + (bk.professionalName || "Profissional") + "*! Novo agendamento na *Kongo Barbearia*:\n" +
            "• *Cliente:* " + (bk.clientName || "") + " (" + (bk.clientPhone || "") + ")\n" +
            "• *Data:* " + formatConfirmedDateBR(bk.date) + " às *" + (bk.time || "") + "*\n" +
            "• *Serviços:* " + srvList;
        return "https://wa.me/" + fullPhone + "?text=" + encodeURIComponent(msg);
    };

    const getConfirmedGoogleCalendarHref = (bk) => {
        if (!bk || !bk.date || !bk.time) return "https://calendar.google.com/calendar/render";
        const cleanDate = String(bk.date).slice(0, 10).replace(/-/g, "");
        const [hh = "09", mm = "00"] = String(bk.time).split(":");
        const startH = String(Number(hh)).padStart(2, "0");
        const endH = String(Math.min(23, Number(hh) + 1)).padStart(2, "0");
        const startStr = cleanDate + "T" + startH + String(mm).padStart(2, "0") + "00";
        const endStr = cleanDate + "T" + endH + String(mm).padStart(2, "0") + "00";
        const srvList = (bk.services || []).map((s) => s.name).join(", ");
        const title = encodeURIComponent("Kongo Barbearia - " + (bk.professionalName || "Atendimento"));
        const details = encodeURIComponent("Cliente: " + (bk.clientName || "") + " | Serviços: " + srvList);
        return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + title + "&dates=" + startStr + "/" + endStr + "&details=" + details;
    };

    /**
 * Cancela o agendamento selecionado pelo cliente (status: 'cancelado')
 * e dispara os links de aviso no WhatsApp e Google Agenda.
 */
const handleCancelClientBooking = (bkId) => {
        const targetBooking = bookings.find((b) => b.id === bkId);
        setBookings((prev) =>
            prev.map((b) => (b.id === bkId ? { ...b, status: "cancelado" } : b))
        );
        if (editingBookingId === bkId) setEditingBookingId(null);
        setConfirmCancelId(null);
        if (targetBooking) {
            const url = buildCancelWhatsAppUrl(targetBooking);
            const link = document.createElement("a");
            link.href = url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            showToast("Agendamento cancelado! WhatsApp aberto em nova aba.");
        } else {
            showToast("Agendamento cancelado.");
        }
    };

    const floatingSummary = useMemo(() => {
        const srvList = (Array.isArray(services) ? services : INITIAL_SERVICES).filter((s) =>
            (selectedServiceIds || []).includes(s.id)
        );
        const rawProds = Array.isArray(selectedProducts) ? selectedProducts : [];
        const prodList = rawProds
            .map((item) => (typeof item === "object" ? item : INITIAL_PRODUCTS.find((p) => p.id === item)))
            .filter(Boolean);
        const srvTotal = srvList.reduce((acc, s) => acc + Number(s.price || 0), 0);
        const prodTotal = prodList.reduce((acc, p) => acc + Number(p.price || 0) * Number(p.qty || 1), 0);
        const prodCount = prodList.reduce((acc, p) => acc + Number(p.qty || 1), 0);
        return {
            itemsCount: srvList.length + prodCount,
            srvCount: srvList.length,
            prodCount,
            total: srvTotal + prodTotal,
            names: [...srvList.map((s) => s.name), ...prodList.map((p) => p.name)],
        };
    }, [selectedServiceIds, selectedProducts, services]);

    const occupiedSlots = useMemo(() => {
        if (getDayOffReason(selectedProfId, bookingDate)) return TIME_SLOTS;
        return bookings
            .filter(
                (b) =>
                    b.date === bookingDate &&
                    b.professionalId === selectedProfId &&
                    b.status !== 'cancelado'
            )
            .map((b) => b.time);
    }, [bookings, bookingDate, selectedProfId]);

    const handleConfirmBooking = (e) => {
        e.preventDefault();
        const closedReason = getClosedBookingReason(bookingDate, bookingTime);
        if (closedReason) {
            showToast(closedReason);
            return;
        }
        const offReason = getDayOffReason(selectedProfId, bookingDate);
        if (offReason) {
            showToast(offReason + " Escolha outra data ou outro profissional.");
            return;
        }
        if (selectedServicesList.length === 0) {
            showToast('Selecione pelo menos um serviço.');
            return;
        }
        if (!bookingTime) {
            showToast('Escolha um horário disponível.');
            return;
        }

        const prof = INITIAL_PROFESSIONALS.find((p) => p.id === selectedProfId) || INITIAL_PROFESSIONALS[0];

        const newBooking = {
            id: 'bk-' + Date.now(),
            clientName: clientName.trim(),
            clientPhone: formatWhatsAppPhone(clientPhone),
            professionalId: prof.id,
            professionalName: prof.name,
            services: selectedServicesList,
            date: bookingDate,
            time: bookingTime,
            totalPrice: bookingTotal,
            paymentMethod: onlinePaymentMethod,
            status: 'confirmado',
        };

        setBookings((prev) => [newBooking, ...prev]);
        setConfirmedBooking(newBooking);
        if (String(onlinePaymentMethod || "").toLowerCase().includes("online")) {
            setPaymentModalInfo({ title: selectedServicesList.map((s) => s.name).join(", ") || "Agendamento", amount: bookingTotal });
            setReceiptProofFile(null);
            setPaymentDeclarationChecked(false);
            setProofError("");
            setReceiptSentToWhatsApp(false);
            setPaymentReceipt(null);
            setIsPaymentModalOpen(true);
        }
        setSelectedServiceIds([]);
        setSelectedProducts([]);
        showToast('Agendamento confirmado com sucesso!');
    };

    const handleFinishProductsOrder = () => {
        const itemsText = selectedProducts
            .map((p) => `• ${p.qty || 1}x ${p.name} - ${formatCurrency(Number(p.price) * (p.qty || 1))}`)
            .join('\n');
        const msg =
            `Olá *Kongo barbearia*! Gostaria de reservar os seguintes produtos:\n\n` +
            `${itemsText}\n\n` +
            `💰 *Total:* ${formatCurrency(productsTotal)}\n💳 *Pagamento:* ${onlinePaymentMethod}`;
        window.open(`https://wa.me/${BARBER_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
    };

    const handleSendGoogleReview = (booking) => {
        const reviewLink = BARBER_INFO.googleReviewUrl;
        if (booking && booking.clientPhone) {
            const digits = String(booking.clientPhone).replace(/\D/g, "");
            const fullPhone = digits.startsWith("55") ? digits : "55" + digits;
            const srvNames = (booking.services || []).map((s) => s.name).join(", ");
            const msg = encodeURIComponent(
                "Olá *" + booking.clientName + "*! Seu atendimento (" + srvNames + ") na *Kongo Barbearia* com *" + booking.professionalName + "* foi finalizado. Obrigado pela preferência! Avalie-nos no Google Maps: " + reviewLink
            );
            window.open("https://wa.me/" + fullPhone + "?text=" + msg, "_blank", "noopener,noreferrer");
            showToast("Mensagem de avaliação aberta no WhatsApp de " + booking.clientName + "!");
        } else {
            if (navigator.clipboard) navigator.clipboard.writeText(reviewLink);
            window.open(reviewLink, "_blank", "noopener,noreferrer");
            showToast("Link de avaliação do Google Maps aberto!");
        }
    };

    /**
 * Processa o submit do formulário 'Acesso Administrativo'.
 * - Chama kongoVerifyAdminLogin para aceitar admin padrão e usuários criados em BasicCadastros.
 * - Gerencia a opção 'Salvar credenciais' e libera o Painel Admin em caso de sucesso.
 */
const handleAdminLogin = (e) => {
        e.preventDefault();
        const _matchedAccess = kongoVerifyAdminLogin(adminUser, adminPass, adminPassword);
        if (_matchedAccess) {
            if (rememberLogin) {
                localStorage.setItem("kongo_saved_user", adminUser.trim());
                localStorage.setItem("kongo_saved_pass", adminPass);
            } else {
                localStorage.removeItem("kongo_saved_user");
                localStorage.removeItem("kongo_saved_pass");
            }
            setIsLoginOpen(false);
            setIsAdminView(true);
            setLoginError('');
            showToast(`Bem-vindo, ${_matchedAccess.name || adminUser.trim()}!`);
        } else {
            setLoginError('Usuário ou senha inválidos. (Dica: admin / kongo2026)');
        }
    };

    /**
 * Cadastra uma folga ou exceção de atendimento para um profissional ou para toda a equipe.
 */
const handleAddDayOffException = (e) => {
        e.preventDefault();
        if (!excStartDate) return;
        const end = excEndDate && excEndDate >= excStartDate ? excEndDate : excStartDate;
        const profObj = INITIAL_PROFESSIONALS.find((p) => p.id === excProfId);
        const profLabel = excProfId === "all" ? "Todos os Profissionais" : (profObj ? profObj.name : excProfId);
        const reasonLabel = excReason.trim() || "Folga / Exceção";

        const created = {
            id: "exc-" + Date.now(),
            profId: excProfId,
            profName: profLabel,
            startDate: excStartDate,
            endDate: end,
            reason: reasonLabel,
        };
        setDayOffExceptions((prev) => [created, ...prev]);

        const affected = bookings.filter((b) => {
            if (b.status === "cancelado" || b.status === "concluido") return false;
            const bDate = String(b.date || "").slice(0, 10);
            const inRange = bDate >= excStartDate && bDate <= end;
            if (!inRange) return false;
            if (excProfId === "all") return true;
            const bProf = String(b.professionalName || "").toUpperCase();
            return b.professionalId === excProfId || (profObj && bProf.includes(profObj.name.toUpperCase()));
        });

        if (affected.length > 0) {
            affected.forEach((bk) => {
                const digits = String(bk.clientPhone || "").replace(/\D/g, "");
                const fullPhone = digits.startsWith("55") ? digits : "55" + digits;
                const srvNames = (bk.services || []).map((s) => s.name).join(", ");
                const msg =
                    "Olá *" + bk.clientName + "*! Informamos que o profissional *" + bk.professionalName +
                    "* não poderá atender na data do seu agendamento (*" + formatDateBR(bk.date) + "* às *" + bk.time +
                    "* — " + srvNames + ") devido a: *" + reasonLabel + "*. Por favor, acesse nosso site para reagendar para outro dia ou horário. Ou agende com o outro profissional.";
                const url = "https://wa.me/" + fullPhone + "?text=" + encodeURIComponent(msg);
                const link = document.createElement("a");
                link.href = url;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            });
            showToast(
                "Aviso: " + affected.length + " cliente(s) agendado(s) nesta data! Mensagem enviada para o WhatsApp do cliente."
            );
        } else {
            showToast("Folga / exceção registrada! Nenhum cliente agendado neste período.");
        }
    };

    const handleRemoveDayOffException = (id) => {
        setDayOffExceptions((prev) => prev.filter((item) => item.id !== id));
        showToast("Folga / exceção removida!");
    };

    const handleDeleteService = (srvId) => {
        setServices((prev) => prev.filter((s) => s.id !== srvId));
        showToast("Serviço removido da lista!");
    };

    const handleAddService = (e) => {
        e.preventDefault();
        if (!newServiceName.trim() || !newServicePrice) return;
        const created = {
            id: 'srv-' + Date.now(),
            name: newServiceName.trim(),
            price: parseFloat(newServicePrice),
            duration: newServiceDuration.trim() || '30min',
            category: 'Geral',
        };
        setServices((prev) => [...prev, created]);
        setNewServiceName('');
        setNewServicePrice('');
        showToast('Serviço adicionado!');
    };

    const [nowTime, setNowTime] = useState(() => new Date());
    useEffect(() => {
        const timer = setInterval(() => setNowTime(new Date()), 15000);
        return () => clearInterval(timer);
    }, []);

    const shopStatus = useMemo(() => {
        const day = nowTime.getDay();
        const mins = nowTime.getHours() * 60 + nowTime.getMinutes();
        const todaySchedule = OPENING_HOURS.find((h) => h.dayIndex === day);
        if (todaySchedule) {
            const [startStr, endStr] = todaySchedule.hours.split(" - ");
            const [sh, sm] = startStr.split(":").map(Number);
            const [eh, em] = endStr.split(":").map(Number);
            if (mins >= sh * 60 + sm && mins < eh * 60 + em) {
                return { isOpen: true, detail: `Fecha às ${endStr}` };
            }
            if (mins < sh * 60 + sm) {
                return { isOpen: false, detail: `Abre hoje às ${startStr}` };
            }
        }
        const nextDay = OPENING_HOURS.find((h) => h.dayIndex === (day + 1) % 7) || OPENING_HOURS[0];
        return { isOpen: false, detail: `Abre ${nextDay.day.slice(0, 3)} às ${nextDay.hours.split(" - ")[0]}` };
    }, [nowTime]);

    const formattedClock = nowTime.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

    const todayIndex = nowTime.getDay();

    // ================= TELA PAINEL ADMINISTRATIVO =================
    if (isAdminView) {
        return (
            <AdminPanel
                bookings={bookings}
                setBookings={setBookings}
                services={services}
                setServices={setServices}
                professionals={INITIAL_PROFESSIONALS}
                products={INITIAL_PRODUCTS}
                plans={SUBSCRIPTION_PLANS}
                dayOffExceptions={dayOffExceptions}
                onAddDayOff={handleAddDayOffException}
                onRemoveDayOff={handleRemoveDayOffException}
                excProfId={excProfId}
                setExcProfId={setExcProfId}
                excStartDate={excStartDate}
                setExcStartDate={setExcStartDate}
                excEndDate={excEndDate}
                setExcEndDate={setExcEndDate}
                excReason={excReason}
                setExcReason={setExcReason}
                adminDateFilter={adminDateFilter}
                setAdminDateFilter={setAdminDateFilter}
                newServiceName={newServiceName}
                setNewServiceName={setNewServiceName}
                newServicePrice={newServicePrice}
                setNewServicePrice={setNewServicePrice}
                newServiceDuration={newServiceDuration}
                setNewServiceDuration={setNewServiceDuration}
                onAddService={handleAddService}
                onDeleteService={handleDeleteService}
                onSendGoogleReview={handleSendGoogleReview}
                onExitAdmin={() => {
                    localStorage.setItem("kongo_admin_view", "false");
                    setIsAdminView(false);
                }}
                showToast={showToast}
                formatCurrency={formatCurrency}
                formatDateBR={formatDateBR}
                formatWhatsAppPhone={formatWhatsAppPhone}
                barberInfo={BARBER_INFO}
            />
        );
    }

    // ================ SITE PÚBLICO KONGO ================
    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans pb-24">
            {isLoginOpen && (
                <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-black text-zinc-950">Acesso Administrativo</h2>
                            <button type="button" onClick={() => setIsLoginOpen(false)} className="text-zinc-400 hover:text-zinc-900 font-bold text-lg cursor-pointer">✕</button>
                        </div>
                        <form onSubmit={handleAdminLogin} className="space-y-3">
                            <input type="text" name="username" autoComplete="username" placeholder="Usuário" value={adminUser} onChange={(e) => setAdminUser(e.target.value)} className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs" required />
                            <input type="password" name="password" autoComplete="current-password" placeholder="Senha" value={adminPass} onChange={(e) => setAdminPass(e.target.value)} className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs" required />
                            {loginError && <p className="text-xs text-rose-600 font-semibold">{loginError}</p>}
                            <div className="flex items-center justify-between text-xs pt-0.5">
                                <label className="inline-flex items-center gap-2 text-zinc-700 font-semibold cursor-pointer select-none">
                                    <input
                                        type="checkbox"
                                        checked={rememberLogin}
                                        onChange={(e) => setRememberLogin(e.target.checked)}
                                        className="rounded border-zinc-300 text-zinc-950 focus:ring-amber-400"
                                    />
                                    Salvar credenciais
                                </label>
                                <button
                                    type="button"
                                    onClick={() => setShowForgotPass((v) => !v)}
                                    className="font-extrabold text-amber-700 hover:text-amber-600 underline cursor-pointer"
                                >
                                    Esqueceu a senha?
                                </button>
                            </div>

                            {showForgotPass && (
                                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs space-y-2.5">
                                    <p className="text-zinc-800 font-semibold">
                                        Usuário padrão: <strong className="font-black">admin</strong> • Senha atual: <strong className="font-black">{adminPassword}</strong>
                                    </p>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={newAdminPassInput}
                                            onChange={(e) => setNewAdminPassInput(e.target.value)}
                                            placeholder="Nova senha (opcional)"
                                            className="flex-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs text-zinc-900"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const nextP = newAdminPassInput.trim() || (typeof localStorage !== "undefined" && localStorage.getItem("kongo_custom_admin_pass") || "kongo2026");
                                                setAdminPassword(nextP);
                                                localStorage.setItem("kongo_custom_admin_pass", nextP);
                                                setAdminUser("admin");
                                                setAdminPass(nextP);
                                                localStorage.setItem("kongo_saved_user", "admin");
                                                localStorage.setItem("kongo_saved_pass", nextP);
                                                setNewAdminPassInput("");
                                                setShowForgotPass(false);
                                                showToast("Senha atualizada e preenchida! Clique em Entrar no Painel.");
                                            }}
                                            className="px-3 py-1.5 rounded-lg bg-zinc-950 text-amber-400 font-extrabold cursor-pointer"
                                        >
                                            Aplicar
                                        </button>
                                    </div>
                                </div>
                            )}

                            <button type="submit" className="w-full py-2.5 rounded-xl bg-zinc-950 text-amber-400 font-extrabold text-xs cursor-pointer">Entrar no Painel</button>
                        </form>
                    </div>
                </div>
            )}

            {isGalleryOpen && (
                <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-5 space-y-4">
                        <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
                            <h2 className="font-extrabold text-base text-zinc-900">Galeria de Fotos • Kongo Barbearia</h2>
                            <button type="button" onClick={() => setIsGalleryOpen(false)} className="text-zinc-400 hover:text-zinc-900 font-bold text-lg cursor-pointer">✕</button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                            {GALLERY_PHOTOS.map((photo) => (
                                <div key={photo.id} className="rounded-xl overflow-hidden border border-zinc-200 bg-zinc-900 aspect-square">
                                    <img src={photo.url} alt={photo.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 object-top" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {isConsultOpen && (
                <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 space-y-4">
                        <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
                            <h2 className="font-extrabold text-base text-zinc-900">Consultar Agendamento</h2>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsConsultOpen(false);
                                    setEditingBookingId(null);
                                }}
                                className="text-zinc-400 hover:text-zinc-900 font-bold text-lg cursor-pointer"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-zinc-700">
                                Digite seu WhatsApp ou Nome cadastrado
                            </label>
                            <div className="relative">
                                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    placeholder="Ex: (11) 99999-9999 ou seu nome"
                                    value={consultQuery}
                                    onChange={(e) => setConsultQuery(e.target.value)}
                                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-zinc-300 text-xs text-zinc-900 focus:outline-none focus:border-zinc-950"
                                />
                            </div>
                        </div>

                        {!consultQuery.trim() ? (
                            <p className="text-xs text-zinc-500 text-center py-6 bg-zinc-50 rounded-xl">
                                Informe seu telefone ou nome acima para localizar seu horário e alterar ou cancelar.
                            </p>
                        ) : foundBookings.length === 0 ? (
                            <p className="text-xs text-zinc-500 text-center py-6 bg-zinc-50 rounded-xl">
                                Nenhum agendamento encontrado para "{consultQuery}".
                            </p>
                        ) : (
                            <div className="space-y-3">
                                {foundBookings.map((bk) => {
                                    const isEditing = editingBookingId === bk.id;
                                    return (
                                        <div key={bk.id} className="p-4 rounded-xl border border-zinc-200 bg-zinc-50 space-y-3">
                                            <div className="flex items-center justify-between gap-2">
                                                <div>
                                                    <p className="text-sm font-extrabold text-zinc-950">{bk.clientName}</p>
                                                    <p className="text-[11px] text-zinc-600">{formatWhatsAppPhone(bk.clientPhone)}</p>
                                                </div>
                                                <span
                                                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase ${bk.status === "cancelado"
                                                        ? "bg-rose-100 text-rose-700"
                                                        : "bg-emerald-100 text-emerald-700"
                                                        }`}
                                                >
                                                    {bk.status}
                                                </span>
                                            </div>

                                            <div className="text-xs text-zinc-800 space-y-1 bg-white p-3 rounded-lg border border-zinc-200">
                                                {(() => {
                                                    const profObj = INITIAL_PROFESSIONALS.find(
                                                        (p) => p.id === bk.professionalId || String(p.name).toUpperCase() === String(bk.professionalName || "").toUpperCase()
                                                    );
                                                    const photoSrc = profObj?.avatar || profObj?.photo || profObj?.image || "/samuka.jpg.png";
                                                    return (
                                                        <div className="flex items-center gap-2 pb-1">
                                                            {photoSrc && (
                                                                <img
                                                                    src={photoSrc}
                                                                    alt={bk.professionalName}
                                                                    onError={(e) => { e.currentTarget.style.display = "none"; }}
                                                                    className="w-8 h-8 rounded-full object-cover border border-amber-400 shrink-0"
                                                                />
                                                            )}
                                                            <p>
                                                                <strong>Profissional:</strong> {bk.professionalName}
                                                            </p>
                                                        </div>
                                                    );
                                                })()}
                                                <p>
                                                    <strong>Data e Horário:</strong> {formatDateBR(bk.date)} às <strong>{bk.time}</strong>
                                                </p>
                                                <p>
                                                    <strong>Serviços:</strong> {bk.services.map((s) => s.name).join(", ")} —{" "}
                                                    <strong>{formatCurrency(bk.totalPrice)}</strong>
                                                </p>
                                            </div>

                                            {isEditing && (
                                                <div className="p-3 rounded-xl bg-white border border-amber-300 space-y-2.5 text-xs">
                                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                                        <select
                                                            value={editProfId}
                                                            onChange={(e) => setEditProfId(e.target.value)}
                                                            className="rounded-lg border border-zinc-300 px-2.5 py-2 text-xs"
                                                        >
                                                            {INITIAL_PROFESSIONALS.map((p) => (
                                                                <option key={p.id} value={p.id}>{p.name}</option>
                                                            ))}
                                                        </select>
                                                        <input
                                                            type="date"
                                                            value={editDate}
                                                            onChange={(e) => setEditDate(e.target.value)}
                                                            className="rounded-lg border border-zinc-300 px-2.5 py-2 text-xs"
                                                        />
                                                        <select
                                                            value={editTime}
                                                            onChange={(e) => setEditTime(e.target.value)}
                                                            className="rounded-lg border border-zinc-300 px-2.5 py-2 text-xs"
                                                        >
                                                            <option value="">Horário</option>
                                                            {TIME_SLOTS.map((slot) => (
                                                                <option key={slot} value={slot}>{slot}</option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleSaveBookingEdit(bk.id)}
                                                            className="px-3 py-1.5 rounded-lg bg-zinc-950 text-amber-400 font-extrabold text-xs cursor-pointer"
                                                        >
                                                            Salvar Alteração
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => setEditingBookingId(null)}
                                                            className="px-3 py-1.5 rounded-lg bg-zinc-100 text-zinc-700 font-bold text-xs cursor-pointer"
                                                        >
                                                            Cancelar edição
                                                        </button>
                                                    </div>
                                                </div>
                                            )}

                                            {(() => {
                                                if (bk.status === "cancelado" || bk.status === "concluido") return null;
                                                const profTarget = bk.professionalId || bk.professionalName;
                                                const unavailReason = getDayOffReason(profTarget, bk.date);
                                                if (!unavailReason) return null;
                                                return (
                                                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 space-y-2">
                                                        <p className="text-xs font-extrabold text-rose-800">
                                                            ⚠️ Aviso Importante: {unavailReason}
                                                        </p>
                                                        <p className="text-[11px] text-rose-700 leading-relaxed">
                                                            O profissional não poderá atender na data do agendamento devido às questões informadas acima.
                                                        </p>
                                                        <a
                                                            href={buildClientDayOffNoticeUrl(bk, unavailReason)}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors"
                                                        >
                                                            <span>Enviar aviso para o WhatsApp do Cliente</span>
                                                        </a>
                                                    </div>
                                                );
                                            })()}

                                            {bk.status === "concluido" ? (
                                                <div className="pt-1">
                                                    <a
                                                        href={BARBER_INFO.googleReviewUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="w-full py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors"
                                                    >
                                                        <Star className="w-3.5 h-3.5 fill-zinc-950 text-zinc-950" />
                                                        <span>Avaliar Atendimento no Google Maps</span>
                                                    </a>
                                                </div>
                                            ) : bk.status !== "cancelado" && (
                                                <div className="space-y-2 pt-1">
                                                    {confirmCancelId === bk.id ? (
                                                        <div className="w-full p-3 rounded-xl bg-rose-50 border border-rose-200 space-y-2">
                                                            <p className="text-xs font-extrabold text-rose-800 text-center">
                                                                Deseja mesmo cancelar este agendamento?
                                                            </p>
                                                            <div className="flex items-center gap-2">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleCancelClientBooking(bk.id)}
                                                                    className="flex-1 py-2 px-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold cursor-pointer"
                                                                >
                                                                    Sim, cancelar
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => setConfirmCancelId(null)}
                                                                    className="flex-1 py-2 px-3 rounded-lg bg-white border border-zinc-300 hover:bg-zinc-100 text-zinc-800 text-xs font-bold cursor-pointer"
                                                                >
                                                                    Manter horário
                                                                </button>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div className="flex items-center gap-2">
                                                            <button
                                                                type="button"
                                                                onClick={() => startEditingBooking(bk)}
                                                                className="flex-1 py-2.5 px-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-amber-400 text-xs font-extrabold cursor-pointer"
                                                            >
                                                                Alterar Horário / Profissional
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={() => setConfirmCancelId(bk.id)}
                                                                className="px-4 py-2.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-700 text-xs font-extrabold cursor-pointer"
                                                            >
                                                                Cancelar
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {!isAdmin && floatingSummary.itemsCount > 0 && (
                <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-2xl rounded-2xl bg-zinc-950/95 backdrop-blur-md border-2 border-amber-400 shadow-2xl px-4 py-3 text-white transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                                <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-amber-400 text-zinc-950 text-[11px] font-black">
                                    {floatingSummary.itemsCount} {floatingSummary.itemsCount === 1 ? "item" : "itens"}
                                </span>
                                <span className="text-xs text-zinc-300 font-semibold truncate">
                                    {floatingSummary.names.join(" + ")}
                                </span>
                            </div>
                            <p className="text-base sm:text-lg font-black text-amber-400 mt-0.5">
                                Total: {formatCurrency(floatingSummary.total || 0)}
                            </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                            <button
                                type="button"
                                onClick={() => {
                                    setSelectedServiceIds([]);
                                    setSelectedProducts([]);
                                    showToast("Seleção limpa.");
                                }}
                                className="px-3 py-2 rounded-xl border border-zinc-700 hover:border-zinc-500 text-zinc-300 text-xs font-bold cursor-pointer transition-colors"
                            >
                                Limpar
                            </button>
                            <select value={onlinePaymentMethod} onChange={(e) => setOnlinePaymentMethod(e.target.value)} aria-label="Método de pagamento online" className="px-2.5 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-amber-300 text-xs font-bold cursor-pointer"><option value="PIX Online">PIX Online</option><option value="Cartão Online">Cartão Online</option><option value="Na barbearia">Na barbearia</option></select>
                            <button
                                type="button"
                                onClick={() => {
                                    if (floatingSummary.srvCount > 0) {
                                        setConfirmedBooking(null);
                                        setIsBookingOpen(true);
                                    } else {
                                        handleFinishProductsOrder();
                                    }
                                }}
                                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 text-xs font-black cursor-pointer transition-all shadow-md"
                            >
                                Finalizar ({formatCurrency(floatingSummary.total || 0)})
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {clientModalSection && (
                <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-md rounded-2xl p-5 shadow-2xl space-y-4 text-xs">
                        <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
                            <h2 className="font-extrabold text-sm text-zinc-950">
                                {clientModalSection === "dados" && "Meus dados"}
                                {clientModalSection === "senha" && "Alterar senha"}
                                {clientModalSection === "notificacoes" && "Notificações"}
                                {clientModalSection === "carteira" && "Minha carteira"}
                                {clientModalSection === "assinaturas" && "Minhas assinaturas"}
                            </h2>
                            <button type="button" onClick={() => setClientModalSection(null)} className="text-zinc-400 hover:text-zinc-900 font-bold text-base cursor-pointer">✕</button>
                        </div>

                        {clientModalSection === "dados" && (
                            <div className="space-y-3">
                                <input type="text" placeholder="Seu nome completo" value={clientProfile.name} onChange={(e) => setClientProfile((p) => ({ ...p, name: e.target.value }))} className="w-full rounded-xl border border-zinc-300 px-3 py-2" />
                                <input type="tel" placeholder="WhatsApp (11) 99999-9999" value={clientProfile.phone} onChange={(e) => setClientProfile((p) => ({ ...p, phone: formatWhatsAppPhone(e.target.value) }))} className="w-full rounded-xl border border-zinc-300 px-3 py-2" />
                                <input type="email" placeholder="E-mail (opcional)" value={clientProfile.email} onChange={(e) => setClientProfile((p) => ({ ...p, email: e.target.value }))} className="w-full rounded-xl border border-zinc-300 px-3 py-2" />
                                <button
                                    type="button"
                                    onClick={() => {
                                        localStorage.setItem("kongo_client_profile_v1", JSON.stringify(clientProfile));
                                        localStorage.setItem("kongo_client_auth", "true");
                                        setClientLoggedIn(true);
                                        setClientName(clientProfile.name || clientName);
                                        setClientPhone(clientProfile.phone || clientPhone);
                                        setClientModalSection(null);
                                        showToast("Dados salvos na sua conta!");
                                    }}
                                    className="w-full py-2.5 rounded-xl bg-zinc-950 text-amber-400 font-extrabold cursor-pointer"
                                >
                                    Salvar dados
                                </button>
                            </div>
                        )}

                        {clientModalSection === "senha" && (
                            <div className="space-y-3">
                                <input type="password" placeholder="Nova senha" value={clientNewPass} onChange={(e) => setClientNewPass(e.target.value)} className="w-full rounded-xl border border-zinc-300 px-3 py-2" />
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (!clientNewPass.trim()) { showToast("Digite uma nova senha."); return; }
                                        const next = { ...clientProfile, password: clientNewPass.trim() };
                                        setClientProfile(next);
                                        localStorage.setItem("kongo_client_profile_v1", JSON.stringify(next));
                                        setClientNewPass("");
                                        setClientModalSection(null);
                                        showToast("Senha alterada com sucesso!");
                                    }}
                                    className="w-full py-2.5 rounded-xl bg-zinc-950 text-amber-400 font-extrabold cursor-pointer"
                                >
                                    Atualizar senha
                                </button>
                            </div>
                        )}

                        {clientModalSection === "notificacoes" && (
                            <div className="space-y-2 text-zinc-700">
                                <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200">
                                    Total de agendamentos registrados: <strong>{bookings.length}</strong>.
                                </div>
                                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                                    Lembretes e confirmações são enviados pelo WhatsApp da Kongo Barbearia.
                                </div>
                            </div>
                        )}

                        {clientModalSection === "carteira" && (
                            <div className="space-y-3">
                                <div className="p-4 rounded-xl bg-zinc-950 text-white">
                                    <p className="text-[11px] text-amber-400 font-bold uppercase">Saldo disponível</p>
                                    <p className="text-2xl font-black mt-1">{formatCurrency(clientProfile.balance || 0)}</p>
                                </div>
                                <button type="button" onClick={() => { setClientModalSection(null); setPaymentModalInfo({ title: "Recarga Carteira Kongo", amount: 50 }); setIsPaymentModalOpen(true); }} className="w-full py-2.5 rounded-xl bg-amber-400 text-zinc-950 font-extrabold cursor-pointer">
                                    Adicionar créditos via Asaas
                                </button>
                            </div>
                        )}

                        {clientModalSection === "assinaturas" && (
                            <div className="space-y-3">
                                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                                    Plano atual: <strong>{clientProfile.plan || "Nenhum plano ativo"}</strong>
                                </div>
                                <button type="button" onClick={() => { setClientModalSection(null); setActiveTab("assinaturas"); }} className="w-full py-2.5 rounded-xl bg-zinc-950 text-amber-400 font-extrabold cursor-pointer">
                                    Ver planos de assinatura
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}


            {toastMsg && (
                <div className="fixed top-4 right-4 z-50 bg-zinc-950 text-amber-400 border border-amber-500/40 px-4 py-3 rounded-xl shadow-xl text-xs sm:text-sm font-bold">
                    {toastMsg}
                </div>
            )}

            <header className="max-w-6xl mx-auto px-4 pt-5 pb-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-zinc-950 border-2 border-amber-400 shadow-md flex items-center justify-center shrink-0 overflow-hidden">
                            <KongoLogo size="sm" />
                        </div>
                        <div>
                            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950">
                                {BARBER_INFO.name}
                            </h1>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-zinc-900 font-medium mt-1.5">
                                <span className="inline-flex items-center gap-1.5 font-medium">
                                    <span className={`px-2 py-0.5 rounded-full font-extrabold text-[11px] uppercase tracking-wide ${shopStatus.isOpen ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
                                        {shopStatus.isOpen ? "Aberto" : "Fechado"}
                                    </span>
                                    <span className="text-zinc-700 font-semibold">{shopStatus.detail}</span>
                                </span>
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-800 font-extrabold">
                                    <Clock className="w-3.5 h-3.5 text-amber-600" />
                                    {formattedClock}
                                </span>
                                <a
                                    href={BARBER_INFO.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 hover:text-amber-600 transition-colors"
                                >
                                    <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                                    <span>{BARBER_INFO.address}</span>
                                    <span className="font-bold text-zinc-800 underline">(Ver Mapa)</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="self-start sm:self-center flex flex-wrap items-center gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={() => {
                                setEditingBookingId(null);
                                setIsConsultOpen(true);
                            }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-950 hover:bg-zinc-800 text-amber-400 text-xs font-bold transition-all cursor-pointer shadow-2xs"
                        >
                            <Calendar className="w-3.5 h-3.5" />
                            Consultar agendamento
                        </button>
                        <div className="relative flex items-center gap-2">
    <button
        type="button"
        onClick={() => setIsClientMenuOpen((v) => !v)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold transition-all cursor-pointer shadow-2xs"
    >
        <User className="w-3.5 h-3.5 text-amber-400" />
        {clientLoggedIn && clientProfile?.name ? clientProfile.name : "Acessar minha conta"}
    </button>

    <button
        type="button"
        onClick={() => { setIsClientMenuOpen(false); setIsLoginOpen(true); }}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-zinc-300 hover:border-zinc-900 bg-white text-xs font-bold text-zinc-800 transition-all cursor-pointer"
        title="Acesso restrito da barbearia"
    >
        <Lock className="w-3.5 h-3.5 text-amber-600" />
        Admin
    </button>

    {isClientMenuOpen && (
        <div className="absolute right-0 top-11 z-50 w-64 rounded-2xl bg-white border border-zinc-200 shadow-2xl py-2 text-xs text-zinc-800">
            <div className="px-4 py-1.5 text-[11px] font-bold text-zinc-400">Minha conta</div>
            <button type="button" onClick={() => { setIsClientMenuOpen(false); setClientModalSection("dados"); }} className="w-full px-4 py-2.5 text-left hover:bg-zinc-50 flex items-center gap-2.5 font-semibold cursor-pointer">
                <span>🪪</span> Meus dados
            </button>
            <button type="button" onClick={() => { setIsClientMenuOpen(false); setClientModalSection("senha"); }} className="w-full px-4 py-2.5 text-left hover:bg-zinc-50 flex items-center gap-2.5 font-semibold cursor-pointer">
                <span>👁️</span> Alterar senha
            </button>

            <div className="my-1 border-t border-zinc-100" />
            <div className="px-4 py-1.5 text-[11px] font-bold text-zinc-400">Atividades</div>
            <button type="button" onClick={() => { setIsClientMenuOpen(false); setEditingBookingId(null); setIsConsultOpen(true); }} className="w-full px-4 py-2.5 text-left hover:bg-zinc-50 flex items-center gap-2.5 font-semibold cursor-pointer">
                <span>📅</span> Meus agendamentos
            </button>
            <button type="button" onClick={() => { setIsClientMenuOpen(false); setClientModalSection("notificacoes"); }} className="w-full px-4 py-2.5 text-left hover:bg-zinc-50 flex items-center gap-2.5 font-semibold cursor-pointer">
                <span>🔔</span> Notificações
            </button>

            <div className="my-1 border-t border-zinc-100" />
            <div className="px-4 py-1.5 text-[11px] font-bold text-zinc-400">Carteira</div>
            <button type="button" onClick={() => { setIsClientMenuOpen(false); setClientModalSection("carteira"); }} className="w-full px-4 py-2.5 text-left hover:bg-zinc-50 flex items-center gap-2.5 font-semibold cursor-pointer">
                <span>💳</span> Minha carteira
            </button>
            <button type="button" onClick={() => { setIsClientMenuOpen(false); setClientModalSection("assinaturas"); }} className="w-full px-4 py-2.5 text-left hover:bg-zinc-50 flex items-center gap-2.5 font-semibold cursor-pointer">
                <span>💎</span> Minhas assinaturas
            </button>

            <div className="my-1 border-t border-zinc-100" />
            <button
                type="button"
                onClick={() => {
                    setIsClientMenuOpen(false);
                    if (clientLoggedIn) {
                        setClientLoggedIn(false);
                        localStorage.setItem("kongo_client_auth", "false");
                        showToast("Você saiu da sua conta.");
                    } else {
                        setClientModalSection("dados");
                    }
                }}
                className="w-full px-4 py-2.5 text-left hover:bg-rose-50 text-rose-600 flex items-center gap-2.5 font-bold cursor-pointer"
            >
                <span>↪️</span> {clientLoggedIn ? "Sair" : "Entrar na conta"}
            </button>
        </div>
    )}
</div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mt-5">
                    <div
                        onClick={() => setIsGalleryOpen(true)}
                        className="lg:col-span-8 h-64 sm:h-80 rounded-2xl overflow-hidden border border-zinc-200 relative group cursor-pointer bg-zinc-900"
                    >
                        <img
                            src={GALLERY_PHOTOS[0].url}
                            alt="Interior Kongo Barbearia"
                            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 object-top"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-black/70 text-white text-xs font-semibold">
                            Ambiente Climatizado • Mesa de Sinuca & Bar
                        </span>
                    </div>

                    <div className="lg:col-span-4 flex flex-col gap-3">
                        <div
                            onClick={() => setIsGalleryOpen(true)}
                            className="h-36 sm:h-40 rounded-2xl border-2 border-amber-400/80 bg-zinc-950 shadow-md relative flex items-center justify-center cursor-pointer hover:border-amber-400 transition-colors"
                        >
                            <KongoLogo size="lg" />
                            <button
                                type="button"
                                className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-800/90 hover:bg-zinc-700 border border-zinc-700 text-amber-300 text-[11px] font-bold"
                            >
                                <Images className="w-3.5 h-3.5" />
                                Ver Fotos
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-3 h-28 sm:h-36">
                            <div
                                onClick={() => setIsGalleryOpen(true)}
                                className="rounded-2xl overflow-hidden border border-zinc-200 cursor-pointer group"
                            >
                                <img
                                    src={GALLERY_PHOTOS[1].url}
                                    alt="Corte Infantil"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform object-top"
                                />
                            </div>
                            <div
                                onClick={() => setIsGalleryOpen(true)}
                                className="rounded-2xl overflow-hidden border border-zinc-200 cursor-pointer group"
                            >
                                <img
                                    src={GALLERY_PHOTOS[2].url}
                                    alt="Corte Masculino"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform object-top"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 pt-3">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                    <div className="lg:col-span-8 space-y-5 justify-center">
                        <nav className="flex items-center gap-6 border-b border-zinc-200 pb-2 overflow-x-auto w-full justify-center">
                            {[
                                { id: 'servicos', label: 'Serviços' },
                                { id: 'produtos', label: 'Produtos' },
                                { id: 'assinaturas', label: 'Assinaturas' },
                                { id: 'profissionais', label: 'Profissionais' },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`text-lg sm:text-xl font-extrabold whitespace-nowrap transition-colors cursor-pointer ${activeTab === tab.id
                                        ? 'text-zinc-900'
                                        : 'text-zinc-400 hover:text-zinc-600'
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </nav>

                        <div
                            onClick={() => setActiveTab('assinaturas')}
                            className="rounded-xl bg-[#facc15] hover:bg-[#eab308] transition-colors px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer shadow-2xs"
                        >
                            <div className="flex items-center gap-3.5">
                                <div className="w-9 h-9 rounded-lg bg-zinc-950/10 flex items-center justify-center shrink-0">
                                    <Crown className="w-5 h-5 text-zinc-900" />
                                </div>
                                <div>
                                    <h2 className="text-sm font-extrabold text-zinc-950">
                                        Seja membro do clube de assinaturas Kongo barbearia
                                    </h2>
                                    <p className="text-xs text-zinc-800">
                                        Faça parte do clube de benefícios, privilégios e experiências que só quem é membro entende
                                    </p>
                                </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-zinc-900 shrink-0" />
                        </div>

                        {activeTab === 'servicos' && (
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-zinc-800">
                                    <span className="font-semibold">
                                        Você pode selecionar <strong>um ou mais serviços</strong> para combinar no mesmo agendamento.
                                    </span>
                                    {selectedServiceIds.length > 0 && (
                                        <span className="px-2.5 py-0.5 rounded-full bg-zinc-950 text-amber-400 font-extrabold text-[11px]">
                                            {selectedServiceIds.length} {selectedServiceIds.length === 1 ? "selecionado" : "selecionados"}
                                        </span>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {filteredServices.map((service) => {
                                        const isSelected = selectedServiceIds.includes(service.id);
                                        return (
                                            <div
                                                key={service.id}
                                                className={"p-4 rounded-2xl border transition-all flex flex-col justify-between gap-3 " + (isSelected ? "border-amber-400 bg-amber-50/40 shadow-2xs" : "border-zinc-200 bg-white hover:border-zinc-300")}
                                            >
                                                <div>
                                                    <div className="flex items-start justify-between gap-2">
                                                        <h3 className="font-extrabold text-sm text-zinc-950 leading-snug">
                                                            {service.name}
                                                        </h3>
                                                        <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-700 text-[11px] font-bold">
                                                            <Clock className="w-3 h-3 text-amber-600" />
                                                            {String(service.duration).replace(/\s*min$/i, "") + " min"}
                                                        </span>
                                                    </div>
                                                    {service.description && (
                                                        <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                                                            {service.description}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="flex items-center justify-between pt-2 border-t border-zinc-100">
                                                    <span className="text-sm font-black text-zinc-950">
                                                        {formatCurrency(service.price)}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const catalog = Array.isArray(services) ? services : INITIAL_SERVICES;
                                                            const res = resolveSmartServices(selectedServiceIds, service.id, catalog);
                                                            setSelectedServiceIds(res.nextIds);
                                                            if (res.msg) showToast(res.msg);
                                                        }}
                                                        className={"px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer " + (isSelected ? "bg-emerald-600 hover:bg-emerald-500 text-white" : "bg-zinc-950 hover:bg-zinc-800 text-amber-400")}
                                                    >
                                                        {isSelected ? "✓ Selecionado" : "+ Adicionar"}
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {activeTab === 'produtos' && (
                            <div className="space-y-4 notranslate" translate="no">
                                <div className="relative">
                                    <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="text"
                                        placeholder="Pesquisar produto..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/70 text-sm text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-900 focus:bg-white transition-all"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                    {INITIAL_PRODUCTS.filter((p) =>
                                        !searchTerm.trim() ||
                                        p.name.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
                                        p.brand.toLowerCase().includes(searchTerm.trim().toLowerCase())
                                    ).map((prod) => {
                                        const isSelected = selectedProducts.some((p) => p.id === prod.id);
                                        return (
                                            <div
                                                key={prod.id}
                                                className="rounded-xl border border-zinc-200 hover:border-zinc-400 p-4 flex flex-col justify-between gap-3 bg-white transition-all"
                                            >
                                                <div>
                                                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                                                        {prod.brand}
                                                    </span>
                                                    <h3 className="font-extrabold text-sm text-zinc-900 mt-2">{prod.name}</h3>
                                                    <p className="text-xs text-zinc-500 mt-1">{prod.description}</p>
                                                </div>
                                                <div className="flex items-center justify-between pt-2 border-t border-zinc-100 gap-2">
                                                    <div>
                                                        <span className="font-black text-sm text-zinc-950">
                                                            {formatCurrency(prod.price)}
                                                        </span>
                                                        {prod.points && (
                                                            <span className="text-xs text-zinc-500 ml-1.5">| {prod.points}</span>
                                                        )}
                                                    </div>
                                                    <button
                                                        type="button"
                                                        translate="no"
                                                        onClick={() => toggleProductSelection(prod)}
                                                        className={`notranslate px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors shrink-0 ${isSelected
                                                            ? 'bg-emerald-600 text-white'
                                                            : 'bg-zinc-950 hover:bg-zinc-800 text-amber-400'
                                                            }`}
                                                    >
                                                        {isSelected ? <span>✓ Selecionado</span> : <span>Selecionar produto</span>}
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {selectedProducts.length > 0 && (
                                    <div className="rounded-xl bg-zinc-950 text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        <div>
                                            <p className="text-xs text-amber-400 font-bold">
                                                {selectedProducts.length} produto(s) selecionado(s)
                                            </p>
                                            <p className="text-base font-black">Total: {formatCurrency(productsTotal)}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setSelectedProducts([])}
                                                className="px-3 py-2.5 rounded-xl border border-zinc-700 hover:border-zinc-500 text-zinc-300 text-xs font-bold cursor-pointer"
                                            >
                                                Limpar
                                            </button>
                                            <select value={onlinePaymentMethod} onChange={(e) => setOnlinePaymentMethod(e.target.value)} aria-label="Pagamento online de produtos" className="px-3 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-amber-300 text-xs font-bold cursor-pointer"><option value="PIX Online">PIX Online</option><option value="Cartão Online">Cartão Online</option><option value="Na entrega / WhatsApp">Na entrega / WhatsApp</option></select>
                                            <button
                                                type="button"
                                                onClick={handleFinishProductsOrder}
                                                className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 text-xs font-black cursor-pointer"
                                            >
                                                Finalizar Pedido no WhatsApp
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'assinaturas' && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {SUBSCRIPTION_PLANS.map((plan) => (
                                    <div
                                        key={plan.id}
                                        className={`rounded-2xl p-5 border flex flex-col justify-between gap-4 ${plan.highlight
                                            ? 'bg-zinc-950 text-white border-amber-400 shadow-lg'
                                            : 'bg-white text-zinc-900 border-zinc-200'
                                            }`}
                                    >
                                        <div>
                                            {plan.highlight && (
                                                <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-400 text-zinc-950 text-[10px] font-black uppercase mb-2">
                                                    Mais Escolhido
                                                </span>
                                            )}
                                            <h3 className="text-lg font-black">{plan.name}</h3>
                                            <p className="text-2xl font-black text-amber-500 mt-1">
                                                {formatCurrency(plan.price)}
                                                <span className="text-xs font-normal opacity-75">{plan.period}</span>
                                            </p>
                                            <ul className="space-y-2 mt-4 text-xs">
                                                {plan.benefits.map((b, i) => (
                                                    <li key={i} className="flex items-start gap-2">
                                                        <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                                                        <span>{b}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="space-y-2 w-full">
                                            <select value={onlinePaymentMethod} onChange={(e) => setOnlinePaymentMethod(e.target.value)} aria-label="Pagamento online da assinatura" className="w-full px-3 py-2 rounded-xl border border-zinc-300 bg-white text-zinc-900 text-xs font-bold cursor-pointer">
                                                <option value="PIX Online">Pagamento Online: PIX Online</option>
                                                <option value="Cartão Recorrente Online">Pagamento Online: Cartão Recorrente</option>
                                                <option value="Na barbearia">Pagar na barbearia</option>
                                            </select>
                                            <a
                                                href={String(onlinePaymentMethod || "").toLowerCase().includes("online") ? ONLINE_PAYMENT_URL : `https://wa.me/${BARBER_INFO.whatsappNumber}?text=${encodeURIComponent(`Olá Kongo barbearia! Quero assinar o plano *${plan.name}* (${formatCurrency(plan.price)}/mês) via ${onlinePaymentMethod}.`)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="block w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-xs text-center"
                                            >
                                                {String(onlinePaymentMethod || "").toLowerCase().includes("online") ? "Pagar Assinatura Online (Asaas)" : "Assinar pelo WhatsApp"}
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === "profissionais" && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                {INITIAL_PROFESSIONALS.map((prof) => (
                                    <div
                                        key={prof.id}
                                        onClick={() => openBookingModal(null, prof.id)}
                                        className="rounded-xl border border-zinc-200 hover:border-zinc-400 bg-white overflow-hidden flex items-center cursor-pointer transition-all shadow-xs"
                                    >
                                        <img
                                            src={prof.photo}
                                            alt={prof.name}
                                            onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=300&q=80"; }}
                                            className="w-24 h-24 object-cover shrink-0 bg-zinc-900"
                                        />
                                        <div className="px-4 py-2 flex-1 min-w-0">
                                            <h3 className="font-extrabold text-base text-zinc-900 truncate">{prof.name}</h3>
                                            <p className="text-[11px] text-zinc-500 truncate mt-0.5">{prof.role}</p>
                                            <span className="inline-block mt-1.5 text-[11px] font-bold text-amber-600">Agendar horário →</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <aside className="lg:col-span-4 space-y-4">
                        <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs space-y-4 text-xs">
                            <div className="space-y-2 pb-3 border-b border-zinc-100">
                                <h3 className="font-extrabold text-zinc-900">Endereço &amp; Localização</h3>
                                <p className="text-zinc-700 leading-relaxed flex items-start gap-1.5">
                                    <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                    <span>{BARBER_INFO.address}</span>
                                </p>
                                <div className="rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100 h-36">
                                    <iframe
                                        title="Mapa Kongo Barbearia"
                                        src={BARBER_INFO.mapsEmbedUrl}
                                        className="w-full h-full border-0"
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>
                                <a
                                    href={BARBER_INFO.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full py-2 px-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-amber-400 font-extrabold text-xs inline-flex items-center justify-center gap-1.5 transition-colors"
                                >
                                    <MapPin className="w-3.5 h-3.5" />
                                    <span>Abrir no Google Maps</span>
                                </a>
                            </div>

                            <div>
                                <h3 className="font-extrabold text-zinc-900 mb-2">Comodidades</h3>
                                <div className="grid grid-cols-2 gap-2 text-zinc-900 font-medium">
                                    <span>📶 Wi-Fi Grátis</span><span>📺 TV / Jogos</span>
                                    <span>❄️ Climatizado</span><span>🍺 Cerveja Gelada</span>
                                    <span>☕ Café Cortesia</span><span>🅿️ Estacionamento</span>
                                    <span>♿ Acessibilidade</span>
                                </div>
                            </div>
                            <div className="border-t border-zinc-100 pt-3">
                                <h3 className="font-extrabold text-zinc-900 mb-2 text-center">Formas de Pagamento</h3>
                                <div className="flex flex-wrap justify-center gap-1.5 text-[11px] font-semibold text-zinc-700">
                                    <span className="px-2 py-1 rounded bg-zinc-100">PIX</span>
                                    <span className="px-2 py-1 rounded bg-zinc-100">Crédito</span>
                                    <span className="px-2 py-1 rounded bg-zinc-100">Débito</span>
                                    <span className="px-2 py-1 rounded bg-zinc-100">Dinheiro</span>
                                </div>
                            </div>
                            <div className="border-t border-zinc-100 pt-3 space-y-1 text-zinc-900">
                                <h3 className="font-extrabold text-zinc-900 mb-1.5">Horário de Funcionamento</h3>
                                {OPENING_HOURS.map((item) => (
                                    <div
                                        key={item.day}
                                        className={`flex justify-between items-center ${item.dayIndex === todayIndex ? "text-emerald-700 font-extrabold" : "text-zinc-900 font-medium"}`}
                                    >
                                        <span className="inline-flex items-center gap-1.5">
                                            {item.dayIndex === todayIndex && (
                                                <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block" />
                                            )}
                                            {item.day}
                                        </span>
                                        <span className={item.dayIndex === todayIndex ? "font-extrabold" : "font-semibold"}>
                                            {item.hours}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-zinc-100 pt-3 flex items-center justify-center gap-3">
                                <a href={`https://wa.me/${BARBER_INFO.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold inline-flex items-center gap-1.5 transition-colors"><WhatsAppIcon className="w-3.5 h-3.5" />WhatsApp</a>
                                <a href={BARBER_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-bold inline-flex items-center gap-1.5 transition-colors"><InstagramIcon className="w-3.5 h-3.5 text-amber-400" />Instagram</a>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>

            {isBookingOpen && (
                <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto p-5 space-y-4">
                        <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
                            <h2 className="font-extrabold text-base text-zinc-900">Agendar Atendimento</h2>
                            <button type="button" onClick={() => setIsBookingOpen(false)} className="text-zinc-400 hover:text-zinc-900 font-bold text-lg cursor-pointer">✕</button>
                        </div>
                        {confirmedBooking ? (
                            <div className="text-center py-6 space-y-3">
                                <div className="text-3xl">✅</div>
                                <h3 className="font-extrabold text-zinc-900">Agendamento Confirmado!</h3>
                                <p className="text-xs text-zinc-600">{confirmedBooking.professionalName} • {formatDateBR(confirmedBooking.date)} às {confirmedBooking.time}</p>

                                {(() => {
                                    const srvText = (confirmedBooking.services || []).map((s) => s.name).join(", ") || "Serviço";
                                    return (
                                        <div className="w-full space-y-3 text-left">
                                            <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-700 space-y-1.5">
                                                <p className="font-extrabold text-zinc-900">
                                                    Mensagem para o profissional ({confirmedBooking.professionalName}):
                                                </p>
                                                <p className="leading-relaxed text-zinc-600">
                                                    Olá <strong>{confirmedBooking.professionalName}</strong>! Novo agendamento na{" "}
                                                    <strong>Kongo Barbearia</strong> — Cliente: <strong>{confirmedBooking.clientName || "Cliente"}</strong>{" "}
                                                    ({confirmedBooking.clientPhone || ""}) • Data:{" "}
                                                    <strong>{formatConfirmedDateBR(confirmedBooking.date)}</strong> às <strong>{confirmedBooking.time}</strong> •
                                                    Serviços: <strong>{srvText}</strong>.
                                                </p>
                                            </div>

                                            {String(confirmedBooking.paymentMethod || onlinePaymentMethod || "").toLowerCase().includes("online") && (
                                                <button type="button" onClick={() => { setPaymentModalInfo({ title: (confirmedBooking.services || []).map((s) => s.name).join(", ") || "Agendamento", amount: confirmedBooking.totalPrice || 0 }); setIsPaymentModalOpen(true); }} className="w-full py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 text-xs font-black inline-flex items-center justify-center gap-1.5 transition-colors text-center shadow-sm cursor-pointer">Pagar Online Agora ({confirmedBooking.paymentMethod || onlinePaymentMethod}) • Asaas</button>
                                            )}

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                <a
                                                    href={getConfirmedProfessionalWhatsAppHref(confirmedBooking)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors text-center"
                                                >
                                                    WhatsApp do Profissional
                                                </a>
                                                <a
                                                    href={getConfirmedGoogleCalendarHref(confirmedBooking)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors text-center"
                                                >
                                                    Salvar no Google Agenda
                                                </a>
                                            </div>
                                        </div>
                                    );
                                })()}

                                <button type="button" onClick={() => { setConfirmedBooking(null); setIsBookingOpen(false); }} className="w-full py-2.5 rounded-xl bg-zinc-950 text-amber-400 font-bold text-xs cursor-pointer">Concluir</button>
                            </div>
                        ) : (
                            <form onSubmit={handleConfirmBooking} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-zinc-700 mb-1.5">Profissional</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {INITIAL_PROFESSIONALS.map((prof) => (
                                            <button
                                                key={prof.id}
                                                type="button"
                                                onClick={() => setSelectedProfId(prof.id)}
                                                className={`relative overflow-hidden rounded-2xl h-36 sm:h-40 w-full border-2 transition-all cursor-pointer ${selectedProfId === prof.id ? "border-amber-400 ring-2 ring-amber-400/50 scale-[1.01]" : "border-zinc-200 hover:border-zinc-400"}`}
                                            >
                                                <img
                                                    src={prof.photo}
                                                    alt={prof.name}
                                                    className="absolute inset-0 w-full h-full object-cover object-top"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                                                <span className={`absolute bottom-2.5 left-0 right-0 text-center font-black tracking-wide text-sm uppercase ${selectedProfId === prof.id ? "text-amber-400" : "text-white"}`}>
                                                    {prof.name}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                {getDayOffReason(selectedProfId, bookingDate) && (
                                    <div className="p-3.5 rounded-2xl bg-rose-50 border-2 border-rose-400 text-rose-900 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                                        <div>
                                            <p className="font-black uppercase text-[11px] text-rose-700">⚠ Profissional Indisponível</p>
                                            <p className="font-bold mt-0.5">{getDayOffReason(selectedProfId, bookingDate)}</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const other = getAlternativeProfessional(selectedProfId);
                                                if (other) {
                                                    setSelectedProfId(other.id);
                                                    setBookingTime("");
                                                    showToast("Profissional alterado para " + other.name + "!");
                                                }
                                            }}
                                            className="shrink-0 px-3.5 py-2 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-amber-400 text-xs font-extrabold cursor-pointer"
                                        >
                                            Escolha o {getAlternativeProfessional(selectedProfId)?.name}
                                        </button>
                                    </div>
                                )}

                                {getClosedBookingReason(bookingDate, bookingTime) && (
                                    <div className="p-3 rounded-2xl bg-amber-50 border-2 border-amber-400 text-amber-950 text-xs font-bold">
                                        🔒 {getClosedBookingReason(bookingDate, bookingTime)}
                                    </div>
                                )}

                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <label className="block text-xs font-bold text-zinc-700 mb-1">Data</label>
                                        <input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs" required />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-zinc-700 mb-1">Horário</label>
                                        <select value={bookingTime} onChange={(e) => setBookingTime(e.target.value)} className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs" required>
                                            <option value="">Selecione</option>
                                            {["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00"].map((slot) => (
                                                <option key={slot} value={slot} disabled={(Array.isArray(occupiedSlots) ? occupiedSlots : []).includes(slot)}>{slot}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <input type="text" placeholder="Seu nome" value={clientName} onChange={(e) => setClientName(e.target.value)} className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs" required />
                                    <input type="tel" placeholder="WhatsApp (11) 99999-9999" value={clientPhone} onChange={(e) => setClientPhone(formatWhatsAppPhone(e.target.value))} className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs" required />
                                </div>
                                <button type="submit" disabled={Boolean(getDayOffReason(selectedProfId, bookingDate) || getClosedBookingReason(bookingDate, bookingTime))} className="w-full py-3 disabled:opacity-50 rounded-xl bg-zinc-950 text-amber-400 font-extrabold text-xs cursor-pointer">
                                    Confirmar Agendamento • {formatCurrency(floatingSummary.total || bookingTotal)}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            )}

            {isPaymentModalOpen && (
                <div className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border-2 border-amber-400">
                        <div className="flex items-center justify-between gap-2 px-5 py-3.5 bg-zinc-950 text-white border-b border-zinc-800">
                            <div>
                                <p className="text-xs font-black text-amber-400 uppercase">Pagamento Online Seguro • Asaas</p>
                                <p className="text-[11px] text-zinc-300">Ambiente Oficial Kongo Barbearia</p>
                            </div>
                            <button type="button" onClick={() => { setPaymentReceipt(null); setIsPaymentModalOpen(false); }} className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold cursor-pointer">✕</button>
                        </div>
                        {paymentReceipt ? (
                            <div className="p-5 space-y-4 text-xs text-zinc-800">
                                <div className={paymentReceipt.verifiedPaid ? "p-4 rounded-xl bg-emerald-50 border-2 border-emerald-400 space-y-2" : "p-4 rounded-xl bg-amber-50 border-2 border-amber-400 space-y-2"}>
                                    <div className={paymentReceipt.verifiedPaid ? "flex items-center justify-between border-b border-emerald-200 pb-2" : "flex items-center justify-between border-b border-amber-200 pb-2"}>
                                        <div>
                                            <p className={paymentReceipt.verifiedPaid ? "text-[11px] font-black uppercase text-emerald-800" : "text-[11px] font-black uppercase text-amber-900"}>
                                                {paymentReceipt.verifiedPaid ? "Comprovante de Pagamento" : "Registro para Conferência"}
                                            </p>
                                            <p className={paymentReceipt.verifiedPaid ? "text-[11px] text-emerald-700" : "text-[11px] text-amber-800"}>
                                                Protocolo: <strong>{paymentReceipt.code}</strong>
                                            </p>
                                        </div>
                                        <span className={paymentReceipt.verifiedPaid ? "px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase" : "px-2 py-0.5 rounded-full bg-amber-500 text-zinc-950 text-[10px] font-black uppercase"}>
                                            {paymentReceipt.verifiedPaid ? "PAGO" : "AGUARDANDO CONFERÊNCIA"}
                                        </span>
                                    </div>
                                    <div className="space-y-1 text-zinc-900 pt-1">
                                        <p><strong>Cliente:</strong> {paymentReceipt.clientName}</p>
                                        {paymentReceipt.professionalName && <p><strong>Profissional:</strong> {paymentReceipt.professionalName}</p>}
                                        {paymentReceipt.bookingDate && <p><strong>Data/Hora:</strong> {paymentReceipt.bookingDate} {paymentReceipt.bookingTime ? `às ${paymentReceipt.bookingTime}` : ""}</p>}
                                        <p><strong>Serviço:</strong> {paymentReceipt.items}</p>
                                        <p><strong>Forma:</strong> {paymentReceipt.method} (Asaas)</p>
                                        {paymentReceipt.proofFileName && <p><strong>Comprovante:</strong> {paymentReceipt.proofFileName}</p>}
                                        <p className="text-sm font-black text-zinc-950 pt-1">Valor: {formatCurrency(paymentReceipt.amount)}</p>
                                        <p className="text-[10px] text-zinc-500">Gerado em {paymentReceipt.issuedAt}</p>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <a
                                        href={buildReceiptWhatsAppUrl(paymentReceipt)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => setReceiptSentToWhatsApp(true)}
                                        className="block w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs text-center shadow-md"
                                    >
                                        📲 Encaminhar Comprovante no WhatsApp
                                    </a>
                                    <div className="grid grid-cols-2 gap-2">
                                        <button type="button" onClick={() => { const txt = decodeURIComponent(buildReceiptWhatsAppUrl(paymentReceipt).split("?text=")[1] || ""); navigator.clipboard?.writeText(txt); showToast("Comprovante copiado!"); }} className="py-2 px-3 rounded-xl border border-zinc-300 hover:border-zinc-900 bg-white text-zinc-900 font-bold text-xs cursor-pointer">
                                            📋 Copiar Texto
                                        </button>
                                        <button type="button" onClick={() => window.print()} className="py-2 px-3 rounded-xl border border-zinc-300 hover:border-zinc-900 bg-white text-zinc-900 font-bold text-xs cursor-pointer">
                                            🖨️ Salvar PDF / Imprimir
                                        </button>
                                    </div>
                                    <button
                                        type="button"
                                        disabled={!paymentReceipt.verifiedPaid && !receiptSentToWhatsApp}
                                        aria-disabled={!paymentReceipt.verifiedPaid && !receiptSentToWhatsApp}
                                        onClick={() => {
                                            if (!paymentReceipt.verifiedPaid && !receiptSentToWhatsApp) return;
                                            setPaymentReceipt(null);
                                            setReceiptProofFile(null);
                                            setPaymentDeclarationChecked(false);
                                            setReceiptSentToWhatsApp(false);
                                            setIsPaymentModalOpen(false);
                                            setIsBookingOpen(false);
                                            setSelectedServiceIds([]);
                                            setActiveTab("servicos");
                                        }}
                                        className="w-full py-2.5 px-4 rounded-xl bg-zinc-950 hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed text-amber-400 font-extrabold text-xs text-center cursor-pointer"
                                    >
                                        {paymentReceipt.verifiedPaid || receiptSentToWhatsApp ? "Concluir e Voltar para Serviços" : "🔒 Encaminhe no WhatsApp para Concluir"}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="p-5 space-y-4 text-xs text-zinc-800">
                                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1.5">
                                    <p className="text-[11px] font-bold uppercase text-zinc-500">Resumo para pagamento</p>
                                    {paymentModalInfo.title && <p className="font-extrabold text-zinc-950 text-sm">{paymentModalInfo.title}</p>}
                                    <div className="flex items-center justify-between pt-1">
                                        <span className="text-zinc-600">Valor a informar no Asaas:</span>
                                        <span className="text-base font-black text-emerald-700">{paymentModalInfo.amount > 0 ? formatCurrency(paymentModalInfo.amount) : "Livre"}</span>
                                    </div>
                                    <p className="text-[11px] text-zinc-600">Método selecionado: <strong>{onlinePaymentMethod}</strong></p>
                                </div>
                                {paymentModalInfo.amount > 0 && (
                                    <button type="button" onClick={() => { navigator.clipboard?.writeText(Number(paymentModalInfo.amount).toFixed(2).replace(".", ",")); showToast("Valor " + formatCurrency(paymentModalInfo.amount) + " copiado!"); }} className="w-full py-2 px-3 rounded-xl border border-zinc-300 hover:border-zinc-900 bg-white text-zinc-900 font-bold text-xs cursor-pointer">
                                        📋 Copiar Valor ({formatCurrency(paymentModalInfo.amount)}) para colar no Asaas
                                    </button>
                                )}
                                <p className="text-[11px] text-zinc-600 leading-relaxed">Por segurança bancária, o Asaas abre na janela oficial de checkout. Informe o valor acima e conclua via <strong>Cartão de Crédito</strong> ou <strong>PIX</strong>.</p>
                                <div className="space-y-2 pt-1">
                                    <button type="button" onClick={openDynamicAsaasCheckout} className="w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-black text-xs text-center shadow-md cursor-pointer">Abrir Aba do Asaas ↗</button>
                                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 space-y-2 text-xs text-zinc-800">
                                        <p className="font-bold text-amber-900">Restrição de Segurança</p>
                                        <p className="text-[11px] text-zinc-700">Sem confirmação automática da API, o sistema não emite selo PAGO. Anexe o comprovante para enviar como <strong>Aguardando Conferência</strong>.</p>
                                        <label className="flex items-start gap-2 cursor-pointer text-[11px]">
                                            <input type="checkbox" checked={paymentDeclarationChecked} onChange={(e) => setPaymentDeclarationChecked(e.target.checked)} className="mt-0.5" />
                                            <span>Declaro que realizei o pagamento no Asaas e anexarei o comprovante na conversa.</span>
                                        </label>
                                        <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={handleProofFileChange} className="block w-full text-[11px]" />
                                        {receiptProofFile && <p className="text-[11px] text-emerald-700 font-semibold">Arquivo anexado: {receiptProofFile.name}</p>}
                                        {proofError && <p className="text-[11px] text-red-600 font-bold">{proofError}</p>}
                                        <button type="button" disabled={checkingAsaasStatus || (!asaasPaymentId && (!paymentDeclarationChecked || !receiptProofFile))} onClick={handleRequestReceiptWithProof} className="w-full py-2.5 px-4 rounded-xl bg-zinc-900 disabled:opacity-40 text-amber-400 font-black text-xs cursor-pointer">
                                            {checkingAsaasStatus ? "Consultando Asaas..." : "Enviar Comprovante para Conferência"}
                                        </button>
                                    </div>
                                    <button
                                        type="button"
                                        disabled={isPaidButtonBlocked}
                                        aria-disabled={isPaidButtonBlocked}
                                        onClick={() => {
                                            if (isPaidButtonBlocked) return;
                                            setPaymentReceipt(null);
                                            setReceiptProofFile(null);
                                            setPaymentDeclarationChecked(false);
                                            setReceiptSentToWhatsApp(false);
                                            setIsPaymentModalOpen(false);
                                            setIsBookingOpen(false);
                                            setSelectedServiceIds([]);
                                            setActiveTab("servicos");
                                        }}
                                        className={`w-full py-2.5 px-4 rounded-xl font-black text-xs text-center transition-all ${isPaidButtonBlocked ? "bg-zinc-300 text-zinc-500 opacity-60 cursor-not-allowed" : "bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"}`}
                                    >
                                        {isPaidButtonBlocked ? "🔒 Já paguei — Voltar para Serviços" : "✓ Já paguei — Voltar para Serviços"}
                                    </button>
                                    <button type="button" onClick={() => { setPaymentReceipt(null); setIsPaymentModalOpen(false); }} className="w-full py-2 rounded-xl text-zinc-500 hover:text-zinc-900 font-bold text-xs cursor-pointer">
                                        Voltar para o site
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {toastMsg && (
                <div className="fixed bottom-4 right-4 z-50 bg-zinc-950 text-amber-400 px-4 py-2.5 rounded-xl text-xs font-bold shadow-lg">
                    {toastMsg}
                </div>
            )}
        </div>
    );
}
