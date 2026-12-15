import { useState } from 'react';
import { IntroStage } from './components/IntroStage';
import { GreetingStage } from './components/GreetingStage';
import { TwistStage } from './components/TwistStage';
import { PartyStage } from './components/PartyStage';
import { NextButton, type ButtonTheme } from './components/NextButton';

/**
 * Strict step progression (click-only via NEXT):
 * 0: Intro ("HAPPY BIRTHDAY!")
 * 1: Greeting ("Dear Sean, ...")
 * 2: Twist ("Actually.")
 * 3: Party Klick 1 ("Ah, screw that..." + GIF 1)
 * 4: Party Klick 2 ("With strippers jumping out of a cake!" + GIF 2)
 * 5: Party Klick 3 ("And a good amount of drugs and alcohol!" + GIF 3)
 * 6: Party Klick 4 ("YOLO!" + confetti explosion + "HAPPY BIRTHDAY, SEAN!" — NEXT hidden)
 */
const FINAL_STEP = 6;

export default function App() {
  const [step, setStep] = useState(0);

  const handleNext = () => {
    setStep((current) => Math.min(current + 1, FINAL_STEP));
  };

  const shellPhase =
    step === 0
      ? 'intro'
      : step === 1
        ? 'greeting'
        : step === 2
          ? 'twist'
          : 'party';

  const buttonTheme: ButtonTheme =
    step <= 1 ? 'elegant' : step === 2 ? 'twist' : 'party';

  return (
    <main className={`app-shell app-shell--${shellPhase}`}>
      {step === 0 && <IntroStage />}
      {step === 1 && <GreetingStage />}
      {step === 2 && <TwistStage />}
      {step >= 3 && <PartyStage partyStep={step - 2} />}

      {step < FINAL_STEP && (
        <NextButton theme={buttonTheme} onClick={handleNext} />
      )}
    </main>
  );
}
