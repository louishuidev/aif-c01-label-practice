import { TASK_1_3 } from "./task13Notes.js";

/**
 * Original study notes for Domain 1 Review, Task Statements 1.1, 1.2, and 1.3.
 * Written from the official Skill Builder teaching, but not a transcript
 * and not a close reconstruction of the course script.
 */

export const COURSE = {
  title: "Domain 1 Review",
  fullTitle: "Domain 1 Review: AWS Certified AI Practitioner (AIF-C01 - English)",
  url: "https://skillbuilder.aws/learn/G74NXHMDQB/domain-1-review-aws-certified-ai-practitioner--aifc01--english/GMVR9CDHYQ",
};

export const INTRODUCTION = {
  id: "intro",
  title: "Domain 1 Introduction",
  points: [
    "Domain 1 is organized as three task statements.",
    "Task Statement 1.1: Explain basic AI concepts and terminologies.",
    "Task Statement 1.2: Identify practical use cases for AI.",
    "Task Statement 1.3: Describe the ML development lifecycle.",
    "Task Statement 1.1, taught across five lessons, covers inferencing options, the data types used in training, and the main categories of learning algorithms, along with core terms such as AI, ML, and deep learning.",
  ],
};

export const TASK_1_1 = {
  id: "1.1",
  title: "Task Statement 1.1: Explain basic AI concepts and terminologies",
  summary: "Five lessons on basic terms, data, training and inferencing, learning styles, fit and fairness, and deep learning plus generative AI.",
  lessons: [
    {
      id: "1.1-L1",
      number: 1,
      title: "What AI is, and common examples",
      points: [
        "AI is the computer-science field that takes on cognitive problems usually associated with human intelligence, including learning, creation, and image recognition.",
        "The aim is self-learning systems that derive meaning from data.",
        "Typical uses include answering questions, creating content, fraud detection, repetitive work, and finding patterns in order to forecast what may happen next.",
        "High-level industry uses include help with medical images, planning for outbreaks or demand, factory quality and maintenance checks, personalized recommendations, and flagging unusual financial activity.",
        "ML is a branch of AI that uses data and algorithms so systems can learn and steadily improve accuracy. Models are trained on large datasets to find patterns and make predictions, for example a product recommendation while someone is shopping.",
        "Deep learning is a type of ML inspired by the brain, using layers of neural networks. It can be used for speech and for recognizing objects in images.",
        "A prediction from a model is called an inference: an educated guess that comes with a probability, not a certainty.",
        "An anomaly is a departure from a pattern the system expected.",
        "Computer vision works with images and video for object identification, facial recognition, classification, monitoring, and detection.",
        "Language translation can carry meaning into another language, rather than only swapping words one-for-one.",
        "Natural language processing (NLP) is how systems understand, interpret, and generate human language, for example voice assistants and booking chatbots.",
        "Generative AI can hold a conversation and create original content such as stories, images, videos, or music. Work usually begins with a prompt. The course used Amazon Bedrock as an example (named only; no logo).",
      ],
    },
    {
      id: "1.1-L2",
      number: 2,
      title: "ML, data types, training, and a simple line of best fit",
      points: [
        "ML is described as algorithms and statistical models that let computers handle complex tasks without being given explicit step-by-step instructions.",
        "An algorithm takes data as input and produces an output.",
        "Training uses known data made of features (for example, columns in a table, or pixels in an image). Internal parameters are adjusted until the output matches what is expected. The trained model can then run inference on new, unseen data.",
        "Structured data is stored as rows and columns and is the easiest to process. Examples include CSV files and relational databases such as Amazon RDS and Amazon Redshift, queried with SQL. For training, this data is typically exported to Amazon S3.",
        "Semi-structured data does not completely follow those row-and-column rules. Records can have different or missing attributes. JSON documents with key-value pairs are a common example. Amazon DynamoDB, plus Amazon DocumentDB (MongoDB compatible), are databases built for this kind of data; for training it is also exported to Amazon S3.",
        "Unstructured data has no specific data model and is not stored as a table: images, video, text files, or social media posts, usually kept as objects in Amazon S3. Features are obtained through processing such as tokenization (breaking writing into words or phrases).",
        "Time series data labels each record with a timestamp and stores records in order. It is used to predict future trends.",
        "Amazon S3 is taught as the primary source of training data because it can hold any type of data, tends to cost less, and offers virtually unlimited capacity.",
        "Linear regression example: find a best-fit line with y = mx + b. The parameters slope (m) and intercept (b) are adjusted to minimize errors (the distances from the points to the line). The trained line can then infer a new value.",
      ],
    },
    {
      id: "1.1-L3",
      number: 3,
      title: "Model artifacts, two hosting options, and learning styles",
      points: [
        "Training produces model artifacts: trained parameters, a model definition for computing inferences, and metadata. These are typically stored in Amazon S3 and packaged with inference code into a deployable model.",
        "This 1.1 lesson teaches two hosting options only. Real-time uses a persistent endpoint, with low latency and high throughput for a sustained stream of requests; compute stays running.",
        "Batch is for offline work when a large dataset is already available. There is no persistent endpoint. Resources run, finish the job, then shut down. This is often more cost-effective when it is acceptable to wait.",
        "Asynchronous and serverless inferencing are not taught in these captured 1.1 scripts.",
        "Supervised learning uses pre-labeled data: you specify the input and the desired output (course example: fish / not fish). Inferences are probabilities. Getting those labels is the main challenge. The course names Amazon SageMaker Ground Truth and Amazon Mechanical Turk as labeling help.",
        "Unsupervised learning uses features that are not labeled. It finds patterns, clusters, and groups. Useful for pattern recognition, anomaly detection, and grouping (for example, clustering network traffic, or a sensor reading far from the usual range).",
        "Reinforcement learning is autonomous decision making by an agent that takes actions in an environment toward a goal. It learns by trial and error, without labeled input. Actions that get closer to the goal are rewarded. The agent is sometimes allowed to explore actions that may not be rewarded.",
        "AWS DeepRacer is the course example: the race car plays the agent role, and the racetrack is its environment.",
        "Unsupervised and reinforcement learning both work without labeled data. Reinforcement learning has a predetermined end goal.",
      ],
    },
    {
      id: "1.1-L4",
      number: 4,
      title: "Overfitting, underfitting, bias, and fairness",
      points: [
        "Overfitting means the model does better on training data than on new data: it fits the training data too well. Training for too long can make it overemphasize noise. A common correction is more diverse training data.",
        "Underfitting means the model cannot find a meaningful relationship between input and output. Results are inaccurate on both the training data and new data. This may happen if training was too short or the dataset is too small.",
        "Practitioners look for a sweet spot in training time that avoids both problems.",
        "Bias is disparity in how a model performs across groups: results skewed for or against a class. This often comes from training data that lacks diversity.",
        "Model quality depends on data quality and quantity. Fairness constraints should be identified before a model is created. Inspect training data for potential bias, and keep evaluating results for fairness.",
      ],
    },
    {
      id: "1.1-L5",
      number: 5,
      title: "Deep learning, generative AI, and large language models",
      points: [
        "Deep learning uses neural networks inspired by the brain. Nodes simulate neurons, arranged as an input layer, hidden layers, and an output layer. Weights are assigned to features. Information flows forward. Weights are adjusted to minimize error.",
        "For computer vision, a key advantage is that the model can extract features itself — they do not have to be supplied. It may need very large image collections, and infrastructure cost is higher than a traditional approach. Cloud computing made this practical.",
        "Traditional ML is generally efficient for structured and labeled data, such as classification and recommendation (for example, predicting customer churn).",
        "Deep learning is more suitable for unstructured data such as images, videos, and text, including image classification and NLP.",
        "Both approaches use statistical algorithms. Neural networks that aim to simulate human intelligence appear only on the deep-learning side, not in the traditional approach.",
        "Generative AI uses deep learning models pre-trained on extremely large datasets of text, or sequences. Transformer neural networks turn an input sequence (a prompt) into an output sequence (the response).",
        "Transformers process the sequence in parallel, rather than one word at a time, which makes much larger datasets practical.",
        "LLMs contain many billions of features, are flexible, and outperform other ML approaches to NLP. They can summarize, generate human-like text, translate, and write stories and code.",
        "The course used Amazon Bedrock as an example when discussing these models. Agentic AI is not named in the Domain 1 introduction or in 1.1 Lessons 1–5.",
      ],
    },
  ],
};

