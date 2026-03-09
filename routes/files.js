import express from "express";
import { getFiles } from "#db/files";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const files = await getFiles();
    res.send(files);
  } catch (err) {
    next(err);
  }
});

export default router;