// External courses: Codefinity learning tracks that fit this site's subjects.
// Names, levels and hours are as listed on codefinity.com (checked December 2026);
// the descriptions are this site's own. `prep` = topics here that prepare for the track.
(function () {
  const BASE = "https://codefinity.com/courses/tracks/";
  const GROUPS = [
    { title: "Python", tracks: [
      { id: "4e771090-802a-4c09-874a-6352fd2cca03", name: "Python from Zero to Hero", level: "Beginner", hours: 13,
        about: "Python from the first line: variables, conditions, loops, collections, functions and classes, ending with a small game.",
        prep: ["python", "py-text", "py-collections", "py-funcs", "py-oop"], gap: "" },
      { id: "1ead2996-f4ee-4e4c-9b24-4da6574c9eca", name: "Python for Data Science", level: "Beginner", hours: 12,
        about: "From Python basics through data cleaning, NumPy, pandas and charts to a first machine learning model.",
        prep: ["python", "py-collections", "numpy", "pandas"], gap: "charts (Matplotlib, Seaborn) and scikit-learn" }
    ] },
    { title: "Data analysis", tracks: [
      { id: "4550da3c-6fff-4c38-9f39-227025eb9429", name: "Data Analyst with Python", level: "Beginner", hours: 19,
        about: "Python, statistics, hypothesis tests, A/B tests, pandas, charts and exploring a data set.",
        prep: ["pandas", "numpy", "statistics", "probability"], gap: "charts (Matplotlib, Seaborn)" },
      { id: "a24349f5-83ff-4e6f-acc4-cc9a411f3855", name: "Data Analyst with SQL", level: "Beginner", hours: 16,
        about: "Databases and SQL queries: filtering, grouping, joining tables and building reports.",
        prep: ["pandas"], gap: "SQL" },
      { id: "0cc2aa9e-3776-46ba-ba79-e1f9bcd93d65", name: "Becoming a Product Analyst with Python", level: "Intermediate", hours: 5,
        about: "Product measures, following groups of users over time, and A/B tests.",
        prep: ["pandas", "statistics", "probability"], gap: "product measures and cohort analysis" }
    ] },
    { title: "Machine learning", tracks: [
      { id: "04e3aff7-15bb-4496-a3bf-aa1b2f5d7adf", name: "Supervised Learning Foundations", level: "Beginner", hours: 10,
        about: "Preparing data, regression and classification models, and how to measure whether they work.",
        prep: ["statistics", "linear-algebra", "pandas"], gap: "scikit-learn models" },
      { id: "5c41168c-7f6b-48f8-82bb-ef3a4d86fea4", name: "Machine Learning Engineer", level: "Intermediate", hours: 16,
        about: "Pipelines, tree models, tuning, clustering, first steps in PyTorch and putting a model to use.",
        prep: ["linear-algebra", "calculus", "statistics", "numpy", "pandas"], gap: "scikit-learn, PyTorch and deployment" },
      { id: "09541846-ec20-4b2f-83af-dbc9defa49b2", name: "Deep Learning Engineer", level: "Advanced", hours: 22,
        about: "Neural networks and backpropagation, images, text, time series and generating new content.",
        prep: ["calculus", "linear-algebra", "probability", "numpy"], gap: "neural networks and deep learning libraries" }
    ] }
  ];

  function render(main, o) {
    const esc = o.esc;
    const chip = id => { const m = o.module(id); return m ? `<a class="rm-lesson" href="#/m/${m.id}">${esc(m.title)}</a>` : ""; };
    main.innerHTML = `
      <div class="crumbs"><a href="${o.home}">Home</a> / More courses</div>
      <h1>More courses on Codefinity</h1>
      <p class="lead">Learning tracks on <a href="https://codefinity.com/courses/catalog?type=tracks" target="_blank" rel="noopener">codefinity.com</a> that continue the subjects of this site. They open in a new tab.</p>
      <p class="rm-source">Codefinity is a separate paid service: its tracks are marked "only for Ultimate" (a paid plan). This site is not connected to it, and progress there is not counted here.</p>
      ${GROUPS.map(g => `
        <h2>${esc(g.title)}</h2>
        <ul class="ext-list">${g.tracks.map(t => `
          <li class="ext-card">
            <p class="ext-meta"><span class="lvl">${esc(t.level)}</span> about ${t.hours} hours · paid</p>
            <h3><a href="${BASE}${t.id}" target="_blank" rel="noopener">${esc(t.name)} <span aria-hidden="true">↗</span></a></h3>
            <p>${esc(t.about)}</p>
            <p class="ext-sub">Prepare here first:</p>
            <div class="rm-links">${t.prep.map(chip).join("")}</div>
            ${t.gap ? `<p class="ext-gap">Not taught on this site: ${esc(t.gap)}.</p>` : ""}
          </li>`).join("")}
        </ul>`).join("")}`;
  }

  window.EXTCOURSES = { render, count: () => GROUPS.reduce((n, g) => n + g.tracks.length, 0) };
})();
