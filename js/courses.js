// More courses: learning tracks that group topics of THIS site by goal.
// Every link stays on this site; `prep` = the topics (module ids) in the track, in learning order.
(function () {
  const GROUPS = [
    { title: "Python", tracks: [
      { name: "Python from scratch",
        about: "Python from the first line: variables, conditions, loops, collections, functions and classes.",
        prep: ["python", "py-text", "py-collections", "py-funcs", "py-oop"] },
      { name: "Python for data science",
        about: "From Python basics through data cleaning, NumPy, pandas and charts to a first machine learning model.",
        prep: ["python", "py-collections", "numpy", "pandas", "py-charts", "py-ml"] }
    ] },
    { title: "Data analysis", tracks: [
      { name: "Data analysis with Python",
        about: "Python, statistics, hypothesis tests, A/B tests, pandas, charts and exploring a data set.",
        prep: ["pandas", "numpy", "py-charts", "statistics", "probability"] },
      { name: "Data analysis with SQL",
        about: "Databases and SQL queries: filtering, grouping and joining tables.",
        prep: ["py-sql", "pandas"] },
      { name: "Product analytics",
        about: "Product measures, following groups of users over time, and A/B tests.",
        prep: ["py-product", "pandas", "statistics", "probability"] }
    ] },
    { title: "Machine learning", tracks: [
      { name: "Supervised learning",
        about: "Preparing data, regression and classification models, and how to measure whether they work.",
        prep: ["py-ml", "statistics", "linear-algebra", "pandas"] },
      { name: "Machine learning in practice",
        about: "Machine learning in Python and neural networks, on top of the math and statistics behind them.",
        prep: ["py-ml", "py-nn", "linear-algebra", "calculus", "statistics", "numpy"] },
      { name: "Deep learning",
        about: "Neural networks and backpropagation, with the calculus, linear algebra and probability they need.",
        prep: ["py-nn", "calculus", "linear-algebra", "probability", "numpy"] },
      { name: "Reinforcement learning",
        about: "Learning from rewards, from your first agent to Q-learning, policy gradients, PPO and RL for language models.",
        prep: ["python", "numpy", "probability", "py-nn", "py-rl"] }
    ] }
  ];

  function render(main, o) {
    const esc = o.esc;
    const chip = id => { const m = o.module(id); return m ? `<a class="rm-lesson" href="#/m/${m.id}">${esc(m.title)}</a>` : ""; };
    const first = t => { const id = t.prep.find(x => o.module(x)); return id ? `#/m/${id}` : o.home; };
    main.innerHTML = `
      <div class="crumbs"><a href="${o.home}">Home</a> / More courses</div>
      <h1>More courses</h1>
      <p class="lead">Learning tracks built from the topics of this site, grouped by goal. Follow the topics of a track in order; your progress is counted here.</p>
      ${GROUPS.map(g => `
        <h2>${esc(g.title)}</h2>
        <ul class="ext-list">${g.tracks.map(t => `
          <li class="ext-card">
            <p class="ext-meta">${t.prep.filter(x => o.module(x)).length} topics</p>
            <h3><a href="${first(t)}">${esc(t.name)} <span aria-hidden="true">→</span></a></h3>
            <p>${esc(t.about)}</p>
            <p class="ext-sub">Topics in this track:</p>
            <div class="rm-links">${t.prep.map(chip).join("")}</div>
          </li>`).join("")}
        </ul>`).join("")}`;
  }

  window.EXTCOURSES = { render, count: () => GROUPS.reduce((n, g) => n + g.tracks.length, 0) };
})();
