// Extend NodeJS.ProcessEnv to include API_KEY.
// This ensures that process.env.API_KEY is typed correctly and avoids conflicts with the global 'process' variable.

declare namespace NodeJS {
  interface ProcessEnv {
    API_KEY: string;
    [key: string]: string | undefined;
  }
}
