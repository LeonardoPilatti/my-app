'use client';

import { Post } from '../types/Post';
import { usePosts } from '@/utils/queries';

export default function Home() {
  const posts = usePosts();

  return (
    <div>
      <main>Olá Mundo</main>

      {posts.isLoading && <div>carregando...</div>}
      {posts.isError && <div>Erro: {posts.error.message}</div>}

      {posts.data && (
        <ul>
          {posts.data.map((post: Post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
