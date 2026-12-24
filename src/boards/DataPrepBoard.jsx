import Term from "../Term.jsx";
import { useTermContext } from "../TermContext.jsx";
import Cue from "../Cue.jsx";

export const TITLE_ZH = "收集與準備資料";
export const TITLE_EN = "Collecting and preparing data · Task 1.3";
export const TERM_KEYS = [
  "data-collection",
  "streaming-vs-batch",
  "etl",
  "labeling",
  "eda",
  "data-wrangling",
  "pii",
  "train-eval-test-split",
  "feature-engineering",
  "aws-glue",
  "glue-data-catalog",
  "glue-crawler",
  "aws-glue-databrew",
  "databrew-recipe",
  "sagemaker-ground-truth",
  "active-learning",
  "amazon-mechanical-turk",
  "sagemaker-canvas",
  "sagemaker-feature-store",
];

export default function DataPrepBoard() {
  const { mode } = useTermContext();
  return (
    <article
      className="board"
      id="board-data-prep"
      data-mode={mode}
      data-title-zh={TITLE_ZH}
      data-title-en={TITLE_EN}
    >
      <h2 className="board-title">Collecting and preparing data</h2>
      <p className="board-kicker">收集與準備資料 · Task 1.3 · Domain 1 Review Lesson 2</p>
      <p className="cue-intro">
        When official English terms are covered, read the English description on each card and
        estimate the answer. Descriptions stay visible and do not name that card’s official term.
      </p>

      <div className="diagram">
        <p className="section-label">Collection and prep steps · 收集與準備步驟</p>
        <ol className="lc-phases">
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              1
            </span>
            <div className="study-card tone-navy lc-card">
              <div className="title-plate">
                <Term termKey="data-collection" en="Data collection" zh="資料收集" />
              </div>
              <Cue termKey="data-collection">
                Decide what examples you need, where they are produced and stored, and set up a
                repeatable intake path because models are retrained often.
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
                  termKey="streaming-vs-batch"
                  en="Streaming vs batch data"
                  zh="串流與批次資料"
                />
              </div>
              <Cue termKey="streaming-vs-batch">
                Know whether inputs arrive continuously or can be loaded in scheduled chunks; that
                choice shapes how you ingest them.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              3
            </span>
            <div className="study-card tone-blue lc-card">
              <div className="title-plate">
                <Term termKey="etl" en="ETL" zh="擷取、轉換、載入" />
              </div>
              <Cue termKey="etl">
                Pull records from one or more sources, reshape them, and place them into a
                central store ready for later stages.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              4
            </span>
            <div className="study-card tone-purple lc-card">
              <div className="title-plate">
                <Term termKey="labeling" en="Labeling" zh="標註" />
              </div>
              <Cue termKey="labeling">
                Mark examples with the correct answers the model should learn. Accurate marks often
                do not exist yet, so this step can take the longest.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              5
            </span>
            <div className="study-card tone-green lc-card">
              <div className="title-plate">
                <Term termKey="eda" en="EDA" zh="探索性資料分析" />
              </div>
              <Cue termKey="eda">
                Exploratory review with charts and summaries so you quickly understand distributions,
                gaps, and odd values before training.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              6
            </span>
            <div className="study-card tone-amber lc-card">
              <div className="title-plate">
                <Term termKey="data-wrangling" en="Data wrangling" zh="資料整理" />
              </div>
              <Cue termKey="data-wrangling">
                Interactive cleanup and shaping—repair or filter missing and anomalous values—so the
                set is ready for model building.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              7
            </span>
            <div className="study-card tone-red lc-card">
              <div className="title-plate">
                <Term termKey="pii" en="PII" zh="個人識別資訊" />
              </div>
              <Cue termKey="pii">
                Details that can identify a person, such as a name or contact data. Mask or drop
                them during preparation.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              8
            </span>
            <div className="study-card tone-slate lc-card">
              <div className="title-plate">
                <Term
                  termKey="train-eval-test-split"
                  en="Train / evaluation / test split"
                  zh="訓練／評估／測試分割"
                />
              </div>
              <Cue termKey="train-eval-test-split">
                A common recommendation is about 80% to teach the model, 10% to judge it while you
                iterate, and 10% for a final check before production.
              </Cue>
            </div>
          </li>
          <li className="lc-phase">
            <span className="lc-step" aria-hidden="true">
              9
            </span>
            <div className="study-card tone-navy lc-card">
              <div className="title-plate">
                <Term termKey="feature-engineering" en="Feature engineering" zh="特徵工程" />
              </div>
              <Cue termKey="feature-engineering">
                Choose, combine, and trim the input columns that actually help lower error, so
                training uses less memory and compute.
              </Cue>
            </div>
          </li>
        </ol>

        <p className="section-label">AWS tools for prep · AWS 資料準備工具</p>
        <div className="pt-tree">
          <div className="pt-group pt-group-labeled">
            <div className="pt-group-head">
              <span className="pt-level">Managed data movement</span>
              <div className="title-plate">
                <Term termKey="aws-glue" en="AWS Glue" zh="託管 ETL 服務" />
              </div>
              <Cue termKey="aws-glue">
                Fully managed extract-transform-load: point it at data on AWS, generate
                transformation code, and use built-in transforms such as dropping duplicates or
                filling gaps. Sources can include databases, warehouses, Amazon MSK, and Amazon
                Kinesis.
              </Cue>
            </div>
            <ul className="pt-children">
              <li className="pt-node">
                <div className="study-card tone-teal pt-card">
                  <div className="title-plate">
                    <Term
                      termKey="glue-data-catalog"
                      en="AWS Glue Data Catalog"
                      zh="Glue 資料目錄"
                    />
                  </div>
                  <Cue termKey="glue-data-catalog">
                    Stores metadata only—location, schema, and runtime metrics—so sources and
                    targets are searchable for jobs. Source rows themselves are not copied here.
                  </Cue>
                </div>
              </li>
              <li className="pt-node">
                <div className="study-card tone-blue pt-card">
                  <div className="title-plate">
                    <Term termKey="glue-crawler" en="Glue crawler" zh="Glue 爬蟲" />
                  </div>
                  <Cue termKey="glue-crawler">
                    Inventories data stores and, with classifiers, infers schema into catalog tables.
                    You can also enter catalog info by hand.
                  </Cue>
                </div>
              </li>
            </ul>
          </div>

          <div className="study-card tone-green">
            <div className="title-plate">
              <Term termKey="aws-glue-databrew" en="AWS Glue DataBrew" zh="視覺化資料準備" />
            </div>
            <Cue termKey="aws-glue-databrew">
              Visual prep without writing code: discover, clean, and normalize with 250+ built-in
              transforms, plus profiling and quality rule sets.
            </Cue>
          </div>
          <div className="study-card tone-amber">
            <div className="title-plate">
              <Term termKey="databrew-recipe" en="DataBrew recipe" zh="DataBrew 配方" />
            </div>
            <Cue termKey="databrew-recipe">
              A saved sequence of visual transform steps you can reuse on other datasets and run on
              a continuing schedule.
            </Cue>
          </div>

          <div className="pt-group" style={{ "--pt-line": "var(--purple)" }}>
            <div className="pt-group-head">
              <span className="pt-level">Building labeled sets</span>
              <div className="title-plate">
                <Term
                  termKey="sagemaker-ground-truth"
                  en="SageMaker Ground Truth"
                  zh="標註資料集服務"
                />
              </div>
              <Cue termKey="sagemaker-ground-truth">
                Helps build high-quality labeled training sets for supervised learning.
              </Cue>
            </div>
            <ul className="pt-children">
              <li className="pt-node">
                <div className="study-card tone-purple pt-card">
                  <div className="title-plate">
                    <Term termKey="active-learning" en="Active learning" zh="主動學習標註" />
                  </div>
                  <Cue termKey="active-learning">
                    A model labels what it can; uncertain examples go to human workers.
                  </Cue>
                </div>
              </li>
              <li className="pt-node">
                <div className="study-card tone-slate pt-card">
                  <div className="title-plate">
                    <Term
                      termKey="amazon-mechanical-turk"
                      en="Amazon Mechanical Turk"
                      zh="群眾外包人力"
                    />
                  </div>
                  <Cue termKey="amazon-mechanical-turk">
                    A large public contractor workforce for human labeling, as an alternative to
                    your own private staff or contractors.
                  </Cue>
                </div>
              </li>
            </ul>
          </div>

          <div className="study-card tone-blue">
            <div className="title-plate">
              <Term termKey="sagemaker-canvas" en="Amazon SageMaker Canvas" zh="視覺化 ML 準備" />
            </div>
            <Cue termKey="sagemaker-canvas">
              Visual interface (with Data Wrangler) to import sources and apply 300+ transforms for
              feature prep without writing code.
            </Cue>
          </div>
          <div className="study-card tone-navy">
            <div className="title-plate">
              <Term
                termKey="sagemaker-feature-store"
                en="Amazon SageMaker Feature Store"
                zh="特徵商店"
              />
            </div>
            <Cue termKey="sagemaker-feature-store">
              Central catalog of reusable input columns and their metadata so teams can discover and
              share them, and pipeline raw data into named groups.
            </Cue>
          </div>
        </div>
      </div>
    </article>
  );
}
