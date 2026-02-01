## README

- DB có 2 user và 50 posts được random ngẫu nhiên cho mỗi user

- URL chính là :origin/api/posts/...
- Để test pagination thì URL là origin/api/posts?\_page=1&\_limit=20
  - Mặc định \_limit = 20
  - Mặc định \_page = 1
  - Nếu \_limit > 500 thì set \_limit = 500
  - Nếu \_page < 1 thì set \_page = 1
- Để test get posts by user id thì URL là origin/api/posts/:user_id