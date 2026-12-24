import Term from "../Term.jsx";
import { useTermContext } from "../TermContext.jsx";
import Cue from "../Cue.jsx";

export const TITLE_ZH = "倉儲、編排與分類指標";
export const TITLE_EN = "Repositories, orchestration, and classification metrics · Task 1.3";
export const TERM_KEYS = [
  "sagemaker-model-registry",
  "aws-step-functions",
  "apache-airflow",
  "amazon-mwaa",
  "confusion-matrix",
  "true-positive",
  "true-negative",
  "false-negative",
  "false-positive",
  "accuracy",
  "imbalanced-dataset",
  "precision",
  "recall",
  "f1-score",
];

function FishMatrixExample() {
  return (
    <figure className="cm-example">
      <figcaption className="cm-caption">
        Worked fish-image example from the course (100 labeled test images). Actual labels across
        the top; predictions down the left. Cell counts match the slide: 25 / 20 / 15 / 40.
      </figcaption>
      <div className="cm-scroll">
        <table className="cm-table">
          <caption className="sr-only">
            Four cells for a fish versus not-fish classifier on 100 test images.
          </caption>
          <thead>
            <tr>
              <th scope="col">Prediction \ Actual</th>
              <th scope="col">Fish</th>
              <th scope="col">Not a fish</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Fish</th>
              <td>
                <strong>25</strong>
                <span className="cm-cell-hint">correct fish</span>
              </td>
              <td>
                <strong>20</strong>
                <span className="cm-cell-hint">said fish, was not</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Not a fish</th>
              <td>
                <strong>15</strong>
                <span className="cm-cell-hint">missed a fish</span>
              </td>
              <td>
                <strong>40</strong>
                <span className="cm-cell-hint">correct not-fish</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="cm-formulas">
        (25 + 40) / 100 = 0.65 · 25 / (25 + 20) = 0.55 · 25 / (25 + 15) = 0.625
      </p>
    </figure>
  );
}

