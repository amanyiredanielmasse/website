// The Path. Edit this file to change the timeline. Newest first.
// side: 'edu' = Education (left of the line), 'exp' = Experience (right of the line)
export interface Stop {
  years: string;
  title: string;
  place?: string;
  side: 'edu' | 'exp';
  line: string;      // always visible
  details: string[]; // shown on hover / tap
  now?: boolean;
}

export const stops: Stop[] = [
  {
    years: '2026 – today', title: 'Advanced AI Systems', side: 'exp', now: true,
    line: 'Multi-agentic systems and LLM training from scratch: research.',
    details: ['Research into multi-agent systems and training language models from scratch.'],
  },
  {
    years: 'March 2026', title: 'Domus Dei Uganda', place: 'Founder and solo builder', side: 'exp',
    line: 'The house everything is made under.',
    details: [
      'Registered in Uganda, and a startup under Makerere Innovation & Incubation Centre.',
      'Home of AMOOTI, FarmAgent, IBU Directory, E-Invite and UgAgent.',
    ],
  },
  {
    years: '2025', title: 'LLM Fine-Tuning & Deployment', side: 'exp',
    line: 'Fine-tuned LLMs and deployed them as real apps.',
    details: [
      'Offline inference and cloud-based web applications.',
      'Supporting AI components: RAG, GraphRAG, vector embeddings and AI agents.',
    ],
  },
  {
    years: '2025', title: 'HP Life Online Course', place: 'AI For Beginners', side: 'edu',
    line: 'Formal grounding in the basics of AI.',
    details: ['Online course: AI For Beginners.'],
  },
  {
    years: '2024', title: 'FreeCodeCamp.Org', place: 'Python Programming', side: 'edu',
    line: 'Where the code began.',
    details: ['Learned Python programming, the first step into building software.'],
  },
  {
    years: '2023', title: 'Jesuit Novitiate', place: 'Ignatian spiritual formation', side: 'exp',
    line: 'A year of discernment, reflection and service.',
    details: [
      'The novitiate programme, centred on Ignatian spirituality and discernment.',
      'A deeper sense of human dignity, ethical responsibility and service.',
    ],
  },
  {
    years: 'Dec 2021 – Nov 2022', title: 'NET Ministries UG', place: 'Team Leader, NMNT', side: 'exp',
    line: 'Organised and ran retreats and seminars in schools and parishes.',
    details: [
      'Led a team of eight taking retreats into schools across Central Uganda.',
      'Talks, seminars and one-to-one mentoring of students.',
      'Met loads of students, and learned how much a person who listens can matter.',
    ],
  },
  {
    years: 'Aug 2017 – Aug 2020', title: 'Bachelor of Philosophy', place: 'Pontifical University Urbaniana', side: 'edu',
    line: 'Learning to think carefully about people, truth and what is good.',
    details: [
      'Ethical reasoning, critical thinking and the habit of asking better questions.',
      'The root of how I think about technology: it must answer to people.',
    ],
  },
  {
    years: 'Jan 2016 – July 2017', title: 'Kampala International Medical Centre', place: 'General Nurse', side: 'exp',
    line: 'Care at the bedside: practical, patient and humbling.',
    details: ['Worked as a general nurse.'],
  },
  {
    years: '2013 – 2015', title: "St. Francis Nsambya Training School", place: 'Enrolled Nursing', side: 'edu',
    line: 'Trained as a nurse.',
    details: ['Enrolled nursing training at St. Francis Nsambya.'],
  },
  {
    years: '2012 – 2013', title: 'Guidance and Counselling', place: 'Young Women Christian Association', side: 'edu',
    line: 'Learning to listen before trying to help.',
    details: ['Certificate training in guidance and counselling.'],
  },
  {
    years: '2009 – 2011', title: 'Uganda Martyrs H.S. Rubaga', place: 'UACE', side: 'edu',
    line: 'Advanced level: the Uganda Advanced Certificate of Education.',
    details: ['Advanced level studies.'],
  },
  {
    years: '2006 – 2009', title: "St. Mary's Minor Seminary", place: 'UCE', side: 'edu',
    line: 'First years of formation and faith.',
    details: ['Ordinary level, in a setting built around prayer, study and community.'],
  },
  {
    years: '2000 – 2006', title: 'Hima Primary School', place: 'Primary Leaving Education', side: 'edu',
    line: 'Where it all began.',
    details: ['Primary school.'],
  },
];
