import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getProvider } from "../../lib/providers";
import { ArticleMeta } from "../../lib/articles";

const p = getProvider("shiroari-110")!;

const meta: ArticleMeta = {
  slug: "shiroari-110",
  shortTitle: "シロアリ110番の口コミ",
  title:
    "シロアリ110番の口コミ・評判は？加盟店の仕組み・料金・保証を公式情報とレビューで検証【2026年12月】",
  description:
    "シロアリ110番の良い口コミ・気になる口コミを出典付きで整理。施工は加盟店が行う取次ぎ型の仕組み、1㎡1,320円・66㎡以下一律88,000円の料金と含まれる範囲、保証、平均費用まで公式情報で解説します。",
  category: "口コミ",
};

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/reviews/shiroari-110/" },
  openGraph: {
    title: meta.title,
    description: meta.description,
    images: ["/images/reviews/shiroari-110-official.webp"],
  },
};

const faqs: FaqItem[] = [
  {
    question: "シロアリ110番の料金はいくらですか？",
    answer:
      "公式では1㎡あたり1,320円（税込）と明記されています。ただし66㎡以下は一律88,000円（税込）のため、被害が狭い場合は割高に感じることがあります。運営会社の集計では2025年の施工4,468件の平均は192,838円でした。他社の料金は各社の公式サイトや見積もりで確認してください。正確な金額は現地調査後の見積もりで確認してください。",
  },
  {
    question: "シロアリ110番はどんな会社が運営していますか？",
    answer:
      "シェアリングテクノロジー株式会社が運営する、問い合わせを全国の加盟店（公式は北海道から沖縄まで全エリア対応と案内）に取り次ぐサービスです。シロアリ110番だけの加盟店数は、公式サイト・運営会社のIR資料では公表されていません（2026年11月30日確認）。実際の施工は加盟店が行い、利用規約上、運営会社は利用者と加盟店の契約の当事者にはなりません（契約・キャンセル・苦情は加盟店に直接）。",
  },
  {
    question: "口コミで多い不満点は何ですか？",
    answer:
      "出典によって異なります。マイナビ農業の記事（2025年3月）では「加盟店によって対応や質に差がある」という内容が最も多いとされています。一方、専門家の相談室が2025年4月に行った25人のアンケートを当サイトで分類すると、悪かった点は「料金の高さ」が10件で最多でした。公式の口コミ調査でも、想定より高くなった、予約時間に遅れて来た、といった不満が紹介されています（2026年12月24日確認）。",
  },
  {
    question: "保証やアフターサービスはありますか？",
    answer:
      "公式のトップページでは「施工後最長10年間の保証」と案内され、「作業内容や加盟店によって対応できない場合がございます」と注記されています。同じ公式サイトのFAQと料金ページでは保証期間は5年間と案内されているため、10年は条件を満たした場合の上限と考え、自宅の施工が何年保証になるかは見積もりの段階で確認するのが確実です。保証するのは施工した加盟店で、期間や内容は加盟店により異なる場合があるため、契約前に書面でご確認ください。また公式サイトでは、作業中の床の傷や作業完了後に見つかった欠陥などに備えて「請負賠償保険」に加入していると案内されています（2026年11月20日確認）。補償の範囲や請求の窓口は、契約時に加盟店へご確認ください。",
  },
  {
    question: "見積もりだけでも依頼できますか？",
    answer:
      "現地調査・見積もりは原則無料と案内されています（エリア・加盟店によっては事前確認のうえ調査費がかかる場合あり）。電話（24時間365日受付）またはWebから依頼でき、公式の料金ページでは、都道府県と建物1階の面積を選ぶとWeb上で費用の目安を確認できます。公式は相見積もりを歓迎するとしており、見積もり後のキャンセルは無料、見積もり確定後の追加料金は発生しないと案内されています（2026年11月20日確認）。複数社からの相見積もりをおすすめします。",
  },
  {
    question: "被害が一部だけでも、その部分だけ頼めますか？",
    answer:
      "公式では、被害の拡大を防ぐため部分施工はできず建物全体を施工すると案内されています。66㎡以下は一律88,000円（税込）です。",
  },
  {
    question: "料金は敷地面積と施工した面積のどちらで計算しますか？",
    answer:
      "公式サイトのよくある質問では「実際に駆除を行った平米で料金を計算」すると案内されています。最低金額は66平米80,000円（税込88,000円）で、建物全体の駆除を行うとされています。対応エリア・加盟店により記載の価格で対応できない場合があるとの注記があるため、施工する面積と金額は見積書でご確認ください（2026年12月10日確認）。",
  },
  {
    question: "使用する薬剤の安全性や効果の期間はどう案内されていますか？",
    answer:
      "公式サイトのよくある質問では、日本しろあり対策協会で認定された薬剤を使用し、施工後であれば薬剤処理をした部分に触れても問題ないと案内されています。薬剤の効果は「通常、5年程度」で、薬剤の種類によって若干異なるとされています（2026年12月10日確認）。小さなお子様やペット、化学物質に敏感なご家族がいる場合は、使用する薬剤の名称と施工時の注意点を、見積もりの段階で加盟店にご確認ください。",
  },
  {
    question: "10年保証を選ぶと料金は変わりますか？",
    answer:
      "シロアリ110番の公式サイトには、10年保証を付けた場合の料金は書かれていません。参考になるのは、同じ企業グループで施工を行うアズサポートの公式料金です。5年保証プランが1㎡1,320円、10年保証プランが1㎡1,980円（いずれも税込）で、10年保証プランでは5年目の点検時に必要に応じて薬剤を再散布すると案内されています（2026年12月24日確認）。シロアリ110番に依頼した場合の担当会社・保証年数・金額は、見積もりの段階でご確認ください。",
  },
  {
    question: "見積もり後に追加料金はかかりますか？",
    answer:
      "公式では正式な見積もり後の追加料金はかからないと案内されています。ただし障害物の移動・清掃、穴あけ・ハツリ作業、食害を受けた柱の補強は事前説明のうえ別料金で、見積もり後に要望を追加した場合も別途費用がかかることがあります。",
  },
  {
    question: "支払いはいつ・どうやって行いますか？",
    answer:
      "公式の案内では、支払いは作業の完了後が基本です。ただし、公式の口コミ調査ページには「対応加盟店によって、作業前に料金の支払いをお願いする場合がある」との注記があります。支払い方法は現金のほかクレジットカードにも対応していますが、一部の加盟店・エリアでは使えません。支払いの時期・方法・期限は、見積もりの段階で加盟店にご確認ください（2026年12月24日確認）。",
  },
  {
    question: "シロアリ110番は苦情が多いのですか？",
    answer:
      "シロアリ110番だけの苦情件数を公的機関が公表したデータは確認できませんでした（2026年10月15日時点）。運営会社の自社調査（2025年・498件）の総合満足度は4.7点ですが、同じページに費用や連絡についての不満の声も掲載されています。運営会社の決算説明資料のグラフでは、お客様からのクレーム率は2026年9月期の各四半期とも0.2%前後です。ただし全サービスの合計で、シロアリ110番だけの数値ではありません（2026年12月24日確認）。",
  },
  {
    question: "トラブルになったらどこに相談すればよいですか？",
    answer:
      "利用規約上、契約・苦情・キャンセルの窓口は施工した加盟店です。話し合いで解決しない場合は、消費者庁の消費者ホットライン（188）に電話すると、最寄りの消費生活センターなどの案内を受けられます。",
  },
];

