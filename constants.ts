
import { ALStream, Teacher } from './types';

export const INITIAL_TEACHERS: Teacher[] = [
  {
    id: '1',
    name: 'සිරිමල් පෙරේරා (Sirimal Perera)',
    stream: ALStream.PHYSICAL_SCIENCE,
    subject: 'Combined Mathematics',
    qualifications: 'B.Sc. (Eng) Hons',
    university: 'University of Moratuwa',
    experienceYears: '12+',
    baseTown: 'Kalutara South',
    school: 'Kalutara Vidyalaya',
    email: 'sirimal.maths@email.com',
    phone: '0712345678',
    resultsSummary: '2023 A/L: 15 A passes, Island Rank 42nd recorded. Over 500+ B passes.',
    profileImage: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=400&h=400&auto=format&fit=crop',
    viewCount: 15240,
    posts: [
      { id: 'p1', imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop', caption: 'New Batch starting this Monday! ලියාපදිංචිය ඇරඹුණා.' },
      { id: 'p2', imageUrl: 'https://images.unsplash.com/photo-1434031216660-c50938c8f3ef?w=600&h=400&fit=crop', caption: 'Physics vs Maths Seminar. විශේෂ සම්මන්ත්‍රණය.' },
      { id: 'p3', imageUrl: 'https://images.unsplash.com/photo-1523240715630-991c2e8113e6?w=600&h=400&fit=crop', caption: 'Results Celebration 2023. විශිෂ්ට ජයග්‍රහණ සැමරුම.' }
    ]
  },
  {
    id: '2',
    name: 'නිමාලි ද සොයිසා (Nimali De Soyza)',
    stream: ALStream.BIOLOGICAL_SCIENCE,
    subject: 'Biology',
    qualifications: 'M.Sc. in Molecular Biology',
    university: 'University of Colombo',
    experienceYears: '8+',
    baseTown: 'Nagoda',
    school: 'Holy Family Convent, Kalutara',
    email: 'nimali.bio@email.com',
    phone: '0777654321',
    resultsSummary: 'Consistent 90%+ pass rate for over 8 years. Many entrance to Medical Faculties.',
    profileImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&h=400&auto=format&fit=crop',
    viewCount: 8940,
    posts: [
      { id: 'p4', imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop', caption: 'Practical Session Photos. ප්‍රායෝගික පරීක්ෂණ අවස්ථා.' },
      { id: 'p5', imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop', caption: 'Essay Writing Guide. නිවැරදිව රචනා ප්‍රශ්න වලට පිළිතුරු ලියමු.' },
      { id: 'p6', imageUrl: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=600&h=400&fit=crop', caption: 'Bio-Science Day 2024. ජීව විද්‍යා දින සැමරුම.' }
    ]
  }
];

export const SUBJECT_MAP: Record<ALStream, string[]> = {
  [ALStream.PHYSICAL_SCIENCE]: ['Combined Mathematics', 'Physics', 'Chemistry', 'ICT'],
  [ALStream.BIOLOGICAL_SCIENCE]: ['Biology', 'Chemistry', 'Physics', 'Agriculture'],
  [ALStream.COMMERCE]: ['Accounting', 'Business Studies', 'Economics', 'ICT'],
  [ALStream.ARTS]: ['Sinhala', 'History', 'Logic', 'Political Science', 'Geography'],
  [ALStream.TECHNOLOGY]: ['Engineering Technology', 'Bio-Systems Technology', 'Science for Technology', 'ICT']
};
