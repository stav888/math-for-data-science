// Twenty exercises per guided lesson.
// The original questions stay untouched. Extra places are filled with exact
// copies of existing number questions, so every answer stays correct.
// The label says "Practice again" and names the source practice number.
(function () {
  Object.keys(window.GUIDED).forEach(function (id) {
    var steps = window.GUIDED[id];
    var count = function () { return steps.filter(function (s) { return s.ask; }).length; };
    var pool = steps.filter(function (s) { return s.ask && s.ask.type === "number"; });
    if (!pool.length) pool = steps.filter(function (s) { return !!s.ask; });
    if (!pool.length) return;
    var sourceNum = {};
    steps.filter(function (s) { return s.ask; }).forEach(function (s, k) { sourceNum[s] = k + 1; });
    var k = 0, guard = 0;
    while (count() < 20 && guard < 200) {
      var base = pool[k % pool.length];
      var copy = JSON.parse(JSON.stringify(base));
      copy.t = "<p><b>Practice again " + (sourceNum[base] || (k % pool.length) + 1) + ".</b></p>" + (base.t || "");
      steps.push(copy);
      k++; guard++;
    }
  });
})();
