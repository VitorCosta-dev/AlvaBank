"use client";

import React, { useState, useEffect, ReactNode } from "react";
import {
  Eye, EyeOff, ArrowUpRight, ArrowDownRight, CreditCard, PiggyBank,
  Home, Send, Wallet, TrendingUp, Copy, Plus, ChevronRight, Bell,
  Search, Lock, User, Smartphone, Monitor, QrCode, Check, ArrowLeft,
  Fingerprint, Utensils, Car, Film, House, MoreHorizontal, Landmark,
  ShieldCheck, LucideIcon
} from "lucide-react";
import {
  LineChart, Line, ResponsiveContainer, PieChart, Pie, Cell, XAxis
} from "recharts";

/* ---------------------------------- types ---------------------------------- */

type ScreenId = "home" | "extrato" | "pix" | "cartoes" | "investimentos";
type ViewMode = "mobile" | "web";

interface Transaction {
  id: number;
  name: string;
  date: string;
  amount: number;
  cat: string;
}

interface Contact {
  id: number;
  name: string;
  key: string;
  init: string;
}

interface Investment {
  id: number;
  name: string;
  type: string;
  value: number;
  ret: string;
}

interface NavItem {
  id: ScreenId;
  label: string;
  icon: LucideIcon;
}

/* ---------------------------------- tokens ---------------------------------- */

const C = {
  bg: "#F6F4FB",
  surface: "#FFFFFF",
  ink: "#1C1730",
  inkSoft: "#6E6786",
  primary: "#5B21B6",
  primaryDeep: "#3B0F86",
  primarySoft: "#EFE8FC",
  accent: "#00C2A8",
  accentSoft: "#DFF7F2",
  danger: "#E4463C",
  warn: "#F5A524",
  line: "#EAE6F5",
  dark: "#170F2B",
};

const CATEGORY_COLORS = [C.primary, C.accent, "#F5A524", "#E4463C", "#6E6786"];

