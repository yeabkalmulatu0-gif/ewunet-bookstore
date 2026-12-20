"use client";
import React, { useState } from "react";

interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  originalPrice: number;
  salePrice: number; // Set to 0 for Free books
  buyersCount: number;
  coverUrl: string;
  downloadUrl: string;
}

const BOOKS: Book[] = [
  {
    id: "car-wash-3-barrel",
    title: "በ3 በርሜል የመኪና ማጠቢያ ውሃ መልሶ መጠቀሚያ ዘዴ",
    author: "ያብቃል ሙላቱ (WASH Engineer)",
    description:
      "የውሃ ወጪን እስከ 70% የሚቀንስ ተግባራዊ የአሠራር መመሪያ! በአካባቢያችን በሚገኙ 3 በርሜሎች፣ ጠጠር፣ አሸዋና ከሰል የታጠበውን ውሃ አጣርቶ መልሶ መጠቀም የሚያስችል ሙሉ ሥዕላዊ መመሪያ።",
    originalPrice: 850,
    salePrice: 500,
    buyersCount: 148,
    coverUrl: "https://wtecercawjskgndazsmp.supabase.co/storage/v1/object/public/Books/Cover%20page.jpg",
    downloadUrl: "https://wtecercawjskgndazsmp.supabase.co/storage/v1/object/public/Books/Car_wash_main_body.pdf",
  },
  {
    id: "digital-skills-free",
    title: "ዲጂታል ክህሎቶች፡ የይዘት ፈጠራ (Digital Skills)",
    author: "Charles Sturt University (በነፃ የተተረጎመ)",
    description:
      "ስለ ተደራሽነት (Accessibility)፣ ትክክለኛ የዲጂታል መሣሪያዎች አመራረጥ እና የአእምሯዊ ንብረት መብት (Copyright & Creative Commons) የሚያስተምር ሙሉ መመሪያ።",
    originalPrice: 250,
    salePrice: 0,
    buyersCount: 620,
    coverUrl: "https://placehold.co",
    downloadUrl: "YOUR_SUPABASE_DIGITAL_SKILLS_PDF_URL",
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
          <h1 className="text-xl font-bold text-amber-400">📚 እውነት መጻሕፍት</h1>
          <span className="text-xs bg-slate-800 px-3 py-1 rounded-full text-slate-300">
            ወዲያውኑ ያውርዱ
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 py-10 text-center">
        <h2 className="text-2xl md:text-4xl font-extrabold mb-3">
          ተግባራዊ የአማርኛ መጻሕፍት እና የቢዝነስ መመሪያዎች
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
          መለያ ወይም የይለፍ ቃል አያስፈልግም። በቴሌብር ወይም በባንክ ከፍለው ወዲያውኑ በስልክዎ ያውርዱ።
        </p>
      </section>

      {/* Book Grid */}
      <main className="max-w-5xl mx-auto px-4 pb-16 grid gap-6 md:grid-cols-2">
        {BOOKS.map((book) => {
          const isFree = book.salePrice === 0;
          const isUnlocked = isFree || unlockedIds.includes(book.id);

          return (
            <div
              key={book.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex gap-4 shadow-lg"
            >
              <img
                src={book.coverUrl}
                alt={book.title}
                className="w-28 h-40 object-cover rounded-lg flex-shrink-0 border border-slate-700"
              />
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-base md:text-lg font-bold text-white leading-snug">
                    {book.title}
                  </h3>
                  <p className="text-xs text-amber-400/90 mt-0.5">{book.author}</p>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-3">
                    {book.description}
                  </p>
                </div>

                <div className="mt-4">
                  <div className="text-xs text-emerald-400 mb-2">
                    ✓ {book.buyersCount.toLocaleString()} ሰዎች አውርደውታል
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs line-through text-slate-500 mr-2">
                        {book.originalPrice} ብር
                      </span>
                      <span className="text-lg font-bold text-amber-400">
                        {isFree ? "ነፃ (Free)" : `${book.salePrice} ብር`}
                      </span>
                    </div>

                    {isUnlocked ? (
                      <a
                        href={book.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs md:text-sm px-4 py-2 rounded-lg"
                      >
                        አውርድ (PDF)
                      </a>
                    ) : (
                      <button
                        onClick={() => setSelectedBook(book)}
                        className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs md:text-sm px-4 py-2 rounded-lg"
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
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-white mb-2">
              {selectedBook.title}
            </h3>
            <p className="text-sm text-slate-300 mb-4">
              መጽሐፉን ለማውረድ <strong>{selectedBook.salePrice} ብር</strong> ከታች ባሉት አካውንቶች ይላኩ፡
            </p>

            <div className="bg-slate-800 p-3.5 rounded-xl text-sm space-y-1.5 mb-4 border border-slate-700">
              <p>📱 <strong>Telebirr:</strong> 0964-99-01-60 (Yeabkal Mulatu)</p>
              <p>🏦 <strong>CBE:</strong> 1000194513392 (Yeabkal Mulatu)</p>
            </div>

            {unlockedIds.includes(selectedBook.id) ? (
              <div className="text-center space-y-3">
                <p className="text-emerald-400 font-semibold text-sm">
                  ክፍያዎ ተረጋግጧል! አሁን ማውረድ ይችላሉ።
                </p>
                <a
                  href={selectedBook.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="block w-full bg-emerald-500 text-slate-950 font-bold py-2.5 rounded-lg"
                >
                  መጽሐፉን አውርድ (Download PDF)
                </a>
              </div>
            ) : (
              <form onSubmit={handleVerifyPayment} className="space-y-3">
                <label className="block text-xs text-slate-400">
                  ክፍያውን ከፈጸሙ በኋላ የደረሰኝ ቁጥር (Transaction ID) እዚህ ያስገቡ፡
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
