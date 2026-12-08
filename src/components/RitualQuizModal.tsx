import React, { useState } from 'react';
import { PRODUCTS, formatINR } from '../data/catalog';
import { Product } from '../types/elavera';
import { ResilientImage } from './ResilientImage';

interface RitualQuizModalProps {
  open: boolean;
  onClose: () => void;
  onAddRitualToBag: (products: Product[]) => void;
}

const QUIZ_STEPS = [
  {
    id: 'climate',
    kicker: 'Step 01 of 03 · Skin & Climate',
    question: 'What does your skin crave right now?',
    options: [
      {
        id: 'radiance',
        label: 'Luminous Glass Glow',
        detail: 'Fade dullness & uneven tone with Kashmiri saffron',
      },
      {
        id: 'hydration',
        label: 'Featherlight Barrier Calm',
        detail: 'Humidity-proof moisture without heaviness',
      },
      {
        id: 'festive',
        label: 'Evening Lit-From-Within',
        detail: 'Velvet radiance ready for celebrations',
      },
    ],
  },
  {
    id: 'lip',
    kicker: 'Step 02 of 03 · Undertone & Lip Mood',
    question: 'Which lip signature feels most like you?',
    options: [
      {
        id: 'burgundy',
        label: 'Royal Burgundy Velvet',
        detail: 'Deep wine-crimson crafted for warm Indian undertones',
      },
      {
        id: 'rose',
        label: 'Soft Terracotta Rose',
        detail: 'Everyday muted rosewood poise',
      },
      {
        id: 'chai',
        label: 'Spiced Chai Neutral',
        detail: 'Effortless espresso-nude satin matte',
      },
    ],
  },
  {
    id: 'hair',
    kicker: 'Step 03 of 03 · Hair & Silk Finish',
    question: 'How would you complete your evening hair ritual?',
    options: [
      {
        id: 'gloss',
        label: 'Monsoon Mirror Gloss & Silk Pin',
        detail: 'Hibiscus Bhringraj elixir + Noor Pearl & Silk Duo',
      },
      {
        id: 'crown',
        label: 'Soft Updo with Mulberry Silk',
        detail: 'Crease-free 22-momme silk scrunchie & brass pearl claw',
      },
    ],
  },
];

export const RitualQuizModal: React.FC<RitualQuizModalProps> = ({
  open,
  onClose,
  onAddRitualToBag,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({
    climate: 'radiance',
    lip: 'burgundy',
    hair: 'gloss',
  });
  const [completed, setCompleted] = useState(false);

  if (!open) return null;

  const currentStep = QUIZ_STEPS[stepIndex];

  const findProduct = (id: string) =>
    PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0];

  const lipId =
    answers.lip === 'rose' ? 'kamala-silk-tint' : 'velvet-vera-lipstick';
  const skinId =
    answers.climate === 'hydration'
      ? 'kannauj-rose-mist'
      : answers.climate === 'festive'
        ? 'saffron-sandalwood-balm'
        : 'kumkumadi-saffron-serum';
  const hairId =
    answers.hair === 'crown'
      ? 'noor-pearl-silk-duo'
      : 'hibiscus-silk-hair-elixir';

  const recommendedProducts: Product[] = [
    findProduct(lipId),
    findProduct(skinId),
    findProduct(hairId),
  ];

  const handleSelectOption = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [currentStep.id]: optionId }));
  };

  const handleNext = () => {
    if (stepIndex < QUIZ_STEPS.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleResetAndClose = () => {
    setStepIndex(0);
    setCompleted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ritual-quiz-title"
    >
      <div className="fixed inset-0 bg-scrim/50" onClick={handleResetAndClose} />
      <div className="relative z-10 max-w-xl w-full rounded-xl bg-surface p-6 md:p-8 border border-outline-variant flex flex-col gap-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
          <div>
            <span className="font-label text-label-sm uppercase text-secondary tracking-widest">
              Personalised Atelier Concierge
            </span>
            <h2
              id="ritual-quiz-title"
              className="font-display text-headline-sm md:text-headline-md text-on-surface mt-1"
            >
              {completed ? "Rachel's Bespoke 3-Step Ritual" : 'Find Your ELAVÉRA Ritual'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close Ritual Finder"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-surface-container-low shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {!completed ? (
          <>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase text-secondary">
                  {currentStep.kicker}
                </span>
                <div className="flex items-center gap-1.5">
                  {QUIZ_STEPS.map((s, idx) => (
                    <span
                      key={s.id}
                      className={`h-1.5 rounded-full transition-all ${
                        idx <= stepIndex ? 'w-6 bg-primary' : 'w-3 bg-outline-variant'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="font-title text-title-lg text-on-surface">
                {currentStep.question}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {currentStep.options.map((opt) => {
                const selected = answers[currentStep.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(opt.id)}
                    className={`w-full text-left rounded-lg p-4 border transition-colors flex items-center justify-between gap-4 ${
                      selected
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-low text-on-surface border-outline-variant hover:bg-surface-container'
                    }`}
                  >
                    <div>
                      <p className="font-title text-title-sm">{opt.label}</p>
                      <p
                        className={`font-body text-body-sm mt-0.5 ${
                          selected ? 'text-on-primary-container' : 'text-on-surface-variant'
                        }`}
                      >
                        {opt.detail}
                      </p>
                    </div>
                    <span
                      className="material-symbols-outlined text-[20px] shrink-0"
                      aria-hidden="true"
                    >
                      {selected ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
              <button
                type="button"
                disabled={stepIndex === 0}
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                className="rounded-full px-5 py-2.5 font-label text-label-md text-on-surface-variant hover:text-on-surface disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-full bg-primary text-on-primary px-7 py-2.5 font-label text-label-md hover:bg-primary-container transition-colors"
              >
                {stepIndex < QUIZ_STEPS.length - 1 ? 'Next Step' : 'Reveal My Ritual'}
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="font-body text-body-md text-on-surface-variant">
              Curated for Indian humidity and warm undertones—three essentials that pair effortlessly from morning skincare to evening poise.
            </p>

            <div className="flex flex-col gap-3">
              {recommendedProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="flex items-center gap-4 p-3 rounded-lg bg-surface-container-low border border-outline-variant"
                >
                  <ResilientImage
                    src={prod.image}
                    alt={prod.alt}
                    fallbackLabel={prod.category}
                    className="w-14 h-16 object-cover rounded-sm shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="font-label text-label-sm uppercase text-secondary">
                      {prod.category}
                    </span>
                    <p className="font-title text-title-sm text-on-surface">
                      {prod.name}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {prod.subtitle}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-body text-body-sm text-on-surface-variant line-through tabular-nums">
                      {formatINR(prod.price)}
                    </p>
                    <p className="font-label text-label-sm text-secondary">Covered</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onAddRitualToBag(recommendedProducts);
                  handleResetAndClose();
                }}
                className="flex-1 rounded-full bg-primary text-on-primary py-3 px-6 font-label text-label-md hover:bg-primary-container transition-colors"
              >
                Add Complete Ritual to Rachel&apos;s Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  setStepIndex(0);
                  setCompleted(false);
                }}
                className="rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface py-3 px-5 font-label text-label-md hover:bg-surface-container-low transition-colors"
              >
                Retake
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
