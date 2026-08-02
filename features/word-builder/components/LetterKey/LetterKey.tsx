import type { KeyTone } from "../../keyboard";

type LetterKeyProps = {
  letter: string;
  tone: KeyTone;
  accentLetters?: readonly string[];
  accentsOpen?: boolean;
  disabled?: boolean;
  onToggleAccents?: () => void;
  onSelect: (letter: string) => void;
};

export function LetterKey({
  letter,
  tone,
  accentLetters = [],
  accentsOpen = false,
  disabled = false,
  onToggleAccents,
  onSelect,
}: LetterKeyProps) {
  const hasAccents = accentLetters.length > 0;

  return (
    <div className="letter-key-shell">
      <button
        className={`letter-key${hasAccents ? " letter-key--has-accents" : ""}`}
        data-tone={tone}
        type="button"
        aria-label={
          hasAccents
            ? `Ajouter la lettre ${letter}. Un bouton à côté affiche ses accents.`
            : `Ajouter la lettre ${letter}`
        }
        disabled={disabled}
        onClick={() => onSelect(letter)}
      >
        {letter}
      </button>

      {hasAccents ? (
        <button
          className="letter-key__accent-trigger"
          type="button"
          aria-label={`Afficher les accents de la lettre ${letter}`}
          aria-haspopup="true"
          aria-expanded={accentsOpen}
          disabled={disabled}
          onClick={onToggleAccents}
        >
          ´
        </button>
      ) : null}

      {hasAccents && accentsOpen ? (
        <div
          className="letter-key__accent-menu"
          role="group"
          aria-label={`Accents de la lettre ${letter}`}
        >
          {accentLetters.map((accentLetter) => (
            <button
              className="letter-key__accent-option"
              key={accentLetter}
              type="button"
              aria-label={`Ajouter la lettre ${accentLetter}`}
              onClick={() => onSelect(accentLetter)}
            >
              {accentLetter}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
