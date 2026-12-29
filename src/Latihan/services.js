const POSTS_API_URL = "https://jsonplaceholder.typicode.com/posts";

export async function getPosts(signal) {
  const response = await fetch(POSTS_API_URL, { signal });

  if (!response.ok) {
    throw new Error(`Gagal mengambil post (${response.status}).`);
  }

  const posts = await response.json();

  return posts.map(({ id, title, body }) => ({ id, title, body }));
}

export async function getPostById(id, signal) {
  const response = await fetch(`${POSTS_API_URL}/${id}`, { signal });

  if (!response.ok) {
    throw new Error(`Gagal mengambil post (${response.status}).`);
  }

  const { id: postId, title, body } = await response.json();

  return { id: postId, title, body };
}

export async function createPost({ title, body }) {
  const response = await fetch(POSTS_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify({ title, body, userId: 1 }),
  });

  if (!response.ok) {
    throw new Error(`Gagal mengirim post (${response.status}).`);
  }

  return response.json();
}
