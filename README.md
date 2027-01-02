# 💈 Kongo Barbearia — Agendamento & Pagamento Online

Aplicação web desenvolvida para a **Kongo Barbearia**, oferecendo agendamento de serviços, escolha de profissionais, resumo dinâmico de valores e checkout online integrado ao gateway **Asaas** (PIX e Cartão de Crédito), além de geração e encaminhamento de comprovantes via WhatsApp.

🔗 **Demo em produção:** [https://kongo-barbearia.vercel.app](https://kongo-barbearia.vercel.app)

---

## 🛠️ Linguagens e Tecnologias Utilizadas

### **Front-end**
- **JavaScript (ES6+)** — Lógica da aplicação, estados, manipulação de eventos e integrações com API.
- **React** (`src/App.jsx`) — Construção da interface reativa e modais dinâmicos.
- **JSX** — Estruturação dos componentes da interface.
- **HTML5** — Marcação semântica da aplicação.
- **CSS3 / Tailwind CSS** — Estilização responsiva e layout moderno.

### **Back-end / Serverless**
- **Node.js (Serverless Functions - Vercel)** — Rotas de API para comunicação segura com o Asaas sem expor credenciais no front-end:
  - `/api/asaas-checkout.js` — Criação dinâmica de clientes e cobranças com valor exato e descrição do serviço.
  - `/api/asaas-status.js` — Consulta do status real do pagamento (`CONFIRMED`, `RECEIVED`, `PENDING`).

### **Ferramentas & Infraestrutura**
- **Vite** — Bundler e servidor de desenvolvimento front-end.
- **Vercel** — Hospedagem, deploy contínuo e execução das funções serverless.
- **Asaas API v3** — Gateway de pagamentos online (PIX e Cartão de Crédito).
- **Git & GitHub** — Versionamento de código.

---

## ✨ Funcionalidades

- Catálogo interativo de serviços com cálculo automático de valor total.
- Agendamento de atendimento com seleção de data, horário e profissional.
- Modal de pagamento seguro com abertura de checkout em mini-janela oficial do Asaas.
- Verificação real do status do pagamento via API antes da emissão do comprovante confirmado.
- Geração de comprovante digital com protocolo, data/hora, serviços, valor e método de pagamento.
- Encaminhamento direto do comprovante via WhatsApp, cópia rápida do texto e opção de impressão/PDF.

---

## 🔐 Variáveis de Ambiente (Vercel)

Para executar a integração dinâmica com o Asaas em produção, configure no painel da Vercel:

- `ASAAS_API_KEY` — Chave de API da conta Asaas (armazenada como variável *Secret*).

---

## 🚀 Como rodar localmente

```bash
# Clonar o repositório
git clone [https://github.com/joao3313/kongo-barbearia.git](https://github.com/joao3313/kongo-barbearia.git)

# Entrar na pasta do projeto
cd kongo-barbearia

# Instalar as dependências
npm install

# Rodar o servidor de desenvolvimento
npm run dev
