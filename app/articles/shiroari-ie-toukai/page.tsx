import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-ie-toukai")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-ie-toukai/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const BOUSAI = "https://www.bousai.go.jp/kyoiku/kyokun/hanshin_awaji/data/detail/1-1-3.html";
const BOUSAI_PDF = "https://www.bousai.go.jp/kyoiku/kyokun/hanshin_awaji/download/pdf/1-1-3.pdf";
const WAGAYA = "https://www.kenchiku-bosai.or.jp/files/2013/11/wagayare.pdf";
const AKIYA_GL = "https://www.mlit.go.jp/jutakukentiku/house/content/002019841.pdf";

const faqs: FaqItem[] = [
  {
    question: "シロアリの被害だけで家が倒壊することはありますか？",
    answer:
      "日本しろあり対策協会は、シロアリは土台や床束、柱などの下部から食害し、柱が浮いたり傾いたりして地震や台風の際に思わぬ大被害を受けることがあると説明しています。被害の程度ごとに倒壊する割合を示した公的な数値は確認できませんでした。",
  },
  {
    question: "阪神・淡路大震災ではシロアリの被害は関係していましたか？",
    answer:
      "内閣府の「阪神・淡路大震災教訓情報資料集」は、古い構法の在来構法の建物に被害が発生し、蟻害・腐食など老朽による劣化が被害を拡大させたと整理しています。参考文献として、構造部材の蟻害・腐朽の有無が家屋の被害度に大きく関与していたとする調査も紹介されています。",
  },
  {
    question: "駆除のために柱に穴をあけると、地震に弱くなりませんか？",
    answer:
      "協会は、健全な木材にむやみに穴をあけるわけではなく、通常は木材の強度にほとんど影響はないと回答しています。どうしても穴をあけたくない場合は、施工方法について業者とよく話し合うよう案内しています。",
  },
  {
    question: "自分でできる確認方法はありますか？",
    answer:
      "国土交通省住宅局監修の「誰でもできるわが家の耐震診断」は、土台をドライバー等の器具で突いて「ガサガサ」となれば腐ったり白蟻の被害にあっているとし、特に建物の北側と風呂場廻りを念入りに調べるよう案内しています。床下に入る点検は危険を伴うため、業者にご依頼ください。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-08" updatedAt="2026-12-08">
      <FaqJsonLd items={faqs} />
      <p>
        日本しろあり対策協会は、シロアリは地中から建物に侵入することが多いため、まず<strong>土台や床束、柱などの下部</strong>が食害され、
        柱が浮いたり傾いたりして<strong>地震や台風の際に思わぬ大被害</strong>を受けることがあると説明しています（
        <a href={faq(2252)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        内閣府の「阪神・淡路大震災教訓情報資料集」も、木造建物の被害について、<strong>蟻害、腐食など老朽による劣化が被害を拡大させた</strong>と整理しています（
        <a href={BOUSAI} target="_blank" rel="noopener noreferrer">内閣府 防災情報</a>）。
        本記事では、シロアリの被害と建物の倒壊について、国・公的団体の資料に書かれていることを並べます。
      </p>

      <h2>公的な資料に書かれていること</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>資料</th><th>シロアリ（蟻害）について書かれていること</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <a href={BOUSAI} target="_blank" rel="noopener noreferrer">内閣府「阪神・淡路大震災教訓情報資料集【03】建築物の被害」</a>
              </td>
              <td>
                古い構法で建てられた在来構法の建物に被害が発生しており、蟻害、腐食など老朽による劣化が被害を拡大させた。
                参考文献として、芦屋市・西宮市の調査（腐朽・蟻害が被害要因のひとつ）と、北淡町・神戸市東灘区の調査（屋根葺き材や建物用途などよりも、土台・柱・梁などの構造部材の蟻害・腐朽の有無が家屋被害度に大きく関与）を紹介
              </td>
            </tr>
            <tr>
              <td>
                <a href={WAGAYA} target="_blank" rel="noopener noreferrer">日本建築防災協会「誰でもできるわが家の耐震診断」（国土交通省住宅局監修・PDF）</a>
              </td>
              <td>
                問診「傷み具合や補修・改修について」で、「老朽化している。腐ったり白蟻の被害など不都合が発生している」は評点0。
                補強の際は、腐ったりシロアリに食われた部材を取り替え、土台を取り替える場合は防腐（防蟻）措置を忘れてはならない
              </td>
            </tr>
            <tr>
              <td>
                <a href={AKIYA_GL} target="_blank" rel="noopener noreferrer">国土交通省・総務省「管理不全空家等及び特定空家等に対する措置に関する適切な実施を図るために必要な指針」別紙1（PDF）</a>
              </td>
              <td>
                建築物の倒壊につながる状態の例として、管理不全空家等に「構造部材の破損、腐朽、蟻害、腐食等」、
                特定空家等に「倒壊のおそれがあるほどの著しい構造部材（基礎、柱、はりその他の構造耐力上主要な部分）の破損、腐朽、蟻害、腐食等」を挙げる
              </td>
            </tr>
            <tr>
              <td>
                <a href={faq(1824)} target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A</a>
              </td>
              <td>
                ヤマトシロアリは主に建物下部を加害する。イエシロアリは加害速度が速く被害は激烈で、乾燥した木材にも水を運んで加害するため、被害は建物全体に及ぶ
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：内閣府 防災情報「阪神・淡路大震災教訓情報資料集【03】建築物の被害」（同PDF版を含む）、一般財団法人日本建築防災協会「誰でもできるわが家の耐震診断」（国土交通省住宅局監修）、
        国土交通省・総務省「管理不全空家等及び特定空家等に対する措置に関する適切な実施を図るために必要な指針（ガイドライン）」、公益社団法人日本しろあり対策協会「シロアリQ&amp;A」（いずれも2026年12月8日確認）。表は当サイトが各資料の記載を並べたものです。
      </p>
      <p>
        4つの資料はいずれも、シロアリの被害を<strong>建物の構造部材の劣化</strong>として扱っています。
        内閣府の資料では、参考文献の要約として、構造部材の蟻害・腐朽の有無が家屋の被害度に大きく関与していたとする調査が紹介されています（
        <a href={BOUSAI_PDF} target="_blank" rel="noopener noreferrer">同資料PDF</a>）。
        一方で、シロアリの被害の程度ごとに倒壊する割合を示した公的な数値は確認できませんでした。
        当サイトでは、出典を確認できない数値は掲載しておりません。
      </p>

      <h2>耐震診断の問診表でのシロアリ被害の扱い</h2>
      <p>
        「誰でもできるわが家の耐震診断」は、住んでいる方が自分で答える10問の問診で、各問の評点（1点または0点）を合計して判定します（
        <a href={WAGAYA} target="_blank" rel="noopener noreferrer">日本建築防災協会</a>）。
        シロアリの被害は、問診「傷み具合や補修・改修について」で次のように扱われています。
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>回答</th><th>評点</th></tr>
          </thead>
          <tbody>
            <tr><td>傷んだところは無い。または、傷んだところはその都度補修している。健全であると思う</td><td>1</td></tr>
            <tr><td>老朽化している。腐ったり白蟻の被害など不都合が発生している</td><td>0</td></tr>
            <tr><td>よく分からない</td><td>0</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        同じ問診の説明では、土台をドライバー等の器具で突いてみて「ガサガサ」となっていれば腐ったり白蟻の被害にあっているとし、
        <strong>建物の北側と風呂場廻り</strong>を念入りに調べるよう案内しています。白蟻については、梅雨時に羽蟻が集団で飛び立ったかどうかも判断材料になるとしています。
        合計点の判定は、10点で「ひとまず安心ですが、念のため専門家に診てもらいましょう」、8〜9点で「専門家に診てもらいましょう」、7点以下で「心配ですので、早めに専門家に診てもらいましょう」です。
        シロアリの被害があると答えた時点で10点にはならず、専門家による診断を勧める判定になります。
      </p>
      <p>
        なお、この問診は地盤を考慮していないこと、より専門的な診断を行う際の参考とする目的で作られていることが、同じ資料に記載されています。
        耐震診断の依頼先や補助制度は、お住まいの市区町村にてご確認ください。
      </p>

      <h2>被害が見つかったときに確認したいこと</h2>
      <ol>
        <li>
          <strong>被害の場所と範囲</strong>：土台・柱・床束など構造部材の被害かどうかを、業者の点検報告で確認します。
          被害のサインは<Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>でご説明しています。
        </li>
        <li>
          <strong>シロアリの種類</strong>：協会は、イエシロアリは被害が建物全体に及ぶと説明しています。種類の見分け方は
          <Link href="/articles/shiroari-shurui-bunpu/">シロアリの種類と分布</Link>をご覧ください。
        </li>
        <li>
          <strong>部材の補修・交換</strong>：協会は、駆除後に被害部材を交換する場合は施工した業者に相談するよう案内し、通常は交換部分に再度施工が必要と回答しています（
          <a href={faq(2692)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
          処理の方法は<Link href="/articles/shiroari-hashira-hoshu/">シロアリに食われた柱の補修</Link>でご説明しています。
        </li>
      </ol>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