function GlobalFonts() {
  useEffect(() => {
    if (document.getElementById("alva-fonts")) return;
    const link = document.createElement("style");
    link.id = "alva-fonts";
    link.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap');
    `;
    document.head.appendChild(link);
  }, []);
  return null;
}

const display = { fontFamily: "'Space Grotesk', sans-serif" };
const body = { fontFamily: "'Inter', sans-serif" };
const mono = { fontFamily: "'IBM Plex Mono', monospace" };

/* ---------------------------------- data ---------------------------------- */

const USER = { name: "Vitor Costa", firstName: "Vitor" };

const BALANCE = 8342.17;

const TRANSACTIONS: Transaction[] = [
  { id: 1, name: "iFood", date: "Hoje, 12:42", amount: -47.9, cat: "Alimentação" },
  { id: 2, name: "Transferência recebida — Ana P.", date: "Hoje, 09:15", amount: 620.0, cat: "Entrada" },
  { id: 3, name: "Uber", date: "Ontem, 19:03", amount: -23.5, cat: "Transporte" },
  { id: 4, name: "Netflix", date: "Ontem, 08:00", amount: -39.9, cat: "Lazer" },
  { id: 5, name: "Aluguel", date: "26 jul", amount: -1450.0, cat: "Moradia" },
  { id: 6, name: "Salário — Magazine Luiza", date: "25 jul", amount: 3200.0, cat: "Entrada" },
  { id: 7, name: "Farmácia São João", date: "24 jul", amount: -68.3, cat: "Outros" },
  { id: 8, name: "Posto Ipiranga", date: "22 jul", amount: -180.0, cat: "Transporte" },
];

const CATEGORY_ICON: Record<string, LucideIcon> = {
  Alimentação: Utensils,
  Transporte: Car,
  Lazer: Film,
  Moradia: House,
  Outros: MoreHorizontal,
  Entrada: ArrowDownRight,
};

const SPENDING = [
  { name: "Moradia", value: 1450, color: CATEGORY_COLORS[0] },
  { name: "Alimentação", value: 620, color: CATEGORY_COLORS[1] },
  { name: "Transporte", value: 380, color: CATEGORY_COLORS[2] },
  { name: "Lazer", value: 210, color: CATEGORY_COLORS[3] },
  { name: "Outros", value: 140, color: CATEGORY_COLORS[4] },
];

const PIX_CONTACTS: Contact[] = [
  { id: 1, name: "Ana Pereira", key: "ana.p@email.com", init: "AP" },
  { id: 2, name: "Bruno Alves", key: "(11) 98221-4471", init: "BA" },
  { id: 3, name: "Carla Nunes", key: "111.222.333-44", init: "CN" },
  { id: 4, name: "Lojas Renner", key: "renner@pix.com", init: "LR" },
];

const INVEST_GROWTH = [
  { mes: "Jan", valor: 31200 }, { mes: "Fev", valor: 32800 },
  { mes: "Mar", valor: 33950 }, { mes: "Abr", valor: 35100 },
  { mes: "Mai", valor: 36700 }, { mes: "Jun", valor: 39250 },
  { mes: "Jul", valor: 41830 },
];

const INVESTMENTS: Investment[] = [
  { id: 1, name: "Tesouro Selic 2029", type: "Renda fixa", value: 18420, ret: "+9.4% a.a." },
  { id: 2, name: "CDB Alva 118% CDI", type: "Renda fixa", value: 12100, ret: "+11.2% a.a." },
  { id: 3, name: "Ações — Carteira Tech", type: "Renda variável", value: 7310, ret: "+4.1% no mês" },
  { id: 4, name: "Fundo Multimercado", type: "Fundos", value: 4000, ret: "-1.2% no mês" },
];

const CARD = { number: "5412", limit: 6500, used: 2140 };

const money = (v: number, hide: boolean) =>
  hide ? "R$ ••••••" : v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/* ---------------------------------- root ---------------------------------- */

export default function AlvaPrototype() {
  const [viewMode, setViewMode] = useState<ViewMode>("mobile");
  const [screen, setScreen] = useState<ScreenId | "login">("login");
  const [hideBalance, setHideBalance] = useState(false);

  const nav: NavItem[] = [
    { id: "home", label: "Início", icon: Home },
    { id: "extrato", label: "Extrato", icon: Wallet },
    { id: "pix", label: "Pix", icon: Send },
    { id: "cartoes", label: "Cartões", icon: CreditCard },
    { id: "investimentos", label: "Investir", icon: TrendingUp },
  ];

  return (
    <div
      className="w-full min-h-screen flex flex-col items-center justify-center py-10 px-4"
      style={{ ...body, background: `radial-gradient(circle at 20% 10%, ${C.primarySoft}, ${C.bg} 55%)` }}
    >
      <GlobalFonts />

      {/* header / switch */}
      <div className="w-full max-w-5xl flex items-center justify-between mb-6 px-1">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: C.primary }}
          >
            <span style={{ ...display, color: "white", fontSize: 15, fontWeight: 700 }}>A</span>
          </div>
          <span style={{ ...display, fontWeight: 700, fontSize: 18, color: C.ink }}>alva</span>
        </div>

        <div
          className="flex items-center rounded-full p-1"
          style={{ background: C.surface, border: `1px solid ${C.line}` }}
        >
          {(
            [
              { id: "mobile", icon: Smartphone, label: "App" },
              { id: "web", icon: Monitor, label: "Web" },
            ] as { id: ViewMode; icon: LucideIcon; label: string }[]
          ).map((m) => (
            <button
              key={m.id}
              onClick={() => setViewMode(m.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-colors"
              style={{
                background: viewMode === m.id ? C.primary : "transparent",
                color: viewMode === m.id ? "white" : C.inkSoft,
                fontWeight: 600,
              }}
            >
              <m.icon size={14} />
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {viewMode === "mobile" ? (
        <PhoneFrame>
          {screen === "login" ? (
            <LoginScreen onEnter={() => setScreen("home")} />
          ) : (
            <MobileApp
              screen={screen}
              setScreen={setScreen}
              nav={nav}
              hideBalance={hideBalance}
              setHideBalance={setHideBalance}
            />
          )}
        </PhoneFrame>
      ) : (
        <WebApp
          screen={screen === "login" ? "home" : screen}
          setScreen={setScreen}
          nav={nav}
          hideBalance={hideBalance}
          setHideBalance={setHideBalance}
        />
      )}
    </div>
  );
}

/* ---------------------------------- phone frame ---------------------------------- */

function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative rounded-[2.75rem] p-3 shadow-2xl"
      style={{ background: C.dark, width: 375, height: 780 }}
    >
      <div
        className="absolute left-1/2 top-3 -translate-x-1/2 w-28 h-6 rounded-full z-20"
        style={{ background: C.dark }}
      />
      <div
        className="w-full h-full rounded-[2.1rem] overflow-hidden relative flex flex-col"
        style={{ background: C.bg }}
      >
        {children}
      </div>
    </div>
  );
}

interface MobileAppProps {
  screen: ScreenId;
  setScreen: (s: ScreenId) => void;
  nav: NavItem[];
  hideBalance: boolean;
  setHideBalance: (v: boolean) => void;
}

function MobileApp({ screen, setScreen, nav, hideBalance, setHideBalance }: MobileAppProps) {
  const screens: Record<ScreenId, ReactNode> = {
    home: <HomeScreen hideBalance={hideBalance} setHideBalance={setHideBalance} setScreen={setScreen} />,
    extrato: <ExtratoScreen />,
    pix: <PixScreen />,
    cartoes: <CartoesScreen />,
    investimentos: <InvestimentosScreen />,
  };
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto">{screens[screen]}</div>
      <div
        className="flex items-center justify-around py-2.5 border-t"
        style={{ background: C.surface, borderColor: C.line }}
      >
        {nav.map((n) => {
          const active = screen === n.id;
          return (
            <button
              key={n.id}
              onClick={() => setScreen(n.id)}
              className="flex flex-col items-center gap-1 px-2"
            >
              <n.icon size={20} color={active ? C.primary : C.inkSoft} strokeWidth={active ? 2.4 : 2} />
              <span style={{ fontSize: 10, fontWeight: active ? 700 : 500, color: active ? C.primary : C.inkSoft }}>
                {n.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------- login ---------------------------------- */

function LoginScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="h-full flex flex-col justify-between px-7 py-10" style={{ background: C.primary }}>
      <div />
      <div>
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
          style={{ background: "rgba(255,255,255,0.15)" }}
        >
          <span style={{ ...display, color: "white", fontSize: 26, fontWeight: 700 }}>A</span>
        </div>
        <h1 style={{ ...display, color: "white", fontSize: 30, fontWeight: 700, lineHeight: 1.15 }}>
          Seu dinheiro,{"\n"}sem complicação.
        </h1>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, marginTop: 10 }}>
          Entre com sua conta Alva para continuar.
        </p>

        <div className="mt-8 space-y-3">
          <div className="rounded-xl px-4 py-3 flex items-center gap-3" style={{ background: "rgba(255,255,255,0.12)" }}>
            <User size={16} color="rgba(255,255,255,0.7)" />
            <span style={{ color: "rgba(255,255,255,0.9)", fontSize: 14 }}>{"CPF: 123.456.789-00"}</span>
          </div>
          <div className="rounded-xl px-4 py-3 flex items-center gap-3" style={{ background: "rgba(255,255,255,0.12)" }}>
            <Lock size={16} color="rgba(255,255,255,0.7)" />
            <span style={{ color: "rgba(255,255,255,0.9)", fontSize: 14 }}>••••••••</span>
          </div>
        </div>

        <button
          onClick={onEnter}
          className="w-full mt-6 rounded-xl py-3.5 flex items-center justify-center gap-2"
          style={{ background: C.accent }}
        >
          <Fingerprint size={18} color={C.dark} />
          <span style={{ color: C.dark, fontWeight: 700, fontSize: 14 }}>Entrar com biometria</span>
        </button>
      </div>
      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, textAlign: "center" }}>
        Protótipo de portfolio — dados fictícios
      </p>
    </div>
  );
}

/* ---------------------------------- shared bits ---------------------------------- */

function TopBar({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle: string;
  right?: ReactNode;
}) {
  return (
    <div className="px-5 pt-6 pb-4 flex items-center justify-between">
      <div>
        <p style={{ color: C.inkSoft, fontSize: 12 }}>{subtitle}</p>
        <h2 style={{ ...display, fontSize: 19, fontWeight: 700, color: C.ink }}>{title}</h2>
      </div>
      {right}
    </div>
  );
}

function TxRow({ tx }: { tx: Transaction }) {
  const Icon = CATEGORY_ICON[tx.cat] || MoreHorizontal;
  const positive = tx.amount > 0;
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
          style={{ background: positive ? C.accentSoft : C.primarySoft }}
        >
          <Icon size={16} color={positive ? C.accent : C.primary} />
        </div>
        <div>
          <p style={{ fontSize: 13.5, fontWeight: 600, color: C.ink }}>{tx.name}</p>
          <p style={{ fontSize: 11.5, color: C.inkSoft }}>{tx.date}</p>
        </div>
      </div>
      <span style={{ ...mono, fontSize: 13.5, fontWeight: 600, color: positive ? C.accent : C.ink }}>
        {positive ? "+" : ""}
        {tx.amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
      </span>
    </div>
  );
}

/* ---------------------------------- home ---------------------------------- */

interface HomeScreenProps {
  hideBalance: boolean;
  setHideBalance: (v: boolean) => void;
  setScreen: (s: ScreenId) => void;
}

function HomeScreen({ hideBalance, setHideBalance, setScreen }: HomeScreenProps) {
  const quick: NavItem[] = [
    { id: "pix", label: "Pix", icon: Send },
    { id: "cartoes", label: "Cartões", icon: CreditCard },
    { id: "investimentos", label: "Investir", icon: PiggyBank },
    { id: "extrato", label: "Extrato", icon: Wallet },
  ];
  return (
    <div className="pb-6">
      <TopBar
        subtitle="Boa tarde"
        title={USER.firstName}
        right={
          <div className="flex items-center gap-3">
            <Bell size={19} color={C.ink} />
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: C.primary }}
            >
              <span style={{ color: "white", fontSize: 12, fontWeight: 700 }}>VC</span>
            </div>
          </div>
        }
      />

      <div className="px-5">
        <div
          className="rounded-2xl p-5"
          style={{ background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDeep})` }}
        >
          <div className="flex items-center justify-between">
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12.5 }}>Saldo disponível</span>
            <button onClick={() => setHideBalance(!hideBalance)}>
              {hideBalance ? <EyeOff size={16} color="white" /> : <Eye size={16} color="white" />}
            </button>
          </div>
          <p style={{ ...mono, color: "white", fontSize: 28, fontWeight: 600, marginTop: 6 }}>
            {money(BALANCE, hideBalance)}
          </p>
          <div className="flex items-center gap-1 mt-3">
            <ArrowUpRight size={13} color={C.accent} />
            <span style={{ color: C.accent, fontSize: 11.5, fontWeight: 600 }}>+3.4% este mês</span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 mt-5">
          {quick.map((q) => (
            <button key={q.id} onClick={() => setScreen(q.id)} className="flex flex-col items-center gap-1.5">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: C.surface, border: `1px solid ${C.line}` }}
              >
                <q.icon size={18} color={C.primary} />
              </div>
              <span style={{ fontSize: 10.5, color: C.inkSoft, fontWeight: 500 }}>{q.label}</span>
            </button>
          ))}
        </div>

        <div
          className="rounded-2xl p-4 mt-5 flex items-center gap-3"
          style={{ background: C.accentSoft }}
        >
          <TrendingUp size={20} color={C.accent} />
          <div>
            <p style={{ fontSize: 12.5, fontWeight: 700, color: C.ink }}>Seus investimentos renderam R$ 2.630 este ano</p>
            <p style={{ fontSize: 11, color: C.inkSoft }}>Toque para ver o detalhamento</p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-6 mb-1">
          <span style={{ fontSize: 13.5, fontWeight: 700, color: C.ink }}>Últimas movimentações</span>
          <button onClick={() => setScreen("extrato")} style={{ fontSize: 12, color: C.primary, fontWeight: 600 }}>
            Ver tudo
          </button>
        </div>
        <div className="divide-y" style={{ borderColor: C.line }}>
          {TRANSACTIONS.slice(0, 4).map((tx) => (
            <TxRow key={tx.id} tx={tx} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- extrato ---------------------------------- */

function ExtratoScreen() {
  const [filter, setFilter] = useState("Todos");
  const filtered = TRANSACTIONS.filter((t) => {
    if (filter === "Todos") return true;
    if (filter === "Entradas") return t.amount > 0;
    return t.amount < 0;
  });

  return (
    <div className="pb-6">
      <TopBar subtitle="Sua conta" title="Extrato" />
      <div className="px-5">
        <div
          className="flex items-center gap-2 rounded-xl px-3 py-2.5 mb-4"
          style={{ background: C.surface, border: `1px solid ${C.line}` }}
        >
          <Search size={15} color={C.inkSoft} />
          <span style={{ fontSize: 13, color: C.inkSoft }}>Buscar transação</span>
        </div>

        <div className="flex items-center gap-2 mb-3">
          {["Todos", "Entradas", "Saídas"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{
                background: filter === f ? C.primary : C.surface,
                color: filter === f ? "white" : C.inkSoft,
                border: `1px solid ${filter === f ? C.primary : C.line}`,
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="divide-y" style={{ borderColor: C.line }}>
          {filtered.map((tx) => (
            <TxRow key={tx.id} tx={tx} />
          ))}
        </div>

        <div className="mt-6">
          <p style={{ fontSize: 13.5, fontWeight: 700, color: C.ink, marginBottom: 10 }}>Gastos por categoria</p>
          <div className="flex items-center gap-4">
            <div style={{ width: 110, height: 110 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={SPENDING} dataKey="value" innerRadius={32} outerRadius={52} paddingAngle={3}>
                    {SPENDING.map((s, i) => (
                      <Cell key={i} fill={s.color} stroke="none" />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-1.5">
              {SPENDING.map((s) => (
                <div key={s.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                    <span style={{ fontSize: 11.5, color: C.inkSoft }}>{s.name}</span>
                  </div>
                  <span style={{ fontSize: 11.5, fontWeight: 600, color: C.ink }}>
                    {s.value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- pix ---------------------------------- */

function PixScreen() {
  const [step, setStep] = useState<"contacts" | "amount" | "success">("contacts");
  const [selected, setSelected] = useState<Contact | null>(null);
  const [amount, setAmount] = useState("150,00");

  if (step === "success") {
    return (
      <div className="h-full flex flex-col items-center justify-center px-8 text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5" style={{ background: C.accentSoft }}>
          <Check size={28} color={C.accent} strokeWidth={3} />
        </div>
        <p style={{ ...display, fontSize: 18, fontWeight: 700, color: C.ink }}>Pix enviado!</p>
        <p style={{ fontSize: 13, color: C.inkSoft, marginTop: 6 }}>
          R$ {amount} para {selected?.name} concluído com sucesso.
        </p>
        <button
          onClick={() => {
            setStep("contacts");
            setSelected(null);
          }}
          className="mt-8 rounded-xl px-5 py-3"
          style={{ background: C.primary }}
        >
          <span style={{ color: "white", fontWeight: 700, fontSize: 13.5 }}>Voltar ao início</span>
        </button>
      </div>
    );
  }

  if (step === "amount") {
    return (
      <div className="h-full flex flex-col px-5 pt-6 pb-6">
        <button onClick={() => setStep("contacts")} className="mb-4">
          <ArrowLeft size={18} color={C.ink} />
        </button>
        <div className="flex flex-col items-center flex-1 justify-center">
          <div className="w-14 h-14 rounded-full flex items-center justify-center mb-3" style={{ background: C.primarySoft }}>
            <span style={{ color: C.primary, fontWeight: 700 }}>{selected?.init}</span>
          </div>
          <p style={{ fontSize: 13, color: C.inkSoft }}>Enviar para</p>
          <p style={{ fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 24 }}>{selected?.name}</p>
          <span style={{ ...mono, fontSize: 34, fontWeight: 600, color: C.ink }}>R$ {amount}</span>
          <div className="grid grid-cols-3 gap-3 mt-4 w-full max-w-[240px]">
            {["50", "100", "200"].map((v) => (
              <button
                key={v}
                onClick={() => setAmount(v + ",00")}
                className="rounded-lg py-1.5 text-xs font-semibold"
                style={{ background: C.primarySoft, color: C.primary }}
              >
                R$ {v}
              </button>
            ))}
          </div>
        </div>
        <button onClick={() => setStep("success")} className="w-full rounded-xl py-3.5" style={{ background: C.primary }}>
          <span style={{ color: "white", fontWeight: 700, fontSize: 14 }}>Confirmar transferência</span>
        </button>
      </div>
    );
  }

  return (
    <div className="pb-6">
      <TopBar subtitle="Transferência instantânea" title="Pix" />
      <div className="px-5">
        <div className="grid grid-cols-4 gap-2 mb-6">
          {[
            { icon: QrCode, label: "Ler QR" },
            { icon: Copy, label: "Copiar chave" },
            { icon: Plus, label: "Minhas chaves" },
            { icon: Landmark, label: "Agendados" },
          ].map((a) => (
            <div key={a.label} className="flex flex-col items-center gap-1.5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
                <a.icon size={17} color={C.primary} />
              </div>
              <span style={{ fontSize: 9.5, color: C.inkSoft, textAlign: "center" }}>{a.label}</span>
            </div>
          ))}
        </div>

        <p style={{ fontSize: 13.5, fontWeight: 700, color: C.ink, marginBottom: 8 }}>Enviar para</p>
        <div className="space-y-1">
          {PIX_CONTACTS.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setSelected(c);
                setStep("amount");
              }}
              className="w-full flex items-center gap-3 py-2.5"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: C.primarySoft }}>
                <span style={{ color: C.primary, fontWeight: 700, fontSize: 12 }}>{c.init}</span>
              </div>
              <div className="text-left flex-1">
                <p style={{ fontSize: 13, fontWeight: 600, color: C.ink }}>{c.name}</p>
                <p style={{ fontSize: 11, color: C.inkSoft }}>{c.key}</p>
              </div>
              <ChevronRight size={16} color={C.inkSoft} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- cartões ---------------------------------- */

function CartoesScreen() {
  const pct = Math.round((CARD.used / CARD.limit) * 100);
  return (
    <div className="pb-6">
      <TopBar subtitle="Seu cartão" title="Cartões" />
      <div className="px-5">
        <div
          className="rounded-2xl p-5 relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${C.dark}, ${C.primaryDeep})`, height: 180 }}
        >
          <div
            className="absolute -right-8 -top-8 w-32 h-32 rounded-full"
            style={{ background: "rgba(255,255,255,0.06)" }}
          />
          <div className="flex items-center justify-between">
            <span style={{ ...display, color: "white", fontWeight: 700, fontSize: 15 }}>alva</span>
            <ShieldCheck size={18} color="rgba(255,255,255,0.6)" />
          </div>
          <p style={{ ...mono, color: "white", fontSize: 17, letterSpacing: 2, marginTop: 34 }}>
            •••• •••• •••• {CARD.number}
          </p>
          <div className="flex items-center justify-between mt-4">
            <div>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 9 }}>TITULAR</p>
              <p style={{ color: "white", fontSize: 12, fontWeight: 600 }}>VITOR COSTA</p>
            </div>
            <div>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 9 }}>VALIDADE</p>
              <p style={{ color: "white", fontSize: 12, fontWeight: 600 }}>08/30</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl p-4 mt-5" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
          <div className="flex items-center justify-between mb-2">
            <span style={{ fontSize: 12.5, color: C.inkSoft }}>Fatura atual</span>
            <span style={{ ...mono, fontSize: 13, fontWeight: 700, color: C.ink }}>
              {CARD.used.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
            </span>
          </div>
          <div className="w-full h-2 rounded-full" style={{ background: C.line }}>
            <div className="h-2 rounded-full" style={{ width: `${pct}%`, background: C.primary }} />
          </div>
          <p style={{ fontSize: 11, color: C.inkSoft, marginTop: 6 }}>
            {pct}% do limite de {CARD.limit.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} usado
          </p>
        </div>

        <p style={{ fontSize: 13.5, fontWeight: 700, color: C.ink, margin: "18px 0 4px" }}>Compras no cartão</p>
        <div className="divide-y" style={{ borderColor: C.line }}>
          {TRANSACTIONS.filter((t) => t.amount < 0)
            .slice(0, 4)
            .map((tx) => (
              <TxRow key={tx.id} tx={tx} />
            ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- investimentos ---------------------------------- */

function InvestimentosScreen() {
  const total = INVESTMENTS.reduce((s, i) => s + i.value, 0);
  return (
    <div className="pb-6">
      <TopBar subtitle="Sua carteira" title="Investimentos" />
      <div className="px-5">
        <p style={{ fontSize: 12, color: C.inkSoft }}>Total investido</p>
        <p style={{ ...mono, fontSize: 26, fontWeight: 600, color: C.ink }}>
          {total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
        </p>

        <div style={{ height: 130 }} className="mt-3 -ml-2">
          <ResponsiveContainer>
            <LineChart data={INVEST_GROWTH}>
              <XAxis dataKey="mes" tick={{ fontSize: 10, fill: C.inkSoft }} axisLine={false} tickLine={false} />
              <Line type="monotone" dataKey="valor" stroke={C.primary} strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <p style={{ fontSize: 13.5, fontWeight: 700, color: C.ink, margin: "8px 0 6px" }}>Seus ativos</p>
        <div className="space-y-2">
          {INVESTMENTS.map((inv) => {
            const positive = !inv.ret.startsWith("-");
            return (
              <div key={inv.id} className="flex items-center justify-between rounded-xl p-3" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: C.ink }}>{inv.name}</p>
                  <p style={{ fontSize: 11, color: C.inkSoft }}>{inv.type}</p>
                </div>
                <div className="text-right">
                  <p style={{ ...mono, fontSize: 12.5, fontWeight: 600, color: C.ink }}>
                    {inv.value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                  </p>
                  <p style={{ fontSize: 10.5, color: positive ? C.accent : C.danger, fontWeight: 600 }}>{inv.ret}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- web app ---------------------------------- */

interface WebAppProps {
  screen: ScreenId;
  setScreen: (s: ScreenId) => void;
  nav: NavItem[];
  hideBalance: boolean;
  setHideBalance: (v: boolean) => void;
}

function WebApp({ screen, setScreen, nav, hideBalance, setHideBalance }: WebAppProps) {
  const screens: Record<ScreenId, ReactNode> = {
    home: <WebHome hideBalance={hideBalance} setHideBalance={setHideBalance} />,
    extrato: <ExtratoScreen />,
    pix: <PixScreen />,
    cartoes: <CartoesScreen />,
    investimentos: <InvestimentosScreen />,
  };

  return (
    <div
      className="w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl flex"
      style={{ background: C.bg, height: 640 }}
    >
      <div className="w-56 shrink-0 flex flex-col py-6 px-4" style={{ background: C.dark }}>
        <div className="flex items-center gap-2 px-2 mb-8">
          <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: C.primary }}>
            <span style={{ ...display, color: "white", fontSize: 13, fontWeight: 700 }}>A</span>
          </div>
          <span style={{ ...display, color: "white", fontWeight: 700, fontSize: 16 }}>alva</span>
        </div>
        <div className="flex-1 space-y-1">
          {nav.map((n) => {
            const active = screen === n.id;
            return (
              <button
                key={n.id}
                onClick={() => setScreen(n.id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl"
                style={{ background: active ? "rgba(255,255,255,0.1)" : "transparent" }}
              >
                <n.icon size={16} color={active ? "white" : "rgba(255,255,255,0.5)"} />
                <span style={{ fontSize: 13, fontWeight: active ? 700 : 500, color: active ? "white" : "rgba(255,255,255,0.55)" }}>
                  {n.label}
                </span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2.5 px-2 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: C.primary }}>
            <span style={{ color: "white", fontSize: 11, fontWeight: 700 }}>VC</span>
          </div>
          <div>
            <p style={{ color: "white", fontSize: 12, fontWeight: 600 }}>Vitor Costa</p>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 10.5 }}>Conta Alva</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">{screens[screen]}</div>
    </div>
  );
}

function WebHome({
  hideBalance,
  setHideBalance,
}: {
  hideBalance: boolean;
  setHideBalance: (v: boolean) => void;
}) {
  return (
    <div className="p-7">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p style={{ color: C.inkSoft, fontSize: 12.5 }}>Boa tarde</p>
          <h2 style={{ ...display, fontSize: 22, fontWeight: 700, color: C.ink }}>{USER.firstName}</h2>
        </div>
        <div className="flex items-center gap-2 rounded-xl px-3 py-2" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
          <Search size={14} color={C.inkSoft} />
          <span style={{ fontSize: 12.5, color: C.inkSoft }}>Buscar</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div
          className="col-span-2 rounded-2xl p-6"
          style={{ background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDeep})` }}
        >
          <div className="flex items-center justify-between">
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}>Saldo disponível</span>
            <button onClick={() => setHideBalance(!hideBalance)}>
              {hideBalance ? <EyeOff size={16} color="white" /> : <Eye size={16} color="white" />}
            </button>
          </div>
          <p style={{ ...mono, color: "white", fontSize: 34, fontWeight: 600, marginTop: 8 }}>
            {money(BALANCE, hideBalance)}
          </p>
          <div className="flex items-center gap-1 mt-3">
            <ArrowUpRight size={13} color={C.accent} />
            <span style={{ color: C.accent, fontSize: 12, fontWeight: 600 }}>+3.4% este mês</span>
          </div>
        </div>

        <div className="rounded-2xl p-5 flex flex-col justify-center" style={{ background: C.accentSoft }}>
          <TrendingUp size={20} color={C.accent} />
          <p style={{ fontSize: 12.5, fontWeight: 700, color: C.ink, marginTop: 8 }}>
            Investimentos renderam R$ 2.630 este ano
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 mt-6">
        <div className="rounded-2xl p-5" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
          <p style={{ fontSize: 12.5, fontWeight: 700, color: C.ink, marginBottom: 8 }}>Gastos por categoria</p>
          <div style={{ height: 140 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={SPENDING} dataKey="value" innerRadius={34} outerRadius={58} paddingAngle={3}>
                  {SPENDING.map((s, i) => (
                    <Cell key={i} fill={s.color} stroke="none" />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-2 rounded-2xl p-5" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
          <div className="flex items-center justify-between mb-2">
            <p style={{ fontSize: 12.5, fontWeight: 700, color: C.ink }}>Últimas movimentações</p>
          </div>
          <div className="divide-y" style={{ borderColor: C.line }}>
            {TRANSACTIONS.slice(0, 4).map((tx) => (
              <TxRow key={tx.id} tx={tx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
