import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-fukyu")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-fukyu/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const NILIM = "https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0975pdf/ks097520.pdf";
const SHIYOUSHO = "https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf";
const KENSA = "https://www.hakutaikyo.or.jp/jigyou/jigyou3";
const EGOV_REI = "https://laws.e-gov.go.jp/law/325CO0000000338";

const faqs: FaqItem[] = [
  {
    question: "腐った木にはシロアリが寄ってきますか？",
    answer:
      "国土技術政策総合研究所の資料は、ヤマトシロアリは水を運ぶ能力に乏しいため、その被害はしばしば腐朽するような条件のところで生じると説明しています。日本しろあり対策協会も、ヤマトシロアリは湿った木材や土中で生活することが多く、被害は腐朽と同時に起こることが多いとしています。腐った木そのものよりも、木を腐らせる湿気のある環境がシロアリの被害と重なりやすいと読み取れます。",
  },
  {
    question: "柔らかくなった木がシロアリか腐れか、自分で見分けられますか？",
    answer:
      "日本しろあり対策協会は、浴室の敷居がやわらかくなっている事例について、水分で腐っているだけの場合とシロアリによる場合があり、現場を確認しないとわからないと回答しています。蟻道や蟻土、早材が食べられ晩材が残る食べ跡があればシロアリの手がかりになりますが、両方が同時に起きていることもあるため、業者の点検で確かめることをおすすめします。",
  },
  {
    question: "腐った木をそのままにするとどうなりますか？",
    answer:
      "国土技術政策総合研究所の資料は、腐朽は木材の細胞壁の構造が崩れる現象であり、木材の強度に大きな影響を及ぼすため、最も重視すべき生物劣化だとしています。土台や柱などの構造部分が腐っている場合は、交換・補修の要否を専門家に確認してください。",
  },
  {
    question: "木が黒く変色しているのは腐っているのですか？",
    answer:
      "国土技術政策総合研究所の資料は、カビによる木材表面の汚れや変色は木材の強度に影響を与えないと説明しています。また、釘のまわりなどに出る灰黒色の着色は、鉄イオンと木材中の成分が反応して起こる鉄汚染で、生物による劣化ではないとしています。色だけでは判断せず、木材の硬さや割れ方もあわせて確認してください。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-11" updatedAt="2026-12-11">
      <FaqJsonLd items={faqs} />
      <p>
        木が「腐る」のは菌（主に担子菌類）が木材を分解する<strong>腐朽</strong>で、シロアリが木を食べる<strong>蟻害</strong>とは原因が異なります。
        ただし、日本しろあり対策協会は、ヤマトシロアリの被害は<strong>腐朽と同時に起こることが多い</strong>としています。
        国土技術政策総合研究所の資料も、ヤマトシロアリは水を運ぶ能力に乏しいため、その被害はしばしば腐朽するような条件のところで生じると説明しています。
        本記事では、この2つの資料と協会の仕様書・Q&amp;Aをもとに、腐朽とシロアリ被害の違い、見分けるときの手がかり、点検を依頼するときに確認したいことを整理します。
      </p>

      <h2>木材の劣化の種類（腐朽・虫害・蟻害・カビ）</h2>
      <p>国土技術政策総合研究所の資料は、建物の木材の生物による劣化を次のように分けています。</p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>劣化の種類</th><th>主な原因</th><th>木材の強度への影響（資料の説明）</th></tr>
          </thead>
          <tbody>
            <tr><td>表面汚染（いわゆるカビ）</td><td>接合菌類・子嚢菌類など</td><td>影響を与えない</td></tr>
            <tr><td>変色</td><td>子嚢菌類など</td><td>強度的影響はない</td></tr>
            <tr><td>腐朽</td><td>担子菌類（一部は子嚢菌類）</td><td>細胞壁の構造が崩れ、強度に多大な影響を及ぼす</td></tr>
            <tr><td>虫害</td><td>乾材害虫類（ヒラタキクイムシ類・シバンムシ類など）</td><td>—</td></tr>
            <tr><td>蟻害</td><td>シロアリ類</td><td>—</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：
        <a href={NILIM} target="_blank" rel="noopener noreferrer">国土技術政策総合研究所「国総研資料第975号 木造住宅の耐久性向上に関わる建物外皮の構造・仕様とその評価に関する研究」第Ⅵ章 表1.1.1・1.1</a>
        （2017年・2026年12月11日確認）をもとに当サイトが整理。「—」は同資料の該当箇所に強度についての記載がないことを示します
      </p>
      <p>
        同資料は、腐朽を「木材の強度的性質に多大な影響を及ぼす点で最も重視すべき生物劣化」としています。
        一方、木材の表面のカビや変色は強度には影響しないとされています。釘のまわりなどに出る灰黒色の着色は、鉄イオンと木材中のタンニンなどが反応する鉄汚染で、生物による劣化ではありません。
        木を食べる甲虫による虫害とシロアリの違いは<Link href="/articles/shiroari-kikuimushi/">キクイムシとシロアリの違い</Link>でご説明しています。
      </p>

      <h2>腐った木とシロアリ被害の見分け方</h2>
      <p>国総研の資料と協会のQ&amp;Aに書かれている特徴を並べると、次のとおりです。</p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>見る点</th><th>腐朽（木材腐朽菌）</th><th>シロアリ</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>木材の見た目</td>
              <td>
                褐色腐朽：褐色に変わり、繊維と直角方向のひび割れが多数でき、指ですりつぶすと粉状に砕ける。
                白色腐朽：白くなり、繊維状にはがれる。建物で主に見つかるのは褐色腐朽
              </td>
              <td>軟らかい早材が食べられ、硬い晩材が残る。ヤマトシロアリの食べ跡は湿って汚く、イエシロアリの食べ跡は乾いてきれい</td>
            </tr>
            <tr>
              <td>まわりに残るもの</td>
              <td>—（資料に記載なし）</td>
              <td>基礎や束石・土台の蟻道（土のトンネル）、木材の割れ目や継ぎ目に詰められた蟻土</td>
            </tr>
            <tr>
              <td>たたいたとき</td>
              <td>—（資料に記載なし）</td>
              <td>被害の進んだ木材は空洞音がし、ドライバーでほじると簡単に穴があく</td>
            </tr>
            <tr>
              <td>起こりやすい場所</td>
              <td>雨水が入る場所、結露する壁の中など、木材が濡れた状態になる場所</td>
              <td>ヤマトシロアリは湿った木材や土中・建物の下部。イエシロアリは水を運んで建物全体に及ぶことがある</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：<a href={NILIM} target="_blank" rel="noopener noreferrer">国総研資料第975号 第Ⅵ章 1.1〜1.3</a>、
        日本しろあり対策協会「シロアリQ&amp;A」<a href={faq(1824)} target="_blank" rel="noopener noreferrer">1824</a>・
        <a href={faq(1826)} target="_blank" rel="noopener noreferrer">1826</a>
        （いずれも2026年12月11日確認）をもとに当サイトが整理
      </p>
      <p>
        協会は、浴室の敷居がやわらかくなっている事例について、<strong>水分で腐っているだけの場合とシロアリによる場合があり、現場を確認しないとわからない</strong>と回答しています（
        <a href={faq(2670)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 2670</a>）。
        腐朽とシロアリ被害は同じ場所で同時に起きていることもあるため、片方の特徴が見つかっても、もう片方がないとは限りません。
        シロアリ被害の症状の確かめ方は<Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>をご覧ください。
      </p>

      <h2>木が腐る条件と、シロアリとの関係</h2>
      <p>
        国総研の資料は、木材を腐らせる担子菌類が育つための必須条件として、<strong>空気（酸素）・水分・温度・養分</strong>の4つを挙げています（
        <a href={NILIM} target="_blank" rel="noopener noreferrer">同資料 1.2</a>）。
      </p>
      <ul>
        <li><strong>水分</strong>：木材の中に液体の水がなければ育つことができず、含水率30%（繊維飽和点）から150%程度が適しています。木材の空隙がすべて水で満たされると、空気がなくなるため腐朽は止まります</li>
        <li><strong>温度</strong>：菌の種類によって異なりますが、おおむね20〜30℃が適しており、50℃以上では多くの菌が生育を止めるか死滅します</li>
        <li><strong>養分</strong>：木材そのものが養分です。畳や段ボールなどの紙製品も養分になります</li>
        <li><strong>空気</strong>：必要ですが、量が極端に少なくても、一時的に断たれても死滅はしません</li>
      </ul>
      <p>
        同資料は、住宅では温度と空気を制御するのは難しいため、<strong>水分を制御すること</strong>（雨水の浸入防止、断熱と換気による壁の中の結露防止など）が腐朽を防ぐうえで重要だとしています。
        そのうえで、ヤマトシロアリは水を運ぶ能力に乏しいため、その被害はしばしば腐朽するような条件のところで生じると説明しています（同資料 1.1）。
        協会も、ヤマトシロアリは湿った木材や土中で生活していることが多く、主に建物の下部を加害し、被害は腐朽と同時に起こることが多いとしています（
        <a href={faq(1824)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 1824</a>）。
      </p>
      <p>
        協会の仕様書は、木材処理を原則として1階部分の木材に行うとしたうえで、水まわりや結露などでシロアリの被害と腐朽のおそれがある箇所は、2階以上であっても特記により処理するとしています（
        <a href={SHIYOUSHO} target="_blank" rel="noopener noreferrer">仕様書 Ⅱ 4(2)</a>）。
        建築基準法施行令第49条第2項も、構造耐力上主要な柱・筋かい・土台のうち地面から1m以内の部分に、有効な防腐措置を講じるとともに、必要に応じてしろありなどの虫による害を防ぐ措置を講じるよう定めています（
        <a href={EGOV_REI} target="_blank" rel="noopener noreferrer">e-Gov法令検索</a>）。
        防腐と防蟻は、法令・業界の基準でも一緒に扱われています。
      </p>

      <h2>点検を依頼するときに確認したいこと</h2>
      <p>
        日本しろあり対策協会の「蟻害・腐朽検査制度」は、既存住宅を対象に、協会が認定した蟻害・腐朽検査士がシロアリと腐朽の両方を検査する制度です。
        診断対象はシロアリ（ヤマトシロアリ・イエシロアリ・アメリカカンザイシロアリ・ダイコクシロアリ）、腐朽、カビ、変色の兆候、湿気・通風の状態などで、
        床下の温湿度や木材の含水率なども計測します。腐朽菌の種類を特定するための培養診断などを行う、より詳しい検査（オプション）もあります（
        <a href={KENSA} target="_blank" rel="noopener noreferrer">協会「蟻害・腐朽検査制度」</a>）。
      </p>
      <ul>
        <li>点検の結果が「腐朽」「シロアリ」「その両方」のどれなのかを、写真つきで説明してもらう</li>
        <li>腐朽の原因になっている水分（雨漏り・配管の漏水・結露・床下の湿気）が何かを確認する。雨漏りがある場合の点検箇所は<Link href="/articles/shiroari-amamori/">雨漏りとシロアリ</Link>をご覧ください</li>
        <li>土台や柱など構造部分に被害がある場合は、部材の交換・補修が必要かを確認する。駆除後に部材を交換する場合、協会は通常は交換部分に再度施工が必要だとしています（<a href={faq(2692)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 2692</a>）</li>
      </ul>
      <p>
        柱の補修の考え方は<Link href="/articles/shiroari-hashira-hoshu/">シロアリに食べられた柱の補修</Link>、
        シロアリが木を栄養にできる仕組みは<Link href="/articles/shiroari-cellulose/">シロアリとセルロース</Link>、
        被害が建物の倒壊に関わるかどうかは<Link href="/articles/shiroari-ie-toukai/">シロアリで家は倒壊するか</Link>でご説明しています。
      </p>
      <p className="text-sm">
        出典：国土技術政策総合研究所「国総研資料第975号」第Ⅵ章（2017年）、公益社団法人日本しろあり対策協会「防除施工標準仕様書」令和8年10月版「蟻害・腐朽検査制度」「シロアリQ&amp;A」1824・1826・2670・2692、
        建築基準法施行令第49条（e-Gov法令検索）（いずれも2026年12月11日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
