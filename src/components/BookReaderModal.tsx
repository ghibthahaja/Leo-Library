import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  BookmarkPlus,
  Check,
  Award,
  Wand2,
  Lightbulb
} from 'lucide-react';
import { LibraryBook, MagicEffectType } from '../data/books';
import { BookCoverImage } from './BookCoverImage';

interface BookReaderModalProps {
  book: LibraryBook | null;
  inTote: boolean;
  isFinished: boolean;
  onClose: () => void;
  onPageTurn: () => void;
  onTriggerMagic: () => void;
  onToggleTote: (book: LibraryBook) => void;
  onCompleteBook: (book: LibraryBook) => void;
}

interface MagicParticle {
  id: number;
  x: number;
  y: number;
  scale: number;
  rotate: number;
}

function MagicParticleShape({ type }: { type: MagicEffectType }) {
  switch (type) {
    case 'stars':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 text-amber-300 drop-shadow">
          <path
            d="M12 1.5 L14.8 9.2 L22.5 12 L14.8 14.8 L12 22.5 L9.2 14.8 L1.5 12 L9.2 9.2 Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'bubbles':
      return (
        <div className="w-6 h-6 rounded-full border-2 border-cyan-200 bg-cyan-300/35 shadow-sm" />
      );
    case 'gears':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 text-amber-400 drop-shadow">
          <path
            fill="currentColor"
            d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm9.4 2.8-1.7-.5a7.5 7.5 0 0 0-.8-1.9l.9-1.5a1 1 0 0 0-.2-1.2l-1.3-1.3a1 1 0 0 0-1.2-.2l-1.5.9a7.5 7.5 0 0 0-1.9-.8l-.5-1.7A1 1 0 0 0 12.2 2h-1.8a1 1 0 0 0-1 .8l-.5 1.7a7.5 7.5 0 0 0-1.9.8l-1.5-.9a1 1 0 0 0-1.2.2L3 5.9a1 1 0 0 0-.2 1.2l.9 1.5a7.5 7.5 0 0 0-.8 1.9l-1.7.5a1 1 0 0 0-.7 1v1.8a1 1 0 0 0 .7 1l1.7.5c.2.7.5 1.3.8 1.9l-.9 1.5a1 1 0 0 0 .2 1.2l1.3 1.3a1 1 0 0 0 1.2.2l1.5-.9c.6.3 1.2.6 1.9.8l.5 1.7a1 1 0 0 0 1 .7h1.8a1 1 0 0 0 1-.7l.5-1.7c.7-.2 1.3-.5 1.9-.8l1.5.9a1 1 0 0 0 1.2-.2l1.3-1.3a1 1 0 0 0 .2-1.2l-.9-1.5c.3-.6.6-1.2.8-1.9l1.7-.5a1 1 0 0 0 .7-1v-1.8a1 1 0 0 0-.7-1Z"
          />
        </svg>
      );
    case 'leaves':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 text-emerald-300 drop-shadow">
          <path
            fill="currentColor"
            d="M19 3C11 3 5 9 5 17c0 1.5.3 2.8.8 4 1.2.5 2.5.8 4 .8 8 0 14-6 14-14 0-1.5-.3-2.8-.8-4A10.7 10.7 0 0 0 19 3Zm-9.5 14.5c2.2-3.5 5-6.2 8.5-8.5-2.3 3.5-5 6.3-8.5 8.5Z"
          />
        </svg>
      );
    case 'rocket':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 text-amber-300 drop-shadow">
          <path
            fill="currentColor"
            d="M3 13 L21 3 L14 21 L10.5 13.5 Z"
          />
        </svg>
      );
    case 'honey':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-amber-400 drop-shadow">
          <path
            fill="currentColor"
            d="M12 2.5C12 2.5 6 10 6 14.5a6 6 0 0 0 12 0C18 10 12 2.5 12 2.5Z"
          />
        </svg>
      );
  }
}

