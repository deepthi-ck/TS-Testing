import { createApp } from "./app";

const app = createApp({});
app.server.listen(app.port, () => {
  console.log("TS-Testing listening on " + app.port);
});
