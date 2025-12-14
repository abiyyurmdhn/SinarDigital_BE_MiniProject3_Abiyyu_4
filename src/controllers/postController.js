let posts = []; 
let postId = 1;

function createPost(req, res) {
  const { title, content } = req.body;

  if (!title) {
    return res.status(400).json({ message: "title wajib" });
  }

  const newPost = {
    id: postId++,
    title,
    content,
    userId: req.user.id
  };

  posts.push(newPost);
  res.status(201).json({ message: "post dibuat", data: newPost });
}

function getPosts(req, res) {
  res.json(posts);
}

function getPostById(req, res) {
  const post = posts.find(p => p.id == req.params.id);
  if (!post) return res.status(404).json({ message: "post tidak ada" });
  res.json(post);
}

function updatePost(req, res) {
  const post = posts.find(p => p.id == req.params.id);
  if (!post) return res.status(404).json({ message: "post tidak ada" });

  if (post.userId !== req.user.id) {
    return res.status(403).json({ message: "bukan post kamu" });
  }

  post.title = req.body.title ?? post.title;
  post.content = req.body.content ?? post.content;

  res.json({ message: "post diupdate", data: post });
}

function deletePost(req, res) {
  const index = posts.findIndex(p => p.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "post tidak ada" });

  if (posts[index].userId !== req.user.id) {
    return res.status(403).json({ message: "bukan post kamu" });
  }

  posts.splice(index, 1);
  res.json({ message: "post dihapus" });
}

module.exports = {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost
};