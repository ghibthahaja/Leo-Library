import { motion } from 'motion/react';
import { BookOpen, Shuffle, Sun, Moon, Volume2, VolumeX } from 'lucide-react';
import { LibraryBook } from '../data/books';
import { LeoMascot } from './LeoMascot';
import { BookCoverImage } from './BookCoverImage';

interface HeroStageProps {
  featuredBooks: LibraryBook[];
  leoMessage: string;
  leoExcited: boolean;
  onGreetLeo: () => void;
  onOpenBook: (book: LibraryBook) => void;
  onOpenRandom: () => void;
  isDark: boolean;
  onToggleDark: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function HeroStage({
  featuredBooks,
  leoMessage,
  leoExcited,
  onGreetLeo,
  onOpenBook,
  onOpenRandom,
  isDark,
  onToggleDark,
  soundEnabled,
  onToggleSound
}: HeroStageProps) {
  const leftBook = featuredBooks[0];
  const rightBook = featuredBooks[1];
  const topBook = featuredBooks[2];

  return (
    <section id="sudut-leo" className="py-10 lg:py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Editorial Intro & Controls */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-teal-700 dark:text-teal-400 mb-3">
                Perpustakaan Digital Interaktif
              </p>
              <h1
                className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-stone-900 dark:text-stone-50 leading-[1.12] mb-5"
                style={{ textWrap: 'balance' }}
              >
                Setiap halaman hidup dan siap mengajakmu bertualang.
              </h1>
              <p className="text-base text-stone-600 dark:text-stone-300 leading-relaxed max-w-xl mb-8">
                Selamat datang di Leo Library. Pilih buku dari rak kayu interaktif,
                balik halamannya dalam tampilan 3D yang luwes, dan sentuh ilustrasi
                cerita untuk memunculkan keajaiban di setiap babnya.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <motion.button
                  type="button"
                  onClick={onOpenRandom}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-400 px-5 py-3 text-sm font-semibold text-white dark:text-stone-950 shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                >
                  <Shuffle className="w-4 h-4" />
                  Buka Buku Acak
                </motion.button>

                <a
                  href="#jelajah-rak"
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:bg-stone-50 dark:hover:bg-slate-800 px-5 py-3 text-sm font-medium text-stone-800 dark:text-stone-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                  Jelajahi Rak Buku
                </a>
              </div>
            </div>

            {/* Workspace Toolbar: Lampu Baca & Efek Suara */}
            <div className="pt-6 border-t border-stone-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onToggleDark}
                className="inline-flex items-center gap-2 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-amber-400 dark:hover:border-amber-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isDark ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    Suasana Siang
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-indigo-600" />
                    Lampu Baca Malam
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={soundEnabled}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  soundEnabled
                    ? 'border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-300'
                    : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-stone-700 dark:text-stone-200 hover:border-teal-500'
                }`}
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    Efek Suara Aktif
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    Nyalakan Efek Suara
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Animated Leo Stage */}
          <div className="lg:col-span-6 relative rounded-2xl border border-stone-200 dark:border-slate-800 bg-gradient-to-br from-[#F3F6F1] via-white to-[#F9F4E8] dark:from-[#131C26] dark:via-[#16202C] dark:to-[#1C222D] p-6 sm:p-8 flex flex-col items-center justify-center overflow-hidden min-h-[420px]">
            {/* Gentle Floating Paper Planes & Geometric Stars (Compositor-only transforms) */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              className="absolute top-6 left-8 w-8 h-8 text-teal-600/35 dark:text-teal-400/30 pointer-events-none"
              animate={{
                x: [0, 26, 0],
                y: [0, -12, 0],
                rotate: [-4, 8, -4]
              }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M3 16 L32 6 L19 30 L15 20 Z"
                fill="currentColor"
              />
            </motion.svg>

            <motion.svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="absolute bottom-10 right-10 w-6 h-6 text-amber-500/45 pointer-events-none"
              animate={{
                scale: [1, 1.25, 1],
                rotate: [0, 25, 0],
                opacity: [0.4, 0.85, 0.4]
              }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z"
                fill="currentColor"
              />
            </motion.svg>

            {/* Orbiting Interactive Mini Books */}
            {leftBook && (
              <motion.button
                type="button"
                onClick={() => onOpenBook(leftBook)}
                title={`Baca ${leftBook.title}`}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
                transition={{
                  opacity: { duration: 0.4 },
                  y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
                }}
                whileHover={{ scale: 1.08, rotate: -4 }}
                whileTap={{ scale: 0.96 }}
                className="hidden sm:block absolute left-5 top-14 w-20 aspect-[3/4] rounded-lg overflow-hidden shadow-md border-2 border-white dark:border-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <BookCoverImage
                  src={leftBook.coverImage}
                  alt={leftBook.title}
                  title={leftBook.title}
                  author={leftBook.author}
                  className="w-full h-full object-cover"
                />
              </motion.button>
            )}

            {rightBook && (
              <motion.button
                type="button"
                onClick={() => onOpenBook(rightBook)}
                title={`Baca ${rightBook.title}`}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0, y: [0, 9, 0] }}
                transition={{
                  opacity: { duration: 0.4 },
                  y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
                }}
                whileHover={{ scale: 1.08, rotate: 4 }}
                whileTap={{ scale: 0.96 }}
                className="hidden sm:block absolute right-5 top-16 w-20 aspect-[3/4] rounded-lg overflow-hidden shadow-md border-2 border-white dark:border-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <BookCoverImage
                  src={rightBook.coverImage}
                  alt={rightBook.title}
                  title={rightBook.title}
                  author={rightBook.author}
                  className="w-full h-full object-cover"
                />
              </motion.button>
            )}

            {topBook && (
              <motion.button
                type="button"
                onClick={() => onOpenBook(topBook)}
                title={`Baca ${topBook.title}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: [0, -6, 0] }}
                transition={{
                  opacity: { duration: 0.4 },
                  y: { duration: 3.9, repeat: Infinity, ease: 'easeInOut' }
                }}
                whileHover={{ scale: 1.08, rotate: -3 }}
                whileTap={{ scale: 0.96 }}
                className="hidden sm:block absolute left-8 bottom-7 w-16 aspect-[3/4] rounded-lg overflow-hidden shadow-md border-2 border-white dark:border-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <BookCoverImage
                  src={topBook.coverImage}
                  alt={topBook.title}
                  title={topBook.title}
                  author={topBook.author}
                  className="w-full h-full object-cover"
                />
              </motion.button>
            )}

            {/* Centerpiece Mascot */}
            <div className="relative z-10">
              <LeoMascot
                message={leoMessage}
                onGreet={onGreetLeo}
                isExcited={leoExcited}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
