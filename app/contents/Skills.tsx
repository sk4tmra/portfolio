
type skill_eval = {
  skill: string,
  count: number,
}

const lang_list : skill_eval[] = [
  {skill: "HTML・CSS", count: 3},
  {skill: "JavaScript", count: 3},
  {skill: "TypeScript", count: 3},
  {skill: "C++", count: 2},
  {skill: "Java", count: 2},
  {skill: "Processing", count: 2},
  {skill: "Python", count: 1},
  {skill: "C#", count: 1},
]

const frame_list : skill_eval[] = [
  {skill: "React", count: 3},
  {skill: "Next.js", count: 2},
  {skill: "Tailwind CSS", count: 2},
  {skill: "Unity", count: 1},
]

const contest_list : string[] = [
  "日本情報オリンピック2023　本戦Bランク",
  "AtCoder Rating 926 (2026/12/19)"
]

export default function Skills() {
  return (
    <div className="content">
      <div className="sub_content">
        <p className="sub_content_title">
          使用言語，フレームワーク
        </p>
        <div className="flex gap-[15px] p-[10px]!">
          <div className="w-[50vw]">
            {lang_list.map((key, i) => (
              one_of_skill(key, i)
            ))}
          </div>
          <div className="w-[50vw]">
            {frame_list.map((key, i) => (
              one_of_skill(key, i)
            ))}
          </div>
        </div>
      </div>
      <div className="sub_content">
        <p className="sub_content_title">
          コンテスト
        </p>
        <div className="p-[10px]!">
          <ul className="list-disc pl-5">
            {contest_list.map((key, i) => (
              <li className="contest_list_text" key={i}>{key}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function one_of_skill(props: skill_eval, key: number){
  return(
    <div key={key} className="flex justify-between">
      <p className="text_body">
        {props.skill}
      </p>
      <p className="text_body">
        {stars(props.count)}
      </p>
    </div>
  )
}

function stars(count: number) : string{
  const star_max = 3;
  if (count < 0 || star_max < count) return "???";
  let rtn = ""
  for (let i=1; i<=star_max; i++){
    rtn += (i <= count ? "★" : "☆");
  }
  return rtn;
}