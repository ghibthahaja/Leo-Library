import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface BookCoverImageProps {
  src: string;
  alt: string;
  title: string;
  author: string;
  className?: string;
}

export function BookCoverImage({
  src,
  alt,
  title,
  author,
  className = ''
}: BookCoverImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-between p-4 text-center bg-gradient-to-br from-amber-100 via-stone-100 to-teal-100 dark:from-slate-800 dark:via-slate-800 dark:to-teal-950 text-stone-800 dark:text-stone-100 ${className}`}
      >
        <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-700 dark:text-amber-300">
          <BookOpen className="w-4 h-4" />
        </div>
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold leading-snug line-clamp-3">
            {title}
          </p>
          <p className="text-xs text-stone-500 dark:text-stone-400">{author}</p>
        </div>
        <span className="font-mono-num text-[11px] text-stone-400 dark:text-stone-500">
          Leo Library
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