export const TASK_1_2 = {
  id: "1.2",
  title: "Task Statement 1.2: Identify practical use cases for AI",
  summary: "Five lessons on when AI is a good fit, how to recognize ML problem types, pre-trained AWS AI services, generative AI and custom ML, and real-world applications.",
  lessons: [
    {
      id: "1.2-L1",
      number: 1,
      title: "When AI is a good fit",
      points: [
        "Unlike people, AI systems can keep running around the clock without the usual drop-off in human performance.",
        "They suit dull or highly repetitive tasks, can ease employee workload, and help operations run more smoothly.",
        "They also help with hard problems that require reviewing huge volumes of data at high speed.",
        "Strength at finding regularities in data makes them useful for spotting unusual deviations and fraud.",
        "Anticipating demand for products or resources can cut waste. Organizations may make better decisions, work more efficiently, and serve customers more closely.",
        "AI is not the answer to every problem. Training consumes substantial resources, compute can be expensive, and models may need frequent retraining.",
        "Expected business value should exceed what the solution costs to create. One approach is to set dollar targets for fraud or waste reduction, estimate the build cost, and stop if that cost would be higher than the savings.",
        "Models can affect customers, for example in loan decisions, so trust and understandability matter.",
        "Complex neural networks are hard to fully explain: you cannot completely see how the inner mechanics produce a prediction. That property is interpretability.",
        "If business or compliance rules require full transparency, a simpler model may be required. Those simpler models usually have lower performance. This is a tradeoff between performance and interpretability, not a separate unofficial term such as compatibility.",
        "A non-AI rule-based system is another option when full transparency is needed. A simple illustration is a fixed credit-score threshold that automatically approves a modest loan, instead of relying on a model.",
        "If software always produces the same output from the same input, it is deterministic. A rule-driven application keeps that property until the rules themselves are edited.",
        "Machine learning models are probabilistic: they estimate likelihood, can adapt over time, and may include randomness. Identical inputs can therefore yield inconsistent results. If determinism is required, prefer a rule-based system.",
      ],
    },
    {
      id: "1.2-L2",
      number: 2,
      title: "ML problem types",
      points: [
        "A supervised learning problem has features or attributes as inputs and labeled target values as outputs. You train on examples where both the inputs and the desired outputs are already known.",
        "If those targets are categorical or discrete, the problem is classification. If the target is mathematically continuous, the problem is regression.",
        "An unsupervised learning problem has inputs without labels or target values. The goal is to discover patterns such as groupings.",
        "If you need discrete groups, the problem is clustering. If you are seeking outliers, the problem is anomaly detection.",
        "Classification usually comes in two flavors: two-class or many-class. Binary classification puts each item into exactly one of a pair of exclusive categories, for example disease versus no disease, or the course’s fish versus not-fish example.",
        "Multiclass classification picks one label from a set of already defined categories, for example the topic of a document, or several categories of sea creature.",
        "Regression estimates a dependent target from one or more correlated attributes.",
        "Linear regression is used when inputs and the output move together along a straight-line relationship. Simple linear regression uses one independent variable, for example weight to estimate height. Multiple linear regression uses several, for example weight and age, or a house price from bathrooms, bedrooms, and square footage.",
        "Logistic regression measures the probability of an event, with an output between 0 and 1. It uses logarithmic functions and can take one or more independent variables. Examples include heart-disease risk from BMI, smoking, and genetics, and fraud versus not-fraud transactions when labeled examples of both outcomes are already available.",
        "Logistic and linear methods both need plenty of labeled examples before predictions become accurate.",
        "Clustering places objects into groups whose members are similar to each other and different from other groups. You choose the features, a distance function, and the number of clusters. A common example is grouping customers from purchase records or browsing and click paths.",
        "Anomaly detection finds rare items or events that differ sharply from the rest of the data, such as a failed sensor or a medical error.",
      ],
    },
    {
      id: "1.2-L3",
      number: 3,
      title: "Pre-trained AWS AI services",
      points: [
        "For many common needs, you do not have to pay to build a custom model. AWS offers pre-trained AI services through APIs. Investigate whether an existing service already covers the use case before starting a custom build.",
        "Amazon Rekognition is a pre-trained deep-learning computer-vision service for still images and video, including streams.",
        "It can match a face to a reference photo such as a badge or license, and work from collections of labeled employee faces.",
        "It detects and labels objects, which can make an image or video library searchable and can trigger security alerts on live video.",
        "You can teach it custom or proprietary objects from labeled examples, and it can read text such as street signs.",
        "It can detect and filter explicit, inappropriate, or violent content and flag items for human review. Results include confidence scores. A course demo showed a high-confidence face match plus other faces that were not a match.",
        "Amazon Textract goes beyond optical character recognition: it extracts text, handwriting, forms, and tables from scanned documents.",
        "Amazon Comprehend applies natural language processing to surface insights and links inside written text, including sentiment. The course mentions reviewing comments left on certification exams.",
        "Amazon Textract and Amazon Comprehend are often used together: text extracted from documents can be passed on for sentiment analysis.",
        "Amazon Comprehend is pre-trained to detect PII (personally identifiable information) such as a name, address, email, phone, or card number, and it returns a confidence score. You can set a minimum-confidence threshold so entities above that line are removed automatically, for example when preparing spam-detection training data.",
        "Amazon Lex builds voice and text interfaces for customers, using the same technology that powers Alexa. Common uses include chatbots and IVR (interactive voice response) systems that route call-center callers.",
        "Amazon Transcribe is automatic speech recognition across 100+ languages. It works with live or recorded audio and video, produces high-quality transcripts for search and analysis, and can provide real-time captions.",
      ],
    },
    {
      id: "1.2-L4",
      number: 4,
      title: "More services, GenAI, and custom ML",
      points: [
        "Amazon Polly converts written words into lifelike spoken audio across many languages, powered by deep learning. Typical uses include reading articles aloud, spoken prompts in an IVR system, and accessibility for visually impaired customers. Some news organizations have used it to turn headlines into spoken audio.",
        "Amazon Kendra uses machine learning for intelligent search over enterprise systems. Natural language processing helps it understand questions asked in ordinary language.",
        "Amazon Personalize builds personalized recommendations for industries such as retail and media/entertainment, for example a “you might also like” section. It can also form customer segments for marketing campaigns.",
        "Amazon Translate provides fluent translation across 75 languages. A neural model uses the full context of the source sentence plus the wording already produced, which helps the result stay accurate and natural. One use is real-time translation in a chat application.",
        "Amazon Fraud Detector helps identify potentially fraudulent online activity, such as payments or fake accounts. It includes pre-trained models covering online payments, new-account signup, account-takeover attempts, product reviews, and checkout activity.",
        "Amazon Bedrock is a fully managed service for building generative AI applications. You choose foundation models from Amazon, Meta, and leading startups, and you can customize a model with your own training data or a knowledge base.",
        "When a generative AI model queries an external knowledge system to fetch information outside its training data, that pattern is Retrieval Augmented Generation (RAG). The course demo used Titan Image Generator from a prompt.",
        "Reach for the Amazon SageMaker family if the built-in AI APIs are not enough and you need a more tailored model or pipeline. It helps you prepare, build, train, and deploy high-quality models, including data prep and labeling, training in parallel at scale across several instances or GPU clusters, and rolling models out with real-time inference endpoints. Pre-trained models can be a starting point that cuts data-prep and training cost.",
      ],
    },
    {
      id: "1.2-L5",
      number: 5,
      title: "Real-world applications",
      points: [
        "Mastercard scores each transaction on its network for fraud probability with AI. A model trained with Amazon SageMaker tripled the number of detected fraudulent transactions and cut false positives tenfold.",
        "Mastercard later added generative AI in 2024 and reported about a 20% average improvement. A large language model is prompted with the customer’s transaction history and factors in whether the business is a place that customer would likely go.",
        "DoorDash replaced a touch-tone IVR — customers often pressed 0 to reach a person — with Amazon Lex natural language processing so callers can speak. The course reports a better experience, shorter holds, and more self-service.",
        "Laredo Petroleum operates 1,300+ wells in west Texas with pressure, temperature, and flow sensors. Streaming data on AWS plus Amazon SageMaker models support real-time monitoring so operations teams know where to maintain equipment and can avoid issues.",
        "That monitoring also helps limit flaring and venting of natural gas. Additional models detect leaks in storage tanks and lines.",
        "Booking.com is a travel marketplace. The course describes a very large accommodation and flight catalog across many countries, and a large data estate. Amazon SageMaker models provide booking recommendations.",
        "The AI Trip Planner uses generative AI in natural language, then invokes the recommendation API and pulls customer reviews. This is an example of Retrieval Augmented Generation (RAG), which helps keep generative answers more accurate and current.",
        "Pinterest Lens lets a shopper photograph an object and then see similar items for sale, linked to product catalogs. A large collection of labeled product images is kept in Amazon S3, and the model is retrained often. Labels are created with Amazon Mechanical Turk and SageMaker Ground Truth.",
      ],
    },
  ],
};

export const TASK_OUTLINE = [
  TASK_1_1,
  TASK_1_2,
  TASK_1_3,
];

export { TASK_1_3 };

/** Lesson ids to highlight on each practice board. */
export const BOARD_LESSONS = {
  hierarchy: ["1.1-L1", "1.1-L5"],
  "train-fit": ["1.1-L2", "1.1-L3", "1.1-L4"],
  inferencing: ["1.1-L3"],
  "data-learning": ["1.1-L2", "1.1-L3"],
  "ai-fit": ["1.2-L1"],
  "ml-problem-types": ["1.2-L2"],
  "pretrained-ai-services": ["1.2-L3"],
  "genai-custom-ml": ["1.2-L4"],
  "real-world-apps": ["1.2-L5"],
  "ml-pipeline": ["1.3-L1"],
  "data-prep": ["1.3-L2"],
  "model-training": ["1.3-L3"],
  "model-deployment": ["1.3-L4"],
  "monitoring-mlops": ["1.3-L5"],
  "mlops-metrics": ["1.3-L6"],
  "metrics-business": ["1.3-L7"],
};
