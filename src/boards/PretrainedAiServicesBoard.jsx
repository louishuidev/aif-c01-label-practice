import Term from "../Term.jsx";
import { useTermContext } from "../TermContext.jsx";
import Cue from "../Cue.jsx";

export const TITLE_ZH = "預訓練 AWS AI 服務";
export const TITLE_EN = "Pre-trained AWS AI services · Task 1.2";
export const TERM_KEYS = [
  "amazon-rekognition",
  "amazon-textract",
  "amazon-comprehend",
  "pii",
  "amazon-lex",
  "ivr",
  "amazon-transcribe",
];

export default function PretrainedAiServicesBoard() {
  const { mode } = useTermContext();
  return (
    <article
      className="board"
      id="board-pretrained-ai-services"
      data-mode={mode}
      data-title-zh={TITLE_ZH}
      data-title-en={TITLE_EN}
    >
      <h2 className="board-title">Pre-trained AWS AI services</h2>
      <p className="board-kicker">預訓練 AWS AI 服務 · Task 1.2 · Domain 1 Review Lesson 3</p>
      <p className="cue-intro">
        When official English terms are covered, read the English description on each card and
        estimate the answer. Descriptions stay visible and do not name that card’s official term.
      </p>
      <p className="form-note">
        For many common needs, investigate existing pre-trained AWS AI services (available through
        APIs) before paying to build a custom model.
      </p>

      <div className="diagram">
        <div className="study-grid">
          <div className="study-card tone-navy study-card-wide">
            <div className="title-plate">
              <Term termKey="amazon-rekognition" en="Amazon Rekognition" zh="影像與視訊分析" />
            </div>
            <Cue termKey="amazon-rekognition">
              A pre-trained deep-learning computer-vision API for still images and video, including
              streams. It can match a face to a reference photo such as a badge or license, and work
              from collections of labeled employee faces. It detects and labels objects, which can
              make a library searchable and can trigger security alerts on live video. You can teach
              it custom or proprietary objects from labeled examples, and it can read text such as
              street signs. It can also detect and filter explicit, inappropriate, or violent
              content and flag items for human review. Results include confidence scores.
            </Cue>
          </div>
          <div className="study-card tone-teal">
            <div className="title-plate">
              <Term termKey="amazon-textract" en="Amazon Textract" zh="文件擷取" />
            </div>
            <Cue termKey="amazon-textract">
              Goes beyond optical character recognition: it pulls text, handwriting, forms, and
              tables out of scanned documents.
            </Cue>
          </div>
          <div className="study-card tone-purple">
            <div className="title-plate">
              <Term termKey="amazon-comprehend" en="Amazon Comprehend" zh="文字洞察" />
            </div>
            <Cue termKey="amazon-comprehend">
              A natural language processing service that finds insights and relationships in text,
              including sentiment. The course mentions analyzing comments left on certification
              exams. It is often paired with document-extraction output: text taken from scans can
              be passed here for sentiment analysis.
            </Cue>
          </div>
          <div className="study-card tone-amber">
            <div className="title-plate">
              <Term termKey="pii" en="PII" zh="個人識別資訊" />
            </div>
            <Cue termKey="pii">
              Personally identifiable information such as a name, address, email, phone, or card
              number. The NLP service above is pre-trained to find these entities and returns a
              confidence score. You can set a minimum-confidence threshold so entities above that
              line are removed automatically, for example when preparing spam-detection training
              data.
            </Cue>
          </div>
          <div className="study-card tone-green">
            <div className="title-plate">
              <Term termKey="amazon-lex" en="Amazon Lex" zh="對話介面" />
            </div>
            <Cue termKey="amazon-lex">
              Builds voice and text interfaces for customers, using the same technology that powers
              Alexa. Common uses include chatbots and call-center systems that route callers.
            </Cue>
          </div>
          <div className="study-card tone-blue">
            <div className="title-plate">
              <Term termKey="ivr" en="IVR" zh="互動式語音應答" />
            </div>
            <Cue termKey="ivr">
              Interactive voice response: a phone system that can greet callers and route them,
              often built with the conversational service on this board.
            </Cue>
          </div>
          <div className="study-card tone-slate">
            <div className="title-plate">
              <Term termKey="amazon-transcribe" en="Amazon Transcribe" zh="語音轉文字" />
            </div>
            <Cue termKey="amazon-transcribe">
              Automatic speech recognition across 100+ languages. It works with live or recorded
              audio and video, produces high-quality transcripts for search and analysis, and can
              provide real-time captions.
            </Cue>
          </div>
        </div>
      </div>
    </article>
  );
}
