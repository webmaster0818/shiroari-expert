import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-fun")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-fun/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const TOKYO = "https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari";
const NAKANO = "https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/pet-eisei/pet-doubutsu/shiroari.html";
const SAITAMA = "https://www.city.saitama.lg.jp/sciencenavi/kenkou/003/p076262.html";

const faqs: FaqItem[] = [
  {
    question: "シロアリのふんはどんな見た目ですか？",
    answer:
      "目に見える粒状のふんを出すのは、乾いた木材に住む乾材シロアリ（アメリカカンザイシロアリなど）です。日本しろあり対策協会は、被害材の食害孔から乾いた砂粒状の糞を排出するのが特徴と説明しています。中野区は「顆粒状」のフンの写真を掲載しています。",
  },
  {
    question: "ヤマトシロアリやイエシロアリのふんは見つかりますか？",
    answer:
      "協会・自治体の資料では、粒状のふんはサインとして挙げられていません。協会とさいたま市の説明によると、地中から侵入するシロアリは排出物（排泄物）を土砂などと練り合わせて、蟻道や木材のすき間に詰める蟻土の材料にしています。床下では、ふんよりも蟻道や蟻土が手がかりになります。",
  },
  {
    question: "砂粒状のふんを掃除すれば問題ありませんか？",
    answer:
      "掃除しても木材の中のシロアリは残ります。東京都は、アメリカカンザイシロアリは木材の内部に巣をつくるため被害箇所の特定が難しく、個人での対策は困難なので専門の業者への依頼を勧めています。掃除の前に、落ちている場所と量を写真で記録しておくと業者に状況を伝えやすくなります。",
  },
  {
    question: "どの業者でもアメリカカンザイシロアリに対応していますか？",
    answer:
      "対応していない業者もあります。中野区は、外来種であるアメリカカンザイシロアリには対応していない業者もあると注意を呼びかけています。問い合わせの際に、砂粒状のふんが見つかったことと、対応の可否を確認してください。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-07" updatedAt="2026-12-07">
      <FaqJsonLd items={faqs} />
      <p>
        家具の下や窓・軒下に<strong>乾いた砂粒状のふん</strong>が落ちている場合は、乾いた木材の中に住むアメリカカンザイシロアリなど「乾材シロアリ」の被害が疑われます。
        一方、日本の住宅で被害の多いヤマトシロアリ・イエシロアリは、排出物を蟻道や蟻土の材料にしており、協会・自治体の資料では粒状のふんではなく蟻道・蟻土などが発見の手がかりとして挙げられています。
        本記事では、シロアリの種類によるふんの違いと、見つけたときの対応を、日本しろあり対策協会・東京都・特別区・自治体の資料にもとづいてご説明します。
      </p>

      <h2>種類によるふんの違い</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>種類</th><th>ふん（排出物）の出し方</th><th>見つかりやすい場所・サイン</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>乾材シロアリ（アメリカカンザイシロアリなど）</td>
              <td>被害材の食害孔から、乾いた砂粒状の糞を排出する</td>
              <td>軒先・窓の近く・床の周辺。糞の排出口から落ちた糞が山積みになることがある</td>
            </tr>
            <tr>
              <td>ヤマトシロアリ・イエシロアリ</td>
              <td>排泄物を土砂や食害片と練り合わせ、蟻道や蟻土に使う</td>
              <td>基礎や束石・土台の蟻道、木材の割れ目や継ぎ目に詰められた蟻土</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        ※協会
        <a href={faq(1787)} target="_blank" rel="noopener noreferrer">Q&amp;A「乾材シロアリ」</a>・
        <a href={faq(1826)} target="_blank" rel="noopener noreferrer">Q&amp;A「シロアリ発見法」</a>、
        <a href={TOKYO} target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>、
        <a href={SAITAMA} target="_blank" rel="noopener noreferrer">さいたま市</a>
        の記載を当サイトが一つの表に整理したものです（2026年12月7日確認）。
      </p>

      <h2>砂粒状のふん：アメリカカンザイシロアリのサイン</h2>
      <p>
        日本しろあり対策協会は、乾材シロアリを、特別な巣や蟻道をつくらず乾燥した木材の中に坑道を掘って小集団で生活し、生活に特別に水を必要としないシロアリと説明しています。
        建物の乾いた木材のほか、ピアノ・ステレオ・たんす・鏡台・机などの家具類も食害し、被害材の食害孔から乾いた砂粒状の糞を排出するのが特徴です（
        <a href={faq(1787)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        協会は「乾材から乾燥した砂粒状の糞が排出されている場合は乾材シロアリの被害」としています（
        <a href={faq(1826)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
      </p>
      <p>東京都保健医療局は、アメリカカンザイシロアリについて次のように案内しています（<a href={TOKYO} target="_blank" rel="noopener noreferrer">東京都「シロアリ」</a>）。</p>
      <ul>
        <li>地面から侵入するのではなく、羽アリが住宅に直接入り込み、屋根裏や壁の中、家具などで繁殖する</li>
        <li>軒先や窓の近く、床の周辺に砂粒のような小さな粒が落ちている場合は注意が必要</li>
        <li>予防には、軒下や窓周辺に砂粒状の糞がないかを定期的に点検することが重要。中古家具や輸入木材製品を搬入する際も注意する</li>
        <li>羽アリは主に5〜9月の日中に飛ぶ。都内でも一部の区域で発生が確認されている</li>
      </ul>
      <p>
        中野区は、アメリカカンザイシロアリは現在までに日本の半数以上の都道府県で見つかっており、木材や荷物とともに運ばれて生息域を広げるおそれがあると説明しています（
        <a href={NAKANO} target="_blank" rel="noopener noreferrer">中野区「シロアリについて」</a>）。
        確認されている地域は<Link href="/articles/shiroari-shurui-bunpu/">シロアリの種類と分布</Link>でもご紹介しています。
      </p>

      <h2>ヤマトシロアリ・イエシロアリは「ふん」より蟻道・蟻土を探す</h2>
      <p>
        協会によると、シロアリは風や光を嫌い、適当な湿度を保つために、木材の割れ目や継ぎ目に排出物や土砂（蟻土）を詰めたり盛り上げたりします。
        また、地中から蟻道をつくって建物へ侵入してくることが多いため、基礎や束石、土台に蟻道がついていないかを時々確かめるよう勧めています（
        <a href={faq(1826)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        さいたま市も、蟻道はシロアリの排泄物や土砂、食害片などを練り合わせてつくったトンネルであると説明しています（
        <a href={SAITAMA} target="_blank" rel="noopener noreferrer">さいたま市</a>）。
      </p>
      <p>
        床下で粒状のふんが見当たらないことは、ヤマトシロアリ・イエシロアリがいないことを意味しません。
        蟻道・空洞音・羽アリなどのサインは<Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>でご確認ください。
        小さな穴のまわりにきな粉のような細かい木の粉が出ている場合は、キクイムシ類の可能性もあります。違いは<Link href="/articles/shiroari-kikuimushi/">キクイムシとシロアリの違い</Link>でご説明しています。
      </p>

      <h2>ふんを見つけたときの対応</h2>
      <ol>
        <li><strong>場所と量を記録する</strong>：家具の下、窓枠、軒下、天井近くなど、落ちていた場所と量を写真に残します。掃除してもシロアリは木材の中に残るためです。</li>
        <li><strong>落ちている真上の木材・家具を確認する</strong>：協会の説明では、糞は被害材の食害孔から排出されます。</li>
        <li><strong>アメリカカンザイシロアリに対応できる業者に相談する</strong>：中野区は、対応していない業者もあると案内しています。床下の土壌処理だけでは解決しないことがあるため、見積もりの段階で対象範囲（小屋裏・壁内・家具）をご確認ください。</li>
      </ol>
      <p>
        業者の比べ方は<Link href="/articles/shiroari-gyousha-erabikata/">シロアリ駆除業者の選び方</Link>、
        見積もりの取り方は<Link href="/articles/shiroari-aimitsumori/">相見積もりの取り方</Link>でご説明しています。
      </p>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「シロアリQ&amp;A」、東京都保健医療局「シロアリ」、中野区「シロアリについて」、さいたま市（いずれも2026年12月7日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
