import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-gairaishu")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-gairaishu/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const NIES = "https://www.nies.go.jp/biodiversity/invasive/DB/detail/60190.html";
const NIES_LIST = "https://www.nies.go.jp/biodiversity/invasive/DB/toc6_insects.html";
const ENV_LIST = "https://www.env.go.jp/nature/intro/2outline/list.html";
const TOKYO = "https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari";
const NAKANO = "https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/pet-eisei/pet-doubutsu/shiroari.html";

const faqs: FaqItem[] = [
  {
    question: "イエシロアリは外来種ですか？",
    answer:
      "国立環境研究所の侵入生物データベースは、イエシロアリを「日本の外来生物」の昆虫類に掲載し、自然分布を大陸中国・香港としています。小笠原諸島への侵入は1955年頃とされています。",
  },
  {
    question: "アメリカカンザイシロアリはどこから入ってくるのですか？",
    answer:
      "東京都は、アメリカカンザイシロアリは地面から侵入するのではなく、羽アリが住宅等へ直接入り込み、屋根裏や壁の中、家具などで繁殖すると説明しています。予防として、中古家具や輸入木材製品を搬入する際の注意も挙げています。",
  },
  {
    question: "外来種のシロアリは特定外来生物に指定されていますか？",
    answer:
      "環境省の「特定外来生物等一覧」（2026年12月8日確認）に、シロアリ類の掲載は確認できませんでした。国立環境研究所のデータベースには、イエシロアリについて小笠原村母島への持ち込みを禁止する条例と、植物防疫法の扱いが記載されています。",
  },
  {
    question: "アメリカカンザイシロアリの駆除はどこに頼めばよいですか？",
    answer:
      "中野区は、外来種であるアメリカカンザイシロアリには対応していない業者もあると案内しています。依頼する前に、アメリカカンザイシロアリの駆除に対応しているかを業者にご確認ください。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-08" updatedAt="2026-12-08">
      <FaqJsonLd items={faqs} />
      <p>
        日本しろあり対策協会によると、日本には現在22種のシロアリが生息しており、建築物を加害するのは主に<strong>ヤマトシロアリとイエシロアリ</strong>です。
        そのほか、最近は乾材シロアリの仲間である<strong>アメリカカンザイシロアリとダイコクシロアリ</strong>の被害が増えているとしています（
        <a href={faq(1813)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        このうちイエシロアリは、国立環境研究所の侵入生物データベースで<strong>自然分布が大陸中国・香港の外来生物</strong>として掲載されています（
        <a href={NIES} target="_blank" rel="noopener noreferrer">国立環境研究所</a>）。
        アメリカカンザイシロアリは、東京都が<strong>外来種のシロアリ</strong>と説明しています（
        <a href={TOKYO} target="_blank" rel="noopener noreferrer">東京都保健医療局</a>）。
        本記事では、外来種とされるシロアリの原産・侵入経路・国内の分布を、公的資料の記載から整理します。
      </p>

      <h2>外来種とされるシロアリの比較</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>項目</th><th>イエシロアリ</th><th>アメリカカンザイシロアリ</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>外来種としての記載</td>
              <td>国立環境研究所 侵入生物データベース「日本の外来生物」（昆虫類）に掲載</td>
              <td>東京都・中野区が「外来種」と記載</td>
            </tr>
            <tr>
              <td>原産・移入元</td>
              <td>自然分布は大陸中国・香港。小笠原の個体群は北米南部（フロリダ？）からの導入と考えられている</td>
              <td>公的資料で原産地の記載は確認できませんでした</td>
            </tr>
            <tr>
              <td>侵入経路</td>
              <td>各種木材、マルチ（根覆い）、鉢植えなどに混入。木製ボートへの混入による分布拡大の報告も</td>
              <td>羽アリが住宅等へ直接入り込む（東京都）。木材や荷物などとともに運ばれ、生息圏を広めるおそれ（中野区）</td>
            </tr>
            <tr>
              <td>国内の分布</td>
              <td>本州の太平洋岸地域（南関東〜中国地方）、四国、九州、琉球列島、伊豆諸島、小笠原諸島（父島）</td>
              <td>日本の半数以上の都道府県で見つかっている（中野区）。都内でも一部の区域で発生を確認（東京都）</td>
            </tr>
            <tr>
              <td>巣と加害</td>
              <td>地中性で湿気のある環境を好む。新材や乾いた材も加害し、建材・家具・文化財・書籍などを食害</td>
              <td>乾燥した木材の内部に巣を作る。屋根裏・壁の中・家具などで繁殖し、砂粒状の糞を排出</td>
            </tr>
            <tr>
              <td>羽アリの時期</td>
              <td>6〜7月に群飛行動</td>
              <td>主に5〜9月の日中に飛翔（東京都）</td>
            </tr>
            <tr>
              <td>法的な扱い</td>
              <td>小笠原村母島への持ち込み禁止などを定めた条例あり。ミゾガシラシロアリ科は植物防疫法の検疫有害動物だが、イエシロアリは除外</td>
              <td>公的資料で法的な扱いの記載は確認できませんでした</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：国立研究開発法人国立環境研究所「侵入生物データベース イエシロアリ」、東京都保健医療局「シロアリ」（2026年9月10日更新）、中野区「シロアリについて」、
        公益社団法人日本しろあり対策協会「シロアリQ&amp;A」（いずれも2026年12月8日確認）。表は当サイトが各資料の記載を項目ごとに並べたものです。
      </p>
      <p>
        国立環境研究所の侵入生物データベースの「昆虫類」の一覧（
        <a href={NIES_LIST} target="_blank" rel="noopener noreferrer">一覧ページ</a>
        ）で、シロアリ目として掲載されているのはイエシロアリのみでした（2026年12月8日確認）。
        また、環境省の「特定外来生物等一覧」（
        <a href={ENV_LIST} target="_blank" rel="noopener noreferrer">環境省</a>
        ）にシロアリ類の掲載は確認できませんでした。
        外来種であっても、外来生物法による規制の対象かどうかは種ごとに異なります。
      </p>

      <h2>アメリカカンザイシロアリについて自治体が案内していること</h2>
      <ul>
        <li>
          <strong>被害のサイン</strong>：軒先や窓の近く、床の周辺などに砂粒のような小さな粒が落ちている場合は注意が必要（東京都）。
          糞の排出口から落下した糞が山積みになることがある（東京都）。
        </li>
        <li>
          <strong>駆除が難しい理由</strong>：木材の内部に巣を作るため被害箇所の特定が難しく、壁の中や屋根裏など目に見えない場所で被害が広がる（東京都）。
        </li>
        <li>
          <strong>予防</strong>：軒下や窓周辺に砂粒状の糞がないかを定期的に点検する。中古家具や輸入木材製品を搬入する際は注意する（東京都）。
        </li>
        <li>
          <strong>業者選び</strong>：外来種であるアメリカカンザイシロアリには対応していない業者もある（
          <a href={NAKANO} target="_blank" rel="noopener noreferrer">中野区</a>）。
        </li>
      </ul>
      <p>
        協会は、乾材シロアリは特別な巣や蟻道を作らず、乾燥した木材中に坑道をうがって小集団で生活し、ピアノ・たんす・机などの家具類も食害すると説明しています（
        <a href={faq(1787)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        糞の形の見分け方は<Link href="/articles/shiroari-fun/">シロアリのふん</Link>で、
        種類ごとの分布と特徴は<Link href="/articles/shiroari-shurui-bunpu/">シロアリの種類と分布</Link>でご説明しています。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
