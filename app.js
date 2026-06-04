const topics = [
  {
    id: "complexity",
    name: "Time Complexity",
    level: "Foundation",
    time: "20 min",
    icon: "clock",
    summary: "Learn how to estimate speed without running code. This helps you choose an approach before writing it.",
    concepts: ["Big O", "input size", "loops", "tradeoffs"],
    steps: [
      "Name the input size. For an array, call the length n.",
      "Count how many times the main work repeats as n grows.",
      "Ignore small constants. 2n still grows like n.",
      "Keep the fastest growing part. n squared dominates n."
    ],
    mistake: "Do not memorize Big O as a label. Always ask: if the input doubles, how much more work happens?",
    practice: "Look at a loop inside another loop over the same array. Explain why it is O(n squared), then rewrite the idea in plain English.",
    pseudo: "for i from 0 to n - 1:\n  for j from 0 to n - 1:\n    compare items[i] and items[j]\n\nMain work repeats n * n times.",
    trace: [
      { active: [0], found: [], text: "Start with input size n. Here n is 6 because there are six values." },
      { active: [0, 1], found: [], text: "One loop looks at each value once, so work grows with n." },
      { active: [0, 1, 2, 3, 4, 5], found: [], text: "Nested loops compare many pairs, so the repeated work can become n squared." }
    ]
  },
  {
    id: "arrays",
    name: "Arrays",
    level: "Core structure",
    time: "25 min",
    icon: "grid",
    summary: "Arrays store items in order. Most interview problems start by scanning, indexing, or transforming an array.",
    concepts: ["index", "scan", "window", "in-place"],
    steps: [
      "Write down what each index means.",
      "Scan from left to right and keep only the state you need.",
      "Use extra memory when clarity matters, then optimize if needed.",
      "Check empty arrays and one-item arrays."
    ],
    mistake: "Many bugs come from using the value as if it were the index. Say both names out loud while tracing.",
    practice: "Find the largest number in an array. Trace your answer with [4, 1, 8, 3, 7].",
    pseudo: "best = nums[0]\nfor value in nums:\n  if value > best:\n    best = value\nreturn best",
    trace: [
      { active: [0], found: [0], text: "Begin with the first value as the best answer so far." },
      { active: [1, 2], found: [2], text: "When 8 appears, replace the best answer." },
      { active: [3, 4], found: [2], text: "Finish the scan. Nothing beats 8, so return it." }
    ]
  },
  {
    id: "strings",
    name: "Strings",
    level: "Core structure",
    time: "25 min",
    icon: "type",
    summary: "Strings are arrays of characters with extra rules. Learn counting, slicing, and comparing carefully.",
    concepts: ["characters", "frequency", "substring", "case"],
    steps: [
      "Clarify whether uppercase and lowercase are different.",
      "Decide if spaces or punctuation matter.",
      "Use a frequency map when the order does not matter.",
      "Use two pointers when comparing from both ends."
    ],
    mistake: "Do not jump straight to code. String problems often hide small rules in the wording.",
    practice: "Decide whether 'listen' and 'silent' are anagrams by counting characters.",
    pseudo: "count = empty map\nfor char in first:\n  count[char] += 1\nfor char in second:\n  count[char] -= 1\nreturn every count is zero",
    trace: [
      { active: [0, 1], found: [], text: "Count each character in the first word." },
      { active: [2, 3], found: [], text: "Subtract counts while reading the second word." },
      { active: [0, 1, 2, 3, 4, 5], found: [5], text: "If every count returns to zero, the words use the same letters." }
    ]
  },
  {
    id: "hashmaps",
    name: "Hash Maps",
    level: "Problem solver",
    time: "30 min",
    icon: "hash",
    summary: "Hash maps let you remember what you have seen so you can avoid repeated searching.",
    concepts: ["key", "value", "lookup", "frequency"],
    steps: [
      "Choose the key: what do you need to find quickly later?",
      "Choose the value: what information should the key remember?",
      "Update the map while scanning the input once.",
      "Use contains or get before doing slower searches."
    ],
    mistake: "A map is not just for counting. It can store index, last seen position, best score, or a whole object.",
    practice: "Solve two sum: find two numbers that add to 10 in [2, 7, 5, 3].",
    pseudo: "seen = empty map\nfor index, value in nums:\n  need = target - value\n  if need in seen:\n    return [seen[need], index]\n  seen[value] = index",
    trace: [
      { active: [0], found: [], text: "See 2. You need 8 later, so store 2." },
      { active: [1], found: [0, 1], text: "See 7. You need 3 later, so store 7." },
      { active: [3], found: [1, 3], text: "See 3. The map already has 7, so the pair is found." }
    ]
  },
  {
    id: "twopointers",
    name: "Two Pointers",
    level: "Pattern",
    time: "30 min",
    icon: "arrows",
    summary: "Two pointers move through data from two positions. This pattern is powerful for sorted arrays and strings.",
    concepts: ["left", "right", "sorted", "move rule"],
    steps: [
      "Place pointers where the useful comparison begins.",
      "Compare the two values or characters.",
      "Move exactly one pointer based on a clear rule.",
      "Stop when the pointers cross or the answer is found."
    ],
    mistake: "The hard part is not the pointers. It is writing the movement rule before coding.",
    practice: "In sorted [1, 2, 4, 7, 11], find whether two values sum to 9.",
    pseudo: "left = 0\nright = n - 1\nwhile left < right:\n  sum = nums[left] + nums[right]\n  if sum == target: return true\n  if sum < target: left += 1\n  else: right -= 1",
    trace: [
      { active: [0, 5], found: [], text: "Start at both ends. The current sum is too high, so move the right pointer left." },
      { active: [0, 3], found: [], text: "Now the sum is 8, too low, so move the left pointer right." },
      { active: [1, 3], found: [1, 3], text: "2 + 7 equals 9. The answer is found." }
    ]
  },
  {
    id: "recursion",
    name: "Recursion",
    level: "Thinking tool",
    time: "35 min",
    icon: "repeat",
    summary: "Recursion solves a problem by solving a smaller version of the same problem.",
    concepts: ["base case", "smaller problem", "call stack", "return"],
    steps: [
      "Define the smallest input you can answer immediately.",
      "Describe how to shrink the problem.",
      "Trust the smaller call to return the correct result.",
      "Combine the smaller answer with the current step."
    ],
    mistake: "Do not start with the stack in your head. Start with the base case and the smaller problem.",
    practice: "Write factorial(4) as 4 * factorial(3), then keep shrinking until factorial(1).",
    pseudo: "factorial(n):\n  if n == 1:\n    return 1\n  return n * factorial(n - 1)",
    trace: [
      { active: [4], found: [], text: "factorial(4) waits for factorial(3)." },
      { active: [3, 2, 1], found: [1], text: "The base case factorial(1) returns 1." },
      { active: [1, 2, 3, 4], found: [4], text: "Answers return upward: 2, then 6, then 24." }
    ]
  },
  {
    id: "sorting",
    name: "Sorting",
    level: "Core pattern",
    time: "30 min",
    icon: "arrows",
    summary: "Sorting puts data in useful order. Once ordered, many hard problems become pointer or binary search problems.",
    concepts: ["compare", "swap", "stable", "O(n log n)"],
    steps: [
      "Ask whether changing the original order is allowed.",
      "Sort when order helps you compare neighbors or move pointers.",
      "Remember that comparison sorting usually costs O(n log n).",
      "After sorting, scan once for the actual answer."
    ],
    mistake: "Sorting is powerful, but it can destroy original positions. Store indexes first if the answer needs them.",
    practice: "Sort [5, 1, 4, 2], then explain how the sorted order makes finding duplicates easier.",
    pseudo: "sort(nums)\nfor i from 1 to n - 1:\n  if nums[i] == nums[i - 1]:\n    return true\nreturn false",
    trace: [
      { active: [0, 1], found: [], text: "Compare nearby values while arranging the list." },
      { active: [1, 2, 3], found: [], text: "After sorting, related values sit next to each other." },
      { active: [2, 3], found: [3], text: "A single scan can now spot duplicates or gaps." }
    ]
  },
  {
    id: "binarysearch",
    name: "Binary Search",
    level: "Search pattern",
    time: "30 min",
    icon: "hash",
    summary: "Binary search repeatedly removes half of the search space. It works when the answer direction is ordered.",
    concepts: ["left", "right", "middle", "half"],
    steps: [
      "Confirm the data or answer space is ordered.",
      "Choose left and right boundaries.",
      "Check the middle value.",
      "Keep the half that can still contain the answer."
    ],
    mistake: "Binary search is not only for arrays. It can search any numeric answer range when true and false form a clean boundary.",
    practice: "Find 7 in [1, 3, 5, 7, 9, 11] by checking the middle first.",
    pseudo: "left = 0\nright = n - 1\nwhile left <= right:\n  mid = floor((left + right) / 2)\n  if nums[mid] == target: return mid\n  if nums[mid] < target: left = mid + 1\n  else: right = mid - 1",
    trace: [
      { active: [0, 5], found: [], text: "The answer must be between left and right." },
      { active: [2], found: [], text: "Middle value 5 is too small, so discard the left half." },
      { active: [3], found: [3], text: "Middle value 7 matches the target." }
    ]
  },
  {
    id: "stacksqueues",
    name: "Stacks & Queues",
    level: "Data structure",
    time: "30 min",
    icon: "repeat",
    summary: "Stacks remember the most recent item. Queues process the oldest item first.",
    concepts: ["push", "pop", "FIFO", "LIFO"],
    steps: [
      "Use a stack when the newest unfinished thing matters.",
      "Use a queue when items must be handled in arrival order.",
      "Trace the exact moment an item enters and leaves.",
      "Check what happens when the structure is empty."
    ],
    mistake: "Do not use a stack just because it is familiar. Match the structure to the order of work.",
    practice: "Use a stack to check whether parentheses in '(()())' are balanced.",
    pseudo: "stack = []\nfor char in text:\n  if char == '(':\n    push char\n  if char == ')':\n    if stack empty: return false\n    pop\nreturn stack empty",
    trace: [
      { active: [0, 1], found: [], text: "Opening parentheses go onto the stack." },
      { active: [2], found: [1], text: "A closing parenthesis removes the newest opening one." },
      { active: [5], found: [5], text: "Balanced means the stack is empty at the end." }
    ]
  },
  {
    id: "linkedlists",
    name: "Linked Lists",
    level: "Data structure",
    time: "35 min",
    icon: "arrows",
    summary: "Linked lists store nodes connected by pointers. Problems focus on careful pointer movement.",
    concepts: ["node", "next", "dummy", "slow fast"],
    steps: [
      "Draw each node and its next pointer.",
      "Use a dummy node when building or deleting near the head.",
      "Move pointers in the safest order.",
      "Use slow and fast pointers for middle or cycle problems."
    ],
    mistake: "The common bug is losing the rest of the list. Save next before changing pointers.",
    practice: "Explain how to reverse 1 -> 2 -> 3 by moving one pointer at a time.",
    pseudo: "prev = null\ncurrent = head\nwhile current:\n  nextNode = current.next\n  current.next = prev\n  prev = current\n  current = nextNode\nreturn prev",
    trace: [
      { active: [0], found: [], text: "Start with previous as null and current at the head." },
      { active: [1, 2], found: [0], text: "Reverse one link, then move both pointers forward." },
      { active: [3, 4], found: [4], text: "When current is null, previous is the new head." }
    ]
  },
  {
    id: "trees",
    name: "Trees",
    level: "Data structure",
    time: "40 min",
    icon: "grid",
    summary: "Trees organize values as parent and child nodes. Most tree work is traversal plus a small rule.",
    concepts: ["root", "leaf", "DFS", "BFS"],
    steps: [
      "Define what you do at one node.",
      "Visit left and right children with DFS, or level by level with BFS.",
      "Return useful information to the parent.",
      "Handle null nodes as a normal base case."
    ],
    mistake: "Do not try to solve the whole tree at once. Solve one node, then reuse that logic for children.",
    practice: "Find the maximum depth of a tree by asking each child for its depth.",
    pseudo: "depth(node):\n  if node is null: return 0\n  left = depth(node.left)\n  right = depth(node.right)\n  return 1 + max(left, right)",
    trace: [
      { active: [0], found: [], text: "Start at the root and ask both children for answers." },
      { active: [1, 2], found: [], text: "Each child repeats the same question for its own children." },
      { active: [0, 1, 2], found: [0], text: "The root combines child answers into the final depth." }
    ]
  },
  {
    id: "graphs",
    name: "Graphs",
    level: "Data structure",
    time: "45 min",
    icon: "hash",
    summary: "Graphs model connections. Use them for networks, dependencies, grids, and shortest path style problems.",
    concepts: ["node", "edge", "visited", "BFS DFS"],
    steps: [
      "Build or identify the neighbors for each node.",
      "Keep a visited set so you do not loop forever.",
      "Use DFS to explore deeply, BFS for shortest steps in unweighted graphs.",
      "Process each node and each edge at most once when possible."
    ],
    mistake: "Forgetting visited is the classic graph bug. Cycles make repeated work explode.",
    practice: "Given friends A-B, B-C, A-D, list the BFS order starting at A.",
    pseudo: "queue = [start]\nvisited = set(start)\nwhile queue not empty:\n  node = queue.pop_front()\n  for next in neighbors[node]:\n    if next not in visited:\n      visited.add(next)\n      queue.push(next)",
    trace: [
      { active: [0], found: [0], text: "Start with one node in the queue and mark it visited." },
      { active: [1, 3], found: [0, 1, 3], text: "Add unvisited neighbors for future processing." },
      { active: [2], found: [0, 1, 2, 3], text: "Continue until the queue is empty." }
    ]
  },
  {
    id: "dp",
    name: "Dynamic Programming",
    level: "Advanced pattern",
    time: "50 min",
    icon: "grid",
    summary: "Dynamic programming saves answers to repeated smaller problems so you do not solve them again.",
    concepts: ["state", "transition", "memo", "table"],
    steps: [
      "Define the state: what small question are you answering?",
      "Write the transition: how does this state depend on earlier states?",
      "Choose memoization or a table.",
      "Fill states in an order where dependencies are already known."
    ],
    mistake: "Do not start by drawing a table. First write the exact meaning of one cell or memo key.",
    practice: "For climbing stairs, define ways[i] as the number of ways to reach step i.",
    pseudo: "ways[0] = 1\nways[1] = 1\nfor i from 2 to n:\n  ways[i] = ways[i - 1] + ways[i - 2]\nreturn ways[n]",
    trace: [
      { active: [0, 1], found: [0, 1], text: "Base answers are known first." },
      { active: [2, 3], found: [2], text: "Each new answer reuses the two previous answers." },
      { active: [4, 5], found: [5], text: "The table grows until it reaches the target step." }
    ]
  }
];

