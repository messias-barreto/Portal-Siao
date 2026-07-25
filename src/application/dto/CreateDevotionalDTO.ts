export interface CreateDevotionalDTO {
  userId?: string | null;
  title: string;
  content: string;
  devotionalDate: Date;
}
