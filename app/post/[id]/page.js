import { notFound } from "next/navigation";
import { posts } from "../../data/posts";
import Post from "./Post";

export default async function PostPage({ params }) {
    const { id } = await params;
    const post = posts.find((p) => p.id === id);
    if (!post) notFound();
    return <Post post={post} />;
}