const values = [2, 7, 5, 3, 11, 4];
const completed = new Set(JSON.parse(localStorage.getItem("algorithmCrackCompleted") || "[]"));
let currentTopic = topics[0];
let traceIndex = 0;

const topicNav = document.querySelector("#topicNav");
const lessonLevel = document.querySelector("#lessonLevel");
const lessonTitle = document.querySelector("#lessonTitle");
const lessonSummary = document.querySelector("#lessonSummary");
const conceptStrip = document.querySelector("#conceptStrip");
const mentalModelText = document.querySelector("#mentalModelText");
const whyWorksText = document.querySelector("#whyWorksText");
const exampleText = document.querySelector("#exampleText");
const stepList = document.querySelector("#stepList");
const mistakeText = document.querySelector("#mistakeText");
const practicePrompt = document.querySelector("#practicePrompt");
const pseudoCode = document.querySelector("#pseudoCode");
const visualTitle = document.querySelector("#visualTitle");
const traceLabel = document.querySelector("#traceLabel");
const algorithmVisual = document.querySelector("#algorithmVisual");
const traceText = document.querySelector("#traceText");
const runtimeGrid = document.querySelector("#runtimeGrid");
const prevTrace = document.querySelector("#prevTrace");
const nextTrace = document.querySelector("#nextTrace");
const stepDots = document.querySelector("#stepDots");
const completeButton = document.querySelector("#completeButton");
const prevTopic = document.querySelector("#prevTopic");
const nextTopic = document.querySelector("#nextTopic");
const progressText = document.querySelector("#progressText");
const progressBar = document.querySelector("#progressBar");

