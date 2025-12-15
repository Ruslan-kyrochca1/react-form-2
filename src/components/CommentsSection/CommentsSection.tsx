import { useEffect } from 'react';
import CommentsList from '../CommentsList/CommentsList';
import CommentForm from '../CommentForm/CommentForm';
import { useComments } from '../hooks/useComments';
import classes from './CommentsSection.module.scss';

const CommentsSection = () => {
  const { isLoading, comments, error, fetchComment, addCommentAction } = useComments();

  useEffect(() => {
    fetchComment();
  }, [fetchComment]);
  useEffect(() => {});
  return (
    <div>
      <CommentForm action={addCommentAction} />
      {comments.length !== 0 && !isLoading && !error && <CommentsList commentArray={comments} />}
      {isLoading && <div className={classes.loader}>Загрузка комментраиев...</div>}
      {error && <div style={{ color: 'red' }}>Ошибка при получении комментраиев</div>}
      {comments.length === 0 && !isLoading && <div className={classes.loader}>Список постов комментраиев пуст. Время их добавить!</div>}
    </div>
  );
};

export default CommentsSection;
