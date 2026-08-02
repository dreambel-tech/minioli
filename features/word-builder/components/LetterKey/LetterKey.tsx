import { useRef } from "react";
import type { PointerEvent } from "react";
import type { KeyTone } from "../../keyboard";

const LONG_PRESS_DELAY = 460;
const MOVE_CANCEL_DISTANCE = 10;

type LetterKeyProps = {
  letter: string;
  tone: KeyTone;
  accentLetters?: readonly string[];
  accentsOpen?: boolean;
  disabled?: boolean;
  onOpenAccents?: () => void;
  onSelect: (letter: string) => void;
};

export function LetterKey({
  letter,
  tone,
  accentLetters = [],
  accentsOpen = false,
  disabled = false,
  onOpenAccents,
  onSelect,
}: LetterKeyProps) {
  const longPressTimer = useRef<number | null>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const openedByLongPress = useRef(false);
  const hasAccents = accentLetters.length > 0;

  const clearLongPress = () => {
    if (longPressTimer.current !== null) {
      window.clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (!hasAccents || disabled) {
      return;
    }

    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    pointerStart.current = { x: event.clientX, y: event.clientY };
    openedByLongPress.current = false;
    clearLongPress();
    longPressTimer.current = window.setTimeout(() => {
      openedByLongPress.current = true;
      onOpenAccents?.();
    }, LONG_PRESS_DELAY);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!pointerStart.current) {
      return;
    }

    const movedX = Math.abs(event.clientX - pointerStart.current.x);
    const movedY = Math.abs(event.clientY - pointerStart.current.y);
    if (movedX > MOVE_CANCEL_DISTANCE || movedY > MOVE_CANCEL_DISTANCE) {
      clearLongPress();
      pointerStart.current = null;
    }
  };

  const handlePointerEnd = () => {
    clearLongPress();
    pointerStart.current = null;
  };

  const handleClick = () => {
    if (openedByLongPress.current) {
      openedByLongPress.current = false;
      return;
    }

    onSelect(letter);
  };

  return (
    <div className="letter-key-shell">
      <button
        className={`letter-key${hasAccents ? " letter-key--has-accents" : ""}`}
        data-tone={tone}
        type="button"
        aria-label={
          hasAccents
            ? `Ajouter la lettre ${letter}. Maintiens cette touche pour voir ses accents.`
            : `Ajouter la lettre ${letter}`
        }
        aria-haspopup={hasAccents ? "true" : undefined}
        aria-expanded={hasAccents ? accentsOpen : undefined}
        disabled={disabled}
        onClick={handleClick}
        onContextMenu={(event) => {
          if (hasAccents) {
            event.preventDefault();
            onOpenAccents?.();
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        {letter}
        {hasAccents ? (
          <span className="letter-key__accent-indicator" aria-hidden="true">
            ´
          </span>
        ) : null}
      </button>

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
