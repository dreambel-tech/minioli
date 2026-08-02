"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LetterKey } from "./components/LetterKey/LetterKey";
import {
  WordCounter,
  WordDisplay,
} from "./components/WordDisplay/WordDisplay";
import {
  ACCENT_VARIANTS,
  KEYBOARD_ROWS,
  KEY_TONES,
  MAX_LETTERS,
} from "./keyboard";
import "./word-builder.css";

export function WordBuilder() {
  const [letters, setLetters] = useState<string[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [openAccentLetter, setOpenAccentLetter] = useState<string | null>(null);
  const [letterPronunciationEnabled, setLetterPronunciationEnabled] =
    useState(true);
  const frenchVoiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const [announcement, setAnnouncement] = useState(
    "Choisis une grande lettre pour commencer.",
  );
  const word = letters.join("");

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const synthesis = window.speechSynthesis;
      if (synthesis.speaking || synthesis.pending || synthesis.paused) {
        synthesis.cancel();
      }
    }
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    const synthesis = window.speechSynthesis;
    const loadFrenchVoice = () => {
      const voices = synthesis.getVoices();
      frenchVoiceRef.current =
        voices.find((voice) => voice.lang.toLowerCase() === "fr-fr") ??
        voices.find((voice) => voice.lang.toLowerCase().startsWith("fr")) ??
        null;
    };

    loadFrenchVoice();
    synthesis.addEventListener("voiceschanged", loadFrenchVoice);

    return () => {
      synthesis.removeEventListener("voiceschanged", loadFrenchVoice);
      synthesis.cancel();
    };
  }, []);

  const speakLetter = useCallback(
    (letter: string) => {
      if (
        !letterPronunciationEnabled ||
        typeof window === "undefined" ||
        !("speechSynthesis" in window)
      ) {
        return;
      }

      const synthesis = window.speechSynthesis;
      if (synthesis.speaking || synthesis.pending || synthesis.paused) {
        synthesis.cancel();
      }
      synthesis.resume();

      const utterance = new SpeechSynthesisUtterance(letter.toLowerCase());
      utterance.lang = "fr-FR";
      utterance.rate = 0.78;
      utterance.pitch = 1.08;
      const voice =
        frenchVoiceRef.current ??
        synthesis
          .getVoices()
          .find((candidate) => candidate.lang.toLowerCase().startsWith("fr"));
      if (voice) {
        utterance.voice = voice;
      }
      synthesis.speak(utterance);
    },
    [letterPronunciationEnabled],
  );

  const addLetter = (letter: string) => {
    setOpenAccentLetter(null);
    if (letters.length >= MAX_LETTERS) {
      setAnnouncement(`Le mot est déjà long de ${MAX_LETTERS} lettres.`);
      return;
    }

    stopSpeaking();
    speakLetter(letter);
    setLetters((currentLetters) => [...currentLetters, letter]);
    setAnnouncement(`${letter} ajoutée. Continue ou écoute ton mot.`);
  };

  const removeLastLetter = () => {
    if (letters.length === 0) {
      return;
    }

    stopSpeaking();
    setOpenAccentLetter(null);
    const removedLetter = letters[letters.length - 1];
    setLetters((currentLetters) => currentLetters.slice(0, -1));
    setAnnouncement(`${removedLetter} retirée.`);
  };

  const resetWord = () => {
    stopSpeaking();
    setOpenAccentLetter(null);
    setLetters([]);
    setAnnouncement("Le mot est effacé. Choisis une lettre pour recommencer.");
  };

  const speakWord = () => {
    if (!word) {
      setAnnouncement("Choisis au moins une lettre avant d'écouter.");
      return;
    }

    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setAnnouncement("La lecture audio n'est pas disponible sur cet appareil.");
      return;
    }

    const synthesis = window.speechSynthesis;
    if (synthesis.speaking || synthesis.pending || synthesis.paused) {
      synthesis.cancel();
    }
    synthesis.resume();

    const utterance = new SpeechSynthesisUtterance(word.toLowerCase());
    utterance.lang = "fr-FR";
    utterance.rate = 0.82;
    utterance.pitch = 1.08;
    utterance.onstart = () => {
      setIsSpeaking(true);
      setAnnouncement(`Écoute : ${word.toLowerCase()}.`);
    };
    utterance.onend = () => {
      setIsSpeaking(false);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setAnnouncement("Je n'arrive pas à lire ce mot pour le moment.");
    };

    setIsSpeaking(true);
    synthesis.speak(utterance);
  };

  const toggleLetterPronunciation = () => {
    setLetterPronunciationEnabled((enabled) => !enabled);
  };

  return (
    <main className="word-builder">
      <div className="word-builder__inner">
        <header className="word-builder__topbar">
          <div className="word-builder__brand" aria-label="Minioli">
            <span className="word-builder__brand-mark" aria-hidden="true">
              M
            </span>
            <span className="word-builder__brand-name">minioli</span>
          </div>
          <div className="word-builder__badge">On joue avec les lettres</div>
        </header>

        <section className="word-builder__intro" aria-labelledby="page-title">
          <p className="word-builder__eyebrow">À toi de jouer !</p>
          <h1 id="page-title">Forme ton mot</h1>
          <p className="word-builder__subtitle">
            Touche les lettres, puis écoute le mot que tu as inventé.
          </p>
        </section>

        <section className="word-builder__playground" aria-label="Jeu Minioli">
          <section className="word-builder__panel word-builder__word-panel">
            <div className="word-builder__panel-heading">
              <span className="word-builder__panel-kicker">Mon mot</span>
              <span
                className="word-builder__panel-icon word-builder__panel-icon--sparkle"
                aria-hidden="true"
              />
            </div>

            <div className="word-builder__word-area">
              <WordDisplay letters={letters} />
              <WordCounter count={letters.length} />
            </div>

            <div className="word-builder__actions">
              <button
                className="word-builder__action word-builder__action--secondary"
                type="button"
                onClick={removeLastLetter}
                disabled={letters.length === 0}
              >
                <span aria-hidden="true">←</span>
                Effacer
              </button>
              <button
                className="word-builder__action word-builder__action--secondary"
                type="button"
                onClick={resetWord}
                disabled={letters.length === 0}
              >
                <span aria-hidden="true">↻</span>
                Recommencer
              </button>
              <button
                className={`word-builder__action word-builder__action--audio${isSpeaking ? " word-builder__action--speaking" : ""}`}
                type="button"
                onClick={speakWord}
                disabled={letters.length === 0}
                aria-label={isSpeaking ? "Réécouter le mot" : "Écouter le mot"}
              >
                <span className="word-builder__audio-icon" aria-hidden="true">
                  <span className="word-builder__audio-glyph" />
                </span>
                <span>{isSpeaking ? "J'écoute…" : "Écouter le mot"}</span>
              </button>
            </div>
          </section>

          <section className="word-builder__panel word-builder__keyboard-panel">
            <div className="word-builder__panel-heading">
              <div>
                <span className="word-builder__panel-kicker">Le clavier</span>
                <p className="word-builder__panel-tip">Une touche = une lettre</p>
              </div>
              <div className="word-builder__keyboard-tools">
                <button
                  className={`letter-voice-toggle${letterPronunciationEnabled ? " letter-voice-toggle--on" : ""}`}
                  type="button"
                  aria-pressed={letterPronunciationEnabled}
                  aria-label={
                    letterPronunciationEnabled
                      ? "Désactiver la dictée des lettres"
                      : "Activer la dictée des lettres"
                  }
                  onClick={toggleLetterPronunciation}
                >
                  <span className="letter-voice-toggle__switch" aria-hidden="true">
                    <span className="letter-voice-toggle__knob" />
                  </span>
                  <span>Dire les lettres</span>
                </button>
                <span className="word-builder__panel-icon" aria-hidden="true">
                  ABC
                </span>
              </div>
            </div>

            <div className="keyboard-grid" aria-label="Lettres de l'alphabet">
              {KEYBOARD_ROWS.flat().map((letter, index) => (
                <LetterKey
                  key={letter}
                  letter={letter}
                  tone={KEY_TONES[index % KEY_TONES.length]}
                  accentLetters={ACCENT_VARIANTS[letter]}
                  accentsOpen={openAccentLetter === letter}
                  disabled={letters.length >= MAX_LETTERS}
                  onToggleAccents={() =>
                    setOpenAccentLetter((currentLetter) =>
                      currentLetter === letter ? null : letter,
                    )
                  }
                  onSelect={addLetter}
                />
              ))}
            </div>

            <p className="word-builder__hint">
              Touche une lettre. La petite flèche ouvre ses accents.
            </p>
          </section>
        </section>

        <p className="word-builder__status" role="status" aria-live="polite">
          {announcement}
        </p>
      </div>
    </main>
  );
}
