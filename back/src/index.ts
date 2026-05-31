import { PORT } from "./config/envs";
import server from "./server";

const app = server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});