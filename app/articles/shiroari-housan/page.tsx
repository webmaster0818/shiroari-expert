import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-housan")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-housan/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const JWPA = "https://www.mokuzaihozon.org/info/yakuzai/";
const JWPA_LIST = "https://www.mokuzaihozon.org/wp-content/uploads/2026/10/athrzd_26-no2.xlsx";
const JTCA_LIST = "https://www.hakutaikyo.or.jp/contents/uploads/yakuzai.xlsx";

const faqs: FaqItem[] = [
  {
    question: "ホウ酸はシロアリに効果がありますか？",
    answer:
      "日本しろあり対策協会は、ホウ酸は（公社）日本木材保存協会で木材の表面処理剤として条件付きで認定を受けているため、用法用量どおりに使用することで効果があると回答しています。ただし、とても水に溶けやすいので、絶対に雨がかからないようにして施工する必要があるとしています。",
  },
  {
    question: "ホウ酸で床下の土壌処理はできますか？",
    answer:
      "日本しろあり対策協会の認定製品一覧（令和8年9月28日現在）には、ホウ酸を有効成分とする土壌処理剤は掲載されていません。日本木材保存協会の認定も「表面処理用」など木材の処理としての区分です。床下の土壌処理を含めた防除は、専門業者にご相談ください。",
  },
  {
    question: "ホウ酸処理をした木材を屋外で使っても大丈夫ですか？",
    answer:
      "日本しろあり対策協会は、ホウ酸はとても水に溶けやすいため、雨がかからないようにして施工する必要があると回答しています。屋外や雨がかかる部位に使えるかどうかは、製品の用法と施工業者の説明をご確認ください。",
  },
  {
    question: "すでにシロアリがいる家で、ホウ酸を塗れば駆除できますか？",
    answer:
      "協会の回答は、ホウ酸を木材の表面処理剤として用法用量どおりに使った場合の効果についてのものです。すでに被害がある場合の駆除は、建物全体を対象に専門業者に見てもらうことをおすすめします。協会は、部分的な施工では建物全体を確実に防除することはできないと回答しています。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-07" updatedAt="2026-12-07">
      <FaqJsonLd items={faqs} />
      <p>
        ホウ酸がシロアリ防除に効果があるかという質問に対し、日本しろあり対策協会は
        <strong>「（公社）日本木材保存協会で木材の表面処理剤として条件付きで認定を受けていますので用法用量通りに使用することで効果があります」</strong>と回答しています。
        あわせて、<strong>「とても水に溶けやすいので絶対に雨がかからないようにして、施工する必要があります」</strong>としています（
        <a href={faq(2640)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        本記事では、二つの協会が公開している認定製品の一覧を当サイトで集計し、ホウ酸系の薬剤がどの区分で認定されているかをご説明します。
      </p>

      <h2>日本木材保存協会の認定で見るホウ酸系の薬剤</h2>
      <p>
        日本木材保存協会の「認定登録製品一覧表」（2026年10月1日付）のうち、「木材防腐・防蟻剤」の区分には、失効した製品を除いて135製品が掲載されています。
        このうち、ホウ素の化合物（ホウ酸・ホウ砂・八ホウ酸二ナトリウム四水和物）を主成分とする製品を当サイトで数えた結果は次のとおりです。
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>用途の区分（一覧表の表記）</th><th>製品数</th><th>主成分の内訳</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>表面処理用（JIS K 1571:2010 附属書Aによる認定）</td>
              <td>15</td>
              <td>八ホウ酸二ナトリウム四水和物 9・ホウ酸 3・ホウ酸とホウ砂 3</td>
            </tr>
            <tr>
              <td>加圧注入用（JIS K 1571:2010 附属書Aによる認定）</td>
              <td>1</td>
              <td>八ホウ酸二ナトリウム四水和物</td>
            </tr>
            <tr>
              <td>加圧注入用</td>
              <td>1</td>
              <td>DDAC・ほう酸</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：
        <a href={JWPA_LIST} target="_blank" rel="noopener noreferrer">公益社団法人日本木材保存協会「認定登録製品一覧表」2026年10月1日付</a>
        （<a href={JWPA} target="_blank" rel="noopener noreferrer">認定薬剤、認定規程等</a>・2026年12月7日取得）を当サイトが集計。取消線のある失効製品は除いています。
      </p>
      <p>
        「表面処理用（JIS K 1571:2010 附属書Aによる認定）」の15製品は、すべてホウ素の化合物を主成分とする製品でした。
        表面処理用のほか、加圧注入用として認定されたホウ素系の製品もあります。
        このほか、ホウ酸亜鉛を使った防腐・防蟻剤処理木質材料（LSL・OSB）2製品も「保存剤処理材料」として認定されています。
      </p>

      <h2>日本しろあり対策協会の認定製品には掲載なし</h2>
      <p>
        一方、日本しろあり対策協会の「しろあり防除薬剤・工法等認定登録製品」（令和8年9月28日現在）を確認したところ、
        土壌処理剤84製品・予防駆除剤75製品・乾材シロアリ用駆除薬剤8製品・防蟻材料・ベイト工法のいずれにも、ホウ酸を有効成分とする製品は掲載されていませんでした（
        <a href={JTCA_LIST} target="_blank" rel="noopener noreferrer">協会の認定製品一覧</a>・2026年12月7日取得）。
      </p>
      <p>
        協会の「防除施工標準仕様書」は、新築・既存の建物とも、床下の土壌処理と木材処理を組み合わせて定めています。
        ホウ酸系の薬剤が日本木材保存協会で認定されているのは木材の処理としての区分であるため、床下の土壌処理まで含めた防除を考える場合は、
        どの部位にどの薬剤を使うのかを施工業者に確認することをおすすめします。
        協会の認定薬剤全体の集計は<Link href="/articles/shiroari-yakuzai/">シロアリ駆除の薬剤</Link>でご説明しています。
      </p>

      <h2>ホウ酸を使う際に確認したいこと</h2>
      <ul>
        <li>
          <strong>雨がかからない部位か</strong>：協会は、ホウ酸はとても水に溶けやすいので、絶対に雨がかからないようにして施工する必要があると回答しています。
        </li>
        <li>
          <strong>用法用量どおりか</strong>：協会の「効果がある」という回答は、用法用量どおりに使用することが前提です。製品ごとの使用量・処理方法は、製品の表示や施工業者の説明をご確認ください。
        </li>
        <li>
          <strong>認定を受けた製品か</strong>：日本木材保存協会の一覧で、製品名・認定番号・有効期限を確認できます。
        </li>
        <li>
          <strong>保証の対象範囲</strong>：保証の内容は協会では定めておらず、施工業者ごとに異なります（<a href={faq(2639)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
          保証書の読み方は<Link href="/articles/shiroari-hosho-naiyou/">シロアリ駆除の「5年保証」は何を保証するのか</Link>をご覧ください。
        </li>
      </ul>
      <p>
        市販の薬剤でできることの範囲は<Link href="/articles/shiroari-jibun-de/">シロアリ駆除は自分でできる？</Link>で、
        工法の違いは<Link href="/articles/shiroari-baria-beito/">バリア工法とベイト工法の違い</Link>でご説明しています。
      </p>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「シロアリQ&amp;A」「しろあり防除薬剤・工法等認定登録製品」、公益社団法人日本木材保存協会「認定登録製品一覧表」（いずれも2026年12月7日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
