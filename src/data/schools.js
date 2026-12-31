export const SCHOOLS = [
  {
    id: 'soet',
    short: 'SOET',
    name: 'Engineering and Technology',
    label: 'School of Engineering and Technology (SOET)',
    groups: [
      {
        label: 'Undergraduate (UG)',
        programs: [
          'B.Tech. Computer Science and Engineering (CSE)',
          'B.Tech. CSE (Artificial Intelligence & Data Science)',
          'B.Tech. Electronics and Communication Engineering (ECE)',
          'B.Tech. ECE (Artificial Intelligence & Machine Learning)',
        ],
      },
      {
        label: 'Postgraduate (PG)',
        programs: [
          'M.Tech. Computer Science and Engineering',
          'M.Tech. Electronics and Communication Engineering',
        ],
      },
    ],
  },
  {
    id: 'sosm',
    short: 'SoSM',
    name: 'Science and Mathematics',
    label: 'School of Science and Mathematics (SoSM)',
    groups: [
      {
        label: 'Undergraduate (UG)',
        programs: [
          'BCA (Bachelor of Computer Applications)',
          'B.Sc. Computer Science',
          'B.Sc. Blockchain Technology',
          'B.Sc. Biotechnology / Biochemistry / Microbiology / Bioinformatics',
          'B.Sc. Mathematics / Applied Statistics / Data Science',
        ],
      },
      {
        label: 'Postgraduate (PG)',
        programs: [
          'MCA (Master of Computer Applications)',
          'M.Sc. Computer Science',
          'M.Sc. Data Science',
          'M.Sc. Applied Statistics and Data Science',
          'M.Sc. Bioinformatics',
          'M.Sc. Biotechnology and Bioinformatics',
          'M.Sc. Wildlife, Conservation and Sustainable Development',
        ],
      },
    ],
  },
  {
    id: 'sohs',
    short: 'SoHS',
    name: 'Humanities and Social Sciences',
    label: 'School of Humanities and Social Sciences (SoHS)',
    groups: [
      {
        label: 'Undergraduate (UG)',
        programs: [
          'B.A. / B.Sc. Psychology',
          'B.A. / B.Sc. Economics',
          'B.A. English',
          'B.A. Civil Services and Public Administration',
        ],
      },
      {
        label: 'Postgraduate (PG)',
        programs: [
          'M.A. Psychology',
          'M.Sc. Economics',
          'Master of Social Work (MSW)',
        ],
      },
    ],
  },
  {
    id: 'sobm',
    short: 'SoBM',
    name: 'Business and Management',
    label: 'School of Business and Management (SoBM)',
    groups: [
      {
        label: 'Undergraduate (UG)',
        programs: [
          'BBA (Core / General)',
          'BBA International Business',
          'BBA Fintech',
          'B.Com. (Hons.)',
          'Integrated MBA (5-Year iMBA)',
        ],
      },
      {
        label: 'Postgraduate (PG)',
        programs: [
          'MBA — Finance Management',
          'MBA — Marketing Management',
          'MBA — Human Resource Management',
          'MBA — Operations & Supply Chain Management',
          'PGD in International Business (PGDIB)',
          'PGD in Banking and Finance (PGDBF)',
          'PGD in Business Analytics',
          'PGD in Entrepreneurship Development',
        ],
      },
    ],
  },
  {
    id: 'soda',
    short: 'SoDA',
    name: 'Design and Art',
    label: 'School of Design and Art (SoDA)',
    groups: [
      {
        label: 'Undergraduate (UG)',
        programs: [
          'B.Des. Product Design',
          'B.Des. Interior Space and Furniture Design',
          'B.Des. Visual Communication Design',
          'B.Des. Animation Design',
          'B.Des. User Experience (UX) Design',
          'B.Sc. Animation',
          'B.A. Filmmaking',
          'B.Sc. Filmmaking',
          'B.A. Dramatics (Acting)',
        ],
      },
      {
        label: 'Postgraduate (PG)',
        programs: ['M.A. Media and Communication'],
      },
    ],
  },
  {
    id: 'soe',
    short: 'SoE',
    name: 'Education / IKS & Yoga',
    label: 'School of Education / IKS & Yoga (SoE)',
    groups: [
      {
        label: 'Undergraduate (UG)',
        programs: [
          'B.A. B.Ed. (4-Year Integrated)',
          'B.Sc. B.Ed. (4-Year Integrated)',
        ],
      },
      {
        label: 'Certificate & IKS Programs',
        programs: [
          'Yoga Teacher Training Course (Level 1)',
          'IKS Education in Classroom Practice (Level 1)',
          'Ayurveda and Yoga for Daily Living',
          'Science of Pranayama and Meditation',
          'Ancient Wisdom for Modern Life',
          'SUMAN Training Program (Teachers Mental Wellbeing)',
        ],
      },
    ],
  },
];

export const SCHOOL_BY_ID = Object.fromEntries(
  SCHOOLS.map((school) => [school.id, school])
);
