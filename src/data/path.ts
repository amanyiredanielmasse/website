// The Path. Edit this file to change the timeline.
// track: 'faith' = formation & faith, 'mind' = care, mind & learning, 'both' = on the main spine
export interface Stop {
  years: string;
  title: string;
  place?: string;
  track: 'faith' | 'mind' | 'both';
  line: string;      // one line, always visible
  details: string[]; // shown on hover / tap
  now?: boolean;
}

// Listed newest first (we scroll down memory lane from the present).
export const stops: Stop[] = [
  {
    years: '2024 – today',
    title: 'Independent AI developer & researcher',
    place: 'Domus Dei Uganda',
    track: 'both',
    now: true,
    line: 'Where the threads meet: building AI for the people the future usually forgets.',
    details: [
      'Designing multi-agent AI applications for education and access to knowledge.',
      'Built AMOOTI, an AI mentor for offline tutelage and instruction.',
      'Training machine-learning models for translation between English and Ugandan languages.',
    ],
  },
  {
    years: '2023',
    title: 'Jesuit Novitiate',
    place: 'Ignatian spiritual formation',
    track: 'faith',
    line: 'A year of discernment, reflection and service.',
    details: [
      'Completed the novitiate programme, centred on Ignatian spirituality and discernment.',
      'A deeper sense of human dignity, ethical responsibility and service.',
    ],
  },
  {
    years: '2021 – 2022',
    title: 'Volunteer team leader',
    place: 'NET Ministries Uganda',
    track: 'faith',
    line: 'Led a team of eight taking retreats into schools across Central Uganda.',
    details: [
      'Planned and delivered school retreats on spirituality, sexuality and student life.',
      'Gave talks and seminars, and sat with students one-to-one as a mentor.',
      'Met loads of students, and learned how much a person who listens can matter.',
    ],
  },
  {
    years: '2017 – 2020',
    title: 'Bachelor of Philosophy',
    place: 'Pontifical Urban University',
    track: 'mind',
    line: 'Learning to think carefully about people, truth and what is good.',
    details: [
      'Ethical reasoning, critical thinking and the habit of asking better questions.',
      'The root of how I now think about technology: as something that must answer to people.',
    ],
  },
  {
    years: '2013 – 2015',
    title: 'Certificate in General Nursing',
    place: 'St. Francis Nsambya Hospital Training School',
    track: 'mind',
    line: 'Care at the bedside: practical, patient and humbling.',
    details: ['Training in general nursing at St. Francis Nsambya Hospital Training School.'],
  },
  {
    years: '2012 – 2013',
    title: 'Certificate in Guidance and Counselling',
    place: 'Young Women Christian Association',
    track: 'mind',
    line: 'Learning to listen before trying to help.',
    details: ['Training in guidance and counselling.'],
  },
  {
    years: '2011 – 2012',
    title: 'Advanced level',
    place: 'Uganda Martyrs High School Lubaga',
    track: 'both',
    line: 'The Uganda Advanced Certificate of Education.',
    details: ['Where the road began to fork between formation and the wider world of learning.'],
  },
  {
    years: '2007 – 2010',
    title: 'Ordinary level',
    place: "St. Mary's Minor Seminary",
    track: 'faith',
    line: 'First years of formation and faith, in a seminary.',
    details: ['The Uganda Certificate of Education, in a setting built around prayer, study and community.'],
  },
  {
    years: '2000 – 2006',
    title: 'Primary school',
    place: 'Hima Primary School',
    track: 'both',
    line: 'Where it all began.',
    details: ['Primary Leaving Education.'],
  },
];
