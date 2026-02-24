const express = require('express')
const app = express()
const port = 3000
const githubdata={
  "login": "manjul01",
  "id": 124302519,
  "node_id": "U_kgDOB2i0tw",
  "avatar_url": "https://avatars.githubusercontent.com/u/124302519?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/manjul01",
  "html_url": "https://github.com/manjul01",
  "followers_url": "https://api.github.com/users/manjul01/followers",
  "following_url": "https://api.github.com/users/manjul01/following{/other_user}",
  "gists_url": "https://api.github.com/users/manjul01/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/manjul01/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/manjul01/subscriptions",
  "organizations_url": "https://api.github.com/users/manjul01/orgs",
  "repos_url": "https://api.github.com/users/manjul01/repos",
  "events_url": "https://api.github.com/users/manjul01/events{/privacy}",
  "received_events_url": "https://api.github.com/users/manjul01/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Manjul Verma",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 9,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2023-02-02T19:07:46Z",
  "updated_at": "2025-12-09T08:40:14Z"
}
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
    res.send('manjultwitter')
})
app.get('/login',(req,res)=>{
res.send('<h1>hellooooo</h1>')
})
app.get('/github',(req,res)=>{
    res.json(githubdata)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
