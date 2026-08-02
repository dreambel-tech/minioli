import { MAX_LETTERS } from "../../keyboard";

type WordDisplayProps = {
  letters: readonly string[];
};

export function WordDisplay({ letters }: WordDisplayProps) {
  const hasLetters = letters.length > 0;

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
        letters.map((letter, index) => (
          <span className="word-display__letter" key={`${letter}-${index}`}>
            {letter}
          </span>
        ))
      ) : (
        <span className="word-display__placeholder">Choisis une lettre</span>
      )}
      <span className="word-display__sparkle" aria-hidden="true">
        ✦
      </span>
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
