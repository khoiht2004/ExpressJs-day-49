const model = require("@src/models/post.model");

const getPostsPerPage = async (req, res) => {
  try {
    const { _page, _limit } = req.query;
    const limit = Number(_limit) || 20;
    const page = Math.max(Number(_page) || 1, 1);
    const offset = (page - 1) * limit;

    const [[{ total }]] = await model.getTotal();
    const totalPages = Math.ceil(total / limit);

    const posts = await model.getPostsPerPage(page, limit);
    if (!posts.length) {
      return res.error(404, "Posts not found");
    }

    res.success({
      posts,
      pagination: {
        total_pages: totalPages,
        per_page: limit,
        from: offset + 1,
        to: Math.min(offset + limit, total),
        current_page: page,
      },
    });
  } catch (error) {
    res.error(500, "Internal server error", error);
  }
};

const getPostsByUserId = async (req, res) => {
  try {
    const { user_id } = req.params;
    const posts = await model.getPostsByUserId(user_id);
    if (!posts.length) {
      return res.error(404, `Posts not found for user_id: ${user_id}`);
    }
    res.success(posts);
  } catch (error) {
    res.error(500, "Internal server error", error);
  }
};

module.exports = { getPostsPerPage, getPostsByUserId };
