// All site copy lives here so it's easy to edit without touching layout code.

export const profile = {
  // Up to 3 photos of you for the Polaroid stack on the home page. Put files in public/work/.
  // The first one is the main photo. A placeholder shows while this is empty.
  photos: [
    { src: 'work/carole-grad.jpg', caption: 'officially a grad!' },
    { src: 'work/carole-mascot.jpg', caption: 'me + the mascot' },
  ],
  name: 'Carole Youssef',
  linkedin: 'https://www.linkedin.com/in/carole-youssef/',
  github: 'https://github.com/carole-youssef',
  email: '', // TODO: add your email, e.g. 'you@domain.com'. The Email button hides while this is empty.
  resume: '', // TODO: drop your resume in /public (e.g. /Carole-Youssef-Resume.pdf) and put the path here.
};

export const research = [
  {
    id: 'tweets',
    title: 'When does adding machines stop helping?',
    subtitle: 'Distributed tweet recommender benchmark',
    meta: 'Team of 3 · CPS 521 Data Science · Winter 2025',
    question:
      'We built a recommender over 57,763 tweets and ran it on 1, 2, 4 and 8 worker nodes. Does it actually get faster every time we add more machines?',
    method:
      'Compared two approaches, K-means clustering and TF-IDF with cosine similarity, in a MapReduce-style setup. Timed every stage (text processing, TF-IDF, the algorithm, message passing, merging) and derived a parallelization-gain formula.',
    findings: [
      'Cosine similarity was about 5x faster than K-means on one node (37.2 s vs 182.1 s).',
      'Similarity kept getting faster up to 8 nodes, 37% faster overall.',
      'K-means was fastest at 4 nodes (40% faster) and then slowed down at 8, because merging results grew from 29 s to 101 s. More hardware made it worse.',
    ],
    tools: ['Python', 'TF-IDF', 'K-means', 'Cosine similarity', 'Distributed agents', 'Profiling'],
    chart: 'scaling',
    stat: '5x', statLabel: 'faster with cosine similarity than K-means',
  },
  {
    id: 'heart',
    title: 'Which model should a clinic trust?',
    subtitle: 'Heart disease prediction with machine learning',
    meta: 'With a partner · CPS 844 Data Mining · Winter 2026',
    question:
      'Using 297 patient records and 13 clinical features from the UCI Cleveland dataset, which classifier predicts heart disease best, and what is it actually looking at?',
    method:
      'Cleaned the data, framed it as a yes/no problem, used a 70/30 split with feature scaling, and compared five classifiers. Then used Random Forest feature importance to explain what drives the predictions.',
    findings: [
      'Logistic Regression and SVM tied for best at 88.9% accuracy. The simplest model was as good as the most complex one.',
      'Five features drive about 58% of decisions, led by the number of blocked vessels and maximum heart rate.',
      'Called out the limits honestly: small sample, possible dataset bias, and overfitting risk in the decision tree (70%).',
    ],
    tools: ['Python', 'pandas', 'scikit-learn', 'Matplotlib'],
    chart: 'models',
    stat: '88.9%', statLabel: 'accuracy from the simplest model',
  },
  {
    id: 'segments',
    title: 'What do wholesale customers buy together?',
    subtitle: 'Customer segmentation and market basket analysis',
    meta: 'With a partner · CPS 844 Data Mining · Winter 2026',
    question:
      'A wholesaler has 440 clients and six product categories. Who are its customer types, and which products should it bundle?',
    method:
      'Scaled spending data, chose the number of clusters with the elbow method, segmented with K-Means, then mined association rules with Apriori and turned them into stocking and bundling advice.',
    findings: [
      'Found 3 clear segments: small balanced buyers, retail-type stores, and high-volume fresh and frozen buyers.',
      'Top rule: clients who buy detergents/paper and milk also buy grocery, with 92.4% confidence and lift 1.85, covering 36% of customers.',
    ],
    tools: ['Python', 'scikit-learn', 'MLxtend (Apriori)', 'Matplotlib'],
    image: 'work/segmentation-chart.jpg',
    imageAlt: 'Elbow method curve and scatter plot of the three customer segments',
    stat: '92%', statLabel: 'confidence on the top product bundle',
  },
];

