export type CategoryType = 'Subject' | 'Laboratory' | 'General Resource' | 'Academic Document';

export type SemesterStatus = 'available' | 'coming_soon' | 'locked';

export interface ResourceItem {
  id: string;
  name: string;
  category: CategoryType;
  driveUrl: string;
  year: number;
  semester: number;
  description: string;
  tags: string[];
  featured?: boolean;
  containsNotes?: boolean;
  containsAssignments?: boolean;
  containsPracticals?: boolean;
  containsPYQs?: boolean;
  code?: string;
}

export interface SemesterInfo {
  semesterNumber: number;
  yearNumber: number;
  title: string;
  subtitle: string;
  description: string;
  status: SemesterStatus;
  subjectCount: number;
  subjects: ResourceItem[];
}

export interface YearInfo {
  yearNumber: number;
  title: string;
  semesters: SemesterInfo[];
}

export interface FilterOptions {
  searchQuery: string;
  year: number | 'all';
  semester: number | 'all';
  category: CategoryType | 'all';
  featuredOnly: boolean;
}

export type ActiveTab = 
  | 'home' 
  | 'semester' 
  | 'resources' 
  | 'search' 
  | 'favorites' 
  | 'exam_mode' 
  | 'credits' 
  | 'disclaimer' 
  | 'about';

export interface AppStats {
  availableSemestersCount: number;
  totalCollectionsCount: number;
  plannedSemestersCount: number;
  hubCount: number;
  subjectCount: number;
  labCount: number;
  generalCount: number;
}
