"use client";
import React, { useState } from "react";

const SUPABASE_URL = "https://wtecercawjskgndazsmp.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "sb_publishable_vbtygBrlMGHBaODi-0gi-g_R5Hgr5TH";
const TELEGRAM_USERNAME = "Yabmulatu";

interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  previewText: string;
  originalPrice: number;
  salePrice: number;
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
    previewText:
      "ምዕራፍ 1፡ መግቢያ እና የንግድ ጥቅሙ\n\nበአዲስ አበባ እና በተለያዩ የሀገራችን ከተሞች የመኪና ማጠቢያ (Car Wash) ሥራ አዋጭ እና ተፈላጊ ቢዝነስ ቢሆንም፣ ትልቁ የሥራው እንቅፋት የውሃ እጥረት እና የውሃ ወጪ መናር ነው። በቀን 20 መኪኖች ቢታጠቡ፣ በየቀኑ እስከ 4,000 ሊትር ንጹህ ውሃ ወደ ቦይ ይፈሳል።\n\nይህ መመሪያ በ3 ባለ 200 ሊትር በርሜሎች፣ ጠጠር፣ አሸዋ እና ከሰል በመጠቀም የታጠበውን ውሃ አጣርቶ መልሶ ለመጠቀም የሚያስችል ቀላል ቴክኖሎጂ ያሳያል...",
    originalPrice: 650,
    salePrice: 350,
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
    previewText:
      "ክፍል 1፡ ተደራሽነት (Accessibility)\n\nበዲጂታል ዓለም ውስጥ ተደራሽነት ማለት የሚዘጋጁ ይዘቶችን ለሁሉም ተጠቃሚዎች በእኩልነት እንዲደርሱ ማድረግ ማለት ነው...",
    originalPrice: 250,
    salePrice: 0,
    buyersCount: 620,
    coverUrl: "https://placehold.co",
    downloadUrl: "YOUR_DIGITAL_SKILLS_PDF_URL",
  },
];

export default function BookstorePage() {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [previewBook, setPreviewBook] = useState<Book | null>(null);
  const [txId, setTxId] = useState("");
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [verifying, setVerifying] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleVerifyPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBook) return;
    setErrorMsg("");

    const cleanTx = txId.trim().toUpperCase();
    if (!/^[A-Z0-9]{8,25}$/.test(cleanTx)) {
      setErrorMsg("እባክዎ ትክክለኛ የቴሌብር ወይም የባንክ የደረሰኝ ቁጥር (Transaction ID) ያስገቡ።");
      return;
    }

    setVerifying(true);
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          book_id: selectedBook.id,
          tx_id: cleanTx,
          status: "submitted",
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        if (errData?.code === "23505") {
          setErrorMsg("ይህ የደረሰኝ ቁጥር ቀድሞ ጥቅም ላይ ውሏል። እባክዎ አዲስ ክፍያ ይፈጽሙ ወይም በቴሌግራም ያግኙን።");
        } else {
          setErrorMsg("ችግር ተፈጥሯል፤ እባክዎ እንደገና ይሞክሩ።");
        }
        setVerifying(false);
        return;
      }

      setUnlockedIds((prev) => [...prev, selectedBook.id]);
      setTxId("");
    } catch {
      setErrorMsg("የኢንተርኔት ግንኙነትዎን ያረጋግጡና እንደገና ይሞክሩ።");
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans relative">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-amber-400">📚 እውነት መጻሕፍት</h1>
          <a
            href={`https://t.me{TELEGRAM_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs bg-sky-500/20 text-sky-400 border border-sky-500/30 px-3 py-1.5 rounded-full font-medium"
          >
            ✈️ ቴሌግራም ድጋፍ
          </a>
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
      <main className="max-w-5xl mx-auto px-4 pb-24 grid gap-6 md:grid-cols-2">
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
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-emerald-400">
                      ✓ {book.buyersCount.toLocaleString()} ሰዎች አውርደውታል
                    </span>
                    <button
                      onClick={() => setPreviewBook(book)}
                      className="text-sky-400 underline hover:text-sky-300"
                    >
                      ቅድመ-ዕይታ (Preview)
                    </button>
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
                        onClick={() => {
                          setErrorMsg("");
                          setSelectedBook(book);
                        }}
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

      {/* Floating Telegram Contact Button */}
      <a
        href={`https://t.me{TELEGRAM_USERNAME}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs px-4 py-3 rounded-full shadow-xl flex items-center gap-2 z-40"
      >
        <span>✈️ ጥያቄ አለዎት?</span>
      </a>

      {/* Preview Modal */}
      {previewBook && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-amber-400 mb-2">
              📖 ቅድመ-ዕይታ፡ {previewBook.title}
            </h3>
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-sm text-slate-300 whitespace-pre-line max-h-64 overflow-y-auto mb-4 leading-relaxed">
              {previewBook.previewText}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  const b = previewBook;
                  setPreviewBook(null);
                  setSelectedBook(b);
                }}
                className="flex-1 bg-amber-400 text-slate-950 font-bold py-2.5 rounded-lg text-sm"
              >
                ሙሉውን መጽሐፍ ይግዙ
              </button>
              <button
                onClick={() => setPreviewBook(null)}
                className="px-4 bg-slate-800 text-slate-300 rounded-lg text-sm"
              >
                ዝጋ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-white mb-2">
              {selectedBook.title}
            </h3>
            <p className="text-sm text-slate-300 mb-4">
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-white mb-2">
              {selectedBook.title}
            </h3>
            <p className="text-sm text-slate-300 mb-4">
Use code with caution.
መጽሐፉን ለማውረድ {selectedBook.salePrice} ብር ከታች ባሉት አካውንቶች ይላኩ፡
📱 Telebirr: 0964-99-01-60 (Yeabkal Mulatu)
🏦 CBE: 1000194513392 (Yeabkal Mulatu)
{unlockedIds.includes(selectedBook.id) ? (
ክፍያዎ ተመዝግቧል! አሁን መጽሐፉን ማውረድ ይችላሉ።
መጽሐፉን አውርድ (Download PDF)


) : (
ክፍያውን ከፈጸሙ በኋላ የደረሰኝ ቁጥር (Transaction ID) እዚህ ያስገቡ፡
<input
type="text"
required
placeholder="ምሳሌ: FT26354XYZ ወይም B9K8..."
value={txId}
onChange={(e) => setTxId(e.target.value)}
className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white uppercase"
/>
{errorMsg && (
{errorMsg}
)}

{verifying ? "በማረጋገጥ ላይ..." : "ክፍያውን አረጋግጥ"}


)}
<button
onClick={() => setSelectedBook(null)}
className="mt-4 w-full text-xs text-slate-400 hover:text-white"
>
ዝጋ (Close)



)}

);
}