const icons = {
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>',
  grid: '<svg viewBox="0 0 24 24"><path d="M4 4h7v7H4z"></path><path d="M13 4h7v7h-7z"></path><path d="M4 13h7v7H4z"></path><path d="M13 13h7v7h-7z"></path></svg>',
  type: '<svg viewBox="0 0 24 24"><path d="M4 7V4h16v3"></path><path d="M9 20h6"></path><path d="M12 4v16"></path></svg>',
  hash: '<svg viewBox="0 0 24 24"><path d="M4 9h16"></path><path d="M4 15h16"></path><path d="M10 3 8 21"></path><path d="m16 3-2 18"></path></svg>',
  arrows: '<svg viewBox="0 0 24 24"><path d="M7 7h10"></path><path d="m13 3 4 4-4 4"></path><path d="M17 17H7"></path><path d="m11 13-4 4 4 4"></path></svg>',
  repeat: '<svg viewBox="0 0 24 24"><path d="m17 2 4 4-4 4"></path><path d="M3 11V9a3 3 0 0 1 3-3h15"></path><path d="m7 22-4-4 4-4"></path><path d="M21 13v2a3 3 0 0 1-3 3H3"></path></svg>'
};

function saveProgress() {
  localStorage.setItem("algorithmCrackCompleted", JSON.stringify([...completed]));
}

