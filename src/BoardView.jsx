import { useMemo, useState } from "react";
import { TermContext } from "./TermContext.jsx";
import OfficialReference from "./OfficialReference.jsx";
import { getTaskForBoard } from "./catalog.js";
import HierarchyBoard, {
  TERM_KEYS as HIERARCHY_KEYS,
  TITLE_EN as HIERARCHY_EN,
  TITLE_ZH as HIERARCHY_ZH,
} from "./boards/HierarchyBoard.jsx";
import TrainFitBoard, {
  TERM_KEYS as TRAIN_KEYS,
  TITLE_EN as TRAIN_EN,
  TITLE_ZH as TRAIN_ZH,
} from "./boards/TrainFitBoard.jsx";
import InferencingBoard, {
  TERM_KEYS as INFER_KEYS,
  TITLE_EN as INFER_EN,
  TITLE_ZH as INFER_ZH,
} from "./boards/InferencingBoard.jsx";
import DataLearningBoard, {
  TERM_KEYS as DATA_KEYS,
  TITLE_EN as DATA_EN,
  TITLE_ZH as DATA_ZH,
} from "./boards/DataLearningBoard.jsx";
import AiFitBoard, {
  TERM_KEYS as AI_FIT_KEYS,
  TITLE_EN as AI_FIT_EN,
  TITLE_ZH as AI_FIT_ZH,
} from "./boards/AiFitBoard.jsx";
import MlProblemTypesBoard, {
  TERM_KEYS as PROBLEM_KEYS,
  TITLE_EN as PROBLEM_EN,
  TITLE_ZH as PROBLEM_ZH,
} from "./boards/MlProblemTypesBoard.jsx";
import PretrainedAiServicesBoard, {
  TERM_KEYS as PRETRAINED_KEYS,
  TITLE_EN as PRETRAINED_EN,
  TITLE_ZH as PRETRAINED_ZH,
} from "./boards/PretrainedAiServicesBoard.jsx";
import GenAiCustomMlBoard, {
  TERM_KEYS as GENAI_KEYS,
  TITLE_EN as GENAI_EN,
  TITLE_ZH as GENAI_ZH,
} from "./boards/GenAiCustomMlBoard.jsx";
import RealWorldAppsBoard, {
  TERM_KEYS as REAL_WORLD_KEYS,
  TITLE_EN as REAL_WORLD_EN,
  TITLE_ZH as REAL_WORLD_ZH,
} from "./boards/RealWorldAppsBoard.jsx";
import MlPipelineBoard, {
  TERM_KEYS as ML_PIPELINE_KEYS,
  TITLE_EN as ML_PIPELINE_EN,
  TITLE_ZH as ML_PIPELINE_ZH,
} from "./boards/MlPipelineBoard.jsx";
import DataPrepBoard, {
  TERM_KEYS as DATA_PREP_KEYS,
  TITLE_EN as DATA_PREP_EN,
  TITLE_ZH as DATA_PREP_ZH,
} from "./boards/DataPrepBoard.jsx";
import ModelTrainingBoard, {
  TERM_KEYS as MODEL_TRAINING_KEYS,
  TITLE_EN as MODEL_TRAINING_EN,
  TITLE_ZH as MODEL_TRAINING_ZH,
} from "./boards/ModelTrainingBoard.jsx";
import ModelDeploymentBoard, {
  TERM_KEYS as MODEL_DEPLOY_KEYS,
  TITLE_EN as MODEL_DEPLOY_EN,
  TITLE_ZH as MODEL_DEPLOY_ZH,
} from "./boards/ModelDeploymentBoard.jsx";
import MonitoringMlopsBoard, {
  TERM_KEYS as MONITOR_KEYS,
  TITLE_EN as MONITOR_EN,
  TITLE_ZH as MONITOR_ZH,
} from "./boards/MonitoringMlopsBoard.jsx";
import MlopsMetricsBoard, {
  TERM_KEYS as MLOPS_METRICS_KEYS,
  TITLE_EN as MLOPS_METRICS_EN,
  TITLE_ZH as MLOPS_METRICS_ZH,
} from "./boards/MlopsMetricsBoard.jsx";
import MetricsBusinessBoard, {
  TERM_KEYS as METRICS_BIZ_KEYS,
  TITLE_EN as METRICS_BIZ_EN,
  TITLE_ZH as METRICS_BIZ_ZH,
} from "./boards/MetricsBusinessBoard.jsx";

