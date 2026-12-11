(function () {
'use strict';

/* =================================================================
   DATA
   To add screenshots to a project, put the images in
   img/projects/<folder>/ and list them in that project's `shots`.
================================================================= */
var SF = 'img/projects/stockflow/';
var PROJECTS = [
  {
    name: 'StockFlow', kind: 'Web', isNew: true, title: 'StockFlow: Inventory Management System',
    blurb: 'An ASP.NET Core inventory system for products, warehouses, purchases, sales and stock movements, with reports.',
    tags: ['ASP.NET Core', 'EF Core', 'SQL Server'], metric: '15', metricLabel: 'REST API controllers',
    summary: 'StockFlow (SmartInventory) is a web-based inventory management system built on .NET 10 in a layered architecture: a Model project, a Business Logic Layer with services and AutoMapper, a Data Access Layer with repositories on Entity Framework Core, and an ASP.NET Core MVC web project. Every module has both MVC pages and a REST API, protected by cookie authentication with an admin-only policy.',
    shots: [
      [SF + 'products.png', 'Products, with search, category and status filters'],
      [SF + 'dashboard.png', 'Dashboard with totals and charts'],
      [SF + 'inventory.png', 'Stock by warehouse, with low-stock alerts'],
      [SF + 'sales-create.png', 'Creating a sale, which deducts stock'],
      [SF + 'reports.png', 'Reports and analytics'],
      [SF + 'transactions.png', 'Stock transaction log']
    ],
    groups: [],
    cols: [
      { h: 'Web (MVC + API)', n: ['15 MVC controllers', '15 API controllers', 'Cookie auth, AdminOnly policy', 'Dashboard charts'] },
      { h: 'Business layer', n: ['Product service', 'CRUD services', 'Operations service', 'AutoMapper profile'] },
      { h: 'Data layer', n: ['Generic repository', 'Product repository', 'Operations repository', 'EF Core DbContext'] },
      { h: 'SQL Server tables', n: ['Products', 'Categories', 'Warehouses', 'StockBalances', 'StockTransactions', 'PurchaseOrders', 'SalesOrders', 'Users and Roles'] }
    ],
    feats: ['CRUD with search, category and status filters, and paging for products, categories, suppliers, customers and warehouses', 'Purchases add stock and sales deduct it, per warehouse, with every movement logged as a transaction', "Stock adjustments and low-stock alerts against each product's reorder level", 'Dashboard with totals, a low-stock chart and a transaction mix chart, plus a printable reports page', 'Login, first-admin setup, user and role management, and notifications', 'Layered solution: Model, BLL and DAL projects behind the web project'],
    tb: [['Language', 'C#'], ['Framework', 'ASP.NET Core MVC and Web API, .NET 10'], ['Data access', 'Entity Framework Core'], ['Database', 'SQL Server'], ['Pattern', 'Layered: Model, BLL, DAL, Web']],
    repo: 'https://github.com/adel141/StockFlow'
  },
  {
    name: 'Prescription YOLO', kind: 'AI and ML', title: 'Automated Prescription Analysis with YOLO',
    blurb: 'Detects medicine names on prescription photos and maps them to the companies that make them.',
    tags: ['YOLO', 'Python', 'MedEx data'], metric: '0.87', metricLabel: 'mAP@0.5',
    summary: 'A Machine Learning course research project. A YOLO object detector reads medicine names straight from prescription images, with no OCR. The detections are mapped to manufacturers using data scraped from MedEx Bangladesh, which shows which pharmaceutical companies dominate prescriptions.',
    shots: [],
    groups: [
      { title: 'Final-epoch metrics', note: 'Bars start at 50%.', min: 50, max: 100, fmt: 'pct', rows: [['Precision', 83.6], ['Recall', 83.7], ['mAP@0.5', 87.0]] },
      { title: 'Detection score, top companies', note: 'Higher is more detections. Unmatched names (Unknown, score 412) are left out.', min: 0, max: 340, fmt: 'int', rows: [['Square', 328], ['Incepta', 300], ['Opsonin', 228], ['Beximco', 218], ['Aristopharma', 207]] }
    ],
    cols: [
      { h: 'Data', n: ['893 prescription images', '1,445 medicine classes', 'YOLO-format labels'] },
      { h: 'Model', n: ['YOLO detector', 'Train 622 images', 'Validate 176 images', 'Test 95 images'] },
      { h: 'Mapping', n: ['MedEx Bangladesh scrape', 'String matching', 'Unmatched = Unknown'] },
      { h: 'Analysis', n: ['Count-based score', 'Confidence-weighted score', 'Market share chart'] }
    ],
    feats: ['Detects medicine names directly, which avoids OCR trouble with handwriting', 'Maps detected brands to manufacturers using scraped MedEx data', 'Square (11.0%) and Incepta (10.1%) came out as the market leaders', 'Notes the limits: 1,445 classes is a hard problem and name mismatches cannot be fixed after detection'],
    tb: [['Type', 'Research paper, group project'], ['Course', 'Machine Learning, AIUB'], ['Team', 'Hamed Mohammed Adel, Eva Jahan, Zifanur Rahman, Shaikat Das Joy'], ['Metrics', 'Precision 0.836, Recall 0.837']],
    repo: ''
  },
  {
    name: 'Authorship Attribution', kind: 'AI and ML', title: 'Authorship Attribution with NLP',
    blurb: 'Works out who wrote a text, comparing classical NLP, BERT, RoBERTa and a stacked ensemble.',
    tags: ['BERT', 'RoBERTa', 'scikit-learn'], metric: '69.7%', metricLabel: 'best accuracy, 50 authors',
    summary: 'Group 09 project for Natural Language Processing (Summer 2025-2026), in two parts. The midterm built a classical pipeline with Naive Bayes, Logistic Regression and SVM. The final fine-tuned BERT and RoBERTa across an 8-setting grid and combined them in a stacked ensemble. My part was the RoBERTa experiments, the results visualization and the final comparison.',
    shots: [],
    groups: [
      { title: 'Reuters 50-50 (50 authors), test accuracy', note: 'Bars start at 50%. Best: RoBERTa.', min: 50, max: 100, fmt: 'pct', rows: [['Naive Bayes', 65.44], ['Logistic Reg.', 67.40], ['SVM', 66.96], ['BERT', 68.13], ['RoBERTa', 69.73], ['Ensemble', 69.33]] },
      { title: 'Spooky Author (3 authors), test accuracy', note: 'Bars start at 50%. Best: Naive Bayes, with the ensemble close behind.', min: 50, max: 100, fmt: 'pct', rows: [['Naive Bayes', 83.68], ['Logistic Reg.', 81.69], ['SVM', 81.92], ['BERT', 81.10], ['RoBERTa', 79.02], ['Ensemble', 83.52]] }
    ],
    cols: [
      { h: 'Preprocessing', n: ['Tokenization', 'Case folding', 'Lemmatization', 'Stop words and punctuation'] },
      { h: 'Classical', n: ['Bag-of-Words', 'TF-IDF', 'Naive Bayes', 'Logistic Regression', 'Linear SVM'] },
      { h: 'Transformers', n: ['bert-base-uncased', 'roberta-base', '8-setting grid', 'Early stopping'] },
      { h: 'Ensemble', n: ['Softmax probabilities', 'Logistic Regression meta-learner'] }
    ],
    feats: ['Two datasets: Reuters 50-50 with 50 authors and Spooky Author with 3 (Poe, Lovecraft, Shelley)', 'Grid over learning rate, batch size and weight decay, with a 70/15/15 stratified split', 'Transformers helped most on the hard 50-class task; a simple Bag-of-Words model held up on the easy 3-class task', 'The write-up explains why, including preprocessing that strips the style cues transformers use'],
    tb: [['Type', 'Course project, Group 09'], ['Course', 'Natural Language Processing, AIUB'], ['Team', 'Eva Jahan, Hamed Mohammed Adel, Touhid Ahmed Antu, Abdullah Farhan'], ['Tools', 'Python, NLTK, spaCy, scikit-learn, Hugging Face']],
    repo: ''
  },
  {
    name: 'Job Portal', kind: 'Web', title: 'Job Portal: Web Technologies Project',
    blurb: 'A PHP and MySQL job portal where seekers, employers, recruiters and admins each get their own workspace.',
    tags: ['PHP', 'MySQL', 'AJAX'], metric: '4', metricLabel: 'roles, 14 tables',
    summary: 'A full-stack job portal for the Web Technologies course, built in PHP with an MVC structure on a MySQL database. Job seekers search and apply, employers post jobs and review applicants, recruiters run a hiring pipeline for their clients, and admins moderate the whole site.',
    shots: [],
    groups: [],
    cols: [
      { h: 'Roles', n: ['Job Seeker', 'Employer', 'Recruiter', 'Admin'] },
      { h: 'Controllers', n: ['AuthController', 'SeekerController', 'EmployerController', 'RecruiterController', 'AdminController', 'MessageController', 'ApiController'] },
      { h: 'Front end', n: ['HTML and CSS views', 'JavaScript', 'AJAX endpoints', 'Route table'] },
      { h: 'MySQL tables', n: ['users', 'jobs', 'applications', 'saved_jobs', 'job_alerts', 'messages', 'complaints', 'categories'] }
    ],
    feats: ['Registration and login with separate dashboards for seekers, employers, recruiters and admins', 'Seekers: job search, applications, saved jobs, job alerts, notifications, messages and complaints', 'Employers: post and manage jobs, review and shortlist applicants, analytics, messaging', 'Recruiters: client list, outreach, application pipeline and analytics', 'Admins: approve or reject users, manage categories and featured jobs, resolve complaints, site analytics', 'MVC layout with models, controllers and views, and mysqli with error reporting'],
    tb: [['Language', 'PHP, JavaScript, HTML, CSS'], ['Database', 'MySQL (mysqli)'], ['Pattern', 'MVC with AJAX endpoints'], ['Course', 'Web Technologies, AIUB'], ['Tables', 'users, jobs, applications and 11 more']],
    repo: 'https://github.com/adel141/webtech_project'
  },
  {
    name: 'Nogor Nojor', kind: 'Mobile', title: 'Nogor Nojor: Civic Issue Reporting App',
    blurb: 'A Flutter app for reporting local public problems in Bangladesh and tracking them until they are solved. In progress.',
    tags: ['Flutter', 'Dart', 'Riverpod'], metric: 'Flutter', metricLabel: 'in progress',
    summary: 'A mobile-first civic platform where citizens report problems such as broken roads, blocked drains, garbage, streetlights and waterlogging, and admins and workers move each report through review, assignment and resolution. The Flutter app is in early development: the app shell, routing and the splash and sign-in screens are built, and the report, map and admin features are planned.',
    shots: [],
    groups: [],
    cols: [
      { h: 'Roles', n: ['Citizen', 'Admin', 'Worker'] },
      { h: 'App built so far', n: ['App shell', 'go_router routing', 'Splash screen', 'Sign-in screen widgets'] },
      { h: 'Planned features', n: ['Report with photo and location', 'Map of nearby reports', 'Upvotes and comments', 'Admin and worker dashboards'] },
      { h: 'Planned backend', n: ['Firebase Authentication', 'Cloud Firestore', 'Firebase Storage', 'Cloud Messaging'] }
    ],
    feats: ['Report status flow: Submitted, Under Review, Assigned, In Progress, Solved, Closed', 'Eight problem categories, with Bengali labels', 'Feature-based folder structure with Riverpod for state and go_router for navigation', 'A planned Next.js admin panel alongside the mobile app'],
    tb: [['Framework', 'Flutter, Dart'], ['State and routing', 'Riverpod, go_router'], ['Status', 'In development'], ['Targets', 'Android, web, Windows, Linux']],
    repo: 'https://github.com/adel141/Nogor-Nojor'
  },
  {
    name: 'Zero Hunger API', kind: 'Web', title: 'ZeroHunger: Food Collection API',
    blurb: 'An ASP.NET Core Web API that connects restaurants with surplus food to the staff who collect it.',
    tags: ['ASP.NET Core', 'EF Core', 'SQL Server'], metric: '5', metricLabel: 'REST controllers',
    summary: 'A Web API for a zero-hunger platform. Restaurants list surplus food and raise collection requests, and employees are assigned to collect it and update the status. It is built in three layers: the API, a business layer with services and AutoMapper, and a data layer with repositories on Entity Framework Core.',
    shots: [],
    groups: [],
    cols: [
      { h: 'API controllers', n: ['Restaurants', 'FoodItems', 'FoodCollectionRequests', 'Employees', 'Assignments'] },
      { h: 'Business layer', n: ['Services', 'Models', 'AutoMapper profile'] },
      { h: 'Data layer', n: ['Repositories', 'EF Core DbContext', 'Entities'] },
      { h: 'Database', n: ['SQL Server'] }
    ],
    feats: ['CRUD endpoints for restaurants, food items, employees and collection requests', 'Collection requests by restaurant, and assignments by employee or request', 'Status updates on requests and assignments through PUT endpoints', 'Separate API, BLL and DAL projects in one solution'],
    tb: [['Language', 'C#'], ['Framework', 'ASP.NET Core Web API'], ['Data access', 'Entity Framework Core'], ['Database', 'SQL Server'], ['Pattern', 'Three-layer, repository and service']],
    repo: 'https://github.com/adel141/ZeroHungerSol'
  },
  {
    name: 'PlanPro', kind: 'Desktop', title: 'PlanPro: Event Management System',
    blurb: 'Organizers create events, book venues and collect feedback, with a dashboard for each role.',
    tags: ['C#', 'WinForms', 'SQL Server'], metric: '4', metricLabel: 'user roles',
    summary: "An event management system for AIUB's Object-Oriented Programming II course, with a Siticone UI interface on a SQL Server database. Each of the four roles gets its own dashboard.",
    shots: [],
    groups: [],
    cols: [
      { h: 'Roles', n: ['Admin', 'Organizer', 'Attendee', 'Venue Manager'] },
      { h: 'Windows Forms screens', n: ['Login', 'Registration', 'Dashboards', 'Event Registration', 'Feedback', 'Manage Profile'] },
      { h: 'Data access', n: ['ADO.NET', 'SqlConnection', 'SqlCommand', 'SqlDataAdapter'] },
      { h: 'SQL Server tables', n: ['UserTB', 'EventTB', 'VenueInfo', 'Registration', 'Feedback', 'Payment'] }
    ],
    feats: ['Registration and login with role-based dashboards', 'Event creation and management', 'Venue booking and scheduling', 'Attendee registration and feedback', 'Sponsor management and notifications', 'Normalized schema with foreign keys for referential integrity'],
    tb: [['Language', 'C#, .NET Framework'], ['Interface', 'Windows Forms, Siticone UI'], ['Database', 'Microsoft SQL Server'], ['Course', 'AIUB OOP2, Fall 2024-2025'], ['Team', 'Team of 2']],
    repo: 'https://github.com/adel141/PlanPro'
  },
  {
    name: 'TravelMatrix', kind: 'Desktop', title: 'TravelMatrix: Travel Agency Management',
    blurb: 'Admins manage packages and users, and travellers browse and pay for packages.',
    tags: ['Java', 'Swing', 'File storage'], metric: '6', metricLabel: 'screens',
    summary: "A travel agency management system for AIUB's Object-Oriented Programming I course, for managing travel packages (transport, hotels, pricing) with separate admin and user dashboards.",
    shots: [],
    groups: [],
    cols: [
      { h: 'Roles', n: ['Admin', 'User'] },
      { h: 'Swing screens', n: ['Login', 'Registration', 'Admin Dashboard', 'User Dashboard', 'Forgot Password', 'Payment'] },
      { h: 'Classes', n: ['User', 'TrPackage', 'Package operations', 'User operations', 'ILoginOperation'] },
      { h: 'Storage', n: ['userdata.txt', 'packagedata.txt'] }
    ],
    feats: ['Create, read, update and delete for travel packages', 'User management: add, edit, remove, search', 'Separate admin and user dashboards', 'Password recovery and payment screens', 'Inheritance, encapsulation, polymorphism and interfaces', 'File-based persistence in plain text files'],
    tb: [['Language', 'Java'], ['Interface', 'Java Swing'], ['Storage', 'Local text files'], ['Course', 'AIUB OOP1, Summer 2023-2024'], ['Team', 'Team of 2']],
    repo: 'https://github.com/adel141/TravelMatrix'
  },
  {
    name: 'EDGE Django', kind: 'Web', title: 'EDGE Django Final Project',
    blurb: 'A blog application and a personal portfolio site, built for the Python (Django) training.',
    tags: ['Python', 'Django'], metric: '2', metricLabel: 'Django apps',
    summary: "The final project of the certified Python (Django) course in the ICT Division's EDGE programme.",
    shots: [],
    groups: [],
    cols: [{ h: 'Framework', n: ['Python', 'Django'] }, { h: 'Applications', n: ['Blog', 'Personal Portfolio'] }],
    feats: ['Blog application built with Django', 'Personal portfolio website built with Django', 'Completed for the EDGE Python (Django) certificate'],
    tb: [['Language', 'Python'], ['Framework', 'Django'], ['Programme', 'EDGE, Bangladesh Computer Council'], ['Certificate', 'EDGE-DSTS-123-9139-00019']],
    repo: 'https://github.com/adel141/EDGE_Django_Final_Project'
  }
];

var SKILLS = [
  { h: 'Languages', i: 'I', items: ['C#', 'Java', 'Python', 'JavaScript', 'PHP', 'SQL', 'C', 'C++', 'Dart', 'HTML', 'CSS'] },
  { h: 'Frameworks', i: 'II', items: ['ASP.NET Core MVC', 'ASP.NET Core Web API', '.NET Framework', 'Windows Forms', 'Entity Framework Core', 'Django', 'Java Swing', 'Flutter'] },
  { h: 'Data', i: 'III', items: ['Microsoft SQL Server', 'SSMS', 'MySQL', 'File-based storage'] },
  { h: 'AI and ML', i: 'IV', items: ['Machine Learning', 'NLP', 'Computer Vision', 'YOLO', 'BERT', 'RoBERTa', 'scikit-learn', 'Hugging Face'] },
  { h: 'Concepts', i: 'V', items: ['Object-oriented programming', 'Layered architecture', 'REST APIs', 'CRUD design', 'MVC'] },
  { h: 'Tools and design', i: 'VI', items: ['Git', 'GitHub', 'Visual Studio', 'VS Code', 'IntelliJ IDEA', 'NetBeans', 'Photoshop', 'Illustrator', 'Lightroom', 'Premiere Pro'] }
];

var GP = 'Grameenphone Academy';
var CERTS = [
  { name: 'Skill', note: '', items: [
    { title: 'Python (Django)', kind: 'Technical training', img: 'img/django.jpg', alt: 'Python (Django) training certificate from the EDGE Project of Bangladesh Computer Council',
      lines: [['Issuer', 'EDGE Project, Bangladesh Computer Council, ICT Division'], ['Conducted by', 'IIT, Jahangirnagar University'], ['Duration', 'Dec 2024 to Jan 2025, 80 hours'], ['Serial No.', 'EDGE-DSTS-123-9139-00019']] },
    { title: 'ASP.NET Core Development', kind: 'Technical training', img: '', alt: '',
      lines: [['Issuer', 'Ostad (ostad.com)'], ['Status', 'Course completed']] }
  ] },
  { name: 'Academic', note: 'On the school board certificates, the names of parents and the date of birth are blacked out.', items: [
    { title: "Dean's List Honors", kind: 'Academic honour', img: 'img/dean-list.jpg', alt: "Dean's List Honors certificate for Fall 2024-2025 from AIUB",
      lines: [['Issuer', 'AIUB, Faculty of Science and Technology'], ['Semester', 'Fall 2024-2025'], ['GPA', '3.96']] },
    { title: 'Junior School Certificate', kind: 'Board certificate', img: 'img/jsc.jpg', alt: 'Junior School Certificate 2017, personal details blacked out',
      lines: [['Board', 'Chittagong'], ['Examination', '2017'], ['GPA', '5.00 / 5.00']] },
    { title: 'Secondary School Certificate', kind: 'Board certificate', img: 'img/ssc.jpg', alt: 'Secondary School Certificate 2020, personal details blacked out',
      lines: [['Board', 'Chattogram'], ['Examination', '2020, Science'], ['GPA', '5.00 / 5.00']] },
    { title: 'Higher Secondary Certificate', kind: 'Board certificate', img: 'img/hsc.jpg', alt: 'Higher Secondary Certificate 2022, personal details blacked out',
      lines: [['Board', 'Chattogram'], ['Examination', '2022, Science'], ['GPA', '5.00 / 5.00']] }
  ] },
  { name: 'Volunteer', note: '', items: [
    { title: 'Volunteer, ICCA 2024', kind: 'Certificate of Appreciation', img: 'img/icca.jpg', alt: 'Certificate of Appreciation for volunteering at ICCA 2024, AIUB',
      lines: [['Event', '3rd International Conference on Computing Advancements'], ['Host', 'AIUB, Department of Computer Science'], ['Dates', '17 to 18 October 2024']] }
  ] },
  { name: 'Career development', note: '', items: [
    { title: 'AI-Powered Communication', kind: 'Certificate of Excellence', img: 'img/gp-ai.jpg', alt: 'Certificate of Excellence for AI-Powered Communication, Grameenphone Academy',
      lines: [['Issuer', GP], ['Completed', '22 June 2026']], verify: 'https://www.grameenphone.academy/cert/adc92946fc59' },
    { title: 'Build Your Future Before Graduation', kind: 'Certificate of Excellence', img: 'img/gp-build.jpg', alt: 'Certificate of Excellence for Build Your Future Before Graduation, Grameenphone Academy',
      lines: [['Issuer', GP], ['Completed', '28 September 2026']], verify: 'https://www.grameenphone.academy/cert/57ef7bc08ef4' },
    { title: 'Turn Ideas into Impact', kind: 'Certificate of Excellence', img: 'img/gp-turn.jpg', alt: 'Certificate of Excellence for Turn Ideas into Impact, Grameenphone Academy',
      lines: [['Issuer', GP], ['Completed', '1 November 2026']], verify: 'https://www.grameenphone.academy/cert/5ff5bc75ea6e' },
    { title: 'Impactful Presentations', kind: 'Certificate of Excellence', img: 'img/gp-impact.jpg', alt: 'Certificate of Excellence for Impactful Presentations, Grameenphone Academy',
      lines: [['Issuer', GP], ['Completed', '5 November 2026']], verify: 'https://www.grameenphone.academy/cert/6c101d152e33' }
  ] }
];

var WORKSHOPS = [
  ['Oct 2025', 'Mastering the Edit: Techniques for Creative Storytelling', 'AIUB Computer Club'],
  ['Jun 2024', 'Career Pathways: Industry Insights for Aspiring Software Engineers', 'Asif Bin Abedin, AIUB'],
  ['Jun 2024', 'First Steps in Research: Research Paper Writing for Beginners', 'Md. Saef Ullah Miah, AIUB'],
  ['Dec 2023', 'From Novice to Designer: Photoshop and Illustrator Essentials', 'Sayeed Hasan, AIUB']
];

/* =================================================================
   HELPERS
================================================================= */
function $(s, r) { return (r || document).querySelector(s); }
function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function pad(i) { return 'No. ' + (i < 9 ? '0' : '') + (i + 1); }
var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* A drawn desert plate for projects without screenshots */
function emblem(p, i) {
  var initials = p.name.split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
  var hue = [['#3a1d0e', '#8a4a22'], ['#2a1710', '#6b3418'], ['#1d140e', '#5c2e15']][i % 3];
  var id = 'em' + i;
  return '<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(p.name) + ' emblem">' +
    '<defs><linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120d09"/><stop offset=".7" stop-color="' + hue[1] + '"/><stop offset="1" stop-color="#d27a33"/></linearGradient></defs>' +
    '<rect width="400" height="250" fill="url(#' + id + 's)"/>' +
    '<circle cx="' + (70 + (i * 61) % 260) + '" cy="186" r="30" fill="#f2b56c" opacity=".85"/>' +
    '<path d="M0 180 C 80 160 140 176 220 166 C 300 156 340 182 400 170 L400 250 L0 250Z" fill="' + hue[0] + '"/>' +
    '<path d="M0 210 C 100 192 180 214 280 202 C 340 196 380 206 400 204 L400 250 L0 250Z" fill="#160e09"/>' +
    '<text x="200" y="100" text-anchor="middle" font-family="Syncopate, sans-serif" font-weight="700" font-size="54" letter-spacing="10" fill="#efe3cc" opacity=".92">' + esc(initials) + '</text>' +
    '<text x="200" y="132" text-anchor="middle" font-family="IM Fell English, serif" font-style="italic" font-size="15" fill="#d9b98a">' + esc(p.kind) + '</text>' +
    '</svg>';
}

/* =================================================================
   PROJECT GRID
================================================================= */
var grid = $('#projGrid');
$('#projTotal').textContent = PROJECTS.length;
grid.innerHTML = PROJECTS.map(function (p, i) {
  var thumb = p.shots.length
    ? '<img src="' + esc(p.shots[0][0]) + '" alt="" loading="lazy">' + '<span class="shots-badge">' + p.shots.length + ' screenshots</span>'
    : emblem(p, i);
  return '<button class="card reveal" type="button" data-i="' + i + '" data-kind="' + esc(p.kind) + '" aria-label="Open ' + esc(p.title) + '">' +
    '<span class="thumb">' + thumb + (p.isNew ? '<span class="new-badge">Latest</span>' : '') + '</span>' +
    '<span class="card-body">' +
      '<span class="card-top"><span class="card-no">' + pad(i) + '</span><span class="kind">' + esc(p.kind) + '</span></span>' +
      '<h3>' + esc(p.name) + '</h3>' +
      '<p>' + esc(p.blurb) + '</p>' +
      '<span class="tags">' + p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</span>' +
      '<span class="card-foot"><b>' + esc(p.metric) + '</b><span>' + esc(p.metricLabel) + '</span><span class="open">Open &rarr;</span></span>' +
    '</span></button>';
}).join('');

var KINDS = ['All', 'Web', 'AI and ML', 'Desktop', 'Mobile'];
var filters = $('#projFilters');
filters.innerHTML = KINDS.map(function (k, i) {
  return '<button class="chip" type="button" aria-pressed="' + (i === 0) + '" data-k="' + esc(k) + '">' + esc(k) + '</button>';
}).join('');
filters.addEventListener('click', function (e) {
  var b = e.target.closest('.chip'); if (!b) return;
  var k = b.getAttribute('data-k');
  $all('.chip', filters).forEach(function (c) { c.setAttribute('aria-pressed', String(c === b)); });
  $all('.card', grid).forEach(function (c) {
    var show = k === 'All' || c.getAttribute('data-kind') === k;
    c.classList.toggle('hide', !show);
    if (show) c.classList.add('in');
  });
});
grid.addEventListener('click', function (e) {
  var c = e.target.closest('.card'); if (!c) return;
  openProject(+c.getAttribute('data-i'));
});

/* =================================================================
   PROJECT DOSSIER (modal + screenshot gallery)
================================================================= */
var dlg = $('#dossier');
var gIndex = 0, gProj = null;

function openProject(i) {
  var p = PROJECTS[i];
  gProj = p; gIndex = 0;
  $('#dKicker').textContent = pad(i) + '  ·  ' + p.kind;
  $('#dTitle').textContent = p.title;
  $('#dSummary').textContent = p.summary;

  $('#dMetrics').innerHTML = p.groups.map(function (g) {
    var best = Math.max.apply(null, g.rows.map(function (r) { return r[1]; }));
    return '<div class="m-group"><h4>' + esc(g.title) + '</h4>' + g.rows.map(function (r) {
      var w = Math.max(2, Math.min(100, (r[1] - g.min) / (g.max - g.min) * 100));
      var v = g.fmt === 'pct' ? r[1].toFixed(1) + '%' : String(r[1]);
      return '<div class="m-row"><span class="l">' + esc(r[0]) + '</span><span class="b"><i class="' + (r[1] === best ? 'best' : '') + '" style="width:' + w.toFixed(1) + '%"></i></span><span class="v">' + v + '</span></div>';
    }).join('') + '<p class="m-note">' + esc(g.note) + '</p></div>';
  }).join('');

  $('#dFlow').innerHTML = p.cols.map(function (c, k) {
    return (k ? '<span class="flow-arrow" aria-hidden="true">&rarr;</span>' : '') +
      '<div class="flow-col"><h4>' + esc(c.h) + '</h4>' + c.n.map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('') + '</div>';
  }).join('');
  $('#dFeats').innerHTML = p.feats.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
  $('#dFacts').innerHTML = p.tb.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');

  var act = '';
  if (p.repo) {
    var clone = 'git clone ' + p.repo + '.git';
    act += '<a class="btn btn-spice" href="' + esc(p.repo) + '" target="_blank" rel="noopener">View on GitHub</a>' +
      '<div class="clone"><b>$</b><code>' + esc(clone) + '</code><button type="button" data-copy="' + esc(clone) + '">Copy</button></div>';
  } else {
    act += '<p class="m-note">Course research project. The source is not public.</p>';
  }
  $('#dActions').innerHTML = act;

  renderGallery(i);
  if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  dlg.scrollTop = 0;
  if (history.replaceState) history.replaceState(null, '', '#project-' + slug(p.name));
}
function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

function renderGallery(i) {
  var p = gProj, g = $('#dGallery');
  if (!p.shots.length) {
    g.innerHTML = '<div class="g-stage">' + emblem(p, i) + '<p class="g-empty">Screenshots for this project are on the way. The details and source are below.</p></div>';
    return;
  }
  var many = p.shots.length > 1;
  g.innerHTML =
    '<div class="g-stage">' +
      '<img id="gImg" alt="">' +
      (many ? '<button class="g-nav g-prev" type="button" aria-label="Previous screenshot">&larr;</button><button class="g-nav g-next" type="button" aria-label="Next screenshot">&rarr;</button>' : '') +
      '<span class="g-count" id="gCount"></span><span class="g-cap" id="gCap"></span>' +
    '</div>' +
    (many ? '<div class="g-thumbs">' + p.shots.map(function (s, k) {
      return '<button type="button" data-g="' + k + '" aria-label="Show screenshot ' + (k + 1) + ': ' + esc(s[1]) + '"><img src="' + esc(s[0]) + '" alt="" loading="lazy"></button>';
    }).join('') + '</div>' : '');
  showShot(0);
}
function showShot(k) {
  var p = gProj; if (!p || !p.shots.length) return;
  gIndex = (k + p.shots.length) % p.shots.length;
  var s = p.shots[gIndex], img = $('#gImg');
  img.src = s[0]; img.alt = p.name + ' screenshot: ' + s[1];
  $('#gCount').textContent = (gIndex + 1) + ' / ' + p.shots.length;
  $('#gCap').textContent = s[1];
  $all('.g-thumbs button', dlg).forEach(function (b, n) { b.setAttribute('aria-current', String(n === gIndex)); });
}

dlg.addEventListener('click', function (e) {
  if (e.target === dlg || e.target.closest('[data-close]')) { closeDlg(dlg); return; }
  if (e.target.closest('.g-prev')) { showShot(gIndex - 1); return; }
  if (e.target.closest('.g-next')) { showShot(gIndex + 1); return; }
  var t = e.target.closest('[data-g]'); if (t) { showShot(+t.getAttribute('data-g')); return; }
  if (e.target.id === 'gImg') { var s = gProj.shots[gIndex]; openLightbox(s[0], gProj.name + ': ' + s[1], e.target.alt); return; }
  var c = e.target.closest('[data-copy]'); if (c) { copyText(c.getAttribute('data-copy'), function (ok) { c.textContent = ok ? 'Copied' : 'Select it'; setTimeout(function () { c.textContent = 'Copy'; }, 1800); }); }
});
dlg.addEventListener('keydown', function (e) {
  if (!gProj || !gProj.shots.length) return;
  if (e.key === 'ArrowLeft') { showShot(gIndex - 1); e.preventDefault(); }
  if (e.key === 'ArrowRight') { showShot(gIndex + 1); e.preventDefault(); }
});
dlg.addEventListener('close', function () {
  if (history.replaceState) history.replaceState(null, '', '#projects');
});
function closeDlg(d) { if (typeof d.close === 'function') d.close(); else d.removeAttribute('open'); }

/* touch swipe in the gallery */
(function () {
  var x0 = null;
  dlg.addEventListener('touchstart', function (e) { if (e.target.closest('.g-stage')) x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 45) showShot(gIndex + (dx < 0 ? 1 : -1));
  });
})();

/* open a project straight from a link like #project-stockflow */
(function () {
  var m = /^#project-(.+)$/.exec(location.hash);
  if (!m) return;
  PROJECTS.forEach(function (p, i) { if (slug(p.name) === m[1]) setTimeout(function () { openProject(i); }, 300); });
})();

/* =================================================================
   LIGHTBOX
================================================================= */
var lb = $('#lightbox');
function openLightbox(src, cap, alt) {
  $('#lbImg').src = src; $('#lbImg').alt = alt || cap; $('#lbCap').textContent = cap;
  if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
}
lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('[data-close]')) closeDlg(lb); });

