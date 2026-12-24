import Term from "../Term.jsx";
import { useTermContext } from "../TermContext.jsx";
import Cue from "../Cue.jsx";

export const TITLE_ZH = "機器學習問題類型";
export const TITLE_EN = "ML problem types · Task 1.2";
export const TERM_KEYS = [
  "supervised",
  "classification",
  "regression",
  "unsupervised",
  "clustering",
  "anomaly-detection",
  "binary-classification",
  "multiclass-classification",
  "linear-regression",
  "simple-linear-regression",
  "multiple-linear-regression",
  "logistic-regression",
];

/** Small structural label. Describes the relationship only; never names a hidden term. */
function Rel({ children }) {
  return <p className="pt-rel">{children}</p>;
}

function Level({ children }) {
  return <span className="pt-level">{children}</span>;
}

/**
 * Visual example for one card only: inputs go to one decision and each lands in
 * exactly one of two mutually exclusive boxes. Visible text and the accessible
 * label describe the idea without naming the card's term.
 */
function BinaryExample() {
  return (
    <figure className="bv-example">
      <div
        className="bv-diagram"
        role="img"
        aria-label="Two inputs, a patient's test results and a caught sea animal, each go to one decision. The decision sends each input into exactly one of two exclusive boxes: disease or no disease for the patient, fish or not fish for the sea animal."
      >
        <div className="bv-inputs" aria-hidden="true">
          <div className="bv-input">
            <span className="bv-tag">Input</span>
            <span>Patient test results</span>
          </div>
          <div className="bv-input">
            <span className="bv-tag">Input</span>
            <span>A caught sea animal</span>
          </div>
        </div>
        <div className="bv-join" aria-hidden="true" />
        <div className="bv-decision" aria-hidden="true">One decision</div>
        <div className="bv-split" aria-hidden="true" />
        <div className="bv-boxes" aria-hidden="true">
          <div className="bv-box bv-box-a">
            <span>Disease</span>
            <span>Fish</span>
          </div>
          <span className="bv-or">or</span>
          <div className="bv-box bv-box-b">
            <span>No disease</span>
            <span>Not fish</span>
          </div>
        </div>
        <p className="bv-foot" aria-hidden="true">Each input lands in exactly one box, never both</p>
      </div>
      <figcaption className="bv-caption">
        Visual example: a patient’s test results lead to disease or no disease, and a caught sea
        animal leads to fish or not fish. Each input goes through one decision and lands in exactly
        one of two exclusive categories.
      </figcaption>
    </figure>
  );
}