export default function MlopsMetricsBoard() {
  const { mode } = useTermContext();
  return (
    <article
      className="board"
      id="board-mlops-metrics"
      data-mode={mode}
      data-title-zh={TITLE_ZH}
      data-title-en={TITLE_EN}
    >
      <h2 className="board-title">Repositories, orchestration, and classification metrics</h2>
      <p className="board-kicker">倉儲、編排與分類指標 · Task 1.3 · Domain 1 Review Lesson 6</p>
      <p className="cue-intro">
        When official English terms are covered, read the English description on each card and
        estimate the answer. Descriptions stay visible and do not name that card’s official term.
      </p>

      <div className="diagram">
        <p className="section-label">Repositories and orchestration · 倉儲與編排</p>
        <div className="study-grid">
          <div className="study-card tone-navy">
            <div className="title-plate">
              <Term
                termKey="sagemaker-model-registry"
                en="SageMaker Model Registry"
                zh="模型登錄庫"
              />
            </div>
            <Cue termKey="sagemaker-model-registry">
              Central repository for trained models and their history, alongside Feature Store for
              feature definitions.
            </Cue>
          </div>
          <div className="study-card tone-teal">
            <div className="title-plate">
              <Term termKey="aws-step-functions" en="AWS Step Functions" zh="步驟函數" />
            </div>
            <Cue termKey="aws-step-functions">
              Visual drag-and-drop builder for serverless workflows that connect AWS services and
              custom application logic.
            </Cue>
          </div>
          <div className="study-card tone-blue">
            <div className="title-plate">
              <Term termKey="apache-airflow" en="Apache Airflow" zh="工作流引擎" />
            </div>
            <Cue termKey="apache-airflow">
              Open-source tool to author, schedule, and monitor sequences of tasks called workflows,
              usually in Python.
            </Cue>
          </div>
          <div className="study-card tone-purple">
            <div className="title-plate">
              <Term termKey="amazon-mwaa" en="Amazon MWAA" zh="託管 Airflow" />
            </div>
            <Cue termKey="amazon-mwaa">
              A managed way to run the open-source workflow tool written in Python, without
              operating the cluster for scale, availability, and security yourself.
            </Cue>
          </div>
        </div>

        <p className="section-label">Classification scorecard · 分類計分表</p>
        <div className="study-card tone-slate">
          <div className="title-plate">
            <Term termKey="confusion-matrix" en="Confusion matrix" zh="混淆矩陣" />
          </div>
          <Cue termKey="confusion-matrix">
            Table that summarizes classifier results on labeled test data. Actual classes sit across
            the top; predicted classes sit down the left.
          </Cue>
        </div>

        <div className="cm-grid">
          <div className="study-card tone-green">
            <div className="title-plate">
              <Term termKey="true-positive" en="True positive" zh="真陽性" />
            </div>
            <Cue termKey="true-positive">
              Actual positive case, and the model also predicted positive (fish seen, fish
              predicted).
            </Cue>
          </div>
          <div className="study-card tone-teal">
            <div className="title-plate">
              <Term termKey="true-negative" en="True negative" zh="真陰性" />
            </div>
            <Cue termKey="true-negative">
              Actual negative case, and the model also predicted negative (not a fish, predicted not
              a fish).
            </Cue>
          </div>
          <div className="study-card tone-amber">
            <div className="title-plate">
              <Term termKey="false-negative" en="False negative" zh="假陰性" />
            </div>
            <Cue termKey="false-negative">
              Actual positive, but the model predicted negative (a fish was present; the model said
              it was not).
            </Cue>
          </div>
          <div className="study-card tone-red">
            <div className="title-plate">
              <Term termKey="false-positive" en="False positive" zh="假陽性" />
            </div>
            <Cue termKey="false-positive">
              Actual negative, but the model predicted positive (not a fish; the model said it was a
              fish).
            </Cue>
          </div>
        </div>

        <FishMatrixExample />

        <p className="section-label">Derived metrics · 由計分表算出的指標</p>
        <ol className="lc-phases">
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              1
            </span>
            <div className="study-card tone-navy lc-card">
              <div className="title-plate">
                <Term termKey="accuracy" en="Accuracy" zh="準確率" />
              </div>
              <Cue termKey="accuracy">
                Share of all predictions that were correct: (correct positives + correct negatives)
                divided by the total. In the fish example, (25 + 40) / 100 = 0.65. Ranges from 0 to
                1.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              !
            </span>
            <div className="study-card tone-amber lc-card">
              <div className="title-plate">
                <Term termKey="imbalanced-dataset" en="Imbalanced dataset" zh="不平衡資料集" />
              </div>
              <Cue termKey="imbalanced-dataset">
                When one class dominates (for example 90 of 100 images are fish), always predicting
                that majority class can look strong on the simple correct-rate metric even when the
                model is useless on the rare class.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              2
            </span>
            <div className="study-card tone-blue lc-card">
              <div className="title-plate">
                <Term termKey="precision" en="Precision" zh="精確率" />
              </div>
              <Cue termKey="precision">
                Of everything the model called positive, how many truly were: correct positives /
                (correct positives + wrong positives). Fish example: 0.55. Prefer this when false
                alarms are costly (for example labeling a good email as spam).
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              3
            </span>
            <div className="study-card tone-purple lc-card">
              <div className="title-plate">
                <Term termKey="recall" en="Recall" zh="召回率" />
              </div>
              <Cue termKey="recall">
                Of every actual positive, how many the model found: correct positives / (correct
                positives + missed positives). Also called sensitivity or true positive rate. Fish
                example: 0.625. Prefer this when missing a positive is costly (for example missing a
                disease).
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              4
            </span>
            <div className="study-card tone-green lc-card">
              <div className="title-plate">
                <Term termKey="f1-score" en="F1 score" zh="F1 分數" />
              </div>
              <Cue termKey="f1-score">
                Single measure that balances the positive-prediction quality metric and the
                find-all-positives metric when both matter. You cannot maximize those two at once;
                this is the usual compromise.
              </Cue>
            </div>
          </li>
        </ol>
      </div>
    </article>
  );
}
