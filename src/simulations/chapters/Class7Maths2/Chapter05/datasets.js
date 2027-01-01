// Verbatim NCERT Ganita Prakash Part-II Chapter 5 datasets (pp. 97–135)
// Note: artwork-digitized datasets (rockets, cricket overs, non-table EV states) are marked approximate.

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export const ONIONS = {
  yahapur: [25, 24, 26, 28, 30, 35, 39, 43, 49, 56, 59, 44],
  wahapur: [19, 17, 23, 30, 38, 35, 42, 39, 53, 60, 52, 42],
};

export const CRICKET_S1 = {
  shubman: [0, 17, 21, 90],
  yashasvi: [67, 55, 18, 35],
};

export const CRICKET_S2 = {
  shubman: [23, 7, 10, 52, 18],
  yashasvi: [26, 53, 2, null, 15],
};

export const FAIR_SHARE_PRESETS = {
  shreyas: { label: 'Shreyas Guavas (5)', values: [3, 8, 10, 5, 4] },
  parag: { label: 'Parag Guavas (6)', values: [5, 4, 6, 3, 4, 8] },
  flowers: { label: 'Hibiscus Blooms (5)', values: [2, 7, 9, 4, 3] },
  bounces: { label: 'Bat Bounces (8)', values: [6, 2, 9, 5, 4, 6, 3, 5] },
};

export const RACE_100M = {
  nikhil: [17, 18, 17, 16, 19, 17, 18],
  sunil: [20, 18, 18, 17, 16, 16, 17],
};

export const SCHOOL_ENROLMENT = {
  years: ['Y1', 'Y2', 'Y3', 'Y4', 'Y5', 'Y6'],
  values: [1555, 1670, 1750, 2013, 2040, 2126],
};

export const FAMILY_HEIGHTS = {
  yaangba: [169, 173, 155, 165, 160, 164],
  poovizhi: [170, 173, 165, 118, 175],
};

export const BOOKWORM_STORIES = [3, 6, 0, 8, 2, 5, 7, 15, 12, 10, 40, 5, 0, 1, 8];

export const NEWSPAPER_PAGES = [16, 18, 20, 22, 26, 16, 10];

export const GRADE5_SEC1 = {
  boys: [147, 135, 130, 154, 128, 135, 134, 158, 155, 146, 146, 142, 140, 141, 144, 145, 150],
  girls: [143, 136, 150, 144, 154, 140, 145, 148, 156, 150, 150],
};

export const GRADE5_SEC2_SUMMARY = {
  whole: { mean: 141.21, median: 142.5 },
  boys: { mean: 142.05, median: 143 },
  girls: { mean: 140.14, median: 140 },
};

// Representative distributions matching printed p. 110 Group A/B summary stats closely
export const MINUTE_ESTIMATES = {
  groupA: [42, 45, 46, 47, 50, 51, 51, 53, 54, 55, 56, 57, 58, 59, 60, 60, 60, 60, 61, 61, 62, 62, 63, 64, 65, 66, 67, 68, 68],
  groupB: [47, 49, 50, 50, 53, 55, 56, 56, 57, 57, 58, 59, 59, 59, 60, 60, 60, 61, 61, 61, 61, 63, 64, 65, 68, 69, 71, 71],
};

export const PLAYERS_Q2 = {
  A: [14, 16, 10, 10],
  B: [0, 8, 6, 4],
  C: [8, 11, null, 13],
};

export const MANGO_MONTHS = [0, 0, 0, 5, 18, 32, 27, 12, 0, 0, 0, 0];

export const DATE_PALMS = [
  50, 45, 43, 52, 61, 63, 46, 55, 60, 55,
  59, 56, 56, 49, 54, 65, 66, 51, 44, 58,
  60, 54, 52, 57, 61, 62, 60, 60, 67,
];

export const NEWBORN_WEIGHTS = {
  boys: [3.5, 4.1, 2.6, 3.2, 3.4, 3.8],
  girls: [4.0, 3.1, 3.4, 3.7, 2.5, 3.4],
};

export const STUDENT_HEIGHTS_17 = [106, 110, 123, 125, 117, 120, 112, 115, 110, 120, 115, 102, 115, 115, 109, 115, 101];

