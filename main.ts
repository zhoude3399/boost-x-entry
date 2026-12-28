// Boost X entry validator. Node 22 standard library only, no network.
// Reads POSTS.json next to this file, validates 1-4 x.com post links, prints them.
const fs = require("node:fs");
const path = require("node:path");

const file = path.join(__dirname, "POSTS.json");
const data = JSON.parse(fs.readFileSync(file, "utf8"));
const posts = data.posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must contain 1-4 posts");
  process.exit(1);
}

const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    console.error("Invalid post link: " + post);
    process.exit(1);
  }
}

if (new Set(posts).size !== posts.length) {
  console.error("Post links must be unique");
  process.exit(1);
}

console.log("Boost X entry: " + posts.length + " post(s)");
for (const post of posts) {
  console.log(post);
}
