// Author: Shayne Lachapelle
// Content for the generated part of the seed (see seed.js). Club names are real SSMU clubs;
// descriptions and events are made up for testing.

// Same shape as the places in seed.js. No coordinates, since the map was dropped.
export const morePlaces = {
  bronfman: { name: "Bronfman Building", address: "1001 Sherbrooke St W, Montreal, QC" },
  mcconnellEng: { name: "McConnell Engineering Building", address: "3480 University St, Montreal, QC" },
  redpathHall: { name: "Redpath Hall", address: "861 Sherbrooke St W, Montreal, QC" },
  redpathMuseum: { name: "Redpath Museum", address: "859 Sherbrooke St W, Montreal, QC" },
  burnside: { name: "Burnside Hall", address: "805 Sherbrooke St W, Montreal, QC" },
  mclennan: { name: "McLennan Library Building", address: "3459 McTavish St, Montreal, QC" },
  artsBuilding: { name: "Arts Building", address: "853 Sherbrooke St W, Montreal, QC" },
  pollackHall: { name: "Pollack Hall, Schulich School of Music", address: "555 Sherbrooke St W, Montreal, QC" },
  thomsonHouse: { name: "Thomson House", address: "3650 McTavish St, Montreal, QC" },
  arena: { name: "McConnell Arena", address: "3883 University St, Montreal, QC" },
  lowerField: { name: "Lower Field", address: "845 Sherbrooke St W, Montreal, QC" },
  oldPort: { name: "Old Port of Montreal", address: "333 Rue de la Commune O, Montreal, QC" },
  online: { name: "Online (link sent after you RSVP)", address: "" },
};

// Events any club can host: [title, description, hours long, place].
export const genericEvents = [
  ["General Meeting", "Hear what's coming up this term and meet the exec team.", 1, "leacock"],
  ["End-of-Term Social", "Celebrate the end of classes with snacks, music and games.", 3, "gerts"],
  ["Study Break Hangout", "Take a break from finals with hot chocolate and good company.", 2, "universityCentre"],
  ["Exec Info Session", "Thinking of joining the exec next year? Learn what each role involves.", 1, "burnside"],
  ["Winter Semester Planning Night", "Help plan next semester's events. Pizza provided.", 2, "trottier"],
];

