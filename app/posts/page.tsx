import styles from "./postPage.module.css";
import ViewUserButton from "../components/posts/ViewUserButton";
import CardList from "../components/posts/CardList";

const base_url = "https://jsonplaceholder.typicode.com/posts";

interface Iposts {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export default async function Posts() {
  const response = await fetch(base_url, {
    cache: "no-store" // untuk merender setiap ada request
    // next : "revalidate :3600" // untuk menjalan fetch data setelah 3600 detik
  });
  const posts: Iposts[] = await response.json();

  return (
    <>
      <h1 className={styles.bgUtama}>Halaman Posts</h1>
      <p>{new Date().toLocaleTimeString()}</p>
      {posts.map((post)=> {
        return (
          <CardList key={post.id}>
            <p>{post.id}</p>
            <p>{post.title}</p>
            <p>{post.body}</p>
            <ViewUserButton userId={post.userId}/>
          </CardList>

        )
      })}
    </>
  );
}