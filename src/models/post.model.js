const db = require("@src/config/database");

const getTotal = async () => {
  return await db.query("SELECT COUNT(*) AS total FROM posts");
};

const getPostsPerPage = async (page, limit = 20) => {
  /**
   * page = 1, limit = 20 => offset = 0
   * page = 2, limit = 20 => offset = 20
   * page = 3, limit = 20 => offset = 40
   * page = 4, limit = 20 => offset = 60
   */
  // Nếu limit > 500 thì set limit = 500
  limit = limit > 500 ? 500 : limit;
  const offset = (page - 1) * limit;

  const [posts] = await db.query(
    "SELECT title, description FROM posts LIMIT ? OFFSET ?",
    [limit, offset],
  );

  return posts;
};

const getPostsByUserId = async (user_id) => {
  const [posts] = await db.query(
    "SELECT title, description FROM posts WHERE user_id = ?",
    [user_id],
  );

  return posts;
};

module.exports = { getTotal, getPostsPerPage, getPostsByUserId };
