import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import farmerRoutes from "./routes/farmerRoutes.ts";
import collectionRoutes from "./routes/farmerCollectionRoutes.ts";
import processorRoutes from "./routes/processorRoutes.ts";
import laboratoryRoutes from "./routes/laboratoryRoutes.ts";
import manufacturerRoutes from "./routes/manufacturerRoutes.ts";
import laboratoryRoutes from "./routes/laboratoryRoutes.ts";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

app.use("/api/farmer", farmerRoutes);
app.use("/api/collections", collectionRoutes);

app.use("/api/processor", processorRoutes);

app.use("/api/laboratory", laboratoryRoutes);

app.use("/api/manufacturer", manufacturerRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
