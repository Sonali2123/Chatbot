export interface Citation {
  id: number;

  type: "document" | "web";

  title: string;

  content: string;

  source?: string;

  page?: number;

  url?: string;
}