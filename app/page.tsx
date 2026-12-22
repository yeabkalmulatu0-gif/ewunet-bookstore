"use client";

import { useState } from "react";

const SUPABASE_URL = "https://wtecercawjskgndazsmp.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_vbtygBrlMGHBaODi-0gi-g_R5Hgr5TH";
const RPC_URL = `${SUPABASE_URL}/rest/v1/rpc/redeem_unlock_code`;
const DOWNLOAD_FUNCTION_URL = `${SUPABASE_URL}/functions/v1/get-download-url`;

const BOOKS = [
  {
    id: "Amharic_Content_Creation.pdf",
    title: "Amharic_Content_Creation",
    price: "250 ETB",
    description: "How to become Successful content creator in Amharic (PDF).",
  },
  {
    id: "Car_Wash_Water_Recycling.pdf",
    title: "Waste Water Recycling",
    price: "500 ETB",
    description: "Simple Waste water Recycling methods for car washes (PDF).",
  },
];

export default function BookstorePage() {
  const [selectedBookId, setSelectedBookId] = useState(BOOKS[0].id);
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const selectedBook = BOOKS.find((b) => b.id === selectedBookId) || BOOKS[0];

  async function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = code.trim();
    if (!cleaned) {
      setStatus("Please enter your unlock code.");
      return;
    }

    setStatus("Checking unlock code...");
    setDownloadUrl("");
    setLoading(true);

    try {
      const rpcRes = await fetch(RPC_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ input_code: cleaned }),
      });

      const rpcData = await rpcRes.json();
      const result = Array.isArray(rpcData) ? rpcData[0] : rpcData;

      if (!rpcRes.ok || !result || !result.valid) {
        setStatus(result?.message || "Invalid or already used code.");
        return;
      }

      const bookToFetch = result.book_id || selectedBook.id;
      setStatus(result.message || "Payment code verified! Preparing download...");

      const fnRes = await fetch(DOWNLOAD_FUNCTION_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ book_id: bookToFetch }),
      });

      const fileData = await fnRes.json();
      if (!fnRes.ok || !fileData.signedUrl) {
        setStatus("Code verified, but could not generate the PDF link.");
        return;
      }

      setDownloadUrl(fileData.signedUrl);
      setStatus("Unlocked! Click below to download your book.");
    } catch {
      setStatus("Network error while verifying your code.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        maxWidth: 780,
        margin: "40px auto",
        padding: 20,
        fontFamily: "sans-serif",
        lineHeight: 1.5,
      }}
    >
      <h1 style={{ marginBottom: 6 }}>Ewunet Bookstore</h1>
      <p style={{ marginTop: 0, color: "#555" }}>
        Pay manually, receive your one-time code on Telegram, and unlock your PDF download.
      </p>

      <section style={{ display: "grid", gap: 12, marginTop: 24 }}>
        {BOOKS.map((book) => {
          const active = book.id === selectedBook.id;
          return (
            <div
              key={book.id}
              onClick={() => setSelectedBookId(book.id)}
              style={{
                padding: 16,
                borderRadius: 8,
                cursor: "pointer",
                border: active ? "2px solid #111" : "1px solid #ddd",
                background: active ? "#fafafa" : "#fff",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <strong>{book.title}</strong>
                <span>{book.price}</span>
              </div>
              <p style={{ margin: "6px 0 0", color: "#555", fontSize: 14 }}>
                {book.description}
              </p>
            </div>
          );
        })}
      </section>

      <section
        style={{
          marginTop: 28,
          padding: 20,
          border: "1px solid #ddd",
          borderRadius: 8,
          background: "#fcfcfc",
        }}
      >
        <h2 style={{ marginTop: 0, fontSize: 18 }}>
          Manual Payment — {selectedBook.title} ({selectedBook.price})
        </h2>
        <p style={{ margin: "6px 0" }}>
          1. Transfer <strong>{selectedBook.price}</strong> to:{" "}
          <strong>CBE: 1000194513392 (Yeabkal Mulatu)</strong>
        </p>
        <p style={{ margin: "6px 0 16px" }}>
          2. Send your payment confirmation on Telegram to get your one-time unlock code, then enter it below:
        </p>

        <form onSubmit={handleUnlock} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter unlock code (e.g. EWB-4829-XZ)"
            style={{
              flex: "1 1 220px",
              padding: "10px 12px",
              borderRadius: 6,
              border: "1px solid #bbb",
              textTransform: "uppercase",
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "10px 18px",
              borderRadius: 6,
              border: "none",
              background: "#111",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            {loading ? "Checking..." : "Unlock Book"}
          </button>
        </form>

        {status && (
          <p style={{ marginTop: 14, fontWeight: 500 }}>
            {status}
          </p>
        )}

        {downloadUrl && (
          <div style={{ marginTop: 12 }}>
            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                padding: "10px 16px",
                borderRadius: 6,
                background: "#0a66c2",
                color: "#fff",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Download PDF ({selectedBook.id}.pdf)
            </a>
          </div>
        )}
      </section>
    </main>
  );
}
