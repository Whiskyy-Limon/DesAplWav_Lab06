import postRepository from "../repositories/postRepository.js";
import userRepository from "../repositories/userRepository.js";

class PostService {
  async createPost(userId, postData) {
    const user = await userRepository.findById(userId);
    if (!user) throw new Error("Usuario no encontrado");
    return postRepository.create({ ...postData, user: user._id });
  }

  async getPosts() {
    return postRepository.findAll();
  }

  async getPostsByUser(userId) {
    return postRepository.findByUser(userId);
  }

  async getPost(id) {
    return postRepository.findById(id);
  }

  async updatePost(id, data) {
    return postRepository.update(id, data);
  }

  async deletePost(id) {
    return postRepository.delete(id);
  }
}

export default new PostService();
