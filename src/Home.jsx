import OfficialReference from "./OfficialReference.jsx";
import { PENDING_TASKS, TASKS } from "./catalog.js";

export default function Home({ onOpen }) {
  return (
    <section className="view" id="view-home">
      <p className="lede">
        這是 Louis Hui 的個人練習網頁，用來記憶 AWS Certified AI Practitioner（AIF-C01）Domain 1
        的官方英語術語。內容依 Skill Builder Domain 1 Review 的 Domain → Task Statement → Lesson
        結構整理。介面是繁體中文；考試術語保持官方英語拼寫。你可以用「遮標籤」先隱藏術語，再逐個揭開，做提取練習（retrieval
        practice）。
      </p>
      <ul className="board-list task-list">
        {TASKS.map((task) => (
          <li key={task.id}>
            <button
              type="button"
              className="board-card"
              data-task={task.id}
              onClick={() => onOpen(task.hash)}
            >
              <span className="swatch" aria-hidden="true"></span>
              <span className="card-body">
                <span className="task-meta">{task.titleZh}</span>
                <h2>{task.titleOfficial}</h2>
                <p>{task.blurb}</p>
              </span>
            </button>
          </li>
        ))}
        {PENDING_TASKS.map((task) => (
          <li key={task.id}>
            <div className="board-card is-pending" data-task={task.id} aria-disabled="true">
              <span className="swatch" aria-hidden="true"></span>
              <span className="card-body">
                <span className="task-meta">
                  {task.titleZh}
                  <span className="pending-chip">尚未展開</span>
                </span>
                <h2>{task.titleOfficial}</h2>
                <p>{task.blurb}</p>
              </span>
            </div>
          </li>
        ))}
      </ul>
      <div className="how">
        <h2>使用方法</h2>
        <ol>
          <li>先選一個 Task Statement，再開其中一張練習圖。預設是「逐個揭開」：全部官方英語術語先遮住。</li>
          <li>先嘗試回想術語，再點（或用鍵盤 Enter／空白鍵）揭開核對。</li>
          <li>「顯示全部」會揭開所有標籤；「全部遮住」只遮住、點擊不會揭開，方便先看結構。</li>
          <li>「重新遮住」會再次遮蓋所有術語。與術語一併顯示的短中文提示會被遮蓋，避免直接洩漏答案。</li>
          <li>卡片上的學習描述改為英文。遮住官方術語時，請先讀描述再估答案；描述不會寫出該術語。</li>
          <li>「下一頁」只會在同一個 Task Statement 的練習圖之間移動；最後一頁會返回該任務清單。</li>
          <li>右手邊「官方參考」依 Skill Builder Domain 1 Review 的 Domain → Task Statement → Lesson 結構整理筆記。請登入 Skill Builder 開啟官方課程。</li>
        </ol>
      </div>
      <OfficialReference variant="home" />
    </section>
  );
}
