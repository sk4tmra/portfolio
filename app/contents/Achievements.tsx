import Image from "next/image";

const climbing_list : string[] = [
  "ワールドシリーズ2026　ボルダー　準決勝進出",
  "ワールドシリーズ2025　ボルダー　準決勝進出",
  "世界ユース選手権2024　リード　優勝"
]

const others_list : string[] = [
  "日本数学オリンピック2025　本戦出場"
]

export default function Achievements() {
  return (
    <div className="content">
      <div className="sub_content">
        <p className="sub_content_title">
          クライミング
        </p>
        <div className="p-[10px]!">
          <ul className="list-disc pl-5">
            {climbing_list.map((key, i) => (
              <li className="contest_list_text" key={i}>{key}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="sub_content">
        <p className="sub_content_title">
          その他
        </p>
        <div className="p-[10px]!">
          <ul className="list-disc pl-5">
            {others_list.map((key, i) => (
              <li className="contest_list_text" key={i}>{key}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}