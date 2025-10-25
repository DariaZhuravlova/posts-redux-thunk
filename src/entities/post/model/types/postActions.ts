import { postActionTypes } from "../actionTypes/postActionTypes";
import { type IPost } from "../types/post";

export type SetPostsAction = {
  type: postActionTypes.SET_POSTS;
  payload: IPost[];
};

export type SetPostsLoadingAction = {
  type: postActionTypes.SET_POSTS_LOADING;
  payload: boolean;
};

export type SetPostsErrorAction = {
  type: postActionTypes.SET_POSTS_ERROR;
  payload: string;
};

export type PostActions =
  | SetPostsAction
  | SetPostsLoadingAction
  | SetPostsErrorAction;  
