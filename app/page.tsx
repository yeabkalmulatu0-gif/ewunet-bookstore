"use client";
import React, { useState } from "react";

interface Book {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  salePrice: number;
  buyersCount: number;
  coverUrl: string;
  downloadUrl: string; // Replace with your secure Supabase signed URL later
}

const BOOKS: Book[] = [
  {
    id: "babylon-am",
    title: "የባቢሎን ባለጸጋ (The Richest Man in Babylon)",
    description:
      "የገንዘብ ችግርዎን ለአንዴና ለዘላለም ለመቅረፍ እና ዘላቂ ሀብት ለመገንባት የሚረዱ ወርቃማ ህጎች! በጥንታዊቷ ባቢሎን ተረቶች የተሸመነ ድንቅ መጽሐፍ።",
    originalPrice: 697,
    salePrice: 199,
    buyersCount: 1420,
    coverUrl: "https://placehold.co",
    downloadUrl: "/sample-book.pdf",
  },
  {
    id: "business-guide",
    title: "ከሃሳብ እስከ እውነተኛ ገቢ",
    description:
      "ቢዝነስ ከመጀመርህ በፊት እውነተኛውን የመነሻ ወጪህንና ወጪህን የምትሸፍንበትን ወርሃዊ የሽያጭ መጠን በቁጥር እንድታውቅ የሚረዳ ተግባራዊ መመሪያ።",
    originalPrice: 350,
    salePrice: 250,
    buyersCount: 890,
    coverUrl: "https://placehold.co",
    downloadUrl: "/sample-book.pdf",
  },
];

export default function BookstorePage() {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [txId, setTxId] = useState("");
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [verifying, setVerifying] = useState(false);

  const handleVerifyPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBook || txId.trim().length < 5) return;

    setVerifying(true);
    // Simulate verification (Connect this to a Supabase/Admin check in production)
    setTimeout(() => {
      setUnlockedIds((prev) => [...prev, selectedBook.id]);
      setVerifying(false);
      setTxId("");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-amber-400">📚 የአማርኛ መጻሕፍት</h1>
          <span className="text-xs bg-slate-800 px-3 py-1 rounded-full text-slate-300">
            ወዲያውኑ ያውርዱ
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 py-10 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
          ኦሪጅናል የአማርኛ መጻሕፍቶችን በስልክዎ ያንብቡ
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto">
          መለያ ወይም የይለፍ ቃል አያስፈልግም። በቴሌብር ወይም በባንክ ከፍለው ወዲያውኑ ያውርዱ።
        </p>
      </section>

      {/* Book Grid */}
      <main className="max-w-5xl mx-auto px-4 pb-16 grid gap-6 md:grid-cols-2">
        {BOOKS.map((book) => {
          const isUnlocked = unlockedIds.includes(book.id);
          return (
            <div
              key={book.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex gap-4 shadow-lg"
            >
              <img
                src={book.coverUrl}
                alt={book.title}
                className="w-28 h-40 object-cover rounded-lg flex-shrink-0"
              />
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-lg font-bold text-white">{book.title}</h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-3">
                    {book.description}
                  </p>
                </div>

                <div className="mt-4">
                  <div className="text-xs text-emerald-400 mb-2">
                    ✓ {book.buyersCount.toLocaleString()} ሰዎች ገዝተውታል
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs line-through text-slate-500 mr-2">
                        {book.originalPrice} ብር
                      </span>
                      <span className="text-lg font-bold text-amber-400">
                        {book.salePrice} ብር
                      </span>
                    </div>

                    {isUnlocked ? (
                      <a
                        href={book.downloadUrl}
                        download
                        className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm px-4 py-2 rounded-lg"
                      >
                        አውርድ (PDF)
                      </a>
                    ) : (
                      <button
                        onClick={() => setSelectedBook(book)}
                        className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm px-4 py-2 rounded-lg"
                      >
                        ይግዙ (Buy)
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </main>

      {/* Payment Modal */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-white mb-2">
              {selectedBook.title}
            </h3>
            <p className="text-sm text-slate-300 mb-4">
              መጽሐፉን ለማውረድ <strong>{selectedBook.salePrice} ብር</strong> ከታች ባሉት አካውንቶች ይላኩ፡
            </p>

            <div className="bg-slate-800 p-3 rounded-lg text-sm space-y-1 mb-4">
              <p>📱 <strong>Telebirr:</strong> 0964-99-01-60 (Yeabkal Mulatu)</p>
              <p>🏦 <strong>CBE:</strong> 1000194513392 (Yeabkal Mulatu)</p>
            </div>

            {unlockedIds.includes(selectedBook.id) ? (
              <div className="text-center space-y-3">
                <p className="text-emerald-400 font-semibold">
                  ክፍያዎ ተረጋግጧል! አሁን ማውረድ ይችላሉ።
                </p>
                <a
                  href={selectedBook.downloadUrl}
                  download
                  className="block w-full bg-emerald-500 text-slate-950 font-bold py-2.5 rounded-lg"
                >
                  መጽሐፉን አውርድ (Download PDF)
                </a>
              </div>
            ) : (
              <form onSubmit={handleVerifyPayment} className="space-y-3">
                <label className="block text-xs text-slate-400">
                  የደረሰኝ ቁጥር (Transaction ID) እዚህ ያስገቡ፡
                </label>
                <input
                  type="text"
                  required
                  placeholder="ምሳሌ: FT26354XYZ..."
                  value={txId}
                  onChange={(e) => setTxId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
                />
                <button
                  type="submit"
                  disabled={verifying}
                  className="w-full bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold py-2.5 rounded-lg"
                >
                  {verifying ? "በማረጋገጥ ላይ..." : "ክፍያውን አረጋግጥ"}
                </button>
              </form>
            )}

            <button
              onClick={() => setSelectedBook(null)}
              className="mt-4 w-full text-xs text-slate-400 hover:text-white"
            >
              ዝጋ (Close)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
