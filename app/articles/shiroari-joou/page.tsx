import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-joou")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-joou/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const AKITA = "https://www.city.akita.lg.jp/kurashi/kenko/1005367/1013033/1009997/1005527.html";
const SAITAMA = "https://www.city.saitama.lg.jp/sciencenavi/kenkou/003/p076262.html";
const KAWASAKI = "https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf";
const NAGOYA = "https://www.city.nagoya.jp/kenkofukushi/eisei/1015269/1034848/1015298/1034489/1015332.html";
const KU2014 = "https://www.kyoto-u.ac.jp/ja/research-news/2014-11-18";
const KU2024 = "https://www.kyoto-u.ac.jp/ja/research-news/2024-05-22";
const KU2018 = "https://www.kyoto-u.ac.jp/ja/research-news/2018-10-03";

const faqs: FaqItem[] = [
  {
    question: "シロアリの女王はどのくらいの大きさですか？",
    answer:
      "種類によって異なります。日本しろあり対策協会は、イエシロアリの女王の腹部は産卵につれて伸びて大きくなり、体長40mmにも達すると説明しています。ヤマトシロアリの女王について、秋田市とさいたま市は体長11〜15mm、体は黄白色としています。",
  },
  {
    question: "シロアリの女王の寿命はどのくらいですか？",
    answer:
      "日本しろあり対策協会は、イエシロアリの女王の寿命を10〜15年とし、一生の間に100万個以上の卵を産むと説明しています。ほかの種類の寿命について、当サイトでは公的機関の数値を確認できていません。",
  },
  {
    question: "女王が死ぬと、シロアリの巣はなくなりますか？",
    answer:
      "なくなるとは限りません。協会は、女王や王が死んだり傷ついたりした場合に代わりをする副女王・副王という階級があると説明しています。また京都大学の研究グループは、ヤマトシロアリの女王が自分の後継となる女王を単為生殖で産んでいることを明らかにしています。",
  },
  {
    question: "家の床下で女王を見つけて駆除すれば、被害は止まりますか？",
    answer:
      "女王の捕獲を前提にした対策は、公的機関の資料では案内されていません。ヤマトシロアリは特別な巣をつくらず加害した木材そのものが巣となるため（秋田市）、女王の居場所を特定すること自体が困難です。被害の範囲の確認と駆除は、専門業者にご相談ください。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-07" updatedAt="2026-12-07">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリの女王は、王とともに<strong>交尾・産卵によって子孫を増やし、集団を維持する役割</strong>を担う階級です。
        公益社団法人日本しろあり対策協会によると、イエシロアリの女王は体長40mmに達し、寿命は10〜15年、一生の間に100万個以上の卵を産みます。
        本記事では、女王の大きさ・寿命・役割と、後継の女王が生まれる仕組みを、協会・自治体の資料と京都大学の研究発表にもとづいてご説明します。
      </p>

      <h2>シロアリの階級と女王の役割</h2>
      <p>
        シロアリは社会性昆虫で、女王・王、副女王・副王、働きアリ、兵アリなどの階級に分かれて暮らしています（
        <a href={faq(1822)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。協会が示す各階級の役割は次のとおりです。
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>階級</th><th>役割（協会の説明）</th></tr>
          </thead>
          <tbody>
            <tr><td>女王・王</td><td>交尾・産卵によって子孫を増やし、集団の繁栄を図る</td></tr>
            <tr><td>副女王・副王</td><td>女王や王が死んだり傷ついたりした場合に、その代わりをする</td></tr>
            <tr><td>働きアリ</td><td>全体の90〜95％を占め、巣や蟻道の作製・修理・清掃、餌の採取、他の階級の世話を受け持つ</td></tr>
            <tr><td>兵アリ</td><td>外敵からの防衛に当たる。発達した巣では2〜3％程度</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会
        <a href={faq(1816)} target="_blank" rel="noopener noreferrer">「シロアリの各階級はそれぞれどんな仕事を分担していますか」</a>
        （2026年12月7日確認）
      </p>
      <p>
        木材を食べて被害を出すのは、女王ではなく働きアリ（職アリ）です。秋田市は、コロニーの90〜95％を占める職アリが巣作りや餌の採取を行い、
        木材を加害するのはこの職アリであると説明しています（
        <a href={AKITA} target="_blank" rel="noopener noreferrer">秋田市「衛生害虫（シロアリ）」</a>）。
      </p>

      <h2>女王の大きさ・寿命・産卵数</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>項目</th><th>イエシロアリ</th><th>ヤマトシロアリ</th></tr>
          </thead>
          <tbody>
            <tr><td>女王の体長</td><td>40mmに達する（腹部が産卵につれて伸びて大きくなる）</td><td>11〜15mm・体は黄白色</td></tr>
            <tr><td>寿命</td><td>10〜15年</td><td>公的資料の数値は未確認</td></tr>
            <tr><td>産卵数</td><td>一生の間に100万個以上</td><td>公的資料の数値は未確認</td></tr>
            <tr><td>1つの巣（群れ）の個体数</td><td>普通は数十万匹、大きいものは100万匹</td><td>1万〜3万程度</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        ※イエシロアリは協会
        <a href={faq(1816)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>・
        <a href={faq(1824)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>、ヤマトシロアリは
        <a href={AKITA} target="_blank" rel="noopener noreferrer">秋田市</a>・
        <a href={SAITAMA} target="_blank" rel="noopener noreferrer">さいたま市</a>
        の記載を当サイトが一つの表に整理したものです（2026年12月7日確認）。「未確認」は、公的機関の資料で数値を確認できなかった項目です。
      </p>
      <p>
        働きアリ（ヤマトシロアリで体長3.5〜5.0mm・秋田市）と比べると、ヤマトシロアリの女王でも2〜4倍ほどの大きさがあります。
        ただし、女王は巣の奥にいるため、床下の点検などで目にする機会はほとんどありません。
      </p>

      <h2>新しい女王はどのように生まれるか</h2>
      <h3>羽アリが巣立って、新しい女王・王になる</h3>
      <p>
        川崎市は、ヤマトシロアリでは4〜5月ごろの昼間に巣から多数の羽アリが飛び出し（群飛）、飛び立った女王と王は翅を落としてから交尾して新しい巣をつくると説明しています（
        <a href={KAWASAKI} target="_blank" rel="noopener noreferrer">川崎市「シロアリ」</a>）。
        名古屋市衛生研究所によると、最初の幼虫は女王と王に育てられて働きアリとなり、以後は働きアリが育児と巣作りに専念し、
        女王と王は産卵だけが仕事となります（
        <a href={NAGOYA} target="_blank" rel="noopener noreferrer">名古屋市「シロアリ類」</a>）。
        同研究所は、巣が飽和状態になってくると新しい羽アリが生まれ、巣から出て新しい巣作りを繰り返すとしています。羽アリの見分け方は
        <Link href="/articles/hane-ari-mikiwake/">羽アリの見分け方</Link>でご説明しています。
      </p>
      <h3>ヤマトシロアリの女王は、後継の女王を単為生殖で産む</h3>
      <p>
        京都大学の松浦健二教授らの研究グループは、ヤマトシロアリの女王が、通常は有性生殖で働きアリや羽アリを産む一方、
        老化して死ぬ前に精子が通る孔（卵門）のない卵を産むようになり、<strong>自分の後継の女王を単為生殖で生産している</strong>ことを明らかにしました（2014年・
        <a href={KU2014} target="_blank" rel="noopener noreferrer">京都大学 研究成果</a>）。
        卵の調べ方など詳しい内容は<Link href="/articles/shiroari-tamago/">シロアリの卵</Link>でご紹介しています。
      </p>
      <p>
        同グループは2024年、この「単為生殖による女王継承システム」では女王の座を巡る競争によって単為生殖卵が過剰に生産され、
        それらが機能不全の羽アリになってコロニー全体のコストになっていることも報告しています（
        <a href={KU2024} target="_blank" rel="noopener noreferrer">京都大学 研究成果</a>）。
        また2018年には、四国と九州のナカジマシロアリがメスだけで暮らし、単為生殖だけで繁殖していることを発表しています（
        <a href={KU2018} target="_blank" rel="noopener noreferrer">京都大学 研究成果</a>）。
      </p>

      <h2>住まいの対策で女王を意識する必要はあるか</h2>
      <p>
        協会の説明では、ヤマトシロアリは特別な塊状の巣をつくらず加害箇所が巣をかねており、適当な生活場所と餌を求めて集団で移動します。
        一方、イエシロアリは建物や土中に塊状の大きな巣をつくります（
        <a href={faq(1824)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        いずれの場合も、副女王・副王による代替や後継の女王の存在があるため、個人が女王だけを探して取り除く対策は現実的ではありません。
      </p>
      <p>
        住まいの対策としては、巣の中心ではなく<strong>建物に侵入している範囲を専門業者に確認してもらい、家全体を対象に施工する</strong>ことが基本です。
        工法の違いは<Link href="/articles/shiroari-baria-beito/">バリア工法とベイト工法の違い</Link>、
        被害のサインは<Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>でご確認いただけます。
      </p>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「シロアリQ&amp;A」、秋田市、さいたま市、川崎市、名古屋市衛生研究所、京都大学「研究成果」（いずれも2026年12月7日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
