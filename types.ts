
export enum ALStream {
  PHYSICAL_SCIENCE = 'Physical Science (Maths)',
  BIOLOGICAL_SCIENCE = 'Biological Science',
  COMMERCE = 'Commerce',
  ARTS = 'Arts',
  TECHNOLOGY = 'Technology'
}

export interface Post {
  id: string;
  imageUrl: string;
  caption: string;
}

export interface Teacher {
  id: string;
  name: string;
  stream: ALStream;
  subject: string;
  qualifications: string;
  university: string;
  experienceYears: string;
  baseTown: string;
  school: string;
  email: string;
  phone: string;
  whatsappLink?: string;
  youtubeLink?: string;
  facebookLink?: string;
  resultsSummary: string;
  profileImage: string;
  posts: Post[];
  viewCount: number;
}

export interface AppData {
  teachers: Teacher[];
}
