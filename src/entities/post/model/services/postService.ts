// api
import {crud} from "@/shared/api/crud";
// types
import type {IPost} from "@/entities/post/model/types/post";

class PostService {
    private POST_SERVICE_ENDPOINT = "/post";

    async getPosts() {
        return await crud.get<IPost[]>(this.POST_SERVICE_ENDPOINT);
    }

    async addPost(post: IPost) {
        return await crud.post<IPost>(this.POST_SERVICE_ENDPOINT, post);
    }

    async updatePost(post: IPost) {
        const {_id, ...updatedData} = post; 
        return await crud.put<IPost>(`${this.POST_SERVICE_ENDPOINT}/${_id}`, updatedData);
    }

    async deletePost(id: string) {
        return await crud.delete<IPost>(this.POST_SERVICE_ENDPOINT + `/${id}`);
    }
}

export const postService = new PostService();
