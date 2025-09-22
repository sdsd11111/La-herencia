declare module 'formidable' {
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
    parse(req: any, callback: (err: any, fields: any, files: { [key: string]: File }) => void): void;
  }

  const formidable: {
    IncomingForm: new () => IncomingForm;
  };

  export default formidable;
}