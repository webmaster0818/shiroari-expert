import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-hinoki")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-hinoki/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const HYOUKA = "https://www.mlit.go.jp/jutakukentiku/house/content/001753323.pdf";
const JAS0600 = "https://www.maff.go.jp/j/jas/jas_standard/attach/pdf/index-495.pdf";
const TOKUSHIMA = "https://www.pref.tokushima.lg.jp/file/attachment/431187.pdf";

const faqs: FaqItem[] = [
  {
    question: "ヒノキの家ならシロアリ対策はいりませんか？",
    answer:
      "日本しろあり対策協会は、ヒバ・コウヤマキ・ヒノキ・スギなどの芯材は比較的シロアリに強いものの、全く食べないわけではないので注意するよう回答しています。また、協会の防除施工標準仕様書は、防除処理を行った建物について5年を目途に再処理を行うと定めています。樹種だけで判断せず、点検と防蟻処理を前提にご検討ください。",
  },
  {
    question: "ヒノキの土台なら防蟻処理をしなくてもよいのですか？",
    answer:
      "住宅性能表示制度の評価方法基準（劣化対策等級3・木造）は、土台について、K3相当以上の防腐・防蟻処理を施すことのほか、ヒノキ・ヒバなどの耐久性区分D1の樹種の製材等を用いることを選択肢の一つとしています（いずれも土台に接する外壁の下端に水切りを設けることが条件）。これは住宅性能表示の等級の基準であり、シロアリが付かないことを保証するものではありません。床下の地盤の防蟻措置など、他の項目の基準も別に定められています。",
  },
  {
    question: "スギはシロアリに弱いのですか？",
    answer:
      "協会は、スギの芯材もヒバ・ヒノキなどと並んで比較的シロアリに強いと回答しています。徳島県立工業技術センターと京都大学の試験では、スギ心材とヒノキ心材の食害はともに痕跡程度でした。一方、スギ辺材（外側の白っぽい部分）は平均被害度2.2・質量減少率9.7％で、心材より食害を受けていました。",
  },
  {
    question: "ウッドデッキに南洋材を使えばシロアリはつきませんか？",
    answer:
      "協会は、南洋材はシロアリがつきにくいとされているものの全くつかないわけではなく、10年以上の耐久性を求めるのであれば適切なメンテナンスが必要と回答しています。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-07" updatedAt="2026-12-07">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリに喰われにくい木材についての質問に対し、日本しろあり対策協会は
        <strong>「国産材ではヒバ、コウヤマキ、ヒノキ、スギなどの芯材は比較的シロアリに強いですが、全く食べないわけではありませんのでご注意下さい」</strong>と回答しています（
        <a href={faq(2661)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        ヒノキは比較的強い樹種ですが、それは丸太の中心側の<strong>心材（芯材）</strong>についての説明です。
        本記事では、住宅の基準でヒノキがどう扱われているか、試験でどの程度食べられたかを、国・農林水産省・研究機関の資料でご説明します。
      </p>

      <h2>住宅の基準でのヒノキの扱い</h2>
      <p>
        住宅性能表示制度の評価方法基準（平成13年国土交通省告示第1347号・最終改正 令和6年国土交通省告示第1000号）は、
        木造住宅の劣化対策等級3の基準として、土台が次のいずれかに当てはまり、かつ土台に接する外壁の下端に水切りが設けられていることを定めています。
      </p>
      <ul>
        <li>土台にK3相当以上の防腐・防蟻処理が施されていること（北海道・青森県はK2以上の防腐処理）</li>
        <li>
          心材の耐久性区分D1の樹種のうち、<strong>ヒノキ、ヒバ、ベイヒ、ベイスギ、ケヤキ、クリ、ベイヒバ、タイワンヒノキ、ウェスタンレッドシーダー</strong>その他これらと同等の耐久性を有するものに区分される製材、またはこれらにより構成される集成材等が用いられていること
        </li>
        <li>これらと同等の劣化の軽減に有効な措置が講じられていることが確かめられたもの</li>
      </ul>
      <p>
        つまりこの基準では、ヒノキの土台は、薬剤による防腐・防蟻処理に代わる方法の一つとして挙げられています。
        ただし同じ基準は、床下の地盤（基礎の内周部・つか石の周囲）について、べた基礎などのコンクリートで覆うか有効な土壌処理を施すことを別に求めています（北海道・東北6県・新潟県・富山県・石川県・福井県を除く）。
        樹種を選べばほかの対策が不要になるわけではありません。
      </p>

      <h2>「耐久性区分D1」に入る樹種と、各資料の比較</h2>
      <p>
        日本農林規格（JAS）は、心材の耐久性によって樹種を区分しています。
        枠組壁工法構造用製材のJAS（JAS 0600:2025）は、心材の耐久性区分D1の樹種を、ウェスタンラーチ、ウェスタンレッドシーダー、カラマツ、サイプレスパイン、スギ、ダグラスファー、ダフリカカラマツ、タマラック、パシフィックコーストイエローシーダー、ヒノキ及びベイヒとしています。
        資料ごとに挙げられている樹種を当サイトで並べると、次のとおりです。
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>樹種</th>
              <th>協会Q&amp;A（芯材が比較的強い）</th>
              <th>評価方法基準（等級3の土台）</th>
              <th>JAS 0600 のD1樹種</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>ヒノキ</td><td>○</td><td>○</td><td>○</td></tr>
            <tr><td>ヒバ</td><td>○</td><td>○</td><td>記載なし</td></tr>
            <tr><td>スギ</td><td>○</td><td>記載なし</td><td>○</td></tr>
            <tr><td>コウヤマキ</td><td>○</td><td>記載なし</td><td>記載なし</td></tr>
            <tr><td>ベイヒ</td><td>記載なし</td><td>○</td><td>○</td></tr>
            <tr><td>ウェスタンレッドシーダー</td><td>記載なし</td><td>○</td><td>○</td></tr>
            <tr><td>カラマツ</td><td>記載なし</td><td>記載なし</td><td>○</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：
        <a href={faq(2661)} target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A</a>、
        <a href={HYOUKA} target="_blank" rel="noopener noreferrer">国土交通省「評価方法基準」（PDF）</a> 第5の3-1(3)イ①b、
        <a href={JAS0600} target="_blank" rel="noopener noreferrer">農林水産省「枠組壁工法構造用製材及び枠組壁工法構造用たて継ぎ材」JAS 0600:2025（PDF）</a> 表の注a)（いずれも2026年12月7日確認）。
        「記載なし」はその資料に樹種名が挙がっていないという意味で、弱いという意味ではありません。JAS 0600 は枠組壁工法用の製材の規格です。
      </p>
      <p>
        ヒノキはどの資料でも名前が挙がる一方、スギはJASのD1樹種で協会も「比較的強い」に含めていますが、評価方法基準の土台の列挙には入っていません。
        土台の樹種を選ぶ際は、どの基準で何が求められているかを設計者・施工者にご確認ください。
      </p>

      <h2>試験ではどの程度食べられたか</h2>
      <p>
        徳島県立工業技術センターと京都大学木質科学研究所は、土台に使われる木材の試験体（100mm角・長さ100mm、各10体）を、
        京都大学で飼育しているイエシロアリのコロニー内に3か月置き、食害の程度を比べています。
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>試験体</th><th>平均被害度（3か月）</th><th>平均質量減少率（3か月後）</th></tr>
          </thead>
          <tbody>
            <tr><td>ヒノキ心材</td><td>0.2</td><td>−0.4％</td></tr>
            <tr><td>スギ心材</td><td>0.1</td><td>−1.8％</td></tr>
            <tr><td>スギ辺材</td><td>2.2</td><td>9.7％</td></tr>
            <tr><td>ベイマツ心材</td><td>2.1</td><td>9.9％</td></tr>
            <tr><td>ベイツガ心材</td><td>3.6</td><td>38.9％</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：
        <a href={TOKUSHIMA} target="_blank" rel="noopener noreferrer">
          徳島県立工業技術センター・京都大学木質科学研究所「徳島すぎ土台角の耐蟻性評価―イエシロアリによる選択食害試験―」（PDF）
        </a>
        （2026年12月7日確認）。質量減少率がマイナスなのは、イエシロアリの蟻道形成物質で重量が増えたためと同資料は説明しています。
      </p>
      <p>
        この試験では、ヒノキ心材の食害は「痕跡程度」で、全く被害の見られない試験体は10体中6体でした。
        一方で、3か月後に被害度1の試験体が2体あり、ヒノキ心材でもまったく食べられないわけではないことが分かります。
        同じ資料は、木材の耐蟻性による分類は試験法やシロアリの種類によって順位が変動しやすく、一般的な分類は困難とされているとも述べています。
      </p>

      <h2>ヒノキを使う場合に確認したいこと</h2>
      <ul>
        <li>
          <strong>心材か辺材か</strong>：協会の回答も試験の結果も、比較的強いのは心材（芯材）です。辺材を含む材は、心材と同じようには考えられません。
        </li>
        <li>
          <strong>防腐・防蟻の措置</strong>：建築基準法施行令第49条第2項は、構造耐力上主要な柱・筋かい・土台のうち地面から1m以内の部分に有効な防腐措置を講じ、必要に応じてしろありなどの虫による害を防ぐ措置を講じるよう定めています。
          新築時の処理と再処理の時期は<Link href="/articles/shiroari-chikunensu-meyasu/">築年数別のシロアリ対策</Link>でご説明しています。
        </li>
        <li>
          <strong>湿気</strong>：協会は、ヤマトシロアリは日当たりの悪い、湿気の多い場所に多く見られると説明しています（
          <a href={faq(2277)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。樹種にかかわらず、床下の換気や水漏れの確認は欠かせません。
        </li>
      </ul>
      <p>
        木材に使うホウ酸系の薬剤は<Link href="/articles/shiroari-housan/">シロアリ対策のホウ酸</Link>で、
        協会が認定している防除薬剤は<Link href="/articles/shiroari-yakuzai/">シロアリ駆除の薬剤</Link>でご説明しています。
        ウッドデッキなど屋外の木材は<Link href="/articles/shiroari-niwaki/">庭木・ウッドデッキのシロアリ</Link>をご覧ください。
        シロアリが木材のセルロースを分解するしくみは<Link href="/articles/shiroari-cellulose/">シロアリはなぜ木を食べられる？</Link>でご説明しています。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
