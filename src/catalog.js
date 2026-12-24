/**
 * Domain 1 practice catalog: parent (Domain 1) and child task hubs.
 * Board components stay in BoardView.jsx; this file is metadata only.
 */

export const DOMAIN_TITLE_ZH = "AIF-C01 標籤練習";
export const DOMAIN_TITLE_EN = "Domain 1 Review";

export const TASKS = [
  {
    id: "1.1",
    hash: "task-1.1",
    titleZh: "任務 1.1",
    titleOfficial: "Task Statement 1.1: Explain basic AI concepts and terminologies",
    blurb: "基本 AI 概念與術語：層級、訓練與推論、擬合，以及資料與學習類型。",
    boards: [
      {
        id: "hierarchy",
        homeTitle: "1. AI hierarchy",
        blurb: "人工智能層級：AI、ML、deep learning、GenAI、LLM、agentic AI",
      },
      {
        id: "train-fit",
        homeTitle: "2. Training, inferencing, and fit",
        blurb: "演算法與模型、訓練與推論、擬合，以及 bias、fairness、computer vision、NLP",
      },
      {
        id: "inferencing",
        homeTitle: "3. Inferencing types",
        blurb: "推論類型：batch、real-time、asynchronous、serverless",
      },
      {
        id: "data-learning",
        homeTitle: "4. Data types and learning types",
        blurb: "資料類型與學習類型：supervised、unsupervised、reinforcement",
      },
    ],
  },
  {
    id: "1.2",
    hash: "task-1.2",
    titleZh: "任務 1.2",
    titleOfficial: "Task Statement 1.2: Identify practical use cases for AI",
    blurb: "實際應用：何時適合用 AI、問題類型，以及 AWS AI 服務與真實案例。",
    boards: [
      {
        id: "ai-fit",
        homeTitle: "1. When AI is a good fit",
        blurb: "何時適合／不適合用 AI：成本、interpretability、deterministic 與 probabilistic",
      },
      {
        id: "ml-problem-types",
        homeTitle: "2. ML problem types",
        blurb: "supervised 與 unsupervised、classification、regression、clustering、anomaly detection",
      },
      {
        id: "pretrained-ai-services",
        homeTitle: "3. Pre-trained AWS AI services",
        blurb: "Amazon Rekognition、Textract、Comprehend、Lex、Transcribe",
      },
      {
        id: "genai-custom-ml",
        homeTitle: "4. More services, GenAI, and custom ML",
        blurb: "Amazon Polly、Kendra、Personalize、Translate、Fraud Detector、Bedrock、RAG、SageMaker",
      },
      {
        id: "real-world-apps",
        homeTitle: "5. Real-world applications",
        blurb: "Mastercard、DoorDash、Laredo Petroleum、Booking.com、Pinterest Lens",
      },
    ],
  },
  {
    id: "1.3",
    hash: "task-1.3",
    titleZh: "任務 1.3",
    titleOfficial: "Task Statement 1.3: Describe the ML development lifecycle",
    blurb: "ML 開發生命週期：管線階段、資料準備、訓練、部署、監控、MLOps 與評估指標。",
    boards: [
      {
        id: "ml-pipeline",
        homeTitle: "1. ML pipeline and how to start",
        blurb: "管線階段、業務目標、託管服務、Bedrock、transfer learning、SageMaker 預訓練模型",
      },
      {
        id: "data-prep",
        homeTitle: "2. Collecting and preparing data",
        blurb: "ETL、標註、EDA、資料分割、Glue、DataBrew、Ground Truth、Canvas、Feature Store",
      },
      {
        id: "model-training",
        homeTitle: "3. Training, tuning, and experiments",
        blurb: "parameters、hyperparameters、training jobs、ECR、Experiments、automatic model tuning",
      },
      {
        id: "model-deployment",
        homeTitle: "4. Deploying for inference",
        blurb: "batch 與 real-time、REST API、容器、SageMaker 四種推論選項",
      },
      {
        id: "monitoring-mlops",
        homeTitle: "5. Monitoring and MLOps",
        blurb: "data drift、concept drift、Model Monitor、MLOps、SageMaker Pipelines",
      },
      {
        id: "mlops-metrics",
        homeTitle: "6. MLOps tools and classification metrics",
        blurb: "Model Registry、Step Functions、MWAA、confusion matrix、accuracy、precision、recall、F1",
      },
      {
        id: "metrics-business",
        homeTitle: "7. More metrics and business value",
        blurb: "FPR、TNR、threshold、ROC、AUC、MSE、RMSE、MAE、ROI、cost allocation tags",
      },
    ],
  },
];

/** No pending Domain 1 tasks once 1.3 is expanded. */
export const PENDING_TASKS = [];

export const HOME_ALIASES = new Set(["home", "domain-1"]);

export function getTaskByHash(hash) {
  return TASKS.find((task) => task.hash === hash) ?? null;
}

export function getTaskForBoard(boardId) {
  return TASKS.find((task) => task.boards.some((board) => board.id === boardId)) ?? null;
}

export function getBoardMeta(boardId) {
  const task = getTaskForBoard(boardId);
  if (!task) return null;
  const board = task.boards.find((item) => item.id === boardId);
  return { task, board };
}
