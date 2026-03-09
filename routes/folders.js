import express from "express";
import { getFolders, getFolderById } from "#db/folders";
import { createFile } from "#db/files";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const folders = await getFolders();
    res.send(folders);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const folder = await getFolderById(req.params.id);

    if (!folder) {
      return res.status(404).send({ error: "Folder not found" });
    }

    res.send(folder);
  } catch (err) {
    next(err);
  }
});

router.post("/:id/files", async (req, res, next) => {
  try {

    if (!req.body) {
      return res.status(400).send({ error: "Request body required" });
    }

    const { name, size } = req.body;

    if (!name || !size) {
      return res.status(400).send({ error: "Missing required fields" });
    }

    const folder = await getFolderById(req.params.id);

    if (!folder) {
      return res.status(404).send({ error: "Folder not found" });
    }

    const file = await createFile(name, size, req.params.id);

    res.status(201).send(file);

  } catch (err) {
    next(err);
  }
});

export default router;