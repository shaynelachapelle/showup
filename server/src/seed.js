// Author: Shayne Lachapelle
// Fills the database with demo users, orgs, events, follows and RSVPs: the hand-written
// data below, plus a larger generated set (addGeneratedData) so every page looks full.
//   npm run seed -w server               (only runs on an empty database)
//   npm run seed -w server -- --reset    (wipes the Showup! collections first)

import "dotenv/config";
import bcrypt from "bcrypt";
import { ObjectId } from "mongodb";
import { db, connectDb } from "./db.js";
import {
  edgeEvents,
  firstNames,
  genericEvents,
  lastNames,
  moreClubs,
  morePlaces,
} from "./seed-data.js";

// Every seeded account uses this password. The demo login is demo@mail.mcgill.ca.
const SEED_PASSWORD = process.env.SEED_PASSWORD;
if (!SEED_PASSWORD) {
  throw new Error(
    "SEED_PASSWORD is not set. Add it to server/.env (see server/.env.example).",
  );
}

const COLLECTIONS = ["users", "orgs", "events", "follows", "rsvps"];

const users = {
  demo: { name: "Demo Student", email: "demo@mail.mcgill.ca" },
  alex: { name: "Alex Tremblay", email: "alex.demo@mail.mcgill.ca" },
  priya: { name: "Priya Sharma", email: "priya.demo@mail.mcgill.ca" },
  marc: { name: "Marc Gagnon", email: "marc.demo@mail.mcgill.ca" },
  jordan: { name: "Jordan Lee", email: "jordan.demo@mail.mcgill.ca" },
};

const orgs = {
  climbing: {
    name: "McGill Climbing Club",
    category: "Athletics and Recreation",
    description:
      "A beginner-friendly climbing community with weekly sessions, trips and a competition team.",
    links: { instagram: "https://www.instagram.com/mcgillclimbing/" },
    admins: ["demo"],
  },
  outdoors: {
    name: "McGill Students' Outdoors Club",
    category: "Athletics and Recreation",
    description:
      "Hiking, camping and outdoor trips for every experience level, running since 1936.",
    links: {
      website: "https://mcgilloutdoorsclub.ca/",
      instagram: "https://www.instagram.com/mcgilloutdoorsclub/",
    },
    admins: ["alex"],
  },
  mealcare: {
    name: "MealCare",
    category: "Charity and Environment",
    description:
      "Volunteers who rescue surplus campus food and deliver it to local food banks.",
    links: {
      website: "https://mealcare.org/",
      instagram: "https://www.instagram.com/mealcare_mcgill/",
    },
    admins: ["priya"],
  },
  forests: {
    name: "Little Forests McGill",
    category: "Charity and Environment",
    description:
      "Planting small, dense native forests around Montreal using the Miyawaki method.",
    links: {
      website: "https://linktr.ee/littleforestsmcg",
      instagram: "https://www.instagram.com/littleforestsmcgill/",
    },
    admins: ["priya"],
  },
  players: {
    name: "Players' Theatre",
    category: "Fine Arts, Dance and Performance",
    description:
      "A student-run theatre company putting on affordable productions every semester.",
    links: {
      website: "https://www.playerstheatre.ca/",
      instagram: "https://www.instagram.com/playerstheatremcgill/",
    },
    admins: ["marc"],
  },
  comedy: {
    name: "McGill Students' Comedy Club",
    category: "Fine Arts, Dance and Performance",
    description:
      "Stand-up and improv workshops, plus a live comedy show every month.",
    links: { instagram: "https://instagram.com/mcgillcomedy" },
    admins: ["marc"],
  },
  lotus: {
    name: "Lotus Initiative",
    category: "Health and Wellness",
    description:
      "Free and low-cost fitness classes and mental-health workshops for students.",
    links: { instagram: "https://instagram.com/lotusinitiative.mcgill" },
    admins: ["jordan"],
  },
  meditation: {
    name: "The Meditation Club",
    category: "Health and Wellness",
    description:
      "Guided sessions and discussions on the practice and theory of meditation.",
    links: {
      instagram: "https://www.instagram.com/the_mcgill_meditation_club/",
    },
    admins: ["demo"],
  },
};