export const software = [
  {
    id: 'carnival',
    title: '3D carnival shooting game',
    meta: 'Solo · CPS 511 Computer Graphics · Fall 2025',
    summary: 'A playable 3D shooting gallery written from scratch in C++ and OpenGL.',
    text: 'Animated duck targets move along a path, a controllable gun fires bullets with collision detection, the booth and floor are texture-mapped, and a custom GLSL shader draws the bullseye rings. About 3,200 lines of C++.',
    tools: ['C++', 'OpenGL', 'GLSL shaders', 'Texture mapping', 'Collision detection'],
    video: 'work/carnival-game.mp4',
    poster: 'work/carnival-game-poster.jpg',
  },
  {
    id: 'voiture',
    title: 'Voiture: ride-hailing database app',
    meta: 'Team of 3 · CPS 510 Databases · Fall 2024',
    summary: 'A ride-hailing system taken from an ER diagram to a working app.',
    text: 'Designed the data model for riders, drivers, vehicles, rides, routes, payments, promotions and feedback: 11 tables normalized to 3NF and checked for BCNF. Built views and queries, shell scripts to create and populate the database, a Java JDBC interface, then a PHP web front end on Oracle.',
    tools: ['Oracle SQL', 'ER modelling', 'Normalization', 'Java + JDBC', 'PHP', 'Bash'],
    href: 'https://github.com/carole-youssef/Ride-and-Pick-up-DBMS',
  },
];

export const moreOnGithub = [
  {
    title: 'ChatGPT usage survey analysis',
    text: 'Python analysis and charts of survey responses about ChatGPT usage.',
    href: 'https://github.com/carole-youssef/ChatGPT-data-analysis',
  },
  {
    title: 'All repositories',
    text: 'Coursework and side projects in Python, Java, JavaScript and more.',
    href: 'https://github.com/carole-youssef?tab=repositories',
  },
];

export const piston = {
  title: 'Finding what worked in an AI startup’s ad spend, then rebranding around it',
  meta: 'Piston AI · Co-Founder & Head of Marketing · April to July 2026',
  context:
    'Piston AI sells an AI phone receptionist to service businesses like HVAC companies. When I took over marketing, about $3,900 of past Meta ad spend had produced 93 leads at roughly $42 each, the live campaign was paying $96 per application, and the brand had almost no social presence (3 followers on Instagram).',
  cpl: [
    { label: '3 Mistakes', value: 21.2, win: true },
    { label: 'Stop Call Centre', value: 21.85, win: true },
    { label: 'Client Ghosting', value: 37.71 },
    { label: 'Notes Ad', value: 47.64 },
    { label: 'Giveaway', value: 48.17 },
    { label: 'ChatGPT Lol', value: 51.29 },
    { label: '35 Percent', value: 153.62 },
  ],
  average: 41.74,
  found: [
    'Two of ten past ads, a "3 mistakes" checklist and an "anti call centre" message, got leads at about half the average cost ($21 vs $42). "3 Mistakes" also converted over 3x better per impression than the next best.',
    'The live funnel was leaking: only 49% of ad clicks ever loaded the landing page, and it was worst on iPhone (48 clicks, 13 page views).',
    'The 129-second video ad had an average watch time of 3 seconds.',
  ],
  did: [
    'Wrote the brand system: positioning as an "AI Front Office" rather than a chatbot, voice rules, colour palette and type.',
    'Designed 13+ static ads and captions, rebuilding the two winning angles in the new look.',
    'Refreshed Instagram, Facebook and X so ad traffic lands on a credible brand.',
    'Planned a clean 4-angle hook test (speed, burnout, omnichannel, capacity) judged on cost per booked call, not clicks.',
  ],
  outcome:
    'The company paused paid ads and went back to cold calling before the test launched, so there are no test results to show. If I picked it back up, I would fix the iPhone page-load leak first, run the 4-hook test, and cut the application form down to 3 or 4 fields.',
  images: [
    { src: 'work/piston-three-mistakes.jpg', alt: 'Three Mistakes ad, rebuilt from the best-performing past angle' },
    { src: 'work/piston-ad-capacity.jpg', alt: 'Your receptionist can only answer one call at a time ad' },
    { src: 'work/piston-ad-receptionist.jpg', alt: 'You didn’t build a business to be its receptionist ad' },
    { src: 'work/piston-callcenter.jpg', alt: 'Offshore call center vs Piston AI comparison ad' },
    { src: 'work/piston-ad-omnichannel.jpg', alt: 'One system, every channel ad' },
    { src: 'work/piston-ad-answer-first.jpg', alt: 'The business that answers first wins ad' },
  ],
  note: 'Ad imagery was produced with AI tools under my art direction.',
};

