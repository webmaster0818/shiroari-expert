import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-bojo-sekoushi")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-bojo-sekoushi/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const SEKOUSHI = "https://www.hakutaikyo.or.jp/jigyou/sekoushi";
const JYUKEN = "https://www.hakutaikyo.or.jp/jigyou/sekoushi/sekoushi_jyuken";
const SHIKAKU = "https://www.hakutaikyo.or.jp/jigyou/sekoushi/sekoushi_shikaku";
const KITEI = "https://www.hakutaikyo.or.jp/contents/uploads/sekoshikitei.pdf";
const SEARCH = "https://www.hakutaikyo.or.jp/boujosekoushi";

const REGIONS: { name: string; total: number; prefs: string }[] = [
  { name: "北海道", total: 13, prefs: "北海道 13" },
  { name: "東北", total: 144, prefs: "青森 11・岩手 23・宮城 41・秋田 13・山形 15・福島 41" },
  { name: "関東", total: 788, prefs: "茨城 58・栃木 50・群馬 64・埼玉 146・千葉 67・東京 307・神奈川 96" },
  { name: "中部", total: 524, prefs: "新潟 49・富山 19・石川 28・福井 22・山梨 11・長野 67・岐阜 34・静岡 119・愛知 175" },
  { name: "近畿", total: 508, prefs: "三重 48・滋賀 24・京都 47・大阪 230・兵庫 74・奈良 29・和歌山 56" },
  { name: "中国", total: 227, prefs: "鳥取 29・島根 29・岡山 57・広島 67・山口 45" },
  { name: "四国", total: 97, prefs: "徳島 13・香川 22・愛媛 40・高知 22" },
  { name: "九州・沖縄", total: 698, prefs: "福岡 199・佐賀 47・長崎 70・熊本 87・大分 37・宮崎 58・鹿児島 130・沖縄 70" },
];

const faqs: FaqItem[] = [
  {
    question: "しろあり防除施工士は国家資格ですか？",
    answer:
      "日本しろあり対策協会は、しろあり防除施工士は協会で認定している資格であり、国家資格ではないと回答しています。協会の会員以外でも取得できます。",
  },
  {
    question: "シロアリ駆除をするのに資格は必要ですか？",
    answer:
      "協会は、シロアリ駆除に法律で義務付けられている資格は特にないと回答しています。そのうえで、協会は独自に「しろあり防除施工士制度」を設けており、会員は必ずこの資格を保有して施工にあたっているとしています。",
  },
  {
    question: "来た業者が施工士かどうかを確かめる方法はありますか？",
    answer:
      "協会の「しろあり防除施工士規程」は、施工士は協会が発行する施工士証を携帯し、関係人の請求があったときは提示しなければならないと定めています。また、協会のホームページの「しろあり防除施工士をさがす」で、情報公開を希望した施工士の登録番号・氏名・登録事業所を検索できます。",
  },
  {
    question: "資格に有効期限はありますか？",
    answer:
      "規程では、登録は3年間有効（初回は3年6か月）とされています。更新するには、有効期限の年に協会の「しろあり防除施工講習会」を受講する必要があります。",
  },
];

