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
  email: 'carole.syoussef@gmail.com',
  resumes: [
    { label: 'AI & Machine Learning', href: 'Carole-Youssef-Resume-AI.pdf', img: 'work/resume-ai.jpg', best: 'AI, machine learning and AI product roles', note: 'my vision-model web app, ML model comparisons and the distributed recommender, front and centre' },
    { label: 'Research & Data', href: 'Carole-Youssef-Resume-Research.pdf', img: 'work/resume-research.jpg', best: 'Data analyst, data science and research roles', note: 'studies, clean data, careful method comparisons and clear recommendations' },
    { label: 'Product & Design', href: 'Carole-Youssef-Resume-Product-Design.pdf', img: 'work/resume-product-design.jpg', best: 'Product, UX and graphic design roles', note: 'brand systems, UX flows and the marketing work behind them' },
  ],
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
    paper: 'work/papers/distributed-tweet-recommender.pdf',
    paperLabel: 'Read the full project report (PDF)',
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
    paper: 'work/papers/heart-disease-prediction.pdf',
    code: 'https://github.com/carole-youssef/data-mining-projects/tree/main/heart-disease-classification',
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
    paper: 'work/papers/wholesale-segmentation.pdf',
    code: 'https://github.com/carole-youssef/data-mining-projects/tree/main/wholesale-segmentation',
    imageAlt: 'Elbow method curve and scatter plot of the three customer segments',
    stat: '92%', statLabel: 'confidence on the top product bundle',
  },
  {
    id: 'chatgpt',
    title: 'Should universities allow ChatGPT?',
    subtitle: 'Survey study on generative AI in education',
    meta: 'Team of four · University coursework · 2023',
    question:
      'ChatGPT had just launched and universities were debating whether to ban it. What do students actually use it for, what worries them, and should it be allowed?',
    method:
      'We designed a survey with five demographic and five opinion questions and shared it with students worldwide, collecting 104 responses. After cleaning the data in a spreadsheet, I analyzed and charted it in Python, breaking results down by age, gender and faculty.',
    findings: [
      '71.2% said universities should allow ChatGPT, with the strongest support from science, engineering and business students.',
      'Students mostly use it as a study aid: explaining hard concepts (37), solving school problems (35) and quick research (33).',
      'The same students worried about it: 71 of 104 called it a form of plagiarism, and most said it can weaken critical thinking.',
      'About 47% had never used it at the time, so the results reflect early, cautious adoption.',
    ],
    tools: ['Python', 'pandas', 'Matplotlib', 'Survey design'],
    image: 'work/chatgpt-survey-chart.jpg',
    imageAlt: 'Bar charts of what students use ChatGPT for and their biggest worries',
    paper: 'work/papers/chatgpt-in-education.pdf',
    paperLabel: 'Read the full survey report (PDF)',
    code: 'https://github.com/carole-youssef/ChatGPT-data-analysis',
    stat: '71%', statLabel: 'of 104 students said allow it',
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

export const brs = {
  title: 'Bug Report System',
  meta: 'Team project · CPS 406 Software Engineering · Scrum',
  text: 'A web app where developers sign in, report bugs, track and close them, and see how bug counts change from sprint to sprint. I built it with a team over several Scrum iterations. We planned every feature as a user story, estimated it, tracked what it really took, and tested it against a written test plan.',
  tools: ['React', 'Firebase Auth', 'Cloud Firestore', 'Chakra UI', 'Zustand', 'Chart.js', 'React Router', 'Vite', 'Scrum / Agile', 'Test planning'],
  href: 'https://github.com/carole-youssef/cps406',
  walkthrough: [
    { src: 'work/brs-login.jpg', title: 'Sign in', text: 'Only signed-in developers get in. Firebase Auth handles log in and sign up, and the app checks that each username is unique.' },
    { src: 'work/brs-home.jpg', title: 'Home', text: 'A simple hub that explains the tool and sends you to the two main jobs: viewing reports or making one.' },
    { src: 'work/brs-report.jpg', title: 'Report a bug', text: 'A guided form: what the bug is, steps to reproduce it, its priority and status, and an option to subscribe to updates. Required fields are checked before it saves to Firestore.' },
    { src: 'work/brs-bugs.jpg', title: 'Track bugs', text: 'Every report in one table, newest first, with priority, status, who filed it and when. The bell lets you edit a report, for example to close it once it is fixed.' },
    { src: 'work/brs-detail.jpg', title: 'Read the details', text: 'Click any report to open the full description in a pop-up without leaving the list.' },
    { src: 'work/brs-stats.jpg', title: 'See the trends', text: 'Totals by status, priority and sprint, plus a Chart.js line graph of new versus closed bugs in each sprint.' },
  ],
  process: [
    { title: 'Product backlog', text: 'We wrote every feature as a user story from the developer’s point of view and ranked them by importance.' },
    { title: 'Task breakdown', text: 'Each story was split into concrete tasks, with the tools and functions each one needed.' },
    { title: 'Estimates vs. actuals', text: 'We estimated the effort for every story and task, then logged the real effort to see where we were off.' },
    { title: 'Team velocity', text: 'A velocity chart showed how much we finished each iteration, which set the scope of the next one.' },
    { title: 'Revised estimates', text: 'After each iteration we re-estimated what was left, using what we had learned.' },
    { title: 'Test plan', text: 'For the final iteration we wrote test conditions, inputs and expected outputs for every feature.' },
  ],
};

export const myAudio = {
  title: 'MyAudio: a Java music library app',
  meta: 'Object-oriented programming · Java coursework',
  text: 'A command-line app that manages songs, audiobooks and podcasts. You browse a simulated online store, download content into your library, build playlists, sort, and play things back. I built the class hierarchy (AudioContent with Song, AudioBook and Podcast subclasses, plus Seasons and Playlists), the library logic, and a search layer that uses HashMaps from title, artist and genre to store indexes so lookups are instant. Downloads work by range, by artist or by genre, with errors for anything already in your library.',
  tools: ['Java', 'OOP & inheritance', 'Polymorphism', 'HashMap indexes', 'ArrayLists', 'Custom exceptions', 'File parsing'],
  href: 'https://github.com/carole-youssef/myaudio-app',
  store: [{"type": "SONG", "id": "123", "title": "Yesterday", "year": 1965, "length": 2, "artist": "The Beatles", "composer": "Paul McCartney", "genre": "POP"}, {"type": "SONG", "id": "391", "title": "Here", "year": 2015, "length": 3, "artist": "Alessia Cara", "composer": "Alessia Cara", "genre": "POP"}, {"type": "SONG", "id": "374", "title": "Man's Not Hot", "year": 2017, "length": 2, "artist": "Michael Dapaah", "composer": "Michael Dapaah", "genre": "RAP"}, {"type": "SONG", "id": "185", "title": "Wicked Game", "year": 1989, "length": 4, "artist": "Chris Isaak", "composer": "Chris Isaak", "genre": "ROCK"}, {"type": "SONG", "id": "875", "title": "Clocks", "year": 2002, "length": 5, "artist": "Coldplay", "composer": "Guy Berryman, Chris Martin", "genre": "ROCK"}, {"type": "SONG", "id": "222", "title": "Scars To Your Beautiful", "year": 2015, "length": 4, "artist": "Alessia Cara", "composer": "Alessia Cara", "genre": "POP"}, {"type": "SONG", "id": "823", "title": "Radioactive", "year": 2012, "length": 3, "artist": "Imagine Dragons", "composer": "Josh Mosser, A. Grant, Dan Reynolds, Wayne Sermon, Ben McKee", "genre": "ROCK"}, {"type": "SONG", "id": "872", "title": "Feelin' Good", "year": 1965, "length": 3, "artist": "Nina Simone", "composer": "Anthony Newley, Leslie Bricusse", "genre": "JAZZ"}, {"type": "SONG", "id": "443", "title": "Wild Things", "year": 2015, "length": 4, "artist": "Alessia Cara", "composer": "Alessia Cara", "genre": "POP"}, {"type": "AUDIOBOOK", "id": "894", "title": "Harry Potter and the Goblet of Fire", "year": 2015, "length": 1236, "artist": "J.K. Rowling", "narrator": "Jim Dale", "chapters": ["The Riddle House", "The Scar", "The Invitation", "Back to The Burrow"]}, {"type": "AUDIOBOOK", "id": "376", "title": "Moby Dick", "year": 2018, "length": 1422, "artist": "Herman Melville", "narrator": "Pete Cross", "chapters": ["Loomings", "The Carpet-Bag", "The Spouter-Inn"]}, {"type": "AUDIOBOOK", "id": "284", "title": "Shogun", "year": 2018, "length": 3213, "artist": "James Clavel", "narrator": "Ralph Lister", "chapters": []}],
};

export const moreOnGithub = [
  {
    title: 'Sudoku solver',
    text: 'A Python backtracking solver with a playable Pygame board and a button that lets the solver finish the puzzle.',
    href: 'https://github.com/carole-youssef/sudoku_solver',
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
    process: [
      { title: 'The brief', text: 'I was assigned Southern European cuisine and chose Greek mains. Researching it, I kept coming back to Greece’s bond with the sea: 6,000 islands, fresh seafood, Poseidon, and the dolphin as the national animal. That became the concept: seafood, the sea and mythology, in the blue and white of the Greek flag.' },
      { title: 'Moodboard', text: 'I collected logos, menus, sticker sheets, truck wraps and ads I liked, and noted what each could teach me before drawing anything.', images: [{ src: 'work/process/tt-moodboard-1.jpg', caption: 'Logo and menu inspiration' }, { src: 'work/process/tt-moodboard-2.jpg', caption: 'Sticker and social ad inspiration' }] },
      { title: 'Colour and type', text: 'Two palettes: Greek-flag blues and whites as the base, with sea-glass greens as accents. For type I shortlisted Spartacus and Diogenes for headings, with Pottery Wheel and Latin Modern for menu text.', images: [{ src: 'work/process/tt-colour-type.jpg', caption: 'Palette and typeface shortlist' }] },
      { title: 'Names and sketches', text: 'I brainstormed names (Poseidon’s Pavilion, Santorini Seafood, Sparta Shore) and sketched a mark for each. Triton’s Tavern(a), after Poseidon’s son, won because his trident is simple enough to work at any size. I then redrew it as clean linework.', images: [{ src: 'work/process/tt-sketches.jpg', caption: 'Rough logo sketches and name ideas' }, { src: 'work/process/tt-linework.jpg', caption: 'Trident linework' }] },
      { title: 'Drafts and critique', text: 'I tested the logo in full colour, greyscale and one colour so it would hold up anywhere. My first sticker was a Greek column; after critique I swapped it for the tagline on a trident pattern, which reads faster and ties back to the logo. The menu started as text only before the illustrations and Greek key border went in.', images: [{ src: 'work/process/tt-logo-sheet.jpg', caption: 'Logo in full colour, greyscale and one colour' }, { src: 'work/process/tt-sticker-evolution.jpg', caption: 'Sticker: draft vs. final' }, { src: 'work/process/tt-menu-draft.jpg', caption: 'Menu: first text-only draft' }] },
      { title: 'Final system', text: 'For the food I traced reference photos into flat illustrations in the brand colours, then rolled everything out across the truck, menu, sticker, Instagram story and web banner.', images: [{ src: 'work/process/tt-ad-reference.jpg', caption: 'Reference photo vs. the final Instagram ad' }] },
    ],
  },
  {
    title: 'Piston AI: brand & ad campaign',
    meta: 'Real startup work · Co-Founder & Head of Marketing · 2026',
    text: 'The brand system I built for an AI phone-receptionist startup: “AI Front Office” positioning, voice rules, a charcoal and neon-green palette with Inter and Roboto Mono, and 13+ static ads that rebuilt the best-performing past angles. Ad imagery was produced with AI tools under my art direction. The full data story is in the Product & Marketing tab.',
    cover: 'work/piston-ad-receptionist.jpg',
    images: ['work/piston-ad-receptionist.jpg', 'work/piston-three-mistakes.jpg', 'work/piston-ad-capacity.jpg', 'work/piston-callcenter.jpg', 'work/piston-ad-omnichannel.jpg', 'work/piston-ad-answer-first.jpg'],
  },
  {
    title: '3 natural destinations in South America',
    meta: 'Illustrated carousel · Solo · Illustrator · 2024',
    text: 'A five-slide Instagram carousel for adventurous travellers, with fully illustrated landscapes of Valle de la Luna, Huascarán and Kaieteur Falls. Built with the pen tool, Shape Builder, gradient blends, custom brushes and texture effects.',
    images: ['work/sa-1-title.jpg', 'work/sa-2-map.jpg', 'work/sa-3-valle.jpg', 'work/sa-4-huascaran.jpg', 'work/sa-5-kaieteur.jpg', 'work/sa-6-references.jpg'],
    process: [
      { title: 'The idea', text: 'Travel and taking photos of places are hobbies of mine, so I pitched an Instagram series on underrated natural destinations for curious travellers. I planned soft blues, greens and browns with hints of pink and yellow to keep it calm, and short captions so the art could breathe.', images: [{ src: 'work/process/sa-proposal.jpg', caption: 'The proposal' }] },
      { title: 'Moodboard', text: 'I gathered illustrated landscapes, a palette and hand-drawn texture brushes to define a style: graphic illustration with a little realism in the foreground.', images: [{ src: 'work/process/sa-moodboard.jpg', caption: 'Moodboard, palette and textures' }] },
      { title: 'Reference to illustration', text: 'Each scene started from a reference photo. I traced the shapes with the pen tool, built clouds with the shape builder and blurred them, painted foliage with an oval brush, and roughened edges for texture.', images: [{ src: 'work/process/sa-valle-de-la-luna.jpg', caption: 'Valle de la Luna: reference vs. illustration' }, { src: 'work/process/sa-huascaran.jpg', caption: 'Huascarán: reference vs. illustration' }, { src: 'work/process/sa-kaieteur-falls.jpg', caption: 'Kaieteur Falls: reference vs. illustration' }] },
      { title: 'Critique and final', text: 'In critique the map felt unfinished, so I added an “On the map!” headline in the series’ bubbly type and darkened the sea to make the pins pop.', images: [{ src: 'work/process/sa-map-evolution.jpg', caption: 'Map: reference, draft and final' }] },
    ],
  },
  {
    title: 'Tastify: AI branding studio concept',
    meta: 'Branding · Self-initiated concept project · 2025',
    text: 'A mock project I set myself: an AI-assisted branding and social content studio for cafés. It never launched, but I designed the whole identity (8 logo concepts, a teal and peach system with line icons, a launch carousel), wrote a 4-week go-to-market plan, and made a spec campaign for Baroness bubble tea to show the offer. Baroness is concept work, not affiliated with the brand.',
    cover: 'work/baroness-duo.jpg',
    images: ['work/tastify-1.jpg', 'work/tastify-2.jpg', 'work/tastify-3.jpg', 'work/baroness-duo.jpg', 'work/baroness-lychee.jpg', 'work/baroness-matcha.jpg', 'work/baroness-purple-yam.jpg', 'work/dean-strawberry.jpg', 'work/dean-ube-1.jpg', 'work/dean-ube-2.jpg'],
    process: [
      { title: 'Plan first', text: 'Before designing anything I wrote a four-week plan: pick a niche (cafés and dessert shops), write the value proposition, research AI tools, and price a starter kit of 3 posts, AI captions and a story template.' },
      { title: 'Identity', text: 'My first logo idea was a fork and knife whose handles turn into circuit lines. I simplified it into a friendlier line mark with dots, drew a matching icon set at the same stroke weight, and chose a teal and peach palette.', images: [{ src: 'work/process/tf-identity.jpg', caption: 'Logo explorations and icon set' }] },
      { title: 'Launch carousel', text: 'I used the system for a 7-slide launch post: one idea and one icon per slide.', images: [{ src: 'work/process/tf-carousel.jpg', caption: 'Launch carousel slides' }] },
      { title: 'Moodboard per drink', text: 'For the Baroness concept I gave each drink its own world: cut out the real cup, then picked props and textures that match the flavour, like orchids and lilac marble for Purple Yam, lychees and ocean waves for Lychee Paradise, and a whisk and tray for matcha.', images: [{ src: 'work/process/tf-moodboard.jpg', caption: 'Drink cut-outs, props and textures' }] },
      { title: 'Drafts to final', text: 'Each poster went through rounds. Purple Yam moved from a flat gradient and all caps to the marble texture and softer title case. Lychee went from a cup that filled the frame to a smaller cup with room to breathe. Matcha switched to the real Baroness cup and got its logo tab back.', images: [{ src: 'work/process/tf-purple-yam-evolution.jpg', caption: 'Purple Yam: v1, v2, final' }, { src: 'work/process/tf-lychee-evolution.jpg', caption: 'Lychee Paradise: v1, v2, final' }, { src: 'work/process/tf-matcha-evolution.jpg', caption: 'Uji Matcha: v1, v2, final' }] },
      { title: 'AI product shots', text: 'For a second mock client, No. 10 Dean (an unofficial concept), I tried AI product photography. I started from real references, like the drink and a croissant, and used AI image tools to place them into bright, believable café scenes with the logo on top, then made two settings for an ube iced latte.', images: [{ src: 'work/process/dean-reference.jpg', caption: 'References (drink and croissant) and the finished shot' }] },
    ],
  },
  {
    title: 'SOAKED magazine cover',
    meta: 'Editorial · Photoshop compositing · 2025',
    text: '“Larger Than Life” brief: a figure lounging in a giant soap bar on a pink tiled wall. I wrote the creative strategy and mood board first, then composited, retouched and set the type.',
    images: ['work/soaked-cover.jpg'],
    process: [
      { title: 'Creative strategy', text: 'The brief was a “Larger than Life” magazine cover. I went for a soft pastel aesthetic: a giant soap bar as the product shot, with a woman lounging in it like a bath, floating bubbles for depth, a tiled bathroom wall and chrome fixtures for realism.' },
      { title: 'Moodboard', text: 'I studied covers for their pastel palettes, bathroom sets, relaxed poses and how real and blurred bubbles create movement.', images: [{ src: 'work/process/sk-moodboard.jpg', caption: 'Cover moodboard with notes' }] },
      { title: 'Sketches', text: 'Two rough layouts to work out where the soap, model, masthead and bubbles would sit.', images: [{ src: 'work/process/sk-sketches.jpg', caption: 'Rough sketches' }] },
      { title: 'Type and colour', text: 'I shortlisted soft editorial serifs for the masthead and thin sans-serifs for the cover lines, with a creamy pastel palette.', images: [{ src: 'work/process/sk-type-colour.jpg', caption: 'Typeface options and palette' }] },
      { title: 'Early concept', text: 'My first draft was called “Soap”: a model lying on a yellow soap bar against mint green. It felt flat, so I moved to pink tiles, put her inside the soap as if it were a bath, and renamed it SOAKED.', images: [{ src: 'work/process/sk-early.jpg', caption: 'Early “Soap” concept' }] },
      { title: 'Building it in layers', text: 'In Photoshop: the pink bathroom, a water puddle, the soap bar recoloured and hollowed out to replace the tub, the model matched to the light with Levels and Color Balance, foam and bubbles painted with a custom bubble brush I made, then the masthead, cover lines, barcode and price.', images: [{ src: 'work/process/sk-stages.jpg', caption: 'All seven build stages, from the Photoshop layers' }] },
    ],
  },
  {
    title: 'Velvet Static album cover',
    more: true,
    meta: 'Editorial · Photoshop · Concept / class piece · 2025',
    text: 'A digital album cover composite: a figure on a country road at a pink sunset, with custom curved display type.',
    images: ['work/velvet-static.jpg'],
    process: [
      { title: 'Choosing the mood', text: 'I wanted a nostalgic, indie, film-photo feel. I tried four backgrounds (a sunset dirt road, a yellow field, a boardwalk and a lake dock), several cameras and two pairs of headphones. I kept the dirt road and a small film camera on a wrist strap, and dropped the headphones because the cover is about photos, not gear.', images: [{ src: 'work/process/vs-options.jpg', caption: 'Options I tried: backgrounds, cameras and props' }] },
      { title: 'Building it in layers', text: 'The background went in first, then the back half of the camera strap, then the model, matched to the sunset with shadows, Levels and Color Balance, then the front of the camera, so the strap wraps naturally around her hand. Then came the arched title, a film-grain layer and a final colour balance to tie it together.', images: [{ src: 'work/process/vs-stages.jpg', caption: 'All seven build stages, from the Photoshop layers' }] },
    ],
  },
  {
    title: 'Coptic icon',
    more: true,
    meta: 'Illustration · Procreate · Personal piece · 2025',
    text: 'A digital study of a hand-painted Coptic icon of the Virgin Mary holding Christ. I recreated it in Procreate, just for me, keeping the traditional style: bold black outlines, gold halos, deep blue and red robes with soft painted folds, and the lettering that names Mary and Christ on either side.',
    images: ['work/coptic-icon.jpg'],
    process: [
      { title: 'The reference', text: 'I worked from a hand-painted icon on gold leaf, signed Natalie, 2017. My goal was to translate it into digital painting while keeping its proportions, symbols and lettering faithful.', images: [{ src: 'work/process/ci-reference.jpg', caption: 'Reference icon by Natalie, 2017 (not my work)', small: true }] },
      { title: 'Background, then line art', text: 'Instead of flat gold, I blended a warm gradient from pale gold at the top to deep brown at the bottom, so the figures would glow against it. Then I inked the outlines on top: the halos, the veil, the faces, the hands, the scroll and the lettering.', images: [{ src: 'work/process/ci-background.jpg', caption: 'Blended background' }, { src: 'work/process/ci-lineart.jpg', caption: 'Line art' }] },
      { title: 'Colour and shading', text: 'Next I painted the robes, faces and hands with soft shading under the line art to give the folds depth, and added the small stars on Mary’s veil. At this point the halos were still see-through, showing the background.', images: [{ src: 'work/process/ci-shading.jpg', caption: 'Colour and shading, halos still open', small: true }] },
      { title: 'Gold halos', text: 'Last, I filled both halos in solid gold so they stand out from the background like the gold leaf on a real icon.', images: [{ src: 'work/process/ci-colour.jpg', caption: 'Halos filled in gold', small: true }] },
    ],
  },
  {
    title: 'The Science of Baking: Banana Bread',
    more: true,
    meta: 'Motion · Animaker · Team of 3 · CPS 621 · 2026',
    text: 'A one-minute animated explainer on the chemistry behind banana bread: why overripe bananas taste sweeter, how baking soda makes it rise, and what browns it in the oven. I did the animation and editing; teammates wrote the script and voiceover and built the presentation.',
    images: ['work/banana-bread-poster.jpg'],
    cover: 'work/banana-bread-cover.jpg',
    video: 'work/banana-bread.mp4',
    process: [
      { title: 'The story', text: 'The brief was a one-minute animation on any topic, using audio, images and animation. We picked baking science and split the story into three beats: enzymes breaking starch into sugar in overripe bananas, baking soda reacting to release carbon dioxide so the batter turns fluffy, and the Maillard reaction between proteins and sugars that browns the crust.', images: [{ src: 'work/process/bb-scene1.jpg', caption: 'Preparation scene' }, { src: 'work/process/bb-scene2.jpg', caption: 'The Maillard reaction scene' }] },
      { title: 'Collecting materials', text: 'We generated the illustrations (bananas, beakers, the mixing bowl, the bread) with Gemini, mixed them with Animaker’s built-in character and props, and pulled a few GIFs from Giphy.', images: [{ src: 'work/process/bb-materials.jpg', caption: 'AI images, Animaker elements and GIFs' }] },
      { title: 'Audio', text: 'The voiceover was recorded on Windows, then cropped and enhanced in Animaker. We layered in typewriter sounds for the animated titles, background music, and bubbling sounds for the batter.', images: [{ src: 'work/process/bb-audio.jpg', caption: 'Voiceover and sound effects' }] },
      { title: 'Editing', text: 'I resized, enhanced, cropped and removed backgrounds from the images in Photopea, built paint-splatter and fade transitions between scenes, recorded audio for the GIFs, and synced every visual to the voiceover.', images: [{ src: 'work/process/bb-edits.jpg', caption: 'Image edits and transitions' }] },
      { title: 'Animating', text: 'I built the video scene by scene on Animaker’s timeline: the character introducing each step, sugar dots streaming out of the bananas, popping “Fluffy!” clouds as the bread rises, and protein and sugar molecules meeting for the Maillard reaction. Then I exported it in 720p.', images: [{ src: 'work/process/bb-animate.jpg', caption: 'Building scenes in Animaker' }] },
    ],
  },
  {
    title: 'Accessible interactive ebook',
    book: ['work/book/b0.jpg', ...Array.from({ length: 31 }, (_, i) => `work/book/p${String(i + 1).padStart(2, '0')}.jpg`)],
    meta: 'Digital publishing · Class project · 2025',
    text: 'Where design meets code: an EPUB3 ebook on the history of Chelsea F.C., built in InDesign and hand-edited in Sigil (XHTML and CSS). It embeds the anthem audio and fan video, has a designed cover and clickable table of contents, and carries alt text and full accessibility metadata targeting WCAG 2.1 AA, verified with Ace by DAISY.',
    images: ['work/chelsea-ebook.jpg', 'work/ebook-toc.jpg', 'work/ebook-page-1.jpg', 'work/ebook-page-2.jpg'],
    code: `<meta property="schema:accessMode">textual</meta>
<meta property="schema:accessibilityFeature">alternativeText</meta>
<meta property="schema:accessibilityFeature">structuralNavigation</meta>
<meta property="schema:accessibilityFeature">tableOfContents</meta>
<meta property="schema:accessibilityHazard">noFlashingHazard</meta>`,
    codeLabel: 'A few lines of the accessibility metadata in the package file',
    process: [
      { title: 'Research first', text: 'I started by reviewing an existing ebook, Alice’s Adventures in Wonderland in Apple Books, for design, function and ease of use. I liked the page-turn animation and dark mode, but the pages felt plain with no images or media, and the metadata was thin.' },
      { title: 'A simple ebook', text: 'Next I turned Little Women into a clean, reflowable EPUB: I prepared the manuscript, styled it in InDesign and designed the cover.', images: [{ src: 'work/process/eb-little-women.jpg', caption: 'Little Women cover' }] },
      { title: 'Fixing what I found', text: 'For the Chelsea F.C. book I fixed every problem from my review: embedded anthem audio and a fan video, photos, custom fonts, a clickable table of contents, full metadata, and accessibility work (alt text, ARIA, reading order and page navigation). I built the cover in layers and checked the finished book with Ace by DAISY.', images: [{ src: 'work/process/eb-cover-stages.jpg', caption: 'Cover build stages' }] },
    ],
  },
];

export const skills = [
  { group: 'Data & AI', items: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'PyTorch', 'SQL', 'Classification', 'Clustering', 'Association rules', 'NLP (NLTK, TF-IDF, Word2Vec)', 'Network analysis (NetworkX)', 'MATLAB', 'Image & audio processing', 'ChatGPT', 'Gemini', 'Claude'] },
  { group: 'Design', items: ['Illustrator', 'Photoshop', 'InDesign', 'Figma', 'Canva', 'Procreate', 'Graphic design', 'Photo compositing', 'Prototyping', 'Brand identity', 'Typography', 'Illustration', 'Print production', 'Generative AI imagery', 'Nano Banana'] },
  { group: 'Product & research', items: ['Funnel analysis', 'Meta Ads', 'Ad performance analysis', 'Survey design', 'A/B testing', 'Experiment design', 'Heuristic UX review', 'Accessibility (WCAG)', 'Research writing'] },
  { group: 'Engineering', items: ['React', 'JavaScript', 'HTML/CSS', 'Node.js', 'Flask', 'Python', 'Java', 'C', 'C++ / OpenGL', 'Lisp', 'Oracle SQL', 'Linux', 'Docker', 'Git', 'Functional programming (Haskell, Elixir, Rust)'] },
  { group: 'Security & networks', items: ['Wireshark', 'Packet analysis', 'Sniffing & spoofing labs', 'Cryptography in Python', 'Diffie-Hellman', 'ElGamal', 'Elliptic-curve crypto', 'TCP/IP, DNS, HTTP'] },
  { group: 'Languages', items: ['English (fluent)', 'Arabic (fluent)', 'French (basic)', 'German (basic)'] },
];

