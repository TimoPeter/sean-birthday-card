import { cardConfig } from '../config/cardConfig';

export function TwistStage() {
  return (
    <section className="twist-stage" aria-label="Plot Twist">
      <h1 className="twist-word">{cardConfig.twist.word}</h1>
    </section>
  );
}
