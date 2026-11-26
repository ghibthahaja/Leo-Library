import { useState, useEffect, useCallback } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, CheckCircle2 } from 'lucide-react';
import { LIBRARY_BOOKS, LibraryBook } from './data/books';
import { HeroStage } from './components/HeroStage';
import { BookshelfSection } from './components/BookshelfSection';
import { PassportAndMoodSection } from './components/PassportAndMoodSection';
import { BookReaderModal } from './components/BookReaderModal';
import { ToteDrawer } from './components/ToteDrawer';
import {
  playBookPickSound,
  playMagicChime,
  playPageFlipSound,
  playStampSound,
  playTone
} from './utils/sound';

const LEO_GREETINGS = [
  'Halo! Aku Leo. Klik salah satu buku di rak atau buka buku acak untuk mulai bertualang!',
  'Tahukah kamu? Di ruang baca, kamu bisa mengetuk ilustrasi untuk memunculkan efek cerita!',
  'Coba ubah tampilan ke Rak Punggung 3D kalau ingin menarik buku langsung dari rak kayu.',
  'Selesaikan satu buku sampai halaman akhir untuk mendapatkan stempel resmi di Paspor Baca!'
];

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeBook, setActiveBook] = useState<LibraryBook | null>(null);
  const [toteIds, setToteIds] = useState<string[]>(['petualangan-leo']);
  const [finishedIds, setFinishedIds] = useState<string[]>([]);
  const [pagesFlipped, setPagesFlipped] = useState(0);
  const [isToteOpen, setIsToteOpen] = useState(false);

  const [greetingIndex, setGreetingIndex] = useState(0);
  const [customLeoMessage, setCustomLeoMessage] = useState<string | null>(null);
  const [leoExcited, setLeoExcited] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  }, []);

  const triggerLeoExcite = useCallback((msg?: string) => {
    if (msg) setCustomLeoMessage(msg);
    setLeoExcited(true);
    setTimeout(() => setLeoExcited(false), 550);
  }, []);

  const handleGreetLeo = () => {
    const nextIdx = (greetingIndex + 1) % LEO_GREETINGS.length;
    setGreetingIndex(nextIdx);
    setCustomLeoMessage(null);
    triggerLeoExcite();
    playTone(soundEnabled, 523.25, 0.14, 'triangle', 0.06);
  };

  const handleOpenBook = (book: LibraryBook) => {
    setActiveBook(book);
    playBookPickSound(soundEnabled);
    triggerLeoExcite(`Selamat membaca "${book.title}"! Jangan lupa ketuk gambarnya ya.`);
  };

  const handleOpenRandom = () => {
    const pool = activeBook
      ? LIBRARY_BOOKS.filter((b) => b.id !== activeBook.id)
      : LIBRARY_BOOKS;
    const randomBook = pool[Math.floor(Math.random() * pool.length)] || LIBRARY_BOOKS[0];
    handleOpenBook(randomBook);
  };

  const handleToggleTote = (book: LibraryBook) => {
    const alreadyIn = toteIds.includes(book.id);
    if (alreadyIn) {
      setToteIds((prev) => prev.filter((id) => id !== book.id));
      showToast(`"${book.title}" dikembalikan ke rak.`);
      playTone(soundEnabled, 320, 0.12, 'sine', 0.05);
    } else {
      setToteIds((prev) => [...prev, book.id]);
      showToast(`"${book.title}" masuk ke Tas Bukuku!`);
      playBookPickSound(soundEnabled);
      triggerLeoExcite(`Sip! "${book.title}" sudah ku masukkan ke Tas Bukuku.`);
    }
  };

  const handleCompleteBook = (book: LibraryBook) => {
    if (!finishedIds.includes(book.id)) {
      setFinishedIds((prev) => [...prev, book.id]);
      playStampSound(soundEnabled);
      showToast(`Selamat! Stempel "${book.stampTitle}" menempel di Paspor Bacamu.`);
      triggerLeoExcite(`Hore! Kamu baru saja meraih stempel "${book.stampTitle}"!`);
    } else {
      playMagicChime(soundEnabled);
      showToast(`Stempel "${book.stampTitle}" sudah ada di Paspor Bacamu.`);
    }
  };

  const handlePageTurn = useCallback(() => {
    setPagesFlipped((p) => p + 1);
    playPageFlipSound(soundEnabled);
  }, [soundEnabled]);

  const handleTriggerMagic = useCallback(() => {
    playMagicChime(soundEnabled);
  }, [soundEnabled]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      playMagicChime(true);
      showToast('Efek suara perpustakaan diaktifkan.');
    }
  };

  const handleMoodPick = (book: LibraryBook) => {
    playBookPickSound(soundEnabled);
    triggerLeoExcite(`Untuk suasana hatimu, aku pilihkan "${book.title}"!`);
  };

  const toteBooks = LIBRARY_BOOKS.filter((b) => toteIds.includes(b.id));
  const leoMessage = customLeoMessage || LEO_GREETINGS[greetingIndex];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900 dark:bg-[#0E141B] dark:text-stone-100 transition-colors duration-200">
        {/* Top Bar Contract: 3 Zones separated by gap-8 */}
        <header className="sticky top-0 z-30 border-b border-stone-200 dark:border-slate-800 bg-[#FAF9F6]/90 dark:bg-[#0E141B]/90 backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#sudut-leo"
              className="font-display text-xl font-bold tracking-tight text-stone-900 dark:text-stone-50 whitespace-nowrap shrink-0"
            >
              Leo Library
            </a>

            {/* Zone 2: 4 Single-line Nav Links */}
            <nav
              aria-label="Navigasi Utama"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600 dark:text-stone-300"
            >
              <a
                href="#sudut-leo"
                className="hover:text-stone-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Sudut Leo
              </a>
              <a
                href="#jelajah-rak"
                className="hover:text-stone-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Jelajah Rak
              </a>
              <a
                href="#paspor-baca"
                className="hover:text-stone-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Paspor Baca
              </a>
              <a
                href="#tentang"
                className="hover:text-stone-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Tentang
              </a>
            </nav>

            {/* Zone 3: 1 Primary Action */}
            <div className="shrink-0">
              <motion.button
                type="button"
                onClick={() => setIsToteOpen(true)}
                key={toteIds.length}
                initial={{ scale: 0.94 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-amber-500 dark:hover:bg-amber-400 px-4 py-2 text-xs font-semibold text-white dark:text-stone-950 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Tas Bukuku</span>
                <span className="font-mono-num">({toteIds.length})</span>
              </motion.button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">
          <HeroStage
            featuredBooks={LIBRARY_BOOKS.slice(0, 3)}
            leoMessage={leoMessage}
            leoExcited={leoExcited}
            onGreetLeo={handleGreetLeo}
            onOpenBook={handleOpenBook}
            onOpenRandom={handleOpenRandom}
            isDark={isDark}
            onToggleDark={() => setIsDark((d) => !d)}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
          />

          <BookshelfSection
            books={LIBRARY_BOOKS}
            toteIds={toteIds}
            finishedIds={finishedIds}
            onOpenBook={handleOpenBook}
            onToggleTote={handleToggleTote}
          />

          <PassportAndMoodSection
            books={LIBRARY_BOOKS}
            finishedIds={finishedIds}
            toteCount={toteIds.length}
            pagesFlipped={pagesFlipped}
            onOpenBook={handleOpenBook}
            onMoodPick={handleMoodPick}
          />
        </main>

        {/* Quiet Editorial Footer */}
        <footer
          id="tentang"
          className="border-t border-stone-200 dark:border-slate-800 py-10 mt-6"
        >
          <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400">
            <div>
              <p className="font-display text-sm font-semibold text-stone-800 dark:text-stone-200 mb-1">
                Leo Library
              </p>
              <p>
                Ruang baca digital penuh imajinasi dengan buku interaktif dan teman membaca yang ramah.
              </p>
            </div>
            <div className="flex items-center gap-6">
              <a
                href="#sudut-leo"
                className="hover:text-stone-900 dark:hover:text-stone-200 transition-colors"
              >
                Kembali ke Atas
              </a>
              <button
                type="button"
                onClick={handleOpenRandom}
                className="hover:text-stone-900 dark:hover:text-stone-200 transition-colors cursor-pointer"
              >
                Baca Buku Acak
              </button>
            </div>
          </div>
        </footer>

        {/* 3D Animated Book Reader Modal */}
        <BookReaderModal
          book={activeBook}
          inTote={activeBook ? toteIds.includes(activeBook.id) : false}
          isFinished={activeBook ? finishedIds.includes(activeBook.id) : false}
          onClose={() => setActiveBook(null)}
          onPageTurn={handlePageTurn}
          onTriggerMagic={handleTriggerMagic}
          onToggleTote={handleToggleTote}
          onCompleteBook={handleCompleteBook}
        />

        {/* Reading Tote Drawer */}
        <ToteDrawer
          isOpen={isToteOpen}
          books={toteBooks}
          finishedIds={finishedIds}
          onClose={() => setIsToteOpen(false)}
          onOpenBook={handleOpenBook}
          onRemoveFromTote={handleToggleTote}
        />

        {/* Gentle Feedback Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.2 }}
              className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-xs font-medium text-stone-800 dark:text-stone-100 shadow-lg"
            >
              <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
