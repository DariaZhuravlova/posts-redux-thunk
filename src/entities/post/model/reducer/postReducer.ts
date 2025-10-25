import type { Reducer } from "redux";
import type { PostActions } from "@/entities/post/model/types/postActions";
import type { PostStateSchema } from "@/entities/post/model/types/postState";
import { postActionTypes } from "@/entities/post/model/actionTypes/postActionTypes";

const initialState: PostStateSchema = {
  posts: [],
  isLoading: false,
  error: "",
};

export const postReducer: Reducer<PostStateSchema, PostActions> = (
  state = initialState,
  action
) => {
  switch (action.type) {
    case postActionTypes.SET_POSTS:
      return { ...state, posts: action.payload };
    case postActionTypes.SET_POSTS_LOADING:
      return { ...state, isLoading: action.payload };
    case postActionTypes.SET_POSTS_ERROR:
      return { ...state, error: action.payload };
    default:
      return state;
  }
};