/* =================================================================
   SKILLS
================================================================= */
$('#arsenal').innerHTML = SKILLS.map(function (s) {
  return '<div class="kit reveal"><h3><i>' + s.i + '</i>' + esc(s.h) + '</h3><ul>' + s.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
}).join('');

/* =================================================================
   CERTIFICATES
================================================================= */
var tabs = $('#certTabs');
tabs.innerHTML = CERTS.map(function (t, i) {
  return '<button class="chip" type="button" role="tab" id="ctab' + i + '" aria-selected="' + (i === 0) + '" aria-controls="certGrid" data-t="' + i + '">' + esc(t.name) + ' <span aria-hidden="true">(' + t.items.length + ')</span></button>';
}).join('');
function showCerts(i) {
  var t = CERTS[i];
  $all('.chip', tabs).forEach(function (b, n) { b.setAttribute('aria-selected', String(n === i)); b.tabIndex = n === i ? 0 : -1; });
  $('#certGrid').setAttribute('aria-labelledby', 'ctab' + i);
  $('#certGrid').innerHTML = t.items.map(function (c) {
    var img = c.img
      ? '<button class="cert-img" type="button" data-src="' + esc(c.img) + '" data-cap="' + esc(c.title) + '" data-alt="' + esc(c.alt) + '" aria-label="View ' + esc(c.title) + ' certificate full size"><img src="' + esc(c.img) + '" alt="' + esc(c.alt) + '" loading="lazy"></button>'
      : '<div class="cert-none">Certificate image to be added</div>';
    return '<article class="cert">' + img + '<div class="cert-body"><span class="cert-kind">' + esc(c.kind) + '</span><h3>' + esc(c.title) + '</h3><dl>' +
      c.lines.map(function (l) { return '<div><dt>' + esc(l[0]) + '</dt><dd>' + esc(l[1]) + '</dd></div>'; }).join('') + '</dl>' +
      (c.verify ? '<a class="verify" href="' + esc(c.verify) + '" target="_blank" rel="noopener">Verify certificate &rarr;</a>' : '') +
      '</div></article>';
  }).join('');
  $('#certNote').textContent = t.note;
}
tabs.addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b) showCerts(+b.getAttribute('data-t')); });
tabs.addEventListener('keydown', function (e) {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  var cur = $all('.chip', tabs).findIndex(function (b) { return b.getAttribute('aria-selected') === 'true'; });
  var n = (cur + (e.key === 'ArrowRight' ? 1 : -1) + CERTS.length) % CERTS.length;
  showCerts(n); $('#ctab' + n).focus();
});
$('#certGrid').addEventListener('click', function (e) {
  var b = e.target.closest('.cert-img'); if (!b) return;
  openLightbox(b.getAttribute('data-src'), b.getAttribute('data-cap'), b.getAttribute('data-alt'));
});
showCerts(0);

