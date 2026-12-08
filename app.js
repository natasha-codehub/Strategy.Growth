(function () {
  "use strict";
  var app = document.getElementById("app");
  var STEPS = ["Story", "Your call", "What happened", "The idea", "Grade it", "Fix it", "Quiz", "Take it with you"];

  function load(id) {
    try { return JSON.parse(localStorage.getItem("sg:" + id)) || {}; } catch (e) { return {}; }
  }
  function save(id, data) {
    try { localStorage.setItem("sg:" + id, JSON.stringify(data)); } catch (e) { /* storage is optional */ }
  }
  var memory = {};
  function answers(id) { return memory[id] || (memory[id] = load(id)); }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "on") Object.keys(attrs.on).forEach(function (ev) { node.addEventListener(ev, attrs.on[ev]); });
      else if (attrs[k] !== false && attrs[k] != null) node.setAttribute(k, attrs[k]);
    });
    [].concat(children == null ? [] : children).forEach(function (c) {
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }
  function paras(list) { return list.map(function (t) { return el("p", {}, t); }); }
  function items(tag, list) { return el(tag, {}, list.map(function (t) { return el("li", {}, t); })); }
  function show(nodes) { app.replaceChildren.apply(app, nodes); }

  function library() {
    var rows = window.CASES.map(function (c) {
      var done = answers(c.id).done;
      return el("a", { class: "case-row", href: "#/case/" + c.id }, [
        el("h2", {}, c.title),
        el("p", {}, c.summary),
        el("p", { class: "meta" }, c.company + ". " + c.tags.join(" and ") + ", " + c.minutes + " minutes." + (done ? " Done." : ""))
      ]);
    });
    show([el("h1", {}, "Decide first. Then see what happened.")].concat(rows, [
      el("h3", {}, "Coming next, one at a time"),
      el("ul", { class: "next" }, ["Reading the market: five forces", "Red ocean and blue ocean", "Money: how a free product earns"].map(function (t) { return el("li", {}, t); }))
    ]));
  }

  function frameworkBlock(f) {
    return [
      el("h2", {}, f.name),
      el("p", { class: "meta" }, f.source),
      el("h3", {}, "What it is"), el("p", {}, f.what),
      el("h3", {}, "Why it matters"), el("p", {}, f.why),
      el("h3", {}, "How to use it"), items("ol", f.how),
      el("h3", {}, "Where it can fool you"), items("ul", f.blindSpots)
    ];
  }

  function frameworks() {
    var out = [el("h1", {}, "Framework shelf")];
    window.CASES.forEach(function (c) { out = out.concat(frameworkBlock(c.framework)); });
    show(out);
  }

  function player(c, step) {
    var a = answers(c.id);
    var body = el("section", {});
    var next = el("button", { class: "btn", type: "button" }, step === STEPS.length - 1 ? "Finish case" : "Continue");
    var ready = function () { return true; };
    function check() { next.disabled = !ready(); }
    function keep() { save(c.id, a); check(); }

    function text(key, label) {
      var id = "t-" + key;
      var area = el("textarea", { id: id, on: { input: function () { a[key] = area.value; keep(); } } });
      area.value = a[key] || "";
      return [el("label", { for: id }, label), area];
    }
    function has(key) { return !!(a[key] && String(a[key]).trim()); }
    function picker(key, options, onPick) {
      var buttons = options.map(function (o) {
        var b = el("button", { class: "choice", type: "button", "aria-pressed": String(a[key] === o.id) }, o.label);
        b.addEventListener("click", function () {
          a[key] = o.id;
          buttons.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true");
          keep();
          if (onPick) onPick();
        });
        return b;
      });
      return buttons;
    }
    function reveal(buttonLabel, key, canShow, content) {
      var holder = el("div", { "aria-live": "polite" });
      var btn = el("button", { class: "btn ghost", type: "button" }, buttonLabel);
      function open() { holder.replaceChildren(el("div", { class: "note" }, content())); btn.hidden = true; }
      btn.addEventListener("click", function () { a[key] = true; keep(); open(); });
      function refresh() { btn.disabled = !canShow(); }
      if (a[key]) open();
      refresh();
      return { nodes: [btn, holder], refresh: refresh };
    }
    function add(nodes) { [].concat(nodes).forEach(function (n) { body.appendChild(n); }); }

    if (step === 0) {
      add(paras(c.story));
      add(el("p", {}, el("span", { class: "mark" }, c.trap)));
    } else if (step === 1) {
      add(el("p", {}, c.decision.question));
      add(picker("choice", c.decision.options));
      add(text("giveUp", c.decision.giveUp));
      ready = function () { return has("choice") && has("giveUp"); };
    } else if (step === 2) {
      var mine = c.decision.options.filter(function (o) { return o.id === a.choice; })[0];
      if (mine) add(el("div", { class: "note" }, [el("p", {}, "You chose: " + mine.label + "."), el("p", {}, mine.after)]));
      if (mine && mine.money) add(el("div", { class: "note" }, [
        el("h3", {}, mine.money.title),
        items("ul", mine.money.lines),
        el("p", {}, el("span", { class: "mark" }, mine.money.point)),
        el("p", {}, mine.money.watch),
        el("p", {}, mine.money.ask)
      ]));
      add(paras(c.happened));
    } else if (step === 3) {
      add(frameworkBlock(c.framework));
      add(el("div", { class: "note" }, [el("p", {}, c.framework.inThisCase)]));
    } else if (step === 4) {
      add(el("p", {}, c.grade.question));
      var r1;
      add(picker("grade", c.grade.options.map(function (g) { return { id: g, label: g }; }), function () { r1.refresh(); }));
      add(text("gradeWhy", c.grade.why));
      r1 = reveal("Show my grade", "sawGrade", function () { return has("grade") && has("gradeWhy"); }, function () { return [el("p", {}, c.grade.oneView)]; });
      add(r1.nodes);
      body.addEventListener("input", r1.refresh);
      ready = function () { return !!a.sawGrade; };
    } else if (step === 5) {
      add(text("fix", c.fix.question));
      var r2 = reveal("Show one possible answer", "sawFix", function () { return has("fix"); }, function () { return [items("ul", c.fix.oneAnswer)]; });
      add(r2.nodes);
      body.addEventListener("input", r2.refresh);
      ready = function () { return !!a.sawFix; };
    } else if (step === 6) {
      a.quiz = a.quiz || {};
      c.quiz.forEach(function (q, i) {
        add(el("h3", {}, q.q));
        var why = el("p", { "aria-live": "polite" });
        var buttons = q.options.map(function (label, j) {
          var b = el("button", { class: "choice", type: "button" }, label);
          b.addEventListener("click", function () { a.quiz[i] = j; mark(); keep(); });
          return b;
        });
        function mark() {
          var picked = a.quiz[i];
          if (picked == null) return;
          buttons.forEach(function (b, j) {
            b.disabled = true;
            if (j === q.answer) { b.classList.add("correct"); b.textContent = q.options[j] + " (right answer)"; }
            else if (j === picked) { b.classList.add("wrong"); b.textContent = q.options[j] + " (your pick)"; }
          });
          why.textContent = q.why;
        }
        mark();
        add(buttons);
        add(why);
      });
      ready = function () { return Object.keys(a.quiz).length === c.quiz.length; };
    } else {
      add(text("takeaway", "Your one takeaway, in your own words"));
      add(el("h3", {}, "Try it at work"));
      add(el("p", {}, c.atWork));
      add(text("atWork", "Your notes"));
      var status = el("p", { "aria-live": "polite" });
      add(el("button", { class: "btn ghost", type: "button", on: { click: function () {
        var out = summary(c, a);
        function fallback() {
          var box = el("textarea", { "aria-label": "Your answers" });
          box.value = out;
          status.replaceChildren("Copy the text below.", box);
        }
        if (!navigator.clipboard) return fallback();
        navigator.clipboard.writeText(out).then(function () { status.textContent = "Answers copied. Paste them to Claude for feedback."; }, fallback);
      } } }, "Copy my answers"));
      add(status);
      add(el("h3", {}, "Sources"));
      add(el("ul", {}, c.sources.map(function (s) { return el("li", {}, el("a", { href: s.url, target: "_blank", rel: "noopener" }, s.label)); })));
      ready = function () { return has("takeaway"); };
    }

    next.addEventListener("click", function () {
      if (step === STEPS.length - 1) { a.done = true; save(c.id, a); location.hash = "#/"; }
      else location.hash = "#/case/" + c.id + "/" + (step + 1);
    });
    body.addEventListener("input", check);
    check();

    var back = step > 0 ? el("button", { class: "btn ghost", type: "button", on: { click: function () { location.hash = "#/case/" + c.id + "/" + (step - 1); } } }, "Back") : "";

    show([
      el("div", { class: "progress", "aria-hidden": "true" }, STEPS.map(function (_, i) { return el("i", { class: i <= step ? "on" : "" }); })),
      el("p", { class: "meta" }, c.company + ", step " + (step + 1) + " of " + STEPS.length),
      el("h1", {}, step === 0 ? c.title : STEPS[step]),
      body, next, back
    ]);
  }

  function summary(c, a) {
    var choice = c.decision.options.filter(function (o) { return o.id === a.choice; })[0];
    var score = c.quiz.filter(function (q, i) { return a.quiz && a.quiz[i] === q.answer; }).length;
    return [
      "Case: " + c.title,
      "My choice: " + (choice ? choice.label : ""),
      "What I give up: " + (a.giveUp || ""),
      "My grade: " + (a.grade || "") + ". " + (a.gradeWhy || ""),
      "My three moves: " + (a.fix || ""),
      "Quiz: " + score + " of " + c.quiz.length,
      "Takeaway: " + (a.takeaway || ""),
      "At work: " + (a.atWork || "")
    ].join("\n");
  }

  function quizzes() {
    var rows = window.QUIZZES.map(function (set) {
      var best = answers("quiz-" + set.id).best;
      return el("a", { class: "case-row", href: "#/quiz/" + set.id }, [
        el("h2", {}, set.title),
        el("p", {}, set.about),
        el("p", { class: "meta" }, set.questions.length + " questions." + (best != null ? " Best score: " + best + " of " + set.questions.length + "." : ""))
      ]);
    });
    show([el("h1", {}, "Quizzes")].concat(rows));
  }

  function quiz(set) {
    var i = 0, score = 0, missed = [];
    function ask() {
      var q = set.questions[i];
      var feedback = el("div", { "aria-live": "polite" });
      var next = el("button", { class: "btn", type: "button" }, i === set.questions.length - 1 ? "See my score" : "Next question");
      next.disabled = true;
      next.addEventListener("click", function () { i += 1; if (i < set.questions.length) ask(); else result(); window.scrollTo(0, 0); app.focus({ preventScroll: true }); });
      var buttons = q.options.map(function (label, j) {
        var b = el("button", { class: "choice", type: "button" }, label);
        b.addEventListener("click", function () {
          var right = j === q.answer;
          if (right) score += 1; else missed.push(q);
          buttons.forEach(function (x, k) {
            x.disabled = true;
            if (k === q.answer) { x.classList.add("correct"); x.textContent = q.options[k] + " (right answer)"; }
            else if (k === j) { x.classList.add("wrong"); x.textContent = q.options[k] + " (your pick)"; }
          });
          feedback.replaceChildren(el("div", { class: "note" }, [el("p", {}, [el("strong", {}, right ? "Spot on. " : "Not quite. "), q.why])]));
          next.disabled = false;
        });
        return b;
      });
      show([
        el("div", { class: "progress", "aria-hidden": "true" }, set.questions.map(function (_, k) { return el("i", { class: k <= i ? "on" : "" }); })),
        el("p", { class: "meta" }, set.title + ", question " + (i + 1) + " of " + set.questions.length),
        el("h2", {}, q.q)
      ].concat(buttons, [feedback, next]));
    }
    function result() {
      var a = answers("quiz-" + set.id);
      a.best = Math.max(score, a.best || 0);
      save("quiz-" + set.id, a);
      var review = missed.length ? [el("h3", {}, "Go over these")].concat(missed.map(function (q) {
        return el("div", { class: "note" }, [el("p", {}, q.q), el("p", {}, [el("strong", {}, q.options[q.answer] + ". "), q.why])]);
      })) : [];
      show([el("h1", {}, score + " of " + set.questions.length), el("p", {}, set.title)].concat(review, [
        el("button", { class: "btn", type: "button", on: { click: function () { i = 0; score = 0; missed = []; ask(); } } }, "Try again"),
        el("button", { class: "btn ghost", type: "button", on: { click: function () { location.hash = "#/quizzes"; } } }, "All quizzes")
      ]));
    }
    ask();
  }

  function route() {
    var parts = location.hash.replace(/^#\//, "").split("/");
    if (parts[0] === "case") {
      var c = window.CASES.filter(function (x) { return x.id === parts[1]; })[0];
      var step = Math.max(0, Math.min(STEPS.length - 1, parseInt(parts[2], 10) || 0));
      if (c) {
        // A step opens only after the decision is made, so nothing is spoiled.
        var a = answers(c.id);
        if (step > 1 && !(a.choice && a.giveUp)) step = 1;
        player(c, step);
      } else library();
    } else if (parts[0] === "quiz") {
      var set = window.QUIZZES.filter(function (x) { return x.id === parts[1]; })[0];
      if (set) quiz(set); else quizzes();
    } else if (parts[0] === "quizzes") quizzes();
    else if (parts[0] === "frameworks") frameworks();
    else library();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  window.addEventListener("hashchange", route);
  route();
})();