// Coordinates are approximate, for the event map.
const places = {
  universityCentre: {
    name: "University Centre (SSMU Building)",
    address: "3480 McTavish St, Montreal, QC",
    lat: 45.5034,
    lng: -73.5785,
  },
  playersTheatre: {
    name: "Players' Theatre, University Centre",
    address: "3480 McTavish St, Montreal, QC",
    lat: 45.5034,
    lng: -73.5785,
  },
  gerts: {
    name: "Gerts Bar, University Centre",
    address: "3480 McTavish St, Montreal, QC",
    lat: 45.5034,
    lng: -73.5785,
  },
  leacock: {
    name: "Leacock Building",
    address: "855 Sherbrooke St W, Montreal, QC",
    lat: 45.5043,
    lng: -73.5757,
  },
  trottier: {
    name: "Trottier Building",
    address: "3630 University St, Montreal, QC",
    lat: 45.507,
    lng: -73.5786,
  },
  sportsCentre: {
    name: "McGill Sports Centre",
    address: "475 Pine Ave W, Montreal, QC",
    lat: 45.5093,
    lng: -73.5793,
  },
  roddickGates: {
    name: "Roddick Gates",
    address: "845 Sherbrooke St W, Montreal, QC",
    lat: 45.5045,
    lng: -73.575,
  },
  mountRoyal: {
    name: "Mount Royal Chalet",
    address: "1196 Voie Camillien-Houde, Montreal, QC",
    lat: 45.5034,
    lng: -73.5873,
  },
  allezUp: {
    name: "Allez-Up Climbing Gym",
    address: "1555 Rue Saint-Patrick, Montreal, QC",
    lat: 45.4855,
    lng: -73.5625,
  },
};

