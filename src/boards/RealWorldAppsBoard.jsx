import Term from "../Term.jsx";
import { useTermContext } from "../TermContext.jsx";
import Cue from "../Cue.jsx";

export const TITLE_ZH = "真實世界應用";
export const TITLE_EN = "Real-world applications · Task 1.2";
export const TERM_KEYS = [
  "mastercard",
  "doordash",
  "laredo-petroleum",
  "booking-com",
  "ai-trip-planner",
  "pinterest-lens",
];

export default function RealWorldAppsBoard() {
  const { mode } = useTermContext();
  return (
    <article
      className="board"
      id="board-real-world-apps"
      data-mode={mode}
      data-title-zh={TITLE_ZH}
      data-title-en={TITLE_EN}
    >
      <h2 className="board-title">Real-world applications</h2>
      <p className="board-kicker">真實世界應用 · Task 1.2 · Domain 1 Review Lesson 5</p>
      <p className="cue-intro">
        When official English terms are covered, read the English description on each card and
        estimate the answer. Descriptions stay visible and do not name that card’s official term.
      </p>

      <div className="diagram">
        <div className="study-grid">
          <div className="study-card tone-navy study-card-wide">
            <div className="title-plate">
              <Term termKey="mastercard" en="Mastercard" zh="信用卡網絡" />
            </div>
            <Cue termKey="mastercard">
              Each payment that crosses this card network is scored for fraud probability with AI.
              A model trained with Amazon SageMaker tripled the number of detected fraudulent
              transactions and cut false positives tenfold. The company later added generative AI in 2024
              and reported about a 20% average improvement. A large language model is
              prompted with the customer’s transaction history and factors in whether the business
              is a place that customer would likely go.
            </Cue>
          </div>
          <div className="study-card tone-teal">
            <div className="title-plate">
              <Term termKey="doordash" en="DoorDash" zh="外送平台" />
            </div>
            <Cue termKey="doordash">
              Replaced a touch-tone phone menu — customers often pressed 0 to reach a person —
              with Amazon Lex natural language processing so callers can speak. The course reports a
              better experience, shorter holds, and more self-service.
            </Cue>
          </div>
          <div className="study-card tone-green study-card-wide">
            <div className="title-plate">
              <Term termKey="laredo-petroleum" en="Laredo Petroleum" zh="能源公司" />
            </div>
            <Cue termKey="laredo-petroleum">
              Operates 1,300+ wells in west Texas with pressure, temperature, and flow sensors.
              Streaming data on AWS plus Amazon SageMaker models support real-time monitoring so
              operations teams know where to maintain equipment and can avoid issues. That
              monitoring also helps limit flaring and venting of natural gas. Additional models
              detect leaks in storage tanks and lines.
            </Cue>
          </div>
          <div className="study-card tone-blue">
            <div className="title-plate">
              <Term termKey="booking-com" en="Booking.com" zh="旅遊平台" />
            </div>
            <Cue termKey="booking-com">
              A travel marketplace that uses Amazon SageMaker models to recommend bookings. The
              course describes a very large catalog and data estate behind those recommendations.
            </Cue>
          </div>
          <div className="study-card tone-purple">
            <div className="title-plate">
              <Term termKey="ai-trip-planner" en="AI Trip Planner" zh="行程規劃應用" />
            </div>
            <Cue termKey="ai-trip-planner">
              A travel-marketplace app that talks with customers in natural language using
              generative AI. Once it understands the request, it invokes the recommendation
              API and then pulls customer reviews before answering. This is an example of Retrieval Augmented
              Generation (RAG), which helps keep generative answers more accurate and current.
            </Cue>
          </div>
          <div className="study-card tone-amber study-card-wide">
            <div className="title-plate">
              <Term termKey="pinterest-lens" en="Pinterest Lens" zh="視覺搜尋功能" />
            </div>
            <Cue termKey="pinterest-lens">
              A shopper photographs an object and then sees similar items for sale, linked to
              product catalogs. A large collection of labeled product images is kept in Amazon S3,
              and the model is retrained often. Labels are created with Amazon Mechanical Turk and
              SageMaker Ground Truth.
            </Cue>
          </div>
        </div>
      </div>
    </article>
  );
}
