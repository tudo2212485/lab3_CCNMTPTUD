import Link from "next/link";
import { notFound } from "next/navigation";
import { Comment, Post, User } from "@/types/post";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BlogPostPageProps {
    params: Promise<{ id: string }>;
}

async function getPost(id: string): Promise<Post> {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

    if (!res.ok) {
        notFound();
    }

    return res.json();
}

async function getUser(userId: number): Promise<User> {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

    if (!res.ok) {
        throw new Error("Khong the tai thong tin tac gia");
    }

    return res.json();
}

async function getComments(id: string): Promise<Comment[]> {
    const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}/comments`,
        { next: { revalidate: 60 } }
    );

    if (!res.ok) {
        throw new Error("Khong the tai binh luan");
    }

    return res.json();
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { id } = await params;
    const post = await getPost(id);
    const [author, comments] = await Promise.all([
        getUser(post.userId),
        getComments(id),
    ]);

    return (
        <div className="space-y-8">
            <Link href="/blog" className="inline-block text-sm text-zinc-700 underline">
                Quay lai danh sach
            </Link>

            <article className="space-y-4">
                <h1 className="text-3xl font-bold capitalize">{post.title}</h1>
                <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-500">
                    <span>
                        Tac gia: <strong className="text-zinc-700">{author.name}</strong>
                    </span>
                    <span>{author.email}</span>
                    <Badge variant="outline">@{author.username}</Badge>
                </div>
                <p className="whitespace-pre-line leading-7 text-zinc-700">{post.body}</p>
            </article>

            <section className="space-y-3">
                <h2 className="text-xl font-semibold">Binh luan ({comments.length})</h2>
                <div className="space-y-3">
                    {comments.slice(0, 5).map((comment) => (
                        <Card key={comment.id}>
                            <CardHeader>
                                <CardTitle className="text-base">{comment.name}</CardTitle>
                                <p className="text-xs text-zinc-500">{comment.email}</p>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-zinc-600">{comment.body}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
}
