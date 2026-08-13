export interface AppConfig {
  port: number;
  demoPassword: string;
}

export const config: AppConfig = {
  port: Number(process.env.PORT || 3000),
  demoPassword: process.env.TS_TESTING_DEMO_PASSWORD || ""
};

export default config;
