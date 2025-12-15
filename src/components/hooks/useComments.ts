import type { CommentItemProps, FormState } from './../../types/types';
import { useCallback, useOptimistic, useState, useTransition } from 'react';
import { commentsService } from '../api';

export const useComments = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [comments, setComments] = useState<CommentItemProps[]>([]);
  const [optimisticComments, addOptimisticComment] = useOptimistic(comments, (state, newComment: CommentItemProps) => {
    return [...state, newComment];
  });

  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const fetchComment = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await commentsService.getAllComments();

      setComments(
        response.data.map((el: CommentItemProps) => {
          return { id: el.id, body: el.body };
        })
      );
      setComments([]);
    } catch {
      setError('Ошибка при загрузке комментариев. Error: ');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addCommentAction = async (prevState: FormState | null, formData: FormData) => {
    const text = formData.get('comment');

    if (typeof text !== 'string' || !text.trim()) {
      return { error: 'Поле ввода не должно быть пустым' };
    }

    const tempComment: CommentItemProps = { id: Date.now(), body: text };

    startTransition(() => {
      addOptimisticComment(tempComment);
    });
    try {
      const data = await commentsService.createComment({
        body: text,
      });
      const newPost = {
        body: data.body,
        id: Date.now(),
      };
      setComments((prev) => [...prev, newPost]);
      return { success: true };
    } catch (error) {
      console.error('Error: ', error);
      return { success: false, error: 'Не удалось отправить комментарий' };
    }
  };

  return { isLoading, comments: optimisticComments, error, fetchComment, addCommentAction, isPending };
};
