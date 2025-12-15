import type { CommentItemProps } from '../../types/types';
import classes from './CommentItem.module.scss';

const CommentItem = ({ body }: CommentItemProps) => {
  return <div className={classes.comment}>{body}</div>;
};

export default CommentItem;
