export type Task = {
  id: number;
  title: string;
  isCompleted: boolean;
  dueDate: string; // or Date, but string is easier with APIs
  category: string;
  timeToComplete: number;
};
