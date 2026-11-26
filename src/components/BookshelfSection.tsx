import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, BookOpen, BookmarkPlus, Check, Layers, LayoutGrid } from 'lucide-react';
import { BookCategory, CATEGORIES, LibraryBook } from '../data/books';
import { BookCoverImage } from './BookCoverImage';

interface BookshelfSectionProps {
  books: LibraryBook[];
  toteIds: string[];
  finishedIds: string[];
  onOpenBook: (book: LibraryBook) => void;
  onToggleTote: (book: LibraryBook) => void;
}

export function BookshelfSection({
  books,
  toteIds,
  finishedIds,
  onOpenBook,
  onToggleTote
}: BookshelfSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BookCategory>('Semua');
  const [viewMode, setViewMode] = useState<'covers' | 'spines'>('covers');
  const [hoveredSpineId, setHoveredSpineId] = useState<string | null>(null);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return books.filter((book) => {
      const matchesCategory =
        selectedCategory === 'Semua' || book.category === selectedCategory;
      const matchesQuery =
        q === '' ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [books, searchQuery, selectedCategory]);

  const activeSpineBook = useMemo(
    () =>
      filteredBooks.find((b) => b.id === hoveredSpineId) ||
      filteredBooks[0] ||
      null,
    [filteredBooks, hoveredSpineId]
  );

  return (
    <section
      id="jelajah-rak"
      className="py-12 border-t border-stone-200 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Heading & View Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-50 mb-2">
              Rak Koleksi Leo Library
            </h2>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400">
              Pilih tampilan sampul atau susunan punggung buku 3D, lalu ketuk buku mana saja untuk membacanya.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-stone-100 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 self-start md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('covers')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === 'covers'
                  ? 'bg-white dark:bg-slate-700 text-stone-900 dark:text-stone-50 shadow-sm'
                  : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Tampilan Sampul
            </button>
            <button
              type="button"
              onClick={() => setViewMode('spines')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === 'spines'
                  ? 'bg-white dark:bg-slate-700 text-stone-900 dark:text-stone-50 shadow-sm'
                  : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Rak Punggung 3D
            </button>
          </div>
        </div>

        {/* Search & Category Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div className="relative w-full lg:max-w-xs">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul atau penulis..."
              aria-label="Cari judul atau penulis buku"
              className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800/90 pl-10 pr-4 py-2.5 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-stone-900 text-white dark:bg-amber-500 dark:text-stone-950'
                      : 'bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty Search State */}
        {filteredBooks.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 p-12 text-center">
            <p className="font-display text-lg font-medium text-stone-900 dark:text-stone-100 mb-2">
              Buku belum ditemukan di rak ini
            </p>
            <p className="text-sm text-stone-500 dark:text-stone-400 mb-5">
              Coba kata kunci lain atau tampilkan semua kategori koleksi Leo Library.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Semua');
              }}
              className="rounded-lg bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
            >
              Reset Pencarian
            </button>
          </div>
        ) : viewMode === 'covers' ? (
          /* Mode 1: Cover Showcase Cards with 3D Hover Tilt */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredBooks.map((book) => {
                const inTote = toteIds.includes(book.id);
                const isFinished = finishedIds.includes(book.id);
                return (
                  <motion.article
                    key={book.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex flex-col justify-between rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 p-5 transition-shadow hover:shadow-md"
                  >
                    <div>
                      {/* 3D Interactive Book Cover */}
                      <button
                        type="button"
                        onClick={() => onOpenBook(book)}
                        className="relative w-full aspect-[3/4] mb-5 rounded-xl overflow-hidden bg-stone-100 dark:bg-slate-900 shadow-sm cursor-pointer perspective-1200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                      >
                        <motion.div
                          whileHover={{ scale: 1.03, rotateY: -6 }}
                          transition={{ duration: 0.2 }}
                          className="w-full h-full"
                        >
                          <BookCoverImage
                            src={book.coverImage}
                            alt={`Sampul buku ${book.title}`}
                            title={book.title}
                            author={book.author}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>
                        {/* Spine crease shadow */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/25 to-transparent"
                        />
                      </button>

                      {/* Clean Unboxed Metadata (Zero-Pill Rule) */}
                      <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-1.5">
                        <span className="font-mono-num">{book.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>{book.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">{book.readMinutes} menit</span>
                      </div>

                      <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-stone-50 leading-snug mb-1">
                        {book.title}
                      </h3>
                      <p className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-3">
                        Oleh {book.author}
                        {isFinished ? ' · Sudah Dibaca' : ''}
                      </p>
                      <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-2 mb-5">
                        {book.summary}
                      </p>
                    </div>

                    {/* Card Actions */}
                    <div className="flex items-center gap-2.5 pt-4 border-t border-stone-100 dark:border-slate-700/80">
                      <motion.button
                        type="button"
                        onClick={() => onOpenBook(book)}
                        whileTap={{ scale: 0.96 }}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Baca Buku
                      </motion.button>

                      <motion.button
                        type="button"
                        onClick={() => onToggleTote(book)}
                        whileTap={{ scale: 0.95 }}
                        aria-label={
                          inTote
                            ? `Keluarkan ${book.title} dari tas`
                            : `Pinjam ${book.title} ke tas`
                        }
                        className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          inTote
                            ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-500/70 dark:bg-amber-950/50 dark:text-amber-200'
                            : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-stone-700 dark:text-stone-200 hover:border-amber-400'
                        }`}
                      >
                        {inTote ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Di Tas
                          </>
                        ) : (
                          <>
                            <BookmarkPlus className="w-3.5 h-3.5" />
                            Pinjam
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          /* Mode 2: Interactive 3D Wooden Spine Bookshelf */
          <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-[#F3EFE6] dark:bg-[#141D28] p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Interactive Standing Book Spines on Wooden Ledge */}
              <div className="lg:col-span-7">
                <div className="flex items-end justify-start sm:justify-center gap-3 sm:gap-4 min-h-[300px] px-4 pt-6 overflow-x-auto">
                  {filteredBooks.map((book) => {
                    const isActive = activeSpineBook?.id === book.id;
                    return (
                      <motion.button
                        key={book.id}
                        type="button"
                        onMouseEnter={() => setHoveredSpineId(book.id)}
                        onFocus={() => setHoveredSpineId(book.id)}
                        onClick={() => onOpenBook(book)}
                        animate={
                          isActive
                            ? { y: -16, rotate: -2 }
                            : { y: 0, rotate: 0 }
                        }
                        whileHover={{ y: -20, rotate: -3 }}
                        whileTap={{ scale: 0.96 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className={`relative w-14 sm:w-16 ${book.spineHeightClass} ${book.spineColor} rounded-t-md rounded-b-sm shadow-md border-x border-t ${book.spineAccent} flex flex-col items-center justify-between py-3 px-1.5 text-white cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400`}
                      >
                        <span className="font-mono-num text-[10px] opacity-80">
                          {book.code}
                        </span>
                        <span
                          className="font-display text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap overflow-hidden text-ellipsis max-h-40"
                          style={{
                            writingMode: 'vertical-rl',
                            transform: 'rotate(180deg)'
                          }}
                        >
                          {book.title}
                        </span>
                        <span className="w-6 h-1 rounded-full bg-white/40" />
                      </motion.button>
                    );
                  })}
                </div>
                {/* Warm Wooden Shelf Ledge */}
                <div className="h-4 w-full rounded-md bg-gradient-to-b from-amber-800 to-amber-950 shadow-md border-t border-amber-700/60" />
                <div className="h-2 mx-3 rounded-b-md bg-black/15 dark:bg-black/40" />
              </div>

              {/* Active Spine Preview Spotlight */}
              {activeSpineBook && (
                <div className="lg:col-span-5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 flex gap-4 items-start">
                  <div className="w-24 aspect-[3/4] rounded-lg overflow-hidden shrink-0 shadow-sm">
                    <BookCoverImage
                      src={activeSpineBook.coverImage}
                      alt={activeSpineBook.title}
                      title={activeSpineBook.title}
                      author={activeSpineBook.author}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-1">
                      <span className="font-mono-num">{activeSpineBook.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeSpineBook.category}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-stone-50 mb-1 leading-snug">
                      {activeSpineBook.title}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400 mb-2">
                      {activeSpineBook.author}
                    </p>
                    <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed mb-4 line-clamp-3">
                      {activeSpineBook.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenBook(activeSpineBook)}
                      className="inline-flex items-center gap-2 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Tarik & Baca
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
