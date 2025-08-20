export type Job = {
  id: number;
  title: string;
  type: "full-time" | "part-time" | "remote";
  salary: number;
  postedDate: string;
};
