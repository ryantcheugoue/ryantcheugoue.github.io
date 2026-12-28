// All the site's text. Run build.mjs after editing.
export const email = "ryantcheugoue@gmail.com";

export const linkedin = "https://www.linkedin.com/in/ryan-tcheugoue";

export const ui = {
  desc: "Portfolio of Ryan Tcheugoue, Lead Data & AI Engineer in Paris: machine learning, generative AI and cloud data platforms.",
  skip: "Skip to content",
  navProjects: "Projects",
  navCareer: "Experience",
  navSkills: "Skills",
  navContact: "Contact",
  role: "Lead Data & AI Engineer, Paris",
  intro: "I design, build and maintain data solutions end to end, from the cloud pipeline to the model in production. I currently work at Orange Business.",
  see: "See the projects",
  write: "Email me",
  mapAlt: "Career drawn as a metro map: Groupe Renault in 2018, Devoteam in 2021, Orange Business since 2022, where an AI line joins the data line. In parallel, La Mater from 2020 to 2024.",
  lineData: "Data engineering",
  lineAI: "AI and machine learning",
  cofounder: "Cofounder",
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
      "10–40%",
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
    tags: [
      "GEO / LLMO",
      "LangChain",
      "OpenRouter"
    ]
  },
  {
    org: "Orange Business",
    title: "Understanding customer dissatisfaction",
    text: "I use generative AI models to identify the causes of customer dissatisfaction and classify them.",
    tags: [
      "GenAI",
      "Classification"
    ]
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
    tags: [
      "BigQuery",
      "Cloud Functions",
      "Shell",
      "IAM"
    ]
  },
  {
    org: "Orange Business",
    title: "Reliable data at a lower cost",
    text: "Data integration into BigQuery, quality tests with dbt, optimised pipelines, and resources, alerts and access rights managed with Terraform.",
    bar: {
      label: "Task cost",
      after: 45
    },
    tags: [
      "BigQuery",
      "dbt",
      "Terraform"
    ]
  },
  {
    org: "Devoteam",
    title: "Architecture for geospatial data",
    text: "Designed and built an architecture that transforms geospatial data and loads it into a data warehouse.",
    tags: [
      "Python",
      "Cloud SDK",
      "Cloud Storage"
    ]
  }
];

export const venture = {
  org: "La Mater, Inc.",
  title: "Cofounding a company and building its data foundation",
  text: "I designed and set up the company’s data architecture on AWS, and built APIs to retrieve data.",
  stat: [
    "Over 20",
    "projects managed, up to 4 at once"
  ]
};

export const jobs = [
  {
    when: "Since October 2022",
    org: "Orange Business",
    place: "La Défense",
    role: "Lead Data & AI Engineer",
    c: "blue",
    text: "Machine learning models, MLOps, generative AI and a data platform on BigQuery."
  },
  {
    when: "January 2021 to September 2022",
    org: "Devoteam",
    place: "Lille",
    role: "Big Data Consultant",
    c: "red",
    text: "Migration to BigQuery, geospatial data, access management, and SQL and R analyses for business users and data scientists."
  },
  {
    when: "January 2020 to December 2024",
    org: "La Mater, Inc.",
    place: "",
    role: "Cofounder",
    c: "amber",
    text: "Data architecture on AWS, APIs and project management."
  },
  {
    when: "October 2018 to October 2020",
    org: "Groupe Renault",
    place: "Le Plessis-Robinson",
    role: "Data Engineer / Analyst",
    c: "red",
    text: "Data ingestion and transformation with Spark, monitoring, alerting, quality tests and business dashboards."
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
    "GenAI, LangChain, LangGraph, OpenAI API, MLOps"
  ],
  [
    "Data",
    "SQL, dbt, Dataform, Airflow, Spark, Hadoop, Snowflake, ETL"
  ],
  [
    "Cloud and infrastructure",
    "GCP, AWS, Terraform, Docker, Linux"
  ],
  [
    "Development",
    "Python, FastAPI, Git"
  ],
  [
    "Languages",
    "French, English"
  ],
  [
    "Outside work",
    "Basketball, martial arts, running, reading"
  ]
];
