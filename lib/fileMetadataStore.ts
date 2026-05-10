export type DriveFileRecord = {
  id: string;
  filename: string;
  url: string;
  size: number;
  content_type: string;
  created_at: string;
  type: string;
};

export const fileMetadata = new Map<string, DriveFileRecord>();
