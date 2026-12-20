export const INITIAL_RECRUITERS = [
  {
    id: 'rec-1',
    name: 'Vikramaditya Rao',
    company: 'FinStack Technologies',
    email: 'vikram.rao@finstack-demo.com',
    designation: 'Senior Technical Recruiter',
    password: 'password123',
    location: 'Bengaluru, India',
    savedStudentIds: ['stu-1', 'stu-3', 'stu-7'],
    shortlist: [
      {
        studentId: 'stu-1',
        status: 'Interviewing',
        note: 'Strong balance of LeetCode medium/hard problem solving (542) and practical distributed tracing project.',
        updatedAt: '2026-12-18T11:00:00Z',
      },
      {
        studentId: 'stu-3',
        status: 'Shortlisted',
        note: 'Codeforces Expert (1745) + Raft consensus Go project fits core platform team.',
        updatedAt: '2026-12-17T14:20:00Z',
      },
    ],
    notes: {
      'stu-1': 'Strong balance of LeetCode medium/hard problem solving (542) and practical distributed tracing project.',
      'stu-3': 'Codeforces Expert (1745) + Raft consensus Go project fits core platform team.',
      'stu-7': 'Solid Java + Kafka internship track record; good fit for payments backend.',
    },
  },
  {
    id: 'rec-2',
    name: 'Priya Menon',
    company: 'CloudScale Systems',
    email: 'priya.menon@cloudscale-demo.com',
    designation: 'University Talent Lead',
    password: 'password123',
    location: 'Hyderabad, India',
    savedStudentIds: ['stu-2', 'stu-4', 'stu-6'],
    shortlist: [
      {
        studentId: 'stu-2',
        status: 'Final Review',
        note: 'Impressive 9.45 CGPA + Hybrid RAG Eval benchmark; schedule AI platform panel.',
        updatedAt: '2026-12-19T09:15:00Z',
      },
    ],
    notes: {
      'stu-2': 'Impressive 9.45 CGPA + Hybrid RAG Eval benchmark; schedule AI platform panel.',
      'stu-4': 'Standout design systems & WCAG accessibility portfolio.',
      'stu-6': 'AWS SAA + Terraform skills ideal for Summer DevOps internship.',
    },
  },
  {
    id: 'rec-3',
    name: 'Siddharth Verma',
    company: 'Verve AI Labs',
    email: 'siddharth@verveai-demo.com',
    designation: 'Engineering Hiring Manager',
    password: 'password123',
    location: 'Gurugram, India',
    savedStudentIds: ['stu-1', 'stu-2'],
    shortlist: [],
    notes: {
      'stu-1': 'Good full-stack product sensibility.',
      'stu-2': 'Top candidate for Applied ML Internship.',
    },
  },
];
