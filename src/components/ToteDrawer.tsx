import { motion, AnimatePresence } from 'motion/react';
import { X, BookOpen, Trash2, ShoppingBag } from 'lucide-react';
import { LibraryBook } from '../data/books';
import { BookCoverImage } from './BookCoverImage';

interface ToteDrawerProps {
  isOpen: boolean;
  books: LibraryBook[];
  finishedIds: string[];
  onClose: () => void;
  onOpenBook: (book: LibraryBook) => void;
  onRemoveFromTote: (book: LibraryBook) => void;
}

export function ToteDrawer({
  isOpen,
  books,
  finishedIds,
  onClose,
  onOpenBook,
  onRemoveFromTote
}: ToteDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-stone-950/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white dark:bg-[#131C26] border-l border-stone-200 dark:border-slate-800 shadow-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Tas Bukuku"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-stone-200 dark:border-slate-800">
              <div>
                <h2 className="font-display text-xl font-semibold text-stone-900 dark:text-stone-50">
                  Tas Bukuku
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  <span className="font-mono-num">{books.length}</span> buku tersimpan untuk dibaca
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup Tas Bukuku"
                className="w-9 h-9 rounded-lg border border-stone-200 dark:border-slate-700 flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {books.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-stone-300 dark:border-slate-700 p-8 text-center my-8">
                  <div className="w-11 h-11 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto mb-3">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <p className="font-display text-base font-semibold text-stone-900 dark:text-stone-100 mb-1">
                    Tas bukumu masih kosong
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed mb-4">
                    Tekan tombol Pinjam pada buku mana pun di rak Leo Library untuk menyimpannya di sini.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Jelajahi Rak Buku
                  </button>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {books.map((book) => {
                    const isFinished = finishedIds.includes(book.id);
                    return (
                      <motion.div
                        key={book.id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        transition={{ duration: 0.2 }}
                        className="flex gap-4 rounded-xl border border-stone-200 dark:border-slate-800 bg-[#FAF9F6] dark:bg-slate-800/60 p-3.5"
                      >
                        <div className="w-16 aspect-[3/4] rounded-lg overflow-hidden shrink-0 shadow-sm">
                          <BookCoverImage
                            src={book.coverImage}
                            alt={book.title}
                            title={book.title}
                            author={book.author}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2 text-[11px] text-stone-500 dark:text-stone-400 mb-0.5">
                              <span className="font-mono-num">{book.code}</span>
                              <span aria-hidden="true">·</span>
                              <span>{book.category}</span>
                              {isFinished && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                                    Selesai
                                  </span>
                                </>
                              )}
                            </div>
                            <h3 className="font-display text-sm font-semibold text-stone-900 dark:text-stone-50 truncate">
                              {book.title}
                            </h3>
                            <p className="text-xs text-stone-500 dark:text-stone-400">
                              {book.author}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 mt-3">
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onOpenBook(book);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              Baca
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemoveFromTote(book)}
                              aria-label={`Kembalikan ${book.title}`}
                              className="inline-flex items-center gap-1 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs text-stone-600 dark:text-stone-300 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Kembalikan
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
