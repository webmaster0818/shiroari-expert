import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-haneari-dokokara")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-haneari-dokokara/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const TOKYO = "https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari";
const KAWASAKI = "https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf";
const NAGOYA = "https://www.city.nagoya.jp/kenkofukushi/eisei/1015269/1034848/1015298/1034489/1015332.html";

const faqs: FaqItem[] = [
  {
    question: "羽アリが家の中に出ました。外から飛んできただけということはありますか？",
    answer:
      "外から入り込んだ可能性もありますが、東京都保健医療局は、シロアリ（羽アリ）の飛翔が見られた近くではシロアリによる被害がある可能性があると説明しています。川崎市は、群飛の時期に羽アリが飛び出す場所から巣を確認するよう案内しています。どこから出てきたかを記録し、専門業者に点検を依頼することをおすすめします。",
  },
  {
    question: "毎年5月ごろに同じ場所から羽アリが出ます。",
    answer:
      "日本しろあり対策協会は、毎年5月ぐらいに羽アリが出るという相談に対し、シロアリの羽アリにほぼ間違いないので専門業者に見てもらうよう回答しています。",
  },
  {
    question: "玄関の前に羽アリの死骸が数匹落ちていただけでも点検が必要ですか？",
    answer:
      "日本しろあり対策協会は、ゴールデンウィーク中に玄関の前にシロアリの羽アリの死骸が数匹落ちていたという相談に対し、念のためシロアリ業者に建物を点検してもらうよう回答しています。",
  },
  {
    question: "2階や天井近くから羽アリが出ることはありますか？",
    answer:
      "東京都保健医療局は、アメリカカンザイシロアリは地面から侵入するのではなく羽アリが住宅等へ直接入り込み、屋根裏や壁の中、家具などで繁殖すると説明しています。床下から離れた場所で羽アリや砂粒状の糞が見つかった場合は、この種類の可能性も含めて専門業者にご相談ください。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-07" updatedAt="2026-12-07">
      <FaqJsonLd items={faqs} />
      <p>
        日本しろあり対策協会は、ヤマトシロアリは日当たりの悪い、湿気の多い、割と暖かいところに多く見られ、
        <strong>台所、洗面所、トイレ、風呂場などに多い</strong>と説明しています（
        <a href={faq(2277)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        また東京都保健医療局は、<strong>シロアリ（羽アリ）の飛翔が見られた近くでは、シロアリによる被害がある可能性がある</strong>としています（
        <a href={TOKYO} target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>）。
        室内で羽アリを見つけた場合は、どこから出てきたかが巣や被害の場所を探す手がかりになります。
        本記事では、協会のQ&amp;Aと自治体の資料に書かれている場所を一つの表にまとめ、種類ごとの侵入のしかたと、出てきた場所で確認することをご説明します。
      </p>

      <h2>羽アリが出やすい場所（協会・自治体の資料の記載）</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>場所</th><th>資料に書かれていること</th><th>出典</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>台所・洗面所・トイレ・浴室</td>
              <td>ヤマトシロアリの被害が多い場所。換気の悪い床下では土台や床束などに被害が多く発生する</td>
              <td><a href={faq(2277)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a></td>
            </tr>
            <tr>
              <td>台所・洗面所・トイレ・浴室の床下、玄関まわり</td>
              <td>湿度が高く、風通しも悪く、水をよく使う場所が被害を受けやすい。洗面所に発生したヤマトシロアリの写真（4月）を掲載</td>
              <td><a href={KAWASAKI} target="_blank" rel="noopener noreferrer">川崎市（PDF）</a></td>
            </tr>
            <tr>
              <td>洗面所と廊下の隙間</td>
              <td>アパートの1階で、洗面所と廊下の隙間から羽アリが出てきたという相談</td>
              <td><a href={faq(2710)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a></td>
            </tr>
            <tr>
              <td>玄関の前・玄関ドア枠</td>
              <td>玄関の前に羽アリの死骸が数匹落ちていた相談（点検を勧める回答）、玄関ドア枠の柱下に穴があいていた相談（シロアリが疑われるとの回答）</td>
              <td>
                <a href={faq(2673)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>・
                <a href={faq(2664)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>
              </td>
            </tr>
            <tr>
              <td>窓ぎわ</td>
              <td>群飛後に落とした翅が落ちているか確認する</td>
              <td><a href={KAWASAKI} target="_blank" rel="noopener noreferrer">川崎市（PDF）</a></td>
            </tr>
            <tr>
              <td>屋根裏・壁の中・家具（アメリカカンザイシロアリ）</td>
              <td>羽アリが住宅等へ直接入り込み、屋根裏や壁の中、家具などで繁殖する。軒下や窓周辺に砂粒状の糞がないか点検する</td>
              <td><a href={TOKYO} target="_blank" rel="noopener noreferrer">東京都保健医療局</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「シロアリQ&amp;A」、川崎市「シロアリ」（PDF）、東京都保健医療局「シロアリ」（いずれも2026年12月7日確認）。表は当サイトが各資料の記載を場所ごとに並べたものです。
      </p>
      <p>
        協会の相談事例には、トイレの窓枠にシロアリが再発した例もあります（
        <a href={faq(2650)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        床下に近い水まわりだけでなく、窓枠や玄関の木部から出てくることもあるため、場所だけでシロアリかどうかを決めつけず、羽アリの形で判別してください。
        判別の方法は<Link href="/articles/hane-ari-mikiwake/">羽アリの見分け方</Link>でご説明しています。
      </p>

      <h2>種類によって「どこから入るか」が異なります</h2>
      <ul>
        <li>
          <strong>ヤマトシロアリ・イエシロアリ</strong>：協会は、シロアリは地中から蟻道をつくって建物へ侵入してくることが多いと説明しています（
          <a href={faq(1826)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
          コンクリートの割れ目を拡げたり、給排水管との隙間を通って建物内に侵入することもあります（
          <a href={faq(1809)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
          羽アリが室内に出たときは、床下や壁の中に通じる経路がある可能性があります。
        </li>
        <li>
          <strong>アメリカカンザイシロアリ</strong>：地面からではなく、羽アリが住宅等へ直接入り込みます（東京都保健医療局）。
          乾いた木材の中で生活するため、床下の処理だけでは解決しないことがあります。糞の見分け方は<Link href="/articles/shiroari-fun/">シロアリのふん</Link>をご覧ください。
        </li>
      </ul>
      <p>
        羽アリが出る時間帯も手がかりになります。名古屋市衛生研究所は、ヤマトシロアリの羽アリは4〜5月頃の昼間の無風高温の日に多く、
        イエシロアリの羽アリは6〜7月の夕方に多いと説明しています（
        <a href={NAGOYA} target="_blank" rel="noopener noreferrer">名古屋市「シロアリ類」</a>）。
        東京都保健医療局は、アメリカカンザイシロアリの羽アリは主に5〜9月の日中に飛翔するとしています。
        ベタ基礎の住宅での侵入経路は<Link href="/articles/shiroari-betakiso/">ベタ基礎でもシロアリは来る？</Link>でご説明しています。
      </p>

      <h2>羽アリが出てきた場所で確認すること</h2>
      <ol>
        <li>
          <strong>出てきた場所と日時を記録する</strong>：川崎市は、群飛の時期に羽アリが飛び出す場所から巣を確認するよう案内しています。
          床と壁の隙間、窓枠、点検口など、どこから出てきたかを写真に残してください。
        </li>
        <li>
          <strong>落ちた翅と死骸を確認する</strong>：川崎市は、窓ぎわに群飛後に落とした翅が落ちているかの確認を挙げています。
          死骸は袋などに入れて保管しておくと、業者に種類を確認してもらう際に役立ちます。
        </li>
        <li>
          <strong>周辺の木部と蟻道を確認する</strong>：協会は、建物の基礎や束石、土台などに蟻道がついていないか、
          木材をたたくと空洞音がしないかを手がかりに挙げています（<a href={faq(1826)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        </li>
        <li>
          <strong>専門業者に点検を依頼する</strong>：協会は、毎年5月ぐらいに羽アリが出る場合はシロアリの羽アリにほぼ間違いないので専門業者に見てもらうよう回答しています（
          <a href={faq(2665)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        </li>
      </ol>
      <p>
        浴室の敷居がやわらかくなっている場合について、協会は、水分で腐っているだけの場合とシロアリによる場合があり、現場を確認しないとわからないと回答しています（
        <a href={faq(2670)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        賃貸住宅で羽アリが出た場合の連絡先と費用負担は<Link href="/articles/shiroari-chintai/">賃貸住宅でシロアリが出たら</Link>で、
        被害のサインは<Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>でご説明しています。
      </p>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「シロアリQ&amp;A」、東京都保健医療局「シロアリ」、川崎市「シロアリ」（PDF）、名古屋市衛生研究所「シロアリ類」（いずれも2026年12月7日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