export const BOARDS = {
  hierarchy: {
    Component: HierarchyBoard,
    termKeys: HIERARCHY_KEYS,
    titleZh: HIERARCHY_ZH,
    titleEn: HIERARCHY_EN,
  },
  "train-fit": {
    Component: TrainFitBoard,
    termKeys: TRAIN_KEYS,
    titleZh: TRAIN_ZH,
    titleEn: TRAIN_EN,
  },
  inferencing: {
    Component: InferencingBoard,
    termKeys: INFER_KEYS,
    titleZh: INFER_ZH,
    titleEn: INFER_EN,
  },
  "data-learning": {
    Component: DataLearningBoard,
    termKeys: DATA_KEYS,
    titleZh: DATA_ZH,
    titleEn: DATA_EN,
  },
  "ai-fit": {
    Component: AiFitBoard,
    termKeys: AI_FIT_KEYS,
    titleZh: AI_FIT_ZH,
    titleEn: AI_FIT_EN,
  },
  "ml-problem-types": {
    Component: MlProblemTypesBoard,
    termKeys: PROBLEM_KEYS,
    titleZh: PROBLEM_ZH,
    titleEn: PROBLEM_EN,
  },
  "pretrained-ai-services": {
    Component: PretrainedAiServicesBoard,
    termKeys: PRETRAINED_KEYS,
    titleZh: PRETRAINED_ZH,
    titleEn: PRETRAINED_EN,
  },
  "genai-custom-ml": {
    Component: GenAiCustomMlBoard,
    termKeys: GENAI_KEYS,
    titleZh: GENAI_ZH,
    titleEn: GENAI_EN,
  },
  "real-world-apps": {
    Component: RealWorldAppsBoard,
    termKeys: REAL_WORLD_KEYS,
    titleZh: REAL_WORLD_ZH,
    titleEn: REAL_WORLD_EN,
  },
  "ml-pipeline": {
    Component: MlPipelineBoard,
    termKeys: ML_PIPELINE_KEYS,
    titleZh: ML_PIPELINE_ZH,
    titleEn: ML_PIPELINE_EN,
  },
  "data-prep": {
    Component: DataPrepBoard,
    termKeys: DATA_PREP_KEYS,
    titleZh: DATA_PREP_ZH,
    titleEn: DATA_PREP_EN,
  },
  "model-training": {
    Component: ModelTrainingBoard,
    termKeys: MODEL_TRAINING_KEYS,
    titleZh: MODEL_TRAINING_ZH,
    titleEn: MODEL_TRAINING_EN,
  },
  "model-deployment": {
    Component: ModelDeploymentBoard,
    termKeys: MODEL_DEPLOY_KEYS,
    titleZh: MODEL_DEPLOY_ZH,
    titleEn: MODEL_DEPLOY_EN,
  },
  "monitoring-mlops": {
    Component: MonitoringMlopsBoard,
    termKeys: MONITOR_KEYS,
    titleZh: MONITOR_ZH,
    titleEn: MONITOR_EN,
  },
  "mlops-metrics": {
    Component: MlopsMetricsBoard,
    termKeys: MLOPS_METRICS_KEYS,
    titleZh: MLOPS_METRICS_ZH,
    titleEn: MLOPS_METRICS_EN,
  },
  "metrics-business": {
    Component: MetricsBusinessBoard,
    termKeys: METRICS_BIZ_KEYS,
    titleZh: METRICS_BIZ_ZH,
    titleEn: METRICS_BIZ_EN,
  },
};

