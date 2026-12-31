import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Search } from 'lucide-react';

const MENU_EASE = [0.16, 1, 0.3, 1];

export default function SmoothSelect({
  id,
  value,
  onChange,
  options = [],
  groups = null,
  placeholder = 'Select an option',
  disabled = false,
  searchable = false,
  searchPlaceholder = 'Search programs…',
  emptyMessage = 'No matching options found',
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const searchRef = useRef(null);
  const listRef = useRef(null);

  const normalizedGroups = useMemo(() => {
    if (groups && groups.length > 0) {
      return groups;
    }
    return [{ label: null, options }];
  }, [groups, options]);

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return normalizedGroups;

    return normalizedGroups
      .map((group) => ({
        ...group,
        options: group.options.filter(
          (opt) =>
            opt.label.toLowerCase().includes(q) ||
            (opt.badge && opt.badge.toLowerCase().includes(q)) ||
            (opt.description && opt.description.toLowerCase().includes(q))
        ),
      }))
      .filter((group) => group.options.length > 0);
  }, [normalizedGroups, query]);

  const flatFilteredOptions = useMemo(
    () => filteredGroups.flatMap((group) => group.options),
    [filteredGroups]
  );

  const allOptions = useMemo(
    () => normalizedGroups.flatMap((group) => group.options),
    [normalizedGroups]
  );

  const selectedOption = useMemo(
    () => allOptions.find((opt) => opt.value === value) || null,
    [allOptions, value]
  );

  useEffect(() => {
    if (disabled && open) {
      setOpen(false);
    }
  }, [disabled, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setHighlightedIndex(-1);
      return;
    }

    const currentIdx = flatFilteredOptions.findIndex(
      (opt) => opt.value === value
    );
    setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);

    if (searchable) {
      requestAnimationFrame(() => searchRef.current?.focus());
    }

    const handlePointerDown = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, {
      passive: true,
    });

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [open, searchable, flatFilteredOptions.length, value]);

  useEffect(() => {
    if (!open || highlightedIndex < 0) return;
    const item = listRef.current?.querySelector(
      `[data-option-index="${highlightedIndex}"]`
    );
    item?.scrollIntoView({ block: 'nearest' });
  }, [open, highlightedIndex]);

  const handleSelect = (optValue) => {
    onChange(optValue);
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const handleKeyDown = (event) => {
    if (disabled) return;

    if (!open) {
      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'Enter' ||
        event.key === ' '
      ) {
        event.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        flatFilteredOptions.length === 0
          ? -1
          : (prev + 1) % flatFilteredOptions.length
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        flatFilteredOptions.length === 0
          ? -1
          : (prev - 1 + flatFilteredOptions.length) % flatFilteredOptions.length
      );
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (
        highlightedIndex >= 0 &&
        flatFilteredOptions[highlightedIndex]
      ) {
        handleSelect(flatFilteredOptions[highlightedIndex].value);
      }
    }
  };

  let runningIndex = -1;

  return (
    <div
      ref={containerRef}
      className={`relative ${open ? 'z-40' : 'z-10'}`}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-[border-color,background-color,box-shadow] duration-200 focus:outline-none ${
          disabled
            ? 'cursor-not-allowed border-white/10 bg-white/[0.03] text-gray-500'
            : open
              ? 'cursor-pointer border-[#E62B1E] bg-[#141414] text-white ring-2 ring-[#E62B1E]/25'
              : 'cursor-pointer border-white/15 bg-black/50 text-white hover:border-white/30 hover:bg-black/65 focus:border-[#E62B1E] focus:ring-2 focus:ring-[#E62B1E]/25'
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {selectedOption ? (
            <>
              {selectedOption.badge && (
                <span className="shrink-0 rounded-md border border-[#E62B1E]/35 bg-[#E62B1E]/15 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-red-200 uppercase">
                  {selectedOption.badge}
                </span>
              )}
              <span className="truncate text-white">
                {selectedOption.label}
              </span>
            </>
          ) : (
            <span className="truncate text-gray-500">{placeholder}</span>
          )}
        </span>

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.22, ease: MENU_EASE }}
          className="shrink-0 text-gray-400 group-hover:text-gray-200"
          aria-hidden="true"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.985 }}
            transition={{ duration: 0.18, ease: MENU_EASE }}
            style={{ transformOrigin: 'top center' }}
            className="absolute inset-x-0 top-[calc(100%+8px)] overflow-hidden rounded-2xl border border-white/15 bg-[#0d0d0d]/95 backdrop-blur-xl shadow-[0_24px_64px_rgba(0,0,0,0.8)]"
          >
            {searchable && (
              <div className="border-b border-white/10 p-2.5">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-500"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchRef}
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setHighlightedIndex(0);
                    }}
                    placeholder={searchPlaceholder}
                    className="w-full rounded-lg border border-white/10 bg-black/60 py-2 pl-8 pr-3 text-xs text-white placeholder-gray-500 focus:border-[#E62B1E]/70 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div
              ref={listRef}
              role="listbox"
              className="max-h-72 overflow-y-auto overscroll-contain p-1.5"
            >
              {flatFilteredOptions.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-gray-500">
                  {emptyMessage}
                </p>
              ) : (
                filteredGroups.map((group, groupIdx) => (
                  <div
                    key={group.label || `group-${groupIdx}`}
                    className={groupIdx > 0 ? 'mt-1.5 pt-1.5 border-t border-white/[0.07]' : ''}
                  >
                    {group.label && (
                      <div className="px-3 pt-1.5 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E62B1E]/90">
                        {group.label}
                      </div>
                    )}
                    {group.options.map((opt) => {
                      runningIndex += 1;
                      const optionIndex = runningIndex;
                      const isSelected = opt.value === value;
                      const isHighlighted = optionIndex === highlightedIndex;

                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role="option"
                          data-option-index={optionIndex}
                          aria-selected={isSelected}
                          onMouseEnter={() => setHighlightedIndex(optionIndex)}
                          onClick={() => handleSelect(opt.value)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors duration-150 cursor-pointer ${
                            isSelected
                              ? 'bg-[#E62B1E]/20 text-white'
                              : isHighlighted
                                ? 'bg-white/[0.08] text-white'
                                : 'text-gray-300 hover:bg-white/[0.06] hover:text-white'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            {opt.badge && (
                              <span
                                className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase ${
                                  isSelected
                                    ? 'bg-[#E62B1E]/35 text-red-100'
                                    : 'bg-white/[0.07] text-gray-300'
                                }`}
                              >
                                {opt.badge}
                              </span>
                            )}
                            <span className="min-w-0">
                              <span className="block leading-snug">
                                {opt.label}
                              </span>
                              {opt.description && (
                                <span className="block text-[11px] text-gray-500 mt-0.5">
                                  {opt.description}
                                </span>
                              )}
                            </span>
                          </span>
                          {isSelected && (
                            <Check
                              className="h-4 w-4 shrink-0 text-[#E62B1E]"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
