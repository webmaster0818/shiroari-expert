import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-niwaki")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-niwaki/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const TOKYO = "https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari";
const KAWASAKI = "https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf";
const NAGOYA = "https://www.city.nagoya.jp/kenkofukushi/eisei/1015269/1034848/1015298/1034489/1015332.html";
const ITABASHI = "https://www.city.itabashi.tokyo.jp/kenko/eisei/doubutsu/sumai/1004038.html";
const MINATO = "https://www.city.osaka.lg.jp/minato/cmsfiles/contents/0000623/623811/003.pdf";
const AKITA = "https://www.city.akita.lg.jp/kurashi/kenko/1005367/1013033/1009997/1005527.html";

const faqs: FaqItem[] = [
  {
    question: "シロアリは生きている庭木も食べますか？",
    answer:
      "日本しろあり対策協会は、シロアリは木柱、まくら木、木柵、杭木などの木材のほか、生きた樹木や農作物なども加害すると説明しています。板橋区も同じ内容を案内しています。",
  },
  {
    question: "庭のウッドデッキがシロアリに食べられました。撤去すれば家は大丈夫ですか？",
    answer:
      "協会は、被害が激しい場合は撤去処分したほうがよいとしたうえで、いずれにせよ建物は専門業者に見てもらう必要があり、デッキを撤去しただけでは建物は守れないと回答しています。",
  },
  {
    question: "ウッドデッキを撤去しようとしたらシロアリがいました。",
    answer:
      "協会は、建物本体に5年以内に防除処理がしてあれば外部のデッキにシロアリがいても大丈夫ですが、念のため専門業者に見てもらうよう回答しています。建物の前回の処理がいつかを、保証書や施工記録でご確認ください。",
  },
  {
    question: "切り株を庭に残しておいても問題ありませんか？",
    answer:
      "名古屋市衛生研究所は、ヤマトシロアリは屋外で土中の切り株や埋もれ木などを利用して生活しているものも多いと説明しています。切り株そのものの扱いについて公的な基準は確認できませんでしたが、建物の近くにある場合は、点検の際に業者に伝えることをおすすめします。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-07" updatedAt="2026-12-07">
      <FaqJsonLd items={faqs} />
      <p>
        日本しろあり対策協会は、シロアリは雑食性昆虫で、<strong>木柱、まくら木、木柵、杭木などの木材のほか、生きた樹木や農作物</strong>なども加害すると説明しています（
        <a href={faq(1809)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        庭木やウッドデッキ、庭に置いた木材にシロアリが見つかった場合、気になるのは建物まで広がるかどうかです。
        協会は、庭のウッドデッキの被害について、<strong>デッキを撤去しただけでは建物は守れない</strong>と回答しています（
        <a href={faq(2663)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        本記事では、庭まわりのシロアリについて協会と自治体の資料に書かれていることを、対象ごとに整理します。
      </p>

      <h2>庭まわりの対象別：資料に書かれていること</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>対象</th><th>資料に書かれていること</th><th>出典</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>庭木（生きた樹木）</td>
              <td>シロアリは木材のほか、生きた樹木や農作物も加害する</td>
              <td>
                <a href={faq(1809)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>・
                <a href={ITABASHI} target="_blank" rel="noopener noreferrer">板橋区</a>
              </td>
            </tr>
            <tr>
              <td>切り株・埋もれ木</td>
              <td>ヤマトシロアリは、屋外で土中の切り株や埋もれ木などを利用して生活しているものも多い</td>
              <td><a href={NAGOYA} target="_blank" rel="noopener noreferrer">名古屋市衛生研究所</a></td>
            </tr>
            <tr>
              <td>杭・木柵・まくら木</td>
              <td>木柱、まくら木、木柵、杭木などの木材を加害する</td>
              <td><a href={faq(1809)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a></td>
            </tr>
            <tr>
              <td>ウッドデッキ（被害あり）</td>
              <td>被害の程度による。激しい場合は撤去処分したほうがよい。建物は専門業者にみてもらう必要があり、デッキの撤去だけでは建物は守れない</td>
              <td><a href={faq(2663)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a></td>
            </tr>
            <tr>
              <td>ウッドデッキ（撤去時に発見）</td>
              <td>建物本体に5年以内に防除処理がしてあれば大丈夫だが、念のため専門業者にみてもらう</td>
              <td><a href={faq(2671)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a></td>
            </tr>
            <tr>
              <td>ウッドデッキ（新しく作る）</td>
              <td>南洋材はシロアリがつきにくいとされるが、全くつかないわけではない。10年以上の耐久性を求めるなら適切なメンテナンスが必要</td>
              <td><a href={faq(2672)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a></td>
            </tr>
            <tr>
              <td>庭・建物周辺に置いた木材など</td>
              <td>
                床下や庭に木材を置くとシロアリの巣になることもある（大阪市港区）／建物の周辺に木片・廃材・ダンボールなどエサになるものを置かない（川崎市）／
                廃材などを置きっぱなしにしない（秋田市）／家の周囲に木材などを放置しない（東京都）
              </td>
              <td>
                <a href={MINATO} target="_blank" rel="noopener noreferrer">大阪市港区（PDF）</a>・
                <a href={KAWASAKI} target="_blank" rel="noopener noreferrer">川崎市（PDF）</a>・
                <a href={AKITA} target="_blank" rel="noopener noreferrer">秋田市</a>・
                <a href={TOKYO} target="_blank" rel="noopener noreferrer">東京都</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「シロアリQ&amp;A」、名古屋市衛生研究所「シロアリ類」、板橋区「すまいの虫図鑑 シロアリ」、大阪市港区「シロアリ」（PDF・日本ペストコントロール協会出典の記載）、川崎市「シロアリ」（PDF）、秋田市「衛生害虫（シロアリ）」、東京都保健医療局「シロアリ」（いずれも2026年12月7日確認）。表は当サイトが各資料の記載を対象ごとに並べたものです。
      </p>
      <p>
        大阪市港区・川崎市・秋田市・東京都の資料は、いずれも庭や建物の周囲に木材などを置かないよう案内しています。
        一方で、庭木そのものの駆除方法や、切り株の処分方法について示した公的な資料は確認できませんでした。
        庭木の消毒や薬剤の散布は、樹木の種類や周囲の環境によって判断が異なるため、専門業者や樹木の管理業者にご相談ください。
      </p>

      <h2>庭でシロアリを見つけたときに確認したいこと</h2>
      <ol>
        <li>
          <strong>建物の防除処理がいつ行われたか</strong>：協会は、建物本体に5年以内に防除処理がしてあれば外部のデッキにシロアリがいても大丈夫と回答しています。
          保証書や施工記録で前回の処理の時期をご確認ください。協会の仕様書が定める再処理の目安は<Link href="/articles/shiroari-chikunensu-meyasu/">築年数別のシロアリ対策</Link>でご説明しています。
        </li>
        <li>
          <strong>建物の基礎まわりに蟻道がないか</strong>：協会は、シロアリは地中から蟻道をつくって建物へ侵入してくることが多いため、
          建物の基礎や束石、土台などに蟻道がついていないかを時どき確かめるよう案内しています（
          <a href={faq(1826)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        </li>
        <li>
          <strong>建物の点検を依頼する</strong>：庭の木材を撤去しても、建物の床下にシロアリがいるかどうかは分かりません。
          点検の時期は<Link href="/articles/shiroari-tenken-jiki/">シロアリ点検はいつ受ける？</Link>をご覧ください。
        </li>
      </ol>
      <p>
        ウッドデッキの材料に使われる樹種の強さについては<Link href="/articles/shiroari-hinoki/">ヒノキはシロアリに強い？</Link>で、
        巣のつくり方は<Link href="/articles/shiroari-su/">シロアリの巣</Link>でご説明しています。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
