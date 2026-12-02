import Term from "../Term.jsx";
import { useTermContext } from "../TermContext.jsx";
import Cue from "../Cue.jsx";

export const TITLE_ZH = "更多服務、生成式 AI 與自訂機器學習";
export const TITLE_EN = "More services, GenAI, and custom ML · Task 1.2";
export const TERM_KEYS = [
  "amazon-polly",
  "amazon-kendra",
  "amazon-personalize",
  "amazon-translate",
  "amazon-fraud-detector",
  "amazon-bedrock",
  "retrieval-augmented-generation",
  "amazon-sagemaker",
];

export default function GenAiCustomMlBoard() {
  const { mode } = useTermContext();
  return (
    <article
      className="board"
      id="board-genai-custom-ml"
      data-mode={mode}
      data-title-zh={TITLE_ZH}
      data-title-en={TITLE_EN}
    >
      <h2 className="board-title">More services, GenAI, and custom ML</h2>
      <p className="board-kicker">
        更多服務、生成式 AI 與自訂機器學習 · Task 1.2 · Domain 1 Review Lesson 4
      </p>
      <p className="cue-intro">
        When official English terms are covered, read the English description on each card and
        estimate the answer. Descriptions stay visible and do not name that card’s official term.
      </p>

      <div className="diagram">
        <p className="section-label">More pre-trained AI services · 更多預訓練服務</p>
        <div className="study-grid">
          <div className="study-card tone-navy">
            <div className="title-plate">
              <Term termKey="amazon-polly" en="Amazon Polly" zh="文字轉語音" />
            </div>
            <Cue termKey="amazon-polly">
              Converts written words into lifelike spoken audio across many languages, powered by deep
              learning. Typical uses include reading articles aloud, spoken prompts in an
              interactive voice response system, and accessibility for visually impaired customers.
              News organizations have also turned headlines into spoken audio.
            </Cue>
          </div>
          <div className="study-card tone-teal">
            <div className="title-plate">
              <Term termKey="amazon-kendra" en="Amazon Kendra" zh="企業搜尋" />
            </div>
            <Cue termKey="amazon-kendra">
              Machine-learning intelligent search over enterprise systems. Natural language
              processing helps it understand questions asked in ordinary language, not only keyword
              matches.
            </Cue>
          </div>
          <div className="study-card tone-green">
            <div className="title-plate">
              <Term termKey="amazon-personalize" en="Amazon Personalize" zh="個人化推薦" />
            </div>
            <Cue termKey="amazon-personalize">
              Builds personalized recommendations for industries such as retail and
              media/entertainment, for example a “you might also like” section. It can also form
              customer segments for marketing campaigns.
            </Cue>
          </div>
          <div className="study-card tone-blue">
            <div className="title-plate">
              <Term termKey="amazon-translate" en="Amazon Translate" zh="翻譯" />
            </div>
            <Cue termKey="amazon-translate">
              Fluent translation across 75 languages. A neural model uses the full context of the
              source sentence plus the wording already produced, which helps the result stay
              accurate and natural. One use is real-time translation in a chat application.
            </Cue>
          </div>
          <div className="study-card tone-red">
            <div className="title-plate">
              <Term termKey="amazon-fraud-detector" en="Amazon Fraud Detector" zh="詐欺偵測服務" />
            </div>
            <Cue termKey="amazon-fraud-detector">
              Helps identify potentially fraudulent online activity, such as payments or fake
              accounts. It includes pre-trained models covering online payments, new-account signup,
              account-takeover attempts, product reviews, and checkout activity.
            </Cue>
          </div>
        </div>

        <p className="section-label">Generative AI and custom ML · 生成式 AI 與自訂模型</p>
        <div className="study-grid">
          <div className="study-card tone-purple">
            <div className="title-plate">
              <Term termKey="amazon-bedrock" en="Amazon Bedrock" zh="生成式 AI 平台" />
            </div>
            <Cue termKey="amazon-bedrock">
              A fully managed service for building generative AI applications. You choose
              foundation models from Amazon, Meta, and leading startups, and you can customize a
              model with your own training data or a knowledge base. The course demo used Titan
              Image Generator from a prompt.
            </Cue>
          </div>
          <div className="study-card tone-amber">
            <div className="title-plate">
              <Term
                termKey="retrieval-augmented-generation"
                en="Retrieval Augmented Generation (RAG)"
                zh="檢索增強生成"
              />
            </div>
            <Cue termKey="retrieval-augmented-generation">
              The pattern in which a generative model queries an external knowledge system to
              fetch information that sits outside its training data.
            </Cue>
          </div>
          <div className="study-card tone-slate study-card-wide">
            <div className="title-plate">
              <Term termKey="amazon-sagemaker" en="Amazon SageMaker" zh="自訂機器學習平台" />
            </div>
            <Cue termKey="amazon-sagemaker">
              Reach for this service family if the built-in AI APIs are not enough and you need a more
              tailored model or pipeline. It helps you prepare, build, train, and deploy
              high-quality models, including data prep and labeling, training in parallel at scale
              across several instances or GPU clusters, and rolling models out with real-time
              inference endpoints. Pre-trained models can be a starting point that cuts data-prep
              and training cost.
            </Cue>
          </div>
        </div>
      </div>
    </article>
  );
}