export const POCKETS_Q1 = {
  boys: [3, 4, 4, 4, 4, 5, 5, 5, 5, 5, 6, 7],
  girls: [1, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 5, 6, 7],
};

export const SUMO_BALLET = {
  sumo: [295.2, 250.7, 234.1, 221.0, 200.9],
  ballet: [40.3, 37.6, 38.8, 45.5, 44.1, 48.2],
};

// Approximate values read from p. 117 horizontal triple-bar chart artwork
export const ROCKET_LAUNCHES = [
  { org: 'SpaceX', y2021: 31, y2022: 61, y2023: 98 },
  { org: 'CASC', y2021: 48, y2022: 53, y2023: 47 },
  { org: 'Roscosmos', y2021: 25, y2022: 22, y2023: 19 },
  { org: 'Rocket Lab', y2021: 6, y2022: 9, y2023: 10 },
  { org: 'ISRO', y2021: 2, y2022: 5, y2023: 7 },
  { org: 'ULA', y2021: 5, y2022: 8, y2023: 3 },
  { org: 'Arianespace', y2021: 15, y2022: 6, y2023: 3 },
];

// Monthly approximate total daylight hours (non-leap days) matching p. 118–120
export const DAYLIGHT_DAILY_HRS = {
  helsinki: [6.8, 9.2, 11.9, 14.7, 17.3, 18.8, 18.0, 15.6, 12.8, 10.1, 7.5, 6.0],
  wellington: [14.7, 13.5, 12.1, 10.7, 9.6, 9.1, 9.4, 10.3, 11.7, 13.1, 14.3, 15.0],
};

// Representative 20-over double-bar runs (matching p. 121 style; labelled approximate)
export const CRICKET_OVERS = {
  blue: [6, 12, 8, 5, 10, 9, 6, 4, 7, 11, 8, 15, 6, 9, 12, 14, 10, 16, 13, 11],
  red: [5, 7, 11, 9, 6, 8, 10, 3, 9, 6, 12, 8, 14, 7, 10, 11, 15, 9, 12, 14],
  blueWickets: [3, 8, 13, 18],
  redWickets: [2, 8, 11, 15, 19],
};

export const ANIMAL_SPEEDS = [
  { name: 'Peregrine falcon', speed: 322, habitat: 'Air' },
  { name: 'Spine-tailed swift', speed: 170, habitat: 'Air' },
  { name: 'Sailfish', speed: 109, habitat: 'Water' },
  { name: 'Cheetah', speed: 103, habitat: 'Land' },
  { name: 'Free-tailed bat', speed: 96, habitat: 'Air' },
  { name: 'Pronghorn antelope', speed: 88, habitat: 'Land' },
  { name: 'Ostrich', speed: 64, habitat: 'Land' },
  { name: 'Green darner dragonfly', speed: 64, habitat: 'Air' },
  { name: 'Flying fish', speed: 56, habitat: 'Air' },
  { name: 'Dolphin', speed: 40, habitat: 'Water' },
  { name: 'Human', speed: 37, habitat: 'Land' },
  { name: 'Gentoo penguin', speed: 35, habitat: 'Water' },
  { name: 'Humpback whale', speed: 26, habitat: 'Water' },
  { name: 'Tiger beetle', speed: 8, habitat: 'Land' },
];

export const SUPERPOWERS = {
  g5: { w: 6, a: 13, s: 2, n: 4 },
  g9: { w: 6, a: 8, s: 9, n: 2 },
};

export const JODHPUR_TEMPS = {
  times: ['12 am', '3 am', '6 am', '9 am', '12 pm', '3 pm', '6 pm', '9 pm'],
  day1: [20, 18, 16, 20, 26, 34, 30, 24],
  day2: [37, 34, 30, 33, 37, 43, 42, 39],
};

