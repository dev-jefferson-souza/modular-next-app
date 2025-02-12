// src/@types/env.d.ts
declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: "development" | "production" | "test";
    TRIAL_PERIOD_END: string;
    ENABLE_CREATE: "true" | "false";
    ENABLE_DELETE: "true" | "false";
  }
}
