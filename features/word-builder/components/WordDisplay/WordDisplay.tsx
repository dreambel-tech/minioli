import type { CSSProperties } from "react";
import { MAX_LETTERS } from "../../keyboard";

type WordDisplayProps = {
  letters: readonly string[];
};

export function WordDisplay({ letters }: WordDisplayProps) {
  const hasLetters = letters.length > 0;
  const wordScale = Math.max(
    0.45,
    1 - Math.max(0, letters.length - 4) * 0.07,
  );

  return (
    <div
      className={`word-display${hasLetters ? " word-display--filled" : ""}`}
      aria-live="polite"
      aria-label={
        hasLetters
          ? `Mot en construction : ${letters.join(" ")}`
          : "Aucune lettre choisie"
      }
    >
      {hasLetters ? (
        <span
          className="word-display__letters"
          style={{ "--word-scale": wordScale } as CSSProperties}
        >
          {letters.map((letter, index) => (
            <span className="word-display__letter" key={`${letter}-${index}`}>
              {letter}
            </span>
          ))}
        </span>
      ) : (
        <span className="word-display__placeholder">Choisis une lettre</span>
      )}
    </div>
  );
}

export function WordCounter({ count }: { count: number }) {
  return (
    <div className="word-builder__word-meta" aria-live="polite">
      <span>
        {count === 0
          ? "Prêt à jouer"
          : `${count} lettre${count > 1 ? "s" : ""}`}
      </span>
      <span>
        {count}/{MAX_LETTERS}
      </span>
    </div>
  );
}
