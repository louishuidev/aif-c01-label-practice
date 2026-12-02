import Term from "../Term.jsx";
import { useTermContext } from "../TermContext.jsx";
import Cue from "../Cue.jsx";

export const TITLE_ZH = "何時適合用 AI";
export const TITLE_EN = "When AI is a good fit · Task 1.2";
export const TERM_KEYS = [
  "continuous-operation",
  "repetitive-work",
  "large-scale-analysis",
  "pattern-recognition",
  "demand-forecasting",
  "cost-benefit",
  "interpretability",
  "performance-interpretability-tradeoff",
  "rule-based-system",
  "deterministic",
  "probabilistic",
];

export default function AiFitBoard() {
  const { mode } = useTermContext();
  return (
    <article
      className="board"
      id="board-ai-fit"
      data-mode={mode}
      data-title-zh={TITLE_ZH}
      data-title-en={TITLE_EN}
    >
      <h2 className="board-title">When AI is a good fit</h2>
      <p className="board-kicker">何時適合用 AI · Task 1.2 · Domain 1 Review Lesson 1</p>
      <p className="cue-intro">
        When official English terms are covered, read the English description on each card and
        estimate the answer. Descriptions stay visible and do not name that card’s official term.
      </p>

      <div className="diagram">
        <p className="section-label">When AI is often a strong choice · 適合的情境</p>
        <div className="study-grid">
          <div className="study-card tone-navy">
            <div className="title-plate">
              <Term termKey="continuous-operation" en="Continuous operation" zh="持續運作" />
            </div>
            <Cue termKey="continuous-operation">
              Unlike people, these systems can keep running around the clock without the usual
              drop-off in human performance.
            </Cue>
          </div>
          <div className="study-card tone-teal">
            <div className="title-plate">
              <Term termKey="repetitive-work" en="Repetitive work" zh="重複性工作" />
            </div>
            <Cue termKey="repetitive-work">
              A good match for dull or highly repetitive tasks that staff find tiring. It can ease
              employee workload and help operations run more smoothly.
            </Cue>
          </div>
          <div className="study-card tone-blue">
            <div className="title-plate">
              <Term termKey="large-scale-analysis" en="Large-scale analysis" zh="大規模分析" />
            </div>
            <Cue termKey="large-scale-analysis">
              Helpful for hard problems that require reviewing huge volumes of data at high speed,
              beyond what people can do unaided.
            </Cue>
          </div>
          <div className="study-card tone-purple">
            <div className="title-plate">
              <Term termKey="pattern-recognition" en="Pattern recognition" zh="模式辨識" />
            </div>
            <Cue termKey="pattern-recognition">
              Strength at finding regularities in data makes these systems useful for spotting
              unusual deviations and fraud.
            </Cue>
          </div>
          <div className="study-card tone-green">
            <div className="title-plate">
              <Term termKey="demand-forecasting" en="Demand forecasting" zh="需求預測" />
            </div>
            <Cue termKey="demand-forecasting">
              Anticipating how much of a product or resource will be needed can cut waste.
              Organizations may also make better decisions, work more efficiently, and serve
              customers more closely.
            </Cue>
          </div>
        </div>

        <p className="section-label">When AI may not be the right answer · 需要謹慎的情境</p>
        <p className="form-note">
          AI is not the answer to every problem. Training uses substantial resources, compute can be
          expensive, and models may need frequent retraining.
        </p>
        <div className="study-grid">
          <div className="study-card tone-amber">
            <div className="title-plate">
              <Term termKey="cost-benefit" en="Cost vs benefit" zh="成本與效益" />
            </div>
            <Cue termKey="cost-benefit">
              Expected business value should exceed what the solution costs to create. One approach
              is to set dollar targets for fraud or waste reduction, estimate the build cost, and
              stop if that cost would be higher than the savings.
            </Cue>
          </div>
          <div className="study-card tone-slate">
            <div className="title-plate">
              <Term termKey="interpretability" en="Interpretability" zh="可解釋性" />
            </div>
            <Cue termKey="interpretability">
              Models can affect customers, for example in loan decisions, so trust and
              understandability matter. Complex neural networks are hard to fully explain: you
              cannot completely see how the inner mechanics produce a prediction. This property is
              the official term on the card.
            </Cue>
          </div>
          <div className="study-card tone-red">
            <div className="title-plate">
              <Term
                termKey="performance-interpretability-tradeoff"
                en="Performance vs interpretability"
                zh="效能與可解釋性權衡"
              />
            </div>
            <Cue termKey="performance-interpretability-tradeoff">
              If business or compliance rules require full transparency, a simpler model may be
              required. Those simpler models usually have lower performance. This is a tradeoff
              between those two qualities, not a separate unofficial term.
            </Cue>
          </div>
          <div className="study-card tone-navy">
            <div className="title-plate">
              <Term termKey="rule-based-system" en="Rule-based system" zh="規則式系統" />
            </div>
            <Cue termKey="rule-based-system">
              A non-AI alternative that can be required when full transparency is needed. One simple
              approach is a fixed credit-score threshold that automatically approves a modest loan,
              instead of relying on a model.
            </Cue>
          </div>
          <div className="study-card tone-green">
            <div className="title-plate">
              <Term termKey="deterministic" en="Deterministic" zh="確定性" />
            </div>
            <Cue termKey="deterministic">
              The same input always produces the same output. An application driven by fixed rules
              stays this way unless someone changes the rules. If this property is required, prefer
              a rule-based approach.
            </Cue>
          </div>
          <div className="study-card tone-purple">
            <div className="title-plate">
              <Term termKey="probabilistic" en="Probabilistic" zh="機率性" />
            </div>
            <Cue termKey="probabilistic">
              Machine learning models work this way: they estimate likelihood, can adapt over time,
              and may include randomness. Identical inputs can therefore yield inconsistent results.
            </Cue>
          </div>
        </div>
      </div>
    </article>
  );
}
