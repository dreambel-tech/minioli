import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { MAX_LETTERS } from "../../keyboard";

const MIN_WORD_SCALE = 0.3;

type WordDisplayProps = {
  letters: readonly string[];
};

export function WordDisplay({ letters }: WordDisplayProps) {
  const hasLetters = letters.length > 0;
  const displayRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement>(null);
  const [wordScale, setWordScale] = useState(1);

  useEffect(() => {
    if (!hasLetters) {
      return;
    }

    const display = displayRef.current;
    const lettersElement = lettersRef.current;
    if (!display || !lettersElement) {
      return;
    }

    const updateScale = () => {
      const styles = window.getComputedStyle(display);
      const availableWidth =
        display.clientWidth -
        parseFloat(styles.paddingLeft) -
        parseFloat(styles.paddingRight);
      const naturalWidth = lettersElement.scrollWidth;
      const fittedScale = Math.min(1, availableWidth / naturalWidth);

      setWordScale(
        Number.isFinite(fittedScale)
          ? Math.max(MIN_WORD_SCALE, fittedScale)
          : 1,
      );
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(display);
    observer.observe(lettersElement);

    return () => observer.disconnect();
  }, [hasLetters, letters.length]);

  return (
    <div
      ref={displayRef}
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
          ref={lettersRef}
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
