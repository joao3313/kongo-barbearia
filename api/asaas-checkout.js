export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  const apiKey = (process.env.ASAAS_API_KEY || "").trim();
  if (!apiKey) {
    return res.status(500).json({ error: "ASAAS_API_KEY não encontrada nas variáveis de ambiente da Vercel." });
  }

  const baseUrl = apiKey.includes("_hmlg_")
    ? "https://api-sandbox.asaas.com/v3"
    : "https://api.asaas.com/v3";

  const headers = {
    "Content-Type": "application/json",
    access_token: apiKey,
  };

  try {
    const { customerName, customerPhone, customerCpf, description, value, billingType } = req.body || {};
    const numericValue = Number(value || 0);
    if (!numericValue || numericValue < 5) {
      return res.status(400).json({ error: "Valor mínimo no Asaas é R$ 5,00." });
    }

    const cleanPhone = String(customerPhone || "").replace(/\D/g, "");
    const cleanCpf = String(customerCpf || "").replace(/\D/g, "");

    // 1. Tenta buscar cliente existente pelo telefone ou cria um novo
    let customerId = null;
    if (cleanPhone.length >= 10) {
      const searchRes = await fetch(`${baseUrl}/customers?mobilePhone=${cleanPhone}&limit=1`, { headers });
      const searchData = await searchRes.json();
      if (searchData?.data?.[0]?.id) {
        customerId = searchData.data[0].id;
      }
    }

    if (!customerId) {
      const custBody = {
        name: String(customerName || "Cliente Kongo Barbearia").trim(),
        mobilePhone: cleanPhone.length >= 10 ? cleanPhone : undefined,
        cpfCnpj: cleanCpf.length === 11 || cleanCpf.length === 14 ? cleanCpf : "24971563792",
      };
      const custRes = await fetch(`${baseUrl}/customers`, {
        method: "POST",
        headers,
        body: JSON.stringify(custBody),
      });
      const custData = await custRes.json();
      if (!custRes.ok || !custData.id) {
        const msg = custData?.errors?.[0]?.description || "Erro ao cadastrar cliente no Asaas.";
        return res.status(400).json({ error: msg, details: custData });
      }
      customerId = custData.id;
    }

    // 2. Cria a cobrança com valor exato e descrição do serviço
    const dueDate = new Date().toISOString().split("T")[0];
    const payRes = await fetch(`${baseUrl}/payments`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        customer: customerId,
        billingType: billingType || "UNDEFINED",
        value: numericValue,
        dueDate,
        description: String(description || "Atendimento Kongo Barbearia"),
      }),
    });
    const payData = await payRes.json();

    if (!payRes.ok || !payData.invoiceUrl) {
      const msg = payData?.errors?.[0]?.description || "Erro ao criar cobrança no Asaas.";
      return res.status(400).json({ error: msg, details: payData });
    }

    return res.status(200).json({ invoiceUrl: payData.invoiceUrl, id: payData.id });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Falha de comunicação com o Asaas." });
  }
}
