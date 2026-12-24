import Term from "../Term.jsx";
import { useTermContext } from "../TermContext.jsx";
import Cue from "../Cue.jsx";

export const TITLE_ZH = "訓練、調參與實驗";
export const TITLE_EN = "Training, tuning, and experiments · Task 1.3";
export const TERM_KEYS = [
  "parameters-weights",
  "experiments",
  "hyperparameters",
  "sagemaker-training-job",
  "amazon-ecr",
  "model-artifacts",
  "sagemaker-experiments",
  "automatic-model-tuning",
];

export default function ModelTrainingBoard() {
  const { mode } = useTermContext();
  return (
    <article
      className="board"
      id="board-model-training"
      data-mode={mode}
      data-title-zh={TITLE_ZH}
      data-title-en={TITLE_EN}
    >
      <h2 className="board-title">Training, tuning, and experiments</h2>
      <p className="board-kicker">訓練、調參與實驗 · Task 1.3 · Domain 1 Review Lesson 3</p>
      <p className="cue-intro">
        When official English terms are covered, read the English description on each card and
        estimate the answer. Descriptions stay visible and do not name that card’s official term.
      </p>

      <div className="diagram">
        <p className="section-label">What training adjusts · 訓練在調什麼</p>
        <div className="study-grid lc-tight">
          <div className="study-card tone-navy">
            <div className="title-plate">
              <Term termKey="parameters-weights" en="Parameters / weights" zh="參數／權重" />
            </div>
            <Cue termKey="parameters-weights">
              Internal numbers the algorithm updates each round so predictions move closer to the
              expected output. Training stops after a set number of rounds or when the error change
              falls below a target.
            </Cue>
          </div>
          <div className="study-card tone-purple">
            <div className="title-plate">
              <Term termKey="hyperparameters" en="Hyperparameters" zh="超參數" />
            </div>
            <Cue termKey="hyperparameters">
              External settings chosen before a run—for example how many layers or nodes—that shape
              learning. Good values are found only by trying several combinations.
            </Cue>
          </div>
        </div>

        <p className="section-label">Finding a strong model · 找出較佳模型</p>
        <div className="study-grid">
          <div className="study-card tone-teal">
            <div className="title-plate">
              <Term termKey="experiments" en="Experiments" zh="實驗" />
            </div>
            <Cue termKey="experiments">
              Run many training jobs in parallel with different algorithms and settings so you can
              compare outcomes and keep the strongest option.
            </Cue>
          </div>
          <div className="study-card tone-blue">
            <div className="title-plate">
              <Term
                termKey="sagemaker-experiments"
                en="Amazon SageMaker Experiments"
                zh="SageMaker 實驗管理"
              />
            </div>
            <Cue termKey="sagemaker-experiments">
              Groups related training runs inside the managed ML platform, shows them in a visual
              browser, compares key metrics, and helps you identify the best-performing versions
              among thousands of trials.
            </Cue>
          </div>
          <div className="study-card tone-green">
            <div className="title-plate">
              <Term
                termKey="automatic-model-tuning"
                en="Automatic model tuning"
                zh="自動模型調參"
              />
            </div>
            <Cue termKey="automatic-model-tuning">
              Launches many jobs across ranges you set
              and keeps the combination that scores best on a metric you choose (for a binary
              classifier, that might be area under the curve). Stops when completion criteria are
              met, such as no further gains.
            </Cue>
          </div>
        </div>

        <p className="section-label">Managed training job · 訓練工作怎麼開</p>
        <ol className="lc-phases">
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              1
            </span>
            <div className="study-card tone-slate lc-card">
              <div className="title-plate">
                <Term
                  termKey="sagemaker-training-job"
                  en="SageMaker training job"
                  zh="SageMaker 訓練工作"
                />
              </div>
              <Cue termKey="sagemaker-training-job">
              Runs your training code on a managed fleet of ML compute instances. You supply the S3
              path for examples, the compute shape, an output bucket, the algorithm image path, and
              the external settings the algorithm needs.
            </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              2
            </span>
            <div className="study-card tone-amber lc-card">
              <div className="title-plate">
                <Term termKey="amazon-ecr" en="Amazon ECR" zh="容器映像登錄檔" />
              </div>
              <Cue termKey="amazon-ecr">
                Where SageMaker-provided algorithm and deep-learning images live, or where you
                store a custom training container.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              3
            </span>
            <div className="study-card tone-red lc-card">
              <div className="title-plate">
                <Term termKey="model-artifacts" en="Model artifacts" zh="模型產物" />
              </div>
              <Cue termKey="model-artifacts">
                After the job finishes, SageMaker writes the trained outputs and related files to
                the S3 bucket you named for that purpose.
              </Cue>
            </div>
          </li>
        </ol>
      </div>
    </article>
  );
}
