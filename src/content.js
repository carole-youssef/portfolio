// All site copy lives here so it's easy to edit without touching layout code.

export const profile = {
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
  },
];

export const moreOnGithub = [
  {
    title: 'Voiture: ride-hailing database',
    text: 'Team of 3. ER model to an 11-table Oracle schema normalized to 3NF/BCNF, with a Java JDBC app and a PHP web interface.',
    href: 'https://github.com/carole-youssef/Ride-and-Pick-up-DBMS',
  },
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
    title: 'Triton’s Taverna: brand identity',
    meta: 'Solo · Adobe Illustrator · 2024',
    text: 'A full brand for a Greek seafood food truck. The concept ties Greece’s link to the sea to its mythology: a trident-and-wave logo, Greek-flag blue and white, a Greek key border, and the line “Feast like the Gods!”. Researched the audience and built a moodboard, then carried the system across a printed menu, sticker, truck wrap, Instagram story ad and web banner.',
    images: ['work/tritons-truck.jpg', 'work/tritons-menu.jpg', 'work/tritons-instagram.jpg', 'work/tritons-sticker.jpg'],
    wide: true,
  },
  {
    title: '3 natural destinations in South America',
    meta: 'Solo · Illustrated Instagram carousel · 2024',
    text: 'A five-slide carousel for adventurous travellers, with fully illustrated landscapes of Valle de la Luna, Huascarán and Kaieteur Falls. Built with the pen tool, Shape Builder, gradient blends, custom brushes and texture effects.',
    images: ['work/sa-1-title.jpg', 'work/sa-2-map.jpg', 'work/sa-3-valle.jpg', 'work/sa-4-huascaran.jpg', 'work/sa-5-kaieteur.jpg'],
    wide: true,
  },
  {
    title: 'Tastify: an AI branding studio for cafés',
    meta: 'Founder & designer · 2025',
    text: 'Brand identity for my own studio idea: logo exploration (8 concepts), a teal and peach system with line icons, a launch carousel, and a 4-week go-to-market plan with tiered pricing.',
    images: ['work/tastify-1.jpg', 'work/tastify-2.jpg', 'work/tastify-3.jpg'],
    wide: true,
  },
  {
    title: 'Baroness bubble tea campaign',
    meta: 'Concept work, not affiliated with the brand · 2025',
    text: 'A four-poster social campaign with captions and calls to action, combining generative AI imagery with Photoshop layout and brand application.',
    images: ['work/baroness-duo.jpg', 'work/baroness-lychee.jpg', 'work/baroness-matcha.jpg', 'work/baroness-purple-yam.jpg'],
    wide: true,
  },
  {
    title: 'SOAKED magazine cover',
    meta: 'Photoshop compositing · 2025',
    text: '“Larger Than Life” brief: a figure lounging in a giant soap bar. Wrote the creative strategy and mood board first, then composited, retouched and set the type.',
    images: ['work/soaked-cover.jpg'],
  },
  {
    title: 'Velvet Static album cover',
    meta: 'Concept / class piece · 2025',
    text: 'Digital album cover composite with custom curved display type.',
    images: ['work/velvet-static.jpg'],
  },
  {
    title: 'Fantasy forest composite',
    meta: 'Photoshop compositing · 2025',
    text: 'A unicorn, fairies, glowing portals and a lily pond blended from many separate photos into one scene, with matched lighting and glow effects.',
    images: ['work/fantasy-forest.jpg'],
  },
  {
    title: 'Product recolour: before and after',
    meta: 'Photoshop retouching · 2025',
    text: 'Turned a silver key teal while keeping its metal texture and engraving, the kind of edit used for e-commerce colour variants.',
    images: ['work/key-before.jpg', 'work/key-after.jpg'],
  },
  {
    title: 'Food flat-lay composite',
    meta: 'Photoshop compositing · 2025',
    text: 'Placed a salad from a separate photo into an existing flat-lay so it looks shot together, matching shadows, colour and perspective. Left: original. Middle: added dish. Right: final.',
    images: ['work/food-source-1.jpg', 'work/food-source-2.jpg', 'work/food-composite.jpg'],
    wide: true,
    contain: true,
  },
  {
    title: 'Greetings from Egypt',
    meta: 'Solo · Illustrator · Print-ready · 2024',
    text: 'A heritage mini-series: a two-sided postcard (pyramids at sunset, Tutankhamun with hieroglyphs) and a Nefertiti sticker with Horus wings.',
    images: ['work/egypt-postcard-front.jpg', 'work/egypt-postcard-back.jpg', 'work/egypt-sticker.jpg'],
    wide: true,
    contain: true,
  },
  {
    title: 'Bloom playing card',
    meta: 'Solo · Illustrator · 2024',
    text: 'A card face and matching patterned back built from lotus mandala motifs.',
    images: ['work/bloom-card-front.jpg', 'work/bloom-card-back.jpg'],
  },
  {
    title: 'Accessible interactive ebook',
    meta: 'Class project · 2025',
    text: 'EPUB3 ebook on Chelsea F.C. with embedded audio and video, a designed cover, alt text and accessibility metadata targeting WCAG 2.1 AA, checked with Ace by DAISY.',
    images: ['work/chelsea-ebook.jpg'],
  },
  {
    title: 'Café product imagery',
    meta: 'Concept work, not affiliated with the brand · 2025',
    text: 'Photoreal AI product shots for a café, art directed and finished with the brand’s wordmark.',
    images: ['work/dean-strawberry.jpg'],
  },
  {
    title: 'Single-line illustration',
    meta: 'Procreate · 2025',
    text: 'Single-line illustration designed for SMSK Zambia 2025.',
    images: ['work/lineart-2.jpg'],
  },
];

export const skills = [
  { group: 'Data & AI', items: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'SQL', 'Classification', 'Clustering', 'Association rules', 'NLP (NLTK, TF-IDF)', 'Network analysis', 'MATLAB'] },
  { group: 'Design', items: ['Illustrator', 'Photoshop', 'InDesign', 'Figma', 'Canva', 'Procreate', 'Brand identity', 'Typography', 'Illustration', 'Print production', 'Generative AI imagery'] },
  { group: 'Product & research', items: ['Funnel analysis', 'Ad performance analysis', 'Experiment design', 'Heuristic UX review', 'Accessibility (WCAG)', 'Research writing'] },
  { group: 'Engineering', items: ['React', 'JavaScript', 'Java', 'C++ / OpenGL', 'Oracle SQL', 'Git'] },
];
