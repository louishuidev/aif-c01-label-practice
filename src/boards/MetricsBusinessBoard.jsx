import Term from "../Term.jsx";
import { useTermContext } from "../TermContext.jsx";
import Cue from "../Cue.jsx";

export const TITLE_ZH = "更多指標與業務價值";
export const TITLE_EN = "More metrics and business value · Task 1.3";
export const TERM_KEYS = [
  "false-positive-rate",
  "true-negative-rate",
  "threshold",
  "roc-curve",
  "auc",
  "mse",
  "rmse",
  "mae",
  "business-metrics",
  "return-on-investment",
  "cost-allocation-tags",
  "aws-cost-explorer",
];

function RocSketch() {
  return (
    <figure className="roc-example">
      <figcaption className="roc-caption">
        Course sketch idea: vertical axis is how often actual positives are found; horizontal axis
        is how often negatives are wrongly called positive. The solid curve is an example with area
        0.93; the dashed diagonal is the random baseline at 0.5.
      </figcaption>
      <svg
        className="roc-svg"
        viewBox="0 0 220 160"
        role="img"
        aria-label="Chart axes with the rate of finding actual positives up the side and the rate of wrongly calling negatives positive along the bottom. A curve bows toward the top-left and is labeled 0.93. A dashed diagonal runs from bottom-left to top-right."
      >
        <line x1="30" y1="140" x2="200" y2="140" stroke="currentColor" strokeWidth="2" />
        <line x1="30" y1="140" x2="30" y2="20" stroke="currentColor" strokeWidth="2" />
        <text x="110" y="155" textAnchor="middle" fontSize="10" fill="currentColor">Wrong-positive share</text>
        <text
          x="12"
          y="80"
          textAnchor="middle"
          fontSize="10"
          fill="currentColor"
          transform="rotate(-90 12 80)"
        >Found-positive share</text>
        <line
          x1="30"
          y1="140"
          x2="200"
          y2="20"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          opacity="0.55"
        />
        <path
          d="M30 140 C 70 120, 90 40, 200 22"
          fill="none"
          stroke="var(--navy, #1e3a5f)"
          strokeWidth="3"
        />
        <text x="150" y="55" fontSize="11" fontWeight="700" fill="var(--navy, #1e3a5f)">
          0.93
        </text>
      </svg>
    </figure>
  );
}

