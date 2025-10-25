// react
import {type FC, useState} from "react";
// asyncActionCreators
import {addPost} from "@/entities/post/model/asyncActionCreators/postAsyncActionCreators";
//hooks
import {useAppDispatch} from "@/shared/libs/hooks/useAppDispatch";
// styles
import styles from "./PostAdd.module.scss";

export const PostAdd: FC = () => {
    const dispatch = useAppDispatch();

    const [title, setTitle] = useState("");
    const [text, setText] = useState("");
    const [img_url, setImgUrl] = useState("");

    const createPost = async () => {
        if (!title || !text || !img_url) return;

        const postData = {title, text, img_url};

        await dispatch(addPost(postData));

        setTitle("");
        setText("");
        setImgUrl("");
    };

    return (
        <div className={styles.PostAdd}>
            <input
                value={title}
                type="text"
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title"
            />
            <input
                value={text}
                type="text"
                onChange={(e) => setText(e.target.value)}
                placeholder="Text"
            />
            <input
                value={img_url}
                type="text"
                onChange={(e) => setImgUrl(e.target.value)}
                placeholder="Image URL"
            />
            <button
                onClick={createPost}
                type="button"
                disabled={!title || !text || !img_url}
            >
                add
            </button>
        </div>
    );
};
