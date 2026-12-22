"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://wtecercawjskgndazsmp.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_vbtygBrlMGHBaODi-0gi-g_R5Hgr5TH";
const DOWNLOAD_FUNCTION_URL = `${SUPABASE_URL}/functions/v1/get-download-url`;

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default function UnlockPage() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleUnlock() {
    const cleaned = code.trim();
    setStatus("Checking code...");
    setDownloadUrl("");
    setLoading(true);

    try {
      const { data, error } = await supabase.rpc("redeem_unlock_code", {
        input_code: cleaned,
      });

      if (error) {
        setStatus("Could not check code.");
        return;
      }

      const result = Array.isArray(data) ? data[0] : data;
      if (!result || !result.valid) {
        setStatus(result?.message || "Invalid or already used code.");
        return;
      }

      setStatus(result.message || "Code verified!");

      const res = await fetch(DOWNLOAD_FUNCTION_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ book_id: result.book_id }),
      });

      const fileData = await res.json();
      if (!res.ok || !fileData.signedUrl) {
        setStatus("Code valid, but download link failed.");
        return;
      }

      setDownloadUrl(fileData.signedUrl);
    } catch {
      setStatus("Something went wrong while unlocking your book.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 440, margin: "40px auto", padding: 20, fontFamily: "sans-serif" }}>
      <div style={{ padding: 20, border: "1px solid #ddd", borderRadius: 8 }}>
        <h2 style={{ marginTop: 0 }}>Unlock Your Book Download</h2>
        <p>Enter the one-time code sent to you after payment verification.</p>

        <div style={{ display: "flex", gap: 8 }}>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="e.g. EWB-4829-XZ"
            style={{ flex: 1, padding: 8, textTransform: "uppercase" }}
          />
          <button
            type="button"
            onClick={handleUnlock}
            disabled={loading}
            style={{ padding: "8px 14px", cursor: "pointer" }}
          >
            {loading ? "Checking..." : "Unlock"}
          </button>
        </div>

        {status && <p style={{ marginTop: 12 }}>{status}</p>}

        {downloadUrl && (
          <div style={{ marginTop: 12 }}>
            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontWeight: "bold" }}
            >
              Download Book PDF
            </a>
          </div>
        )}
      </div>
    </main>
  );
}
