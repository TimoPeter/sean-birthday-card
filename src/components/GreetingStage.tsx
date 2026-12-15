import { cardConfig } from '../config/cardConfig';

export function GreetingStage() {
  return (
    <section className="greeting-stage" aria-label="Birthday Greeting">
      <article className="greeting-card">
        <p className="greeting-salutation">{cardConfig.greeting.salutation}</p>
        <p className="greeting-body">{cardConfig.greeting.body}</p>
        <div className="greeting-rule" aria-hidden="true" />
      </article>
    </section>
  );
}