export default function Page() {
  const total = REGIONS.reduce((s, r) => s + r.total, 0);
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-07" updatedAt="2026-12-07">
      <FaqJsonLd items={faqs} />
      <p>
        しろあり防除施工士は、公益社団法人日本しろあり対策協会が<strong>昭和39年に創設</strong>した、シロアリの防除施工を行う技術者の資格です（
        <a href={SEKOUSHI} target="_blank" rel="noopener noreferrer">協会「しろあり防除施工士」</a>）。
        協会は、この資格は<strong>協会で認定している資格であり、国家資格ではない</strong>と回答しています（
        <a href={faq(2707)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        また、シロアリ駆除に<strong>法律で義務付けられている資格は特にない</strong>としています（
        <a href={faq(2708)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        本記事では、資格の中身と取得・更新の流れを協会の規程と案内でご説明し、協会の検索ページで公開されている施工士の人数を当サイトで都道府県別に集計した結果をお示しします。
      </p>

      <h2>しろあり防除施工士に定められている義務</h2>
      <p>
        協会の「しろあり防除施工士規程」は、施工士の義務を次のように定めています（
        <a href={KITEI} target="_blank" rel="noopener noreferrer">しろあり防除施工士規程（PDF）</a>第3条）。
      </p>
      <ul>
        <li>協会が認定したシロアリ防除薬剤を使い、協会が定めた防除施工標準仕様書に従って、予防または駆除の施工を確実かつ安全に行うこと</li>
        <li>協会が発行する<strong>しろあり防除施工士証を携帯し、関係人の請求があったときは提示すること</strong></li>
        <li>事業所または所属する営業所の、公衆の見やすい場所に登録証を掲示すること</li>
      </ul>
      <p>
        見積もりや点検に来た担当者が施工士を名乗る場合は、施工士証の提示を求めることができます。
        協会の会員は必ずこの資格を保有して施工にあたっているとされています（協会Q&amp;A）。
        協会が認定している薬剤の内容は<Link href="/articles/shiroari-yakuzai/">シロアリ駆除の薬剤</Link>で、
        仕様書にもとづく工法の違いは<Link href="/articles/shiroari-baria-beito/">バリア工法とベイト工法の違い</Link>でご説明しています。
      </p>

      <h2>取得の流れと更新</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>項目</th><th>協会の案内・規程の内容</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>受験資格</td>
              <td>しろあり防除講習会を受講し、最終学歴に応じた実務経験年数を満たすこと（大学卒0年・短大/専門学校卒1年以上・高校卒2年以上・中学校卒4年以上）。講習会は受験資格のない方も受講可能</td>
            </tr>
            <tr>
              <td>実務経験に数える業務</td>
              <td>シロアリの防除施工・施工管理・防除設計、シロアリ被害状況の調査、防除に関する研究・教育・コンサルタント業務</td>
            </tr>
            <tr>
              <td>試験科目（筆記）</td>
              <td>シロアリの生態／木材と腐朽／防除薬剤／防除施工／建築に関する知識。1科目でも合格基準点を下回ると不合格</td>
            </tr>
            <tr>
              <td>日程の目安</td>
              <td>11月下旬〜申込受付、1月下旬〜2月上旬に講習会（WEB講習と東京・大阪・福岡）、3月上旬に試験（東京・埼玉・大阪・福岡・沖縄）、4月上旬に合格発表、6月頃に登録証送付</td>
            </tr>
            <tr>
              <td>費用（協会の案内ページの掲載額）</td>
              <td>講習会受講料25,000円・受験料15,000円・登録料12,000円</td>
            </tr>
            <tr>
              <td>有効期間と更新</td>
              <td>登録は3年間有効（初回は3年6か月）。有効期限の年に「しろあり防除施工講習会」（3年に一度）を受講して更新</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：日本しろあり対策協会
        <a href={JYUKEN} target="_blank" rel="noopener noreferrer">「しろあり防除施工士のご案内」</a>・
        <a href={SHIKAKU} target="_blank" rel="noopener noreferrer">「しろあり防除施工士の方へ」</a>・
        <a href={KITEI} target="_blank" rel="noopener noreferrer">「しろあり防除施工士規程」（PDF）</a>（いずれも2026年12月7日確認）。
        案内ページには令和4年の実施スケジュールも掲載されているため、日程と費用は受験する年の申込案内でご確認ください。
      </p>
      <p>
        協会は、このほかに建物のシロアリ・腐朽被害を調べる「蟻害・腐朽検査士」の講習も行っています。
        中古住宅の売買時の検査については<Link href="/articles/chuuko-juutaku-inspection/">中古住宅のシロアリ確認</Link>をご覧ください。
      </p>

      <h2>都道府県別：公開されている施工士の人数</h2>
      <p>
        協会のホームページの<a href={SEARCH} target="_blank" rel="noopener noreferrer">「しろあり防除施工士をさがす」</a>は、
        情報公開を希望した施工士の登録番号・氏名・登録事業所を検索できるページです（令和8年6月1日現在の情報）。
        当サイトで、事業所住所に都道府県名を入れて47都道府県を検索し、検索結果の件数を地域ごとに集計しました。
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>地域</th><th>件数</th><th>都道府県別の件数</th></tr>
          </thead>
          <tbody>
            {REGIONS.map((r) => (
              <tr key={r.name}>
                <td>{r.name}</td>
                <td>{r.total.toLocaleString()}</td>
                <td>{r.prefs}</td>
              </tr>
            ))}
            <tr>
              <td><strong>合計</strong></td>
              <td><strong>{total.toLocaleString()}</strong></td>
              <td>登録番号の重複を除くと2,998名</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：日本しろあり対策協会「しろあり防除施工士をさがす」（令和8年6月1日現在の情報）を2026年12月7日に当サイトが検索・集計。
        情報公開を希望していない施工士は検索できないため、登録者の総数ではありません。件数は登録事業所の住所による集計です。
      </p>
      <p>
        件数が多いのは東京都（307件）・大阪府（230件）・福岡県（199件）・愛知県（175件）・埼玉県（146件）・鹿児島県（130件）で、
        少ないのは青森県・山梨県（各11件）、北海道・秋田県・徳島県（各13件）でした。
        地域別では関東（788件）が最も多く、九州・沖縄（698件）がこれに続きます。
        お住まいの地域にどのシロアリがいるかは<Link href="/articles/shiroari-shurui-bunpu/">シロアリの種類</Link>でご確認いただけます。
      </p>
      <p>
        資格の有無は業者を選ぶ際の確認事項の一つですが、資格だけで施工内容や費用の妥当性が分かるわけではありません。
        見積もりの比べ方は<Link href="/articles/shiroari-gyousha-erabikata/">シロアリ駆除業者の選び方</Link>と
        <Link href="/articles/shiroari-aimitsumori/">シロアリ駆除の相見積もりの取り方</Link>でご説明しています。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
