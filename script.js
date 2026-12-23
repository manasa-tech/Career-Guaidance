/* =========================================================
   Career Guidance and Information Portal - script.js
   Plain JavaScript (no libraries). Data is sample data.
   localStorage keys: cgp_favs, cgp_profile, cgp_assessment, cgp_progress
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Constants ---------- */
  var KEY_FAVS = 'cgp_favs';
  var KEY_PROFILE = 'cgp_profile';
  var KEY_ASSESS = 'cgp_assessment';
  var KEY_PROGRESS = 'cgp_progress';
  var VIEWS = ['home', 'guidance', 'assessment', 'careers', 'resources', 'dashboard'];

  var PLATFORMS = {
    'Coursera': 'https://www.coursera.org',
    'edX': 'https://www.edx.org',
    'NPTEL': 'https://nptel.ac.in',
    'SWAYAM': 'https://swayam.gov.in',
    'freeCodeCamp': 'https://www.freecodecamp.org',
    'Kaggle Learn': 'https://www.kaggle.com/learn',
    'roadmap.sh': 'https://roadmap.sh',
    'MDN Web Docs': 'https://developer.mozilla.org',
    'TryHackMe': 'https://tryhackme.com',
    'Cisco Networking Academy': 'https://www.netacad.com',
    'Interaction Design Foundation': 'https://www.interaction-design.org',
    'AWS Skill Builder': 'https://skillbuilder.aws',
    'Khan Academy': 'https://www.khanacademy.org',
    'Arduino Docs': 'https://docs.arduino.cc',
    'Google Career Certificates': 'https://grow.google/certificates'
  };

  var PLATFORM_CARDS = [
    { icon: '🏛️', name: 'NPTEL', note: 'Free IIT/IISc engineering courses' },
    { icon: '🇮🇳', name: 'SWAYAM', note: 'Free government online courses' },
    { icon: '💻', name: 'freeCodeCamp', note: 'Free coding and web development' },
    { icon: '🗺️', name: 'roadmap.sh', note: 'Visual developer roadmaps' },
    { icon: '📈', name: 'Kaggle Learn', note: 'Free data science micro-courses' },
    { icon: '📚', name: 'Khan Academy', note: 'Maths and science basics' },
    { icon: '🎓', name: 'Coursera', note: 'University courses (audit free)' },
    { icon: '🌐', name: 'MDN Web Docs', note: 'Best web technology reference' }
  ];

  var INTERESTS = ['Technology', 'Data & Numbers', 'Design & Creativity', 'Healthcare', 'Business', 'Problem Solving',
    'Research', 'Building Things', 'Security', 'Communication', 'Environment', 'Automation'];

  var SKILLS = ['Programming', 'Mathematics', 'Communication', 'Design Sense', 'Logical Thinking', 'Leadership',
    'Writing', 'Data Analysis', 'Electronics', 'Creativity', 'Teamwork', 'Networking'];

  var STYLES = [
    { id: 'build', label: '🛠️ Building & coding things' },
    { id: 'analyse', label: '🔍 Analysing & researching' },
    { id: 'design', label: '🎨 Designing & creating' },
    { id: 'lead', label: '🤝 Managing & leading people' }
  ];

  var DEMAND_RANK = { 'Very High': 3, 'High': 2, 'Medium': 1 };

  /* ---------- Sample career data ----------
     sal = [min, max] in LPA (approximate sample figures)
     roadmap = [title, description]
     courses = [title, platform, level, isFree]                */
  var CAREERS = [
    {
      id: 'software-developer', title: 'Software Developer', icon: '💻', category: 'Software',
      summary: 'Design, build and maintain software applications, websites and apps used by millions of people.',
      sal: [4, 20], demand: 'Very High', education: 'B.E./B.Tech (CSE/IT/ECE) or any branch with strong coding skills',
      outlook: 'Strong growth across startups, product companies and services firms.',
      interests: ['Technology', 'Problem Solving', 'Building Things'],
      skills: ['Programming', 'Logical Thinking', 'Teamwork'], style: 'build',
      tools: ['JavaScript', 'Python', 'Java', 'Git', 'SQL'],
      roadmap: [
        ['Learn programming basics', 'Pick one language (Python, Java or JavaScript) and practise daily.'],
        ['Master data structures & algorithms', 'Arrays, linked lists, trees, graphs, sorting and searching.'],
        ['Learn web / app development', 'HTML, CSS, JavaScript, a backend language and a database.'],
        ['Build 3 real projects', 'Put them on GitHub with clear README files.'],
        ['Internships & interview prep', 'Apply for internships, practise problems and mock interviews.']
      ],
      courses: [
        ['CS50: Introduction to Computer Science', 'edX', 'Beginner', true],
        ['Responsive Web Design Certification', 'freeCodeCamp', 'Beginner', true],
        ['Data Structures and Algorithms', 'NPTEL', 'Intermediate', true]
      ]
    },
    {
      id: 'data-scientist', title: 'Data Scientist', icon: '📊', category: 'Data & AI',
      summary: 'Collect and analyse data to find patterns, build predictive models and help organisations make decisions.',
      sal: [6, 28], demand: 'Very High', education: 'B.E./B.Tech with maths and statistics; M.Tech/MS is helpful',
      outlook: 'Excellent demand in finance, e-commerce, healthcare and technology.',
      interests: ['Data & Numbers', 'Research', 'Problem Solving'],
      skills: ['Mathematics', 'Data Analysis', 'Programming'], style: 'analyse',
      tools: ['Python', 'Pandas', 'SQL', 'Excel', 'Tableau'],
      roadmap: [
        ['Strengthen maths & statistics', 'Probability, statistics, linear algebra basics.'],
        ['Learn Python and SQL', 'Pandas, NumPy, querying databases.'],
        ['Practise data analysis & visualisation', 'Clean datasets and create charts/dashboards.'],
        ['Learn machine learning basics', 'Regression, classification, clustering with scikit-learn.'],
        ['Build a portfolio', 'Complete Kaggle projects and publish your notebooks.']
      ],
      courses: [
        ['Python for Everybody', 'Coursera', 'Beginner', true],
        ['Intro to Machine Learning', 'Kaggle Learn', 'Beginner', true],
        ['Data Analytics Certificate', 'Google Career Certificates', 'Intermediate', false]
      ]
    },
    {
      id: 'ai-ml-engineer', title: 'AI / ML Engineer', icon: '🤖', category: 'Data & AI',
      summary: 'Create intelligent systems that learn from data — from recommendation engines to chatbots and vision systems.',
      sal: [7, 35], demand: 'Very High', education: 'B.E./B.Tech (CSE/IT/ECE); advanced degrees help for research roles',
      outlook: 'One of the fastest-growing fields with roles across all industries.',
      interests: ['Technology', 'Automation', 'Research'],
      skills: ['Programming', 'Mathematics', 'Logical Thinking'], style: 'build',
      tools: ['Python', 'TensorFlow', 'PyTorch', 'NumPy', 'Git'],
      roadmap: [
        ['Master Python & maths', 'Linear algebra, calculus and probability for ML.'],
        ['Learn classic machine learning', 'Supervised and unsupervised algorithms.'],
        ['Study deep learning', 'Neural networks, CNNs, RNNs and transformers.'],
        ['Build AI projects', 'Image classifier, chatbot or recommendation system.'],
        ['Learn deployment (MLOps)', 'Serve models using APIs and cloud platforms.']
      ],
      courses: [
        ['Machine Learning Specialization', 'Coursera', 'Intermediate', false],
        ['Intro to Deep Learning', 'Kaggle Learn', 'Intermediate', true],
        ['Introduction to Machine Learning', 'NPTEL', 'Intermediate', true]
      ]
    },
    {
      id: 'cybersecurity-analyst', title: 'Cybersecurity Analyst', icon: '🛡️', category: 'Security',
      summary: 'Protect systems, networks and data from cyber attacks by monitoring, testing and responding to threats.',
      sal: [5, 24], demand: 'Very High', education: 'B.E./B.Tech (CSE/IT/ECE); security certifications add value',
      outlook: 'Growing rapidly as every organisation needs protection from cyber threats.',
      interests: ['Security', 'Technology', 'Problem Solving'],
      skills: ['Networking', 'Logical Thinking', 'Programming'], style: 'analyse',
      tools: ['Wireshark', 'Linux', 'Nmap', 'Python', 'SIEM tools'],
      roadmap: [
        ['Learn networking & Linux', 'TCP/IP, DNS, HTTP, command line and permissions.'],
        ['Understand security fundamentals', 'CIA triad, cryptography, common attacks.'],
        ['Practise in safe labs', 'Use legal practice platforms and capture-the-flag games.'],
        ['Learn tools & scripting', 'Wireshark, Nmap, Python or Bash scripts.'],
        ['Get certified', 'Entry certifications and internships in a security team.']
      ],
      courses: [
        ['Pre-Security Learning Path', 'TryHackMe', 'Beginner', true],
        ['Introduction to Cybersecurity', 'Cisco Networking Academy', 'Beginner', true],
        ['Google Cybersecurity Certificate', 'Google Career Certificates', 'Intermediate', false]
      ]
    },
    {
      id: 'ui-ux-designer', title: 'UI/UX Designer', icon: '🎨', category: 'Design',
      summary: 'Design easy and attractive interfaces by researching users, creating wireframes and testing prototypes.',
      sal: [4, 22], demand: 'High', education: 'Any branch; design portfolio matters more than degree',
      outlook: 'Steady demand in product companies, agencies and startups.',
      interests: ['Design & Creativity', 'Technology', 'Communication'],
      skills: ['Design Sense', 'Creativity', 'Communication'], style: 'design',
      tools: ['Figma', 'Adobe XD', 'Miro', 'HTML/CSS'],
      roadmap: [
        ['Learn design principles', 'Layout, colour, typography and visual hierarchy.'],
        ['Understand UX process', 'User research, personas, user flows and wireframes.'],
        ['Master a design tool', 'Create screens and prototypes in Figma.'],
        ['Design 3 case studies', 'Redesign an app and document your process.'],
        ['Build a portfolio site', 'Publish case studies and apply for internships.']
      ],
      courses: [
        ['UX Design Fundamentals', 'Interaction Design Foundation', 'Beginner', false],
        ['Google UX Design Certificate', 'Google Career Certificates', 'Beginner', false],
        ['Learn Web Design Basics', 'MDN Web Docs', 'Beginner', true]
      ]
    },
    {
      id: 'cloud-devops-engineer', title: 'Cloud & DevOps Engineer', icon: '☁️', category: 'Cloud & Systems',
      summary: 'Build and automate cloud infrastructure so applications can be deployed quickly, reliably and securely.',
      sal: [5, 26], demand: 'Very High', education: 'B.E./B.Tech (CSE/IT/ECE); cloud certifications are valued',
      outlook: 'High demand as companies move to the cloud.',
      interests: ['Technology', 'Automation', 'Building Things'],
      skills: ['Networking', 'Programming', 'Teamwork'], style: 'build',
      tools: ['AWS', 'Docker', 'Kubernetes', 'Linux', 'CI/CD'],
      roadmap: [
        ['Learn Linux & networking', 'Shell commands, servers, ports and protocols.'],
        ['Learn a scripting language', 'Bash and Python for automation.'],
        ['Understand cloud basics', 'Compute, storage, networking and IAM on a cloud platform.'],
        ['Learn containers & CI/CD', 'Docker, Git workflows and pipelines.'],
        ['Deploy a real project', 'Host an app on the cloud with automated deployment.']
      ],
      courses: [
        ['AWS Cloud Practitioner Essentials', 'AWS Skill Builder', 'Beginner', true],
        ['DevOps Roadmap', 'roadmap.sh', 'Beginner', true],
        ['Google Cloud Fundamentals', 'Coursera', 'Intermediate', false]
      ]
    },
    {
      id: 'embedded-engineer', title: 'Embedded Systems Engineer', icon: '🔌', category: 'Core Engineering',
      summary: 'Program microcontrollers and design electronics found in cars, appliances, robots and IoT devices.',
      sal: [4, 18], demand: 'High', education: 'B.E./B.Tech in ECE, EEE or Instrumentation',
      outlook: 'Growing with IoT, electric vehicles and smart devices.',
      interests: ['Building Things', 'Automation', 'Technology'],
      skills: ['Electronics', 'Programming', 'Logical Thinking'], style: 'build',
      tools: ['C/C++', 'Arduino', 'STM32', 'Oscilloscope', 'RTOS'],
      roadmap: [
        ['Master basic electronics', 'Circuits, sensors, analog and digital electronics.'],
        ['Learn C programming', 'Pointers, memory, bit manipulation.'],
        ['Start with microcontrollers', 'Arduino and then ARM-based boards.'],
        ['Learn communication protocols', 'UART, I2C, SPI and basic wireless.'],
        ['Build an IoT / robotics project', 'Sensor data to a display or cloud dashboard.']
      ],
      courses: [
        ['Embedded System Design', 'NPTEL', 'Intermediate', true],
        ['Getting Started with Arduino', 'Arduino Docs', 'Beginner', true],
        ['Digital Systems', 'Coursera', 'Beginner', false]
      ]
    },
    {
      id: 'mechanical-design-engineer', title: 'Mechanical Design Engineer', icon: '⚙️', category: 'Core Engineering',
      summary: 'Design and improve machines, vehicles and products using CAD software and engineering principles.',
      sal: [3, 14], demand: 'Medium', education: 'B.E./B.Tech in Mechanical or Production Engineering',
      outlook: 'Stable demand in automotive, aerospace and manufacturing; EVs bring new roles.',
      interests: ['Building Things', 'Automation', 'Environment'],
      skills: ['Mathematics', 'Design Sense', 'Teamwork'], style: 'design',
      tools: ['SolidWorks', 'AutoCAD', 'ANSYS', 'CATIA'],
      roadmap: [
        ['Strengthen core subjects', 'Mechanics, thermodynamics, materials and manufacturing.'],
        ['Learn CAD', 'Create 3D models and 2D drawings.'],
        ['Learn analysis (FEA/CFD)', 'Simulate stress, heat and flow.'],
        ['Join a student design team', 'Baja, formula, robotics or drone projects.'],
        ['Intern in a manufacturing firm', 'See real design-to-production workflows.']
      ],
      courses: [
        ['Engineering Mechanics', 'NPTEL', 'Beginner', true],
        ['Computer Aided Design', 'NPTEL', 'Intermediate', true],
        ['Introduction to CAD Design', 'Coursera', 'Beginner', false]
      ]
    },
    {
      id: 'civil-structural-engineer', title: 'Civil & Structural Engineer', icon: '🏗️', category: 'Core Engineering',
      summary: 'Plan, design and supervise buildings, bridges, roads and water systems that society depends on.',
      sal: [3, 14], demand: 'Medium', education: 'B.E./B.Tech in Civil Engineering',
      outlook: 'Steady demand from infrastructure, smart-city and real-estate projects.',
      interests: ['Building Things', 'Environment', 'Problem Solving'],
      skills: ['Mathematics', 'Design Sense', 'Leadership'], style: 'lead',
      tools: ['AutoCAD', 'STAAD.Pro', 'Revit', 'Primavera'],
      roadmap: [
        ['Master core civil subjects', 'Structural analysis, concrete, soil mechanics.'],
        ['Learn drafting & design software', 'AutoCAD, STAAD.Pro or Revit.'],
        ['Understand codes & estimation', 'IS codes, quantity surveying and costing.'],
        ['Do site internships', 'Learn construction management on real projects.'],
        ['Prepare for GATE / licences', 'Opens higher studies and government roles.']
      ],
      courses: [
        ['Structural Analysis', 'NPTEL', 'Intermediate', true],
        ['Building Construction', 'SWAYAM', 'Beginner', true],
        ['BIM Fundamentals', 'Coursera', 'Intermediate', false]
      ]
    },
    {
      id: 'biomedical-engineer', title: 'Biomedical Engineer', icon: '🩺', category: 'Core Engineering',
      summary: 'Develop medical devices, imaging systems and health-tech solutions that improve patient care.',
      sal: [3, 16], demand: 'High', education: 'B.E./B.Tech in Biomedical, ECE or Instrumentation',
      outlook: 'Growing health-tech sector, medical devices and hospital technology.',
      interests: ['Healthcare', 'Research', 'Technology'],
      skills: ['Electronics', 'Data Analysis', 'Communication'], style: 'analyse',
      tools: ['MATLAB', 'Python', 'LabVIEW', 'Medical imaging software'],
      roadmap: [
        ['Learn biology & human physiology', 'Understand how body systems work.'],
        ['Learn electronics & signal processing', 'ECG, EEG and sensor signals.'],
        ['Study medical device standards', 'Safety, quality and regulatory basics.'],
        ['Work on a health-tech project', 'Wearable sensor, monitoring system or imaging tool.'],
        ['Intern at a hospital or device firm', 'See devices used in real clinical settings.']
      ],
      courses: [
        ['Biomedical Signal Processing', 'NPTEL', 'Intermediate', true],
        ['Introduction to Biomedical Instrumentation', 'SWAYAM', 'Beginner', true],
        ['Fundamentals of Biomedical Engineering', 'edX', 'Beginner', false]
      ]
    },
    {
      id: 'product-manager', title: 'Product Manager', icon: '📋', category: 'Management',
      summary: 'Decide what to build and why — connecting users, designers, developers and business goals.',
      sal: [8, 40], demand: 'High', education: 'B.E./B.Tech plus MBA or strong product experience',
      outlook: 'Strong demand in product companies and startups; usually after some experience.',
      interests: ['Business', 'Communication', 'Technology'],
      skills: ['Leadership', 'Communication', 'Teamwork'], style: 'lead',
      tools: ['Jira', 'Figma', 'Google Analytics', 'Excel', 'Notion'],
      roadmap: [
        ['Learn how software is built', 'Understand the product development lifecycle.'],
        ['Develop business and user thinking', 'Customer problems, markets and metrics.'],
        ['Learn product tools', 'Roadmaps, user stories, analytics and prioritisation.'],
        ['Lead a campus project', 'Run a club event or app project end to end.'],
        ['Start in an associate role', 'Associate PM, business analyst or project coordinator.']
      ],
      courses: [
        ['Digital Product Management', 'Coursera', 'Beginner', false],
        ['Project Management Certificate', 'Google Career Certificates', 'Beginner', false],
        ['Product Management Basics', 'edX', 'Beginner', false]
      ]
    },
    {
      id: 'technical-entrepreneur', title: 'Technical Entrepreneur', icon: '🚀', category: 'Management',
      summary: 'Start your own venture that solves a real problem using technology and business skills.',
      sal: [0, 50], demand: 'Medium', education: 'Any branch; skills, networks and persistence matter most',
      outlook: 'Rising startup ecosystem; high risk but high reward.',
      interests: ['Business', 'Problem Solving', 'Building Things'],
      skills: ['Leadership', 'Creativity', 'Communication'], style: 'lead',
      tools: ['No-code tools', 'Canva', 'Google Workspace', 'Payment tools'],
      roadmap: [
        ['Find a real problem', 'Talk to 20 potential users before building.'],
        ['Validate your idea', 'Build a simple prototype or landing page.'],
        ['Learn business basics', 'Pricing, marketing, finance and legal basics.'],
        ['Form a team & build an MVP', 'Find complementary co-founders.'],
        ['Launch and iterate', 'Get first customers and improve from feedback.']
      ],
      courses: [
        ['Entrepreneurship Specialization', 'Coursera', 'Beginner', false],
        ['Entrepreneurship', 'NPTEL', 'Beginner', true],
        ['Startup Fundamentals', 'edX', 'Beginner', false]
      ]
    }
  ];

  /* ---------- Helpers ---------- */
  function $(id) { return document.getElementById(id); }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  var store = {
    get: function (key, fallback) {
      try {
        var v = window.localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { window.localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
    },
    remove: function (key) {
      try { window.localStorage.removeItem(key); } catch (e) { /* ignore */ }
    }
  };

  function getCareer(id) {
    for (var i = 0; i < CAREERS.length; i++) { if (CAREERS[i].id === id) return CAREERS[i]; }
    return null;
  }

  function fmtSalary(c) {
    return c.sal[0] === 0 ? 'Varies widely (₹0 – ₹' + c.sal[1] + '+ LPA)' : '₹' + c.sal[0] + ' – ₹' + c.sal[1] + ' LPA';
  }

  function demandClass(d) { return d === 'Very High' ? 'green' : (d === 'High' ? '' : 'amber'); }

  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  /* ---------- State ---------- */
  var favs = store.get(KEY_FAVS, []);
  if (!Array.isArray(favs)) favs = [];
  var profile = store.get(KEY_PROFILE, {});
  var assessment = store.get(KEY_ASSESS, null);
  var progress = store.get(KEY_PROGRESS, {});
  var selInterests = [];
  var selSkills = [];
  var selStyle = '';
  var openCareerId = null;

  function isFav(id) { return favs.indexOf(id) !== -1; }

  function toggleFav(id) {
    var i = favs.indexOf(id);
    if (i === -1) { favs.push(id); toast('❤️ Saved to your dashboard'); }
    else { favs.splice(i, 1); toast('Removed from saved careers'); }
    store.set(KEY_FAVS, favs);
    refreshAll();
  }

  function stepsDone(id) { return Array.isArray(progress[id]) ? progress[id] : []; }
  function progressPct(c) { return Math.round(stepsDone(c.id).length / c.roadmap.length * 100); }

  /* ---------- Navigation ---------- */
  function showView(name) {
    if (VIEWS.indexOf(name) === -1) name = 'home';
    VIEWS.forEach(function (v) {
      $('view-' + v).classList.toggle('active', v === name);
    });
    var links = document.querySelectorAll('#navLinks a');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle('active', links[i].getAttribute('data-view') === name);
    }
    closeNav();
    window.scrollTo(0, 0);
    if (name === 'dashboard') renderDashboard();
  }

  function go(name) {
    if (location.hash === '#' + name) showView(name);
    else location.hash = name;
  }

  function closeNav() {
    $('navLinks').classList.remove('open');
    $('navToggle').setAttribute('aria-expanded', 'false');
  }

  function currentViewFromHash() {
    var h = (location.hash || '').replace('#', '');
    return VIEWS.indexOf(h) !== -1 ? h : 'home';
  }

  /* ---------- Rendering: career card ---------- */
  function careerCard(c, extra) {
    var saved = isFav(c.id);
    return '<article class="card career-card">' +
      '<div class="cc-top"><span class="cc-icon" aria-hidden="true">' + c.icon + '</span>' +
      '<button class="fav-btn' + (saved ? ' saved' : '') + '" data-fav="' + c.id + '" aria-pressed="' + saved + '" aria-label="' + (saved ? 'Remove ' : 'Save ') + esc(c.title) + '">' +
      (saved ? '❤️ Saved' : '🤍 Save') + '</button></div>' +
      '<h3>' + esc(c.title) + '</h3>' +
      '<div class="tag-row"><span class="tag">' + esc(c.category) + '</span><span class="tag ' + demandClass(c.demand) + '">Demand: ' + esc(c.demand) + '</span></div>' +
      '<p class="summary">' + esc(c.summary) + '</p>' +
      '<p class="cc-meta">💰 ' + esc(fmtSalary(c)) + '</p>' +
      (extra || '') +
      '<div class="cc-actions"><button class="btn btn-primary btn-small" data-open="' + c.id + '">View details &amp; roadmap</button></div>' +
      '</article>';
  }

  /* ---------- Home ---------- */
  function renderHome() {
    var courseCount = 0;
    var cats = {};
    CAREERS.forEach(function (c) { courseCount += c.courses.length; cats[c.category] = true; });
    $('homeStats').innerHTML =
      stat(CAREERS.length, 'Careers') + stat(courseCount, 'Courses') +
      stat(Object.keys(cats).length, 'Categories') + stat(favs.length, 'Saved by you');
    $('featuredCareers').innerHTML = CAREERS.slice(0, 6).map(function (c) { return careerCard(c); }).join('');
  }

  function stat(n, label) { return '<div class="stat"><b>' + n + '</b><span>' + label + '</span></div>'; }

  /* ---------- Assessment ---------- */
  function buildChips() {
    $('interestChips').innerHTML = INTERESTS.map(function (i) {
      return '<button type="button" class="chip" data-chip="interest" data-value="' + esc(i) + '" aria-pressed="false">' + esc(i) + '</button>';
    }).join('');
    $('skillChips').innerHTML = SKILLS.map(function (s) {
      return '<button type="button" class="chip" data-chip="skill" data-value="' + esc(s) + '" aria-pressed="false">' + esc(s) + '</button>';
    }).join('');
    $('styleOptions').innerHTML = STYLES.map(function (s) {
      return '<label class="radio-card"><input type="radio" name="style" value="' + s.id + '"><span>' + esc(s.label) + '</span></label>';
    }).join('');
  }

  function syncChips() {
    var chips = document.querySelectorAll('.chip');
    for (var i = 0; i < chips.length; i++) {
      var kind = chips[i].getAttribute('data-chip');
      var val = chips[i].getAttribute('data-value');
      var list = kind === 'interest' ? selInterests : selSkills;
      chips[i].setAttribute('aria-pressed', list.indexOf(val) !== -1 ? 'true' : 'false');
    }
    var radios = document.querySelectorAll('input[name="style"]');
    for (var j = 0; j < radios.length; j++) { radios[j].checked = radios[j].value === selStyle; }
  }

  function toggleChip(btn) {
    var kind = btn.getAttribute('data-chip');
    var val = btn.getAttribute('data-value');
    var list = kind === 'interest' ? selInterests : selSkills;
    var idx = list.indexOf(val);
    if (idx === -1) list.push(val); else list.splice(idx, 1);
    syncChips();
  }

  function scoreCareer(c, sel) {
    var mi = c.interests.filter(function (x) { return sel.interests.indexOf(x) !== -1; });
    var ms = c.skills.filter(function (x) { return sel.skills.indexOf(x) !== -1; });
    var styleMatch = !!sel.style && c.style === sel.style;
    var score = mi.length * 3 + ms.length * 2 + (styleMatch ? 4 : 0);
    var max = c.interests.length * 3 + c.skills.length * 2 + (sel.style ? 4 : 0);
    return { id: c.id, pct: max ? Math.round(score / max * 100) : 0, mi: mi, ms: ms, styleMatch: styleMatch };
  }

  function computeAssessment(sel) {
    var results = CAREERS.map(function (c) { return scoreCareer(c, sel); })
      .filter(function (r) { return r.pct > 0; })
      .sort(function (a, b) { return b.pct - a.pct; })
      .slice(0, 5);
    return results;
  }

  function matchLabel(p) { return p >= 70 ? 'Excellent match' : (p >= 45 ? 'Good match' : 'Possible match'); }

  function renderAssessResults() {
    var box = $('assessResults');
    if (!assessment || !assessment.results) { box.innerHTML = ''; return; }
    var who = assessment.name ? esc(assessment.name) + ', here' : 'Here';
    var html = '<h2 class="results-title">🎯 ' + who + ' are your top career matches</h2>';
    if (!assessment.results.length) {
      html += '<div class="empty">No strong matches found. Try selecting more interests and skills.</div>';
      box.innerHTML = html; return;
    }
    assessment.results.forEach(function (r, idx) {
      var c = getCareer(r.id);
      if (!c) return;
      var why = [];
      if (r.mi.length) why.push('Interests: ' + r.mi.join(', '));
      if (r.ms.length) why.push('Skills: ' + r.ms.join(', '));
      if (r.styleMatch) why.push('Matches your preferred work style');
      var saved = isFav(c.id);
      html += '<article class="card result-card">' +
        '<span class="rank">' + (idx + 1) + '</span>' +
        '<div><h3>' + c.icon + ' ' + esc(c.title) + '</h3>' +
        '<div class="bar" aria-hidden="true"><span style="width:' + r.pct + '%"></span></div>' +
        '<p class="why">' + esc(why.join(' · ') || 'General fit') + '</p></div>' +
        '<div class="pct">' + r.pct + '%<small>' + matchLabel(r.pct) + '</small></div>' +
        '<div class="result-actions"><button class="btn btn-primary btn-small" data-open="' + c.id + '">View roadmap</button>' +
        '<button class="fav-btn' + (saved ? ' saved' : '') + '" data-fav="' + c.id + '">' + (saved ? '❤️ Saved' : '🤍 Save career') + '</button></div>' +
        '</article>';
    });
    box.innerHTML = html;
  }

  function submitAssessment(evt) {
    evt.preventDefault();
    var err = $('assessError');
    if (!selInterests.length || !selSkills.length) {
      err.textContent = 'Please select at least one interest and one skill.';
      err.hidden = false;
      return;
    }
    err.hidden = true;
    var name = $('nameInput').value.trim();
    var sel = { interests: selInterests.slice(), skills: selSkills.slice(), style: selStyle };
    assessment = {
      name: name, level: $('eduSelect').value,
      interests: sel.interests, skills: sel.skills, style: sel.style,
      results: computeAssessment(sel), date: new Date().toISOString()
    };
    store.set(KEY_ASSESS, assessment);
    if (name && !profile.name) { profile.name = name; store.set(KEY_PROFILE, profile); }
    refreshAll();
    toast('✅ Recommendations ready!');
    var r = $('assessResults');
    if (r.scrollIntoView) r.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function clearAssessmentForm() {
    selInterests = []; selSkills = []; selStyle = '';
    $('nameInput').value = '';
    $('assessError').hidden = true;
    syncChips();
  }

  function restoreAssessmentForm() {
    if (assessment) {
      selInterests = (assessment.interests || []).slice();
      selSkills = (assessment.skills || []).slice();
      selStyle = assessment.style || '';
      $('nameInput').value = assessment.name || profile.name || '';
      if (assessment.level) $('eduSelect').value = assessment.level;
    } else if (profile.name) {
      $('nameInput').value = profile.name;
    }
    syncChips();
  }

  var DEMO = {
    profile: { name: 'Demo Student', branch: 'Computer Science / IT', year: '2nd Year', goal: 'Get a software internship' },
    sel: { interests: ['Technology', 'Problem Solving', 'Automation'], skills: ['Programming', 'Logical Thinking', 'Teamwork'], style: 'build' }
  };

  function loadDemo() {
    profile = JSON.parse(JSON.stringify(DEMO.profile));
    store.set(KEY_PROFILE, profile);
    selInterests = DEMO.sel.interests.slice();
    selSkills = DEMO.sel.skills.slice();
    selStyle = DEMO.sel.style;
    assessment = {
      name: profile.name, level: '2nd Year',
      interests: selInterests.slice(), skills: selSkills.slice(), style: selStyle,
      results: computeAssessment(DEMO.sel), date: new Date().toISOString()
    };
    store.set(KEY_ASSESS, assessment);
    $('nameInput').value = profile.name;
    $('eduSelect').value = '2nd Year';
    syncChips();
    refreshAll();
    toast('Demo student loaded');
  }

  /* ---------- Careers: search & filter ---------- */
  function buildCategoryFilter() {
    var cats = [];
    CAREERS.forEach(function (c) { if (cats.indexOf(c.category) === -1) cats.push(c.category); });
    cats.sort();
    $('catFilter').innerHTML = '<option value="all">All categories</option>' +
      cats.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + '</option>'; }).join('');
  }

  function renderCareers() {
    var q = $('searchInput').value.trim().toLowerCase();
    var cat = $('catFilter').value;
    var dem = $('demandFilter').value;
    var sort = $('sortSelect').value;
    var savedOnly = $('savedOnly').checked;

    var list = CAREERS.filter(function (c) {
      if (cat !== 'all' && c.category !== cat) return false;
      if (dem !== 'all' && c.demand !== dem) return false;
      if (savedOnly && !isFav(c.id)) return false;
      if (q) {
        var hay = (c.title + ' ' + c.summary + ' ' + c.category + ' ' + c.skills.join(' ') + ' ' + c.interests.join(' ') + ' ' + c.tools.join(' ')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    list.sort(function (a, b) {
      if (sort === 'demand') return DEMAND_RANK[b.demand] - DEMAND_RANK[a.demand] || a.title.localeCompare(b.title);
      if (sort === 'salary') return b.sal[1] - a.sal[1];
      return a.title.localeCompare(b.title);
    });

    $('resultCount').textContent = 'Showing ' + list.length + ' of ' + CAREERS.length + ' careers';
    $('careerGrid').innerHTML = list.length
      ? list.map(function (c) { return careerCard(c); }).join('')
      : '<div class="empty">😕 No careers match your filters. Try clearing them.</div>';
  }

  function clearFilters() {
    $('searchInput').value = '';
    $('catFilter').value = 'all';
    $('demandFilter').value = 'all';
    $('sortSelect').value = 'name';
    $('savedOnly').checked = false;
    renderCareers();
  }

  /* ---------- Resources ---------- */
  function allCourses() {
    var out = [];
    var seen = {};
    CAREERS.forEach(function (c) {
      c.courses.forEach(function (k) {
        var key = k[0] + '|' + k[1];
        if (seen[key]) { seen[key].careers.push(c.title); return; }
        var item = { title: k[0], platform: k[1], level: k[2], free: k[3], careers: [c.title] };
        seen[key] = item; out.push(item);
      });
    });
    return out;
  }

  function renderResources() {
    var q = $('resSearch').value.trim().toLowerCase();
    var lvl = $('resLevel').value;
    var freeOnly = $('resFree').checked;
    var list = allCourses().filter(function (k) {
      if (lvl !== 'all' && k.level !== lvl) return false;
      if (freeOnly && !k.free) return false;
      if (q && (k.title + ' ' + k.platform + ' ' + k.careers.join(' ')).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    $('resCount').textContent = 'Showing ' + list.length + ' courses';
    $('resGrid').innerHTML = list.length ? list.map(function (k) {
      return '<article class="card res-card"><h3>' + esc(k.title) + '</h3>' +
        '<div class="tag-row"><span class="tag">' + esc(k.platform) + '</span>' +
        '<span class="tag gray">' + esc(k.level) + '</span>' +
        '<span class="tag ' + (k.free ? 'green' : 'amber') + '">' + (k.free ? 'Free' : 'Paid / audit') + '</span></div>' +
        '<p>Useful for: ' + esc(k.careers.join(', ')) + '</p>' +
        '<a class="btn btn-outline btn-small" href="' + esc(PLATFORMS[k.platform] || '#') + '" target="_blank" rel="noopener noreferrer">Open ' + esc(k.platform) + ' ↗</a></article>';
    }).join('') : '<div class="empty">😕 No courses match your search.</div>';
  }

  function renderPlatforms() {
    $('platformGrid').innerHTML = PLATFORM_CARDS.map(function (p) {
      return '<a class="card platform-card" href="' + esc(PLATFORMS[p.name]) + '" target="_blank" rel="noopener noreferrer">' +
        '<div class="p-ico" aria-hidden="true">' + p.icon + '</div><strong>' + esc(p.name) + '</strong><span>' + esc(p.note) + '</span></a>';
    }).join('');
  }

  /* ---------- Modal ---------- */
  function renderModal() {
    var c = getCareer(openCareerId);
    if (!c) return;
    var done = stepsDone(c.id);
    var saved = isFav(c.id);
    var html = '<div class="m-head"><span class="cc-icon" aria-hidden="true">' + c.icon + '</span>' +
      '<div><h2 id="modalTitle">' + esc(c.title) + '</h2><span class="tag">' + esc(c.category) + '</span></div></div>' +
      '<p>' + esc(c.summary) + '</p>' +
      '<div class="facts">' +
      '<div class="fact"><small>Salary (sample)</small><b>' + esc(fmtSalary(c)) + '</b></div>' +
      '<div class="fact"><small>Demand</small><b>' + esc(c.demand) + '</b></div>' +
      '<div class="fact"><small>Education</small><b>' + esc(c.education) + '</b></div>' +
      '<div class="fact"><small>Outlook</small><b>' + esc(c.outlook) + '</b></div></div>' +
      '<h3>Skills needed</h3><div class="tag-row">' + c.skills.map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join('') + '</div>' +
      '<h3>Tools &amp; technologies</h3><div class="tag-row">' + c.tools.map(function (s) { return '<span class="tag gray">' + esc(s) + '</span>'; }).join('') + '</div>' +
      '<h3>Career roadmap</h3>' +
      '<div class="progress-label"><span>Your progress</span><span><b id="mProgText">' + progressPct(c) + '%</b></span></div>' +
      '<div class="bar"><span id="mProgBar" style="width:' + progressPct(c) + '%"></span></div>' +
      '<ol class="roadmap">' + c.roadmap.map(function (s, i) {
        var ck = done.indexOf(i) !== -1;
        return '<li class="' + (ck ? 'done' : '') + '"><label><input type="checkbox" data-step="' + i + '"' + (ck ? ' checked' : '') + '>' +
          '<span class="r-title">' + (i + 1) + '. ' + esc(s[0]) + '</span><span class="r-desc">' + esc(s[1]) + '</span></label></li>';
      }).join('') + '</ol>' +
      '<h3>Courses &amp; learning resources</h3>' +
      c.courses.map(function (k) {
        return '<div class="course-row"><div><strong>' + esc(k[0]) + '</strong><small>' + esc(k[1]) + ' · ' + esc(k[2]) + ' · ' + (k[3] ? 'Free' : 'Paid / audit') + '</small></div>' +
          '<a class="btn btn-outline btn-small" href="' + esc(PLATFORMS[k[1]] || '#') + '" target="_blank" rel="noopener noreferrer">Open ↗</a></div>';
      }).join('') +
      '<div class="m-actions"><button class="fav-btn' + (saved ? ' saved' : '') + '" data-fav="' + c.id + '">' + (saved ? '❤️ Saved' : '🤍 Save this career') + '</button>' +
      '<button class="btn btn-light btn-small" data-close="1">Close</button></div>';
    $('modalBody').innerHTML = html;
  }

  var lastFocus = null;
  function openModal(id) {
    if (!getCareer(id)) return;
    openCareerId = id;
    lastFocus = document.activeElement;
    renderModal();
    $('modal').hidden = false;
    document.body.style.overflow = 'hidden';
    $('modalClose').focus();
  }

  function closeModal() {
    $('modal').hidden = true;
    document.body.style.overflow = '';
    openCareerId = null;
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) { /* ignore */ } }
  }

  function toggleStep(careerId, idx, checked) {
    var arr = stepsDone(careerId).slice();
    var pos = arr.indexOf(idx);
    if (checked && pos === -1) arr.push(idx);
    if (!checked && pos !== -1) arr.splice(pos, 1);
    progress[careerId] = arr;
    store.set(KEY_PROGRESS, progress);
    var c = getCareer(careerId);
    var pct = progressPct(c);
    var bar = $('mProgBar'); var txt = $('mProgText');
    if (bar) bar.style.width = pct + '%';
    if (txt) txt.textContent = pct + '%';
    var li = document.querySelector('input[data-step="' + idx + '"]');
    if (li && li.closest) li.closest('li').classList.toggle('done', checked);
    renderDashboard();
    if (pct === 100) toast('🎉 Roadmap completed!');
  }

  /* ---------- Dashboard ---------- */
  function renderDashboard() {
    var name = profile.name ? esc(profile.name) : 'Student';
    $('dashWelcome').innerHTML = 'Welcome back, <strong>' + name + '</strong>! Here is your profile, saved careers and progress.';

    // profile form values (only set when not focused to avoid overwriting typing)
    var active = document.activeElement;
    var fields = { pName: 'name', pBranch: 'branch', pYear: 'year', pGoal: 'goal' };
    Object.keys(fields).forEach(function (id) {
      var el = $(id);
      if (el !== active) el.value = profile[fields[id]] || '';
    });

    var totalSteps = 0, doneSteps = 0;
    favs.forEach(function (id) {
      var c = getCareer(id);
      if (c) { totalSteps += c.roadmap.length; doneSteps += stepsDone(id).length; }
    });
    var overall = totalSteps ? Math.round(doneSteps / totalSteps * 100) : 0;
    $('dashStats').innerHTML =
      stat(favs.length, 'Saved careers') +
      stat(assessment ? 1 : 0, 'Assessment taken') +
      stat(doneSteps, 'Roadmap steps done') +
      stat(overall + '%', 'Overall progress');

    // recommendations
    var recs = assessment && assessment.results ? assessment.results.slice(0, 3) : [];
    $('dashRecs').innerHTML = recs.length ? recs.map(function (r) {
      var c = getCareer(r.id);
      if (!c) return '';
      return '<div class="mini-rec"><span class="cc-icon" aria-hidden="true">' + c.icon + '</span>' +
        '<div class="grow"><strong>' + esc(c.title) + '</strong><div class="bar"><span style="width:' + r.pct + '%"></span></div></div>' +
        '<b>' + r.pct + '%</b><button class="btn btn-outline btn-small" data-open="' + c.id + '">View</button></div>';
    }).join('') + '<div class="btn-row"><button class="btn btn-light btn-small" data-go="assessment">Retake assessment</button></div>'
      : '<p>You have not taken the assessment yet.</p><button class="btn btn-primary btn-small" data-go="assessment">Take the assessment</button>';

    // saved careers
    var saved = favs.map(getCareer).filter(Boolean);
    $('dashSaved').innerHTML = saved.length ? saved.map(function (c) {
      var pct = progressPct(c);
      return '<article class="card progress-card"><h3><span aria-hidden="true">' + c.icon + '</span> ' + esc(c.title) + '</h3>' +
        '<div class="progress-label"><span>Roadmap progress (' + stepsDone(c.id).length + '/' + c.roadmap.length + ')</span><span>' + pct + '%</span></div>' +
        '<div class="bar"><span style="width:' + pct + '%"></span></div>' +
        '<div class="btn-row"><button class="btn btn-primary btn-small" data-open="' + c.id + '">Open roadmap</button>' +
        '<button class="btn btn-outline btn-small" data-fav="' + c.id + '">Remove</button></div></article>';
    }).join('') : '<div class="empty">You have no saved careers yet. Browse <a href="#careers">careers</a> and tap “Save”.</div>';
  }

  function saveProfile(evt) {
    evt.preventDefault();
    profile = {
      name: $('pName').value.trim(),
      branch: $('pBranch').value,
      year: $('pYear').value,
      goal: $('pGoal').value.trim()
    };
    store.set(KEY_PROFILE, profile);
    renderDashboard();
    toast('✅ Profile saved');
  }

  function resetAll() {
    if (!window.confirm('This will delete your saved careers, profile, assessment and progress. Continue?')) return;
    [KEY_FAVS, KEY_PROFILE, KEY_ASSESS, KEY_PROGRESS].forEach(store.remove);
    favs = []; profile = {}; assessment = null; progress = {};
    clearAssessmentForm();
    refreshAll();
    toast('All saved data cleared');
  }

  /* ---------- Refresh ---------- */
  function updateBadge() { $('favBadge').textContent = favs.length; }

  function refreshAll() {
    updateBadge();
    renderHome();
    renderCareers();
    renderAssessResults();
    renderDashboard();
    if (openCareerId) renderModal();
  }

  /* ---------- Events ---------- */
  function onClick(e) {
    var t = e.target;
    if (!t || !t.closest) return;

    var favBtn = t.closest('[data-fav]');
    if (favBtn) { toggleFav(favBtn.getAttribute('data-fav')); return; }

    var openBtn = t.closest('[data-open]');
    if (openBtn) { openModal(openBtn.getAttribute('data-open')); return; }

    var closeBtn = t.closest('[data-close]');
    if (closeBtn) { closeModal(); return; }

    var chip = t.closest('.chip');
    if (chip) { toggleChip(chip); return; }

    var goBtn = t.closest('[data-go]');
    if (goBtn) { if (!$('modal').hidden) closeModal(); go(goBtn.getAttribute('data-go')); return; }

    var catBtn = t.closest('[data-cat]');
    if (catBtn) {
      $('catFilter').value = catBtn.getAttribute('data-cat');
      renderCareers();
      go('careers');
      return;
    }

    var navLink = t.closest('a[data-view]');
    if (navLink) {
      // hash change handles the view; just make sure the same-hash click still works
      if (location.hash === '#' + navLink.getAttribute('data-view')) {
        e.preventDefault();
        showView(navLink.getAttribute('data-view'));
      }
      return;
    }

    var inline = t.closest('a[href^="#"]');
    if (inline && !$('modal').hidden) closeModal();
  }

  function init() {
    $('year').textContent = new Date().getFullYear();
    buildChips();
    buildCategoryFilter();
    renderPlatforms();
    renderResources();
    restoreAssessmentForm();
    refreshAll();

    document.addEventListener('click', onClick);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !$('modal').hidden) closeModal();
    });
    window.addEventListener('hashchange', function () { showView(currentViewFromHash()); });

    $('navToggle').addEventListener('click', function () {
      var open = $('navLinks').classList.toggle('open');
      this.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.addEventListener('change', function (e) {
      var t = e.target;
      if (t && t.name === 'style') { selStyle = t.value; }
      if (t && t.getAttribute && t.hasAttribute('data-step') && openCareerId) {
        toggleStep(openCareerId, parseInt(t.getAttribute('data-step'), 10), t.checked);
      }
    });

    $('assessForm').addEventListener('submit', submitAssessment);
    $('assessReset').addEventListener('click', function () { clearAssessmentForm(); toast('Selection cleared'); });
    $('assessDemo').addEventListener('click', loadDemo);

    ['searchInput'].forEach(function (id) { $(id).addEventListener('input', renderCareers); });
    ['catFilter', 'demandFilter', 'sortSelect', 'savedOnly'].forEach(function (id) { $(id).addEventListener('change', renderCareers); });
    $('clearFilters').addEventListener('click', clearFilters);

    $('resSearch').addEventListener('input', renderResources);
    $('resLevel').addEventListener('change', renderResources);
    $('resFree').addEventListener('change', renderResources);

    $('profileForm').addEventListener('submit', saveProfile);
    $('loadDemo').addEventListener('click', loadDemo);
    $('resetAll').addEventListener('click', resetAll);

    showView(currentViewFromHash());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
