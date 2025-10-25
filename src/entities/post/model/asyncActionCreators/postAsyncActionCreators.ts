// redux
import type {Dispatch} from "redux";
// services
import {postService} from "@/entities/post/model/services/postService";
// action creators
import {
    setPosts,
    setPostsError,
    setPostsLoading,
} from "@/entities/post/model/actionCreators/postActionCreators";
// types
import type {PostActions} from "@/entities/post/model/types/postActions";

export const getPosts = (dispatch: Dispatch<PostActions>) => {
    dispatch(setPostsLoading(true));
    postService
        .getPosts()
        .then(({data}) => {
            dispatch(setPostsError(""));
            dispatch(setPosts(data));
        })
        .catch((error) => {
            dispatch(setPostsError(error));
        })
        .finally(() => {
            dispatch(setPostsLoading(false));
        });
};


export const addPost = (post: Parameters<typeof postService.addPost>[0]) => {
    return async (dispatch: Dispatch<PostActions>) => {
        postService
            .addPost(post)
            .then(({data}) => {
                dispatch(setPostsError(""));
                getPosts(dispatch);
                console.log(data);
            })
            .catch((error) => {
                dispatch(setPostsError(error));
            });
    };
};

export const updatePost = (post: Parameters<typeof postService.updatePost>[0]) => {
    return async (dispatch: Dispatch<PostActions>) => {
        postService
            .updatePost(post)
            .then(({data}) => {
                dispatch(setPostsError(""));
                getPosts(dispatch);
                console.log(data);
            })
            .catch((error) => {
                dispatch(setPostsError(error));
            });
    };
};

export const deletePost = (id: string | undefined) => {
    return async (dispatch: Dispatch<PostActions>) => {
        if (!id) return;

        dispatch(setPostsLoading(true));
        postService
            .deletePost(id)
            .then(() => {
                dispatch(setPostsError(""));
                getPosts(dispatch);
            })
            .catch((error) => {
                dispatch(setPostsError(error));
            })
            .finally(() => {
                dispatch(setPostsLoading(false));
            });
    };
};

