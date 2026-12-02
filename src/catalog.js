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
];

export const PENDING_TASKS = [
  {
    id: "1.3",
    titleZh: "任務 1.3",
    titleOfficial: "Task Statement 1.3: Describe the ML development lifecycle",
    blurb: "Lessons 1–7 · 尚未展開，練習圖稍後補上。",
  },
];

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
