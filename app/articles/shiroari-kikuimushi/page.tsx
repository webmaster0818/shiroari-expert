import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-kikuimushi")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-kikuimushi/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const SAPPORO = "https://www.city.sapporo.jp/hokenjo/f3seikatu/f80mushi/2_juukyo/kikuimusi.html";
const NAGOYA = "https://www.city.nagoya.jp/kenkofukushi/eisei/1015269/1034848/1015298/1034489/1034405/1015360.html";
const TOKYO_HIRATA = "https://www.hokeniryo.metro.tokyo.lg.jp/documents/d/hokeniryo/35hiratakikuimusi";
const NILIM = "https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0975pdf/ks097520.pdf";

const faqs: FaqItem[] = [
  {
    question: "床や家具の小さな穴から粉が出ています。シロアリですか？",
    answer:
      "穴のまわりに「きな粉のような」細かい木の粉がこぼれている場合、札幌市・東京都はヒラタキクイムシなどのキクイムシ類の被害を疑うよう説明しています。一方、乾いた砂粒状の粒が出ている場合は、日本しろあり対策協会がアメリカカンザイシロアリなど乾材シロアリの被害としています。見た目で判断しにくいときは、業者に現物を見てもらうことをおすすめします。",
  },
  {
    question: "キクイムシはシロアリのように家を食べ広げますか？",
    answer:
      "国土技術政策総合研究所の資料によると、ヒラタキクイムシ類・シバンムシ類などの乾材害虫は乾燥した木材に産卵できるため、駆除が完全でなければ周辺で再発を繰り返します。名古屋市衛生研究所も、ヒラタキクイムシは何世代にもわたって同じ場所を食害し、放置すると修復できないほど被害が広がると説明しています。一方、原木のときに産卵されたカミキリムシ類などの生材害虫は、建築後に成虫が出てくることはあっても被害は広がらないとされています。",
  },
  {
    question: "キクイムシの被害は自分で対処できますか？",
    answer:
      "札幌市は、建材や家具を取り替えるのが難しい場合は穴の中の木粉を取り除いて市販のキクイムシ用殺虫剤を注入し、周りにも塗ること、被害が激しい場合は専門の駆除業者に相談することを挙げています。木材の表面にニスやラッカーなどを塗ると産卵防止になるとも説明しています。シロアリの可能性が残る場合は、市販剤で処理する前に業者へご相談ください。",
  },
  {
    question: "シロアリ業者はキクイムシも見てくれますか？",
    answer:
      "日本しろあり対策協会は、玄関ドア枠の柱の下に穴があいている事例について、シロアリ以外にも木材に穴をあける虫はいるものの状況からシロアリが疑われるとして、専門業者に見てもらうことをすすめています。キクイムシの駆除に対応しているかどうかは業者ごとに異なるため、問い合わせの際に穴と粉の状態を伝えてご確認ください。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-11" updatedAt="2026-12-11">
      <FaqJsonLd items={faqs} />
      <p>
        木材に小さな穴があき、<strong>きな粉のような細かい木の粉</strong>がこぼれている場合はヒラタキクイムシなどのキクイムシ類、
        <strong>蟻道（土のトンネル）や蟻土</strong>がある場合や、湿った土台・床束が食べられている場合はシロアリが疑われます。
        キクイムシ類は乾いた木材（ラワン材などの広葉樹材・家具・建具）を幼虫が内部から食べ、成虫が穴をあけて出てくるときに粉を出します。
        シロアリは地中から建物に入り、土台や床束などの建物の下部から食べ進むことが多い虫です。
        本記事では、日本しろあり対策協会・国土技術政策総合研究所・自治体（東京都・札幌市・名古屋市）の資料をもとに、両者の違いと見つけたときの対応を整理します。
      </p>

      <h2>キクイムシとシロアリの違い（一覧）</h2>
      <p>各機関の資料の記載を、当サイトで項目ごとに並べると次のとおりです。</p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>項目</th><th>ヒラタキクイムシ（キクイムシ類）</th><th>シロアリ（ヤマトシロアリ・イエシロアリ）</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>虫の分類</td>
              <td>甲虫（コウチュウ目ナガシンクイムシ科）。成虫は体長3〜8mm・赤褐色で細長く平たい</td>
              <td>シロアリ類。女王・王・働きアリ・兵アリなどの階級に分かれ、集団で暮らす（働きアリが全体の90〜95%）</td>
            </tr>
            <tr>
              <td>木を食べる段階</td>
              <td>幼虫だけが木材の内部を食べる</td>
              <td>働きアリが餌を集める（巣や蟻道もつくる）</td>
            </tr>
            <tr>
              <td>食べる木材</td>
              <td>乾いた木材。ラワン材が最も被害を受けやすく、ナラ・ケヤキ・カバ・キリなどの広葉樹材も</td>
              <td>主に建物下部の湿った木材（ヤマトシロアリ）。イエシロアリは水を運んで乾いた木材も加害</td>
            </tr>
            <tr>
              <td>見つかる場所</td>
              <td>建材・フローリング・家具・建具。家具や建具について室内に持ち込まれる場合が多い</td>
              <td>土台・床束・柱の下部、浴室・台所・洗面所・トイレなどの水まわり</td>
            </tr>
            <tr>
              <td>目に見えるサイン</td>
              <td>直径2mmほどの穴と、そのまわりのきな粉のような木の粉</td>
              <td>蟻道・蟻土、早材を食べ晩材を残す食痕、たたいたときの空洞音、羽アリの群飛</td>
            </tr>
            <tr>
              <td>出てくる時期</td>
              <td>成虫が木材から出てくるのは春から初夏（札幌市は4〜5月ごろ）</td>
              <td>羽アリの群飛はヤマトシロアリが4〜5月の昼間（沖縄は2月、東北・北海道は6月ごろ）、イエシロアリが6〜7月の夜</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：
        <a href={NAGOYA} target="_blank" rel="noopener noreferrer">名古屋市衛生研究所「ヒラタキクイムシ類」</a>、
        <a href={SAPPORO} target="_blank" rel="noopener noreferrer">札幌市「ヒラタキクイムシ」</a>、
        <a href={TOKYO_HIRATA} target="_blank" rel="noopener noreferrer">東京都保健医療局掲載資料「ヒラタキクイムシ」（PDF）</a>、
        <a href={faq(1816)} target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A 1816</a>・
        <a href={faq(1824)} target="_blank" rel="noopener noreferrer">1824</a>・
        <a href={faq(1826)} target="_blank" rel="noopener noreferrer">1826</a>・
        <a href={faq(2277)} target="_blank" rel="noopener noreferrer">2277</a>・
        <a href={faq(2278)} target="_blank" rel="noopener noreferrer">2278</a>
        （いずれも2026年12月11日確認）をもとに当サイトが整理
      </p>

      <h2>「キクイムシ」はひとつの虫の名前ではない</h2>
      <p>
        名古屋市衛生研究所は、木材を食べる虫を一般に「キクイムシ（木食い虫）」と呼ぶものの、分類上はキクイムシ科・ナガシンクイムシ科・シバンムシ科など多くの科の虫の総称であると説明しています。
        住宅の建材や家具で問題になるのは、乾いた木材を食べる<strong>ヒラタキクイムシ類</strong>です。
        同研究所は、ヒラタキクイムシのほか、ケヤキヒラタキクイムシ（ケヤキなどの広葉樹材）、アラゲヒラタキクイムシ（竹材・籐）、ケブトヒラタキクイムシ（南洋材）を挙げています（
        <a href={NAGOYA} target="_blank" rel="noopener noreferrer">名古屋市衛生研究所</a>）。
      </p>
      <p>
        国土技術政策総合研究所の資料は、木材の虫害を、伐ったばかりの含水率の高い木材を食べる<strong>生材害虫</strong>（カミキリムシ類・キクイムシ類・ナガキクイムシ類など）と、
        乾燥した木材を食べる<strong>乾材害虫</strong>（ヒラタキクイムシ類・シバンムシ類など）に分けています。
        生材害虫は乾いた木材に産卵できないため、建築後に成虫が出てくることはあっても被害は広がりません。
        乾材害虫は乾いた木材にも産卵できるため、駆除が完全でなければ周辺で再発を繰り返すとされています（
        <a href={NILIM} target="_blank" rel="noopener noreferrer">国総研資料第975号 第Ⅵ章 1.1</a>）。
      </p>

      <h2>粉・穴・土で見分ける</h2>
      <ul>
        <li>
          <strong>きな粉のような細かい木の粉</strong>：札幌市は、建材や家具の表面に穴があき、まわりにきな粉のような木材の粉がこぼれている場合はキクイムシの被害が疑われるとしています。
          成虫が直径2mmほどの穴をあけて出てくるときに大量の木粉が出ます（
          <a href={SAPPORO} target="_blank" rel="noopener noreferrer">札幌市</a>）。
        </li>
        <li>
          <strong>乾いた砂粒状の粒</strong>：日本しろあり対策協会は、乾いた木材から砂粒状の糞が出ている場合は乾材シロアリ（アメリカカンザイシロアリなど）の被害としています（
          <a href={faq(1826)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 1826</a>）。
          詳しくは<Link href="/articles/shiroari-fun/">シロアリのふん</Link>でご説明しています。
        </li>
        <li>
          <strong>土のトンネル・木の継ぎ目に詰まった土</strong>：ヤマトシロアリ・イエシロアリは地中から蟻道をつくって建物に入り、木材の割れ目や継ぎ目に排出物や土砂（蟻土）を詰めます（協会Q&amp;A 1826）。
          キクイムシ類の資料には、蟻道や蟻土の記載はありません。
        </li>
        <li>
          <strong>食べ跡の様子</strong>：協会は、シロアリは木材の軟らかい早材を好んで食べ、硬い晩材を食べ残すとしています。
          ヤマトシロアリの食べ跡は湿って汚く、イエシロアリの食べ跡は乾いてきれいだとも説明しています（
          <a href={faq(1824)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 1824</a>）。
        </li>
      </ul>
      <p>
        協会は、玄関ドア枠の柱の下に穴があいている事例について、シロアリ以外にも木材に穴をあける虫はいるものの、状況からシロアリが疑われるとして専門業者に見てもらうことをすすめています（
        <a href={faq(2664)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 2664</a>）。
        土台や柱の下部など、地面に近い場所の穴はシロアリを先に疑うのが協会の考え方です。
      </p>

      <h2>被害を受けやすい木材と時期</h2>
      <p>
        東京都保健医療局が掲載する資料は、最も被害を受けやすいのはラワン材で、ナラやキリなどの広葉樹材が被害を受けることもあり、比較的新しい家屋や家具で被害が多くみられるとしています。
        成虫は木材の表面に産卵し、幼虫が内部を食べ、春から初夏にかけて成虫が表面に穴をあけて出てくるときにきな粉のような粉がこぼれます（
        <a href={TOKYO_HIRATA} target="_blank" rel="noopener noreferrer">東京都保健医療局掲載資料</a>）。
        札幌市は、成虫が出てくる時期を4〜5月ごろとし、家具や建具について室内に持ち込まれる場合が多いと説明しています。
      </p>
      <p>
        シロアリの羽アリが飛ぶ時期は、協会によるとヤマトシロアリが4〜5月、イエシロアリが6〜7月です（
        <a href={faq(2278)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 2278</a>）。
        春に木の粉や虫を見つけた場合、時期だけではどちらか判断できません。粉の形と、見つかった場所で見分けることが大切です。
        シロアリの羽アリとクロアリなど他のアリとの見分け方は<Link href="/articles/hane-ari-mikiwake/">羽アリの見分け方</Link>をご覧ください。
      </p>

      <h2>見つけたときの対応</h2>
      <p>自治体・協会の資料に書かれている対応は次のとおりです。</p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>疑われる虫</th><th>資料に書かれている対応</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>キクイムシ類</td>
              <td>
                建材や家具を取り替える。難しい場合は穴の中の木粉を取り除き、市販のキクイムシ用殺虫剤を注入して周りにも塗る。ニスやラッカーの塗装で産卵を防ぐ。被害が激しい場合は専門の駆除業者に相談（札幌市）。
                塗料やニスが塗ってあれば普通は産卵できず、成虫は家庭用のスプレー式殺虫剤で駆除できる（東京都保健医療局掲載資料）
              </td>
            </tr>
            <tr>
              <td>シロアリ</td>
              <td>
                専門業者に見てもらう（協会Q&amp;A 2664）。業者が来るまで羽アリには殺虫剤をかけず、出てきた場所を控えて虫を袋などに保管し、業者に見せる（
                <a href={faq(2669)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 2669</a>）。
                木片を協会に送って鑑定してもらう場合は、木片だけでは判断できないこともあるため周囲の状況写真も添える（
                <a href={faq(2668)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 2668</a>）
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        シロアリの被害が疑われる場合の症状の確かめ方は<Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>、
        業者に点検を依頼するときの流れは<Link href="/articles/shiroari-yukashita-tenken/">シロアリの床下点検</Link>でご説明しています。
      </p>
      <p className="text-sm">
        出典：日本しろあり対策協会「シロアリQ&amp;A」1816・1824・1826・2277・2278・2664・2668・2669、国土技術政策総合研究所「国総研資料第975号 木造住宅の耐久性向上に関わる建物外皮の構造・仕様とその評価に関する研究」第Ⅵ章（2017年）、
        名古屋市衛生研究所「ヒラタキクイムシ類」（2025年10月17日更新）、札幌市「ヒラタキクイムシ」（2022年12月22日更新）、東京都保健医療局掲載資料「ヒラタキクイムシ」（いずれも2026年12月11日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
