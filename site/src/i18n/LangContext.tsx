import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { t as strings, type Lang, type T, type Key } from './strings';

const STORAGE_KEY = 'dz-lang';

interface LangValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Look up a known key. */
  t: (key: Key) => string;
  /** Resolve any {en, bn} pair — for list content from content.ts. */
  tr: (pair: T) => string;
}

const Ctx = createContext<LangValue | null>(null);

/** Remembered choice, else Bengali for browsers that ask for it, else English. */
function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'bn') return saved;
  } catch {
    // Private mode or storage disabled — fall through to the language header.
  }
  if (typeof navigator !== 'undefined' && navigator.languages?.some((l) => l.startsWith('bn'))) {
    return 'bn';
  }
  return 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  // Keep <html lang> honest: screen readers pick pronunciation from it, and
  // the Bengali font stack is applied off this attribute.
  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
    document.documentElement.dataset.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // Not fatal: the choice simply will not survive a reload.
    }
  };

  const value: LangValue = {
    lang,
    setLang,
    t: (key) => strings[key][lang],
    tr: (pair) => pair[lang],
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang(): LangValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useLang must be used inside <LangProvider>');
  return v;
}