function on(element, eventName, handler) {
  if (element) element.addEventListener(eventName, handler);
}

function setText(element, value) {
  if (element) element.textContent = value;
}

function renderNav() {
  topicNav.innerHTML = topics.map((topic) => `
    <button class="nav-item ${topic.id === currentTopic.id ? "active" : ""} ${completed.has(topic.id) ? "done" : ""}" type="button" data-topic="${topic.id}">
      <span class="topic-icon">${icons[topic.icon]}</span>
      <span>
        <span class="topic-name">${topic.name}</span>
        <span class="topic-time">${topic.time}</span>
      </span>
      <span class="status-dot" aria-label="${completed.has(topic.id) ? "Complete" : "Not complete"}"></span>
    </button>
  `).join("");
}

function renderProgress() {
  const total = topics.length;
  const done = completed.size;
  progressText.textContent = `${done} of ${total} complete`;
  progressBar.style.width = `${(done / total) * 100}%`;
}

function currentTopicIndex() {
  return topics.findIndex((topic) => topic.id === currentTopic.id);
}

function changeTopicBy(offset) {
  const nextIndex = (currentTopicIndex() + offset + topics.length) % topics.length;
  renderLesson(topics[nextIndex]);
  document.querySelector(".lesson-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function barVisual(trace, labels = values) {
  return `<div class="array-visual">${labels.map((value, index) => {
    const height = 44 + Number(value) * 7;
    const classes = ["bar"];
    if (trace.active.includes(index)) classes.push("active");
    if (trace.found.includes(index)) classes.push("found");
    return `<span class="${classes.join(" ")}" style="height:${height}px"><small>${index}</small>${value}</span>`;
  }).join("")}</div>`;
}

function cellsVisual(trace, labels) {
  return `<div class="cell-row">${labels.map((label, index) => {
    const classes = ["cell"];
    if (trace.active.includes(index)) classes.push("active");
    if (trace.found.includes(index)) classes.push("found");
    return `<span class="${classes.join(" ")}"><small>${index}</small>${label}</span>`;
  }).join("")}</div>`;
}

function hashMapVisual(trace) {
  const rows = [
    ["2", "index 0", traceIndex >= 0],
    ["7", "index 1", traceIndex >= 1],
    ["need 7", "hit", traceIndex >= 2]
  ];
  return `<div class="map-visual">${rows.map(([key, value, visible]) => `
    <div class="map-row ${visible ? "active" : ""}">
      <span>${key}</span>
      <span>${visible ? value : "empty"}</span>
    </div>
  `).join("")}</div>`;
}

function stackVisual(trace) {
  const itemsByStep = [["("], ["(", "("], ["("], []];
  const items = itemsByStep[Math.min(traceIndex, itemsByStep.length - 1)];
  return `<div class="stack-visual">
    <span class="stack-label">top</span>
    ${items.length ? items.map((item) => `<span class="stack-item active">${item}</span>`).join("") : `<span class="stack-empty">empty stack</span>`}
  </div>`;
}

function recursionVisual(trace) {
  const frames = ["factorial(4)", "factorial(3)", "factorial(2)", "factorial(1)"];
  return `<div class="callstack-visual">${frames.map((frame, index) => {
    const isActive = traceIndex === 0 ? index === 0 : traceIndex === 1 ? index >= 1 : index <= 3;
    const isFound = traceIndex === 2 && index === 0;
    return `<span class="call-frame ${isActive ? "active" : ""} ${isFound ? "found" : ""}">${frame}</span>`;
  }).join("")}</div>`;
}

function linkedListVisual(trace) {
  const nodes = [1, 2, 3, "null"];
  return `<div class="linked-visual">${nodes.map((node, index) => `
    <span class="list-node ${trace.active.includes(index) ? "active" : ""} ${trace.found.includes(index) ? "found" : ""}">${node}</span>
    ${index < nodes.length - 1 ? `<span class="arrow-link">→</span>` : ""}
  `).join("")}</div>`;
}

function treeVisual(trace) {
  const nodes = ["root", "left", "right", "leaf", "leaf"];
  return `<div class="tree-visual">${nodes.map((node, index) => `
    <span class="tree-node node-${index} ${trace.active.includes(index) ? "active" : ""} ${trace.found.includes(index) ? "found" : ""}">${node}</span>
  `).join("")}</div>`;
}

function graphVisual(trace) {
  const nodes = ["A", "B", "C", "D"];
  return `<div class="graph-visual">${nodes.map((node, index) => `
    <span class="graph-node graph-${index} ${trace.active.includes(index) ? "active" : ""} ${trace.found.includes(index) ? "found" : ""}">${node}</span>
  `).join("")}</div>`;
}

function dpVisual(trace) {
  const labels = ["0:1", "1:1", "2:2", "3:3", "4:5", "5:8"];
  return cellsVisual(trace, labels);
}

function renderVisual(topic, trace) {
  if (topic.id === "hashmaps" || topic.id === "strings") return hashMapVisual(trace);
  if (topic.id === "stacksqueues") return stackVisual(trace);
  if (topic.id === "recursion") return recursionVisual(trace);
  if (topic.id === "linkedlists") return linkedListVisual(trace);
  if (topic.id === "trees") return treeVisual(trace);
  if (topic.id === "graphs") return graphVisual(trace);
  if (topic.id === "dp") return dpVisual(trace);
  if (topic.id === "binarysearch") return cellsVisual(trace, [1, 3, 5, 7, 9, 11]);
  if (topic.id === "sorting") return cellsVisual(trace, [1, 2, 4, 5, 7, 11]);
  return barVisual(trace);
}

function runtimeDetails(topic, trace) {
  const detailMap = {
    complexity: ["Work counter", traceIndex === 2 ? "n × n comparisons" : "n observations", "Memory", "O(1) extra"],
    arrays: ["Pointer i", String(trace.active.length ? trace.active[trace.active.length - 1] : 0), "Best value", traceIndex === 0 ? "2" : "5"],
    strings: ["Frequency table", traceIndex === 2 ? "all zero" : "updating counts", "Rule", "same letters"],
    hashmaps: ["Lookup", traceIndex === 2 ? "need=7 found" : "store seen value", "Memory", "key → index"],
    twopointers: ["Left / right", trace.active.join(" / "), "Move rule", traceIndex === 1 ? "sum too low" : "compare sum"],
    recursion: ["Call stack", traceIndex === 1 ? "growing downward" : "returning upward", "Base case", "n == 1"],
    sorting: ["Invariant", "left side ordered", "Compare", trace.active.join(" and ")],
    binarysearch: ["Search range", trace.active.join(" to "), "Discarded", traceIndex === 1 ? "left half" : "none yet"],
    stacksqueues: ["Structure", "stack: last in first out", "Top item", traceIndex === 2 ? "(" : "current open"],
    linkedlists: ["Saved pointer", "nextNode before rewiring", "Risk", "losing the tail"],
    trees: ["Traversal", "depth first search", "Return value", traceIndex === 2 ? "1 + max(left,right)" : "child depth"],
    graphs: ["Queue", traceIndex === 0 ? "[A]" : traceIndex === 1 ? "[B,D]" : "[]", "Visited", trace.found.length],
    dp: ["State meaning", "ways[i]", "Transition", "ways[i-1] + ways[i-2]"]
  };
  const details = detailMap[topic.id] || ["State", "updating", "Memory", "tracked values"];
  return `
    <div><span>${details[0]}</span><strong>${details[1]}</strong></div>
    <div><span>${details[2]}</span><strong>${details[3]}</strong></div>
  `;
}

function lessonDetails(topic) {
  const details = {
    complexity: [
      "Think of runtime as a growth story. We do not care about one exact computer; we care about how the work grows when input gets larger.",
      "Big O works because small machine details matter less than repeated work. A loop that touches every item grows with n; nested loops often grow with n * n.",
      "If a list has 10 items, one scan does about 10 checks. Two nested scans can do about 100 pair checks."
    ],
    arrays: [
      "An array is a row of boxes. Each box has an index, and the algorithm usually moves from one box to the next.",
      "Array scans work because you can keep a small memory value, like best-so-far, while reading each item once.",
      "For [4, 1, 8], start best = 4. See 1 and keep 4. See 8 and replace best with 8."
    ],
    strings: [
      "A string is an array of characters. The trick is deciding whether order matters or only the character counts matter.",
      "Counting works for anagrams because two words are anagrams only when every character appears the same number of times.",
      "listen and silent both use l, i, s, t, e, n exactly once, so their counts cancel to zero."
    ],
    hashmaps: [
      "A hash map is a notebook for fast memory. You store a key now so you can ask for it later without searching again.",
      "It works because lookup is usually constant time: instead of scanning old values, the map jumps to the key.",
      "For two sum target 10, when you see 3 you ask the map for 7. If 7 was stored earlier, the pair is found."
    ],
    twopointers: [
      "Two pointers are two fingers on the data. Each step moves one finger because the comparison tells you which side is impossible.",
      "On sorted data, moving left makes sums bigger and moving right makes sums smaller, so you can safely discard choices.",
      "For [1, 2, 4, 7, 11] target 9, 1 + 11 is too high, so move the right pointer left."
    ],
    recursion: [
      "Recursion is asking a smaller version of the same question until the answer is obvious.",
      "It works when every call gets closer to a base case, then each call returns its answer back to the previous call.",
      "factorial(4) waits for factorial(3). factorial(1) returns 1, then the answers multiply back upward."
    ],
    sorting: [
      "Sorting is preparing the data so nearby values become meaningful.",
      "It works because order reveals patterns: duplicates become neighbors, small values are on one side, large values on the other.",
      "After sorting [5, 1, 4, 2] into [1, 2, 4, 5], one scan can compare neighbors."
    ],
    binarysearch: [
      "Binary search is a guessing game where each answer removes half of the remaining options.",
      "It works only when the data or answer space has a clear direction: too small means go right, too large means go left.",
      "In [1, 3, 5, 7, 9], checking 5 tells you 7 must be on the right half."
    ],
    stacksqueues: [
      "A stack is a pile: the newest item leaves first. A queue is a line: the oldest item leaves first.",
      "They work when the order of unfinished work matters more than the values themselves.",
      "For parentheses, every '(' goes on the stack. Every ')' must match and remove the newest '('."
    ],
    linkedlists: [
      "A linked list is a chain of nodes. Each node knows only its value and the next node.",
      "Pointer algorithms work when you save the next node before changing links, so the rest of the chain is not lost.",
      "To reverse 1 -> 2 -> 3, point 1 back to null, then point 2 back to 1, then point 3 back to 2."
    ],
    trees: [
      "A tree is a hierarchy. Most tree algorithms ask one question at a node, then repeat it for children.",
      "Depth-first search works because each child can return a smaller answer to its parent.",
      "For max depth, a leaf returns 1. A parent returns 1 plus the larger child depth."
    ],
    graphs: [
      "A graph is a set of things connected to other things. The important memory is what you already visited.",
      "Visited works because graphs can loop. Marking nodes prevents the algorithm from walking in circles forever.",
      "Starting at A, BFS visits A, then its neighbors B and D, then B's unvisited neighbor C."
    ],
    dp: [
      "Dynamic programming is saving answers to small repeated questions.",
      "It works when the current answer can be built from earlier answers, so the algorithm never recomputes the same state.",
      "For stairs, ways[4] = ways[3] + ways[2] because the last move came from step 3 or step 2."
    ]
  };
  return details[topic.id] || [
    "Break the topic into a small state, a movement rule, and a stopping rule.",
    "The algorithm works when every step makes the unknown part smaller or the remembered state more useful.",
    "Trace one tiny input by hand before writing code."
  ];
}

function renderTrace() {
  const trace = currentTopic.trace[traceIndex];
  setText(traceLabel, `Visual step ${traceIndex + 1} of ${currentTopic.trace.length}`);
  if (algorithmVisual) algorithmVisual.innerHTML = renderVisual(currentTopic, trace);
  setText(traceText, trace.text);
  if (runtimeGrid) runtimeGrid.innerHTML = runtimeDetails(currentTopic, trace);
  if (stepDots) stepDots.innerHTML = currentTopic.trace.map((_, index) => `
    <button class="step-dot ${index === traceIndex ? "active" : ""}" type="button" data-step="${index}" aria-label="Show visual step ${index + 1}"></button>
  `).join("");
}

function renderLesson(topic) {
  currentTopic = topic;
  traceIndex = 0;
  setText(lessonLevel, topic.level);
  setText(lessonTitle, topic.name);
  setText(lessonSummary, topic.summary);
  const details = lessonDetails(topic);
  setText(mentalModelText, details[0]);
  setText(whyWorksText, details[1]);
  setText(exampleText, details[2]);
  if (conceptStrip) conceptStrip.innerHTML = topic.concepts.map((concept) => `<span>${concept}</span>`).join("");
  if (stepList) stepList.innerHTML = topic.steps.map((step) => `<li>${step}</li>`).join("");
  setText(mistakeText, topic.mistake);
  setText(practicePrompt, topic.practice);
  setText(pseudoCode, topic.pseudo);
  setText(visualTitle, `${topic.name} trace`);
  completeButton?.classList.toggle("complete", completed.has(topic.id));
  setText(completeButton?.querySelector("span"), completed.has(topic.id) ? "Done" : "Mark done");
  const index = currentTopicIndex();
  setText(prevTopic, index === 0 ? `Previous: ${topics[topics.length - 1].name}` : `Previous: ${topics[index - 1].name}`);
  setText(nextTopic, index === topics.length - 1 ? `Next: ${topics[0].name}` : `Next: ${topics[index + 1].name}`);
  renderNav();
  renderProgress();
  renderTrace();
}

on(topicNav, "click", (event) => {
  const button = event.target.closest("[data-topic]");
  if (!button) return;
  const topic = topics.find((item) => item.id === button.dataset.topic);
  renderLesson(topic);
});

on(nextTrace, "click", () => {
  traceIndex = (traceIndex + 1) % currentTopic.trace.length;
  renderTrace();
});

on(prevTrace, "click", () => {
  traceIndex = (traceIndex - 1 + currentTopic.trace.length) % currentTopic.trace.length;
  renderTrace();
});

on(stepDots, "click", (event) => {
  const button = event.target.closest("[data-step]");
  if (!button) return;
  traceIndex = Number(button.dataset.step);
  renderTrace();
});

on(prevTopic, "click", () => changeTopicBy(-1));
on(nextTopic, "click", () => changeTopicBy(1));

on(completeButton, "click", () => {
  if (completed.has(currentTopic.id)) {
    completed.delete(currentTopic.id);
  } else {
    completed.add(currentTopic.id);
  }
  saveProgress();
  renderLesson(currentTopic);
});

renderLesson(currentTopic);
