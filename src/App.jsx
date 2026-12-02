import { useEffect, useState } from "react";
import Home from "./Home.jsx";
import TaskHub from "./TaskHub.jsx";
import BoardView, { BOARDS } from "./BoardView.jsx";
import {
  DOMAIN_TITLE_EN,
  DOMAIN_TITLE_ZH,
  HOME_ALIASES,
  getTaskByHash,
  getTaskForBoard,
} from "./catalog.js";

function parseHash() {
  const hash = (window.location.hash || "#home").replace(/^#/, "");
  if (HOME_ALIASES.has(hash)) return "home";
  if (getTaskByHash(hash) || BOARDS[hash]) return hash;
  return "home";
}

function navigate(id) {
  window.location.hash = id;
}

export default function App() {
  const [route, setRoute] = useState(parseHash);

  useEffect(() => {
    function onHashChange() {
      setRoute(parseHash());
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const isHome = route === "home";
  const task = getTaskByHash(route);
  const boardMeta = BOARDS[route] || null;
  const boardTask = boardMeta ? getTaskForBoard(route) : null;

  let headerTitle = DOMAIN_TITLE_ZH;
  let headerSub = DOMAIN_TITLE_EN;
  let backTarget = null;
  let mainClass = "main-home";

  if (task) {
    headerTitle = task.titleZh;
    headerSub = task.titleOfficial;
    backTarget = "home";
    mainClass = "main-home";
  } else if (boardMeta) {
    headerTitle = boardMeta.titleZh;
    headerSub = boardMeta.titleEn;
    backTarget = boardTask ? boardTask.hash : "home";
    mainClass = "main-board";
  }

  return (
    <>
      <a className="skip" href="#main">
        跳到主要內容
      </a>
      <header className="app-header">
        {backTarget ? (
          <button type="button" className="back-btn" onClick={() => navigate(backTarget)}>
            返回
          </button>
        ) : null}
        <div>
          <h1>{headerTitle}</h1>
          <p>{headerSub}</p>
        </div>
      </header>
      <main id="main" className={mainClass}>
        {isHome ? (
          <Home onOpen={navigate} />
        ) : task ? (
          <TaskHub task={task} onOpen={navigate} />
        ) : (
          <BoardView key={route} boardId={route} />
        )}
      </main>
      <footer className={isHome || task ? "app-footer" : "app-footer app-footer-wide"}>
        <p>
          這是個人學習輔助，不是 AWS 官方文件。This is a personal study aid, not an official AWS
          document.
        </p>
      </footer>
    </>
  );
}
