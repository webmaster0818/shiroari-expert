import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-dannetsuzai")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-dannetsuzai/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const SHIYOUSHO = "https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf";

const faqs: FaqItem[] = [
  {
    question: "シロアリは断熱材を食べますか？",
    answer:
      "日本しろあり対策協会は、シロアリは木材だけでなくプラスチックや合成ゴム製の新建材も加害し、特に発泡スチロールや発泡ウレタン系の断熱材は木材より好んで加害されると説明しています。",
  },
  {
    question: "グラスウールやロックウールはシロアリの被害を受けますか？",
    answer:
      "協会のQ&Aで「木材より好んで加害される」と名前が挙がっているのは、発泡スチロールや発泡ウレタン系の断熱材です。無機繊維系の断熱材がどの程度加害されるかを示す協会や公的機関の資料は確認できませんでした。一方、協会の仕様書の解説は、繊維系断熱材の内部に液剤を入れないよう注意を求めており、防除施工の際の扱いには注意が必要です。",
  },
  {
    question: "断熱材がある壁に薬剤を注入しても大丈夫ですか？",
    answer:
      "協会の防除施工標準仕様書は、大壁内に断熱材や透湿防水シート、防湿気密シートなどがある場合、薬剤の穿孔散布などで性能を損なわないよう十分注意して施工するよう定めています。使用薬剤と断熱材の関係が分からない場合は、施工前にパッチテストなどで影響がないことを確認する必要があるとしています。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-09" updatedAt="2026-12-09">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリは木材を食べる虫として知られていますが、住宅の断熱材も被害を受けることがあります。
        日本しろあり対策協会は、シロアリは木材だけでなくプラスチックや合成ゴム製の新建材も加害し、
        <strong>特に発泡スチロールや発泡ウレタン系の断熱材は木材より好んで加害される</strong>と説明しています（
        <a href={faq(1809)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        本記事では、協会のQ&amp;Aと「防除施工標準仕様書」（令和8年10月版）から、断熱材の種類ごとの注意点と、防蟻処理の際に断熱材が傷まないようにするための決まりを整理します。
      </p>

      <h2>断熱材の種類と、シロアリ・防蟻処理との関係</h2>
      <p>
        仕様書の解説は、建築物に使われる断熱材を、無機繊維系・有機繊維系・ボード系の3つに分けて説明しています。
        当サイトで、協会のQ&amp;Aの記載と仕様書の解説を種類ごとに並べると、次のとおりです。
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>種類（仕様書の解説の分類）</th><th>例</th><th>シロアリの加害（協会Q&amp;A）</th><th>防蟻処理の際の注意（仕様書の解説）</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>無機繊維系</td>
              <td>グラスウール、ロックウール</td>
              <td>名前の挙がった記載なし</td>
              <td>内部に液剤を入れない。大量に水分を含んだ繊維系断熱材は断熱材でなくなると考えてよい</td>
            </tr>
            <tr>
              <td>有機繊維系</td>
              <td>セルローズファイバー、羊毛、ポリエステル</td>
              <td>名前の挙がった記載なし（シロアリは繊維類も加害すると説明）</td>
              <td>同上（繊維系断熱材として扱う）</td>
            </tr>
            <tr>
              <td>ボード系</td>
              <td>発泡プラスチックなど</td>
              <td>発泡スチロールや発泡ウレタン系の断熱材は木材より好んで加害される</td>
              <td>油剤や油溶性剤、乳剤に含まれる有機溶剤によって溶解や変成などの劣化を起こす場合がある</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：
        <a href={faq(1809)} target="_blank" rel="noopener noreferrer">公益社団法人日本しろあり対策協会「シロアリQ&amp;A」1809</a>、
        <a href={SHIYOUSHO} target="_blank" rel="noopener noreferrer">同「防除施工標準仕様書」令和8年10月版</a>
        【解説6】断熱材への配慮（いずれも2026年12月9日確認）をもとに当サイトが整理。「名前の挙がった記載なし」は、協会のQ&amp;Aで種類名を挙げた記載を確認できなかったという意味で、被害を受けないという意味ではありません。
      </p>
      <p>
        仕様書の解説によると、どの断熱材も、繊維のすき間や泡などの微小な空間に熱伝導率の低い空気などを閉じ込めて断熱する仕組みです。
        繊維系の断熱材は一般にプラスチックフィルムで包まれ、空気より20数倍熱を伝えやすい水分の浸入を防いでいるとされています。
        そのため仕様書の解説は、既存の建物で壁体内に液剤を穿孔散布する場合、<strong>繊維系断熱材の内部に液剤を入れないよう十分注意する必要がある</strong>としています。
      </p>

      <h2>仕様書が定める、断熱材がある建物での処理の決まり</h2>
      <p>
        協会の仕様書は、新築時と既存の建物で、断熱材に関する決まりを次のように定めています。
      </p>
      <ul>
        <li>
          <strong>新築時（予防処理）</strong>：壁体内に断熱材を使う建築物の木材処理は、<strong>断熱材を取り付ける前に</strong>行う。
          基礎断熱材などがすでに敷設されている場合は、既存建築物の防除施工での留意点と同様に処理する（解説6）
        </li>
        <li>
          <strong>既存の建物（防除処理）</strong>：大壁造の外壁で基礎天端から1m以内の木材に穿孔吹付処理を行う際、壁体内に断熱材がある場合は、使用する薬剤、穿孔する場所、吹付に注意する。
          大壁内に断熱材や透湿防水シート、防湿気密シートなどがある場合は、薬剤の穿孔散布などで性能を損なわないよう十分注意して施工する
        </li>
        <li>
          <strong>薬剤との相性</strong>：施工されている断熱材の情報を集め、使用薬剤との関係が分からない場合は、施工の前にパッチテストなどを行い、断熱材に影響を与えないことを確認する。
          この配慮は断熱材だけでなく、塩ビ配管などのプラスチック系配管にも当てはまる（解説6）
        </li>
      </ul>
      <p>
        既存の住宅で駆除や予防を依頼する場合は、壁の中や基礎にどのような断熱材が使われているかを、新築時の図面や仕様書で確認しておくと、業者が薬剤や処理方法を選ぶ際の判断材料になります。
        薬剤の種類と協会の認定については<Link href="/articles/shiroari-yakuzai/">シロアリ駆除の薬剤</Link>でご説明しています。
      </p>

      <h2>断熱材の被害に気づくために</h2>
      <p>
        協会は、シロアリは地中から蟻道をつくって建物へ侵入してくることが多いため、建物の基礎や束石、土台などに蟻道がついていないかを時どき確かめるよう案内しています（
        <a href={faq(1826)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        発泡系の断熱材が基礎の立ち上がりや床下に張られている住宅では、断熱材の表面や継ぎ目、基礎との取り合いに蟻道や食害の跡がないかを、点検の際に見てもらうよう依頼することをおすすめします。
        基礎に断熱材を張る工法での防蟻の基準は<Link href="/articles/shiroari-kiso-dannetsu/">基礎断熱とシロアリ</Link>で、
        シロアリが木材以外に何を加害するかは<Link href="/articles/shiroari-cellulose/">シロアリはなぜ木を食べられる？</Link>で整理しています。
      </p>
      <p>
        床下点検の注意点は<Link href="/articles/shiroari-yukashita-tenken/">シロアリ床下点検の費用相場</Link>を、
        被害の見つけ方は<Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>をご覧ください。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
