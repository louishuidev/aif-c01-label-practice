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
        <div className="study-grid">
          <div className="study-card tone-navy">
            <div className="title-plate">
              <Term termKey="supervised" en="Supervised learning" zh="監督式學習" />
            </div>
            <Cue termKey="supervised">
              Features or attributes go in, and labeled target values come out. You train on
              examples where both the inputs and the desired outputs are already known.
            </Cue>
          </div>
          <div className="study-card tone-blue">
            <div className="title-plate">
              <Term termKey="classification" en="Classification" zh="分類" />
            </div>
            <Cue termKey="classification">
              Choose this when the targets are categorical or discrete.
            </Cue>
          </div>
          <div className="study-card tone-teal">
            <div className="title-plate">
              <Term termKey="regression" en="Regression" zh="迴歸" />
            </div>
            <Cue termKey="regression">
              Choose this when the target you want to estimate is mathematically continuous. It
              estimates a dependent value from one or more correlated attributes.
            </Cue>
          </div>
          <div className="study-card tone-green">
            <div className="title-plate">
              <Term termKey="unsupervised" en="Unsupervised learning" zh="非監督式學習" />
            </div>
            <Cue termKey="unsupervised">
              Inputs arrive without labels or target values. The goal is to discover patterns in the
              data, such as groupings.
            </Cue>
          </div>
          <div className="study-card tone-purple">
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
          <div className="study-card tone-amber">
            <div className="title-plate">
              <Term termKey="anomaly-detection" en="Anomaly detection" zh="異常偵測" />
            </div>
            <Cue termKey="anomaly-detection">
              Use this when you are seeking outliers: rare items or events that differ sharply from
              the rest of the data, such as a failed sensor or a medical error.
            </Cue>
          </div>
        </div>

        <p className="section-label">Classification in more detail · 分類細分</p>
        <div className="study-grid two">
          <div className="study-card tone-navy">
            <div className="title-plate">
              <Term termKey="binary-classification" en="Binary classification" zh="二元分類" />
            </div>
            <Cue termKey="binary-classification">
              Puts each item into exactly one of a pair of exclusive categories. Course examples include
              disease versus no disease, and fish versus not-fish.
            </Cue>
          </div>
          <div className="study-card tone-purple">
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
        </div>

        <p className="section-label">Regression in more detail · 迴歸細分</p>
        <div className="study-grid">
          <div className="study-card tone-teal">
            <div className="title-plate">
              <Term termKey="linear-regression" en="Linear regression" zh="線性迴歸" />
            </div>
            <Cue termKey="linear-regression">
              Used when inputs and the output move together along a straight-line relationship.
            </Cue>
          </div>
          <div className="study-card tone-green">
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
          <div className="study-card tone-blue">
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
          <div className="study-card tone-amber">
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
        </div>
      </div>
    </article>
  );
}
