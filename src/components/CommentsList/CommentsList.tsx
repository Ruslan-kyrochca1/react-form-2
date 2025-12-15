import type { CommentListProps } from '../../types/types';
import CommentItem from '../CommentItem/CommentItem';
import classes from './CommentsList.module.scss';

const CommentsList = ({ commentArray }: CommentListProps) => {
  return (
    <div className={classes['comments-list']}>
      {commentArray.map((comment) => (
        <CommentItem key={comment.id} body={comment.body} />
      ))}
    </div>
  );
};

export default CommentsList;
