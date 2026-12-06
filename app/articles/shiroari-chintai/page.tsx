import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-chintai")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-chintai/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const MINPO = "https://laws.e-gov.go.jp/law/129AC0000000089";
const KIJUN = "https://laws.e-gov.go.jp/law/325AC0000000201";

const faqs: FaqItem[] = [
  {
    question: "賃貸住宅のシロアリ駆除費用は誰が払いますか？",
    answer:
      "日本しろあり対策協会は、アパートで羽アリが出た場合の駆除費用について「一般的には大家さんの負担で行うことが多い」と回答しています。ただし、シロアリ以外の虫の場合は状況によるとしています。実際の負担は契約内容によって異なるため、賃貸借契約書をご確認のうえ、大家さん・管理会社にご相談ください。",
  },
  {
    question: "大家さんにシロアリ駆除を義務付ける法律はありますか？",
    answer:
      "協会は、シロアリ駆除を義務付ける法律はないと回答しています。そのうえで、建築基準法第8条が建築物の所有者などに常時適法な状態に維持するよう努めることを求めている点を挙げ、シロアリの場合は被害程度によるとしています。",
  },
  {
    question: "入居者が自分で業者を呼んで駆除してもよいですか？",
    answer:
      "民法第607条の2は、賃借人が修繕を行うことができる場合として、賃貸人に修繕が必要である旨を通知したのに相当の期間内に修繕されないとき、または急迫の事情があるときを定めています。まず大家さん・管理会社に連絡し、対応を相談することをおすすめします。",
  },
  {
    question: "オーナーとして防除施工をする場合、入居者に伝える必要はありますか？",
    answer:
      "協会は、入居者にアレルギーのある方がいる場合について、念のためにきちんと伝えたほうがよいと回答しています。薬剤散布を行わないベイト工法もあるため、業者に相談するよう案内しています。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-07" updatedAt="2026-12-07">
      <FaqJsonLd items={faqs} />
      <p>
        賃貸住宅でシロアリや羽アリを見つけたら、<strong>まず大家さん・管理会社に連絡</strong>してください。
        日本しろあり対策協会は、アパートで羽アリが出た場合の駆除費用について「一般的には大家さんの負担で行うことが多いですが、シロアリ以外の虫の場合は状況によります」と回答しています（
        <a href={faq(2710)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        本記事では、入居者と大家さんそれぞれの立場から、協会の回答と民法・建築基準法の条文をご説明します。
        個別の契約で費用負担がどうなるかの判断は、当サイトでは行っていません。
      </p>

      <h2>入居者が見つけた場合の流れ</h2>
      <ol>
        <li>
          <strong>出てきた場所を記録し、虫を保管する</strong>：協会は、業者を待つ間は虫が逃げてしまうためできればそのままにし、
          殺虫剤を使う場合は出てきた箇所をメモして、虫を袋などに入れて保管し業者に見せるよう案内しています（
          <a href={faq(2669)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        </li>
        <li>
          <strong>大家さん・管理会社に連絡する</strong>：民法第615条は、賃借物が修繕を要するときは、賃借人は遅滞なくその旨を賃貸人に通知しなければならない（賃貸人がすでに知っているときを除く）と定めています。
        </li>
        <li>
          <strong>業者の調査・駆除の段取りを確認する</strong>：民法第606条第2項は、賃貸人が賃貸物の保存に必要な行為をしようとするときは、賃借人はこれを拒むことができないと定めています。
          床下の点検や薬剤処理の日程は、大家さん・管理会社と調整します。
        </li>
      </ol>
      <p>
        シロアリかどうかの見分け方は<Link href="/articles/hane-ari-mikiwake/">羽アリの見分け方</Link>でご説明しています。
      </p>

      <h2>民法と建築基準法の関係する条文</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>条文</th><th>内容</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>民法第606条第1項（賃貸人による修繕等）</td>
              <td>賃貸人は、賃貸物の使用及び収益に必要な修繕をする義務を負う。ただし、賃借人の責めに帰すべき事由によってその修繕が必要となったときは、この限りでない</td>
            </tr>
            <tr>
              <td>民法第607条の2（賃借人による修繕）</td>
              <td>修繕が必要な場合に、賃借人が賃貸人に通知し（または賃貸人が知り）、相当の期間内に修繕されないとき、または急迫の事情があるときは、賃借人は修繕をすることができる</td>
            </tr>
            <tr>
              <td>民法第611条（一部滅失等による賃料の減額等）</td>
              <td>賃借物の一部が使用・収益できなくなった場合に、賃借人の責めに帰することができない事由によるときは、その割合に応じて賃料は減額される</td>
            </tr>
            <tr>
              <td>民法第615条（賃借人の通知義務）</td>
              <td>賃借物が修繕を要するときは、賃借人は遅滞なく賃貸人に通知しなければならない</td>
            </tr>
            <tr>
              <td>建築基準法第8条第1項（維持保全）</td>
              <td>建築物の所有者、管理者又は占有者は、その建築物の敷地、構造及び建築設備を常時適法な状態に維持するように努めなければならない</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：e-Gov法令検索
        <a href={MINPO} target="_blank" rel="noopener noreferrer">「民法」</a>・
        <a href={KIJUN} target="_blank" rel="noopener noreferrer">「建築基準法」</a>
        （2026年12月7日確認）。民法の条文は当サイトで要約したものを含みます。
      </p>
      <p>
        シロアリの被害による修繕が、これらの条文のどれにどのように当てはまるかは、被害の程度や原因、契約の内容によって異なります。
        協会も、大家さんにシロアリ対策を義務付ける法律があるかという質問に対し、シロアリ駆除を義務付ける法律はないとしたうえで、
        建築基準法第8条を挙げ、「シロアリの場合は被害程度によります。一度大家さんに相談して下さい」と回答しています（
        <a href={faq(2713)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。      </p>

      <h2>大家さん・オーナーの立場で確認したいこと</h2>
      <p>
        協会は、入居者の中にアレルギーの方がいる場合に防除施工を伝えるべきかという質問に対し、念のためにきちんと伝えたほうがよく、
        アレルギー反応は人によって違うため入居者にはかかりつけ医に相談してもらうよう回答しています。あわせて、薬剤散布を行わないベイト工法もあるため業者に相談するよう案内しています（
        <a href={faq(2737)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        薬剤の安全性についての協会の回答は<Link href="/articles/shiroari-yakuzai/">シロアリ駆除の薬剤</Link>で整理しています。
      </p>
      <p>
        また、協会は、近隣の空き家からシロアリが出ていて見てもらいたいという相談に対し、無断で他人の家を見ることはできないため持ち主に連絡し、
        空き家に関するトラブルは市町村の対応窓口に相談するよう回答しています（
        <a href={faq(2715)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
      </p>
      <p>
        駆除・予防が必要かどうかの考え方は<Link href="/articles/shiroari-kujo-hitsuyou-nai/">シロアリ駆除は必要ない？</Link>で、
        費用の比べ方は<Link href="/articles/shiroari-kuchu-hiyou/">シロアリ駆除費用の相場</Link>でご説明しています。
      </p>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「シロアリQ&amp;A」、e-Gov法令検索「民法」「建築基準法」（いずれも2026年12月7日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
