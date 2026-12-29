// All the site's text. Run build.mjs after editing.
export const email = "ryantcheugoue@gmail.com";

export const linkedin = "https://www.linkedin.com/in/ryan-tcheugoue";

export const ui = {
  desc: "Portfolio of Ryan Tcheugoue, Data & AI Engineer in Paris: machine learning, generative AI and cloud data platforms.",
  skip: "Skip to content",
  navProjects: "Projects",
  navCareer: "Experience",
  navSkills: "Skills",
  navContact: "Contact",
  role: "Data & AI Engineer, Paris",
  intro: "I design, build and maintain data solutions end to end, from the cloud pipeline to the model in production. I currently work at Orange Business.",
  see: "See the projects",
  write: "Email me",
  mapAlt: "Career drawn as a metro map: Groupe Renault in 2018, Devoteam in 2021, Orange Business since 2022, where an AI line joins the data line. In parallel, La Mater from 2020 to 2024.",
  lineData: "Data engineering",
  lineAI: "AI and machine learning",
  lineVenture: "Entrepreneurship",
  mapHint: "Select a stop to see what I did there.",
  close: "Close",
  outsideTitle: "Outside work",
  before: "Before",
  after: "After",
  best: "at best",
  aiTitle: "Generative AI at work",
  dataTitle: "Faster, cheaper data platforms",
  careerTitle: "Experience",
  skillsTitle: "Skills",
  contactTitle: "Hiring, or planning a data project? Let’s talk.",
  educationTitle: "Education",
  navEducation: "Education"
};

export const featured = {
  org: "Orange Business",
  title: "Spotting at‑risk customers before they leave",
  text: "I built four machine learning models that identify customers likely to leave, so marketing teams can act in time.",
  parts: [
    [
      "The need",
      "Know which customers are at risk of churning, and focus retention efforts on them."
    ],
    [
      "The approach",
      "One model per customer family, following the customer segmentation. An MLOps layer monitors the models and raises an alert when their performance declines."
    ],
    [
      "How it is used",
      "Marketing teams use the score to make offers to at‑risk customers and retain them."
    ]
  ],
  stats: [
    [
      "≈ 30%",
      "less churn"
    ],
    [
      "10 – 40%",
      "better performance than the previous model"
    ],
    [
      "30×",
      "faster to flag a declining model"
    ]
  ]
};

export const ai = [
  {
    org: "Orange Business",
    title: "Measuring how visible a company is in AI answers",
    text: "For a given question, this generative engine optimization (GEO) prototype evaluates how a company appears in the answers AI models give, and how often it is cited. OpenRouter makes it possible to query multiple models. I built it and took it to production.",
    tags: ["GEO / LLMO", "Python", "LangChain", "OpenRouter", "Firebase", "FastAPI", "Cloud Run"]
  },
  {
    org: "Orange Business",
    title: "Understanding customer dissatisfaction",
    text: "I use generative AI models to identify the causes of customer dissatisfaction and classify them.",
    tags: ["GenAI", "Classification", "Python", "Gemini", "GPT", "Vertex AI", "Cloud Run", "Cloud Storage"]
  }
];

export const data = [
  {
    org: "Devoteam",
    title: "From Teradata and Hadoop to BigQuery",
    text: "Moved processing to BigQuery, with automated pipelines over terabytes of data and secure sharing used by hundreds of people.",
    bar: {
      label: "Run time",
      after: 15
    },
    tags: ["BigQuery", "Cloud Functions", "Shell", "IAM", "Cloud Storage", "SQL"]
  },
  {
    org: "Orange Business",
    title: "Reliable data at a lower cost",
    text: "Data integration into BigQuery, quality tests with dbt, optimised pipelines, and resources, alerts and access rights managed with Terraform.",
    bar: {
      label: "Task cost",
      after: 45
    },
    tags: ["BigQuery", "dbt", "Terraform", "Cloud Run", "Cloud Storage"]
  },
  {
    org: "Orange Business",
    title: "Moving 13 websites from GA3 to GA4",
    text: "I migrated the tracking of 13 websites to Google Analytics 4 on my own, with no break in reporting. GA3 is organised around sessions and GA4 around events, so I built an ingestion job to bring every event into BigQuery, then aggregated the events into a data model similar to the GA3 one.",
    flow: [
      ["13 websites", "GA4 events"],
      ["Pub/Sub", "event ingestion"],
      ["BigQuery", "all events stored"],
      ["Dataform and Workflows", "events aggregated into a GA3-like model"],
      ["Reports", "the same as before the migration"]
    ],
    tags: ["GA4", "Pub/Sub", "BigQuery", "Dataform", "Workflows"]
  },
  {
    org: "Devoteam",
    title: "Architecture for geospatial data",
    text: "Designed and built an architecture that transforms geospatial data and loads it into a data warehouse.",
    tags: ["Python", "Cloud SDK", "Cloud Storage", "BigQuery"]
  }
];

