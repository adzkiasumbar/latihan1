import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1 className="bg-blue-800">Halaman Utama</h1>

      <br />
      <Link href="/albums">Halaman Albums</Link>

      <br />
      <Link href="/posts">Halaman Posts</Link>
    </>
  );
}