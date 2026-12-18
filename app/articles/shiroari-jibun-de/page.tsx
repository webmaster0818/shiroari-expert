import type { Metadata } from "next";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-jibun-de")!;

export const metadata: Metadata = {
  alternates: { canonical: "/articles/shiroari-jibun-de/" },
  title: meta.title,
  description: meta.description,
};

const faqs: FaqItem[] = [
  {
    question: "シロアリ駆除は自分でできますか？",
    answer:
      "這い出てきた羽アリは市販の殺虫剤で駆除できますが、それで全てのシロアリがいなくなるわけではなく、木材内部に残った働きアリによる加害は続きます。駆除には十分な知識や機材が必要なため、専門の業者への依頼が勧められています（秋田市「衛生害虫（シロアリ）」）。東京都保健医療局も「個人で対策するのは困難」として専門業者への依頼を勧めています。ご自身でできるのは、床下の通気を良くして乾燥させる、廃材を置きっぱなしにしないといった予防です。",
  },
  {
    question: "ホームセンターのシロアリ用薬剤で十分ですか？",
    answer:
      "秋田市によると、飛び立つために這い出てきた羽アリは市販の殺虫剤で駆除できますが、木材内部にはまだ働きアリ（職アリ）がいるので引き続き加害されます。秋田市は、これらの駆除には十分な知識や機材等が必要として専門の業者への依頼を勧めています（秋田市「衛生害虫（シロアリ）」・2026年12月18日確認）。市販の薬剤を使う場合は、製品ラベルの「適用害虫」と「使用方法」を確認してください。",
  },
  {
    question: "自分で駆除する場合の安全対策は？",
    answer:
      "防護メガネ・マスク・手袋・長袖長ズボンを必ず着用し、室内で薬剤を使用する場合は換気を徹底してください。ペット・乳幼児が薬剤に触れない管理も必須です。床下に潜る場合は閉所での薬剤吸入リスクが高いため、自己施工は推奨しません。",
  },
  {
    question: "羽アリを見つけたら市販殺虫剤で殺してよいですか？",
    answer:
      "這い出てきた羽アリは市販の殺虫剤で駆除できますが、木材内部には働きアリ（職アリ）が残り、引き続き加害されます（秋田市）。東京都保健医療局は、羽アリの飛翔が見られた近くではシロアリによる被害がある可能性があるとしています。川崎市は、群飛の時期に羽アリが飛び出す場所から巣を確認することを発見のポイントに挙げ、シロアリを発見したら専門の駆除業者に相談するよう勧めています（2026年12月18日確認）。羽アリが出た場所と日時を記録し、専門業者にご相談ください。",
  },
  {
    question: "シロアリ忌避剤の効果はどれくらい持続しますか？",
    answer:
      "市販の防蟻剤の効果の持続期間は製品・使用条件により異なるため、製品ラベル・メーカーの記載を確認してください。業者による防除施工については、日本しろあり対策協会がQ&A「５年間の保証がついていますが、５年経ったら必ず再施工しなければならないのでしょうか。」で「薬剤の有効期限は５年です」と回答しています（2026年11月27日確認）。",
  },
  {
    question: "自分でできる予防策は何ですか？",
    answer:
      "床下の換気・湿気対策（換気口の確保、防湿シートの敷設）、屋外の木材や段ボールを家の周囲に放置しない、雨樋からの漏水修理など、シロアリが好む環境を作らないことが重要です。住宅周辺の整理整頓と湿気対策は誰でもできる予防策です。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} updatedAt="2026-12-18">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリは住宅構造材を加害する害虫ですが、被害規模によっては自分で対応できる範囲もあります。本記事では、<strong>DIYで対応できる範囲と、専門業者に依頼すべき目安</strong>を区分し、市販薬剤の正しい使い方と注意点をご説明します。
      </p>

      <div className="notice-box">
        <p className="font-bold text-primary-dark mb-1">結論：自分で駆除できるのは羽アリまでです。巣（木材内部）の駆除は専門業者へご相談ください</p>
        <ul className="text-sm leading-relaxed mb-0">
          <li><strong>市販の殺虫剤でできること</strong>：飛び立つために這い出てきた羽アリは市販の殺虫剤で駆除できます。ただし、木材内部には働きアリが残り、加害は続きます（<a href="https://www.city.akita.lg.jp/kurashi/kenko/1005367/1013033/1009997/1005527.html" target="_blank" rel="noopener noreferrer">秋田市「衛生害虫（シロアリ）」</a>）。</li>
          <li><strong>駆除は業者へ</strong>：秋田市は「十分な知識や機材等が必要」として専門業者への依頼を、東京都保健医療局は「個人で対策するのは困難」として専門業者への依頼を、川崎市は発見したら専門の駆除業者への相談を勧めています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>）。</li>
          <li><strong>自分でできる予防</strong>：床下の通気を良くして乾燥させる、建物の周辺に木片・廃材・段ボールを置かない、浴室・トイレの水漏れや雨どいの破損を放置しない、床下の換気口の前に物を置かない（秋田市・川崎市・東京都保健医療局）。</li>
          <li><strong>業者を選ぶとき</strong>：工法は業者によって異なり、アメリカカンザイシロアリに対応していない業者もあります。複数の業者から見積もりを取り、最終的な費用と施工後の保証期間を事前に確認してください（<a href="https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/pet-eisei/pet-doubutsu/shiroari.html" target="_blank" rel="noopener noreferrer">中野区「シロアリについて」</a>）。</li>
        </ul>
      </div>

      <div className="warning-box">
        <p className="font-bold text-danger mb-1">構造材に及ぶ被害はご自身での施工に適しません</p>
        <p className="text-sm leading-relaxed mb-0">
          床下や柱、土台への加害が始まった被害は、市販品では巣の駆除ができません。被害材を放置すると住宅の構造強度に影響するため、必ず専門業者の床下点検を依頼してください。
        </p>
      </div>

      <h2>自分で対応できる範囲</h2>
      <h3>1. 羽アリの群飛への応急処置</h3>
      <p>
        羽アリが群飛する時期はシロアリの種類によって異なります。日本しろあり対策協会によると、ヤマトシロアリは4〜5月（沖縄は2月、東北・北海道は6月頃）の昼間、イエシロアリは6〜7月の夜、アメリカカンザイシロアリは6〜9月の昼間に群飛します（
        <a href="https://www.hakutaikyo.or.jp/faq/2278.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「羽アリが飛ぶ時期はいつごろですか？」</a>
        ・2026年11月19日確認）。群飛の時期に羽アリが室内に飛来した場合、市販のシロアリ用エアゾール（殺虫剤）で個体を駆除できます。ただし、羽アリを駆除しても木材内部には働きアリ（職アリ）が残り、引き続き加害されます（<a href="https://www.city.akita.lg.jp/kurashi/kenko/1005367/1013033/1009997/1005527.html" target="_blank" rel="noopener noreferrer">秋田市「衛生害虫（シロアリ）」</a>）。東京都保健医療局も、羽アリの飛翔が見られた近くではシロアリによる被害がある可能性があるとしています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・いずれも2026年12月18日確認）。
      </p>
      <h3>2. 屋外木材・段ボールの撤去</h3>
      <p>
        川崎市は予防策として、建物の周辺に木片・廃材・ダンボールなどエサになるものを置かないこと、床下にカンナくずや木片が残っていないか確認することを挙げています。東京都保健医療局も、湿気を好むシロアリの対策として、家の周囲に木材などを放置しないことを挙げています（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>・<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・2026年12月18日確認）。
      </p>
      <h3>3. 床下換気・湿気対策</h3>
      <p>
        シロアリは湿気を好むため、床下の換気を確保することが予防の基本です。換気口の周辺に物を置かない、雨樋の漏水を修理する、防湿シートを敷設するなど、湿度を下げる工夫が有効です。
      </p>
      <h3>4. 市販防蟻剤の予防散布</h3>
      <p>
        ホームセンター等で市販されている防蟻剤を使う場合は、製品ラベルの「適用害虫」と「使用方法」を確認し、記載どおりに使用してください。効果の持続期間は製品・使用条件により異なるため、製品ラベル・メーカーの記載を確認してください。
      </p>

      <h2>ご自身での作業を控えるべきこと</h2>
      <h3>1. 床下に潜って薬剤を散布する</h3>
      <p>
        床下は閉所で薬剤吸入リスクが高く、適切な防護具がなければ健康被害のおそれがあります。また、床下の構造を理解していないと配管・電気配線を損傷する事故にもつながります。床下作業は専門業者に依頼してください。
      </p>
      <h3>2. 柱や土台に薬剤を注入する</h3>
      <p>
        木部への薬剤注入は穿孔（せんこう／穴あけ）が必要で、専用機材と知識が必要です。誤った注入は構造材の強度を下げるおそれがあるため、必ず業務用施工を依頼してください。
      </p>
      <h3>3. 被害材を独断で撤去する</h3>
      <p>
        専門知識のない状態で被害材を撤去すると、構造強度を損なうリスクがあります。シロアリ被害の範囲特定は専門知識が必要なため、まず業者の現地調査を依頼し、必要な工事範囲を確定してから対応してください。
      </p>

      <h2>市販薬剤の選び方と使い方</h2>
      <h3>主要な市販薬剤の種類</h3>
      <ul>
        <li><strong>シロアリ専用エアゾール</strong>：羽アリの個体駆除に有効。即効性が高い。</li>
        <li><strong>木部用防蟻塗料</strong>：新築・リフォーム時の予防処理用。</li>
        <li><strong>土壌処理用粉剤・乳剤</strong>：建物周辺への散布用。残効の期間は製品・使用条件により異なるため、製品ラベル・メーカーの記載を確認する。</li>
      </ul>
      <h3>使用時の注意点</h3>
      <ol>
        <li>製品ラベルの「適用害虫」と「使用方法」を必ず確認する。</li>
        <li>防護具（マスク・手袋・メガネ）を着用する。</li>
        <li>室内使用時は換気を徹底する。</li>
        <li>ペット・乳幼児を作業エリアから離す。</li>
        <li>使用後の容器は自治体の指示に従って廃棄する。</li>
      </ol>

      <h2>業者への依頼が必要となる4つのサイン</h2>
      <ol>
        <li><strong>床の沈み・浮き</strong>：東京都保健医療局は被害に気づくサインとして床が沈むことを、川崎市は被害が進むと床が浮いてくることを挙げています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>・2026年12月5日確認）。</li>
        <li><strong>木材を叩いた時の空洞音</strong>：東京都保健医療局は被害に気づくサインとして、木材をたたくと空洞音がすることを挙げています。川崎市は、シロアリが木材の表面を薄く残して内部を食い荒らし、空洞化させると説明しています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>・2026年12月5日確認）。</li>
        <li><strong>蟻道（ぎどう）の発見</strong>：川崎市は発見のポイントとして、直射日光が当たらない部分や床下に土で作ったトンネル状の蟻道があるかの確認を挙げています。アリ類も蟻道を作りますが、シロアリのものよりもろく手で簡単に落ちます（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>・2026年11月27日確認）。</li>
        <li><strong>羽アリの飛来</strong>：東京都保健医療局は、羽アリの飛翔が見られた近くではシロアリによる被害がある可能性があるとしています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・2026年11月27日確認）。</li>
      </ol>

      <h2>業者へ依頼する前の準備</h2>
      <p>
        専門業者に依頼する前に、以下を写真やメモで記録しておくと、現地調査を円滑に進められます。
      </p>
      <ul>
        <li>羽アリの飛来日時・場所・量（写真を撮影）</li>
        <li>床の沈み・浮き、木材を叩いた時の空洞音などの自覚症状</li>
        <li>過去のシロアリ駆除履歴（あれば施工日と業者名）</li>
        <li>新築年月日と床下構造（ベタ基礎／布基礎）</li>
        <li>使用した市販薬剤の名称（残量も含めて）</li>
      </ul>

      <h2>まとめ：ご自身で対応できる範囲と業者に依頼すべき範囲</h2>
      <p>
        シロアリ対策は「予防」と「駆除」で対応が大きく変わります。<strong>予防レベル</strong>（屋外整理・湿気対策・市販薬剤での予防散布）は自分で対応可能ですが、<strong>構造材に及ぶ被害の駆除</strong>は専門業者への依頼が必要です。被害規模を見誤って自己施工を続けると、住宅の構造強度に影響する深刻な被害につながるおそれがあります。
      </p>
      <p>
        判断に迷う場合は、無料の現地調査を行っている業者へのご相談をおすすめします。点検時に「現状で駆除が必要か」「予防で十分か」を専門家に確認することで、過剰な施工を避けながら必要な対応を取ることができます。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
