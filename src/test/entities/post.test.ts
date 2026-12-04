import { createPostRepository } from "@/entities/post";
import { toPost, toPosts } from "@/entities/post/model/toPost";
import { createFakeHttp, rawPost } from "../fakes";

describe("posts", () => {
  it("valida cada publicación", () => {
    expect(toPost(rawPost)).toEqual(rawPost);
    expect(toPost({ id: "x" })).toBeNull();
    expect(toPosts([rawPost, null])).toHaveLength(1);
    expect(toPosts({})).toEqual([]);
  });

  it("pide las publicaciones del usuario", async () => {
    const { http, calls } = createFakeHttp({ "posts?userId=1": [rawPost] });
    await expect(createPostRepository(http).getByUserId(1)).resolves.toEqual([rawPost]);
    expect(calls).toEqual(["posts?userId=1"]);
  });
});
