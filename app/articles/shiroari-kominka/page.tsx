import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-kominka")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-kominka/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const BUNKAZAI = "https://www.hakutaikyo.or.jp/jigyou/bunkazai";
const SHIYOUSHO = "https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf";
const KENSA = "https://www.hakutaikyo.or.jp/jigyou/jigyou3";
const NILIM = "https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0975pdf/ks097520.pdf";

const faqs: FaqItem[] = [
  {
    question: "古民家はシロアリの被害を受けやすいのですか？",
    answer:
      "建物の古さと被害の受けやすさの関係を数値で示した公的な資料は確認できませんでした。日本しろあり対策協会が文化財建造物などで行った調査では、確認された生物劣化はシロアリ、木材腐朽、木材食害昆虫の順に多く、部位は板・建具等、床束、大引の順に多かったとされています。築年数にかかわらず、床下の点検で現状を確かめることをおすすめします。",
  },
  {
    question: "床下にもぐれない古民家でも駆除はできますか？",
    answer:
      "日本しろあり対策協会は、業者が床下にもぐれず、できる範囲に薬剤を撒く処理になる事例について、特殊な建物でも完全な防除は可能だが状況によってはとても高額になる場合があり、できる範囲の処理では防除効果はある程度犠牲になるものの費用は抑えられると回答しています。どこまで費用をかけて防除するかを業者と相談してください。",
  },
  {
    question: "母屋だけでなく土蔵や納屋もまとめて施工すべきですか？",
    answer:
      "協会は、母屋のほかに土蔵が2棟ある事例について、部分的な施工では建物全体を確実に防除することはできないため、そのことを理解したうえでどこまで施工するか決めるよう回答しています。",
  },
  {
    question: "古民家の改修とシロアリ工事はどちらを先に行いますか？",
    answer:
      "協会は、被害部分を交換する場合は交換した後のほうが二度手間にならず、改修後に施工できない部分ができる場合は先に施工したほうがよいとしています。状況によって異なるため、リフォーム業者とシロアリ業者の立ち会いのもとで打ち合わせるよう回答しています。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-11" updatedAt="2026-12-11">
      <FaqJsonLd items={faqs} />
      <p>
        古民家のシロアリ対策では、<strong>床下が土のままか、柱や土台が壁の外に見えている（真壁）か、床下にもぐれるか</strong>によって、業者が行う処理の範囲が変わります。
        日本しろあり対策協会が文化財建造物などを調べた結果では、確認された生物劣化は<strong>シロアリ、木材腐朽、木材食害昆虫</strong>の順に多く、部位は<strong>板・建具等、床束、大引</strong>の順でした。
        本記事では、協会の調査結果・「防除施工標準仕様書」（令和8年10月版）・Q&amp;Aをもとに、古い木造の家で確かめたい場所と、駆除・予防を依頼するときの注意点を整理します。
        なお、「古民家」には法令上の決まった定義が確認できないため、本記事では築年数の古い伝統的な木造住宅を指して使います。
      </p>

      <h2>文化財建造物の調査でわかった被害の傾向</h2>
      <p>
        協会は、文化財建造物の被害実態を把握するため、連携団体と協力して文化財などの蟻害・腐朽調査を無償で行っています。
        調査は「蟻害・腐朽検査士」を中心に行われ、協会が公表している平成23〜令和7年度の実施件数は次のとおりです（
        <a href={BUNKAZAI} target="_blank" rel="noopener noreferrer">協会「文化財等蟻害・腐朽調査事業」</a>）。
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>対象</th><th>平成23〜令和7年度の合計</th><th>うち令和7年度</th></tr>
          </thead>
          <tbody>
            <tr><td>文化財建造物</td><td>619件</td><td>48件</td></tr>
            <tr><td>公共建造物</td><td>270件</td><td>0件</td></tr>
            <tr><td>一般住宅</td><td>88件</td><td>10件</td></tr>
            <tr><td>空き家</td><td>26件</td><td>0件</td></tr>
            <tr><td>計</td><td>1,003件</td><td>58件</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        協会のまとめでは、確認された生物劣化は<strong>シロアリ、木材腐朽、木材食害昆虫</strong>の順に多く、被害の部位は<strong>板・建具等、床束、大引</strong>の順に多いとされています。
        平成23〜29年の集計では、国宝5件・重要文化財建造物68件・登録有形文化財40件などが調査の対象に含まれています。
      </p>
      <p>
        シロアリだけでなく、木材の腐れ（腐朽）や木を食べる甲虫の被害も多い点が、古い木造建築の特徴として読み取れます。
        木材の腐れとシロアリの関係は<Link href="/articles/shiroari-fukyu/">腐った木とシロアリ</Link>、
        木を食べる甲虫との違いは<Link href="/articles/shiroari-kikuimushi/">キクイムシとシロアリの違い</Link>でご説明しています。
      </p>
      <p className="text-sm">
        出典：<a href={BUNKAZAI} target="_blank" rel="noopener noreferrer">公益社団法人日本しろあり対策協会「文化財等蟻害・腐朽調査事業」</a>（2026年12月11日確認）
      </p>

      <h2>建物の造り別に、業者が処理する場所</h2>
      <p>
        協会の仕様書は、既存の建物で駆除を行う場合、地域に関係なく<strong>土壌処理と木材処理</strong>を行うと定めています。
        古い木造住宅にみられる造りについて、仕様書の定めを当サイトで整理すると次のとおりです（
        <a href={SHIYOUSHO} target="_blank" rel="noopener noreferrer">仕様書 Ⅱ 既存建築物 2〜4</a>）。
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>建物の造り</th><th>仕様書の定め</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>床下が土のまま（露地）</td>
              <td>基礎・束石・架台類・配管類の立ち上がり部分の周囲に、帯状に薬剤を散布する</td>
            </tr>
            <tr>
              <td>外壁が真壁造（柱などが見えている）</td>
              <td>基礎の上端から1m以内の露出している木材に吹付または塗布を行い、必要に応じて穴を開けて注入する</td>
            </tr>
            <tr>
              <td>外壁がモルタルなどの大壁造</td>
              <td>壁に穴を開け、基礎の上端から1m以内の壁の中の木材に吹き付ける（床下からの作業で不要と判断できる場合を除く）</td>
            </tr>
            <tr>
              <td>床組</td>
              <td>1階の大引・根太・根太掛・床束と、床下から処理できる土台・通し柱・管柱・間柱・筋かいの下部に吹付または塗布を行い、必要に応じて注入する</td>
            </tr>
            <tr>
              <td>玄関・土間などコンクリートで覆われた部分</td>
              <td>コンクリートに穴を開けて土壌に薬剤を注入できる（玄関・ポーチ・勝手口・犬走り・トイレ・浴室に限る）。地下水が地表面に近い場所や井戸の周辺では行わない</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        仕様書は、木材の木口・割れ・欠き込み・ほぞ孔・仕口・継手などの接合部と、木材とコンクリートが接する部分を特に入念に処理するよう定めています。
        また、水まわりや結露などでシロアリの被害や腐朽のおそれがある箇所は、2階以上であっても特記により処理するとしています。
      </p>
      <p>
        敷地内に井戸がある場合や、近くに田畑・池がある場合は、現地調査の際に業者へ伝えてください。
        現地調査から施工後の記録までの手順は<Link href="/articles/shiroari-kujo-nagare/">シロアリ駆除の流れ</Link>でご説明しています。
      </p>

      <h2>古い家で、依頼の前に確かめたいこと</h2>
      <ul>
        <li>
          <strong>床下にもぐれるか</strong>：協会は、床下にもぐれずできる範囲に薬剤を撒く処理では防除効果がある程度犠牲になるとしています。完全な防除も可能ですが、状況によってはとても高額になる場合があります（
          <a href={faq(2681)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 2681</a>）。
        </li>
        <li>
          <strong>離れ・土蔵・納屋も含めるか</strong>：協会は、部分的な施工では建物全体を確実に防除することはできないとしています（
          <a href={faq(2687)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 2687</a>）。見積りで、どの建物のどこまでを処理するかを確認してください。
        </li>
        <li>
          <strong>改修の予定</strong>：被害部分を交換する場合は交換後に施工したほうが二度手間にならず、改修後に施工できない部分ができる場合は先に施工したほうがよいとされています（
          <a href={faq(2684)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 2684</a>）。
          駆除後に被害部材を交換する場合は、通常は交換部分に再度施工が必要で、無断で改修すると保証が無効になる場合があります（
          <a href={faq(2692)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 2692</a>）。
        </li>
        <li>
          <strong>壁に穴を開ける場合の石綿（アスベスト）</strong>：仕様書の解説は、2023年10月1日以降に着工する工事では、有資格者による石綿の事前調査が義務になっていると説明しています。
          2006年9月1日以降に着工した建物は設計図書などで着工日を確認できれば判断できますが、それより前の建物では事前調査の扱いを業者にご確認ください（
          <a href={SHIYOUSHO} target="_blank" rel="noopener noreferrer">仕様書 解説9</a>）。
        </li>
        <li>
          <strong>防除の履歴</strong>：協会の仕様書は、防除処理を行った業者に処理の記録の5年間保存を求めています。過去の施工の記録が残っていない場合は、点検で現状を確かめます。
        </li>
      </ul>
      <p>
        協会は、既存住宅を対象とする「蟻害・腐朽検査制度」を設けています。協会が認定した蟻害・腐朽検査士が、床下の束石・床下土壌・土台・床組材のほか、小屋組・天井裏まで検査し、シロアリ・腐朽・カビなどの兆候を報告書にまとめます。
        利用場面として、協会は「新築以来、シロアリの防除施工をしていない」「リフォーム前に劣化具合を把握したい」などを挙げています（
        <a href={KENSA} target="_blank" rel="noopener noreferrer">協会「蟻害・腐朽検査制度」</a>）。
        古民家の購入を検討している場合は、<Link href="/articles/chuuko-juutaku-inspection/">中古住宅のシロアリ点検</Link>もあわせてご覧ください。
      </p>

      <h2>木材の腐れが進みやすい条件</h2>
      <p>
        国土技術政策総合研究所の資料は、木材を腐らせる菌（担子菌類）が育つ条件として、空気（酸素）・水分・温度・養分の4つを挙げています。
        木材の中に液体の水がなければ腐朽は起こらず、生育に適した温度はおおむね20〜30℃とされています。
        また、ヤマトシロアリは水を運ぶ力に乏しいため、その被害はしばしば腐朽が起こるような条件のところで生じると説明しています（
        <a href={NILIM} target="_blank" rel="noopener noreferrer">国総研資料第975号 第Ⅵ章 1.1〜1.2</a>）。
        雨漏りや床下の湿気がある古い家では、シロアリと腐朽の両方を点検で確かめることが大切です。
        雨漏りとシロアリ被害の関係は<Link href="/articles/shiroari-amamori/">雨漏りとシロアリ</Link>でご説明しています。
      </p>
      <p>
        協会は、シロアリはどこにでもおり、建物に侵入してくるかどうかは確率の要素もあるため、これまで被害がなかったからといって今後も来ない保証はないと回答しています（
        <a href={faq(2675)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 2675</a>）。
        予防の時期の考え方は<Link href="/articles/shiroari-chikunensu-meyasu/">シロアリ対策は何年ごと？</Link>、
        空き家になっている古い家については<Link href="/articles/shiroari-tonari-no-ie/">隣の家のシロアリ</Link>もご覧ください。
      </p>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「文化財等蟻害・腐朽調査事業」「防除施工標準仕様書」令和8年10月版（Ⅱ 既存建築物しろあり防除処理標準仕様書・解説9）「蟻害・腐朽検査制度」「シロアリQ&amp;A」2675・2681・2684・2687・2692、
        国土技術政策総合研究所「国総研資料第975号 木造住宅の耐久性向上に関わる建物外皮の構造・仕様とその評価に関する研究」第Ⅵ章（2017年）（いずれも2026年12月11日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