// [key, org, title, description, days from today, start "HH:MM", hours long, place, options]
// Options: capacity (default null = unlimited), cost in dollars (default 0 = free), status.
const events = [
  [
    "bouldering",
    "climbing",
    "Intro to Bouldering Night",
    "Learn the basics of bouldering with experienced members. Shoes included.",
    2,
    "18:00",
    2,
    "allezUp",
    { capacity: 3, cost: 15 },
  ],
  [
    "tryouts",
    "climbing",
    "Competition Team Tryouts",
    "Show us your best routes and join the competition team.",
    9,
    "17:00",
    3,
    "allezUp",
    { capacity: 20 },
  ],
  [
    "boulderSocial",
    "climbing",
    "Fall Bouldering Social",
    "A relaxed night of climbing and snacks.",
    -5,
    "19:00",
    2,
    "allezUp",
    { cost: 10 },
  ],
  [
    "sunsetHike",
    "outdoors",
    "Mount Royal Sunset Hike",
    "An easy group hike up to the lookout to watch the sunset.",
    3,
    "16:00",
    2,
    "mountRoyal",
    {},
  ],
  [
    "campingPrep",
    "outdoors",
    "Winter Camping Prep Workshop",
    "Gear, layering and safety tips before winter trip season.",
    11,
    "18:30",
    1.5,
    "leacock",
    { capacity: 40 },
  ],
  [
    "tremblant",
    "outdoors",
    "Day Trip: Mont-Tremblant Hike",
    "Bus up north for a full-day hike. Lunch not included.",
    16,
    "07:00",
    11,
    "roddickGates",
    { capacity: 25, cost: 35 },
  ],
  [
    "orientation",
    "mealcare",
    "Food Recovery Volunteer Orientation",
    "How our pickups and deliveries work, and how to sign up for shifts.",
    4,
    "17:30",
    1.5,
    "universityCentre",
    { capacity: 30 },
  ],
  [
    "mealPrep",
    "mealcare",
    "Community Meal Prep Shift",
    "Cook rescued food into meals for a local shelter.",
    10,
    "10:00",
    3,
    "universityCentre",
    { capacity: 12 },
  ],
  [
    "potluck",
    "mealcare",
    "Zero-Waste Potluck",
    "Bring a dish in a reusable container and meet the team.",
    18,
    "18:00",
    2,
    "universityCentre",
    {},
  ],
  [
    "planting",
    "forests",
    "Tree Planting Info Session",
    "What a Miyawaki forest is and how to help plant our next one.",
    5,
    "17:00",
    1,
    "leacock",
    {},
  ],
  [
    "seedWalk",
    "forests",
    "Seed Collection Walk on Mount Royal",
    "Collect native seeds for next spring. Cancelled due to weather.",
    12,
    "13:00",
    2,
    "mountRoyal",
    { capacity: 15, status: "cancelled" },
  ],
  [
    "opening",
    "players",
    "Fall Mainstage: Opening Night",
    "Opening night of our fall mainstage production.",
    6,
    "19:30",
    2.5,
    "playersTheatre",
    { capacity: 120, cost: 12 },
  ],
  [
    "closing",
    "players",
    "Fall Mainstage: Closing Night",
    "Last chance to catch the fall mainstage production.",
    8,
    "19:30",
    2.5,
    "playersTheatre",
    { capacity: 120, cost: 12 },
  ],
  [
    "auditions",
    "players",
    "Open Auditions: Winter Show",
    "No experience needed. Prepare a short monologue.",
    20,
    "18:00",
    3,
    "playersTheatre",
    {},
  ],
  [
    "standup",
    "comedy",
    "Monthly Stand-Up Showcase",
    "Student comics try out their best five minutes.",
    7,
    "20:00",
    2,
    "gerts",
    { capacity: 80, cost: 5 },
  ],
  [
    "standupWorkshop",
    "comedy",
    "Beginner Stand-Up Workshop",
    "Write and workshop your first set in a friendly room.",
    13,
    "18:00",
    2,
    "leacock",
    { capacity: 20 },
  ],
  [
    "improvJam",
    "comedy",
    "Improv Jam",
    "Drop-in improv games for all levels.",
    -2,
    "19:00",
    2,
    "leacock",
    {},
  ],
  [
    "hiit",
    "lotus",
    "Free HIIT Class",
    "A 45-minute high-intensity workout. Bring water.",
    1,
    "17:00",
    1,
    "sportsCentre",
    { capacity: 30 },
  ],
  [
    "examYoga",
    "lotus",
    "Yoga for Exam Season",
    "Gentle yoga to unwind between exams. Mats provided.",
    14,
    "12:00",
    1,
    "sportsCentre",
    { capacity: 25 },
  ],
  [
    "stressLess",
    "lotus",
    "Stress Less: Mental Health Workshop",
    "Practical strategies for managing stress during finals.",
    15,
    "17:00",
    1.5,
    "leacock",
    { capacity: 50 },
  ],
  [
    "guided1",
    "meditation",
    "Weekly Guided Meditation",
    "A 45-minute guided session. Beginners welcome.",
    1,
    "12:30",
    0.75,
    "trottier",
    {},
  ],
  [
    "guided2",
    "meditation",
    "Weekly Guided Meditation",
    "A 45-minute guided session. Beginners welcome.",
    8,
    "12:30",
    0.75,
    "trottier",
    {},
  ],
  [
    "silentMorning",
    "meditation",
    "Silent Meditation Morning",
    "Two hours of silent sitting and walking meditation.",
    17,
    "09:00",
    2,
    "trottier",
    { capacity: 20 },
  ],
  [
    "mindfulness",
    "meditation",
    "Mindfulness 101",
    "An introduction to mindfulness and how to build a habit.",
    22,
    "17:00",
    1,
    "trottier",
    {},
  ],
];

const follows = {
  demo: ["climbing", "outdoors", "mealcare", "players", "meditation"],
  alex: ["climbing", "outdoors", "comedy"],
  priya: ["mealcare", "forests", "lotus", "climbing"],
  marc: ["players", "comedy", "meditation"],
  jordan: ["lotus", "meditation", "outdoors", "players"],
};