// key: { name, category, description, events: [[title, description, hours, place, { cost, capacity }?]] }
// Events without cost or capacity get random ones.
export const moreClubs = {
  ultimate: {
    name: "McGill Ultimate Club",
    category: "Athletics and Recreation",
    description: "Competitive and recreational ultimate frisbee, with indoor pickup all winter.",
    events: [
      ["Indoor Ultimate Pickup", "Drop-in games for all levels. Bring indoor shoes.", 2, "sportsCentre", { cost: 0 }],
      ["Ultimate Skills Clinic", "Throwing, cutting and marking drills led by the varsity captains.", 2, "sportsCentre", { capacity: 30 }],
      ["Winter League Draft Night", "Meet your winter league team and pick a team name.", 2, "gerts"],
    ],
  },
  ski: {
    name: "SSMU Ski and Snowboard Club",
    category: "Athletics and Recreation",
    description: "Day trips, weekend trips and discounted passes for skiers and snowboarders.",
    events: [
      ["Ski Trip Info Night", "Everything you need to know about this winter's trips and passes.", 1, "leacock", { cost: 0 }],
      ["Day Trip to Mont Tremblant", "Bus, lift ticket and a hot lunch included. Rentals available.", 12, "roddickGates", { cost: 85, capacity: 50 }],
      ["Wax and Tune Workshop", "Learn to wax and tune your own skis or board.", 2, "mcconnellEng", { cost: 10, capacity: 20 }],
    ],
  },
  unicef: {
    name: "McGill Students for UNICEF",
    category: "Charity and Environment",
    description: "Fundraising and advocacy for children's rights around the world.",
    events: [
      ["Holiday Card Fundraiser", "Buy and write holiday cards. All proceeds go to UNICEF.", 4, "universityCentre", { cost: 0 }],
      ["Global Child Rights Panel", "Researchers and field workers on children's rights today.", 2, "bronfman"],
      ["Bake Sale for UNICEF", "Cookies, brownies and banana bread for a good cause.", 5, "universityCentre", { cost: 0 }],
    ],
  },
  wildlife: {
    name: "McGill Students for Wildlife Conservation",
    category: "Charity and Environment",
    description: "Learning about and protecting local and global wildlife.",
    events: [
      ["Bird Watching on Mount Royal", "A guided walk to spot winter birds. Binoculars provided.", 2, "mountRoyal", { capacity: 25 }],
      ["Wildlife Photography Talk", "A local photographer shares tips and stories from the field.", 2, "redpathMuseum"],
      ["Conservation Documentary Screening", "A documentary screening followed by a short discussion.", 2, "leacock", { cost: 0 }],
    ],
  },
  hack4impact: {
    name: "Hack4Impact",
    category: "Community Outreach and Volunteering",
    description: "Students building free software for nonprofits in Montreal.",
    events: [
      ["Nonprofit Project Showcase", "Our teams demo the apps they built for local nonprofits this term.", 2, "trottier", { cost: 0 }],
      ["Intro to Web Dev for Social Good", "A hands-on workshop for beginners. Bring a laptop.", 2, "trottier", { capacity: 40 }],
      ["Hack Night", "Work on your project with mentors around. Snacks provided.", 4, "mcconnellEng"],
    ],
  },
  bestBuddies: {
    name: "McGill Students for Best Buddies",
    category: "Community Outreach and Volunteering",
    description: "Friendships between McGill students and adults with intellectual disabilities.",
    events: [
      ["Friendship Games Night", "Board games and snacks with our buddies.", 2, "universityCentre", { cost: 0 }],
      ["Holiday Craft Afternoon", "Make cards and decorations together.", 2, "universityCentre"],
      ["Buddy Pairing Social", "Meet your buddy for the winter semester.", 2, "thomsonHouse"],
    ],
  },
  yop: {
    name: "Youth Outreach Program (YOP)",
    category: "Community Outreach and Volunteering",
    description: "Tutoring and mentoring for high school students across Montreal.",
    events: [
      ["Tutor Training Session", "Required training for new tutors.", 2, "burnside", { cost: 0, capacity: 30 }],
      ["Science Fair Mentors Meetup", "Plan how to support high schoolers with their science fair projects.", 1, "trottier"],
      ["Volunteer Orientation", "New to YOP? Start here.", 1, "online", { cost: 0 }],
    ],
  },
  rotaract: {
    name: "Rotaract Students' Club",
    category: "Community Outreach and Volunteering",
    description: "Service projects and professional development with Rotary Montreal.",
    events: [
      ["Coat Drive Sorting Day", "Help sort donated winter coats for local shelters.", 3, "universityCentre", { cost: 0 }],
      ["Service Project Pitch Night", "Pitch a service project for next semester.", 2, "bronfman"],
      ["Networking Brunch with Rotary Montreal", "Brunch with local professionals from Rotary Montreal.", 2, "thomsonHouse", { cost: 12, capacity: 40 }],
    ],
  },
  swing: {
    name: "McGill Swing Kids (MSK)",
    category: "Fine Arts, Dance and Performance",
    description: "Swing dancing lessons and socials. No partner or experience needed.",
    events: [
      ["Beginner Swing Lesson", "Learn the basic steps of East Coast swing.", 2, "redpathHall", { cost: 0 }],
      ["Friday Night Swing Social", "Live music and social dancing for every level.", 3, "redpathHall", { cost: 5 }],
      ["Lindy Hop Workshop", "A two-hour Lindy Hop workshop for dancers who know the basics.", 2, "redpathHall", { cost: 10, capacity: 30 }],
    ],
  },
  photo: {
    name: "McGill University Photography Students' Society (MUPSS)",
    category: "Fine Arts, Dance and Performance",
    description: "Photo walks, darkroom access and workshops for photographers of every level.",
    events: [
      ["Photo Walk in the Old Port", "Capture the Old Port in winter light. Any camera welcome.", 2, "oldPort", { cost: 0 }],
      ["Darkroom Intro", "Develop your first roll of film.", 2, "artsBuilding", { cost: 15, capacity: 12 }],
      ["Portfolio Review Night", "Get feedback on your work from members and alumni.", 2, "artsBuilding"],
    ],
  },
  jack: {
    name: "Jack.Org McGill Students Chapter",
    category: "Health and Wellness",
    description: "Youth-led mental health advocacy and peer support.",
    events: [
      ["Mental Health Check-In Circle", "A relaxed, confidential space to talk about how the term is going.", 1, "universityCentre", { cost: 0 }],
      ["Finals Stress Workshop", "Practical tools for managing stress during exams.", 1, "leacock", { cost: 0 }],
      ["Peer Support Training", "Learn how to support a friend who is struggling.", 3, "burnside", { cost: 0, capacity: 25 }],
    ],
  },
  calisthenics: {
    name: "McGill Calisthenics Club",
    category: "Health and Wellness",
    description: "Bodyweight training for strength and mobility, from first pull-up to front lever.",
    events: [
      ["Pull-Up Progressions Clinic", "Go from zero to your first pull-up.", 1, "sportsCentre", { cost: 0 }],
      ["Outdoor Park Workout", "A full-body workout on the Lower Field. Dress warmly.", 1, "lowerField", { cost: 0 }],
      ["Handstand Basics", "Wrist prep, wall drills and balance work.", 1, "sportsCentre", { capacity: 20 }],
    ],
  },
  asl: {
    name: "McGill Sign Language Club",
    category: "Language and Publications",
    description: "Learning American Sign Language and Deaf culture together.",
    events: [
      ["ASL Beginner Lesson", "Fingerspelling, greetings and everyday signs.", 1, "burnside", { cost: 0 }],
      ["Deaf Culture Talk", "A guest speaker on Deaf history and culture in Quebec.", 2, "leacock"],
      ["Signing Social", "Practise signing over snacks. Voices off!", 2, "universityCentre", { cost: 0 }],
    ],
  },
  folio: {
    name: "Folio Magazine",
    category: "Language and Publications",
    description: "McGill's student magazine for art, fashion and culture.",
    events: [
      ["Folio Launch Party", "Celebrate our fall issue with music and free copies.", 3, "gerts", { cost: 0 }],
      ["Contributor Pitch Meeting", "Pitch a story, shoot or illustration for the winter issue.", 1, "artsBuilding", { cost: 0 }],
      ["Layout and Design Workshop", "Learn how a magazine spread comes together.", 2, "artsBuilding", { capacity: 20 }],
    ],
  },
  mcsway: {
    name: "Mcsway Poetry Collective",
    category: "Language and Publications",
    description: "Open mics, workshops and zines for poets and spoken word artists.",
    events: [
      ["Open Mic Poetry Night", "Read your work or just listen. Sign-up sheet at the door.", 2, "gerts", { cost: 0 }],
      ["Poetry Writing Workshop", "Prompts and feedback in a small group.", 2, "artsBuilding", { capacity: 15 }],
      ["Spoken Word Showcase", "Our members perform new work.", 2, "playersTheatre", { cost: 5 }],
    ],
  },
  businessReview: {
    name: "McGill Students' Business Review",
    category: "Language and Publications",
    description: "Student writing on business, economics and markets.",
    events: [
      ["Writers' Meeting", "Pick up an assignment for the next issue.", 1, "bronfman", { cost: 0 }],
      ["Editorial Workshop: Writing About Markets", "How to write clearly about finance and economics.", 2, "bronfman"],
      ["Issue Launch and Panel", "Launch of our winter issue with a panel of contributors.", 2, "bronfman", { cost: 0 }],
    ],
  },
  boardGames: {
    name: "McGill Board Game Students' Society",
    category: "Leisure and Hobbies",
    description: "Weekly game nights with a library of more than 200 board games.",
    events: [
      ["Board Game Night", "Bring a friend or make new ones. We have the games.", 4, "universityCentre", { cost: 0 }],
      ["Catan Tournament", "Three rounds, one champion. Prizes for the top three.", 4, "universityCentre", { cost: 5, capacity: 32 }],
      ["Learn-to-Play: Strategy Games", "We teach you three modern strategy games.", 3, "universityCentre", { cost: 0 }],
    ],
  },
  book: {
    name: "McGill Book Club",
    category: "Leisure and Hobbies",
    description: "One book a month, plus swaps, readings and cozy discussions.",
    events: [
      ["Monthly Book Discussion", "Discussing this month's pick. Tea provided.", 2, "mclennan", { cost: 0 }],
      ["Used Book Swap", "Bring a book, take a book.", 3, "universityCentre", { cost: 0 }],
      ["Author Reading", "A Montreal author reads from their new novel.", 2, "mclennan"],
    ],
  },
  culinary: {
    name: "McGill Students Culinary Society",
    category: "Leisure and Hobbies",
    description: "Cooking classes, potlucks and food tours for every skill level.",
    events: [
      ["Dumpling Making Workshop", "Fold, pleat and eat your own dumplings.", 2, "universityCentre", { cost: 10, capacity: 24 }],
      ["Holiday Cookie Bake-Off", "Bake, decorate and judge holiday cookies.", 3, "universityCentre", { cost: 5 }],
      ["Knife Skills 101", "Chop, dice and julienne like a chef.", 2, "universityCentre", { cost: 12, capacity: 16 }],
    ],
  },
  trivia: {
    name: "McGill Trivia Club",
    category: "Leisure and Hobbies",
    description: "Weekly pub trivia and a competitive quiz bowl team.",
    events: [
      ["Pub Trivia Night", "Teams of up to six. Winners get bragging rights and a gift card.", 2, "gerts", { cost: 0 }],
      ["Movie Trivia Showdown", "Film quotes, soundtracks and stills.", 2, "gerts"],
      ["Quiz Bowl Tryouts", "Try out for our competitive quiz bowl team.", 2, "burnside", { cost: 0 }],
    ],
  },
  debating: {
    name: "McGill Debating Union",
    category: "Networking and Leadership",
    description: "Competitive debating and public speaking for all levels.",
    events: [
      ["Novice Debate Workshop", "Learn British Parliamentary debate from scratch.", 2, "leacock", { cost: 0 }],
      ["Public Debate: Should Exams Be Optional?", "Watch our top debaters argue it out, then vote.", 2, "leacock", { cost: 0 }],
      ["Winter Tournament Prep", "Practice rounds and feedback before the winter tournament.", 3, "leacock"],
    ],
  },
  mcwics: {
    name: "McGill Women in Computer Science (McWiCS)",
    category: "Networking and Leadership",
    description: "Supporting women and gender minorities in computer science.",
    events: [
      ["Resume Review Night", "Get your resume reviewed by students who've done internships.", 2, "trottier", { cost: 0 }],
      ["Women in Tech Panel", "Engineers and founders on their careers in tech.", 2, "bronfman", { cost: 0 }],
      ["Coding Interview Prep", "Practise technical interview questions in pairs.", 2, "trottier", { capacity: 40 }],
    ],
  },
  entrepreneurship: {
    name: "McGill Student Entrepreneurship Society",
    category: "Networking and Leadership",
    description: "Helping students turn ideas into startups.",
    events: [
      ["Startup Pitch Night", "Student founders pitch to a panel of local investors.", 3, "bronfman", { cost: 0 }],
      ["Founder Fireside Chat", "A McGill alum on building a company in Montreal.", 2, "bronfman"],
      ["Idea Validation Workshop", "Test your startup idea before you build it.", 2, "bronfman", { capacity: 35 }],
    ],
  },
  mchacks: {
    name: "McHacks",
    category: "Networking and Leadership",
    description: "The team behind McGill's annual hackathon.",
    events: [
      ["McHacks Info Session", "Everything you need to know about this year's hackathon.", 1, "trottier", { cost: 0 }],
      ["Intro to Hackathons Workshop", "Your first hackathon? Learn how to pick a project and a team.", 2, "trottier", { cost: 0 }],
      ["Sponsor Networking Mixer", "Meet engineers and recruiters from our sponsors.", 2, "mcconnellEng", { cost: 0, capacity: 80 }],
    ],
  },
  modelParliament: {
    name: "McGill Model Parliament",
    category: "Political and Social Activism",
    description: "Simulating Canadian parliamentary debate and lawmaking.",
    events: [
      ["Mock Question Period", "Practise question period with members from every party caucus.", 2, "leacock", { cost: 0 }],
      ["Delegate Training", "Learn parliamentary procedure before the winter session.", 2, "leacock"],
      ["Policy Writing Workshop", "How to draft a bill, step by step.", 2, "leacock", { capacity: 30 }],
    ],
  },
  heForShe: {
    name: "HeForShe McGill",
    category: "Political and Social Activism",
    description: "Advocating for gender equality on campus and beyond.",
    events: [
      ["Consent Culture Workshop", "An interactive workshop on building a culture of consent.", 2, "burnside", { cost: 0 }],
      ["Gender Equality in STEM Panel", "Faculty and students on equity in science and engineering.", 2, "trottier", { cost: 0 }],
      ["Fundraiser Bake Sale", "Proceeds go to a local women's shelter.", 4, "universityCentre", { cost: 0 }],
    ],
  },
  jhr: {
    name: "Journalists for Human Rights McGill",
    category: "Political and Social Activism",
    description: "Media literacy and human rights reporting.",
    events: [
      ["Media Literacy Workshop", "Spot misinformation and check sources like a journalist.", 2, "leacock", { cost: 0 }],
      ["Documentary Screening and Discussion", "A documentary on press freedom, followed by a discussion.", 3, "leacock"],
      ["Guest Talk: Reporting on Human Rights", "A foreign correspondent on reporting from conflict zones.", 2, "bronfman"],
    ],
  },
  expandingEcon: {
    name: "Expanding Economics",
    category: "Political and Social Activism",
    description: "Exploring economic ideas beyond the standard curriculum.",
    events: [
      ["Heterodox Economics Reading Group", "This week: readings on the economics of care work.", 1, "leacock", { cost: 0 }],
      ["Guest Lecture: The Economics of Housing", "A professor on Montreal's housing market.", 2, "leacock", { cost: 0 }],
      ["Essay Contest Info Session", "Details on our winter essay contest and prizes.", 1, "online", { cost: 0 }],
    ],
  },
  jsa: {
    name: "Japanese Students Association (JSA)",
    category: "Religion and Culture",
    description: "Sharing Japanese culture through food, language and events.",
    events: [
      ["Japanese Conversation Table", "Practise Japanese with native speakers. All levels welcome.", 1, "universityCentre", { cost: 0 }],
      ["Mochi Making Night", "Make and eat traditional mochi.", 2, "universityCentre", { cost: 5, capacity: 30 }],
      ["Anime Movie Night", "A Studio Ghibli classic on the big screen, with snacks.", 3, "leacock", { cost: 0 }],
    ],
  },
  caribbean: {
    name: "Caribbean Students Society of McGill University (CSS)",
    category: "Religion and Culture",
    description: "Celebrating Caribbean culture and community at McGill.",
    events: [
      ["Caribbean Food Fair", "Doubles, patties, jerk chicken and more.", 3, "universityCentre", { cost: 8 }],
      ["Soca Dance Workshop", "Learn soca moves before carnival season.", 2, "redpathHall", { cost: 0 }],
      ["Culture Show Open Rehearsal", "Watch a preview of our winter culture show.", 2, "playersTheatre", { cost: 0 }],
    ],
  },
  italian: {
    name: "McGill Italian Student Society",
    category: "Religion and Culture",
    description: "Italian language, food and culture for everyone.",
    events: [
      ["Aperitivo Social", "Italian snacks, music and conversation.", 2, "gerts", { cost: 5 }],
      ["Italian Conversation Café", "Practise your Italian over espresso.", 1, "universityCentre", { cost: 0 }],
      ["Pasta-Making Night", "Make fresh pasta from scratch.", 2, "universityCentre", { cost: 12, capacity: 24 }],
    ],
  },
  nordic: {
    name: "Nordic Culture Club",
    category: "Religion and Culture",
    description: "Fika, films and traditions from the Nordic countries.",
    events: [
      ["Fika Afternoon", "Coffee, cinnamon buns and conversation, the Swedish way.", 2, "thomsonHouse", { cost: 0 }],
      ["Lucia Celebration", "Candles, songs and saffron buns for St. Lucia's Day.", 2, "redpathHall", { cost: 0 }],
      ["Nordic Film Night", "A Danish comedy with English subtitles.", 2, "leacock", { cost: 0 }],
    ],
  },
};

