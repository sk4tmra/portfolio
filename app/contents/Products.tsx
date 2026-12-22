import Image from "next/image";
import Card from "../components/Card";

export type cardType = {
  title: string,
  srcs: string[],
  body: string,
  url: string | null,
}

const cardDatas : cardType[] = [
  {
    title: "遠大高専事件簿",
    srcs: ["/images/file-1.jpg", "/images/file-2.jpg"],
    body: "5年の文化祭で制作したweb版校内周遊謎解き。解き進めていくごとに会話と謎が出現するストーリー仕立てで、謎解き好きも唸るほどボリューム感のある作品になっている。それぞれ問題にヒントがついているので謎解きが苦手でも楽しめる。（…かも）",
    url: "https://can-you-clear-xi.vercel.app",
  },
  {
    title: "KINDAI HACK",
    srcs: ["/images/hack-1.jpg", "/images/hack-2.jpg"],
    body: "4年の文化祭で制作したunityのゲーム。ハッキングをモチーフにしており、仮想デスクトップの中から個人情報を探し出せた数を競う。ファイル構造やタブの画面などは既存のライブラリを使用せずに自作している。",
    url: null,
  },
  {
    title: `近大高専山岳部\n管理アプリ`,
    srcs: [],
    body: "開発中...",
    url: null,
  },
]

export default function Products() {
  return (
    <div className="content">
      {cardDatas.map((cardData, i) => (
        <Card {...cardData} key={i}/>
      ))}
    </div>
  );
}