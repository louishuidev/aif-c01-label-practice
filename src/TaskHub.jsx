import OfficialReference from "./OfficialReference.jsx";

export default function TaskHub({ task, onOpen }) {
  return (
    <section className="view" id={`view-${task.hash}`}>
      <p className="lede">
        {task.titleZh}：{task.titleOfficial}。選一張練習圖，用「遮標籤」練習官方英語術語。
      </p>
      <ul className="board-list">
        {task.boards.map((card) => (
          <li key={card.id}>
            <button
              type="button"
              className="board-card"
              data-board={card.id}
              onClick={() => onOpen(card.id)}
            >
              <span className="swatch" aria-hidden="true"></span>
              <span className="card-body">
                <h2>{card.homeTitle}</h2>
                <p>{card.blurb}</p>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <OfficialReference variant="hub" taskId={task.id} />
    </section>
  );
}