// 'bouldering' is filled to capacity by others, so the demo user can test a full event.
// The demo user is going to a cancelled event (seedWalk) and a past one (boulderSocial).
const rsvps = {
  demo: [
    "sunsetHike",
    "opening",
    "guided1",
    "orientation",
    "seedWalk",
    "boulderSocial",
  ],
  alex: ["bouldering", "sunsetHike", "tremblant"],
  priya: ["bouldering", "mealPrep", "potluck"],
  marc: ["opening", "standup", "improvJam"],
  jordan: ["bouldering", "hiit", "examYoga"],
};

// ---- Generated data ----

const GENERATED_STUDENTS = 55;
// Every day from the seed day through DENSE_DAYS - 1 gets at least EVENTS_PER_DAY active
// events, one of them in the evening, so "Today" is never empty. Reseed a day or two before a demo.
const DENSE_DAYS = 21;
const EVENTS_PER_DAY = 3;
const DAYTIME = ["09:00", "10:30", "12:00", "13:00", "14:30", "16:00", "17:00", "18:00"];
const EVENING = ["19:00", "19:30", "20:00"];

// A small random number generator (mulberry32) with a fixed seed, so every run
// produces the same data and a bug seen once can be found again after reseeding.
let state = 307;
function random() {
  state = (state + 0x6d2b79f5) | 0;
  let t = Math.imul(state ^ (state >>> 15), 1 | state);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const randInt = (min, max) => min + Math.floor(random() * (max - min + 1));
const pick = (list) => list[Math.floor(random() * list.length)];

// Placeholder photos from Lorem Picsum. The same name always gives the same photo.
const photo = (name, width, height) =>
  `https://picsum.photos/seed/showup-${name}/${width}/${height}`;

const emailPart = (name) =>
  name
    .normalize("NFD")
    .replace(/[^A-Za-z]/g, "")
    .toLowerCase();

// Adds generated students, clubs, events, follows and RSVPs to the hand-written data above.
function addGeneratedData() {
  Object.assign(places, morePlaces);

  const emails = new Set(Object.values(users).map((u) => u.email));
  const students = [];
  while (students.length < GENERATED_STUDENTS) {
    const first = pick(firstNames);
    const last = pick(lastNames);
    const email = `${emailPart(first)}.${emailPart(last)}.demo@mail.mcgill.ca`;
    if (emails.has(email)) continue;
    emails.add(email);
    const key = `student${students.length + 1}`;
    users[key] = { name: `${first} ${last}`, email };
    students.push(key);
  }

  Object.entries(moreClubs).forEach(([key, { events: _, ...club }], i) => {
    orgs[key] = { ...club, links: {}, admins: [students[i]] };
  });
  orgs.boardGames.admins.push("demo"); // demo runs 3 clubs, for testing admin pages
  const clubs = Object.keys(orgs);
  // Half the clubs get a logo. The rest test the no-logo fallback.
  for (const key of clubs) {
    if (random() < 0.5) orgs[key].logo = photo(`club-${key}`, 400, 400);
  }

  let count = 0;
  function addEvent(club, days, time) {
    // Mostly the club's own event ideas, sometimes a generic one.
    const own = moreClubs[club]?.events;
    const idea = own && random() < 0.75 ? pick(own) : pick(genericEvents);
    const [title, description, hours, place, opts = {}] = idea;
    const event = [`gen${++count}`, club, title, description, days, time, hours, place, {
      capacity: opts.capacity ?? (random() < 0.5 ? null : pick([20, 30, 40, 60, 100, 150])),
      cost: opts.cost ?? (random() < 0.6 ? 0 : pick([3, 5, 10, 15, 20, 25])),
    }];
    events.push(event);
    return event;
  }

  const evenings = [];
  for (let day = 0; day < DENSE_DAYS; day++) {
    for (let i = 1; i < EVENTS_PER_DAY; i++) addEvent(pick(clubs), day, pick(DAYTIME));
    evenings.push(addEvent(pick(clubs), day, pick(EVENING)));
  }
  const extra = [];
  for (let i = 0; i < 100; i++) {
    extra.push(addEvent(pick(clubs), randInt(1, 60), pick([...DAYTIME, ...EVENING])));
  }
  for (let i = 0; i < 15; i++) addEvent(pick(clubs), randInt(-30, -1), pick(DAYTIME));
  edgeEvents.forEach(([club, title, description, days, time, hours, place], i) => {
    events.push([`edge${i + 1}`, club, title, description, days, time, hours, place, {}]);
  });

  for (const event of extra.slice(0, 8)) event[8].status = "cancelled";
  const full = extra.slice(8, 13);
  for (const event of full) event[8].capacity = 12;

  // Most events get a photo. The rest test the stock-image fallback.
  for (const [key, , , , , , , , opts] of events) {
    if (random() < 0.8) opts.image = photo(key, 1200, 600);
  }

  const popularity = Object.fromEntries(clubs.map((key) => [key, randInt(1, 10)]));
  const totalPopularity = clubs.reduce((sum, key) => sum + popularity[key], 0);
  function pickPopularClub() {
    let r = random() * totalPopularity;
    for (const key of clubs) if ((r -= popularity[key]) < 0) return key;
    return clubs.at(-1);
  }
  for (const student of students) {
    const followed = new Set();
    const wanted = randInt(3, 8);
    while (followed.size < wanted) followed.add(pickPopularClub());
    follows[student] = [...followed];
  }
  follows.demo.push("boardGames", "swing", "mcwics");

  // RSVP counts so far, so capacities are never exceeded.
  const going = {};
  for (const keys of Object.values(rsvps)) {
    for (const key of keys) going[key] = (going[key] ?? 0) + 1;
  }
  const hasRoom = ([key, , , , , , , , opts]) =>
    opts.capacity == null || (going[key] ?? 0) < opts.capacity;
  function rsvp(user, [key]) {
    (rsvps[user] ??= []).push(key);
    going[key] = (going[key] ?? 0) + 1;
  }

  // Filled without the demo user, so it can test a full event.
  full.forEach((event, i) => {
    for (let j = 0; hasRoom(event); j++) rsvp(students[(i * 12 + j) % students.length], event);
  });

  const open = events.filter(
    ([key, , , , , , , , opts]) => key.startsWith("gen") && opts.status !== "cancelled",
  );
  for (const student of students) {
    const mine = new Set(rsvps[student] ?? []);
    const fromFollowed = open.filter(([, club]) => follows[student].includes(club));
    const wanted = randInt(3, 10);
    for (let tries = 0; mine.size < wanted && tries < 200; tries++) {
      // Mostly events from clubs they follow.
      const event = pick(fromFollowed.length && random() < 0.7 ? fromFollowed : open);
      if (!mine.has(event[0]) && hasRoom(event)) {
        mine.add(event[0]);
        rsvp(student, event);
      }
    }
  }

  // Demo user: going to events today, this week and later.
  for (const day of [0, 1, 3, 9, 16]) {
    if (hasRoom(evenings[day])) rsvp("demo", evenings[day]);
  }
}

// Throws if a day in the dense window is missing events (e.g. after editing the data above).
function checkDailyEvents() {
  for (let day = 0; day < DENSE_DAYS; day++) {
    const active = events.filter(
      ([, , , , days, , , , opts]) => days === day && (opts.status ?? "active") === "active",
    );
    const evening = active.some(([, , , , , time]) => time !== "soon" && time >= "19:00");
    if (active.length < EVENTS_PER_DAY || !evening) {
      throw new Error(
        `Seed data error: day ${day} needs ${EVENTS_PER_DAY} active events, one at 7 PM or later.`,
      );
    }
  }
}

// "soon" means 40 minutes from now, for testing an event that's about to start.
function dateAt(daysFromToday, time) {
  if (time === "soon") return new Date(Date.now() + 40 * 60 * 1000);
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  date.setHours(hours, minutes, 0, 0);
  return date;
}

const slugify = (name) =>
  name
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

async function seed() {
  await connectDb();

  let hasData = false;
  for (const name of COLLECTIONS) {
    if (await db.collection(name).countDocuments({}, { limit: 1 }))
      hasData = true;
  }
  if (hasData && !process.argv.includes("--reset")) {
    console.error(
      `Database "${db.databaseName}" already has data. To wipe it and reseed, run:`,
    );
    console.error("  npm run seed -w server -- --reset");
    process.exit(1);
  }
  addGeneratedData();
  checkDailyEvents();

  // deleteMany instead of drop keeps the indexes (e.g. the unique email index).
  for (const name of COLLECTIONS) await db.collection(name).deleteMany({});

  const now = new Date();
  const ids = { users: {}, orgs: {}, events: {} };
  for (const key of Object.keys(users)) ids.users[key] = new ObjectId();
  for (const key of Object.keys(orgs)) ids.orgs[key] = new ObjectId();
  for (const [key] of events) ids.events[key] = new ObjectId();

  // Counters are computed from the follow/RSVP lists so they always match.
  const followerCount = {};
  for (const keys of Object.values(follows))
    for (const k of keys) followerCount[k] = (followerCount[k] ?? 0) + 1;
  const goingCount = {};
  for (const keys of Object.values(rsvps))
    for (const k of keys) goingCount[k] = (goingCount[k] ?? 0) + 1;

  const passwordHash = await bcrypt.hash(SEED_PASSWORD, 10);
  await db.collection("users").insertMany(
    Object.entries(users).map(([key, u]) => ({
      _id: ids.users[key],
      ...u,
      passwordHash,
      createdAt: now,
    })),
  );

  await db.collection("orgs").insertMany(
    Object.entries(orgs).map(([key, o]) => ({
      _id: ids.orgs[key],
      name: o.name,
      slug: slugify(o.name),
      description: o.description,
      logoUrl: o.logo ?? null,
      category: o.category,
      links: o.links,
      admins: o.admins.map((u) => ids.users[u]),
      followerCount: followerCount[key] ?? 0,
      createdAt: now,
    })),
  );

  await db.collection("events").insertMany(
    events.map(
      ([key, org, title, description, days, time, hours, place, opts]) => {
        const start = dateAt(days, time);
        const capacity = opts.capacity ?? null;
        if (capacity !== null && (goingCount[key] ?? 0) > capacity) {
          throw new Error(
            `Seed data error: "${title}" has more RSVPs than its capacity.`,
          );
        }
        return {
          _id: ids.events[key],
          orgId: ids.orgs[org],
          title,
          description,
          category: orgs[org].category,
          start,
          end: new Date(start.getTime() + hours * 60 * 60 * 1000),
          location: places[place],
          capacity,
          goingCount: goingCount[key] ?? 0,
          cost: opts.cost ?? 0,
          imageUrl: opts.image ?? null,
          status: opts.status ?? "active",
          createdBy: ids.users[orgs[org].admins[0]],
          createdAt: now,
        };
      },
    ),
  );

  await db.collection("follows").insertMany(
    Object.entries(follows).flatMap(([user, keys]) =>
      keys.map((org) => ({
        userId: ids.users[user],
        orgId: ids.orgs[org],
        createdAt: now,
      })),
    ),
  );

  await db.collection("rsvps").insertMany(
    Object.entries(rsvps).flatMap(([user, keys]) =>
      keys.map((event) => ({
        userId: ids.users[user],
        eventId: ids.events[event],
        createdAt: now,
      })),
    ),
  );

  for (const name of COLLECTIONS) {
    console.log(
      `${name.padEnd(8)} ${await db.collection(name).countDocuments()}`,
    );
  }
  const lastDay = dateAt(DENSE_DAYS - 1, "00:00").toDateString();
  console.log(
    `\nEvery day through ${lastDay} has at least ${EVENTS_PER_DAY} events.` +
      `\nSeeded "${db.databaseName}". Log in as ${users.demo.email} with your SEED_PASSWORD.`,
  );
}

try {
  await seed();
  process.exit(0);
} catch (err) {
  console.error(err);
  process.exit(1);
}
