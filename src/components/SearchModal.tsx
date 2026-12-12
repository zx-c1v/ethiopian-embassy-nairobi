import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { buildSearchCorpus } from '../data/embassyData';
import { getSiteStrings } from '../i18n/strings';
import { PageRoute, SearchDocument } from '../types/embassy';
import { searchEmbassyContent } from '../utils/embassySearch';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (route: PageRoute, anchorId?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const strings = getSiteStrings();
  const corpus = useMemo(() => buildSearchCorpus(), []);
  const results = useMemo(() => searchEmbassyContent(corpus, query, 10), [corpus, query]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSelect = (item: SearchDocument) => {
    onSelectResult(item.route, item.anchorId);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1A1917]/45 px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-labelledby="embassy-search-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl border border-[#DCD6CA] bg-[#F8F6F1]">
        <div className="flex items-center justify-between border-b border-[#DCD6CA] px-5 py-3.5">
          <h2 id="embassy-search-title" className="font-serif text-base font-semibold text-[#1A1917]">
            {strings.searchModal.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={strings.searchModal.closeAria}
            className="inline-flex h-8 w-8 items-center justify-center text-[#57534E] hover:text-[#1A1917]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-[#DCD6CA] bg-white px-5 py-3.5">
          <label htmlFor="embassy-search-input" className="sr-only">
            {strings.searchModal.inputLabel}
          </label>
          <div className="flex items-center gap-3">
            <Search className="h-4 w-4 text-[#57534E] shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              id="embassy-search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={strings.searchModal.placeholder}
              className="w-full bg-transparent text-sm text-[#1A1917] placeholder:text-[#8A8378] focus:outline-none"
            />
          </div>
        </div>

        <div className="max-h-[58vh] overflow-y-auto divide-y divide-[#DCD6CA]">
          {results.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <p className="text-sm font-medium text-[#1A1917]">
                {strings.searchModal.emptyTitle}
              </p>
              <p className="mt-1 text-xs text-[#57534E]">
                {strings.searchModal.emptyHint}
              </p>
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left hover:bg-white transition-colors"
              >
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#114B2F]">{item.category}</p>
                  <p className="font-serif text-base font-medium text-[#1A1917]">{item.title}</p>
                  <p className="text-xs leading-relaxed text-[#57534E] line-clamp-2">{item.snippet}</p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#57534E]" aria-hidden="true" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