export const community = {
  title: 'Orthodox Christian Student Association',
  role: 'Executive · affiliated with U of T',
  reach: '60–100',
  reachLabel: 'people per event',
  events: ['Sip & Seek nights', 'Bonfire nights', 'Picnics', 'Midnight praises', 'Study halls', 'On-campus liturgies', 'Collabs with York and TMU COCA'],
};

export const church = {
  title: 'St. Moses & St. Katherine Coptic Orthodox Church',
  short: 'SMSK',
  roles: [
    { role: 'Sunday school teacher, JK/SK', when: 'Volunteer · since early 2026', text: 'I teach a class of about 15 junior and senior kindergarten kids each week, turning Bible stories, saints and prayers into lessons little ones can follow.' },
    {
      role: 'Summer camp counsellor & community programs',
      when: 'Paid · Summer 2026',
      text: 'I ran day-to-day camp life for kids aged 6 to 14 and helped with the church’s wider community programs.',
      points: [
        'Led educational lessons (with slides I made), arts and crafts, outdoor play and youth sessions',
        'Helped plan family fun and education days, community events, day trips and excursions',
        'Kept things safe and inclusive for newcomer families, racialized communities and kids with disabilities',
        'Served at community lunches and dinners supporting food security in the neighbourhood',
        'Coordinated youth services: scheduling, calls with staff and vendors, and following up on action items',
      ],
    },
  ],
  hubIntro: 'To keep the Sunday school organised, I built a Google Sheets workbook for each grade, with a tab for each job. Below is a working copy with sample data, so no real student details are shown. Tick the boxes and the totals update the same way my COUNTIF formulas do.',
  tabs: [
    { id: 'info', label: 'Info List', text: 'A family directory for every student: birthdays, parent contacts, preferred emails, addresses and dietary needs. It means allergies and emergency contacts are one click away.' },
    { id: 'plan', label: 'Lesson Plan', text: 'A full-year weekly calendar with each lesson’s topic, a link to its lesson file, which volunteer is leading, who is away, and the birthdays and church events coming up.' },
    { id: 'attendance', label: 'Attendance', text: 'A 52-week checkbox tracker. COUNTIF adds up each student’s weeks present and turns it into an attendance rate, so I can see who we haven’t seen in a while.' },
    { id: 'points', label: 'Points', text: 'A points and tickets tracker that rewards participation, which keeps the kids excited to come back each week.' },
  ],
  sample: {
    students: ['Student A', 'Student B', 'Student C', 'Student D', 'Student E'],
    weeks: ['Sep 7', 'Sep 14', 'Sep 21', 'Sep 28', 'Oct 5', 'Oct 12'],
    present: [[1, 1, 1, 0, 1, 1], [1, 0, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [0, 1, 0, 1, 1, 0], [1, 1, 1, 1, 0, 1]],
    plan: [
      { week: 'Sep 7', topic: 'Spirituality: prayer', lead: 'Carole', note: '1 birthday' },
      { week: 'Sep 14', topic: 'History: St. Moses the Strong', lead: 'Volunteer 2', note: '' },
      { week: 'Sep 21', topic: 'Liturgy: parts of the church', lead: 'Volunteer 3', note: 'Carole away' },
      { week: 'Sep 28', topic: 'Spirituality: fasting', lead: 'Carole', note: 'Church picnic' },
    ],
    info: [
      { name: 'Student A', dob: 'Mar 2021', contact: 'Parent A', diet: 'None' },
      { name: 'Student B', dob: 'Jul 2020', contact: 'Parent B', diet: 'Nut allergy' },
      { name: 'Student C', dob: 'Jan 2021', contact: 'Parent C', diet: 'None' },
      { name: 'Student D', dob: 'Oct 2020', contact: 'Parent D', diet: 'Vegetarian' },
    ],
    points: [12, 9, 15, 6, 11],
  },
  posters: [
    { src: 'work/church/fall-fair.jpg', caption: 'Sunday school Fall Fair poster', text: 'A bright, kid-friendly poster in a paper-collage style for our Sunday school Fall Fair: “Holy-ween” costumes, a BBQ, a bouncy castle and a petting zoo.' },
    { src: 'work/church/servants-day.jpg', caption: 'Servants’ Spiritual Day poster', text: 'A calmer watercolour design for a day of talks for church servants, built around the SMSK logo, the theme verse and the speaker.' },
  ],
  skills: ['Google Sheets', 'COUNTIF formulas', 'Checkboxes & data validation', 'Volunteer scheduling', 'Curriculum planning', 'Record keeping', 'Teaching'],
};

export const about = {
  intro: [
    'I’m happiest surrounded by my friends and family, and I’m usually the one who reaches out first. New face in the room? Group chat gone quiet? I’m probably already saying hi.',
    'Faith and community are a big part of who I am. I love serving in my church, where I teach Sunday school and worked as a summer camp counsellor, and as an executive with the Orthodox Christian Student Association, affiliated with U of T, I help run events that bring 60 to 100 students together each time.',
    'I’m creative to my core. Designing a poster, illustrating a scene, getting the colours on a brand just right: that’s how I recharge. I also studied computer science, so there’s a curious, techy side to everything I make.',
  ],
  facts: [
    { k: 'Based in', v: 'Toronto, Canada' },
    { k: 'Graduated', v: 'Computer Science, Toronto Metropolitan University' },
    { k: 'Happiest when', v: 'I’m with my friends and family' },
    { k: 'In three words', v: 'Creative, bubbly, social' },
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

export const photoSearch = {
  title: 'Photo search: a PHP and MySQL web app',
  meta: 'Web Systems · CPS 530 coursework',
  text: 'A small database-backed site: I designed a Photographs table, seeded it from PHP, and built pages that list every photo, filter by place, pull a random pick with a live count, and search by location and year. The search fills its dropdowns from the data and uses prepared statements so user input never touches the SQL directly.',
  tools: ['PHP', 'MySQL', 'Prepared statements', 'HTML / CSS', 'JavaScript', 'React (final lab)'],
  sql: 'SELECT * FROM Photographs\nWHERE location = ? AND YEAR(date_taken) = ?',
  photos: [
    { subject: 'Pyramids', location: 'Egypt', year: 2009, src: 'work/photo-egypt.jpg' },
    { subject: 'Louvre', location: 'Paris', year: 2015, src: 'work/photo-paris.jpg' },
    { subject: 'Temple', location: 'Japan', year: 2017, src: 'work/photo-japan.jpg' },
    { subject: 'Stonehenge', location: 'England', year: 2018, src: 'work/photo-england.jpg' },
    { subject: 'Rome', location: 'Italy', year: 2020, src: 'work/photo-italy.jpg' },
    { subject: 'Toronto', location: 'Ontario', year: 2020, src: 'work/photo-ontario.jpg' },
  ],
};

export const moodboard = {
  title: 'City moodboards: what does a city look like online?',
  meta: 'Personal project · Full-stack web app · AI image analysis · 2025',
  text: 'I collected 123 Instagram posts (733 images) about five cities and built a web app that turns them into moodboards. Each image goes through an AI model that labels its scene, k-means clustering that pulls out its three main colours, and sentiment analysis on its caption. Users sign up, browse a city, filter by mood, favourite or shuffle posts, and save their own boards.',
  method: [
    { title: 'Collect', text: 'Gathered posts per city with Instaloader into a CSV of captions, places, dates and hashtags.' },
    { title: 'See', text: 'CLIP matched each image against 30 scene labels, like skyline, market, neon lights or cafés.' },
    { title: 'Colour', text: 'K-means on each image’s pixels found its three dominant colours.' },
    { title: 'Feel', text: 'TextBlob scored each caption as positive, neutral or negative.' },
    { title: 'Build', text: 'A Flask app with logins and saved boards, filtering by sentiment and colour-led layouts.' },
  ],
  href: 'https://github.com/carole-youssef/city-moodboard',
  tools: ['Python', 'Flask', 'SQLAlchemy', 'CLIP (Hugging Face)', 'scikit-learn k-means', 'TextBlob', 'pandas', 'Instaloader', 'JavaScript'],
  cities: [
  {
    "name": "Tokyo",
    "posts": 29,
    "palette": [
      "#1e1f24",
      "#5a575c",
      "#9f9193",
      "#c1c2c5",
      "#b63f2f",
      "#3c83ae"
    ],
    "themes": [
      [
        "city skyline",
        7
      ],
      [
        "nightlife",
        4
      ],
      [
        "skyscrapers",
        4
      ],
      [
        "neon lights",
        2
      ]
    ],
    "positive": 10
  },
  {
    "name": "New York",
    "posts": 24,
    "palette": [
      "#242223",
      "#4f423b",
      "#6f6f6d",
      "#d0cec9",
      "#b4aea8",
      "#a27f64"
    ],
    "themes": [
      [
        "city skyline",
        6
      ],
      [
        "skyscrapers",
        5
      ],
      [
        "cafes / restaurants",
        5
      ],
      [
        "market scenes",
        2
      ]
    ],
    "positive": 17
  },
  {
    "name": "London",
    "posts": 22,
    "palette": [
      "#85736b",
      "#4e3a37",
      "#d1ced1",
      "#251e20",
      "#b3a29c",
      "#1868b0"
    ],
    "themes": [
      [
        "cafes / restaurants",
        7
      ],
      [
        "city skyline",
        4
      ],
      [
        "historic buildings",
        3
      ],
      [
        "market scenes",
        2
      ]
    ],
    "positive": 36
  },
  {
    "name": "Barcelona",
    "posts": 24,
    "palette": [
      "#352e2a",
      "#67534a",
      "#937c69",
      "#b6a795",
      "#bdcacf",
      "#569bdc"
    ],
    "themes": [
      [
        "historic buildings",
        6
      ],
      [
        "cafes / restaurants",
        6
      ],
      [
        "city skyline",
        5
      ],
      [
        "crowds",
        2
      ]
    ],
    "positive": 33
  },
  {
    "name": "Bangkok",
    "posts": 24,
    "palette": [
      "#282421",
      "#8f6754",
      "#bc9c83",
      "#505351",
      "#c9cecf",
      "#6c949f"
    ],
    "themes": [
      [
        "city skyline",
        9
      ],
      [
        "market scenes",
        5
      ],
      [
        "cafes / restaurants",
        2
      ],
      [
        "nightlife",
        2
      ]
    ],
    "positive": 33
  }
],
};

export const earlyWork = {
  intro: 'A few pieces from high school graphic design (2019 to 2021), where I first learned Illustrator and Photoshop.',
  pieces: [
    { src: 'work/early/hermes.jpg', title: 'Mythology vs. AI', alt: 'A classical bust of Hermes, half turned into a teal cyborg with a glowing green eye', text: 'A classical bust that turns half machine: ancient mythology merged with a futuristic, AI-driven look, painted and built up in Photoshop.', year: '2021',
      process: [
        { title: 'My thought process', text: 'I started by collecting Greek, Chinese and Egyptian mythology. What pulled me in was the huge range of colours and textures, the dimension in the statues, and how each figure can be portrayed in so many ways to show their character. I also liked that mythology could be modernised into today’s world.', images: [{ src: 'work/early/process/h-mood.jpg', caption: 'Mood board: inspiration from other artists', small: true }] },
        { title: 'Journal pages', text: 'Three journal pages pushed the idea further: a Chinese dragon in a different digital style, a Greek statue I edited in Photoshop to give an illusion effect, something modern against how historic mythology is, and thermal art, where I tried different shades to show the inside of mythical creatures and people as a symbol of life. I realised I was most interested in very futuristic, artificial-intelligence ideas to merge with mythology.', images: [{ src: 'work/early/process/h-journal.jpg', caption: 'The digital dragon and the Greek statue edit' }] },
        { title: 'Choosing the theme', text: 'Thermal art was a strong option (made with Photoshop’s print tool and blended), but it felt too limited to show all my skills. AI and robotics gave me far more textures, colours and lighting to play with. I layered images on top of each other and liked how the contrast and the merging worked together, so that became the theme.', images: [{ src: 'work/early/process/h-theme.jpg', caption: 'Thermal experiment vs. the AI direction' }] },
        { title: 'Sketches', text: 'I drew four pen sketches morphing human, statue-like faces with robotic ones, to show the contrast and maybe give an insight into what people will look like in the future. I called the series “Mythology vs. Artificial Intelligence” and planned to draw them digitally and keep developing them.' },
        { title: 'Painting textures', text: 'Back in Photoshop I painted stone and gem textures (jade, granite, a purple rock and a thermal test) to use on the bust and the set.', images: [{ src: 'work/early/process/h2.jpg', caption: 'Hand-painted textures' }] },
        { title: 'Building the bust', text: 'I outlined the machine half first, with a gear and a glowing eye, then filled it with circuit-board detail and a wireframe jaw so the robot side feels as detailed as the marble side.', images: [{ src: 'work/early/process/h3.jpg', caption: 'Line work, then the finished machine half' }] },
        { title: 'The exhibition', text: 'Next came a matching arm holding a caduceus, Hermes’ staff, and a gallery scene that shows both pieces on classical pillars, like they belong in a museum of the future.', images: [{ src: 'work/early/process/h4.jpg', caption: 'The arm and the gallery scene' }] },
      ] },
    { src: 'work/early/journal.jpg', title: 'Journal pages', alt: 'Four journal pages: a fashion illustration, a line-drawn doctor holding an eyeball, a red dragon and a gown made of a forest path', text: 'A 28-prompt visual journal mixing pen, pencil, digital illustration and photo manipulation, one page per prompt.', year: '2020',
      process: [
        { title: 'My thought process', text: 'The brief was a grid of 28 journal prompts, from “Nature” and “Food” to “Something red”, “Black and white” and “Fashion”. I crossed them off one by one and used each prompt as an excuse to try a different medium, so the journal became a sampler of everything I wanted to get better at.', images: [{ src: 'work/early/process/j-prompts.jpg', caption: 'The prompt grid, crossed off as I went' }] },
        { title: 'By hand', text: 'Some pages stayed analogue: a detailed pen mandala built from geometric shapes, overlapping line-drawn faces over a painted colour grid, and a coloured-pencil kiwi for “Food”.', images: [{ src: 'work/early/process/j-hand1.jpg', caption: 'Mandala, faces on a colour grid, kiwi' }] },
        { title: 'Playing with colour and symbols', text: 'Others were about one idea told simply: a hand drawn like a thermal-camera image, devil and angel wings for “Heaven & Hell”, and a brain inside a line-drawn head with “Remember who you are, always”. The thermal hand is where my interest in thermal art started, which I later explored in my mythology project.', images: [{ src: 'work/early/process/j-hand2.jpg', caption: 'Thermal hand, Heaven & Hell, the brain' }] },
        { title: 'Digital illustration', text: 'For the digital pages I drew the Colosseum lit up at dusk against a deep blue sky, a red Chinese dragon in a woodcut-style line, and “Treacherous Doctor”, a white line drawing on black for the black-and-white prompt.', images: [{ src: 'work/early/process/j-colosseum.jpg', caption: 'The Colosseum' }, { src: 'work/early/process/j-digital.jpg', caption: 'The red dragon and Treacherous Doctor' }] },
        { title: 'Photo manipulation', text: 'In Photoshop I masked an autumn forest path into the shape of a ball gown on a mannequin, and sliced a Greek statue open with a blue cut, an edit that later became the starting point for Mythology vs. AI.', images: [{ src: 'work/early/process/j-photo.jpg', caption: 'Forest gown and the Greek statue edit' }] },
        { title: 'Fashion', text: 'For “Fashion” I designed a T-shirt graphic in bubbly, colourful lettering, then styled it into a full flat-illustrated outfit, and drew a pair of flame-print high-tops to go with it.', images: [{ src: 'work/early/process/j-fashion.jpg', caption: 'T-shirt design, the outfit, flame sneakers' }] },
      ] },
    { src: 'work/early/la-raccolta.jpg', title: 'La Raccolta', alt: 'Poster with a rose made of salami slices above the La Raccolta logo', text: 'A brand for a high-end Italian restaurant and supermarket: research, illustrated food, logo, merch and this salami-rose poster.', year: '2020',
      process: [
        { title: 'Research', text: 'I studied Dean & DeLuca, a café and grocery with rustic, elegant and industrial materials (wood and chalkboard against glass and marble), a clear simple font and a quality-focused, health-minded audience. I also looked at Mercato, a rustic-chic Italian restaurant in New York with distressed wood, metal bulbs and chalkboard signs. My goal for La Raccolta: elevated, organic, accessible, for Italian-Americans and tourists alike.' },
        { title: 'Illustrations', text: 'Every item started from two reference pictures and was drawn in Illustrator. My first black outlines on the cheeses looked too childish for the theme, so I changed each outline to match its colour, then darkened the yellows towards orange and added shadows because they were too bright. The bread looked unrealistic in flat browns, so I finished it in Photoshop. The board got a dark brown fill, then Photoshop’s liquify tool to give it a wood grain.', images: [{ src: 'work/early/process/l-before.jpg', caption: 'First colours: too bright' }, { src: 'work/early/process/l-after.jpg', caption: 'Darker, warmer, with shadows' }, { src: 'work/early/process/l2.jpg', caption: 'The full finished set' }] },
        { title: 'Typography', text: 'I tested three fonts. A rustic one matched the organic theme but wasn’t elegant enough for a high-end restaurant. A cursive one felt elegant and positive but lost the organic vibe. A clear, simple serif in capitals was the perfect balance: it tells customers the food is high quality and organic.' },
        { title: 'The logo', text: 'The logo is the platter you’re greeted with at an Italian restaurant, usually shared at big family and friend gatherings, hence the name La Raccolta. My first version felt plain, so I added an olive oil bottle and a small “Restaurant & Supermarket” line. I used traditional Italian foods so it feels authentic and relatable, the wooden board for a rustic feel, and a warm palette for a clean, slick, organic look. I also made dark and light wordmarks for merch.', images: [{ src: 'work/early/process/l-logo-dev.jpg', caption: 'First attempt, then adding the olive oil' }, { src: 'work/early/process/l-logo-final.jpg', caption: 'The final logo' }] },
        { title: 'The poster', text: 'For the launch I built a rose out of salami slices in Photoshop, testing a few versions before the final.', images: [{ src: 'work/early/process/l3.jpg', caption: 'Salami rose drafts and the final poster' }] },
        { title: 'Food basket', text: 'The grand opening promised complimentary food baskets, so I built one in Photoshop: olive oil, pasta sauce, cheese, cured meats and fresh bread layered into a wicker basket, sealed with a La Raccolta envelope on a fresh green background.', images: [{ src: 'work/early/process/l-basket.jpg', caption: 'The opening-day food basket' }] },
        { title: 'Merch', text: 'I tried the logo on clothes, mugs, an apron, a tote and stickers so more people would get to know the brand. The full platter logo on a travel mug looked weird and didn’t fit, so I cut it and used the wordmark there instead.', images: [{ src: 'work/early/process/l4.jpg', caption: 'Final tote, apron and travel mug' }] },
      ] },
    { src: 'work/early/daystar.jpg', title: 'Daystar', alt: 'Album cover with colourful striped planets on a painted night sky', text: 'An album concept with hand-painted space, flat vector planets and a digital-clock title, plus a back cover, vinyl and a tour poster.', year: '2019',
      process: [
        { title: 'My thought process', text: 'I kept going back to bold, colourful hip-hop covers: collage, cartoon characters, painted skies and surreal worlds. I wanted that same playful, saturated energy, so I went with space.', images: [{ src: 'work/early/process/d-mood.jpg', caption: 'Mood board: inspiration from other artists', small: true }] },
        { title: 'Drafts', text: 'I painted the night sky, drew the planets, the moon and the earth as flat vectors in Illustrator, then tried seven layouts and title styles before choosing one.', images: [{ src: 'work/early/process/d1.jpg', caption: 'A few of the drafts' }] },
        { title: 'Front and back', text: 'The final front uses a digital-clock font for the title, and the back cover places the track list along constellation lines.', images: [{ src: 'work/early/process/d2.jpg', caption: 'Final front and back covers' }] },
        { title: 'Vinyl and poster', text: 'To finish the release I designed the vinyl, with the moon as the centre label, and a meet-and-greet poster that reuses the planets and the clock font for the dates.', images: [{ src: 'work/early/process/d-vinyl.jpg', caption: 'Vinyl with the moon label' }, { src: 'work/early/process/d-poster.jpg', caption: 'Meet-and-greet poster' }] },
      ] },
  ],
};
