export interface IPostTagsRepo {
  tagPost(tags: string[], postId: string): Promise<any>;
  getPostTags(postId: string): Promise<{ tags: string[] }[]>;
  getNumberOfUsages(postId: string): Promise<number>;
}
