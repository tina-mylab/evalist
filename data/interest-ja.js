/* ===== Something of Interest：記事のリスト（日本語） =====
   記事を足すとき：下の { } をひとつコピーして、いちばん上に貼り、中の文字を書きかえる。
   tags  … ハッシュタグ。新しい言葉を書くと、ページの上に分類が自動で増える。いくつ書いてもよい。
   image … 画像があるときだけ書く。ファイルは images/interest/ に入れる。
   comment … 長いコメントのページを作ったときだけ、そのファイル名を書く。
   使っていない行は消してよい。" と , を消さないように注意。                         */
const INTEREST = [
  {
    title: "Demystifying evals for AI agents",
    tags: ["Check方法"],
    note: "Anthropic。コード、AI、人という三種類の採点者を使い分ける。",
    url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
  },
  {
    title: "Evals for AI Engineers",
    tags: ["Check方法"],
    note: "Shreya Shankar、Hamel Husain。まず失敗を読んで分類し、測るものはその後で決める。",
    url: "https://www.oreilly.com/library/view/evals-for-ai/9798341660717/"
  },
  {
    title: "STALE",
    tags: ["研究の進展"],
    note: "AIエージェントは、自分の記憶が古くなったことに気づけるかを試す。",
    url: "https://arxiv.org/abs/2605.06527"
  },
  {
    title: "BetterBench",
    tags: ["研究の進展"],
    note: "スタンフォード大学。AIを測るテストそのものの質を点検する。",
    url: "https://betterbench.stanford.edu/"
  }
];

/* 画像とコメントがある記事の見本（ここは表示されない）
  {
    title: "記事のタイトル",
    tags: ["研究の進展", "Check方法"],
    note: "どこが気になったか",
    image: "file-name.jpg",
    imageNote: "図の説明",
    comment: "my-comment.html",
    url: "https://..."
  },
*/
