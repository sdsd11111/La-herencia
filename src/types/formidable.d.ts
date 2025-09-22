declare module 'formidable' {
  import { IncomingMessage } from 'http';

  export interface File {
    size: number;
    filepath: string;
    originalFilename?: string;
    newFilename?: string;
    mimetype?: string;
    hash?: string;
  }

  export interface IncomingForm {
    uploadDir: string;
    keepExtensions: boolean;
    parse(req: IncomingMessage, callback: (err: Error | null, fields: Record<string, string>, files: Record<string, File>) => void): void;
  }

  const formidable: {
    IncomingForm: new () => IncomingForm;
  };

  export default formidable;
}