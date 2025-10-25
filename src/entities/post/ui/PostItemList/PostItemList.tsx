// react
import {useEffect, type FC} from "react";
import {useSelector} from "react-redux";
import {getPostsState} from "@/entities/post/model/selectors/postSelectors";
import {getPosts} from "@/entities/post/model/asyncActionCreators/postAsyncActionCreators";
// hooks
import {useAppDispatch} from "@/shared/libs/hooks/useAppDispatch";
// components
import {PostItem} from "../PostItem/PostItem";
// styles
import styles from "./PostItemList.module.scss";

export const PostItemList: FC = () => {
    const {posts, isLoading, error} = useSelector(getPostsState);

    const dispatch = useAppDispatch();

    useEffect(() => {
      dispatch(getPosts);
      console.log(posts);
    }, []);

    if (isLoading) {
        return <div>Loading...</div>;
    }

   if (error) {
       return <div>Error: {String(error)}</div>;
   }

    return (
        <div className={styles.PostItemList}>
            {posts.map((post) => (
                <PostItem
                    key={post._id}
                    post={post}
                />
            ))}
        </div>
    );
};
