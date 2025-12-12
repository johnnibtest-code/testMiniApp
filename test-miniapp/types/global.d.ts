// Extend the Window interface so TypeScript knows about myJsChannel
declare global {
  interface Window {
    myJsChannel?: {
      postMessage: (message: any) => void;
      // Add more methods if NIB SuperApp exposes more APIs
    };
  }
}

export {};
