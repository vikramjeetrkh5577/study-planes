export interface StudyPlan {
  id: number;
  title: string;
  subject: string;
  duration: string;
  priority: 'High' | 'Medium' | 'Low';
  progress: number;
}