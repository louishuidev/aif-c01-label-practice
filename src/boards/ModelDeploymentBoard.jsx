import Term from "../Term.jsx";
import { useTermContext } from "../TermContext.jsx";
import Cue from "../Cue.jsx";

export const TITLE_ZH = "部署以供推論";
export const TITLE_EN = "Deploying for inference · Task 1.3";
export const TERM_KEYS = [
  "batch-inference",
  "realtime-inference",
  "rest-api",
  "api-gateway-lambda",
  "docker-container",
  "self-managed-compute",
  "sagemaker-hosted-endpoints",
  "inference-recommender",
  "batch-transform",
  "asynchronous-inference",
  "serverless-inference",
  "sagemaker-realtime",
];

export default function ModelDeploymentBoard() {
  const { mode } = useTermContext();
  return (
    <article
      className="board"
      id="board-model-deployment"
      data-mode={mode}
      data-title-zh={TITLE_ZH}
      data-title-en={TITLE_EN}
    >
      <h2 className="board-title">Deploying for inference</h2>
      <p className="board-kicker">部署以供推論 · Task 1.3 · Domain 1 Review Lesson 4</p>
      <p className="cue-intro">
        When official English terms are covered, read the English description on each card and
        estimate the answer. Descriptions stay visible and do not name that card’s official term.
      </p>

      <div className="diagram">
        <p className="section-label">First choice · 先選延遲與成本</p>
        <div className="study-grid lc-tight">
          <div className="study-card tone-navy">
            <div className="title-plate">
              <Term termKey="batch-inference" en="Batch inference" zh="批次推論" />
            </div>
            <Cue termKey="batch-inference">
              Score a large pile of inputs when waiting is fine—for example an overnight job on the
              previous day’s sales. Compute runs only for that window, so cost tends to be lower.
            </Cue>
          </div>
          <div className="study-card tone-teal">
            <div className="title-plate">
              <Term termKey="realtime-inference" en="Real-time inference" zh="即時推論" />
            </div>
            <Cue termKey="realtime-inference">
              Answer each request immediately, as interactive generative AI usually needs.
            </Cue>
          </div>
        </div>

        <p className="section-label">How clients call the model · 客戶端怎樣呼叫</p>
        <div className="study-grid">
          <div className="study-card tone-blue">
            <div className="title-plate">
              <Term termKey="rest-api" en="REST API" zh="REST 應用程式介面" />
            </div>
            <Cue termKey="rest-api">
              A set of actions over HTTP. A client can send a POST with input data to an endpoint;
              the response carries the model output.
            </Cue>
          </div>
          <div className="study-card tone-purple">
            <div className="title-plate">
              <Term
                termKey="api-gateway-lambda"
                en="API Gateway + Lambda"
                zh="API Gateway 與 Lambda"
              />
            </div>
            <Cue termKey="api-gateway-lambda">
              Course pattern: an HTTP front door faces clients and forwards each request to a
              short-lived function that runs the model.
            </Cue>
          </div>
          <div className="study-card tone-green">
            <div className="title-plate">
              <Term termKey="docker-container" en="Docker container" zh="Docker 容器" />
            </div>
            <Cue termKey="docker-container">
              Usual packaging for inference code plus model files. Runs anywhere the matching
              runtime is installed.
            </Cue>
          </div>
          <div className="study-card tone-amber">
            <div className="title-plate">
              <Term
                termKey="self-managed-compute"
                en="Self-managed container hosts"
                zh="自行管理的容器主機"
              />
            </div>
            <Cue termKey="self-managed-compute">
              On AWS you might run containers on AWS Batch, Amazon ECS, Amazon EKS, AWS Lambda, or
              Amazon EC2. Those paths often mean you handle the endpoint, updates, scaling,
              networking, and security yourself.
            </Cue>
          </div>
        </div>

        <p className="section-label">Managed hosting on SageMaker · SageMaker 託管</p>
        <div className="study-grid lc-tight">
          <div className="study-card tone-slate">
            <div className="title-plate">
              <Term
                termKey="sagemaker-hosted-endpoints"
                en="SageMaker hosted endpoints"
                zh="SageMaker 託管端點"
              />
            </div>
            <Cue termKey="sagemaker-hosted-endpoints">
              Point the managed ML service at model files in S3 and an image in Amazon ECR, choose
              an inference option, and it creates a fully managed endpoint for you.
            </Cue>
          </div>
          <div className="study-card tone-red">
            <div className="title-plate">
              <Term
                termKey="inference-recommender"
                en="Inference recommender"
                zh="推論建議工具"
              />
            </div>
            <Cue termKey="inference-recommender">
              Built-in helper that tries different instance shapes against your model so you can
              choose a strong hosting fit.
            </Cue>
          </div>
        </div>

        <p className="section-label">Four SageMaker inference options · 四種選項（各讀一張）</p>
        <ol className="lc-phases">
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              1
            </span>
            <div className="study-card tone-navy lc-card">
              <div className="title-plate">
                <Term termKey="batch-transform" en="Batch transform" zh="批次轉換" />
              </div>
              <Cue termKey="batch-transform">
                Offline scoring for large datasets (even gigabytes) when a persistent endpoint is not
                required and waiting is acceptable.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              2
            </span>
            <div className="study-card tone-teal lc-card">
              <div className="title-plate">
                <Term
                  termKey="asynchronous-inference"
                  en="Asynchronous inference"
                  zh="非同步推論"
                />
              </div>
              <Cue termKey="asynchronous-inference">
                Queue requests with large payloads and longer processing. The endpoint can scale to
                zero when idle so you are not charged for empty periods.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              3
            </span>
            <div className="study-card tone-blue lc-card">
              <div className="title-plate">
                <Term termKey="serverless-inference" en="Serverless inference" zh="無伺服器推論" />
              </div>
              <Cue termKey="serverless-inference">
                Serve requests in real time without provisioning instances yourself. Runs on Lambda;
                you pay when functions run or are pre-provisioned—useful when traffic has quiet
                gaps.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              4
            </span>
            <div className="study-card tone-purple lc-card">
              <div className="title-plate">
                <Term
                  termKey="sagemaker-realtime"
                  en="Real-time inference (SageMaker)"
                  zh="SageMaker 即時推論"
                />
              </div>
              <Cue termKey="sagemaker-realtime">
                Persistent, fully managed REST endpoint for sustained interactive traffic. ML
                instances stay ready and can sit in an auto scaling group.
              </Cue>
            </div>
          </li>
        </ol>
      </div>
    </article>
  );
}