export const venture = {
  org: "La Mater, Inc.",
  title: "Launching a grocery delivery service in Cameroon",
  text: "I launched La Mater with friends, and it has grown to a team of 18 employees working in delivery and software development. I led the data team of 4 people and managed product development across mobile and web. I also designed the company’s data architecture on AWS, built APIs to retrieve data, and developed a blog generation tool using GPT-4.",
  stat: [
    "Over 20",
    "projects managed, up to 4 at once"
  ]
};

// "details" is what the pop-up shows when a stop on the map is selected.
export const jobs = [
  {
    id: "orange", c: "blue", org: "Orange Business", place: "La Défense", role: "Lead Data & AI Engineer",
    when: "Since October 2022",
    text: "Machine learning models, MLOps, generative AI, data platforms on BigQuery, and the migration from Google Analytics 3 to GA4.",
    details: [
      "Built four machine learning models that identify customers at risk of leaving, 10 to 40% better than the previous model, reducing churn by about 30%.",
      "Set up MLOps monitoring that raises an alert 30 times faster when a model declines.",
      "Built a prototype that measures how a company appears in AI answers, and took it to production.",
      "Used generative AI models to identify and classify the causes of customer dissatisfaction.",
      "Integrated data into BigQuery with dbt quality tests, and cut task costs by up to 55%.",
      "Migrated the tracking of 13 websites from Google Analytics 3 (GA3) to GA4 single-handedly, with no break in reporting.",
      "Managed resources, alerts and access rights with Terraform."
    ]
  },
  {
    id: "devoteam", c: "red", org: "Devoteam", place: "Lille", role: "Big Data Consultant",
    when: "January 2021 to September 2022",
    text: "Migration to BigQuery, geospatial data, access management, and SQL and R analyses for business users and data scientists.",
    details: [
      "Migrated processing from Teradata and Hadoop to BigQuery, cutting run time by up to 85%.",
      "Built and automated pipelines from different sources with Shell and Cloud Functions, handling terabytes of data.",
      "Designed and built an architecture to transform geospatial data and load it into a data warehouse.",
      "Managed access rights for sharing data with other teams, used by hundreds of people.",
      "Analysed data in SQL and R for business users and data scientists."
    ]
  },
  {
    id: "lamater", c: "amber", org: "La Mater, Inc.", place: "", role: "Cofounder",
    when: "January 2020 to December 2024",
    text: "Grocery delivery service in Cameroon. Data architecture on AWS, APIs, and project and product management.",
    details: [
      "Launched a grocery delivery service in Cameroon with friends. It has grown to a team of 18 employees working in delivery and software development.",
      "Led the data team of 4 people.",
      "Managed product development and features across mobile and web, to give clients the best possible experience.",
      "Designed and set up the company’s data architecture on AWS.",
      "Developed APIs to retrieve data.",
      "Developed a blog generation tool using GPT-4.",
      "Managed over 20 projects, up to 4 at the same time."
    ]
  },
  {
    id: "renault", c: "red", org: "Groupe Renault", place: "Le Plessis-Robinson", role: "Data Engineer",
    when: "October 2018 to October 2020",
    text: "Data ingestion and transformation with Spark, monitoring, alerting, quality tests and business dashboards.",
    details: [
      "Developed data ingestion and transformation jobs with Spark.",
      "Set up ingestion monitoring, alerting and data quality tests.",
      "Built dashboards to present business data."
    ]
  }
];

export const education = [
  {
    title: "Engineering degree, Big Data specialisation",
    org: "ESIGELEC"
  }
];

export const skills = [
  [
    "AI",
    "GenAI, LangChain, LangGraph, OpenAI API, Gemini, Vertex AI, MLOps"
  ],
  [
    "Data",
    "SQL, BigQuery, Pub/Sub, dbt, Dataform, Airflow, Spark, Hadoop, Snowflake, ETL"
  ],
  [
    "Cloud and infrastructure",
    "GCP, Cloud Run, Firebase, AWS, Terraform, Docker, Linux"
  ],
  [
    "Development",
    "Python, FastAPI, Git"
  ],
  [
    "Languages",
    "French, English"
  ]
];

export const outside = ["Basketball", "Padel", "Martial arts", "Running", "Reading"];
