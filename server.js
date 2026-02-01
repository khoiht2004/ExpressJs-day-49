require("module-alias/register");
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const {
  responseFormat,
  notFoundHandler,
  exceptionHandler,
} = require("@src/middlewares");
const app = express();

app.use(cors());
app.use(express.json());

app.use(responseFormat);

app.use("/api/posts", require("@src/routes/post.route"));

app.use(notFoundHandler);
app.use(exceptionHandler);

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
