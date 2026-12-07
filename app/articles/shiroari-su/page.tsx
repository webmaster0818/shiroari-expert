import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-su")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-su/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const AKITA = "https://www.city.akita.lg.jp/kurashi/kenko/1005367/1013033/1009997/1005527.html";
const NAGOYA = "https://www.city.nagoya.jp/kenkofukushi/eisei/1015269/1034848/1015298/1034489/1015332.html";
const NAKANO = "https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/pet-eisei/pet-doubutsu/shiroari.html";
const TOKYO = "https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari";
const KAWASAKI = "https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf";

const faqs: FaqItem[] = [
  {
    question: "ヤマトシロアリの巣はどんな形をしていますか？",
    answer:
      "日本しろあり対策協会と中野区は、ヤマトシロアリは特別に加工した塊状の巣はつくらず、加害している箇所が巣をかねていると説明しています。秋田市は、加害した木材そのものが巣となり、生息条件が悪くなると他の場所に移動するとしています。",
  },
  {
    question: "シロアリの巣はどこにありますか？",
    answer:
      "種類によって異なります。ヤマトシロアリは地中や地面近くの湿った木材の中（秋田市）、床下が土の地面になっている通気性の悪い床下など（東京都）に、イエシロアリは建物や土中に塊状の大きな巣をつくります（協会）。アメリカカンザイシロアリは乾燥した木材の内部に巣をつくります（東京都）。",
  },
  {
    question: "巣を見つけて取り除けば、シロアリはいなくなりますか？",
    answer:
      "そうとは限りません。ヤマトシロアリは加害箇所が巣をかねて移動し、イエシロアリは被害建物からかなり離れた場所に巣があることもあります（協会・名古屋市衛生研究所）。協会は、部分的な施工では建物全体を確実に防除することはできないと回答しています。専門業者に建物全体を見てもらうことをおすすめします。",
  },
  {
    question: "庭や隣の家にシロアリの巣があると、自宅にも来ますか？",
    answer:
      "協会は、隣の家から自宅に移ることがあるかという質問に対し、「ないとはいえませんが、そもそもシロアリはどこにでもいますし、巣もたくさんあります」と回答し、5年ごとの予防工事をすすめています。また、シロアリは地中から蟻道をつくって建物へ侵入してくることが多いため、基礎や束石、土台に蟻道がついていないかを時々確かめるよう案内しています。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-07" updatedAt="2026-12-07">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリの巣は、<strong>種類によって形も場所も大きく異なります</strong>。
        住宅で多いヤマトシロアリは決まった形の巣をつくらず、食べている木材そのものが巣になります。
        一方、イエシロアリは建物や土中に塊状の大きな巣をつくり、数十万匹、大きいものでは100万匹に達します。
        本記事では、種類ごとの巣の違いと巣ができる流れ、巣を見つける手がかりを、日本しろあり対策協会と自治体の資料にもとづいてご説明します。
      </p>

      <h2>種類別に見るシロアリの巣</h2>
      <p>
        協会・自治体の説明を、巣の形・場所・集団の大きさの項目でそろえると、次のとおりです。
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>種類</th><th>巣の形</th><th>巣の場所</th><th>集団の大きさ</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>ヤマトシロアリ</td>
              <td>特別に加工した塊状の巣はつくらず、加害箇所が巣をかねる（協会・中野区）</td>
              <td>地中や地面近くの湿った木材の中（秋田市）。床下が土の地面になっている木造家屋など、通気性の悪い床下（東京都）</td>
              <td>1つのコロニーで1〜3万程度（秋田市）</td>
            </tr>
            <tr>
              <td>イエシロアリ</td>
              <td>建物や土中に塊状の大きな巣をつくる（協会・中野区）</td>
              <td>建物や土中。長い蟻道で移動できるため、被害建物からかなり離れた場所に巣があることもある（名古屋市衛生研究所）</td>
              <td>普通数十万匹、大きいものでは100万匹（協会）</td>
            </tr>
            <tr>
              <td>アメリカカンザイシロアリ</td>
              <td>乾燥した木材の内部に巣をつくる（東京都）</td>
              <td>屋根裏や壁の中、家具など（東京都）</td>
              <td>当サイトでは公的機関の数値を確認できていません</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：
        <a href={faq(1824)} target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A</a>・
        <a href={AKITA} target="_blank" rel="noopener noreferrer">秋田市「衛生害虫（シロアリ）」</a>・
        <a href={NAKANO} target="_blank" rel="noopener noreferrer">中野区「シロアリについて」</a>・
        <a href={TOKYO} target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・
        <a href={NAGOYA} target="_blank" rel="noopener noreferrer">名古屋市衛生研究所「シロアリ類」</a>
        （いずれも2026年12月7日確認）をもとに当サイトが整理
      </p>
      <p>
        ヤマトシロアリは水を運ぶ能力がなく常に湿った環境を必要とするため（東京都）、台所や風呂場などの水回りに被害が多く見られます（秋田市）。
        イエシロアリは水を運んで木材を湿らせながら加害するため、被害が建物全体に及ぶことがあります（協会・名古屋市衛生研究所）。
        種類の見分け方は<Link href="/articles/shiroari-shurui-bunpu/">日本のシロアリの種類と分布</Link>でご説明しています。
      </p>

      <h2>巣ができて大きくなるまで</h2>
      <p>
        名古屋市衛生研究所は、巣の始まりと成長を次のように説明しています。
      </p>
      <ol>
        <li>巣から出た羽アリは、しばらく飛ぶと翅が取れる</li>
        <li>雌雄が交尾してペアとなり、朽ちかけた木材に新しい巣をつくって女王・王となる</li>
        <li>最初の幼虫は女王と王に育てられ、育って働きアリとなる</li>
        <li>以後は働きアリが育児と巣作りに専念し、女王と王は産卵だけが仕事となり、巣はどんどん大きくなる</li>
        <li>巣が飽和状態になると新しい羽アリが生まれ、巣から出て新しい巣作りを繰り返す</li>
      </ol>
      <p>
        巣や蟻道をつくり、修理・清掃するのは働きアリです。協会によると、働きアリは集団全体の90〜95％を占める最も個体数の多い階級で、
        餌の採取や他の階級の世話など、シロアリ社会のあらゆる労務を受け持っています（
        <a href={faq(1816)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        女王と王の役割は<Link href="/articles/shiroari-joou/">シロアリの女王</Link>で、巣の中で世話をされる卵については<Link href="/articles/shiroari-tamago/">シロアリの卵</Link>でご説明しています。
      </p>

      <h2>巣を見つける手がかり</h2>
      <p>
        巣は木材の中や土中、床下にあるため、直接見つけることは容易ではありません。自治体と協会は、次の手がかりを挙げています。
      </p>
      <ul>
        <li>群飛の時期に羽アリが飛び出す場所から巣を確認する（川崎市）。有翅虫の這い出すところから被害箇所がわかることがある（秋田市）</li>
        <li>直射日光が当たらない部分や床下に蟻道があるか確認する（川崎市）。シロアリは地中から蟻道をつくって建物へ侵入してくることが多い（協会）</li>
        <li>木材の割れ目や継ぎ目に、排出物や土砂（蟻土）が詰められたり盛り上げられたりしていないか確認する（協会）</li>
        <li>乾燥した砂粒状の糞が落ちていないか確認する。乾材シロアリの被害のサインとされる（協会・東京都）</li>
      </ul>
      <p className="text-sm">
        出典：
        <a href={KAWASAKI} target="_blank" rel="noopener noreferrer">川崎市「シロアリ」</a>・
        <a href={AKITA} target="_blank" rel="noopener noreferrer">秋田市</a>・
        <a href={faq(1826)} target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A</a>
        （2026年12月7日確認）
      </p>
      <p>
        羽アリの時期は種類によって異なり、ヤマトシロアリは4〜5月ごろの昼間、イエシロアリは6〜7月ごろの夕方から夜間とされています（川崎市）。
        糞の見分け方は<Link href="/articles/shiroari-fun/">シロアリのふん</Link>で、被害のサインは<Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>でご説明しています。
      </p>

      <h2>巣を見つけた場合の対応</h2>
      <p>
        秋田市は、飛び立つために這い出てきた羽アリは市販の殺虫剤で駆除できるものの、木材内部にはまだ職アリ（働きアリ）がいて引き続き加害されるため、
        専門の業者に依頼することをすすめています。協会も、部分的な施工では建物全体を確実に防除することはできないと回答しています（
        <a href={faq(2687)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
      </p>
      <p>
        業者を待つ間について、協会は、虫が逃げてしまうためできればそのままにし、殺虫剤を使う場合は出てきた箇所を記録して虫を袋などに保管し業者に見せるよう案内しています（
        <a href={faq(2669)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        業者への相談の進め方は<Link href="/articles/shiroari-gyousha-erabikata/">シロアリ駆除業者の選び方</Link>をご覧ください。
        隣の家や空き家でシロアリが出た場合は<Link href="/articles/shiroari-tonari-no-ie/">隣の家にシロアリが出たら</Link>でご説明しています。
      </p>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「シロアリQ&amp;A」、秋田市、中野区、東京都保健医療局、名古屋市衛生研究所、川崎市（いずれも2026年12月7日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