export default function MlProblemTypesBoard() {
  const { mode } = useTermContext();
  return (
    <article
      className="board"
      id="board-ml-problem-types"
      data-mode={mode}
      data-title-zh={TITLE_ZH}
      data-title-en={TITLE_EN}
    >
      <h2 className="board-title">ML problem types</h2>
      <p className="board-kicker">機器學習問題類型 · Task 1.2 · Domain 1 Review Lesson 2</p>
      <p className="cue-intro">
        When official English terms are covered, read the English description on each card and
        estimate the answer. Descriptions stay visible and do not name that card’s official term.
      </p>

      <div className="diagram">
        <p className="section-label">How to recognize the problem type · 如何判斷問題類型</p>
        <p className="pt-legend">
          Read top to bottom. Each outer box is one learning approach. The cards indented inside a
          box are the problem types that belong to that approach, and cards indented again are
          their finer subtypes.
        </p>

        <div className="pt-tree">
          {/* Parent 1: labeled targets */}
          <section className="pt-group pt-group-labeled" aria-label="Learning approach with labeled targets">
            <header className="pt-group-head">
              <Level>Level 1 · learning approach</Level>
              <div className="title-plate">
                <Term termKey="supervised" en="Supervised learning" zh="監督式學習" />
              </div>
              <Cue termKey="supervised">
                Features or attributes go in, and labeled target values come out. You train on
                examples where both the inputs and the desired outputs are already known.
              </Cue>
            </header>

            <Rel>Two problem types inside, chosen by what the target values look like</Rel>
            <ul className="pt-children">
              <li className="pt-node">
                <div className="study-card tone-blue pt-card">
                  <Level>Level 2 · problem type · targets are categories</Level>
                  <div className="title-plate">
                    <Term termKey="classification" en="Classification" zh="分類" />
                  </div>
                  <Cue termKey="classification">
                    Choose this when the targets are categorical or discrete.
                  </Cue>

                  <Rel>Further split by how many categories there are</Rel>
                  <ul className="pt-children pt-pair">
                    <li className="pt-node">
                      <div className="study-card tone-navy pt-card">
                        <Level>Level 3 · subtype</Level>
                        <div className="title-plate">
                          <Term termKey="binary-classification" en="Binary classification" zh="二元分類" />
                        </div>
                        <Cue termKey="binary-classification">
                          Puts each item into exactly one of a pair of exclusive categories. Course examples include
                          disease versus no disease, and fish versus not-fish.
                        </Cue>
                        <BinaryExample />
                      </div>
                    </li>
                    <li className="pt-node">
                      <div className="study-card tone-purple pt-card">
                        <Level>Level 3 · subtype</Level>
                        <div className="title-plate">
                          <Term
                            termKey="multiclass-classification"
                            en="Multiclass classification"
                            zh="多類別分類"
                          />
                        </div>
                        <Cue termKey="multiclass-classification">
                          Picks one label from a set of already defined categories, for example the topic of a
                          document, or several categories of sea creature.
                        </Cue>
                      </div>
                    </li>
                  </ul>
                </div>
              </li>

              <li className="pt-node">
                <div className="study-card tone-teal pt-card">
                  <Level>Level 2 · problem type · targets are continuous numbers</Level>
                  <div className="title-plate">
                    <Term termKey="regression" en="Regression" zh="迴歸" />
                  </div>
                  <Cue termKey="regression">
                    Choose this when the target you want to estimate is mathematically continuous. It
                    estimates a dependent value from one or more correlated attributes.
                  </Cue>

                  <Rel>Two methods sit side by side here</Rel>
                  <ul className="pt-children pt-reg-split">
                    <li className="pt-node">
                      <div className="pt-subgroup">
                        <div className="study-card tone-green pt-card pt-card-plain">
                          <Level>Level 3 · method</Level>
                          <div className="title-plate">
                            <Term termKey="linear-regression" en="Linear regression" zh="線性迴歸" />
                          </div>
                          <Cue termKey="linear-regression">
                            Used when inputs and the output move together along a straight-line relationship.
                          </Cue>
                        </div>

                        <Rel>Further split by how many independent variables are used</Rel>
                        <ul className="pt-children">
                          <li className="pt-node">
                            <div className="study-card tone-green pt-card">
                              <Level>Level 4 · subtype</Level>
                              <div className="title-plate">
                                <Term
                                  termKey="simple-linear-regression"
                                  en="Simple linear regression"
                                  zh="簡單線性迴歸"
                                />
                              </div>
                              <Cue termKey="simple-linear-regression">
                                Depends on just one independent variable, for example using weight to estimate height.
                              </Cue>
                            </div>
                          </li>
                          <li className="pt-node">
                            <div className="study-card tone-blue pt-card">
                              <Level>Level 4 · subtype</Level>
                              <div className="title-plate">
                                <Term
                                  termKey="multiple-linear-regression"
                                  en="Multiple linear regression"
                                  zh="多元線性迴歸"
                                />
                              </div>
                              <Cue termKey="multiple-linear-regression">
                                Uses several independent variables, for example weight and age, or estimating a house
                                price from bathrooms, bedrooms, and square footage.
                              </Cue>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </li>

                    <li className="pt-node">
                      <div className="study-card tone-amber pt-card">
                        <Level>Level 3 · method</Level>
                        <div className="title-plate">
                          <Term termKey="logistic-regression" en="Logistic regression" zh="邏輯迴歸" />
                        </div>
                        <Cue termKey="logistic-regression">
                          Measures the probability of an event, with an output between 0 and 1. It uses
                          logarithmic functions and can take one or more independent variables. Examples include
                          heart-disease risk from BMI, smoking, and genetics, and fraud versus not-fraud
                          transactions when labeled examples of both outcomes are already available. This method and
                          ordinary linear methods both need plenty of labeled examples before predictions become accurate.
                        </Cue>
                      </div>
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </section>

          {/* Parent 2: no labels */}
          <section className="pt-group pt-group-unlabeled" aria-label="Learning approach without labels or targets">
            <header className="pt-group-head">
              <Level>Level 1 · learning approach</Level>
              <div className="title-plate">
                <Term termKey="unsupervised" en="Unsupervised learning" zh="非監督式學習" />
              </div>
              <Cue termKey="unsupervised">
                Inputs arrive without labels or target values. The goal is to discover patterns in the
                data, such as groupings.
              </Cue>
            </header>

            <Rel>Two problem types inside, chosen by what you want to find</Rel>
            <ul className="pt-children pt-pair">
              <li className="pt-node">
                <div className="study-card tone-purple pt-card">
                  <Level>Level 2 · problem type · find groups</Level>
                  <div className="title-plate">
                    <Term termKey="clustering" en="Clustering" zh="分群" />
                  </div>
                  <Cue termKey="clustering">
                    Use this when you need discrete groups. Objects are placed so that members of a group
                    are similar to each other and different from other groups. You choose the features, a
                    distance function, and how many groups to form. A common example is grouping
                    customers from purchase records or browsing and click paths.
                  </Cue>
                </div>
              </li>
              <li className="pt-node">
                <div className="study-card tone-amber pt-card">
                  <Level>Level 2 · problem type · find outliers</Level>
                  <div className="title-plate">
                    <Term termKey="anomaly-detection" en="Anomaly detection" zh="異常偵測" />
                  </div>
                  <Cue termKey="anomaly-detection">
                    Use this when you are seeking outliers: rare items or events that differ sharply from
                    the rest of the data, such as a failed sensor or a medical error.
                  </Cue>
                </div>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