const MODES = [
  { id: "show", label: "顯示全部" },
  { id: "hide", label: "全部遮住" },
  { id: "reveal", label: "逐個揭開" },
];

function hiddenForMode(mode, termKeys, resetCovers, previous) {
  if (mode === "show") return new Set();
  if (mode === "hide") return new Set(termKeys);
  if (resetCovers) return new Set(termKeys);
  return previous ?? new Set(termKeys);
}

export default function BoardView({ boardId }) {
  const meta = BOARDS[boardId];
  const termKeys = meta.termKeys;
  const Board = meta.Component;
  const [mode, setMode] = useState("reveal");
  const [hidden, setHidden] = useState(() => new Set(termKeys));

  function applyMode(nextMode, resetCovers) {
    setMode(nextMode);
    setHidden((prev) => hiddenForMode(nextMode, termKeys, resetCovers, prev));
  }

  function reveal(termKey) {
    setHidden((prev) => {
      if (!prev.has(termKey)) return prev;
      const next = new Set(prev);
      next.delete(termKey);
      return next;
    });
  }

  function onReset() {
    if (mode === "show") applyMode("reveal", true);
    else applyMode(mode, true);
  }

  const contextValue = useMemo(
    () => ({ mode, hidden, reveal }),
    [mode, hidden]
  );

  let countText;
  if (mode === "reveal") {
    countText = (
      <>
        尚餘 <strong>{hidden.size}</strong> / {termKeys.length} 個術語未揭開
      </>
    );
  } else if (mode === "hide") {
    countText = `全部 ${termKeys.length} 個術語已遮住（此模式點擊不會揭開）`;
  } else {
    countText = `已顯示全部 ${termKeys.length} 個官方術語`;
  }

  return (
    <section className="view" id="view-board">
      <div className="practice-layout">
      <div className="practice-main">
      <div className="toolbar" role="group" aria-label="練習模式">
        <div className="modes">
          {MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              data-mode={item.id}
              aria-pressed={mode === item.id ? "true" : "false"}
              onClick={() => applyMode(item.id, item.id !== "show")}
            >
              {item.label}
            </button>
          ))}
        </div>
        <button type="button" className="reset-btn" onClick={onReset}>
          重新遮住
        </button>
        <p className="count" aria-live="polite">
          {countText}
        </p>
      </div>
      <TermContext.Provider value={contextValue}>
        <div
          id="board-root"
          onClick={(event) => {
            // Board background clicks must never reset or uncover terms.
            // Only Term's own control reveals a label (and only in reveal mode).
            event.stopPropagation();
          }}
        >
          <Board />
        </div>
      </TermContext.Provider>
      <BoardPager boardId={boardId} />
      </div>
      <OfficialReference boardId={boardId} />
      </div>
    </section>
  );
}

function BoardPager({ boardId }) {
  const task = getTaskForBoard(boardId);
  const order = task ? task.boards : [];
  const index = order.findIndex((item) => item.id === boardId);
  const next = index >= 0 && index < order.length - 1 ? order[index + 1] : null;

  function go(hash) {
    window.location.hash = hash;
  }

  if (next) {
    return (
      <nav className="board-pager" aria-label="練習頁面導覽">
        <button type="button" className="pager-next" onClick={() => go(next.id)}>
          <span className="pager-label">下一頁</span>
          <span className="pager-target">{next.homeTitle}</span>
        </button>
      </nav>
    );
  }

  const hubHash = task ? task.hash : "home";
  const hubLabel = task ? `返回${task.titleZh}` : "返回首頁";

  return (
    <nav className="board-pager" aria-label="練習頁面導覽">
      <button type="button" className="pager-home" onClick={() => go(hubHash)}>
        <span className="pager-label">{hubLabel}</span>
        {task ? <span className="pager-target-dark">{task.titleOfficial}</span> : null}
      </button>
    </nav>
  );
}