export default function MetricsBusinessBoard() {
  const { mode } = useTermContext();
  return (
    <article
      className="board"
      id="board-metrics-business"
      data-mode={mode}
      data-title-zh={TITLE_ZH}
      data-title-en={TITLE_EN}
    >
      <h2 className="board-title">More metrics and business value</h2>
      <p className="board-kicker">更多指標與業務價值 · Task 1.3 · Domain 1 Review Lesson 7</p>
      <p className="cue-intro">
        When official English terms are covered, read the English description on each card and
        estimate the answer. Descriptions stay visible and do not name that card’s official term.
      </p>

      <div className="diagram">
        <p className="section-label">Rates from the negative class · 陰性相關比率</p>
        <div className="study-grid lc-tight">
          <div className="study-card tone-red">
            <div className="title-plate">
              <Term termKey="false-positive-rate" en="False positive rate" zh="假陽性率" />
            </div>
            <Cue termKey="false-positive-rate">
              Wrong positives divided by (wrong positives + correct negatives). Shows how often
              cases that should stay negative are mislabeled as positive.
            </Cue>
          </div>
          <div className="study-card tone-green">
            <div className="title-plate">
              <Term termKey="true-negative-rate" en="True negative rate" zh="真陰性率" />
            </div>
            <Cue termKey="true-negative-rate">
              Correct negatives divided by (wrong positives + correct negatives). Shows how often
              cases that should stay negative are correctly left negative.
            </Cue>
          </div>
        </div>

        <p className="section-label">Probabilities to decisions · 機率變成決策</p>
        <div className="study-card tone-navy">
          <div className="title-plate">
            <Term termKey="threshold" en="Threshold" zh="決策閾值" />
          </div>
          <Cue termKey="threshold">
            Cutoff that turns a probability into a hard class call. At 0.6, a sample is treated as
            positive when confidence is at least 60%. Raising it usually cuts wrong positives but
            can increase misses.
          </Cue>
        </div>

        <div className="study-grid lc-tight">
          <div className="study-card tone-teal">
            <div className="title-plate">
              <Term termKey="roc-curve" en="ROC curve" zh="ROC 曲線" />
            </div>
            <Cue termKey="roc-curve">
              Plots how often actual positives are found against how often negatives are wrongly
              called positive, while the decision cutoff moves.
            </Cue>
          </div>
          <div className="study-card tone-blue">
            <div className="title-plate">
              <Term termKey="auc" en="AUC" zh="曲線下面積" />
            </div>
            <Cue termKey="auc">
              Summarizes the plot of found positives versus wrongly called positives across all
              cutoffs. 1 is perfect; 0.5 matches a random guess (the diagonal baseline). Course
              example curve is labeled 0.93.
            </Cue>
          </div>
        </div>
        <RocSketch />

        <p className="section-label">Regression error measures · 迴歸誤差</p>
        <ol className="lc-phases">
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              1
            </span>
            <div className="study-card tone-purple lc-card">
              <div className="title-plate">
                <Term termKey="mse" en="MSE" zh="均方誤差" />
              </div>
              <Cue termKey="mse">
                Average of the squared gaps between prediction and actual value.
                Always positive; smaller is better; units are squared.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              2
            </span>
            <div className="study-card tone-amber lc-card">
              <div className="title-plate">
                <Term termKey="rmse" en="RMSE" zh="均方根誤差" />
              </div>
              <Cue termKey="rmse">
                Square root of the average of squared gaps, so units match the target variable and
                are easier to read. Like the squared form, it emphasizes large outliers.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              3
            </span>
            <div className="study-card tone-slate lc-card">
              <div className="title-plate">
                <Term termKey="mae" en="MAE" zh="平均絕對誤差" />
              </div>
              <Cue termKey="mae">
                Averages the absolute gaps instead of squares, so large mistakes
                are not amplified the same way.
              </Cue>
            </div>
          </li>
        </ol>

        <p className="section-label">Value to the business · 業務價值</p>
        <div className="study-grid">
          <div className="study-card tone-green">
            <div className="title-plate">
              <Term termKey="business-metrics" en="Business metrics" zh="業務指標" />
            </div>
            <Cue termKey="business-metrics">
              Quantify value to the organization: cost reduction, growth in users or sales, better
              customer feedback, or any measure tied to the original goal. Also estimate risks and
              the cost of mistakes such as lost sales.
            </Cue>
          </div>
          <div className="study-card tone-navy">
            <div className="title-plate">
              <Term termKey="return-on-investment" en="Return on investment" zh="投資回報" />
            </div>
            <Cue termKey="return-on-investment">
              After go-live, compare actual results with the original goals and compare real
              build-and-run cost with the earlier cost-benefit plan.
            </Cue>
          </div>
          <div className="study-card tone-teal">
            <div className="title-plate">
              <Term
                termKey="cost-allocation-tags"
                en="Cost allocation tags"
                zh="成本分攤標籤"
              />
            </div>
            <Cue termKey="cost-allocation-tags">
              Tags on every pipeline resource (for example a key for the ML project and the project
              name as the value) so spend can be grouped later.
            </Cue>
          </div>
          <div className="study-card tone-blue">
            <div className="title-plate">
              <Term termKey="aws-cost-explorer" en="AWS Cost Explorer" zh="成本瀏覽器" />
            </div>
            <Cue termKey="aws-cost-explorer">
              Filter cost reports by those tags to see what the project actually spent on AWS.
            </Cue>
          </div>
        </div>
      </div>
    </article>
  );
}
