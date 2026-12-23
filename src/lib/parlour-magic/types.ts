export type Teardown = {
  verdict: string;
  date: string;
  duration: string;
  beats: { t: string; what: string }[];
  works: string[];
  change: string[];
  own: boolean;
};
