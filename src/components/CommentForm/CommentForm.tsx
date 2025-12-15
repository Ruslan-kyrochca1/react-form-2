import { useActionState } from 'react';
import classes from './CommentForm.module.scss';
import type { FormState } from '../../types/types';
interface Props {
  action: (prevState: FormState | null, fd: FormData) => Promise<FormState>;
}
const CommentForm = ({ action }: Props) => {
  const [state, formAction, isPending] = useActionState(action, null);

  return (
    <form className={classes.form} action={formAction}>
      <label className={classes.title} htmlFor="comment">
        Добавить новый комментарий
      </label>
      <textarea className={classes.textarea} name="comment" id="comment" required />
      <button disabled={isPending} className={classes.button} type="submit">
        {isPending ? 'Отправка...' : 'Отправить комментарий'}
      </button>
      {state?.error && <p style={{ color: 'red' }}>{state.error}</p>}
    </form>
  );
};

export default CommentForm;
