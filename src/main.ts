import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("../POSTS.json", import.meta.url), "utf8"));
console.log(data.xHandle, data.playCode);
for (const post of data.posts) console.log(post.type, post.url);



