import Post from "../models/Post.js";

class PostRepository {
  async create(post) {
    return Post.create(post);
  }

  async findAll() {
    return Post.find().populate("user").sort({ createdAt: -1 });
  }

  async findByUser(userId) {
    return Post.find({ user: userId }).populate("user").sort({ createdAt: -1 });
  }

  async findById(id) {
    return Post.findById(id).populate("user");
  }

  async update(postId, postData) {
    postData.updatedAt = new Date();
    return Post.findByIdAndUpdate(postId, postData, {
      new: true,
      runValidators: true
    });
  }

  async delete(postId) {
    return Post.findByIdAndDelete(postId);
  }
}

export default new PostRepository();
