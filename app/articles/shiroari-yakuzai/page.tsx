import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-yakuzai")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-yakuzai/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const NINTEI = "https://www.hakutaikyo.or.jp/jigyou/nintei";
const LIST = "https://www.hakutaikyo.or.jp/contents/uploads/yakuzai.xlsx";

const faqs: FaqItem[] = [
  {
    question: "シロアリ駆除の薬剤で一番安全なものはどれですか？",
    answer:
      "日本しろあり対策協会は、安全性を計る基準は幾つもあり、すべての項目で一番というものはないと回答しています。そのうえで、協会認定の薬剤であれば各項目で安全性の基準を満たしているとしています。",
  },
  {
    question: "見積もりで「劇物」と「普通物」の薬剤を提案されました。効果は違いますか？",
    answer:
      "協会は、成分が異なるので効果・効能に違いはあるものの、協会認定の薬剤であれば防蟻効力の基準をクリアしているので効果については心配ないと回答しています。",
  },
  {
    question: "ヒバなどの天然由来の薬剤のほうが安全ですか？",
    answer:
      "協会は、天然物が安全で合成物が危険とは一概には言えず、どちらも毒性のデータをよく確認してから選ぶよう回答しています。",
  },
  {
    question: "施工後に家族が咳をするようになりました。どこに相談すればよいですか？",
    answer:
      "協会は、薬剤のメーカーには専用の相談窓口があるとし、施工業者に問い合わせて使用薬剤を確認したうえで、かかりつけの医師に相談するよう回答しています。",
  },
  {
    question: "新築時に薬剤が本当に使われたか確かめられますか？",
    answer:
      "協会は、業者が使用したという薬剤のメーカーに依頼すれば施工されているかどうかの分析はできるものの、費用がかかると回答しています。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-07" updatedAt="2026-12-07">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリ防除に使う薬剤（防蟻剤）の製剤は、医薬品や農薬のように法律で個別に規制されているわけではありません。
        日本しろあり対策協会は、防蟻・防腐剤の有効成分は「化学物質の審査及び製造等の規制に関する法律」の規制下にあるものの、製剤は規制の対象とされておらず、
        製造者・使用者の自主的な判断で製造・販売・使用されていると説明しています。そのうえで協会は、効力・安全性などを評価して薬剤を認定しています（
        <a href={NINTEI} target="_blank" rel="noopener noreferrer">協会「薬剤認定の流れ」</a>）。
        本記事では、協会が公開している認定製品の一覧を当サイトで集計した結果と、薬剤の安全性についての協会の回答をご説明します。
      </p>

      <h2>協会の薬剤認定のしくみ</h2>
      <p>
        協会によると、土壌処理剤と予防駆除剤の認定は、まず木材保存剤等審査会に保存性能の審査を依頼し、その結果にもとづいて、
        学識経験者で構成する協会の薬剤等認定委員会が、効力・安全性・環境への負荷・使用法・使用後の廃棄方法などを総合的に審査して行います。
        防蟻効果のある材料とその施工方法（シートや発泡材など）は、防除技術委員会が防除効果と安全性を独自に審査して登録しています。
      </p>

      <h2>認定製品の一覧を集計すると</h2>
      <p>
        協会が公開している「しろあり防除薬剤・工法等認定登録製品」（令和8年9月28日現在）を、当サイトで区分ごとに数えた結果は次のとおりです。
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>区分</th><th>製品数</th><th>主な剤形・内容</th></tr>
          </thead>
          <tbody>
            <tr><td>土壌処理剤</td><td>84</td><td>FL 26・乳剤 23・MC 19・顆粒水和剤 5・粒剤 4 ほか</td></tr>
            <tr><td>予防駆除剤（木材の処理用）</td><td>75</td><td>乳剤 42・油剤 20・MC 5・FL 4 ほか</td></tr>
            <tr><td>乾材シロアリ用駆除薬剤</td><td>8</td><td>FL 3・乳剤 2・MC 2・顆粒水溶剤 1</td></tr>
            <tr><td>化学的防蟻材料と施工方法</td><td>9</td><td>土壌表面のシート敷設工法 6・発泡施工法 2・土壌表面皮膜形成工法 1</td></tr>
            <tr><td>物理的防蟻材料と施工方法</td><td>2</td><td>ステンレスメッシュなどの金網</td></tr>
            <tr><td>ベイト工法</td><td>8</td><td>維持管理型シロアリ防除システム</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：
        <a href={LIST} target="_blank" rel="noopener noreferrer">公益社団法人日本しろあり対策協会「しろあり防除薬剤・工法等認定登録製品」</a>
        （令和8年9月28日現在・2026年12月7日取得）を当サイトが集計。同じ成分・同じ剤形の製品が販売会社違いで複数登録されているものも、1製品ずつ数えています。
      </p>
      <p>
        有効成分で見ると、土壌処理剤ではチアメトキサムを含む製品が11、フィプロニルとブロフラニリドが各9、ビフェントリンが7、ジクロロメゾチアズが6でした。
        予防駆除剤ではIPBCを含む製品が26、シプロコナゾールが25、ヘキサコナゾールが20、ビフェントリンが10でした。
        ベイト工法の8製品の有効成分は、クロルフルアズロン・ビストリフルロン・ノバフルムロン・ノバルロンのいずれかです。
        一覧に、ホウ酸を有効成分とする製品は掲載されていません（ホウ酸については<Link href="/articles/shiroari-housan/">シロアリ対策のホウ酸</Link>をご覧ください）。
      </p>
      <p>
        薬剤の撒き方の違いは<Link href="/articles/shiroari-baria-beito/">バリア工法とベイト工法の違い</Link>でご説明しています。
      </p>

      <h2>薬剤の安全性について、協会の回答</h2>
      <p>
        協会の「シロアリQ&amp;A」には、薬剤の安全性についての質問が多く寄せられています。状況ごとに回答を整理すると、次のとおりです。
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>状況</th><th>協会の回答</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>新生児がいる家で施工したい</td>
              <td>協会認定薬剤であれば安全性は確認されているが、念のため施工中は2階にいたほうがより安全（<a href={faq(2645)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
            </tr>
            <tr>
              <td>家族にアレルギー体質の人がいる</td>
              <td>アレルギー反応は人によって違う。協会のホームページから薬剤リストをダウンロードし、かかりつけ医に相談する。薬剤散布を行わないベイト工法もあるので業者に相談する（<a href={faq(2739)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
            </tr>
            <tr>
              <td>床下の空気を室内に循環させる住宅</td>
              <td>ベイト工法をすすめる（<a href={faq(2646)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
            </tr>
            <tr>
              <td>室内の処理中に薬剤が垂れてきた</td>
              <td>被害箇所には薬剤を注入するため表面に垂れることはある。協会認定の薬剤は安全性が高いので、きちんと水拭きすれば心配はない（<a href={faq(2647)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
            </tr>
            <tr>
              <td>近隣の新築工事で防蟻工事が行われる</td>
              <td>協会の仕様書と安全管理基準にもとづいて施工する限り心配はない。ただし散布中は現場に入らないようにする（<a href={faq(2735)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
            </tr>
            <tr>
              <td>保証書の対象がヤマトシロアリだけになっている</td>
              <td>協会の仕様書どおりに施工すればイエシロアリにも効果はある。保証内容は協会では定めていないため施工業者に確認する（<a href={faq(2639)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「シロアリQ&amp;A」薬剤に関すること（2026年12月7日確認）をもとに当サイトが整理
      </p>

      <p>
        施工中・施工後の臭いについて協会の安全管理基準が業者に求めている説明と相談先は<Link href="/articles/shiroari-kujo-nioi/">シロアリ駆除の臭い</Link>で整理しています。
      </p>

      <h2>見積もりの際に確認しておきたいこと</h2>
      <p>
        協会の回答をふまえると、業者に見積もりを依頼する際は、使う薬剤の製品名と、それが協会の認定製品かどうかを確認しておくと、
        後から医師やメーカーに相談する場合にも役立ちます。小さな子どもやアレルギーのある家族がいる場合は、ベイト工法を選べるかもあわせて相談することをおすすめします。
        見積もりの比べ方は<Link href="/articles/shiroari-aimitsumori/">シロアリ駆除の相見積もりの取り方</Link>をご覧ください。
      </p>
      <p>
        市販の殺虫剤でできることの範囲は<Link href="/articles/shiroari-jibun-de/">シロアリ駆除は自分でできる？</Link>でご説明しています。
      </p>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「薬剤認定の流れ」「しろあり防除薬剤・工法等認定登録製品」「シロアリQ&amp;A」（いずれも2026年12月7日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
