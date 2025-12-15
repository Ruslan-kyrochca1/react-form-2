import axios from 'axios';
import type { CommentItemProps } from '../../types/types';

export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const commentsService = {
  async getAllComments() {
    const response = await api.get('/posts?_limit=5');
    return response;
  },

  async createComment(payload: CommentItemProps) {
    const { data } = await api.post('/posts', payload);
    return data;
  },
};
