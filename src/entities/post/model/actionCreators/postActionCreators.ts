import { postActionTypes } from "../actionTypes/postActionTypes"; 
import type {
  SetPostsAction,
  SetPostsErrorAction,
  SetPostsLoadingAction,
} from "../types/postActions";

export const setPosts = (posts: SetPostsAction["payload"]): SetPostsAction => ({
  type: postActionTypes.SET_POSTS,
  payload: posts,
});

export const setPostsLoading = (
  isLoading: SetPostsLoadingAction["payload"]
): SetPostsLoadingAction => ({
  type: postActionTypes.SET_POSTS_LOADING,
  payload: isLoading,
});

export const setPostsError = (
  error: SetPostsErrorAction["payload"]
): SetPostsErrorAction => ({
  type: postActionTypes.SET_POSTS_ERROR,
  payload: error,
});