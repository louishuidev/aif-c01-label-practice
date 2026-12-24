import Term from "../Term.jsx";
import { useTermContext } from "../TermContext.jsx";
import Cue from "../Cue.jsx";

export const TITLE_ZH = "監控與營運";
export const TITLE_EN = "Monitoring and operations · Task 1.3";
export const TERM_KEYS = [
  "model-monitoring",
  "data-drift",
  "concept-drift",
  "sagemaker-model-monitor",
  "monitoring-baseline",
  "cloudwatch-alarms",
  "mlops",
  "versioning-lineage",
  "sagemaker-pipelines",
  "pipeline-condition-branch",
];

export default function MonitoringMlopsBoard() {
  const { mode } = useTermContext();
  return (
    <article
      className="board"
      id="board-monitoring-mlops"
      data-mode={mode}
      data-title-zh={TITLE_ZH}
      data-title-en={TITLE_EN}
    >
      <h2 className="board-title">Monitoring and operations</h2>
      <p className="board-kicker">監控與 MLOps · Task 1.3 · Domain 1 Review Lesson 5</p>
      <p className="cue-intro">
        When official English terms are covered, read the English description on each card and
        estimate the answer. Descriptions stay visible and do not name that card’s official term.
      </p>

      <div className="diagram">
        <p className="section-label">Why watch production · 為何要監控</p>
        <div className="study-card tone-navy">
          <div className="title-plate">
            <Term termKey="model-monitoring" en="Model monitoring" zh="模型監控" />
          </div>
          <Cue termKey="model-monitoring">
            Capture live inputs, compare them with the training set, apply rules, and raise alerts
            on a schedule, an event, or when a person starts the check. Quality can fall because of
            data issues, model issues, or bias.
          </Cue>
        </div>

        <p className="section-label">Kinds of drift · 漂移類型</p>
        <div className="study-grid lc-tight">
          <div className="study-card tone-amber">
            <div className="title-plate">
              <Term termKey="data-drift" en="Data drift" zh="資料漂移" />
            </div>
            <Cue termKey="data-drift">
              Live input distributions have shifted meaningfully compared with the data used for
              training.
            </Cue>
          </div>
          <div className="study-card tone-red">
            <div className="title-plate">
              <Term termKey="concept-drift" en="Concept drift" zh="概念漂移" />
            </div>
            <Cue termKey="concept-drift">
              Properties of the target variable have changed, so the old mapping from inputs to
              outcomes no longer holds.
            </Cue>
          </div>
        </div>

        <p className="section-label">SageMaker monitoring path · 監控路徑</p>
        <ol className="lc-phases">
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              1
            </span>
            <div className="study-card tone-teal lc-card">
              <div className="title-plate">
                <Term
                  termKey="sagemaker-model-monitor"
                  en="Amazon SageMaker Model Monitor"
                  zh="SageMaker 模型監控"
                />
              </div>
              <Cue termKey="sagemaker-model-monitor">
                Schedules collection from endpoints, checks live data against rules, and shows
                violations in the managed ML studio UI so you can take remedial action.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              2
            </span>
            <div className="study-card tone-blue lc-card">
              <div className="title-plate">
                <Term termKey="monitoring-baseline" en="Monitoring baseline" zh="監控基準" />
              </div>
              <Cue termKey="monitoring-baseline">
                Reference snapshot of training-time data quality that later live samples are
                compared against.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              3
            </span>
            <div className="study-card tone-purple lc-card">
              <div className="title-plate">
                <Term termKey="cloudwatch-alarms" en="Amazon CloudWatch alarms" zh="CloudWatch 警示" />
              </div>
              <Cue termKey="cloudwatch-alarms">
                Monitoring results can land here so you configure alerts that start remediation,
                such as a retraining job.
              </Cue>
            </div>
          </li>
        </ol>

        <p className="section-label">Automation practices · 自動化營運要點</p>
        <div className="study-grid">
          <div className="study-card tone-green">
            <div className="title-plate">
              <Term termKey="mlops" en="MLOps" zh="機器學習營運" />
            </div>
            <Cue termKey="mlops">
              Apply software-engineering habits to ML: automate manual work, test before release,
              respond to incidents automatically, and treat infrastructure as code you can redeploy
              the same way every time. Benefits named in the course include productivity,
              repeatability, reliability, auditability for compliance, and better data and model
              quality.
            </Cue>
          </div>
          <div className="study-card tone-slate">
            <div className="title-plate">
              <Term termKey="versioning-lineage" en="Versioning and lineage" zh="版本與血緣" />
            </div>
            <Cue termKey="versioning-lineage">
              Track every important input and output—including training data—so you can inspect a
              past configuration and show the path from source data to a trained model and its deployment.
            </Cue>
          </div>
        </div>

        <p className="section-label">Orchestration example · 編排範例</p>
        <div className="study-card tone-navy">
          <div className="title-plate">
            <Term
              termKey="sagemaker-pipelines"
              en="Amazon SageMaker Pipelines"
              zh="SageMaker 管線"
            />
          </div>
          <Cue termKey="sagemaker-pipelines">
            Orchestrates managed ML jobs into reproducible workflows. Author with the Python SDK or
            a JSON definition. Building blocks include creating workflows, data processing, training
            jobs, creating models, and registering models. You can run real-time or batch inference
            and track artifact lineage in Studio.
          </Cue>
        </div>
        <div className="study-card tone-amber">
          <div className="title-plate">
            <Term
              termKey="pipeline-condition-branch"
              en="Conditional pipeline branch"
              zh="條件分支管線"
            />
          </div>
          <Cue termKey="pipeline-condition-branch">
            A later step can depend on an earlier result. Course abalone age example: Process →
            Train → Eval → MSECond; the condition can continue to RegisterModel and CreateModel,
            then Transform.
          </Cue>
        </div>
        <ol className="lc-abalone" aria-label="Abalone pipeline step order from the course slide">
          <li>AbaloneProcess</li>
          <li>AbaloneTrain</li>
          <li>AbaloneEval</li>
          <li>AbaloneMSECond</li>
          <li>AbaloneRegisterModel · AbaloneCreateModel</li>
          <li>AbaloneTransform</li>
        </ol>
      </div>
    </article>
  );
}
