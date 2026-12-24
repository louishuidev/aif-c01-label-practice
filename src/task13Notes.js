/**
 * Original study notes for Task Statement 1.3.
 * Paraphrased from Skill Builder Domain 1 Review teaching; not a transcript.
 */

export const TASK_1_3 = {
  id: "1.3",
  title: "Task Statement 1.3: Describe the ML development lifecycle",
  summary:
    "Seven lessons on the ML pipeline as a lifecycle: business goal, data preparation, training and tuning, deployment, monitoring and MLOps, evaluation metrics, and business value.",
  lessons: [
    {
      id: "1.3-L1",
      number: 1,
      title: "ML pipelines and choosing how to start",
      points: [
        "An ML pipeline is a chain of linked stages that begins with a business goal and ends with running a model that is already in production.",
        "Typical stages, in order: define the problem, gather and prepare training data, train, deploy, then monitor. Several of these stages are repeated until objectives are met.",
        "Because models are retrained on new data, checked against performance and business measures, watched for drift and bias, and adjusted when needed, many teams treat the pipeline as a lifecycle rather than a one-time sequence.",
        "Work should start by naming a clear business goal, success criteria you can measure, and stakeholder agreement. Without those, you cannot judge the model or even decide whether ML is the right tool.",
        "Check that the target is reachable, that a path to production exists, and that the training examples are relevant, plentiful, high quality, and accessible.",
        "Frame the ML question as inputs, desired outputs, and the performance measure to optimize. Prefer the simplest option that meets the goal, and run a cost-benefit check before moving on.",
        "Fully hosted, ready-trained AI services on AWS are the easiest place to start for common use cases, billed as you go. Many of them let you customize outputs; Amazon Comprehend, for example, can learn your own categories from labeled examples you supply.",
        "If a hosted service is not enough, start from an existing model. For generative AI, Amazon Bedrock provides fully trained foundation models you can adapt with your own data through transfer learning (fine-tuning).",
        "For other problems, Amazon SageMaker offers open-source pre-trained models that accelerate development. SageMaker JumpStart offers ready-trained foundation models, plus models aimed at vision or language tasks, learned from large public datasets, and you can continue training them on your own data. That continued training is transfer learning. Building and training a model entirely from scratch is usually the hardest and most expensive path, and it also carries the most responsibility for security and compliance.",
      ],
    },
    {
      id: "1.3-L2",
      number: 2,
      title: "Collecting and preparing training data",
      points: [
        "Decide what training data you need, where it is created and stored, and whether it arrives as a stream or can be loaded in batches. Collection should be repeatable because models are retrained often.",
        "ETL (extract, transform, load) gathers data from one or more sources into a central store.",
        "Know whether labels already exist and how you will create them if they do not. Accurate labeling is often one of the longest steps.",
        "Data preparation covers preprocessing and feature engineering. Early chart-based exploration (EDA) helps you understand the data quickly. Wrangling tools support interactive cleanup before training.",
        "Filter or repair missing and odd values. Mask or remove personally identifiable information (PII).",
        "A common split of the prepared data is about 80% for training, 10% for evaluation during development, and 10% for a final test before production.",
        "Choose features that help lower error; drop unused ones and combine related ones when that reduces memory and compute without hurting quality.",
        "AWS Glue is a managed ETL service. Point it at data on AWS; it discovers metadata and stores table definitions and schemas in the AWS Glue Data Catalog so the data is searchable and ready for ETL. Glue can generate transformation code and includes built-in transforms such as dropping duplicates, filling gaps, and splitting a dataset.",
        "Glue can pull from relational stores, warehouses, and streaming sources such as Amazon MSK and Amazon Kinesis. A crawler (or manual entry) inventories sources; classifiers help infer schema. Only metadata is stored in the Data Catalog—not the source rows. Jobs write transformed data to a target such as an S3 bucket.",
        "AWS Glue DataBrew lets you clean and normalize data on screen without writing code, save the steps as a reusable recipe, and use 250+ built-in transforms plus profiling and quality rule sets.",
        "Amazon SageMaker Ground Truth helps build labeled training sets. Active learning can label what the model can handle and send the rest to people—Amazon Mechanical Turk or a private workforce of your own staff or contractors.",
        "Amazon SageMaker Canvas (with Data Wrangler) offers a visual path to select sources, apply 300+ transforms, and prepare features without writing code.",
        "Amazon SageMaker Feature Store is a shared catalog of features and metadata so teams can find and reuse them, cut repeated prep work, and add feature groups through pipelines.",
      ],
    },
    {
      id: "1.3-L3",
      number: 3,
      title: "Training, tuning, and evaluating models",
      points: [
        "Training teaches the model by iteratively updating internal numbers called parameters or weights so predictions move closer to the expected output.",
        "The algorithm watches earlier weight and output changes and moves weights in the direction that lowers error. Training stops after a set number of rounds or when the error change falls below a target.",
        "Best practice is to launch many training runs side by side with different algorithms and settings—this is running experiments—to find the strongest option.",
        "Hyperparameters are external settings chosen before training (for example, how many layers or nodes in a deep network). Good values are found only by trying several combinations.",
        "A SageMaker training job runs your training code on a managed fleet of ML compute instances. You supply the S3 URL for training data, the compute shape, an output bucket for model artifacts, the algorithm as a Docker image path, and the hyperparameters.",
        "Amazon ECR holds SageMaker-provided algorithm and deep-learning images, or your own custom training container.",
        "After the job finishes, SageMaker writes model artifacts and other outputs to the S3 bucket you named.",
        "Amazon SageMaker Experiments groups related training runs with different inputs and settings, lets you browse them visually, compare key metrics, and pick the best model versions.",
        "Amazon SageMaker automatic model tuning (AMT), also called hyperparameter tuning, launches many training jobs across ranges you set and keeps the combination that scores best on a metric you choose (for a binary classifier, that metric might be area under the curve). A tuning job loops until completion criteria are met, such as no further metric gains.",
      ],
    },
    {
      id: "1.3-L4",
      number: 4,
      title: "Deploying models for inference",
      points: [
        "After a model is trained, tuned, and evaluated, choose how it will serve predictions: batch, real-time, or something between those extremes.",
        "Batch inference suits large volumes when waiting is acceptable (for example, overnight jobs on the previous day's sales). Compute runs only for that window, so cost tends to be lower.",
        "Real-time inference answers requests immediately. Clients usually call a REST API over HTTP (for example, a POST with input data). Amazon API Gateway can face clients and forward work to AWS Lambda that runs the model.",
        "Inference code and model artifacts are typically packaged as a Docker container and can run wherever a container runtime exists—including AWS Batch, Amazon ECS, Amazon EKS, AWS Lambda, and Amazon EC2—though those paths often mean you manage the endpoint, updates, scaling, networking, and security yourself.",
        "Amazon SageMaker can host the model on fully managed endpoints. Point it at model artifacts in S3 and a container image in Amazon ECR, pick an inference option, and SageMaker creates the endpoint.",
        "For real-time, asynchronous, and batch options, SageMaker runs on EC2 ML instances that can sit in an auto scaling group. An inference recommender can try several hosting shapes against your model so you can choose a strong fit. Serverless inference runs on Lambda instead.",
        "SageMaker supports four managed inference option types with auto scaling: batch transform (offline, large datasets, no persistent endpoint needed), asynchronous inference (queued requests, large payloads, longer processing; can scale to zero when idle), serverless inference (real-time without provisioning instances yourself; pay when code runs or is pre-provisioned), and real-time inference (persistent managed REST endpoint for sustained interactive traffic).",
      ],
    },
    {
      id: "1.3-L5",
      number: 5,
      title: "Monitoring models and MLOps",
      points: [
        "After go-live, quality can fall because of data quality issues, model quality issues, or bias. Monitoring is the last stage of the pipeline.",
        "A monitoring system gathers live samples, compares them with the training baseline, applies rules, and raises alerts—on a schedule, on an event, or when a person starts it. Many teams retrain on a simple daily, weekly, or monthly cadence.",
        "Data drift means the live input distribution has shifted meaningfully from the training data. Concept drift means the relationship to the target has changed. Either kind hurts performance.",
        "Amazon SageMaker Model Monitor schedules collection from endpoints, compares against a baseline with built-in or custom rules, shows violations in Amazon SageMaker Studio, and can send results to Amazon CloudWatch so alarms can start remediation such as retraining.",
        "MLOps applies software-engineering habits to ML: automate manual work, test before release, and respond to incidents automatically. In the cloud, infrastructure is described as code and redeployed the same way every time.",
        "Version everything that matters, including training data, so you can inspect past configurations and lineage. Watch deployments and automate retraining when data or code changes.",
        "Benefits called out in the course include productivity (self-service environments), repeatability, reliability (faster releases with more consistency), compliance through auditability of inputs and outputs, and better data and model quality via bias guards and tracking of statistical and quality changes.",
        "Amazon SageMaker Pipelines orchestrates SageMaker jobs into reproducible workflows. You can author them with the SageMaker Python SDK or a JSON definition. Typical building blocks include data processing, training jobs, creating models, and registering models. Pipelines can branch on earlier results.",
        "Course example: an abalone age model pipeline with steps AbaloneProcess → AbaloneTrain → AbaloneEval → AbaloneMSECond; the condition can continue to AbaloneRegisterModel and AbaloneCreateModel, then AbaloneTransform. Pipelines appear in SageMaker Studio and can track artifact lineage.",
      ],
    },
    {
      id: "1.3-L6",
      number: 6,
      title: "MLOps repositories, orchestration, and classification metrics",
      points: [
        "Beside Pipelines, keep versions of code and models in repositories. SageMaker Feature Store holds feature definitions; SageMaker Model Registry is a central store for trained models and their history.",
        "AWS Step Functions builds serverless workflows with a visual designer that connects AWS services and custom logic.",
        "Apache Airflow authors, schedules, and monitors workflows in code. Amazon Managed Workflows for Apache Airflow (MWAA) runs Airflow with Python without you managing the underlying cluster for scale, availability, and security.",
        "A confusion matrix summarizes how a classifier performed on labeled test data. For a binary problem, actual labels sit across the top and predictions down the left.",
        "True positive: actual positive, predicted positive. True negative: actual negative, predicted negative. False negative: actual positive, predicted negative. False positive: actual negative, predicted positive.",
        "Course fish-image example with 100 test images: true positive 25, false positive 20, false negative 15, true negative 40.",
        "Accuracy is (true positives + true negatives) / total predictions. In the example, (25 + 40) / 100 = 0.65. Accuracy alone is weak when classes are imbalanced (predicting the majority class every time can look strong).",
        "Precision is true positives / (true positives + false positives). The example yields 0.55. Use it when false positives are especially costly (for example, marking a good email as spam).",
        "Recall (also called sensitivity or true positive rate) is true positives / (true positives + false negatives). The example yields 0.625. Use it when missing a positive is costly (for example, missing a disease).",
        "Precision and recall pull in opposite directions; you cannot maximize both at once. The F1 score combines them into one balanced measure when both matter.",
      ],
    },
    {
      id: "1.3-L7",
      number: 7,
      title: "More metrics, thresholds, and business value",
      points: [
        "False positive rate is false positives / (false positives + true negatives)—how often negatives are wrongly called positive.",
        "True negative rate is true negatives / (false positives + true negatives)—how often negatives are correctly left as negative.",
        "For models that output probabilities, a threshold turns a score into a hard class decision (for example, 0.6 means classify as the positive class when confidence is at least 60%). Raising the threshold usually cuts false positives but can raise false negatives.",
        "The receiver operating characteristic (ROC) curve plots true positive rate against false positive rate as the threshold changes. AUC is the area under that curve: 1 is perfect, 0.5 matches a random guess (shown as the diagonal baseline). The course ROC example curve is labeled AUC = 0.93.",
        "For regression, mean squared error (MSE) averages the squared gaps between prediction and actual value. Smaller is better; units are squared.",
        "Root mean squared error (RMSE) is the square root of MSE, so units match the target variable and are easier to read. Both MSE and RMSE emphasize large errors (outliers).",
        "Mean absolute error (MAE) averages absolute errors instead, so large mistakes are not amplified the same way—useful when those outliers should not dominate the score.",
        "Business metrics quantify value to the organization: cost reduction, growth in users or sales, better customer feedback, or any measure tied to the original goal. Also estimate AI/ML risk and the cost of mistakes (lost sales or customers).",
        "In production, compare live results with the original goals and compare real build-and-run cost with the earlier cost-benefit plan to judge return on investment (ROI).",
        "Cost allocation tags on every pipeline resource (for example, a tag key for the ML project and the project name as the value) let you filter AWS Cost Explorer to see what that project actually spent.",
      ],
    },
  ],
  additionalResources: [
    {
      title: "A Framework to Mitigate Bias and Improve Outcomes in the New Age of AI",
      url: "https://aws.amazon.com/blogs/publicsector/framework-mitigate-bias-improve-outcomes-new-age-ai/",
    },
    {
      title: "What Are Transformers in Artificial Intelligence?",
      url: "https://aws.amazon.com/what-is/transformers-in-artificial-intelligence/",
    },
    {
      title: "What Is Overfitting?",
      url: "https://aws.amazon.com/what-is/overfitting/",
    },
    {
      title: "What Are Large Language Models (LLMs)?",
      url: "https://aws.amazon.com/what-is/large-language-model/",
    },
    {
      title: "Responsible Use of Machine Learning",
      url: "https://d1.awsstatic.com/responsible-machine-learning/responsible-use-of-machine-learning-guide.pdf",
    },
    {
      title: "Easily Add Intelligence to Your Applications",
      url: "https://aws.amazon.com/ai/services/",
    },
    {
      title: "What Is MLOps?",
      url: "https://aws.amazon.com/what-is/mlops/",
    },
    {
      title: "Amazon SageMaker MLOps: From Idea to Production in Six Steps",
      url: "https://catalog.us-east-1.prod.workshops.aws/workshops/741835d3-a2bf-4cb6-81f0-d0bb4a62edca/en-US",
    },
    {
      title: "Machine Learning Lens",
      url: "https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lens.html",
    },
  ],
};
