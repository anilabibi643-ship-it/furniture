"use client";

import { useState } from "react";

type Product = {
  id: number;
  name: string;
  category: "Living" | "Bedroom" | "Office" | "Outdoor";
  price: number;
  description: string;
};

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Modern Sofa Set",
    category: "Living",
    price: 85000,
    description: "3-seater sofa with premium fabric and wooden legs.",
  },
  {
    id: 2,
    name: "King Size Bed",
    category: "Bedroom",
    price: 120000,
    description: "Solid wood king bed with storage drawers.",
  },
  {
    id: 3,
    name: "Ergonomic Office Chair",
    category: "Office",
    price: 25000,
    description: "Adjustable lumbar support and breathable mesh.",
  },
  {
    id: 4,
    name: "Patio Dining Set",
    category: "Outdoor",
    price: 70000,
    description: "Weather-resistant rattan set for 6 people.",
  },
];

export default function FurnitureMarketingPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"All" | Product["category"]>("All");
  const [inquiry, setInquiry] = useState<Product[]>([]);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const categories: ("All" | Product["category"])[] = ["All", "Living", "Bedroom", "Office", "Outdoor"];

  const filtered = PRODUCTS.filter((p) => {
    const matchesSearch =
      search.trim() === "" ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  const addToInquiry = (p: Product) => {
    if (inquiry.find((x) => x.id === p.id)) return; // avoid duplicates
    setInquiry((prev) => [...prev, p]);
  };

  const removeFromInquiry = (id: number) => {
    setInquiry((prev) => prev.filter((x) => x.id !== id));
  };

  const handleSendInquiry = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || inquiry.length === 0) {
      setSentMessage("Please provide name, email and add at least one product to inquiry.");
      setTimeout(() => setSentMessage(null), 3000);
      return;
    }

    // Simulate send (no backend in this template)
    console.log("Inquiry sent:", { contactName, contactEmail, contactMessage, inquiry });
    setSentMessage("Inquiry sent successfully (simulated). We'll contact you soon.");
    setContactName("");
    setContactEmail("");
    setContactMessage("");
    setInquiry([]);
    setTimeout(() => setSentMessage(null), 4000);
  };

  const totalEstimate = inquiry.reduce((s, p) => s + p.price, 0);

  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#fbfdff",
        minHeight: "100vh",
        padding: 28,
      }}
    >
      {/* Hero */}
      <header
        style={{
          maxWidth: 1100,
          margin: "0 auto 22px",
          padding: 20,
          borderRadius: 12,
          background: "linear-gradient(90deg,#ffffff,#f1f9f9)",
          border: "3px solid #0ea5a4",
          display: "flex",
          gap: 20,
          alignItems: "center",
        }}
      >
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontSize: 32, fontWeight: 800, color: "#065f46" }}>
            🛋️ Premium Furniture — Crafted for Comfort & Style
          </h1>
          <p style={{ marginTop: 8, color: "#374151", fontSize: 16 }}>
            Discover curated living, bedroom, office and outdoor collections. Request a quote or schedule a showroom visit.
          </p>
          <div style={{ marginTop: 14, display: "flex", gap: 12 }}>
            <a
              href="#catalog"
              style={{
                padding: "10px 14px",
                background: "#0ea5a4",
                color: "white",
                borderRadius: 8,
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              Browse Catalog
            </a>
            <a
              href="#inquiry"
              style={{
                padding: "10px 14px",
                background: "#e6f7f5",
                color: "#065f46",
                borderRadius: 8,
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              Request Quote
            </a>
          </div>
        </div>

        <div
          style={{
            width: 220,
            padding: 12,
            borderRadius: 10,
            background: "#f1f5f9",
            border: "2px solid #e6eef0",
            textAlign: "center",
          }}
        >
          <div style={{ fontWeight: 800, color: "#0b1228" }}>Free Delivery</div>
          <div style={{ marginTop: 6, color: "#6b7280" }}>On orders above Rs. 100,000</div>
        </div>
      </header>

      {/* Main grid */}
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 360px", gap: 18 }}>
        {/* Left: Catalog */}
        <section id="catalog">
          {/* Filters */}
          <div style={{ marginBottom: 12, display: "flex", gap: 10, alignItems: "center" }}>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #dbeafe" }}
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              style={{ padding: 10, borderRadius: 8, border: "1px solid #dbeafe" }}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Product grid */}
          <div
            style={{
              display: "grid",
              gap: 14,
              gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))",
            }}
          >
            {filtered.map((p) => (
              <article
                key={p.id}
                style={{
                  background: "white",
                  borderRadius: 10,
                  padding: 14,
                  border: "2px solid #e6eef0",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ height: 140, borderRadius: 8, background: "#f8fafc", border: "1px dashed #e6eef0", display: "flex", alignItems: "center", justifyContent: "center", color: "#94a3b8" }}>
                  Image
                </div>
                <div style={{ fontWeight: 800, color: "#0b1228" }}>{p.name}</div>
                <div style={{ color: "#6b7280", fontSize: 13 }}>{p.description}</div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontWeight: 700, color: "#065f46" }}>Rs {p.price.toLocaleString()}</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      onClick={() => addToInquiry(p)}
                      style={{ padding: "8px 10px", background: "#0ea5a4", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 700 }}
                    >
                      + Inquiry
                    </button>
                    <button
                      onClick={() => alert(`More details about ${p.name}`)}
                      style={{ padding: "8px 10px", background: "#e6eef0", color: "#0b1228", border: "none", borderRadius: 8, cursor: "pointer" }}
                    >
                      Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
            {filtered.length === 0 && (
              <div style={{ gridColumn: "1/-1", padding: 20, textAlign: "center", color: "#6b7280" }}>No products found.</div>
            )}
          </div>
        </section>

        {/* Right: Inquiry & Contact */}
        <aside id="inquiry" style={{ position: "sticky", top: 20 }}>
          <div style={{ background: "white", padding: 16, borderRadius: 10, border: "3px solid #fde68a" }}>
            <h3 style={{ margin: 0, color: "#92400e" }}>📝 Inquiry Basket</h3>
            <div style={{ marginTop: 8, color: "#6b7280", fontSize: 13 }}>{inquiry.length} product(s)</div>

            <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
              {inquiry.length === 0 ? (
                <div style={{ padding: 10, borderRadius: 8, background: "#fff7ed", color: "#92400e" }}>Add products to request a quote.</div>
              ) : (
                <>
                  {inquiry.map((p) => (
                    <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, background: "#fffaf0", padding: 8, borderRadius: 8, border: "1px solid #fde68a" }}>
                      <div style={{ fontSize: 14 }}>{p.name}</div>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <div style={{ fontWeight: 700 }}>Rs {p.price.toLocaleString()}</div>
                        <button onClick={() => removeFromInquiry(p.id)} style={{ padding: "6px 8px", background: "#ef4444", color: "white", border: "none", borderRadius: 6, cursor: "pointer" }}>
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}

                  <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, marginTop: 6 }}>
                    <div>Estimate</div>
                    <div>Rs {totalEstimate.toLocaleString()}</div>
                  </div>
                </>
              )}
            </div>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleSendInquiry(); }} style={{ marginTop: 12, background: "white", padding: 14, borderRadius: 10, border: "3px solid #c7f9f2" }}>
            <h4 style={{ margin: 0, color: "#065f46" }}>Contact to Request Quote</h4>
            <div style={{ marginTop: 10, display: "grid", gap: 8 }}>
              <input value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Your name" required style={{ padding: 10, borderRadius: 8, border: "1px solid #e6eef0" }} />
              <input value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="Email" type="email" required style={{ padding: 10, borderRadius: 8, border: "1px solid #e6eef0" }} />
              <textarea value={contactMessage} onChange={(e) => setContactMessage(e.target.value)} placeholder="Optional message" rows={3} style={{ padding: 10, borderRadius: 8, border: "1px solid #e6eef0", resize: "vertical" }} />
              <button type="submit" style={{ padding: "10px", background: "#0ea5a4", color: "white", border: "none", borderRadius: 8, fontWeight: 700, cursor: "pointer" }}>
                Send Inquiry
              </button>
            </div>
            {sentMessage && <div style={{ marginTop: 10, padding: 8, borderRadius: 8, background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#065f46" }}>{sentMessage}</div>}
          </form>

          {/* Contact info */}
          <div style={{ marginTop: 14, background: "white", padding: 12, borderRadius: 10, border: "1px solid #e6eef0" }}>
            <div style={{ fontWeight: 800 }}>Contact</div>
            <div style={{ color: "#6b7280", marginTop: 6 }}>Phone: +92 300 9876543</div>
            <div style={{ color: "#6b7280" }}>Email: sales@furnistore.local</div>
            <div style={{ color: "#6b7280", marginTop: 6 }}>Showroom: Design Avenue, City Center</div>
          </div>
        </aside>
      </div>
    </main>
  );
}
