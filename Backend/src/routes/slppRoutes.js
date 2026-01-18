import { Router } from "express";
import {
  addpetition,
  getAllPetitions,
  signPetition,
  updateResponse,
  updatethresoldsign,
  getPetitions,
} from "../controllers/slppController.js";

const slppRoutes = Router();

slppRoutes.route("/addpetition").post(addpetition);
slppRoutes.route("/getallpetitions").get(getAllPetitions);
slppRoutes.route("/signpetition").post(signPetition);
slppRoutes.route("/updateresponse").post(updateResponse);
slppRoutes.route("/updatethresoldsign").post(updatethresoldsign);
slppRoutes.route("/petitions").get(getPetitions);

export { slppRoutes };