function Stars({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <span aria-hidden className="text-accent tracking-tight">
      {"★".repeat(full)}
      {half ? "☆" : ""}
      <span className="text-border">{"★".repeat(5 - full - (half ? 1 : 0))}</span>
    </span>
  );
}

type VoiceRow = { point: string; trend: string; source: string };

const GOOD_VOICES: VoiceRow[] = [
  { point: "料金", trend: "費用に納得できた、予想より安かった、見積もりから金額が変わらなかった", source: "公式調査・マイナビ農業" },
  { point: "対応の速さ", trend: "連絡してすぐに調査・施工まで進んだ", source: "公式調査・マイナビ農業・相談室（25件中7件）" },
  { point: "説明・作業", trend: "説明が分かりやすい、作業が丁寧、施工の前後を写真で見せてもらえた", source: "公式調査・マイナビ農業・相談室" },
  { point: "受付", trend: "質問に丁寧に答えてもらえた、電話がすぐにつながった", source: "公式調査・マイナビ農業" },
];

const BAD_VOICES: VoiceRow[] = [
  { point: "料金", trend: "電話やサイトで見た金額より高くなった、総額が高いと感じた", source: "公式調査・相談室（25件中10件）" },
  { point: "加盟店の差", trend: "紹介される会社によって対応や質にばらつきがある、説明が足りない", source: "マイナビ農業（悪い口コミで最多と記載）・公式調査・相談室（25件中2件）" },
  { point: "時間・連絡", trend: "予約の時間に遅れて来た、遅れるという連絡が遅い", source: "公式調査" },
  { point: "予約の取りにくさ", trend: "繁忙期は現地調査まで時間がかかる、希望の日時が取りにくい", source: "マイナビ農業・相談室（25件中2件）" },
  { point: "受付", trend: "担当者によって印象が違う、折り返しが遅い、夜中に連絡が来た", source: "公式調査" },
  { point: "調査後の営業", trend: "調査後の営業がやや強いと感じた", source: "相談室（25件中1件）" },
];

