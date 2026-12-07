import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-hashira-hoshu")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-hashira-hoshu/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const SHIYOUSHO = "https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf";

const faqs: FaqItem[] = [
  {
    question: "柱に穴をあけて薬剤を注入すると、地震のときに弱くなりませんか？",
    answer:
      "日本しろあり対策協会は、健全な木材にむやみに穴を開けるわけではなく、通常は木材の強度にほとんど影響はないと回答しています。どうしても穴を開けたくない場合は、施工方法について業者とよく話し合うよう案内しています。協会の仕様書の解説も、構造上の弱点になる箇所で多数の穿孔は避けなければならないとしています。",
  },
  {
    question: "被害箇所に薬剤を吹き付けただけで、注入はしませんでした。大丈夫ですか？",
    answer:
      "協会は、一般的には被害箇所には穿孔して注入する場合が多いものの、現場の状況により施工者の判断で行うと回答しています。施工業者に納得がいくまで説明してもらうよう案内しています。",
  },
  {
    question: "室内の柱に穴をあけないでほしいと頼んだら、保証できないと言われました。",
    answer:
      "協会は、業者の言うとおり床下だけだと駆除が不完全になる可能性があり、その場合に保証できなくなるのは仕方がないと回答しています。説明に納得できない場合は、別の業者の話を聞いてみることを勧めています。",
  },
  {
    question: "駆除の1年後に、被害を受けた部材を交換することになりました。",
    answer:
      "協会は、施工した業者に相談するよう回答しています。通常は交換部分に再度施工が必要で、無断でリフォームすると保証が無効になる場合があるとしています。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-07" updatedAt="2026-12-07">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリに食われた柱や土台の補修では、<strong>シロアリを駆除する薬剤処理</strong>と、<strong>傷んだ部材を直す工事</strong>の二つを考える必要があります。
        薬剤処理について、日本しろあり対策協会は、<strong>一般的には被害箇所には穿孔し注入する場合が多い</strong>と回答しています（
        <a href={faq(2691)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        本記事では、協会の防除施工標準仕様書（令和8年10月版）が定める穿孔の決まりと、補修・部材交換に関する協会の回答を整理します。
        部材の交換や補強の方法そのものは建物ごとに異なるため、構造の判断は工務店・建築士にご相談ください。
      </p>

      <h2>仕様書で定められている「穴をあけて注入する」処理</h2>
      <p>
        協会の仕様書は、既存の建物の木材処理として、吹付・塗布のほか次の二つの方法を定めています（
        <a href={SHIYOUSHO} target="_blank" rel="noopener noreferrer">防除施工標準仕様書（PDF）</a> Ⅱ 既存建築物しろあり防除処理標準仕様書 4(1)）。
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>方法</th><th>仕様書の内容</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>穿孔注入処理法</td>
              <td>適切な径のドリルで木材の1/2以上の深さに穿孔し、薬剤を注入する。加圧して注入する方法と圧力を加えない方法がある</td>
            </tr>
            <tr>
              <td>穿孔吹付処理法</td>
              <td>モルタル仕上げなどの大壁造の壁に穿孔し、ノズルを入れて壁の中の木材に薬剤を吹き付ける。吹付量は1m²当たり300mLが標準</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        処理の箇所は、原則として1階部分の木材ですが、<strong>2階以上でも被害がある箇所には必要な処理を行う</strong>とされています。
        床組では、1階の大引・根太・床束と、床下から処理できる土台・通し柱・管柱・間柱・筋かいの下部に吹付または塗布を行い、必要に応じて穿孔注入処理を行います。
        真壁造の外壁では、基礎天端から1m以内の露出した木材に吹付または塗布を行い、必要に応じて穿孔注入処理を行います。
      </p>

      <h2>穴の大きさと数についての注意（仕様書の解説）</h2>
      <p>
        仕様書は、木材に穿孔する場合は<strong>木材の強度を低下させないように注意する</strong>こと、穿孔したあとは必要な箇所に栓をすることを定めています。
        解説では、さらに次のように説明しています（同仕様書 解説7）。
      </p>
      <ul>
        <li>穿孔注入処理法は、木材内部に被害があり、その被害部分に薬剤を届かせる必要がある場合などに採用する</li>
        <li>被害部分以外の健全な部分に予防目的で穿孔注入することは、浸透効果が期待できず、木材強度への悪影響もあるため望ましくない</li>
        <li>従来の上限だった直径13mmの穿孔は、小径120mmの土台でも径の10％以上の欠損になるため、13mmの使用は望ましくない</li>
        <li>土台を緊結するアンカーボルトの中間付近は構造上の弱点になるため、小さな径であっても多数の穿孔は避けなければならない</li>
      </ul>
      <p>
        仕様書は平成29年の改訂でドリルの径を数値で示すのをやめ、「適切な径」としています。
        見積もりや施工の説明で穿孔注入を行うと言われた場合は、<strong>どの部材に、何か所、どのくらいの径で穴をあけるのか</strong>を確認しておくと、仕様書の考え方と照らし合わせやすくなります。
      </p>
      <p>
        協会は、穴をあけて注入することについて、健全な木材にむやみに穴を開けるわけではなく、通常は木材の強度にほとんど影響はないと回答しています（
        <a href={faq(2693)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        また、壁に穿孔して吹き付ける場合は、石綿（アスベスト）が含まれていないかの事前調査を行うと仕様書に定められています（解説9：2023年10月1日着工の工事から有資格者による事前調査が義務化）。
      </p>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「防除施工標準仕様書」令和8年10月版（Ⅱ 既存建築物しろあり防除処理標準仕様書 4・5、解説7・9）・「シロアリQ&amp;A」（いずれも2026年12月7日確認）
      </p>

      <h2>補修・部材交換と薬剤処理の関係（協会の回答）</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>相談の内容</th><th>協会の回答</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>玄関のカマチの被害。業者は穴をあけて注入、大工は床を切り取って散布と言う</td>
              <td>どちらの方法でもきちんと薬剤処理をすれば駆除できる。違いは補修の程度と仕上がりの具合（<a href={faq(2686)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
            </tr>
            <tr>
              <td>被害箇所に散布しただけで注入しなかった</td>
              <td>一般的には穿孔して注入する場合が多いが、現場の状況により施工者の判断で行う（<a href={faq(2691)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
            </tr>
            <tr>
              <td>室内の柱に穴をあけないでほしいと頼んだら保証できないと言われた</td>
              <td>床下だけだと駆除が不完全になる可能性がある（<a href={faq(2694)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
            </tr>
            <tr>
              <td>駆除の1年後に被害部材を交換する</td>
              <td>施工した業者に相談。通常は交換部分に再度施工が必要。無断でリフォームすると保証が無効になる場合がある（<a href={faq(2692)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
            </tr>
            <tr>
              <td>蟻道が2か所。一部だけの施工ではだめか</td>
              <td>部分的な施工では建物全体を確実に防除することはできない（<a href={faq(2687)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
            </tr>
            <tr>
              <td>リフォーム中にシロアリが見つかった</td>
              <td>被害部分を交換する場合は交換後のほうが二度手間にならない。リフォーム後に施工できない部分ができる場合は先に行う。リフォーム業者とシロアリ業者の立ち会いで打ち合わせを（<a href={faq(2684)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        柱を交換・補強するかどうかは、被害の範囲と構造上の役割によって変わります。協会の回答からは、
        <strong>部材の交換と薬剤処理の順番</strong>、<strong>交換した部分への再処理</strong>、<strong>保証との関係</strong>を、シロアリ業者と工事をする業者の双方に確認しておくことが大切だと分かります。
        リフォームと防除処理の時期は<Link href="/articles/shiroari-chikunensu-meyasu/">築年数別のシロアリ対策</Link>で、
        保証の範囲は<Link href="/articles/shiroari-hosho-naiyou/">シロアリ駆除の「5年保証」は何を保証するのか</Link>でご説明しています。
      </p>
      <p>
        柱の被害に気づくサインは<Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>で、
        費用の確認のしかたは<Link href="/articles/shiroari-kuchu-hiyou/">シロアリ駆除費用の相場</Link>でご説明しています。
        補修工事の費用は被害の範囲と工事内容で大きく異なるため、本記事では金額を掲載していません。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
