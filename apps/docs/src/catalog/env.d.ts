declare namespace NodeJS {
  interface ProcessEnv {
    /** Comes from `baseUrl` in app.json, and is empty while developing. */
    readonly EXPO_BASE_URL?: string;
    readonly EXPO_PUBLIC_SITE_URL?: string;
  }
}