// EV Registrations (in thousands); non-table states approximate from p. 124–125 chart
export const EV_DATA = [
  { state: 'Uttarakhand', y2022: 15.5, y2023: 16.5, y2024: 19.5 },
  { state: 'W. Bengal', y2022: 10.5, y2023: 21.5, y2024: 43.0 },
  { state: 'Andhra P.', y2022: 29.5, y2023: 34.5, y2024: 54.5 },
  { state: 'Odisha', y2022: 27.5, y2023: 44.0, y2024: 62.5 },
  { state: 'Assam', y2022: 40.0, y2023: 59.5, y2024: 64.5 },
  { state: 'Gujarat*', y2022: 69.0, y2023: 89.0, y2024: 78.0 },
  { state: 'Delhi*', y2022: 62.0, y2023: 74.0, y2024: 81.0 },
];

// Exact 12 means from p. 126
export const SCHOOL_AB = [
  { label: 'G6 Boys', A: 134.8, B: 149.84 },
  { label: 'G6 Girls', A: 137.78, B: 150.2 },
  { label: 'G7 Boys', A: 141.8, B: 156.14 },
  { label: 'G7 Girls', A: 141.83, B: 155.41 },
  { label: 'G8 Boys', A: 149.35, B: 156.14 },
  { label: 'G8 Girls', A: 147.81, B: 156.83 },
];

// Verbatim p. 127 table: [age, b89, g89, b99, g99, b09, g09, b19, g19]
export const INDIA_HEIGHTS = [
  [5, 101.3, 100.0, 102.4, 101.7, 105.1, 104.0, 107.1, 107.2],
  [6, 107.5, 106.0, 108.7, 107.5, 111.0, 109.7, 113.1, 112.9],
  [7, 113.0, 111.4, 114.2, 112.6, 116.2, 114.8, 118.6, 118.0],
  [8, 118.1, 116.5, 119.2, 117.5, 120.9, 119.6, 123.5, 122.7],
  [9, 122.9, 121.7, 123.9, 122.4, 125.2, 124.5, 128.1, 127.6],
  [10, 127.5, 127.3, 128.3, 127.8, 129.4, 129.9, 132.6, 132.8],
  [11, 132.2, 133.4, 132.8, 133.6, 133.7, 135.7, 137.0, 138.6],
  [12, 137.7, 139.0, 138.0, 139.1, 138.9, 141.1, 142.2, 143.8],
  [13, 144.2, 143.2, 144.3, 143.1, 145.2, 145.1, 148.4, 147.7],
  [14, 150.6, 146.2, 150.5, 146.1, 151.5, 148.0, 154.4, 150.4],
  [15, 155.4, 148.5, 155.2, 148.4, 156.3, 150.1, 159.0, 152.4],
  [16, 158.9, 150.1, 158.7, 150.1, 159.9, 151.6, 162.3, 153.8],
  [17, 161.3, 151.2, 161.4, 151.3, 162.6, 152.6, 164.6, 154.7],
  [18, 162.9, 151.8, 163.2, 152.1, 164.3, 153.0, 166.0, 155.2],
  [19, 163.5, 151.9, 164.2, 152.4, 165.1, 153.0, 166.5, 155.2],
];

export const SUDOKU_TIMES = {
  week1: [410, 400, 370, 340, 360, 400, 320, 330, 310],
  week2: [320, 290, 380, 280, 270, 230, 220, 240],
};

export const ESTIMATE_ITEMS = [
  { name: 'Pen', est: 14, meas: 14.5 },
  { name: 'Eraser', est: 4, meas: 3.5 },
  { name: 'Palm', est: 17, meas: 18 },
  { name: 'Geom. Box', est: 18, meas: 17 },
  { name: 'Notebook', est: 24, meas: 26 },
];

// Verbatim p. 135 (PDF p. 39) 3-digit lock puzzle — unique solution: 415
export const LOCK_CLUES = [
  { digits: [2, 6, 5], exact: 1, wrongPos: 0, text: 'One digit is correct and well placed.' },
  { digits: [2, 7, 1], exact: 0, wrongPos: 1, text: 'One digit is correct but wrongly placed.' },
  { digits: [5, 4, 2], exact: 0, wrongPos: 2, text: 'Two digits are correct but wrongly placed.' },
  { digits: [0, 3, 6], exact: 0, wrongPos: 0, text: 'Nothing is correct.' },
  { digits: [0, 6, 4], exact: 0, wrongPos: 1, text: 'One digit is correct but wrongly placed.' },
];
