import { useEffect, useRef, useState } from "react";
import type { KeyTone } from "../../keyboard";

const ACCENT_OPTION_EXIT_MS = 120;
const ACCENT_OPTION_EXIT_STAGGER_MS = 25;
const ACCENT_BUBBLE_EXIT_DELAY_MS = 45;
const ACCENT_BUBBLE_EXIT_MS = 160;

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
  const keyShellRef = useRef<HTMLDivElement>(null);
  const [menuMounted, setMenuMounted] = useState(accentsOpen);
  const menuClosing = menuMounted && !accentsOpen;

  useEffect(() => {
    if (accentsOpen || !menuMounted) {
      return;
    }

    const lastOptionExitAt =
      ACCENT_OPTION_EXIT_MS +
      Math.max(0, accentLetters.length - 1) * ACCENT_OPTION_EXIT_STAGGER_MS;
    const closeTimer = window.setTimeout(
      () => {
        setMenuMounted(false);
      },
      Math.max(
        lastOptionExitAt,
        ACCENT_BUBBLE_EXIT_DELAY_MS + ACCENT_BUBBLE_EXIT_MS,
      ),
    );

    return () => window.clearTimeout(closeTimer);
  }, [accentsOpen, accentLetters.length, menuMounted]);

  useEffect(() => {
    if (!accentsOpen) {
      return;
    }

    const closeFromOutside = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && !keyShellRef.current?.contains(target)) {
        onToggleAccents?.();
      }
    };

    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onToggleAccents?.();
      }
    };

    document.addEventListener("pointerdown", closeFromOutside);
    document.addEventListener("keydown", closeWithEscape);

    return () => {
      document.removeEventListener("pointerdown", closeFromOutside);
      document.removeEventListener("keydown", closeWithEscape);
    };
  }, [accentsOpen, onToggleAccents]);

  return (
    <div
      ref={keyShellRef}
      className={`letter-key-shell${hasAccents ? " letter-key-shell--split" : ""}${disabled ? " letter-key-shell--disabled" : ""}`}
      data-tone={hasAccents ? tone : undefined}
    >
      <button
        className="letter-key"
        data-tone={tone}
        type="button"
        aria-label={
          hasAccents
            ? `Ajouter la lettre ${letter}. Le bouton à côté ouvre ses accents.`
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
          data-tone={tone}
          type="button"
          aria-label={`Afficher les accents de la lettre ${letter}`}
          aria-haspopup="true"
          aria-expanded={accentsOpen}
          disabled={disabled}
          onClick={() => {
            if (!accentsOpen) {
              setMenuMounted(true);
            }
            onToggleAccents?.();
          }}
        >
          <span className="letter-key__accent-chevron" aria-hidden="true" />
        </button>
      ) : null}

      {hasAccents && (menuMounted || accentsOpen) ? (
        <div
          className={`letter-key__accent-menu${menuClosing ? " letter-key__accent-menu--closing" : ""}`}
          data-option-count={accentLetters.length}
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