// Awkward cases the UI should handle: [club, title, description, days from today, start, hours, place].
// Start "soon" means 40 minutes after the seed runs.
export const edgeEvents = [
  [
    "rotaract",
    "Annual Interdisciplinary Undergraduate Symposium on Sustainable Urban Futures, Climate Adaptation and Community Resilience in Montreal",
    "A full day of student research talks.",
    6,
    "09:00",
    8,
    "bronfman",
  ],
  [
    "book",
    "Winter Reading Marathon",
    "Join us for our biggest event of the term: a full afternoon and evening of reading, discussion and community.\n\n" +
      "We'll start with a short welcome and a book swap, so bring one or two books you've finished and leave with something new. " +
      "Then we'll split into small groups by genre (literary fiction, fantasy and sci-fi, non-fiction, and poetry) for guided discussions led by club members.\n\n" +
      "After a dinner break with free soup and bread, a Montreal author will read from their new novel and take questions. " +
      "The night ends with a silent reading hour, with blankets, tea and cocoa.\n\n" +
      "Everyone is welcome, whether you read a book a week or haven't finished one since high school. " +
      "The space is wheelchair accessible. Email us if you need any other accommodations.",
    8,
    "13:00",
    8,
    "mclennan",
  ],
  ["mchacks", "Late-Night Hackathon Kickoff", "Teams form at 10 PM and hack past midnight.", 4, "22:00", 4, "mcconnellEng"],
  ["trivia", "Pop-Up Trivia", "A quick trivia round, starting soon.", 0, "soon", 1, "gerts"],
];

export const firstNames = [
  "Emma", "Liam", "Olivia", "Noah", "Chloé", "Gabriel", "Aisha", "Mateo", "Sofia", "Ethan",
  "Maya", "Lucas", "Zara", "Félix", "Amara", "Daniel", "Léa", "Omar", "Hannah", "Wei",
  "Isabella", "Samuel", "Nadia", "Arjun", "Camille", "Kenji", "Fatima", "Thomas", "Elena", "Malik",
];

export const lastNames = [
  "Nguyen", "Roy", "Patel", "Côté", "Smith", "Kim", "Bouchard", "Garcia", "Chen", "Wilson",
  "Gauthier", "Ali", "Martin", "Singh", "Morin", "Brown", "Lavoie", "Hassan", "Wong", "Pelletier",
  "Okafor", "Fortin", "Rossi", "Haddad", "Bergeron", "Ivanova", "Leblanc", "Santos", "Cohen", "Ahmed",
];
