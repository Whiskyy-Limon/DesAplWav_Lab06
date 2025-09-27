import postService from "../services/postService.js";

class PostController {
  async getAll(req, res) {
    try {
      const posts = await postService.getPosts();
      res.render("posts", { posts });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  async formNew(req, res) {
    res.render("post_new", { demoUserId: res.locals.demoUserId });
  }

  async create(req, res) {
    try {
      const { userId, title, content, imageUrl, hashtags } = req.body;
      const parsedTags = (hashtags || "")
        .split(",")
        .map(t => t.trim())
        .filter(Boolean);

      await postService.createPost(userId, {
        title,
        content,
        imageUrl,
        hashtags: parsedTags
      });
      res.redirect("/posts");
    } catch (err) {
      res.status(400).send("Error al crear post: " + err.message);
    }
  }

  async formEdit(req, res) {
    try {
      const post = await postService.getPost(req.params.id);
      if (!post) return res.status(404).send("Post no encontrado");
      res.render("post_edit", { post });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  async update(req, res) {
    try {
      const { title, content, imageUrl, hashtags } = req.body;
      const parsedTags = (hashtags || "")
        .split(",")
        .map(t => t.trim())
        .filter(Boolean);

      await postService.updatePost(req.params.id, {
        title,
        content,
        imageUrl,
        hashtags: parsedTags
      });
      res.redirect("/posts");
    } catch (err) {
      res.status(400).send("Error al actualizar: " + err.message);
    }
  }

  async remove(req, res) {
    try {
      await postService.deletePost(req.params.id);
      res.redirect("/posts");
    } catch (err) {
      res.status(400).send("Error al eliminar: " + err.message);
    }
  }
}

export default new PostController();
