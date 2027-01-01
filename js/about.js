/* Everything on the About page, and the contact details used across the site, and the introduction on the Projects page.
   Each list entry is [when, title, place, description]. */
export const EMAIL = 'zw4921@nyu.edu';
export const GITHUB = 'https://github.com/StonesGate604';
export const LINKEDIN = 'https://www.linkedin.com/in/zekai-wang-a73a97293/';

/* The introduction on the Projects page and, `facts`, on About. The sentence on the cover is in js/words.js. */
export const HOME = {
  name: 'Zekai Wang',
  who: 'Industrial and interaction designer, creative technologist',
  statement: 'I design objects, interfaces, and what happens between them.',
  /* Job status, also on the About page. Change or empty it once a job is found. */
  hire: 'I graduate in May 2027 and am looking for internships and full-time roles in New York.',
  facts: [
    ['Now', 'Master’s student at NYU’s Interactive Telecommunications Program'],
    ['Before', 'Industrial design at XJTLU, then BENWU STUDIO and Stack Anyway in Shanghai'],
    ['Shown at', 'SaloneSatellite in Milan, 2024, and Wonderville in New York, 2026'],
  ],
};

export const ABOUT = {
  intro: [
    'I design and build things that move, glow, or respond. I care about interaction where the body becomes the interface, mostly for games and entertainment.',
    'My work sits between product design and interface design. I sketch, model, print, solder and code, because an idea about touch or motion is hard to judge until someone can hold it.',
  ],
  resumes: [
    ['Industrial design and smart hardware', 'assets/resume/zekai-wang-industrial-design-en.pdf'],
    ['AI product, UI/UX and interaction design', 'assets/resume/zekai-wang-ai-product-uiux-en.pdf'],
    ['Creative technology', 'assets/resume/zekai-wang-creative-technologist-en.pdf'],
  ],
  lists: [
    ['Experience', [
      ['Jun to Aug 2026', 'Creative technologist intern', 'Stack Anyway, Shanghai', 'Joined user interviews with makers about AI agents and proposed interaction improvements. Worked on circuit design, PCB prototyping and microcontroller debugging, and helped take example maker projects from concept to physical prototype.'],
      ['Aug to Dec 2024', 'Designer, full time', 'BENWU STUDIO, Shanghai', 'Worked on window displays for an international luxury brand’s Spring 2025 collection in stores across China, from concept to 3D design in Rhino.'],
      ['Jun to Aug 2024', 'Research assistant', 'Xi’an Jiaotong-Liverpool University, Suzhou', 'Built a physical controller and a Unity prototype for research on VR rehabilitation games, and supported user tests and the analysis of visual and haptic feedback.'],
      ['Mar 2024', 'Exhibition design assistant', 'Xi’an Jiaotong-Liverpool University, Guangzhou', 'Helped plan, design and set up the university’s stand at the China International Furniture Fair.'],
    ]],
    ['Education', [
      ['2025 to 2027 (expected)', 'MPS, Interactive Telecommunications Program (ITP)', 'New York University', 'Master of Professional Studies.'],
      ['2020 to 2024', 'BEng Industrial Design', 'Xi’an Jiaotong-Liverpool University', 'University of Liverpool degree, upper second-class honours.'],
    ]],
    ['Exhibitions and awards', [
      ['2025', 'Tisch School of the Arts graduate scholarship', 'New York University'],
      ['2024', 'SaloneSatellite, 25th edition', 'Salone del Mobile, Milan', 'Shown: <a href="#containight">CONTAINIGHT</a>.'],
      ['2024', 'Zijin Award, Excellence in Best Exhibition', '5th China College Student Design Exhibition'],
      ['2024', '53rd China International Furniture Fair', 'Guangzhou', 'Exhibitor representative.'],
      ['2023', 'Selected as a candidate for production', 'OUI, Shanghai lighting brand', 'For <a href="#containight">CONTAINIGHT</a>.'],
    ]],
    ['Skills', [
      ['Research and interaction', 'User interviews, journeys, information architecture, task flows, usability testing', ''],
      ['Interface', 'Figma, layout, components, interaction motion', ''],
      ['Industrial design', 'Form, ergonomics, CMF basics, Rhino, Fusion 360, Creo', ''],
      ['Making', '3D printing, CNC, laser cutting, mechanism simulation', ''],
      ['Electronics and code', 'Arduino, ESP32, KiCad, Unity (C#), Python, OpenCV, HTML, CSS, JavaScript, p5.js', ''],
    ]],
  ],
};
