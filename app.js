(function () {
  "use strict";
  var app = document.getElementById("app");
  var STEPS = ["Story", "Your call", "What happened", "The idea", "Grade it", "Fix it", "Quiz", "Take it with you"];

  // Answers live in memory only, so a refresh starts every case fresh.
  // Turn PERSIST on when answers are saved per user (login and a database).
  var PERSIST = false;
  try { if (!PERSIST) Object.keys(localStorage).forEach(function (k) { if (k.indexOf("sg:") === 0) localStorage.removeItem(k); }); } catch (e) { /* storage is optional */ }
  function load(id) {
    if (!PERSIST) return {};
    try { return JSON.parse(localStorage.getItem("sg:" + id)) || {}; } catch (e) { return {}; }
  }
  function save(id, data) {
    if (!PERSIST) return;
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
  function tableEl(rows, headers) {
    var head = headers || rows[0], body = headers ? rows : rows.slice(1);
    var caseCol = head.indexOf("Case");
    var tr = body.map(function (r) {
      return el("tr", {}, r.map(function (cell, i) {
        if (i === caseCol) {
          var links = String(cell).split(/,\s*/).map(function (n, k) {
            var a = el("a", { href: "#/case/cola-" + n }, n);
            return k ? [document.createTextNode(", "), a] : [a];
          });
          return el("td", {}, [].concat.apply([], links));
        }
        return el("td", {}, String(cell));
      }));
    });
    return el("div", { class: "table-wrap", tabindex: "0", role: "region", "aria-label": "Table" }, el("table", {}, [
      el("thead", {}, el("tr", {}, head.map(function (h) { return el("th", { scope: "col" }, h); }))),
      el("tbody", {}, tr)
    ]));
  }
  function blocks(list) {
    return list.map(function (t) { return typeof t === "string" ? el("p", {}, t) : tableEl(t.table); });
  }
  function show(nodes) { app.replaceChildren.apply(app, nodes); }

  var filter = "All";
  var TAGS = ["All", "Market", "Money", "Customer", "Go-to-market", "Business"];

  function caseRow(c) {
    var done = answers(c.id).done;
    return el("a", { class: "case-row", href: "#/case/" + c.id }, [
      el("h2", {}, (c.number ? c.number + ". " : "") + c.title),
      el("p", {}, c.summary),
      el("p", { class: "meta" }, c.company + ". " + c.tags.join(" and ") + ", " + c.minutes + " minutes." + (done ? " Done." : ""))
    ]);
  }

  function library() {
    var all = window.CASES;
    var doneCount = all.filter(function (c) { return answers(c.id).done; }).length;
    var chips = TAGS.map(function (t) {
      var b = el("button", { class: "chip", type: "button", "aria-pressed": String(filter === t) }, t);
      b.addEventListener("click", function () { filter = t; library(); });
      return b;
    });
    var shown = all.filter(function (c) { return filter === "All" || c.tags.indexOf(filter) > -1; });
    var out = [
      el("h1", {}, "Decide first. Then see what happened."),
      el("p", { class: "meta" }, doneCount + " of " + all.length + " cases done. Answers are not saved, so a refresh starts fresh."),
      el("div", { class: "chips", role: "group", "aria-label": "Filter by tag" }, chips)
    ];
    var lastSeries = null, lastPart = null;
    shown.forEach(function (c) {
      if (c.series !== lastSeries && c.series) {
        out.push(el("h2", { class: "series" }, "Cola Wars: Coke vs Pepsi"));
        out.push(el("p", {}, "24 cases on one hundred years of the same fight. Start with the map, or jump to any case."));
        out.push(el("p", {}, el("a", { class: "btn ghost small", href: "#/cola-wars" }, "Open the Cola Wars map")));
      }
      if (c.part && c.part !== lastPart) out.push(el("h3", { class: "part" }, c.part));
      lastSeries = c.series; lastPart = c.part;
      out.push(caseRow(c));
    });
    if (!shown.length) out.push(el("p", {}, "No cases with this tag yet."));
    show(out);
  }

  function colaPage() {
    var C = window.COLA;
    show([
      el("h1", {}, "Cola Wars: Coke vs Pepsi"),
      el("p", {}, "Coke and Pepsi fought for a hundred years over one drink, and each fight teaches one strategy idea. Here it is as 24 short cases. Each one stops at a decision. Make your call first, then see what happened."),
      el("h3", {}, "The one picture to hold in your head"),
      el("p", {}, "Coke and Pepsi do not mostly fill bottles. They make the syrup base (the concentrate), build the brand, and sell the base to bottlers. The bottler adds water and sweetener, fills the can, and drives it to the store."),
      tableEl(C.concentrate, ["Who", "Job", "Net sales per case", "Operating income per case", "Operating margin"]),
      el("p", { class: "meta" }, "Source: HBS case, Exhibit 4, typical U.S. figures for 2009. The brand owner keeps four times the margin on far less money tied up. That one table explains cases 7 to 10."),
      el("h3", {}, "The war in ten dates"),
      tableEl(C.dates, ["Year", "What happened", "Case"]),
      el("h3", {}, "Twelve numbers to remember"),
      tableEl(C.numbers, ["Number", "What it means", "Case"]),
      el("h3", {}, "Read the sources with care")
    ].concat(C.care.map(function (t) { return el("p", {}, t); }), [
      el("a", { class: "btn", href: "#/case/cola-1" }, "Start with case 1"),
      el("a", { class: "btn ghost", href: "#/" }, "All cases")
    ]));
  }

  function frameworkBlock(f) {
    var out = [el("h2", {}, f.name)];
    if (f.source) out.push(el("p", { class: "meta" }, f.source));
    out.push(el("h3", {}, "What it is"), el("p", {}, f.what));
    if (f.why) out.push(el("h3", {}, "Why it matters"), el("p", {}, f.why));
    if (f.extra) out = out.concat(blocks(f.extra));
    if (f.how) out.push(el("h3", {}, "How to use it"), items("ol", f.how));
    if (f.blindSpots) out.push(el("h3", {}, "Where it can fool you"), items("ul", f.blindSpots));
    return out;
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
          if (onPick) onPick(o, b);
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
      if (c.trap) add(el("p", {}, el("span", { class: "mark" }, c.trap)));
    } else if (step === 1) {
      add(el("p", {}, c.decision.question));
      var arg = el("div", { class: "argument", "aria-live": "polite" });
      var optButtons = picker("choice", c.decision.options, function (o, b) { showArgument(o, b); });
      function showArgument(o, b) {
        if (!o.case) { arg.remove(); return; }
        arg.replaceChildren(el("p", {}, o.case), el("p", {}, o.believe));
        b.after(arg);
      }
      add(optButtons);
      c.decision.options.forEach(function (o, i) { if (a.choice === o.id) showArgument(o, optButtons[i]); });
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
      add(blocks(c.happened));
    } else if (step === 3) {
      add(frameworkBlock(c.framework));
      if (c.framework.inThisCase) add(el("div", { class: "note" }, [el("p", {}, c.framework.inThisCase)]));
      if (c.lenses) add(el("div", { class: "note" }, [el("h3", {}, "Look at it through these lenses"), el("p", {}, c.lenses)]));
    } else if (step === 4) {
      add(el("p", {}, "You have seen what happened. Now judge the move, the way a Director does in a review."));
      if (c.grade.move) add(el("div", { class: "note" }, [el("h3", {}, "The move to grade"), el("p", {}, c.grade.move)]));
      add(el("p", {}, c.grade.question));
      var r1;
      add(picker("grade", c.grade.options.map(function (g) { return typeof g === "string" ? { id: g, label: g } : g; }), function () { r1.refresh(); }));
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
        var again = el("button", { class: "btn ghost small", type: "button", hidden: "" }, "Pick again");
        var buttons = q.options.map(function (label, j) {
          var b = el("button", { class: "choice", type: "button" }, label);
          b.addEventListener("click", function () { a.quiz[i] = j; mark(); keep(); });
          return b;
        });
        again.addEventListener("click", function () { delete a.quiz[i]; mark(); keep(); });
        function mark() {
          var picked = a.quiz[i];
          buttons.forEach(function (b, j) {
            b.disabled = picked != null;
            b.classList.remove("correct", "wrong");
            b.textContent = q.options[j];
            if (picked == null) return;
            if (j === q.answer) { b.classList.add("correct"); b.textContent = q.options[j] + " (right answer)"; }
            else if (j === picked) { b.classList.add("wrong"); b.textContent = q.options[j] + " (your pick)"; }
          });
          why.textContent = picked == null ? "" : q.why;
          again.hidden = picked == null;
        }
        mark();
        add(buttons);
        add(why);
        add(again);
      });
      ready = function () { return Object.keys(a.quiz).length === c.quiz.length; };
    } else {
      if (c.sayItOut) add(el("div", { class: "note" }, [el("h3", {}, "Say it out loud"), el("p", {}, c.sayItOut)]));
      add(text("takeaway", "Your one takeaway, in your own words"));
      add(el("h3", {}, "Try it at work"));
      var work = c.atWork.split(" Try this: ");
      add(el("p", {}, work[0]));
      if (work[1]) add(el("p", {}, [el("strong", {}, "Try this: "), document.createTextNode(work[1])]));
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
      if (c.sourceNote) add(el("p", {}, c.sourceNote));
      add(el("ul", {}, (c.sources || []).map(function (s) { return el("li", {}, el("a", { href: s.url, target: "_blank", rel: "noopener" }, s.label)); })));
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
        el("p", { class: "meta" }, set.questions.length + " questions" + (set.round ? ", " + set.round + " per round." : ".") + (best != null ? " Best score: " + best + " of " + (set.round || set.questions.length) + "." : ""))
      ]);
    });
    show([el("h1", {}, "Quizzes")].concat(rows));
  }

  function shuffled(list) {
    var a = list.slice();
    for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = a[k]; a[k] = a[j]; a[j] = t; }
    return a;
  }
  function quiz(set) {
    var list = set.round ? shuffled(set.questions).slice(0, set.round) : set.questions;
    var i = 0, score = 0, missed = [];
    function ask() {
      var q = list[i];
      var feedback = el("div", { "aria-live": "polite" });
      var next = el("button", { class: "btn", type: "button" }, i === list.length - 1 ? "See my score" : "Next question");
      next.disabled = true;
      next.addEventListener("click", function () { i += 1; if (i < list.length) ask(); else result(); window.scrollTo(0, 0); app.focus({ preventScroll: true }); });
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
          feedback.replaceChildren(el("div", { class: "note" }, [el("p", {}, [el("strong", {}, right ? "Spot on. " : "Not quite. "), q.why])].concat(q.from ? [el("p", { class: "meta" }, q.from)] : [])));
          next.disabled = false;
        });
        return b;
      });
      show([
        el("div", { class: "progress", "aria-hidden": "true" }, list.map(function (_, k) { return el("i", { class: k <= i ? "on" : "" }); })),
        el("p", { class: "meta" }, set.title + ", question " + (i + 1) + " of " + list.length),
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
      show([el("h1", {}, score + " of " + list.length), el("p", {}, set.title)].concat(review, [
        el("button", { class: "btn", type: "button", on: { click: function () { list = set.round ? shuffled(set.questions).slice(0, set.round) : set.questions; i = 0; score = 0; missed = []; ask(); } } }, "Try again"),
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
    else if (parts[0] === "cola-wars") colaPage();
    else library();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  window.addEventListener("hashchange", route);
  route();
})();
