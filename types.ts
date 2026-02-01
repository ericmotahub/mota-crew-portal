
export type Persona = 'CREW';

export interface Talent {
  id: string;
  name: string;
  title: string;
  experience: string;
  yearsActive: number;
  location: string;
  rate: string;
  skills: string[];
  deepTags?: string[];
  availability: string;
  memberStatus: 'ELITE' | 'VERIFIED' | 'STANDARD';
  vettedBy?: string;
  bio?: string;
  motaIndex: {
    composite: number;
    creative: number;
    technical: number;
    pipeline: number;
  };
  links?: {
    imdb?: string;
    linkedin?: string;
    portfolio?: string;
    showreel?: string;
  };
}

export interface Message {
  id: string;
  sender: 'YOU' | 'PARTNER';
  text: string;
  timestamp: string;
  type: 'TEXT' | 'OFFER';
  offerData?: {
    show: string;
    role: string;
    rate: string;
    dates: string;
    status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  };
}
