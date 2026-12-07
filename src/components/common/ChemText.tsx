import React from 'react';

/**
 * Splits Arabic text cleanly from chemical formulas, equations, Latin abbreviations,
 * numeric expressions with units (e.g., `610 kJ/mol`, `0.200 mol/L`, `1.0 × 10^5 Pa`, `24.0 L`),
 * and sub/superscript notation so RTL layout never reverses equations or detaches units.
 */
const LTR_TOKEN_REGEX =
  /(\[?[A-Za-z0-9ΔδσπµΩ⇌→←↔±×÷°⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉][A-Za-z0-9ΔδσπµΩ⇌→←↔±×÷°⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉\s.,:/()[\]{}^_+=–—−-]*[A-Za-z0-9ΔδσπµΩ°⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉%)\]}])/g;

const PURE_SINGLE_TOKEN_REGEX = /^\[?[A-Za-z][A-Za-z0-9₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻=→⇌()[\]./°%+-]*$/;
const PURE_NUMBER_UNIT_REGEX = /^[0-9]+([.,][0-9]+)?(%|°|°C)?$/;

function hasLatinOrChemOperator(segment: string): boolean {
  return /[A-Za-z⇌→←σπδΔ⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉]/.test(segment);
}

/**
 * Tokenizes a string into Arabic chunks and isolated LTR chemical/numeric spans.
 * Also supports backtick-delimited spans (`...`) to force clean LTR monospace or highlighted chem tokens.
 */
export const ChemText: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = '' }) => {
  if (!text) return null;

  // First handle explicit backticks if present in source strings
  const parts = text.split(/(`[^`]+`)/g);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          const inner = part.slice(1, -1);
          return (
            <bdi
              key={idx}
              dir="ltr"
              className="chem-ltr rounded bg-slate-100 px-1.5 py-0.5 font-mono-chem text-[0.9em] font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-100"
            >
              {inner}
            </bdi>
          );
        }

        // Split non-backtick text around equations / Latin+unit chunks
        // Preserve pure Arabic numbers normally, isolate anything containing Latin letters,
        // arrows, charges, or compound units.
        const subTokens: React.ReactNode[] = [];
        let lastIndex = 0;
        const regex = new RegExp(LTR_TOKEN_REGEX.source, 'g');
        let match: RegExpExecArray | null;

        while ((match = regex.exec(part)) !== null) {
          let matched = match[0];
          // Avoid capturing unbalanced trailing ')' or ']' that belong to surrounding Arabic text
          let opensParen = (matched.match(/\(/g) ?? []).length;
          let closesParen = (matched.match(/\)/g) ?? []).length;
          while (closesParen > opensParen && matched.endsWith(')')) {
            matched = matched.slice(0, -1);
            closesParen--;
          }
          let opensBracket = (matched.match(/\[/g) ?? []).length;
          let closesBracket = (matched.match(/\]/g) ?? []).length;
          while (closesBracket > opensBracket && matched.endsWith(']')) {
            matched = matched.slice(0, -1);
            closesBracket--;
          }

          const trimmed = matched.trim();

          // Only isolate if it has Latin chars, chemical symbols, arrows, or multi-part math/unit
          const isChemOrUnit =
            hasLatinOrChemOperator(trimmed) ||
            /[×÷⇌→←=:]/.test(trimmed) ||
            PURE_SINGLE_TOKEN_REGEX.test(trimmed);

          if (!isChemOrUnit || PURE_NUMBER_UNIT_REGEX.test(trimmed)) {
            continue;
          }

          if (match.index > lastIndex) {
            subTokens.push(part.slice(lastIndex, match.index));
          }

          // Preserve leading/trailing whitespace outside <bdi>
          const leadingWs = matched.match(/^\s*/)?.[0] ?? '';
          const trailingWs = matched.match(/\s*$/)?.[0] ?? '';

          if (leadingWs) subTokens.push(leadingWs);
          subTokens.push(
            <bdi
              key={`${idx}-${match.index}`}
              dir="ltr"
              className="chem-ltr font-medium text-slate-900 dark:text-slate-100"
            >
              {trimmed}
            </bdi>
          );
          if (trailingWs) subTokens.push(trailingWs);

          lastIndex = match.index + matched.length;
        }

        if (lastIndex < part.length) {
          subTokens.push(part.slice(lastIndex));
        }

        return <React.Fragment key={idx}>{subTokens}</React.Fragment>;
      })}
    </span>
  );
};

export const ChemBlock: React.FC<{
  equation: string;
  label?: string;
  className?: string;
}> = ({ equation, label, className = '' }) => {
  return (
    <div
      className={`my-2 flex flex-col items-center justify-center rounded-xl border border-violet-200 bg-violet-50/70 px-4 py-3 text-center dark:border-violet-800/60 dark:bg-violet-950/30 ${className}`}
    >
      {label && (
        <span className="mb-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
          {label}
        </span>
      )}
      <bdi
        dir="ltr"
        className="chem-eq-block text-sm font-bold tracking-wide text-slate-900 sm:text-base dark:text-slate-100"
      >
        {equation}
      </bdi>
    </div>
  );
};
