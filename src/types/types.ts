export type CommentItemProps = {
  id?: number;
  body: string;
};
export type CommentListProps = {
  commentArray: CommentItemProps[] | undefined;
};
export interface FormState {
  error?: string | null;
  success?: boolean;
}
