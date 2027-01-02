import React, { useState } from "react";
import { Plus, Trash2, Package } from "lucide-react";

export default function AdminExtras(props) {
  const { section, products, formatCurrency, showToast } = props;

  const [customProducts, setCustomProducts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("kongo_extra_products_v1") || "[]");
    } catch {
      return [];
    }
  });
  const [prodName, setProdName] = useState("");
  const [prodPrice, setProdPrice] = useState("");
  const [stockMap, setStockMap] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("kongo_stock_v1") || "{}");
    } catch {
      return {};
    }
  });

  const formatMoney = (val) => {
    const num = Number(val) || 0;
    if (typeof formatCurrency === "function") return formatCurrency(num);
    return num.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  };

  const notify = (msg) => {
    if (typeof showToast === "function") showToast(msg);
  };

  const saveCustomProducts = (next) => {
    setCustomProducts(next);
    try {
      localStorage.setItem("kongo_extra_products_v1", JSON.stringify(next));
    } catch {}
  };

  const saveStock = (id, qty) => {
    const next = { ...stockMap, [id]: Math.max(0, Number(qty) || 0) };
    setStockMap(next);
    try {
      localStorage.setItem("kongo_stock_v1", JSON.stringify(next));
    } catch {}
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const cleanName = prodName.trim();
    const parsedPrice = Number(String(prodPrice).replace(",", "."));
    if (!cleanName || Number.isNaN(parsedPrice) || parsedPrice < 0) return;

    const newItem = {
      id: "extra-" + Date.now(),
      name: cleanName,
      price: parsedPrice,
      isCustom: true,
    };
    saveCustomProducts([...customProducts, newItem]);
    saveStock(newItem.id, 1);
    setProdName("");
    setProdPrice("");
    notify("Produto adicionado com sucesso!");
  };

  const handleDeleteCustomProduct = (id) => {
    saveCustomProducts(customProducts.filter((item) => item.id !== id));
    notify("Produto removido!");
  };

  if (section === "produtos") {
    const allProducts = [...(products || []), ...customProducts];

    return (
      <div className="bg-white p-5 rounded-2xl border space-y-4 text-xs">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4 text-amber-600" />
            <h2 className="text-base font-black">Produtos & Estoque</h2>
          </div>
          <span className="text-zinc-500 font-semibold">
            {allProducts.length} {allProducts.length === 1 ? "item" : "itens"}
          </span>
        </div>

        <form onSubmit={handleAddProduct} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <input
            type="text"
            placeholder="Nome do produto (ex: Pomada Matte)"
            value={prodName}
            onChange={(e) => setProdName(e.target.value)}
            className="px-3 py-2 rounded-xl border text-xs"
            required
          />
          <input
            type="number"
            step="0.01"
            min="0"
            placeholder="Preço (ex: 35.00)"
            value={prodPrice}
            onChange={(e) => setProdPrice(e.target.value)}
            className="px-3 py-2 rounded-xl border text-xs"
            required
          />
          <button
            type="submit"
            className="px-3 py-2 rounded-xl bg-zinc-950 text-amber-400 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Adicionar Produto
          </button>
        </form>

        <div className="space-y-2">
          {allProducts.length === 0 ? (
            <p className="text-zinc-500 py-4 text-center border rounded-xl bg-zinc-50">
              Nenhum produto cadastrado ainda.
            </p>
          ) : (
            allProducts.map((item, idx) => {
              const prodId = item.id ?? `prod-${idx}`;
              const qty = stockMap[prodId] ?? item.stock ?? 0;

              return (
                <div
                  key={prodId}
                  className="p-3 rounded-xl border bg-zinc-50 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <strong className="text-sm text-zinc-900">{item.name}</strong>
                    <p className="text-amber-700 font-bold">{formatMoney(item.price)}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="text-zinc-600 font-semibold">Estoque:</label>
                    <input
                      type="number"
                      min="0"
                      value={qty}
                      onChange={(e) => saveStock(prodId, e.target.value)}
                      className="w-20 px-2 py-1 rounded-lg border bg-white text-xs font-bold text-center"
                    />
                    {item.isCustom && (
                      <button
                        type="button"
                        onClick={() => handleDeleteCustomProduct(prodId)}
                        title="Excluir produto"
                        className="p-1.5 rounded-lg border bg-white text-rose-600 hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  }

  return null;
}
