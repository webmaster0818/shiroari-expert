import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-cellulose")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-cellulose/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const RIKEN_A = "https://www.riken.jp/press/2015/20150512_2/";
const RIKEN_B = "https://www.riken.jp/press/2015/20150706_1/";

const faqs: FaqItem[] = [
  {
    question: "シロアリは自分でセルロースを分解できるのですか？",
    answer:
      "理化学研究所は、シロアリ自身もセルロースを分解する酵素を持っていますが、腸内に共生する微生物群がセルロース分解の大半を担っていると説明しています。",
  },
  {
    question: "シロアリは木以外のものも食べますか？",
    answer:
      "日本しろあり対策協会は、シロアリは木材のほか、生きた樹木や農作物、プラスチック・ゴム類、繊維類、皮革類も加害し、発泡スチロールや発泡ウレタン系の断熱材は木材より好んで加害されると説明しています。",
  },
  {
    question: "木材には栄養が少ないのに、シロアリはどうやって育つのですか？",
    answer:
      "理化学研究所は、シロアリが食べる木材は窒素源がきわめて乏しいものの、腸内の細菌が空気中の窒素を固定し、栄養価の高いアミノ酸などに変換していると説明しています。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-08" updatedAt="2026-12-08">
      <FaqJsonLd items={faqs} />
      <p>
        木材の主成分であるセルロースを、シロアリはどのように分解しているのでしょうか。
        理化学研究所は、<strong>シロアリ自身もセルロースを分解する酵素を持っていますが、腸内に共生する微生物群がセルロース分解の大半を担っている</strong>と説明しています（
        <a href={RIKEN_B} target="_blank" rel="noopener noreferrer">理化学研究所 2015年7月</a>）。
        その微生物群は<strong>10数種の原生生物と数百種の細菌</strong>からなり、ほとんどが培養できないとされています（
        <a href={RIKEN_A} target="_blank" rel="noopener noreferrer">理化学研究所 2015年5月</a>）。
        本記事では、理化学研究所の2つの研究成果の発表から、腸内でセルロースが分解されて栄養になるまでの流れを整理します。
      </p>

      <h2>腸内での分解と栄養の流れ</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>段階</th><th>担い手</th><th>研究で分かったこと</th><th>出典</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>取り込む前の分解</td>
              <td>原生生物の細胞表面に共生する細菌（ヤマトシロアリの腸内・Dinenympha 属の原生生物の表面）</td>
              <td>ゲノムの58個の遺伝子が、セルロースやヘミセルロースを分解する酵素の機能を持つ。原生生物が取り込む前のリグノセルロースを部分的に分解している可能性</td>
              <td><a href={RIKEN_B} target="_blank" rel="noopener noreferrer">理研 2015年7月</a></td>
            </tr>
            <tr>
              <td>セルロースの分解</td>
              <td>腸内の原生生物</td>
              <td>リグノセルロースを細胞内に取り込んで分解する</td>
              <td><a href={RIKEN_B} target="_blank" rel="noopener noreferrer">理研 2015年7月</a></td>
            </tr>
            <tr>
              <td>エネルギー源（酢酸）をつくる</td>
              <td>原生生物の細胞内に共生する細菌（オオシロアリの腸内・Eucomonympha 属の原生生物の中のスピロヘータ）</td>
              <td>分解で生じた二酸化炭素と水素から、シロアリのエネルギー源となる酢酸をつくる（還元的酢酸生成）。腸内微生物群全体の活性の約6割に相当</td>
              <td><a href={RIKEN_A} target="_blank" rel="noopener noreferrer">理研 2015年5月</a></td>
            </tr>
            <tr>
              <td>足りない窒素を補う</td>
              <td>同上</td>
              <td>空気中の窒素を固定し、栄養価の高いアミノ酸などに変換する。腸内微生物群全体の窒素固定のほぼすべてに相当</td>
              <td><a href={RIKEN_A} target="_blank" rel="noopener noreferrer">理研 2015年5月</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：理化学研究所「シロアリは腸内微生物によって高効率にエネルギーと栄養を獲得」（2015年5月12日）、
        同「シロアリ腸内の原生生物の表面共生細菌がリグノセルロース分解に寄与」（2015年7月6日）（いずれも2026年12月8日確認）。表は当サイトが2つの発表の内容を分解の段階ごとに並べたものです。
      </p>
      <p>
        理化学研究所は、Eucomonympha 属の原生生物1細胞の中には1万以上のスピロヘータが生息し、腸内の細菌種のなかで最も数が多いとしています。
        原生生物と細菌が細胞内での共生関係を進化させることで、セルロース資源を有効に使い、足りないものを補う仕組みが腸内につくられてきたと考えられています。
        2つの研究は対象のシロアリが異なり（オオシロアリとヤマトシロアリ）、すべての種で同じ仕組みが確かめられているわけではありません。
      </p>

      <h2>セルロースを含むもの以外も加害する</h2>
      <p>
        日本しろあり対策協会は、シロアリは雑食性で、木柱・まくら木・木柵・杭木などの木材のほか、生きた樹木や農作物、<strong>プラスチック・ゴム類、繊維類、皮革類</strong>も加害すると説明しています。
        特に発泡スチロールや発泡ウレタン系の断熱材は木材より好んで加害され、軟らかい鉛や薄板の金属、煉瓦やコンクリートに穴をあけることもあるとしています（
        <a href={faq(1809)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        セルロースを含む木材だけが被害を受けるわけではないため、断熱材や基礎まわりも点検の対象になります。
        断熱材の種類ごとの注意点は<Link href="/articles/shiroari-dannetsuzai/">断熱材とシロアリ</Link>でご説明しています。
        基礎断熱の住宅の注意点は<Link href="/articles/shiroari-betakiso/">ベタ基礎とシロアリ</Link>で、
        木の種類による食べられやすさは<Link href="/articles/shiroari-hinoki/">ヒノキはシロアリに強い？</Link>でご説明しています。
      </p>
      <p>
        理化学研究所は、シロアリは木材家屋に被害をもたらす害虫である一方、生態学上は森林で枯れ木を分解する重要な生物に位置づけられているとしています。
        女王・働きアリ・兵アリなど階級ごとの役割は<Link href="/articles/shiroari-joou/">シロアリの女王</Link>でご説明しています。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