function VoiceTable({ rows }: { rows: VoiceRow[] }) {
  return (
    <div className="not-prose overflow-x-auto my-5">
      <table className="w-full text-sm border-collapse bg-white">
        <thead>
          <tr className="bg-muted-bg">
            <th className="text-left p-3 border-b border-border w-32">論点</th>
            <th className="text-left p-3 border-b border-border">声の傾向（当サイトの要約）</th>
            <th className="text-left p-3 border-b border-border">出典</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((v) => (
            <tr key={v.point} className="border-b border-border">
              <td className="p-3 align-top font-bold">{v.point}</td>
              <td className="p-3 align-top">{v.trend}</td>
              <td className="p-3 align-top text-muted">{v.source}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const TOC = [
  ["about", "シロアリ110番とは（運営会社と基本情報）"],
  ["shikumi", "取次ぎ型の仕組み（施工・契約・保証は加盟店）"],
  ["rating", "口コミから見た総合評価"],
  ["price", "料金と他社との比べ方"],
  ["include", "料金に含まれるもの・含まれないもの"],
  ["reviews", "口コミ・評判の傾向（良い声・悪い声）"],
  ["survey25", "第三者アンケート25件の内訳（当サイト集計）"],
  ["official-voice", "公式の口コミ調査に載っている不満（項目別）"],
  ["kujo", "苦情・評判に関する公開情報"],
  ["source", "口コミ情報の見方（出典ごとの特徴）"],
  ["merit", "口コミからわかったメリット"],
  ["demerit", "口コミからわかったデメリット・注意点"],
  ["who", "向いている方・向いていない方"],
  ["flow", "申し込みから施工までの流れ"],
  ["trouble", "トラブルになったときの相談先"],
  ["faq", "よくある質問"],
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} basePath="reviews" updatedAt="2026-12-24">
      <FaqJsonLd items={faqs} />

      {/* 結論 */}
      <div className="not-prose border border-border rounded-md p-5 mb-8 bg-white">
        <p className="font-bold text-primary-dark mb-3">シロアリ110番の評判の結論（2026年12月24日確認）</p>
        <ul className="text-sm space-y-2 list-disc pl-5 text-foreground/85 leading-relaxed">
          <li><strong>良い評判</strong>：対応の速さ、説明の丁寧さ、費用への納得感。公式調査（2025年・498件）の総合満足度は5点満点中4.7点です（運営会社の自社調査）。</li>
          <li><strong>悪い評判</strong>：想定より高くなった、加盟店によって対応に差がある、予約時間に遅れて来た。</li>
          <li><strong>料金</strong>：1㎡1,320円、66㎡以下は一律88,000円（税込）。2025年の施工4,468件の平均は192,838円です。</li>
          <li><strong>依頼前に確認すること</strong>：総額、担当する加盟店名、保証の年数、支払いの時期。</li>
        </ul>
      </div>

      {/* 目次 */}
      <nav className="not-prose border border-border rounded-md p-5 mb-10 bg-white" aria-label="目次">
        <p className="font-bold text-primary-dark mb-3">目次</p>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-primary marker:text-muted">
          {TOC.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <h2 id="about">シロアリ110番とは（運営会社と基本情報）</h2>
      <p>
        シロアリ110番は、<strong>{p.operator}</strong>が運営する
        シロアリ駆除のマッチング型サービスです。{p.tagline}。
        全国に問い合わせ窓口を持ち、依頼が入ると地域の加盟店が現地調査・施工を担当する仕組みになっています。
      </p>
      <p>
        公式サイトでは、同社に寄せられたシロアリ被害のデータをもとに都道府県別の発生状況を指数化した「
        <a href="https://www.sharing-tech.co.jp/shiroari/report/" target="_blank" rel="noopener noreferrer">シロアリ発生指数</a>
        」を公開しています。2026年度は4月17日〜8月31日に平日11時に更新され、現在は被害のピークを過ぎたため更新を停止しており、2027年4月ごろに再開予定と案内されています（2026年12月10日確認）。運営会社が自社のデータから算出した指数であり、公的な統計ではない点にご留意ください。
      </p>

      <figure className="not-prose my-6 text-center">
        <a
          href={p.affiliateUrl ?? p.url}
          target="_blank"
          rel="nofollow noopener"
          className="inline-block"
        >
          <img
            src={p.affiliateBanner ?? "/images/reviews/shiroari-110-official.webp"}
            alt="シロアリ110番"
            width={300}
            height={250}
            loading="lazy"
            className="inline-block rounded-md border border-border"
          />
        </a>
        <figcaption className="text-xs text-muted mt-2 text-center">
          シロアリ110番（PR）／公式サイト：
          <a
            href={p.affiliateUrl ?? p.url}
            target="_blank"
            rel="nofollow noopener"
            className="underline"
          >
            {p.url}
          </a>
        </figcaption>
      </figure>

      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <tbody>
            {[
              ["運営会社", p.operator],
              ["対応エリア", p.areas],
              ["料金の目安", p.fee],
              ["保証", p.warranty],
              ["電話受付", p.phone],
            ].map(([k, v]) => (
              <tr key={k} className="border-b border-border">
                <th className="text-left bg-muted-bg font-bold p-3 w-32 align-top">{k}</th>
                <td className="p-3">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="shikumi">取次ぎ型の仕組み（施工・契約・保証は加盟店）</h2>
      <p>
        シロアリ110番は、問い合わせを受けて<strong>全国の加盟店</strong>に取り次ぐサービスです（公式は「北海道から沖縄まで全エリア対応可能」と案内。シロアリ110番だけの加盟店数は公表されていません。運営会社の決算説明資料にある「約7,600社」は140以上のジャンルを合わせた数です・2026年11月30日確認）。
        現地調査・施工を行うのは加盟店で、公式の利用規約（第8条）では、運営会社は利用者と加盟店の
        <strong>契約の当事者にはならず</strong>、契約・問い合わせ・苦情・キャンセルは加盟店に直接行うと定められています。
        保証も施工した加盟店によるものです。「加盟店によって対応に差がある」という口コミが見られるのは、この仕組みが背景にあります。
      </p>
      <p>
        加盟店は、日本しろあり対策協会の「しろあり防除施工標準仕様書」に沿った施工方法を採用していると公式は案内しています。
        どの加盟店が来るか・保証の期間と範囲は、見積もりの段階で書面で確認しておくと安心です。
      </p>

      <p>
        加盟店とは別に、同じ企業グループのアズサポートもシロアリの施工を行っています。シロアリ110番の公式サイトからもリンクされており、運営会社の決算説明資料では「自社施工の主軸」とされています。
        アズサポートの公式料金は次のとおりです。シロアリ110番に依頼した場合に、どの会社が担当するかは公式に書かれていないため、10年保証の費用を考える際の参考としてご覧ください。
      </p>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse bg-white">
          <thead>
            <tr className="bg-muted-bg">
              <th className="text-left p-3 border-b border-border">アズサポートのプラン</th>
              <th className="text-left p-3 border-b border-border">料金（税込）</th>
              <th className="text-left p-3 border-b border-border">100㎡で計算した場合</th>
              <th className="text-left p-3 border-b border-border">点検・再散布</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border">
              <td className="p-3">5年保証プラン</td>
              <td className="p-3 font-bold text-primary-dark">1㎡ 1,320円</td>
              <td className="p-3">132,000円</td>
              <td className="p-3">毎年の点検付き</td>
            </tr>
            <tr className="border-b border-border">
              <td className="p-3">10年保証プラン</td>
              <td className="p-3 font-bold text-primary-dark">1㎡ 1,980円</td>
              <td className="p-3">198,000円</td>
              <td className="p-3">毎年の点検付き。5年目の点検時に、必要に応じて薬剤を再散布</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted">
        ※ 出典：<a href="https://az-support.co.jp/pest/termites/" target="_blank" rel="noopener noreferrer" className="underline">アズサポート 公式・シロアリ駆除・予防</a>（2026年12月24日確認）。100㎡の金額は当サイトが単価に面積を掛けた計算値で、オプション工事を含みません。現場状況により金額・保証プランが変わる場合があると案内されています。
      </p>

      <h2 id="rating">口コミから見た総合評価</h2>
      <p>
        運営会社が2025年の利用者<strong>498件</strong>に行った調査では、総合満足度は<strong>4.7点（5点満点）</strong>でした。
        項目別では対応スピードが4.8点、費用・品質・コールセンターがそれぞれ4.6点です。
        ただし運営会社自身の調査である点に注意が必要で、第三者の調査記事では「加盟店による差」「繁忙期の待ち時間」などの不満も挙がっています。
      </p>
      <div className="not-prose grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
        {[
          ["総合満足度", 4.7],
          ["対応スピード", 4.8],
          ["費用", 4.6],
          ["品質", 4.6],
        ].map(([label, val]) => (
          <div key={label as string} className="border border-border rounded-md p-4 bg-white text-center">
            <p className="text-xs text-muted mb-1">{label}</p>
            <p className="font-display text-2xl font-bold text-primary-dark">
              {(val as number).toFixed(1)}
            </p>
            <Stars value={val as number} />
          </div>
        ))}
      </div>
      <p className="text-xs text-muted">
        ※ 出典：<a href="https://www.sharing-tech.co.jp/shiroari/shiroari110-reviews/" target="_blank" rel="noopener noreferrer" className="underline">シロアリ110番 公式・利用者の口コミ調査（2025年・498件）</a>（2026年12月24日確認）。運営会社による自社調査です。
      </p>

      <h2 id="price">料金と他社との比べ方</h2>
      <p>
        シロアリ110番の料金は、公式で<strong>1㎡あたり1,320円（税込）</strong>、<strong>66㎡以下は一律88,000円（税込）</strong>と明記されています。
        口コミでは、見積もりから金額が変わらなかったという声がある一方、電話やサイトで見た金額より高くなったという声もあります。最終的な金額は、必ず見積書でご確認ください。
        他社の料金は、各社の公式サイトや見積もりで確認してください。
      </p>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-muted-bg">
              <th className="text-left p-3 border-b border-border">項目</th>
              <th className="text-left p-3 border-b border-border">シロアリ110番</th>
              <th className="text-left p-3 border-b border-border">他の業者</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border">
              <td className="p-3">単価の目安</td>
              <td className="p-3 font-bold text-primary-dark">1㎡ 1,320円（税込）</td>
              <td className="p-3">業者により異なる（各社の公式サイト・見積もりで確認）</td>
            </tr>
            <tr className="border-b border-border">
              <td className="p-3">追加費用</td>
              <td className="p-3">見積もり後の追加は原則なしと案内</td>
              <td className="p-3">業者により発生する場合あり</td>
            </tr>
            <tr className="border-b border-border">
              <td className="p-3">注意点</td>
              <td className="p-3">66㎡以下は一律88,000円（税込）・部分施工は不可</td>
              <td className="p-3">—</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted">
        ※ 金額は公式の表示にもとづく目安です。被害状況・床面積・建物構造で変動し、金額を保証するものではありません。
      </p>
      <p>
        公式サイトのよくある質問では、料金は敷地面積ではなく<strong>実際に駆除を行った平米</strong>で計算すると案内されています（最低金額は66平米80,000円・税込88,000円）。
        また公式の料金ページには、次の3件の施工事例が金額つきで掲載されています。同じ約82㎡でも、予防と駆除で金額が異なります。
      </p>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse bg-white">
          <thead>
            <tr className="bg-muted-bg">
              <th className="text-left p-3 border-b border-border">地域</th>
              <th className="text-left p-3 border-b border-border">施工内容</th>
              <th className="text-left p-3 border-b border-border">面積（公式の表記）</th>
              <th className="text-left p-3 border-b border-border">築年数</th>
              <th className="text-left p-3 border-b border-border">施工費用（税込）</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["兵庫県高砂市", "シロアリ予防", "約58㎡", "12年", "88,000円"],
              ["京都府木津川市", "シロアリ予防", "約82㎡", "50年", "110,000円"],
              ["愛知県岡崎市", "シロアリ駆除", "約82㎡", "45年", "165,000円"],
            ].map(([area, kind, size, age, fee]) => (
              <tr key={area} className="border-b border-border">
                <td className="p-3">{area}</td>
                <td className="p-3">{kind}</td>
                <td className="p-3">{size}</td>
                <td className="p-3">{age}</td>
                <td className="p-3 font-bold text-primary-dark">{fee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted">
        ※ 出典：<a href="https://www.sharing-tech.co.jp/shiroari/price/" target="_blank" rel="noopener noreferrer" className="underline">シロアリ110番 公式・料金</a>（施工事例）／
        <a href="https://www.sharing-tech.co.jp/shiroari/" target="_blank" rel="noopener noreferrer" className="underline">公式トップ・よくあるご質問</a>（2026年12月10日確認）。いずれも戸建て住宅の事例で、面積は公式の表記（敷地面積）のまま掲載しています。
      </p>

      <h2 id="include">料金に含まれるもの・含まれないもの</h2>
      <p>公式の料金ページでは、料金に含まれる範囲と別料金の作業が次のように明記されています（2026年12月24日確認）。</p>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse bg-white">
          <tbody>
            <tr className="border-b border-border">
              <th className="text-left bg-muted-bg font-bold p-3 w-36 align-top">含まれるもの</th>
              <td className="p-3">現地調査・出張費用・薬剤費用・建物の養生・木部処理・土壌処理</td>
            </tr>
            <tr className="border-b border-border">
              <th className="text-left bg-muted-bg font-bold p-3 align-top">別料金（事前に説明・見積もり）</th>
              <td className="p-3">床下の障害物の移動や清掃／薬剤注入のための穴あけ・コンクリートのハツリ作業／食害を受けた柱の補強</td>
            </tr>
            <tr className="border-b border-border">
              <th className="text-left bg-muted-bg font-bold p-3 align-top">追加料金</th>
              <td className="p-3">正式な見積もり後の追加料金はなし（見積もり後に要望を追加した場合は別途）</td>
            </tr>
            <tr className="border-b border-border">
              <th className="text-left bg-muted-bg font-bold p-3 align-top">実際の費用の目安</th>
              <td className="p-3">運営会社の集計で、2025年の施工4,468件の平均は192,838円</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted">
        ※ 出典：<a href="https://www.sharing-tech.co.jp/shiroari/price/" target="_blank" rel="noopener noreferrer" className="underline">シロアリ110番 公式・料金</a>／
        <a href="https://www.sharing-tech.co.jp/shiroari/shiroari110-reviews/" target="_blank" rel="noopener noreferrer" className="underline">公式・利用者の口コミ調査</a>。エリア・加盟店によっては公式の価格で対応できない場合があります。
      </p>

      <h2 id="reviews">口コミ・評判の傾向（良い声・悪い声）</h2>
      <p>
        公式の口コミ調査と第三者の記事2件に載っている声を、論点ごとに当サイトで要約しました。口コミの文章は転載していません。原文は各出典でご確認ください。
      </p>

      <h3>良い口コミの傾向</h3>
      <VoiceTable rows={GOOD_VOICES} />

      <figure className="not-prose my-6">
        <img
          src="/images/reviews/shiroari-110-reviews.webp"
          alt="シロアリ110番 公式サイトの利用者レビューページ"
          width={1600}
          height={1000}
          loading="lazy"
          className="w-full rounded-md border border-border"
        />
        <figcaption className="text-xs text-muted mt-2 text-center">
          公式サイトでは約500人の利用者口コミ調査の結果が公開されている（
          <a href="https://www.sharing-tech.co.jp/shiroari/shiroari110-reviews/" target="_blank" rel="noopener noreferrer" className="underline">
            公式 利用者レビューページ
          </a>
          ）
        </figcaption>
      </figure>

      <h3>悪い口コミの傾向</h3>
      <VoiceTable rows={BAD_VOICES} />

      <div className="not-prose text-xs text-muted border border-border rounded-md p-4 my-6 leading-relaxed">
        <strong className="text-foreground/80">出典（2026年12月24日確認）：</strong>
        <a href="https://www.sharing-tech.co.jp/shiroari/shiroari110-reviews/" target="_blank" rel="noopener noreferrer" className="underline">公式の口コミ調査（2025年・498件）</a>、
        <a href="https://agri.mynavi.jp/2025_03_20_303239/" target="_blank" rel="noopener noreferrer" className="underline">マイナビ農業の記事（2025年3月・口コミの件数は記載なし）</a>、
        <a href="https://www.sodanshitsu.co.jp/pest-company/shiroari-110/" target="_blank" rel="noopener noreferrer" className="underline">専門家の相談室のアンケート（2025年4月・25人）</a>。
        第三者の記事には広告リンクが含まれます。実際の体験は、担当する加盟店により異なります。
      </div>

      <h2 id="survey25">第三者アンケート25件の内訳（当サイト集計）</h2>
      <p>
        運営会社以外の調査で、回答が1件ずつ公開されているものに、専門家の相談室が2025年4月に行ったインターネットアンケート（利用者25人）があります。
        「悪かった点」の回答を当サイトで分類したところ、<strong>最も多いのは料金の高さ（10件）</strong>でした。
      </p>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse bg-white">
          <thead>
            <tr className="bg-muted-bg">
              <th className="text-left p-3 border-b border-border">悪かった点の分類</th>
              <th className="text-left p-3 border-b border-border w-24">件数</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["料金が高い・割高に感じた", "10件"],
              ["特にない", "6件"],
              ["予約が取りにくい・調査まで時間がかかる", "2件"],
              ["来る業者が分からない・施工が毎回同じとは限らない", "2件"],
              ["その他（調査後の営業、再発、駐車など各1件）", "5件"],
              ["合計", "25件"],
            ].map(([k, v]) => (
              <tr key={k} className="border-b border-border">
                <td className="p-3">{k}</td>
                <td className="p-3 font-bold">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted">
        ※ 出典：<a href="https://www.sodanshitsu.co.jp/pest-company/shiroari-110/" target="_blank" rel="noopener noreferrer" className="underline">専門家の相談室・シロアリ110番</a>（2026年12月24日確認）。1つの回答を1つの分類に数えています。25件と少ないうえ、シロアリ以外の駆除と読める回答も1件含まれるため、目安としてご覧ください。同じページの2026年10月以降の投稿3件は含めていません。
      </p>

      <h2 id="official-voice">公式の口コミ調査に載っている不満（項目別）</h2>
      <p>
        運営会社の口コミ調査ページ（調査期間：2025年1月1日〜12月31日・対象498件）には、満足の声だけでなく、項目ごとに不満の声も掲載されています。内容を要約すると次のとおりです。
      </p>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse bg-white">
          <thead>
            <tr className="bg-muted-bg">
              <th className="text-left p-3 border-b border-border w-36">項目（満足度）</th>
              <th className="text-left p-3 border-b border-border">不満の内容（要約）</th>
              <th className="text-left p-3 border-b border-border">依頼前の対策</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["費用（4.6点）", "想定やネットの情報より高くなった。分割払いなどの融通が利かなかった", "電話での概算は目安と考え、総額と支払い条件を書面で確認する"],
              ["対応品質（4.6点）", "説明が足りず態度が悪い。営業担当と作業員の連絡に行き違いがあった", "加盟店名・担当者名と、当日の作業内容を事前に聞く"],
              ["対応スピード（4.8点）", "予約の時間に遅れて来た。遅れるという連絡が遅い", "当日の連絡先を控え、時間に余裕のある日を選ぶ"],
              ["コールセンター（4.6点）", "担当者によって印象が違う。折り返しが遅い。夜中に連絡が来た", "連絡を受けられる時間帯を申し込み時に伝える"],
            ].map(([k, v, w]) => (
              <tr key={k} className="border-b border-border">
                <td className="p-3 align-top font-bold">{k}</td>
                <td className="p-3 align-top">{v}</td>
                <td className="p-3 align-top">{w}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        費用の項目に載っている6件には支払額も書かれています。満足した方は88,000円・160,000円・336,000円、不満だった方は110,000円・407,000円・414,920円でした。
        満足した方にも30万円台の例があり、金額の大きさだけでなく、<strong>事前の説明と実際の金額との差</strong>が不満につながっていると考えられます。
      </p>
      <p className="text-xs text-muted">
        ※ 出典：<a href="https://www.sharing-tech.co.jp/shiroari/shiroari110-reviews/" target="_blank" rel="noopener noreferrer" className="underline">シロアリ110番 公式・利用者の口コミ調査</a>（2026年12月24日確認）。「依頼前の対策」は当サイトの提案です。
        同ページは★4〜5を満足、★1〜3を不満として掲載しており、不満の声の件数や全体に占める割合は公開されていません。
      </p>

      <h2 id="kujo">苦情・評判に関する公開情報</h2>
      <p>
        「シロアリ110番 苦情」「やばい」といった検索もされていますが、<strong>シロアリ110番だけの苦情件数を公的機関が公表したデータは、当サイトでは確認できませんでした</strong>（2026年10月15日時点）。
        公開されている情報から確認できるのは、次の4点です。
      </p>
      <ul>
        <li>運営会社の自社調査（498件）の総合満足度は4.7点だが、同じページに費用・対応・連絡についての不満の声も載っている</li>
          <li>運営会社の決算説明資料（2026年9月期・2026年11月13日公表）では、お客様・加盟店からのクレーム率は「ともに一定水準の低値で推移」と説明されている。同じページのグラフでは、お客様からのクレーム率は2026年9月期の各四半期とも0.2%前後、2021年9月期以降のどの四半期も0.4%未満。ただしシロアリ110番を含む全サービスの合計で、正確な数値は書かれていない（<a href="https://www.sharing-tech.co.jp/_ir/pdf/2026_Q4_1/presentation.pdf" target="_blank" rel="noopener noreferrer" className="underline">シェアリングテクノロジー 決算説明資料</a> 11ページ、2026年12月24日確認）</li>
        <li>第三者の記事では、料金の高さ・加盟店による差・繁忙期の待ち時間・調査後の営業が指摘されている</li>
        <li>施工・契約・保証の当事者は加盟店（利用規約第8条）なので、体験の良し悪しは担当した加盟店に左右される</li>
      </ul>
      <p>
        サービス全体に問題があるとする根拠は確認できませんでしたが、<strong>担当する加盟店によって体験が異なる</strong>点に留意が必要です。
        見積書の項目・保証の書面・施工範囲を確認し、納得できない場合はその場で契約しないことが有効な対策です。
      </p>

      <h2 id="source">口コミ情報の見方（出典ごとの特徴）</h2>
      <p>シロアリ110番の口コミを調べると、出典の性質が違う情報が混ざっています。情報を確認する際は、次の違いに留意することをおすすめします。</p>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse bg-white">
          <thead>
            <tr className="bg-muted-bg">
              <th className="text-left p-3 border-b border-border w-40">出典の種類</th>
              <th className="text-left p-3 border-b border-border">特徴・注意点</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border">
              <td className="p-3 align-top font-bold">公式の口コミ調査</td>
              <td className="p-3">件数（498件）・調査期間・項目別の点数が公開されている。ただし運営会社自身の調査で、不満の声の割合は非公開。</td>
            </tr>
            <tr className="border-b border-border">
              <td className="p-3 align-top font-bold">第三者メディアの記事</td>
              <td className="p-3">悪い口コミや注意点にも触れていることが多い。一方で、申し込みリンクが広告（アフィリエイト）になっている記事もあり、口コミの投稿元・件数が書かれていない場合がある。</td>
            </tr>
            <tr className="border-b border-border">
              <td className="p-3 align-top font-bold">当サイト（本記事）</td>
              <td className="p-3">本記事にも広告（PR）リンクを含みます。口コミは上記の公開情報の要点をまとめたもので、独自に集めた口コミや点数は掲載していません。</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="merit">口コミからわかったメリット</h2>
      <h3>1. 料金が公式に明示されていて明朗</h3>
      <p>1㎡1,320円（66㎡以下は一律88,000円）と公式に書かれているため、見積もりの前に費用の見当をつけられます。口コミでも、見積もりから金額が変わらなかった点が評価されています。</p>
      <h3>2. 全国対応で、地方でも依頼しやすい</h3>
      <p>全国47都道府県の加盟店ネットワークがあり、地元に選択肢が少ない地域でも電話で手配できます。</p>
      <h3>3. 受付・コールセンターの対応が丁寧</h3>
      <p>24時間365日の電話受付で、公式の口コミ調査では、丁寧で分かりやすい説明だったという声が紹介されています。一方で、担当者によって印象が違うという声もあります。</p>
      <h3>4. 5年間保証・最長10年間の保証（加盟店による）</h3>
      <p>公式の料金ページ・FAQでは5年間保証、公式トップでは「施工後最長10年間の保証（作業内容や加盟店によって対応できない場合あり）」と案内されています（2026年11月30日確認）。保証するのは施工した加盟店で、期間や内容は加盟店により異なるため、何年保証になるかを見積書・保証書の書面でご確認ください。</p>

      <h2 id="demerit">口コミからわかったデメリット・注意点</h2>
      <h3>1. 加盟店によって対応・品質に差が出ることがある</h3>
      <p>施工は各地の加盟店が行うため、担当する会社によって対応や説明に差が生じることがあります。マイナビ農業の記事でも、悪い口コミで最も多い内容とされています。事前に保証内容や施工範囲を書面でご確認ください。</p>
      <h3>2. 狭い面積では割高に感じる場合がある</h3>
      <p>66㎡以下は一律88,000円（税込）で、部分施工はできず建物全体の施工になるため、被害が局所的な場合は割高に感じることがあります。</p>
      <h3>3. 想定より総額が高くなることがある</h3>
      <p>公式の集計でも平均は192,838円で、最低料金の88,000円とは開きがあります。面積が広い場合のほか、穴あけ・ハツリ作業や柱の補強が必要な場合は別料金になります。電話での概算ではなく、現地調査後の見積書で総額をご確認ください。</p>
      <h3>4. 実際の施工業者は事前に選びにくい</h3>
      <p>仲介の仕組みのため、どの加盟店が対応するかは依頼後に決まるのが一般的です。ご希望がある場合は、受付時にご確認ください。</p>

      <h2 id="who">向いている方・向いていない方</h2>
      <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
        <div className="border border-border rounded-md p-5 bg-white">
          <p className="font-bold text-primary-dark mb-2">向いている方</p>
          <ul className="text-sm space-y-1.5 list-disc pl-5 text-foreground/85">
            <li>地方にお住まいで、地元業者の選択肢が少ない方</li>
            <li>公開された料金をもとに、相場を把握したい方</li>
            <li>電話で早く手配したい方</li>
          </ul>
        </div>
        <div className="border border-border rounded-md p-5 bg-white">
          <p className="font-bold text-primary-dark mb-2">向いていない方</p>
          <ul className="text-sm space-y-1.5 list-disc pl-5 text-foreground/85">
            <li>担当する業者をご自身で指名・選定したい方</li>
            <li>ごく狭い範囲のみを低価格で施工したい方</li>
            <li>地元に依頼先の決まった業者がある方</li>
          </ul>
        </div>
      </div>
      <p>
        いずれの場合も、<Link href="/articles/shiroari-gyousha-erabikata/">業者選びのポイント</Link>を押さえ、
        <strong>複数社の相見積もり</strong>を取ることをおすすめします。
      </p>

      <h2 id="flow">申し込みから施工までの流れ</h2>
      <ol>
        <li><strong>問い合わせ</strong>：電話（{p.phone.replace("（", "・").replace("）", "")}）またはWebから。状況を伝えます。</li>
        <li><strong>現地調査・見積もり</strong>：加盟店が訪問し被害を確認（調査・見積もりは原則無料。エリア・加盟店により事前確認のうえ有料の場合あり）。</li>
        <li><strong>内容・金額の確認</strong>：見積もりに納得できれば契約。納得できない場合は断ることもできます。</li>
        <li><strong>施工</strong>：駆除・予防作業を実施。床下の状況を写真で共有する場合もあります。</li>
        <li><strong>支払い・アフター</strong>：支払いは作業の完了後が基本（加盟店によっては作業前に支払いを求められる場合あり。カードは一部加盟店で不可）。保証は施工した加盟店による5年間保証（公式トップでは最長10年間。条件は加盟店で異なる場合あり）。</li>
      </ol>

      <h2 id="trouble">トラブルになったときの相談先</h2>
      <p>
        利用規約上、契約・苦情・キャンセルの窓口は<strong>施工した加盟店</strong>です。まずは見積書・契約書・保証書を手元に用意し、加盟店にご連絡ください。
        話し合いで解決しない場合は、消費者庁の<strong>「消費者ホットライン」188</strong>に電話すると、最寄りの消費生活センターなどの相談窓口の案内を受けられます
        （<a href="https://www.caa.go.jp/policies/policy/local_cooperation/local_consumer_administration/hotline/" target="_blank" rel="noopener noreferrer" className="underline">消費者庁・消費者ホットライン</a>、2026年10月15日確認）。
      </p>

      <div id="faq">
        <FAQ items={faqs} />
      </div>

      <p className="text-sm text-muted mt-8">
        本記事は公開情報・利用者レビューにもとづく参考情報です。最新の料金・保証・対応エリアは
        <a href={p.url} target="_blank" rel="noopener noreferrer" className="underline">公式サイト</a>
        でご確認ください。
      </p>
    </ArticleLayout>
  );
}
