import Link from "next/link";

export default function NotFound() {
  return (
    <article>
      <h1>ページが見つかりません</h1>
      <p>お探しのページは存在しないか、移動した可能性があります。</p>
      <p>
        <Link href="/">トップページへ戻る</Link>
      </p>
    </article>
  );
}
