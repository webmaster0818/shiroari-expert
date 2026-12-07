import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-tonari-no-ie")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-tonari-no-ie/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const TOKYO = "https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari";
const AKIYA_LAW = "https://laws.e-gov.go.jp/law/426AC1000000127";
const AKIYA_GL = "https://www.mlit.go.jp/jutakukentiku/house/content/002019841.pdf";

const faqs: FaqItem[] = [
  {
    question: "隣の家のシロアリが自分の家に移ってくることはありますか？",
    answer:
      "日本しろあり対策協会は「ないとはいえません」と回答したうえで、そもそもシロアリはどこにでもいて巣もたくさんあると説明し、シロアリを防ぐために5年ごとの予防工事を勧めています。",
  },
  {
    question: "自宅を解体したせいで、隣の家にシロアリが移ることはありますか？",
    answer:
      "協会は「そういうことはありません」と回答しています。シロアリはどこにでもいて地中を移動しており、どこかが特定の発生源ということはないと説明しています。",
  },
  {
    question: "隣の空き家からシロアリが出ています。協会や業者に見てもらえますか？",
    answer:
      "協会は、無断で他人の家を見ることはできないため持ち主に連絡するよう回答し、空き家に関するトラブルは市町村に対応窓口があると案内しています。",
  },
  {
    question: "シロアリの被害がある空き家は、空家法の対象になりますか？",
    answer:
      "国土交通省・総務省のガイドラインは、管理不全空家等の状態の例に「構造部材の破損、腐朽、蟻害、腐食等」を挙げています。ただし、該当するかどうかは市町村が個別の事案に応じて総合的に判断します。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-08" updatedAt="2026-12-08">
      <FaqJsonLd items={faqs} />
      <p>
        隣の家でシロアリが見つかった場合、自宅に移ってくるかについて、日本しろあり対策協会は<strong>「ないとはいえません」</strong>と回答しています。
        ただし、<strong>そもそもシロアリはどこにでもいて、巣もたくさんある</strong>とも説明し、シロアリを防ぐためには5年ごとの予防工事を勧めています（
        <a href={faq(2666)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        東京都も、羽アリの飛翔が見られた近くではシロアリによる被害がある可能性があると案内しています（
        <a href={TOKYO} target="_blank" rel="noopener noreferrer">東京都保健医療局</a>）。
        本記事では、隣家・空き家・解体跡地にシロアリが出たときの協会の回答と、空き家の場合に関係する法律・国のガイドラインを整理します。
      </p>

      <h2>隣の家の状況別：協会の回答と関係する制度</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>状況</th><th>資料に書かれていること</th><th>出典</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>隣の家にシロアリがいる</td>
              <td>隣から自宅に移ることは「ないとはいえない」。ただし、シロアリはどこにでもいて巣もたくさんある。5年ごとの予防工事を勧める</td>
              <td><a href={faq(2666)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a></td>
            </tr>
            <tr>
              <td>自宅を解体して更地にした後、隣でシロアリが出た</td>
              <td>解体したせいで隣に移ることはない。シロアリは地中を移動しており、特定の発生源ということはない</td>
              <td><a href={faq(2667)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a></td>
            </tr>
            <tr>
              <td>隣の空き家からシロアリが出ている</td>
              <td>無断で他人の家を見ることはできない。持ち主に連絡する。空き家に関するトラブルは市町村に対応窓口がある</td>
              <td><a href={faq(2715)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a></td>
            </tr>
            <tr>
              <td>空き家の所有者の責務</td>
              <td>空家等の所有者等は、周辺の生活環境に悪影響を及ぼさないよう、空家等の適切な管理に努める（空家法 第5条）</td>
              <td><a href={AKIYA_LAW} target="_blank" rel="noopener noreferrer">e-Gov 法令検索</a></td>
            </tr>
            <tr>
              <td>空き家の建物にシロアリの被害がある</td>
              <td>
                建築物の倒壊につながる状態の例として、管理不全空家等に「構造部材の破損、腐朽、蟻害、腐食等」、特定空家等に「倒壊のおそれがあるほどの著しい構造部材の破損、腐朽、蟻害、腐食等」を挙げる
              </td>
              <td><a href={AKIYA_GL} target="_blank" rel="noopener noreferrer">国交省・総務省 ガイドライン 別紙1（PDF）</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「シロアリQ&amp;A」、東京都保健医療局「シロアリ」、e-Gov 法令検索「空家等対策の推進に関する特別措置法」、
        国土交通省・総務省「管理不全空家等及び特定空家等に対する措置に関する適切な実施を図るために必要な指針（ガイドライン）」（いずれも2026年12月8日確認）。表は当サイトが各資料の記載を状況ごとに並べたものです。
      </p>
      <p>
        空家法では、市町村長は、適切な管理が行われていないことにより特定空家等に該当するおそれのある空家等（管理不全空家等）の所有者等に対し、必要な措置をとるよう指導をすることができると定めています（第13条）。
        ガイドラインは、管理不全空家等・特定空家等にあたるかどうかを、状態の例を参考に<strong>市町村が総合的に判断する</strong>としています。
        シロアリが出ているというだけで対象になるとは限らないため、まずは市町村の空き家の相談窓口にご相談ください。
        なお、法律とガイドラインが扱うのは建物の倒壊などのおそれであり、隣の家へのシロアリの移動を防ぐための規定ではありません。
      </p>

      <h2>隣の家でシロアリが出たときに自宅で確認したいこと</h2>
      <ol>
        <li>
          <strong>自宅の前回の防除処理の時期</strong>：協会は5年ごとの予防工事を勧めています。保証書や施工記録で前回の処理の時期をご確認ください。
          再処理の目安は<Link href="/articles/shiroari-chikunensu-meyasu/">築年数別のシロアリ対策</Link>でご説明しています。
        </li>
        <li>
          <strong>基礎まわりの蟻道</strong>：協会は、シロアリは地中から蟻道をつくって建物へ侵入してくることが多いため、建物の基礎や束石、土台などに蟻道がついていないかを時どき確かめるよう案内しています（
          <a href={faq(1826)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        </li>
        <li>
          <strong>羽アリが出た場所と時期</strong>：羽アリを見つけた場合は、場所と時期を記録しておくと点検の際に役立ちます。
          出やすい場所は<Link href="/articles/shiroari-haneari-dokokara/">羽アリはどこから出る？</Link>をご覧ください。
        </li>
        <li>
          <strong>点検の依頼</strong>：自宅の床下にシロアリがいるかどうかは、隣の家の状況からは分かりません。
          点検の時期は<Link href="/articles/shiroari-tenken-jiki/">シロアリ点検はいつ受ける？</Link>でご説明しています。
        </li>
      </ol>
      <p>
        賃貸住宅で隣室や建物全体にシロアリが出た場合の費用負担は、<Link href="/articles/shiroari-chintai/">賃貸住宅のシロアリ</Link>でご説明しています。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