export function BookReaderModal({
  book,
  inTote,
  isFinished,
  onClose,
  onPageTurn,
  onTriggerMagic,
  onToggleTote,
  onCompleteBook
}: BookReaderModalProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [particles, setParticles] = useState<MagicParticle[]>([]);
  const [showFact, setShowFact] = useState(false);

  useEffect(() => {
    setPageIndex(0);
    setDirection(1);
    setParticles([]);
    setShowFact(false);
  }, [book?.id]);

  const totalPages = book?.pages.length ?? 0;
  const currentPage = book?.pages[pageIndex];

  const handlePrev = useCallback(() => {
    if (!book || pageIndex <= 0) return;
    setDirection(-1);
    setPageIndex((i) => i - 1);
    setShowFact(false);
    onPageTurn();
  }, [book, pageIndex, onPageTurn]);

  const handleNext = useCallback(() => {
    if (!book || pageIndex >= totalPages - 1) return;
    setDirection(1);
    setPageIndex((i) => i + 1);
    setShowFact(false);
    onPageTurn();
  }, [book, pageIndex, totalPages, onPageTurn]);

  useEffect(() => {
    if (!book) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [book, onClose, handleNext, handlePrev]);

  const spawnMagic = () => {
    onTriggerMagic();
    const base = Date.now();
    const batch: MagicParticle[] = Array.from({ length: 9 }).map((_, idx) => ({
      id: base + idx,
      x: 12 + Math.random() * 76,
      y: 18 + Math.random() * 64,
      scale: 0.75 + Math.random() * 0.65,
      rotate: -35 + Math.random() * 70
    }));
    setParticles(batch);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !batch.some((b) => b.id === p.id)));
    }, 1500);
  };

  if (!book || !currentPage) return null;

  const isLastPage = pageIndex === totalPages - 1;
  const progressPercent = Math.round(((pageIndex + 1) / totalPages) * 100);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/65 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reader-book-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 12 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl rounded-2xl border border-stone-200 dark:border-slate-700 bg-[#FAF7F0] dark:bg-[#131C26] shadow-2xl overflow-hidden my-auto"
        >
          {/* Reader Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 border-b border-stone-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                <span className="font-mono-num">{book.code}</span>
                <span aria-hidden="true">·</span>
                <span>{book.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">
                  Halaman {pageIndex + 1} / {totalPages}
                </span>
              </div>
              <h2
                id="reader-book-title"
                className="font-display text-base sm:text-lg font-semibold text-stone-900 dark:text-stone-50 truncate"
              >
                {book.title}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleTote(book)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  inTote
                    ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-500/70 dark:bg-amber-950/50 dark:text-amber-200'
                    : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-stone-700 dark:text-stone-200 hover:border-amber-400'
                }`}
              >
                {inTote ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Di Tas Bukuku
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="w-3.5 h-3.5" />
                    Simpan ke Tas
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup ruang baca"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Reading Progress Line */}
          <div className="h-1 w-full bg-stone-200 dark:bg-slate-800">
            <motion.div
              className="h-full bg-teal-600 dark:bg-teal-400"
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.25 }}
            />
          </div>

          {/* Open 3D Book Spread */}
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[450px]">
            {/* Left Book Page: Interactive Illustration Stage */}
            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-stone-200 dark:border-slate-800 bg-[#F4EFE4] dark:bg-[#101822]">
              <div
                onClick={spawnMagic}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    spawnMagic();
                  }
                }}
                aria-label={`Ketuk ilustrasi untuk memunculkan animasi ${book.magicLabel}`}
                className="relative mx-auto w-full max-w-[260px] aspect-[3/4] rounded-xl overflow-hidden shadow-lg border-4 border-white dark:border-slate-700 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <BookCoverImage
                  src={book.coverImage}
                  alt={`Ilustrasi ${book.title}`}
                  title={book.title}
                  author={book.author}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />

                {/* Animated Magic Particles Layer */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <AnimatePresence>
                    {particles.map((particle) => (
                      <motion.div
                        key={particle.id}
                        initial={{
                          opacity: 0,
                          scale: 0.3,
                          x: `${particle.x}%`,
                          y: `${particle.y}%`,
                          rotate: 0
                        }}
                        animate={{
                          opacity: [0, 1, 1, 0],
                          scale: particle.scale,
                          y:
                            book.magicEffect === 'bubbles' ||
                            book.magicEffect === 'honey'
                              ? `${particle.y - 34}%`
                              : book.magicEffect === 'rocket'
                              ? `${particle.y - 45}%`
                              : `${particle.y - 16}%`,
                          x:
                            book.magicEffect === 'rocket'
                              ? `${particle.x + 28}%`
                              : `${particle.x}%`,
                          rotate:
                            book.magicEffect === 'gears'
                              ? 180
                              : particle.rotate
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.25, ease: 'easeOut' }}
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 0
                        }}
                      >
                        <MagicParticleShape type={book.magicEffect} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-5 text-center space-y-2.5">
                <motion.button
                  type="button"
                  onClick={spawnMagic}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-600 hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-400 px-4 py-2 text-xs font-semibold text-white dark:text-stone-950 shadow-sm transition-colors cursor-pointer"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  {book.magicLabel}
                </motion.button>
                <p className="text-xs text-stone-600 dark:text-stone-400 max-w-xs mx-auto leading-relaxed">
                  {currentPage.magicHint}
                </p>
              </div>
            </div>

            {/* Right Book Page: 3D Flipping Story Text */}
            <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between perspective-1200 bg-[#FAF7F0] dark:bg-[#17222F]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${book.id}-${pageIndex}`}
                  initial={{
                    opacity: 0,
                    rotateY: direction > 0 ? 55 : -55,
                    x: direction > 0 ? 18 : -18
                  }}
                  animate={{ opacity: 1, rotateY: 0, x: 0 }}
                  exit={{
                    opacity: 0,
                    rotateY: direction > 0 ? -40 : 40,
                    x: direction > 0 ? -18 : 18
                  }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'left center' }}
                  className="preserve-3d space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-stone-200 dark:border-slate-700/80 pb-3">
                    <span className="text-xs font-semibold tracking-wide text-teal-700 dark:text-teal-400">
                      {currentPage.chapter}
                    </span>
                    <span className="font-mono-num text-xs text-stone-400 dark:text-stone-500">
                      Hal. {pageIndex + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-50 leading-snug">
                    {currentPage.heading}
                  </h3>

                  <p
                    className={`text-base text-stone-700 dark:text-stone-200 leading-[1.8] max-w-prose ${
                      pageIndex === 0
                        ? 'first-letter:font-display first-letter:text-4xl first-letter:font-bold first-letter:float-left first-letter:mr-2.5 first-letter:leading-none first-letter:text-amber-700 dark:first-letter:text-amber-400'
                        : ''
                    }`}
                  >
                    {currentPage.body}
                  </p>

                  {/* Interactive Fun Fact Accordion */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setShowFact((v) => !v)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      {showFact
                        ? 'Sembunyikan Fakta Seru'
                        : 'Intip Fakta Seru Halaman Ini'}
                    </button>

                    <AnimatePresence>
                      {showFact && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.18 }}
                          className="mt-2.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 p-3.5 text-xs sm:text-sm text-stone-700 dark:text-stone-200 leading-relaxed"
                        >
                          {currentPage.funFact}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Page Navigation Controls */}
              <div className="mt-8 pt-5 border-t border-stone-200 dark:border-slate-700/80 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={pageIndex === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Halaman Sebelumnya
                </button>

                {isLastPage ? (
                  <motion.button
                    type="button"
                    onClick={() => onCompleteBook(book)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      isFinished
                        ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                        : 'bg-amber-600 hover:bg-amber-700 text-white dark:bg-amber-500 dark:text-stone-950'
                    }`}
                  >
                    <Award className="w-4 h-4" />
                    {isFinished
                      ? 'Stempel Sudah Dikoleksi'
                      : 'Selesai & Ambil Stempel!'}
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    onClick={handleNext}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    Balik Halaman
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
