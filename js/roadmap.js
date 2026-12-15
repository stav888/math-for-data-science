// Roadmap: maps an outside data-science roadmap onto the lessons of this site.
// Source outline: Techsnap, "Data Science Roadmap 2026" (stages, units and the
// Statistics skill list). The lessons linked from it are this site's own.
// link: { lessons: [...] } lesson ids, { module: id }, { notebook: id }, { href, label }
window.ROADMAP = {
  title: "Data Science Roadmap",
  source: { label: "Techsnap: Data Science Roadmap 2026", url: "https://techsnap.in/roadmaps/ai-data-scientist" },
  stages: [
    {
      title: "Foundations", tagline: "Programming, SQL and statistics.",
      units: [
        { title: "Programming", links: [{ href: "#/python", label: "Python for Data Science" }] },
        { title: "SQL", links: [{ module: "py-sql" }] },
        {
          title: "Statistics", focus: true,
          source: "https://techsnap.in/roadmaps/ai-data-scientist/statistics",
          skills: [
            { text: "Compute and interpret mean, median, variance and standard deviation for a column",
              lessons: ["descriptive-statistics", "skewness-kurtosis"], notebook: "statistics" },
            { text: "Build a confidence interval and explain what it does and does not claim",
              lessons: ["inferential-statistics", "confidence-intervals"], notebook: "statistics" },
            { text: "Run a t-test and interpret the p-value correctly",
              lessons: ["hypothesis-testing", "statistical-tests"], notebook: "statistics" },
            { text: "Fit a linear regression and read coefficients, R-squared and residual plots",
              lessons: ["correlation", "linear-regression"], notebook: "statistics" },
            { text: "Recognise when the assumptions of a test are violated",
              lessons: ["test-assumptions", "nonparametric"], notebook: "statistics" }
          ]
        }
      ]
    },
    {
      title: "Data Wrangling and Exploration", tagline: "Know your data.",
      units: [
        { title: "Data Preparation", links: [{ module: "pandas" }] },
        { title: "Exploratory Analysis", links: [{ module: "pandas" }, { module: "py-charts" }, { lessons: ["descriptive-statistics", "correlation"] }] }
      ]
    },
    {
      title: "Machine Learning", tagline: "Predict and explain.",
      units: [
        { title: "Supervised Learning", links: [{ module: "py-ml" }, { lessons: ["linear-regression", "gradient-descent", "linear-systems"] }] },
        { title: "Unsupervised Learning", links: [{ lessons: ["ml-cluster", "eigen", "distances"] }] },
        { title: "Model Interpretation", links: [{ lessons: ["linear-regression"] }] }
      ]
    },
    {
      title: "Experimentation and Causal Thinking", tagline: "What actually works.",
      units: [
        { title: "A/B Testing", links: [{ lessons: ["pa-abtest", "hypothesis-testing", "statistical-tests", "test-assumptions"] }] },
        { title: "Causal Inference", links: [] },
        { title: "Forecasting", links: [] }
      ]
    },
    {
      title: "Deep Learning and Generative AI", tagline: "Newer tools for analysts.",
      units: [
        { title: "Deep Learning", links: [{ module: "py-nn" }, { lessons: ["chain-rule", "gradient-descent"] }] },
        { title: "Reinforcement Learning", links: [{ module: "py-rl" }] },
        { title: "LLMs for Data Work", links: [] }
      ]
    },
    {
      title: "Data Products and Communication", tagline: "Impact over accuracy.",
      units: [{ title: "Delivering", links: [{ module: "py-product" }] }, { title: "Communication", links: [{ module: "py-charts" }] }]
    },
    {
      title: "Capstone and Career", tagline: "Evidence of judgement.",
      units: [{ title: "Projects", links: [] }, { title: "Career Readiness", links: [] }]
    }
  ]
};
