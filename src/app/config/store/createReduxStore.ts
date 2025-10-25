//redux
import {applyMiddleware, combineReducers, createStore} from "redux";
import {thunk as thunkMiddleware} from "redux-thunk";
import {postReducer} from "@/entities/post/model/reducer/postReducer";

export const createReduxStore = () => {
    const reducers = {
        posts: postReducer,
    };

    const rootReducer = combineReducers(reducers);

    // @ts-expect-error
    const store = createStore(rootReducer, applyMiddleware(thunkMiddleware));

    return store;
};

export type AppDispatch = ReturnType<typeof createReduxStore>["dispatch"];
