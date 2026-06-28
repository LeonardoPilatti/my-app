import { Post } from '@/types/Post';
import { User } from '@/types/user';
import axios from 'axios';

const req = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
});

export const getPosts = async (): Promise<Post[]> => {
  const result = await req.get('/posts');
  return result.data;
};

export const getPost = async (id: number): Promise<Post> => {
  const result = await req.get(`/posts/${id}`);
  return result.data;
};

export const getUsers = async (): Promise<User[]> => {
  const result = await axios.get('https://jsonplaceholder.typicode.com/users');
  return result.data;
};
