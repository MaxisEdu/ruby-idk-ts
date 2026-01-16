import express from "express";
import { router } from "./routes";

const app = express();

app.use(express.json());
app.use(router);

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server running on http://0.0.0.0:${port}`);
});
