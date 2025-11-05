// types/global.d.ts or in your `src/` directory
export {};

declare global {
  interface Window {
    Android?: {
      saveBase64ImageData?: (base64: string, callback: string) => void;
    };
    webkit?: {
      messageHandlers?: {
        [key: string]: {
          postMessage: (message: unknown) => void;
        };
      };
    };
    REACT_APP_CONFIG: {
      API_SECRET: string;
      API_KEY: string;
    };
  }
}
