window.CASES = window.CASES || [];
window.CASES.push({
  id: "jio",
  title: "Free calls, forever",
  company: "Jio, 2016",
  tags: ["Market", "Money"],
  minutes: 15,
  summary: "A newcomer makes your main product free. What do you do?",

  story: [
    "It is September 2016. You run strategy at a big Indian telecom company.",
    "Your best money has always come from voice calls.",
    "Today a new player, Jio, says its voice calls will be free. Forever.",
    "Its data is about ₹50 a GB. The industry average is about ₹250.",
    "To start, everything is free until 31 December.",
    "Reliance says it has put about ₹1.5 lakh crore into the network."
  ],
  trap: "It is tempting to say \"this is just a launch offer, it will end\". The free calls were promised for good.",

  decision: {
    question: "What do you do?",
    options: [
      { id: "match", case: "Customers hear free and you answer with the same price, so nobody has a reason to leave. You keep your base while Jio is still unproven.", believe: "This works if you can pay for the lower price for years, and Jio's money runs out before yours.", label: "Match Jio's prices", after: "You keep more customers, but your profit falls. This only works if you can pay for it for years." },
      { id: "hold", case: "You keep your high-paying customers, who care about calls that connect. Better service gives them a reason to stay without a price war.", believe: "You are betting that enough of them value a network that works over a price that is free.", label: "Hold your price and sell better service", after: "Some customers will stay for quality. My view: against free, service alone rarely holds the mass market.",
        money: {
          title: "The money check (made-up numbers)",
          lines: [
            "100 customers pay ₹200 each. That is ₹20,000.",
            "Cut to ₹100 and keep all of them: ₹10,000.",
            "Hold at ₹200 and lose 30: ₹14,000."
          ],
          point: "Holding wins on revenue as long as you keep more than half, and they still pay ₹200.",
          watch: "Watch the second SIM. A customer can stay with you and still move their spending to Jio.",
          ask: "So who stays, and who are you ready to lose?"
        } },
      { id: "merge", case: "Two operators together are bigger and cheaper to run. A bigger network can face a new rival with more muscle.", believe: "This works if the merger closes fast and customers stay put while the two networks are joined.", label: "Merge with another operator", after: "You gain size and cut costs. You give up control, and customers can leave while you are busy merging." }
    ],
    giveUp: "What do you give up with this choice?"
  },

  happened: [
    "Jio signed up about 1.6 crore users in its first month.",
    "The free period was stretched to 31 March 2017. Rivals cut their prices.",
    "Airtel bought smaller players, including Telenor India, and spent more on its network. By May 2018 it had kept its market share.",
    "Aircel filed for bankruptcy in February 2018.",
    "Vodafone and Idea completed their merger in August 2018.",
    "A crowded market became three large private players, plus state-owned BSNL."
  ],

  framework: {
    name: "Porter's three ways to win",
    source: "Michael Porter, Competitive Strategy (1980)",
    what: "You can be the cheapest to run, be different enough to charge more, or serve one narrow group very well.",
    why: "Each one asks for different spending. If you try all three, you often end up average at all of them.",
    how: [
      "Write down why a customer picks you today.",
      "Choose one of the three.",
      "Check your costs. If you say cheapest, is your cost truly lower?",
      "Write what you will stop doing because of the choice."
    ],
    blindSpots: [
      "A low price is not a low cost. A discount paid for by a rich parent can look the same from outside.",
      "The three boxes describe where you stand. They do not tell you how customers will change.",
      "Some companies manage low cost and difference together. Treat the rule as a warning, not a law."
    ],
    inThisCase: "Jio built a new 4G network where calls travel as data, so one more call cost it very little. It also had the money of a large group behind it. You need both facts to explain the price."
  },

  grade: {
    move: "In 2016 Jio launched a new 4G network. It gave calls away free and charged for data instead.",
    question: "How good was this move? Pick a letter, then say why in two lines.",
    options: [
      { id: "A", label: "A. Great move. It worked, and the edge should last." },
      { id: "B", label: "B. Good move, with a catch. It worked, but it is easy to copy or it has a cost." },
      { id: "C", label: "C. Mixed. It helped for a while, then caused trouble." },
      { id: "D", label: "D. Weak move. It failed or did damage." }
    ],
    why: "Say why in two lines. Did it work? Will the edge last?",
    oneView: "My grade: A minus. Jio changed what people pay for, from calls to data, and weak rivals could not keep up. The minus is that this move needs very deep pockets."
  },

  fix: {
    question: "You are Airtel in 2016. Write your first three moves, in order.",
    oneAnswer: [
      "Protect the customers who pay the most.",
      "Move money into the 4G network, even if profit hurts for a while.",
      "Buy weaker players to get their airwaves and customers.",
      "Say no to: chasing every low-paying user."
    ]
  },

  quiz: [
    { q: "Why could one more call cost Jio so little?", options: ["Calls travelled as data on its new 4G network", "It charged more for roaming", "It had fewer users"], answer: 0, why: "The network was built for data. A call is a small amount of data." },
    { q: "A rival with the same costs copies Jio's price. What is that?", options: ["Cost leadership", "A discount", "A niche strategy"], answer: 1, why: "Cost leadership means it costs you less to serve." },
    { q: "What did Jio's huge spend do to the next would-be newcomer?", options: ["Made entry easier", "Made entry much more expensive", "Nothing"], answer: 1, why: "This is an entry barrier, one of Porter's five forces." },
    { q: "Mergers mainly changed which force?", options: ["Substitutes", "Rivalry between existing players", "Supplier power"], answer: 1, why: "Fewer players means a different kind of fight." }
  ],

  atWork: "Pick one Avalara product you work on, such as filing or exemption certificates. Write how it wins: cheapest, different or built for a niche. Now imagine a small rival cutting price hard, the way Jio did. Try this: write the one customer group you would protect and the one you would let go.",

  sources: [
    { label: "Jio media release, 2 September 2016", url: "https://www.ril.com/sites/default/files/2023-01/Media-Release-JIO-02092016.pdf" },
    { label: "Business Standard on data prices at launch", url: "https://www.business-standard.com/article/companies/jio-launches-mother-of-all-telecom-battles-116090200007_1.html" },
    { label: "Dawn on the investment", url: "https://www.dawn.com/news/1283491/big-shake-up-in-indias-telecom-market" },
    { label: "The Hans India on first month sign-ups", url: "https://www.thehansindia.com/posts/index/Editors-Desk/2017-07-22/Jio-Revolution-20/313871" },
    { label: "Business Today on Airtel, May 2018", url: "https://www.businesstoday.in/amp/specials/fastest-emerging-companies-2018/story/bharti-airtel-telecom-market-revenue-market-share-airtel-gopal-vittal-107035-2018-05-15" },
    { label: "Capacity Media on the Vodafone Idea merger", url: "https://capacitymedia.com/article/29otawlf81flwk00g9qtc/news/completion-of-vodafone-idea-merger-takes-indian-mobile-market-from-11-to-three" }
  ]
});
