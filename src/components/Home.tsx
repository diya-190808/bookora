"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import type { Book } from "@/lib/catalogue";

const LANG_COLOR: Record<string, string> = {
  Tamil: "#FF9F1C",
  Hindi: "#F72585",
  English: "#2EC4B6",
};
const LETTERS = "BOOKORA".split("");
const LETTER_COLORS = [
  "#FF9F1C", "#F72585", "#2EC4B6", "#FFD60A", "#9D4EDD", "#FF9F1C", "#2EC4B6",
];

export default function Home({ books }: { books: Book[] }) {
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState("All");
  const [selected, setSelected] = useState<Book | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter(
      (b) =>
        (lang === "All" || b.language === lang) &&
        (!q ||
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.genre.toLowerCase().includes(q))
    );
  }, [books, query, lang]);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#120B2E] px-6 py-10 text-white md:px-16">
        {/* Title reveal */}
        <header className="text-center">
          <div className="flex justify-center gap-1 text-6xl font-black md:text-8xl">
            {LETTERS.map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 80, scale: 0.3, rotate: -15 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                transition={{ delay: 0.15 * i, type: "spring", stiffness: 260, damping: 14 }}
                style={{ color: LETTER_COLORS[i] }}
              >
                {ch}
              </motion.span>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="mt-3 text-xl tracking-widest text-[#FFD60A] md:text-2xl"
          >
            EVERY READER&apos;S NEXT CHAPTER
          </motion.p>
        </header>

        {/* Search */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="mx-auto mt-10 max-w-4xl"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author or genre..."
            aria-label="Search books"
            className="w-full rounded-2xl border-4 border-[#FFD60A] bg-white px-6 py-5 text-2xl text-[#120B2E] outline-none placeholder:text-gray-500 focus:border-[#F72585]"
          />
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {["All", "Tamil", "Hindi", "English"].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className="rounded-full px-6 py-3 text-xl font-bold transition active:scale-95"
                style={{
                  background: lang === l ? LANG_COLOR[l] ?? "#FFD60A" : "#2A1F55",
                  color: lang === l ? "#120B2E" : "white",
                }}
              >
                {l}
              </button>
            ))}
          </div>
          <p className="mt-4 text-center text-lg text-[#C9B8FF]">
            {results.length} of {books.length} books
          </p>
        </motion.section>

        {/* Book grid */}
        <section className="mx-auto mt-8 grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((b) => (
            <motion.button
              layoutId={b.book_id}
              key={b.book_id}
              onClick={() => setSelected(b)}
              whileHover={{ y: -8, scale: 1.03 }}
              className="rounded-xl p-5 text-left shadow-xl"
              style={{
                background: LANG_COLOR[b.language] ?? "#9D4EDD",
                color: "#120B2E",
              }}
            >
              <div className="text-sm font-bold uppercase tracking-wider">
                {b.language} · {b.genre}
              </div>
              <div className="mt-2 text-2xl font-black leading-tight">{b.title}</div>
              <div className="mt-2 text-lg">{b.author}</div>
            </motion.button>
          ))}
        </section>

        {/* Book detail */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
            >
              <motion.div
                layoutId={selected.book_id}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-2xl rounded-3xl p-10 text-[#120B2E]"
                style={{ background: LANG_COLOR[selected.language] ?? "#9D4EDD" }}
              >
                <div className="text-lg font-bold uppercase tracking-wider">
                  {selected.language} · {selected.genre}
                </div>
                <h2 className="mt-3 text-5xl font-black leading-tight">{selected.title}</h2>
                <p className="mt-3 text-2xl">by {selected.author}</p>
                <dl className="mt-6 space-y-2 text-xl">
                  <div><b>Audience:</b> {selected.audience}</div>
                  <div><b>Reading level (age):</b> {selected.reading_level}</div>
                  <div><b>Original language:</b> {selected.original_language}</div>
                  <div>
                    <b>First published:</b> {selected.first_published || "Unknown"}
                    {selected.year_is_approximate === "True" ? " (approximate)" : ""}
                  </div>
                </dl>
                <button
                  onClick={() => setSelected(null)}
                  className="mt-8 rounded-full bg-[#120B2E] px-8 py-4 text-xl font-bold text-white"
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
