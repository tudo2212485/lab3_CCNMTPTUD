import Link from "next/link";

export default function BlogNotFound() {
    return (
        <div className="py-16 text-center">
            <h2 className="mb-2 text-2xl font-bold">Bai viet khong ton tai</h2>
            <p className="mb-5 text-zinc-600">Bai viet ban tim co the da bi xoa hoac sai id.</p>
            <Link href="/blog" className="text-zinc-900 underline">
                Quay lai danh sach bai viet
            </Link>
        </div>
    );
}
