import type { KeyTone } from "../../keyboard";

type LetterKeyProps = {
  letter: string;
  tone: KeyTone;
  disabled?: boolean;
  onSelect: (letter: string) => void;
};

export function LetterKey({
  letter,
  tone,
  disabled = false,
  onSelect,
}: LetterKeyProps) {
  return (
    <button
      className="letter-key"
      data-tone={tone}
      type="button"
      aria-label={`Ajouter la lettre ${letter}`}
      disabled={disabled}
      onClick={() => onSelect(letter)}
    >
      {letter}
    </button>
  );
}
