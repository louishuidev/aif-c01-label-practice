import Term from "../Term.jsx";
import { useTermContext } from "../TermContext.jsx";
import Cue from "../Cue.jsx";

export const TITLE_ZH = "生命週期階段與起步方式";
export const TITLE_EN = "Lifecycle stages and how to start · Task 1.3";
export const TERM_KEYS = [
  "ml-pipeline",
  "business-goal",
  "data-collection-prep",
  "model-training-phase",
  "model-deployment-phase",
  "model-monitoring-phase",
  "ml-lifecycle",
  "hosted-ai-services",
  "amazon-comprehend",
  "amazon-bedrock",
  "transfer-learning",
  "sagemaker-pretrained",
  "sagemaker-jumpstart",
  "train-from-scratch",
];

export default function MlPipelineBoard() {
  const { mode } = useTermContext();
  return (
    <article
      className="board"
      id="board-ml-pipeline"
      data-mode={mode}
      data-title-zh={TITLE_ZH}
      data-title-en={TITLE_EN}
    >
      <h2 className="board-title">Lifecycle stages and how to start</h2>
      <p className="board-kicker">ML 管線與起步方式 · Task 1.3 · Domain 1 Review Lesson 1</p>
      <p className="cue-intro">
        When official English terms are covered, read the English description on each card and
        estimate the answer. Descriptions stay visible and do not name that card’s official term.
      </p>

      <div className="diagram">
        <p className="section-label">What the pipeline is · 管線是什麼</p>
        <div className="study-grid lc-tight">
          <div className="study-card tone-navy">
            <div className="title-plate">
              <Term termKey="ml-pipeline" en="ML pipeline" zh="機器學習管線" />
            </div>
            <Cue termKey="ml-pipeline">
              A series of linked stages that begins with a measurable business aim and ends with a
              model already running in production.
            </Cue>
          </div>
          <div className="study-card tone-teal">
            <div className="title-plate">
              <Term termKey="ml-lifecycle" en="ML lifecycle" zh="機器學習生命週期" />
            </div>
            <Cue termKey="ml-lifecycle">
              Because models are retrained, rechecked against performance and business measures, and
              adjusted for drift or bias, many teams treat those stages as a repeating cycle rather
              than a one-time sequence.
            </Cue>
          </div>
        </div>

        <p className="section-label">Stages in order · 階段順序（由上至下）</p>
        <ol className="lc-phases">
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              1
            </span>
            <div className="study-card tone-navy lc-card">
              <div className="title-plate">
                <Term termKey="business-goal" en="Business goal" zh="業務目標" />
              </div>
              <Cue termKey="business-goal">
                Name the problem to solve, the value you expect, and success criteria you can
                measure. Align stakeholders first; without clear criteria you cannot judge results
                or even decide whether ML is appropriate.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              2
            </span>
            <div className="study-card tone-blue lc-card">
              <div className="title-plate">
                <Term
                  termKey="data-collection-prep"
                  en="Collect and prepare training data"
                  zh="收集與準備訓練資料"
                />
              </div>
              <Cue termKey="data-collection-prep">
                Confirm that enough relevant, high-quality examples exist and are accessible, then
                gather and shape them for learning.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              3
            </span>
            <div className="study-card tone-purple lc-card">
              <div className="title-plate">
                <Term termKey="model-training-phase" en="Train the model" zh="訓練模型" />
              </div>
              <Cue termKey="model-training-phase">
                Teach the system on prepared examples so it can later produce useful predictions on
                new inputs.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              4
            </span>
            <div className="study-card tone-green lc-card">
              <div className="title-plate">
                <Term termKey="model-deployment-phase" en="Deploy the model" zh="部署模型" />
              </div>
              <Cue termKey="model-deployment-phase">
                Make the trained system available so applications or users can request predictions.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              5
            </span>
            <div className="study-card tone-amber lc-card">
              <div className="title-plate">
                <Term termKey="model-monitoring-phase" en="Monitor the model" zh="監控模型" />
              </div>
              <Cue termKey="model-monitoring-phase">
                After go-live, watch live quality, drift, and bias, and retrain or rebuild when
                objectives slip.
              </Cue>
            </div>
          </li>
        </ol>

        <p className="section-label">How to start · 起步路徑（由易到難）</p>
        <ol className="lc-phases lc-ladder">
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              A
            </span>
            <div className="study-card tone-green lc-card">
              <div className="title-plate">
                <Term termKey="hosted-ai-services" en="Hosted AI services" zh="託管式 AI 服務" />
              </div>
              <Cue termKey="hosted-ai-services">
                Fully trained, pay-as-you-go APIs for common use cases. Evaluate these first; many
                let you customize outputs with your own examples.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              ·
            </span>
            <div className="study-card tone-teal lc-card">
              <div className="title-plate">
                <Term termKey="amazon-comprehend" en="Amazon Comprehend" zh="文字理解服務" />
              </div>
              <Cue termKey="amazon-comprehend">
                Example of customization on a hosted NLP API: supply labeled text so the service
                learns your own category set instead of only the defaults.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              B
            </span>
            <div className="study-card tone-blue lc-card">
              <div className="title-plate">
                <Term termKey="amazon-bedrock" en="Amazon Bedrock" zh="基礎模型平台" />
              </div>
              <Cue termKey="amazon-bedrock">
                For generative AI, start from a fully trained foundation model here, then adapt it
                with your own data rather than building weights from zero.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              ·
            </span>
            <div className="study-card tone-purple lc-card">
              <div className="title-plate">
                <Term termKey="transfer-learning" en="Transfer learning" zh="遷移學習" />
              </div>
              <Cue termKey="transfer-learning">
                Fine-tune an already-trained foundation model with your dataset so it fits your
                task without training every weight from scratch.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              C
            </span>
            <div className="study-card tone-slate lc-card">
              <div className="title-plate">
                <Term
                  termKey="sagemaker-pretrained"
                  en="SageMaker pre-trained models"
                  zh="SageMaker 預訓練模型"
                />
              </div>
              <Cue termKey="sagemaker-pretrained">
              Open-source starting points inside the managed ML platform that speed up custom model
              work when a simple hosted API is not enough.
            </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              ·
            </span>
            <div className="study-card tone-blue lc-card">
              <div className="title-plate">
                <Term termKey="sagemaker-jumpstart" en="SageMaker JumpStart" zh="SageMaker 快速起步" />
              </div>
              <Cue termKey="sagemaker-jumpstart">
                A catalog of ready-trained foundation models, plus models aimed at vision or
                language tasks, learned from large public datasets. You can continue training them
                on your own data.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              D
            </span>
            <div className="study-card tone-red lc-card">
              <div className="title-plate">
                <Term termKey="train-from-scratch" en="Train from scratch" zh="由零訓練" />
              </div>
              <Cue termKey="train-from-scratch">
                The hardest and usually most costly path: build and teach a new model without
                starting from a hosted service or an existing trained model. It also carries the most responsibility for security and compliance.
              </Cue>
            </div>
          </li>
        </ol>
      </div>
    </article>
  );
}