export const build = {
  title: '3D carnival shooting game',
  meta: 'Solo · CPS 511 Computer Graphics · Fall 2025',
  text:
    'An interactive 3D scene in C++ and OpenGL: animated duck targets on a path, a controllable gun, bullets with collision detection, texture-mapped booth and floor, and a custom GLSL shader that draws the bullseye rings. About 3,200 lines of C++.',
  tools: ['C++', 'OpenGL', 'GLSL shaders', 'Texture mapping', 'Collision detection'],
  video: 'work/carnival-game.mp4',
  poster: 'work/carnival-game-poster.jpg',
};

export const design = [
  {
    title: 'Triton’s Taverna',
    meta: 'Brand identity · Solo · Illustrator · 2024',
    text: 'A full brand for a Greek seafood food truck. The concept ties Greece’s link to the sea to its mythology: a trident-and-wave logo, Greek-flag blue and white, a Greek key border, and the line “Feast like the Gods!”. I researched the audience and built a moodboard, then carried the system across a printed menu, sticker, truck wrap, Instagram story ad and web banner.',
    images: ['work/tritons-truck.jpg', 'work/tritons-menu.jpg', 'work/tritons-instagram.jpg', 'work/tritons-sticker.jpg'],
  },
  {
    title: '3 natural destinations in South America',
    meta: 'Illustrated carousel · Solo · Illustrator · 2024',
    text: 'A five-slide Instagram carousel for adventurous travellers, with fully illustrated landscapes of Valle de la Luna, Huascarán and Kaieteur Falls. Built with the pen tool, Shape Builder, gradient blends, custom brushes and texture effects.',
    images: ['work/sa-3-valle.jpg', 'work/sa-1-title.jpg', 'work/sa-2-map.jpg', 'work/sa-4-huascaran.jpg', 'work/sa-5-kaieteur.jpg'],
  },
  {
    title: 'Tastify: AI branding studio concept',
    meta: 'Branding · Self-initiated concept project · 2025',
    text: 'A mock project I set myself: an AI-assisted branding and social content studio for cafés. It never launched, but I designed the whole identity (8 logo concepts, a teal and peach system with line icons, a launch carousel), wrote a 4-week go-to-market plan, and made a spec campaign for Baroness bubble tea to show the offer. Baroness is concept work, not affiliated with the brand.',
    cover: 'work/baroness-duo.jpg',
    images: ['work/tastify-1.jpg', 'work/tastify-2.jpg', 'work/tastify-3.jpg', 'work/baroness-duo.jpg', 'work/baroness-lychee.jpg', 'work/baroness-matcha.jpg', 'work/baroness-purple-yam.jpg'],
  },
  {
    title: 'SOAKED magazine cover',
    meta: 'Editorial · Photoshop compositing · 2025',
    text: '“Larger Than Life” brief: a figure lounging in a giant soap bar on a pink tiled wall. I wrote the creative strategy and mood board first, then composited, retouched and set the type.',
    images: ['work/soaked-cover.jpg'],
  },
  {
    title: 'Velvet Static album cover',
    meta: 'Editorial · Photoshop · Concept / class piece · 2025',
    text: 'A digital album cover composite: a figure on a country road at a pink sunset, with custom curved display type.',
    images: ['work/velvet-static.jpg'],
  },
  {
    title: 'Accessible interactive ebook',
    meta: 'Digital publishing · Class project · 2025',
    text: 'Where design meets code: an EPUB3 ebook on the history of Chelsea F.C., built in InDesign and hand-edited in Sigil (XHTML and CSS). It embeds the anthem audio and fan video, has a designed cover and clickable table of contents, and carries alt text and full accessibility metadata targeting WCAG 2.1 AA, verified with Ace by DAISY.',
    images: ['work/chelsea-ebook.jpg', 'work/ebook-toc.jpg', 'work/ebook-page-1.jpg', 'work/ebook-page-2.jpg'],
    code: `<meta property="schema:accessMode">textual</meta>
<meta property="schema:accessibilityFeature">alternativeText</meta>
<meta property="schema:accessibilityFeature">structuralNavigation</meta>
<meta property="schema:accessibilityFeature">tableOfContents</meta>
<meta property="schema:accessibilityHazard">noFlashingHazard</meta>`,
    codeLabel: 'A few lines of the accessibility metadata in the package file',
  },
];

