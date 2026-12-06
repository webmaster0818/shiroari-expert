import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-youchuu")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-youchuu/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const NAGOYA = "https://www.city.nagoya.jp/kenkofukushi/eisei/1015269/1034848/1015298/1034489/1015332.html";
const SAITAMA = "https://www.city.saitama.lg.jp/sciencenavi/kenkou/003/p076262.html";
const AKITA = "https://www.city.akita.lg.jp/kurashi/kenko/1005367/1013033/1009997/1005527.html";
const KU2018 = "https://www.kyoto-u.ac.jp/ja/research-news/2018-10-03";

const faqs: FaqItem[] = [
  {
    question: "シロアリの幼虫はどんな見た目ですか？",
    answer:
      "名古屋市衛生研究所は、シロアリは蛹の期間がない不完全変態の昆虫で、幼虫は成虫と似た外観をしていると説明しています。アリの幼虫のように成虫と大きく姿が異なるわけではありません。",
  },
  {
    question: "床下や木材の中にいる白い小さな虫は、シロアリの幼虫ですか？",
    answer:
      "幼虫の可能性もありますが、働きアリ（職アリ）である可能性もあります。秋田市によると、ヤマトシロアリの職アリは体長3.5〜5.0mmで体は乳白色です。見た目で幼虫と働きアリを区別する必要はなく、いずれもシロアリの集団がいるサインとして専門業者に確認してもらうことをおすすめします。",
  },
  {
    question: "幼虫は木材を食べますか？",
    answer:
      "秋田市は、木材を加害するのはコロニーの90〜95％を占める職アリ（働きアリ）であると説明しています。さいたま市は、職アリが餌を採り、幼虫などの世話をすると説明しています。",
  },
  {
    question: "見つけた虫に殺虫剤をかけてもよいですか？",
    answer:
      "日本しろあり対策協会は、業者が来るまでは虫が逃げてしまうためできればそのままにしておき、殺虫剤を使う場合は出てきた箇所をメモし、虫は袋などに入れて保管し業者に見せるよう案内しています。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-07" updatedAt="2026-12-07">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリは<strong>蛹（さなぎ）の時期がない不完全変態</strong>の昆虫で、卵からかえった幼虫は成虫と似た外観をしています（名古屋市衛生研究所）。
        いわゆるイモムシ状の幼虫を経るアリとは、育ち方も姿も異なります。
        本記事では、シロアリの幼虫の特徴とアリの幼虫との違い、幼虫が働きアリなどに育つ流れ、家の中で白い小さな虫を見つけたときの対応を、自治体と日本しろあり対策協会の資料にもとづいてご説明します。
      </p>

      <h2>シロアリとアリの幼虫の違い</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>項目</th><th>シロアリ</th><th>アリ</th></tr>
          </thead>
          <tbody>
            <tr><td>育ち方</td><td>卵 → 幼虫 → 成虫。蛹の時期がない（不完全変態）</td><td>卵 → 幼虫 → 蛹 → 成虫（完全変態）</td></tr>
            <tr><td>幼虫の外観</td><td>成虫と似ている</td><td>成虫とは異なり、蛹を経て成虫の姿になる</td></tr>
            <tr><td>分類上の近い仲間</td><td>ゴキブリ類</td><td>ハチ類</td></tr>
            <tr><td>集団の構成</td><td>王と女王、オスとメスの働きアリ・兵アリ</td><td>女王とメスの働きアリ</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：
        <a href={NAGOYA} target="_blank" rel="noopener noreferrer">名古屋市衛生研究所「シロアリ類」</a>・
        <a href={SAITAMA} target="_blank" rel="noopener noreferrer">さいたま市「建材を食べる害虫『ヤマトシロアリ』」</a>・
        <a href={KU2018} target="_blank" rel="noopener noreferrer">京都大学「研究成果」（2018年）</a>
        （2026年12月7日確認）をもとに当サイトが整理。集団の構成は京都大学の説明によるもので、同発表はメスだけで暮らすナカジマシロアリの例外も報告しています。
      </p>
      <p>
        シロアリの幼虫は成虫と似た姿で育つため、見た目だけで幼虫と働きアリを区別するのは困難です。
        住まいの対策では区別する必要はなく、白っぽい小さな虫が群れていれば、シロアリの集団が近くにいる可能性があるものとして扱います。
      </p>

      <h2>幼虫はどのように育つか</h2>
      <p>
        日本しろあり対策協会は、シロアリは女王・王、副女王・副王、働きアリ、兵アリなどの階級をもつ社会性昆虫で、ヤマトシロアリの場合は図のように分化・発育すると示しています（
        <a href={faq(1822)} target="_blank" rel="noopener noreferrer">協会Q&amp;A「シロアリはどんな生活をしていますか」</a>）。
        幼虫は、働きアリ・兵アリ・羽アリ（将来の女王・王）などの階級へ分かれて育ちます。
      </p>
      <p>
        名古屋市衛生研究所の説明によると、群飛した羽アリのペアが新しい巣をつくると、<strong>最初の幼虫は女王と王に育てられ、これが育って働きアリ</strong>になります。
        それ以後は働きアリが育児と巣作りに専念し、女王と王は産卵だけが仕事となって巣が大きくなります（
        <a href={NAGOYA} target="_blank" rel="noopener noreferrer">名古屋市「シロアリ類」</a>）。
        さいたま市も、職アリ（働きアリ）が餌を採り、幼虫などの世話や巣・蟻道づくりなどあらゆる仕事をすると説明しています（
        <a href={SAITAMA} target="_blank" rel="noopener noreferrer">さいたま市</a>）。
      </p>
      <p>
        卵が産まれてから世話をされる仕組みは<Link href="/articles/shiroari-tamago/">シロアリの卵</Link>、
        卵を産む女王については<Link href="/articles/shiroari-joou/">シロアリの女王</Link>でご説明しています。
      </p>

      <h2>家の中で白い小さな虫を見つけたら</h2>
      <p>
        床下の木材や浴室の敷居、玄関まわりなどで白っぽい小さな虫が群れているのを見つけた場合は、シロアリが建物に入り込んでいる可能性があります。
        秋田市によると、ヤマトシロアリの職アリは体長3.5〜5.0mm、体は乳白色で頭部は淡黄白色、兵アリは体長3.5〜6.0mmで頭部が淡黄褐色で長い形をしています（
        <a href={AKITA} target="_blank" rel="noopener noreferrer">秋田市「衛生害虫（シロアリ）」</a>）。
      </p>
      <ol>
        <li><strong>その場を崩さない</strong>：協会は、業者が来るまでは虫が逃げてしまうため、できればそのままにしておくよう案内しています（<a href={faq(2669)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。</li>
        <li><strong>場所と虫を記録する</strong>：殺虫剤を使う場合は出てきた箇所をメモし、虫は袋などに入れて保管して業者に見せます（同上）。</li>
        <li><strong>専門業者に確認してもらう</strong>：協会は、木材に穴をあける虫はシロアリ以外にもいるものの、状況からシロアリが疑われる場合は一度専門業者に診てもらうよう勧めています（<a href={faq(2664)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。</li>
      </ol>
      <p>
        秋田市は、這い出てきた有翅虫（羽アリ）は市販の殺虫剤で駆除できても木材内部の職アリは残ると説明しています。
        ご自身でできることの範囲は<Link href="/articles/shiroari-jibun-de/">シロアリ駆除は自分でできる？</Link>、
        被害のサインは<Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>でご確認いただけます。
        羽のある虫がシロアリかアリかは<Link href="/articles/hane-ari-mikiwake/">羽アリの見分け方</Link>で判別できます。
      </p>
      <p className="text-sm">
        出典：名古屋市衛生研究所、さいたま市、秋田市、京都大学「研究成果」、公益社団法人日本しろあり対策協会「シロアリQ&amp;A」（いずれも2026年12月7日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
