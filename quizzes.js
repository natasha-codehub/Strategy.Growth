/* Each question: a short story or numbers, one right answer, and why. */
window.QUIZZES = [
  {
    id: "business", title: "Business strategy", about: "How you choose to win",
    questions: [
      { q: "A startup sells 30% cheaper than rivals using investor money. Its costs are the same as theirs. Is this cost leadership?", options: ["Yes, it has the lowest price", "No, it is only a discount", "Yes, if it gets many users"], answer: 1, why: "Cost leadership means it costs you less to serve. A discount ends when the money ends." },
      { q: "Which one is a real strategic choice?", options: ["Be the best platform for every business", "Add AI features across the product", "Serve small clinics and turn away hospital chains this year"], answer: 2, why: "It says who you serve and who you do not. The others rule nothing out." },
      { q: "A shop owner takes cash instead of using any payment app. For a payment app, what is cash?", options: ["A substitute", "A supplier", "A new entrant"], answer: 0, why: "A substitute does the same job in a different way. The old habit counts." },
      { q: "Entry barriers in a market are low. What does that mean for you?", options: ["Suppliers become weaker", "New players can come in easily", "Customers cannot leave"], answer: 1, why: "Low barriers mean a high threat of new entrants." },
      { q: "Which is a blue ocean move?", options: ["Cut your price a little below rivals", "Copy the one feature rivals have and you do not", "Create something that brings in people who bought nothing like it before"], answer: 2, why: "Blue ocean means new demand. The other two fight for the same buyers." }
    ]
  },
  {
    id: "financial", title: "Financial strategy", about: "Where the money goes and what is left",
    questions: [
      { q: "Revenue ₹200. Cost of goods ₹80. Salaries, rent and marketing ₹70. Depreciation ₹10. What is EBITDA?", options: ["₹120", "₹50", "₹40"], answer: 1, why: "200 minus 80 is 120 gross profit. Minus 70 is 50. Depreciation comes after EBITDA." },
      { q: "EBITDA ₹50. Depreciation ₹10. Interest ₹8. Tax ₹8. What is net profit?", options: ["₹24", "₹32", "₹40"], answer: 0, why: "50 minus 10, minus 8, minus 8 leaves 24." },
      { q: "You sell a plan for ₹500. It costs ₹200 to deliver. What is the gross margin?", options: ["40%", "60%", "150%"], answer: 1, why: "You keep ₹300 of ₹500. That is 60%." },
      { q: "100 customers pay ₹200. A rival cuts to ₹150. If matching keeps everyone, how many can you lose by holding before matching is better?", options: ["More than 10", "More than 25", "More than 50"], answer: 1, why: "Matching earns 100 times 150, which is ₹15,000. Holding earns that with 75 customers. This counts revenue only." },
      { q: "It costs ₹1,000 to win a customer. They bring ₹200 gross profit a month. How long to earn it back?", options: ["2 months", "5 months", "10 months"], answer: 1, why: "1,000 divided by 200 is 5. This is called the payback period." },
      { q: "Revenue went up but EBITDA went down. What happened?", options: ["Costs grew faster than revenue", "Tax rates went up", "Interest payments went up"], answer: 0, why: "Tax and interest come after EBITDA, so they cannot move it." }
    ]
  },
  {
    id: "product", title: "Product strategy", about: "What to build, and in what order",
    questions: [
      { q: "Engineering can build it. It is easy to use. It would make money if sold. But nobody wants it. Which test failed?", options: ["Feasible", "Valuable", "Usable"], answer: 1, why: "Valuable asks whether people want it at all." },
      { q: "You have three things you could ship. What goes first?", options: ["The one that tests your riskiest guess cheaply", "The easiest one to build", "The one the loudest person wants"], answer: 0, why: "Learn early what could sink the plan." },
      { q: "A list of features by quarter is...", options: ["A product strategy", "A plan, which still needs a strategy behind it", "A vision"], answer: 1, why: "Strategy says which problem, for whom, and why this order." },
      { q: "Where does a PR/FAQ start?", options: ["With the technical design", "With the budget", "With the result the customer gets"], answer: 2, why: "You write the launch news first and work backwards." },
      { q: "Which one is a key result?", options: ["Launch the new checkout", "Raise repeat orders from 30% to 40% by March", "Make customers happy"], answer: 1, why: "It has a start, a target and a date. A launch is a task." }
    ]
  },
  {
    id: "gtm", title: "Go-to-market strategy", about: "Who you reach first, and how",
    questions: [
      { q: "You are launching a new business tool. Who do you go after first?", options: ["Every company that could use it", "One narrow group with a sharp problem that you can reach", "The biggest company in the market"], answer: 1, why: "Win a small group fully, then move to the next. Crossing the Chasm calls this a beachhead." },
      { q: "Warehouse staff will use your tool. The finance head pays for it. What should your pitch cover?", options: ["Only what the staff get", "Only what finance saves", "Both, because one uses it and the other pays"], answer: 2, why: "In business sales the user and the buyer are often different people." },
      { q: "You are writing your positioning. What do you work out first?", options: ["What customers would use if you did not exist", "Your tagline", "Your ad budget"], answer: 0, why: "April Dunford starts with the alternatives. They show what makes you different." },
      { q: "Channel A costs ₹1,000 per customer, who brings ₹1,200 gross profit. Channel B costs ₹3,000, and brings ₹12,000. Which is better?", options: ["A, because it is cheaper", "B, because it earns far more for each rupee spent", "They are the same"], answer: 1, why: "A returns 1.2 times the spend. B returns 4 times." },
      { q: "A free trial is part of a launch. What is it?", options: ["The whole strategy", "One move to get people to try, inside a larger plan", "A pricing model that never needs to change"], answer: 1, why: "Ask what happens when the free period ends." }
    ]
  }
];
