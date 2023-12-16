import express from "express";
import { middleware } from "../../../../../shared/infra/http";
import { createTagController } from "../../../useCases/tags/createTag";
import { getMemberTagsController } from "../../../useCases/tags/getMemberTags";
import { getTagsController } from "../../../useCases/tags/getTags";
import { addTagToPostController } from "../../../useCases/tags/addTagToPost";
import { addTagsToCommentController } from "../../../useCases/tags/addTagsToComment";
import { deleteTagController } from "../../../useCases/tags/delete";

const tagsRouter = express.Router();

tagsRouter.post("/", middleware.ensureAuthenticated(), (req, res) =>
  createTagController.execute(req, res)
);

tagsRouter.get("/mine", middleware.ensureAuthenticated(), (req, res) =>
  getMemberTagsController.execute(req, res)
);

tagsRouter.get("/", middleware.includeDecodedTokenIfExists(), (req, res) =>
  getTagsController.execute(req, res)
);

tagsRouter.post("/post", middleware.includeDecodedTokenIfExists(), (req, res) =>
  addTagToPostController.execute(req, res)
);

tagsRouter.post("/comment", middleware.includeDecodedTokenIfExists(), (req, res) =>
  addTagsToCommentController.execute(req, res)
);

tagsRouter.post("/delete", middleware.includeDecodedTokenIfExists(), (req, res) =>
  deleteTagController.execute(req, res)
);

export { tagsRouter };
