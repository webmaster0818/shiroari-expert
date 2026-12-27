import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-chikunensu-meyasu")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-chikunensu-meyasu/" },
};

const SHIYOUSHO = "https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf";
const KENSA = "https://www.hakutaikyo.or.jp/jigyou/jigyou3";
const EGOV_REI = "https://laws.e-gov.go.jp/law/325CO0000000338";
const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;

const faqs: FaqItem[] = [
  {
    question: "築5年を過ぎたら、すぐに被害が出るのですか？",
    answer:
      "日本しろあり対策協会は、薬剤の有効期限は5年で、5年を過ぎたからといってすぐに被害が出るわけではないものの、シロアリを確実に防ぐには再施工を勧めると回答しています。築5年前後を目安に、まず床下の点検を受けて再処理を検討することをおすすめします。",
  },
  {
    question: "新築時に防蟻処理がされたかどうかは、見て分かりますか？",
    answer:
      "協会は、現在の薬剤は無色透明のものが多いため見ただけでは分からないと回答しています。薬剤の分析は可能ですが費用がかかります。施工会社に処理の年月日・薬剤名・処理箇所の記録を確認し、写しを保管しておくことをおすすめします。",
  },
  {
    question: "新築時のシロアリ予防処理は義務ですか？",
    answer:
      "建築基準法施行令第49条第2項は、構造耐力上主要な柱・筋かい・土台のうち地面から1m以内の部分に有効な防腐措置を講じ、必要に応じてしろありなどの虫による害を防ぐ措置を講じなければならないと定めています。協会はこの規定について、シロアリが生息している地域では実質的に義務付けであると説明しています。",
  },
  {
    question: "中古住宅で、これまでの防蟻処理の履歴が分かりません。どうすればよいですか？",
    answer:
      "履歴が分からない場合は、年数を推測するよりも点検で現状を確認することをおすすめします。協会の蟻害・腐朽検査制度は、利用場面として「中古住宅の売買前に、シロアリ等の被害が無いことを証明したい」「新築以来、シロアリの防除施工をしていない」を挙げています。",
  },
  {
    question: "リフォームで床下の部材を交換します。防蟻処理はどうなりますか？",
    answer:
      "協会は、被害部材を交換する場合は通常交換部分に再度施工が必要で、無断でリフォームすると保証が無効になる場合があると回答しています。保証期間中であれば、工事前に施工した業者にご相談ください。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-10-17" updatedAt="2026-12-27">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリ対策を築年数で考える際の基準は、<strong>防除処理から5年</strong>です。
        公益社団法人日本しろあり対策協会の防除施工標準仕様書は、新築時の予防処理・既存建物の防除処理のいずれについても
        「5年を目途に再処理を行う」と定めています。
        本記事では、新築時・築5年前後・中古住宅・リフォーム時の各段階で確認すべきことを、協会の仕様書と公式Q&amp;A、建築基準法施行令にもとづいてご説明します。
      </p>

      <h2>5年が目安とされる理由</h2>
      <p>
        協会は、シロアリ用の薬剤は5年の効果を目処に作られているため、確実に防ぐには5年ごとに施工するよう回答しています（
        <a href={faq(2679)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        また、認定する薬剤の有効期間を5年としている理由については、5年を超えて長期間有効な薬剤は環境によくないと考えているためと説明しています（
        <a href={faq(2659)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
      </p>
      <p>
        なお、5年を過ぎた時点ですぐに被害が出るわけではないとも回答しています（
        <a href={faq(2654)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        5年はあくまで再処理の目安であり、被害の有無は点検で確認する必要があります。
        住宅金融支援機構の「マイホーム維持管理の目安（一戸建て・木造住宅）」は、土台・床組の点検時期の目安を4〜5年ごと、
        防腐・防蟻の再処理の目安を5〜10年としており、協会の「5年」とは幅が異なります（
        <a href="https://www.jhf.go.jp/hensai/hosyu/kanri.html" target="_blank" rel="noopener noreferrer">住宅金融支援機構「入居後の住まいの保守管理」</a>
        ・2026年12月27日確認）。同機構は、工法・仕様・所在地の気候等によって、点検・補修の項目や時期は異なることがあるとしています。
        点検で異常がない場合に予防施工をするかどうかの考え方は<Link href="/articles/shiroari-kujo-hitsuyou-nai/">シロアリ駆除は必要ない？</Link>でご説明しています。
      </p>

      <h2>段階別の確認事項</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>段階</th><th>確認すること</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>新築時</td>
              <td>土壌処理と木材処理が行われたか。処理の年月日・薬剤名・処理箇所の記録を受け取る</td>
            </tr>
            <tr>
              <td>築5年前後</td>
              <td>新築時の処理から5年を目途に、床下の点検と再処理を検討する</td>
            </tr>
            <tr>
              <td>再処理をしないまま5年以上経過</td>
              <td>まず点検で被害の有無を確認する。再処理後は次の5年を起点に管理する</td>
            </tr>
            <tr>
              <td>中古住宅の購入・入居時</td>
              <td>防除処理の履歴を売主・仲介会社に確認する。不明な場合は点検で現状を確認する</td>
            </tr>
            <tr>
              <td>リフォーム時</td>
              <td>部材を交換する場合は交換部分への再施工が必要か、保証への影響がないかを施工業者に確認する</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        ※表は、協会の防除施工標準仕様書とQ&amp;Aをもとに当サイトが整理したものです。
      </p>

      <h2>新築時：防蟻処理の内容と記録を確認する</h2>
      <p>
        建築基準法施行令第49条第2項は、構造耐力上主要な部分である柱・筋かい・土台のうち地面から1m以内の部分には有効な防腐措置を講じるとともに、
        「必要に応じて、しろありその他の虫による害を防ぐための措置を講じなければならない」と定めています。
        協会はこの規定について、シロアリが生息している地域では実質的に義務付けであると説明しています（
        <a href={faq(2716)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
      </p>
      <p>
        仕様書では、新築時の予防処理は土壌処理と木材処理で行うこととされています。
        土壌処理については、北海道を除く都府県では「土壌処理を行う」、北海道では「必要に応じて土壌処理を行う」と地域別に区分されています。
        ベタ基礎の場合、協会は、基本的にはコンクリート打設前で土壌の移動がない状況で土壌処理を行い、打設後でも表面に散布することはできると回答しています（
        <a href={faq(2683)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        ベタ基礎の住宅での処理方法と侵入経路は<Link href="/articles/shiroari-betakiso/">ベタ基礎でもシロアリは来る？</Link>でご説明しています。
      </p>
      <h3>処理の記録を受け取っておく</h3>
      <p>
        仕様書は、予防処理を行った者に対し、建物の名称・所有者・住所、処理の年月日、平面図と処理箇所、薬剤の名称・濃度・使用量・処理方法、担当者の氏名を記録として保存するよう定めています。
        ただし、<strong>その保存期間は5年</strong>とされています。
        5年を過ぎると施工者側に記録が残っていない可能性があるため、引き渡しの際に記録の写しを受け取り、ご自身で保管しておくことをおすすめします。
      </p>
      <p>
        処理が行われたかを後から目で見て確かめることは困難です。協会は、現在の薬剤は無色透明のものが多く見ただけでは分からないこと、
        薬剤の分析は可能だが費用がかかることを回答しています（
        <a href={faq(2688)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>・
        <a href={faq(2644)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
      </p>

      <h2>築5年前後：点検と再処理を検討する</h2>
      <p>
        新築時の処理から5年が、仕様書上の再処理の目安です。再処理を依頼する前に床下の点検を受け、被害の有無と床下の状態を確認してください。
        点検を受ける季節の考え方は<Link href="/articles/shiroari-tenken-jiki/">点検の時期</Link>でご説明しています。
      </p>
      <p>
        協会の仕様書は、床下の土壌と木部に薬剤を処理する方法のほかに、
        建物の周囲に容器を配置して定期的に訪問点検を行い、シロアリを確認した容器にベイト剤を投与するベイト工法を定めています。違いは
        <Link href="/articles/shiroari-baria-beito/">バリア工法とベイト工法の違い</Link>にまとめています。
        協会は部分的な施工で家全体を守ることは難しいと回答しているため（
        <a href={faq(2677)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）、
        施工範囲が家全体か一部かも見積もりでご確認ください。
      </p>

      <h2>再処理をしないまま5年以上経過している場合</h2>
      <p>
        築年数が経過していても、再処理の時期を過ぎたことだけで被害の有無は判断できません。
        東京都保健医療局は、被害に気づくサインとして、床の沈み、木材をたたいたときの空洞音、蟻道（シロアリが移動のために作る通路）を挙げています（
        <a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>
        ・2026年12月27日確認）。症状ごとの見方は<Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>でご紹介しています。
      </p>
      <p>
        一方、協会は、建物の土台部分や床下の被害はなかなか発見しにくいため、定期的な調査を行うよう案内しています（
        <a href={faq(2274)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        サインが見当たらない場合も、まず点検で現状を確認し、そのうえで再処理を検討することをおすすめします。
      </p>
      <p>
        なお、国民生活センターは、「点検させてほしい」と訪問してくる業者には応対せず、その場で契約しないよう呼びかけています（
        <a href="https://www.kokusen.go.jp/news/data/n-20180301_1.html" target="_blank" rel="noopener noreferrer">国民生活センター「点検商法」2018年3月1日公表</a>
        ・2026年12月27日確認）。
        手口と対処は<Link href="/articles/shiroari-houmon-hanbai/">訪問販売・点検商法のトラブルと対処</Link>にまとめています。
      </p>

      <h2>中古住宅：履歴が分からなければ点検で確認する</h2>
      <p>
        中古住宅では、前の所有者がいつ防除処理をしたか分からない場合があります。その場合は年数を推測せず、点検で現状を確認することをおすすめします。
      </p>
      <p>
        協会は、既存住宅を対象とする「蟻害・腐朽検査制度」を設けています。協会が認定した蟻害・腐朽検査士が、
        目視・打診などの非破壊検査と床下の温湿度・木材の含水率などの環境検査を行い、協会が定めた様式の報告書で結果を報告する制度です。
        協会は利用場面として、次のような例を挙げています。
      </p>
      <ul>
        <li>中古住宅の売買前に、シロアリ等の被害が無いことを証明したい</li>
        <li>新築以来、シロアリの防除施工をしていない</li>
        <li>近隣でシロアリの被害が出ている</li>
        <li>リフォーム前に劣化具合を把握したい</li>
      </ul>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会
        <a href={KENSA} target="_blank" rel="noopener noreferrer">「蟻害・腐朽検査制度」</a>
        （2026年12月27日確認）
      </p>
      <p>
        購入前に点検を行う時期や進め方は<Link href="/articles/chuuko-juutaku-inspection/">中古住宅購入時のシロアリインスペクション</Link>をご覧ください。
      </p>

      <h2>リフォーム時：工事の順序と保証を確認する</h2>
      <p>
        協会は、リフォーム中にシロアリが見つかった場合について、被害部分の部材を交換するなら交換後に施工するほうが二度手間にならず、
        リフォーム後に施工できない部分ができる場合は先に施工したほうがよいと回答しています。
        状況によって異なるため、リフォーム業者とシロアリ業者の立ち会いのもとで打ち合わせを行うよう案内しています（
        <a href={faq(2684)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
      </p>
      <p>
        また、防除処理の後に部材を交換する場合は、通常は交換部分に再度施工が必要で、無断でリフォームすると保証が無効になる場合があるとしています（
        <a href={faq(2692)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        保証の範囲や条件は<Link href="/articles/shiroari-hosho-naiyou/">「5年保証」は何を保証するのか</Link>でご確認いただけます。
        お住まいの地域の対象種は<Link href="/area/">エリア別ページ</Link>でご確認ください。
      </p>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会
        <a href={SHIYOUSHO} target="_blank" rel="noopener noreferrer">「防除施工標準仕様書（令和8年10月版）」</a>
        、同「よくある質問」、e-Gov法令検索
        <a href={EGOV_REI} target="_blank" rel="noopener noreferrer">「建築基準法施行令」第49条</a>
        （いずれも2026年12月27日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