$('#wsList').innerHTML = WORKSHOPS.map(function (w) {
  return '<li><span class="when">' + esc(w[0]) + '</span><div><b>' + esc(w[1]) + '</b><span class="by">' + esc(w[2]) + '</span></div></li>';
}).join('');

/* =================================================================
   CONTACT
================================================================= */
function copyText(text, done) {
  try { navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); }); }
  catch (e) { done(false); }
}
$('#copyMail').addEventListener('click', function () {
  var st = $('#copyStatus');
  copyText('hamedmohammedadel@gmail.com', function (ok) {
    st.textContent = ok ? 'Copied.' : 'Select the address to copy it.';
    setTimeout(function () { st.textContent = ''; }, 2400);
  });
});

/* =================================================================
   NAV: solid on scroll, active section, mobile menu
================================================================= */
var nav = $('#nav'), links = $('#navlinks'), toggle = $('.nav-toggle');
function onScroll() { nav.classList.toggle('solid', window.scrollY > 40); }
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
toggle.addEventListener('click', function () {
  var open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
links.addEventListener('click', function (e) {
  if (e.target.closest('a')) { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
});

if ('IntersectionObserver' in window) {
  var navMap = {};
  $all('a', links).forEach(function (a) { navMap[a.getAttribute('href').slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      $all('a', links).forEach(function (a) { a.classList.remove('active'); a.removeAttribute('aria-current'); });
      var a = navMap[en.target.id]; if (a) { a.classList.add('active'); a.setAttribute('aria-current', 'true'); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $all('main .section').forEach(function (s) { spy.observe(s); });

  /* reveal on scroll */
  var rv = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .06 });
  $all('.reveal').forEach(function (el, k) {
    if (el.classList.contains('card') || el.classList.contains('kit')) el.style.transitionDelay = (k % 3) * 90 + 'ms';
    rv.observe(el);
  });
} else {
  $all('.reveal').forEach(function (el) { el.classList.add('in'); });
}

/* =================================================================
   HERO: parallax dunes and drifting sand
================================================================= */
if (!reduceMotion) {
  var layers = [['.sun', .35], ['.dune1', .22], ['.dune2', .14], ['.dune3', .07], ['.dune4', .02]].map(function (l) {
    return { els: $all('.landscape ' + l[0]), f: l[1] };
  });
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = Math.min(window.scrollY, window.innerHeight);
      layers.forEach(function (l) { l.els.forEach(function (el) { el.style.transform = 'translateY(' + (y * l.f).toFixed(1) + 'px)'; }); });
      ticking = false;
    });
  }, { passive: true });

  var cv = $('#dust'), ctx = cv.getContext && cv.getContext('2d');
  if (ctx) {
    var W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), parts = [];
    var resize = function () {
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(140, W / 9));
      parts = [];
      for (var k = 0; k < n; k++) parts.push(spawn(true));
    };
    var spawn = function (anywhere) {
      return { x: anywhere ? Math.random() * W : -10, y: H * (.35 + Math.random() * .65), r: Math.random() * 1.5 + .3,
        vx: Math.random() * .6 + .2, vy: (Math.random() - .5) * .15, a: Math.random() * .5 + .15, w: Math.random() * Math.PI * 2 };
    };
    var visible = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(cv);
    var tick = function () {
      if (visible) {
        ctx.clearRect(0, 0, W, H);
        for (var k = 0; k < parts.length; k++) {
          var p = parts[k];
          p.w += .02; p.x += p.vx; p.y += p.vy + Math.sin(p.w) * .12;
          if (p.x > W + 10) parts[k] = spawn(false);
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(242,190,130,' + p.a + ')'; ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    };
    window.addEventListener('resize', resize);
    resize(); tick();
  }
}

})();
