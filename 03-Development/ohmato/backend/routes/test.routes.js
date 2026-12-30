import express from "express";
import { validate } from "../middleware/validate.js";
import { guestController, testController } from "../controllers/test.controller.js";
import { testSchema } from "../validators/test.validators.js";

const testRoutes = express.Router();

testRoutes.post("/test", validate(testSchema), testController);
testRoutes.get("/test/guest", guestController);

export default testRoutes;