export const skills = [
  { group: 'Data & AI', items: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'SQL', 'Classification', 'Clustering', 'Association rules', 'NLP (NLTK, TF-IDF)', 'Network analysis', 'MATLAB'] },
  { group: 'Design', items: ['Illustrator', 'Photoshop', 'InDesign', 'Figma', 'Canva', 'Procreate', 'Brand identity', 'Typography', 'Illustration', 'Print production', 'Generative AI imagery'] },
  { group: 'Product & research', items: ['Funnel analysis', 'Ad performance analysis', 'Experiment design', 'Heuristic UX review', 'Accessibility (WCAG)', 'Research writing'] },
  { group: 'Engineering', items: ['React', 'JavaScript', 'Java', 'C++ / OpenGL', 'Oracle SQL', 'Git'] },
];

export const about = {
  intro: [
    'I studied computer science at Toronto Metropolitan University, and somewhere between writing Python and building food-truck brands in Illustrator, I realized I didn’t want to pick a side.',
    'The part of a project I enjoy most is the moment the data answers a question: which ad actually worked, which model you can trust, where the system slows down. Then I want to make that answer impossible to miss, with a clear chart, a strong brand or a design people want to look at.',
    'I can lose hours getting an ad to look exactly right. But I care more about results than about pretty, so I start with the numbers and let the design follow.',
  ],
  facts: [
    { k: 'Based in', v: 'Toronto, Canada' },
    { k: 'Studied', v: 'Computer Science, Toronto Metropolitan University' },
    { k: 'Looking for', v: 'Data & AI research, product design, data science' },
    { k: 'Happiest when', v: 'A messy dataset turns into one clear answer' },
  ],
  timeline: [
    { when: '2024', what: 'Design & layout studies', detail: 'Brand identity, illustration and print production in Illustrator.' },
    { when: '2024–25', what: 'Databases & data science', detail: 'Built Voiture, benchmarked a distributed recommender.' },
    { when: '2025', what: 'Tastify concept', detail: 'A mock AI branding studio for cafés, designed end to end.' },
    { when: '2025', what: 'Photoshop & computer graphics', detail: 'Editorial composites and a 3D OpenGL game.' },
    { when: '2026', what: 'Piston AI', detail: 'Co-Founder & Head of Marketing, April to July.' },
    { when: '2026', what: 'Machine learning & data mining', detail: 'Classification, clustering and association rules.' },
    { when: 'Next', what: 'What’s next', detail: 'Research, product and data roles in creative tech.' },
  ],
};
