import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Compass, BookOpen } from 'lucide-react';
import { LibraryBook, MOOD_OPTIONS, MoodId } from '../data/books';
import { BookCoverImage } from './BookCoverImage';

interface PassportAndMoodSectionProps {
  books: LibraryBook[];
  finishedIds: string[];
  toteCount: number;
  pagesFlipped: number;
  onOpenBook: (book: LibraryBook) => void;
  onMoodPick: (book: LibraryBook) => void;
}

export function PassportAndMoodSection({
  books,
  finishedIds,
  toteCount,
  pagesFlipped,
  onOpenBook,
  onMoodPick
}: PassportAndMoodSectionProps) {
  const [selectedMood, setSelectedMood] = useState<MoodId>('adventure');
  const [spinNonce, setSpinNonce] = useState(0);

  const recommendedBooks = books.filter((b) => b.mood === selectedMood);
  const pickedBook =
    recommendedBooks[spinNonce % Math.max(recommendedBooks.length, 1)] ||
    books[0];

  const handleMoodSelect = (moodId: MoodId) => {
    setSelectedMood(moodId);
    const nextNonce = spinNonce + 1;
    setSpinNonce(nextNonce);
    const matches = books.filter((b) => b.mood === moodId);
    const nextBook = matches[nextNonce % Math.max(matches.length, 1)] || books[0];
    onMoodPick(nextBook);
  };

  return (
    <section
      id="paspor-baca"
      className="py-12 border-t border-stone-200 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Mood Book Picker */}
          <div className="lg:col-span-6 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-800/70 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400 mb-2">
                <Compass className="w-4 h-4" />
                <span>Kompas Suasana Hati</span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-50 mb-2">
                Sedang ingin membaca cerita apa hari ini?
              </h2>
              <p className="text-sm text-stone-600 dark:text-stone-400 mb-5">
                Pilih suasana hatimu, dan Leo akan memutarkan rekomendasi buku yang paling pas.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                {MOOD_OPTIONS.map((mood) => {
                  const active = selectedMood === mood.id;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      onClick={() => handleMoodSelect(mood.id)}
                      className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
                        active
                          ? 'border-amber-500 bg-amber-50/70 dark:border-amber-500/80 dark:bg-amber-950/40'
                          : 'border-stone-200 dark:border-slate-700 bg-stone-50/60 dark:bg-slate-900/40 hover:border-stone-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <p className="text-xs font-semibold text-stone-900 dark:text-stone-100 mb-0.5">
                        {mood.label}
                      </p>
                      <p className="text-xs text-stone-500 dark:text-stone-400 leading-snug">
                        {mood.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {pickedBook && (
              <motion.div
                key={`${pickedBook.id}-${spinNonce}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="rounded-xl border border-stone-200 dark:border-slate-700 bg-[#FAF9F6] dark:bg-slate-900/70 p-4 flex items-center gap-4"
              >
                <div className="w-16 aspect-[3/4] rounded-lg overflow-hidden shrink-0 shadow-sm">
                  <BookCoverImage
                    src={pickedBook.coverImage}
                    alt={pickedBook.title}
                    title={pickedBook.title}
                    author={pickedBook.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-amber-700 dark:text-amber-400 font-medium mb-0.5">
                    Pilihan Leo Untukmu
                  </p>
                  <h3 className="font-display text-base font-semibold text-stone-900 dark:text-stone-50 truncate">
                    {pickedBook.title}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mb-2.5">
                    {pickedBook.author} · {pickedBook.readMinutes} menit
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenBook(pickedBook)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Baca Pilihan Ini
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right: Reading Passport & Animated Stamps */}
          <div className="lg:col-span-6 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-800/70 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400 mb-2">
                <Award className="w-4 h-4" />
                <span>Paspor Pembaca Leo</span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-50 mb-2">
                Kumpulkan 6 Stempel Petualangan
              </h2>
              <p className="text-sm text-stone-600 dark:text-stone-400 mb-6">
                Selesaikan membaca buku hingga halaman terakhir untuk menempelkan stempel resmi di paspor bacamu.
              </p>

              {/* Real Live Reading Metrics */}
              <div className="grid grid-cols-3 gap-4 py-4 px-4 rounded-xl bg-stone-50 dark:bg-slate-900/60 border border-stone-200 dark:border-slate-700/80 mb-6">
                <div>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mb-0.5">
                    Buku Selesai
                  </p>
                  <p className="font-mono-num text-xl font-semibold text-stone-900 dark:text-stone-50">
                    {finishedIds.length} / {books.length}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mb-0.5">
                    Halaman Dibalik
                  </p>
                  <p className="font-mono-num text-xl font-semibold text-stone-900 dark:text-stone-50">
                    {pagesFlipped}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mb-0.5">
                    Di Tas Buku
                  </p>
                  <p className="font-mono-num text-xl font-semibold text-stone-900 dark:text-stone-50">
                    {toteCount}
                  </p>
                </div>
              </div>
            </div>

            {/* Stamp Collection Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {books.map((book) => {
                const earned = finishedIds.includes(book.id);
                return (
                  <motion.button
                    key={book.id}
                    type="button"
                    onClick={() => onOpenBook(book)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                      earned
                        ? 'border-amber-500/80 bg-amber-50/70 dark:bg-amber-950/35 dark:border-amber-500/60'
                        : 'border-dashed border-stone-300 dark:border-slate-700 bg-stone-50/50 dark:bg-slate-900/30 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono-num text-[11px] text-stone-500 dark:text-stone-400">
                        {book.code}
                      </span>
                      {earned && (
                        <motion.span
                          initial={{ scale: 0, rotate: -25 }}
                          animate={{ scale: 1, rotate: -6 }}
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 18
                          }}
                          className="text-xs font-semibold text-amber-700 dark:text-amber-300"
                        >
                          Tercap
                        </motion.span>
                      )}
                    </div>
                    <p
                      className={`text-xs font-semibold leading-snug ${
                        earned
                          ? 'text-stone-900 dark:text-stone-100'
                          : 'text-stone-500 dark:text-stone-400'
                      }`}
                    >
                      {book.stampTitle}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
