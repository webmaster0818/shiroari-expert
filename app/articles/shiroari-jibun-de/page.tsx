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
      "札幌市は殺虫剤などを使う際の注意として、説明書をよく読むこと、長袖の服装でマスク・ゴム手袋などを必要に応じて着用すること、使った後は部屋の換気をすることを挙げています。東京都保健医療局は、乳幼児・高齢者・病人やペットのいるところでむやみに使用するのは大変危険とし、口や眼に入らないように、皮膚につかないように、吸い込まないように注意を促しています（いずれも2026年12月25日確認）。シロアリの駆除そのものは、秋田市・東京都とも専門業者への依頼を勧めています。",
  },
  {
    question: "羽アリを見つけたら市販殺虫剤で殺してよいですか？",
    answer:
      "這い出てきた羽アリは市販の殺虫剤で駆除できますが、木材内部には働きアリ（職アリ）が残り、引き続き加害されます（秋田市）。東京都保健医療局は、羽アリの飛翔が見られた近くではシロアリによる被害がある可能性があるとしています。川崎市は、群飛の時期に羽アリが飛び出す場所から巣を確認することを発見のポイントに挙げ、シロアリを発見したら専門の駆除業者に相談するよう勧めています（2026年12月18日確認）。業者に見てもらう場合、日本しろあり対策協会は「虫が逃げてしまうので、出来ればそのままにしておいたほうがよい」とし、殺虫剤を使うときは出てきた箇所をメモし、出てきた虫を袋などに入れて保管して業者に見せるよう案内しています（2026年12月25日確認）。",
  },
  {
    question: "シロアリ忌避剤の効果はどれくらい持続しますか？",
    answer:
      "市販の防蟻剤の効果の持続期間は製品・使用条件により異なるため、製品ラベル・メーカーの記載を確認してください。業者による防除施工については、日本しろあり対策協会がQ&A「５年間の保証がついていますが、５年経ったら必ず再施工しなければならないのでしょうか。」で「薬剤の有効期限は５年です」と回答しています（2026年11月27日確認）。",
  },
  {
    question: "自分でできる予防策は何ですか？",
    answer:
      "秋田市は、自身でできる予防対策として、床下の通気を良くするなどして乾燥させること、廃材などを置きっぱなしにしないことを挙げています。川崎市は、建物の周辺に木片・廃材・ダンボールなどを置かないこと、浴室・トイレの水漏れや雨どいの破損に注意すること、床下の換気口の前に物を置かないことを挙げています（いずれも2026年12月25日確認）。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} updatedAt="2026-12-25">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリは木材を加害する害虫です。自治体は駆除について専門業者への依頼を勧めており、ご自身でできるのは羽アリの処置と予防です。本記事では、<strong>DIYで対応できる範囲と、専門業者に依頼すべき目安</strong>を区分し、市販薬剤を使うときの注意点をご説明します。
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
          秋田市は、市販の殺虫剤で羽アリを駆除しても木材内部の職アリによる加害は続くとして、専門業者への依頼を勧めています（<a href="https://www.city.akita.lg.jp/kurashi/kenko/1005367/1013033/1009997/1005527.html" target="_blank" rel="noopener noreferrer">秋田市「衛生害虫（シロアリ）」</a>）。日本しろあり対策協会は、土台や柱の下部が食害されて柱が浮いたり傾いたりすると、地震や台風の際に大きな被害を受けるおそれがあると説明しています（<a href="https://www.hakutaikyo.or.jp/faq/2252.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「シロアリによる家屋の被害の代表的なもの」</a>）。床下・柱・土台に被害が疑われるときは、専門業者に点検を依頼してください（いずれも2026年12月25日確認）。
        </p>
      </div>

      <h2>自分で対応できる範囲</h2>
      <h3>1. 羽アリの群飛への応急処置</h3>
      <p>
        羽アリが群飛する時期はシロアリの種類によって異なります。日本しろあり対策協会によると、ヤマトシロアリは4〜5月（沖縄は2月、東北・北海道は6月頃）の昼間、イエシロアリは6〜7月の夜、アメリカカンザイシロアリは6〜9月の昼間に群飛します（
        <a href="https://www.hakutaikyo.or.jp/faq/2278.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「羽アリが飛ぶ時期はいつごろですか？」</a>
        ・2026年11月19日確認）。群飛の時期に羽アリが室内に飛来した場合、市販のシロアリ用エアゾール（殺虫剤）で個体を駆除できます。ただし、羽アリを駆除しても木材内部には働きアリ（職アリ）が残り、引き続き加害されます（<a href="https://www.city.akita.lg.jp/kurashi/kenko/1005367/1013033/1009997/1005527.html" target="_blank" rel="noopener noreferrer">秋田市「衛生害虫（シロアリ）」</a>）。東京都保健医療局も、羽アリの飛翔が見られた近くではシロアリによる被害がある可能性があるとしています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・いずれも2026年12月18日確認）。
      </p>
      <p>
        業者に見てもらう予定がある場合、協会は「虫が逃げてしまうので、出来ればそのままにしておいたほうがよい」と回答しています。殺虫剤を使うときは、出てきた箇所をメモし、出てきた虫を袋などに入れて保管しておき、業者に見せてください（<a href="https://www.hakutaikyo.or.jp/faq/2669.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「羽アリに殺虫剤をスプレーしてもよいか」</a>・2026年12月25日確認）。
      </p>
      <h3>2. 屋外木材・段ボールの撤去</h3>
      <p>
        川崎市は予防策として、建物の周辺に木片・廃材・ダンボールなどエサになるものを置かないこと、床下にカンナくずや木片が残っていないか確認することを挙げています。東京都保健医療局も、湿気を好むシロアリの対策として、家の周囲に木材などを放置しないことを挙げています（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>・<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・2026年12月18日確認）。
      </p>
      <h3>3. 床下換気・湿気対策</h3>
      <p>
        東京都保健医療局は、ヤマトシロアリとイエシロアリの予防には床下の湿気対策が重要とし、床下の換気を良くすること、雨漏りや水漏れを放置しないことを挙げています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>）。川崎市は、浴室・トイレの水漏れや雨どいの破損に注意すること、床下の換気口の前に植木鉢などを置かないことを挙げています（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>・いずれも2026年12月25日確認）。
      </p>
      <h3>4. 市販防蟻剤の予防散布</h3>
      <p>
        ホームセンター等で市販されている防蟻剤を使う場合は、製品ラベルの「適用害虫」と「使用方法」を確認し、記載どおりに使用してください。効果の持続期間は製品・使用条件により異なるため、製品ラベル・メーカーの記載を確認してください。
      </p>

      <h2>ご自身での作業を控えるべきこと</h2>
      <h3>1. 床下に潜って薬剤を散布する</h3>
      <p>
        日本しろあり対策協会の仕様書は、業者が防除処理を行う場合にも、作業者の健康管理、居住者やペットへの配慮、薬剤・電気・火気などによる事故の防止を求めています。薬剤が下水・井戸・地下水へ流れ込まないようにすることや、薬剤で劣化するおそれのある配管・配線を養生することも定めています（<a href="https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「防除施工標準仕様書」（PDF）</a>・2026年12月25日確認）。床下での薬剤の散布は、専門業者に依頼してください。
      </p>
      <h3>2. 柱や土台に薬剤を注入する</h3>
      <p>
        協会の仕様書では、木材への薬剤の注入（穿孔注入処理法）は、ドリルで穴をあけて行います。仕様書は、木材の強度を低下させないように注意することを求め、構造上の影響から、小さな径でも多数の穴をあけることは避けなければならないと解説しています。被害のない部分への予防目的の注入も、浸透効果が期待できず強度に悪影響があるため望ましくないとしています（<a href="https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「防除施工標準仕様書」（PDF）</a>・2026年12月25日確認）。柱や土台への注入は、専門業者に依頼してください。
      </p>
      <h3>3. 被害材を独断で撤去する</h3>
      <p>
        協会は、水分で腐っているだけの場合とシロアリによる場合とがあり、現場を確認しないとわからないと回答しています（<a href="https://www.hakutaikyo.or.jp/faq/2670.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「風呂場の敷居がベコベコ」</a>）。駆除後に被害部材を交換する場合も、通常は交換した部分に再度の施工が必要で、無断でリフォームすると保証が無効になることがあるため、施工した業者に相談するよう案内しています（<a href="https://www.hakutaikyo.or.jp/faq/2692.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「駆除後の被害部材の交換」</a>・いずれも2026年12月25日確認）。撤去や交換の前に、業者に現場を確認してもらってください。
      </p>

      <h2>市販薬剤の選び方と使い方</h2>
      <h3>主要な市販薬剤の種類</h3>
      <ul>
        <li><strong>エアゾール剤</strong>：缶入りのスプレーです。厚生労働省の手引きは、可燃性の成分を多く含む製品を火気のある空間で使うと、引火・爆発の可能性があるとしています。</li>
        <li><strong>液剤（油剤・乳剤・水和剤等）・粉剤</strong>：主にボトル入りです。使える場所と使用量は製品ラベルで確認してください。</li>
        <li><strong>ベイト（毒餌）剤</strong>：薬剤がプラスチックの容器に入ったものです。</li>
      </ul>
      <p>
        上の区分は、シロアリなどの木材害虫も対象に含む家庭用殺虫剤の剤型の分類です（<a href="https://www.mhlw.go.jp/content/11120000/001443860.pdf" target="_blank" rel="noopener noreferrer">厚生労働省「家庭用不快害虫用殺虫剤 安全確保マニュアル作成の手引き」（PDF）</a>）。すべての剤型にシロアリ用の製品があるとは限らないため、ラベルの「適用害虫」にシロアリの記載があるかを確認してください。なお、協会の仕様書では、業者が行う土壌処理は基礎の内側の土壌が対象で、建物の外周には行わないと定めています（<a href="https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「防除施工標準仕様書」（PDF）</a>・いずれも2026年12月25日確認）。
      </p>
      <h3>使用時の注意点</h3>
      <ol>
        <li>製品ラベルの「適用害虫」と「使用方法」を必ず確認する。</li>
        <li>長袖の服装で、マスク・ゴム手袋などを必要に応じて着用する（札幌市）。</li>
        <li>殺虫剤を使った後は、部屋の換気をする（札幌市）。</li>
        <li>乳幼児・高齢者・病人やペットのいるところでむやみに使用しない。口や眼に入らないように、皮膚につかないように、吸い込まないように注意する（東京都保健医療局）。</li>
        <li>内容物をむやみに捨てず、捨てるときは分別する（東京都保健医療局）。</li>
      </ol>
      <p className="text-sm">
        出典：<a href="https://www.city.sapporo.jp/s048/7314.html" target="_blank" rel="noopener noreferrer">札幌市「薬剤使用の注意事項」</a>・<a href="https://www.hokeniryo.metro.tokyo.lg.jp/anzen/iyaku/anzen/sacchuu" target="_blank" rel="noopener noreferrer">東京都保健医療局「殺虫剤正しく使って安全な暮らし」</a>（2026年12月25日確認）
      </p>

      <h2>業者への依頼が必要となる4つのサイン</h2>
      <ol>
        <li><strong>床の沈み・浮き</strong>：東京都保健医療局は被害に気づくサインとして床が沈むことを、川崎市は被害が進むと床が浮いてくることを挙げています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>・2026年12月5日確認）。</li>
        <li><strong>木材を叩いた時の空洞音</strong>：東京都保健医療局は被害に気づくサインとして、木材をたたくと空洞音がすることを挙げています。川崎市は、シロアリが木材の表面を薄く残して内部を食い荒らし、空洞化させると説明しています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>・2026年12月5日確認）。</li>
        <li><strong>蟻道（ぎどう）の発見</strong>：川崎市は発見のポイントとして、直射日光が当たらない部分や床下に土で作ったトンネル状の蟻道があるかの確認を挙げています。アリ類も蟻道を作りますが、シロアリのものよりもろく手で簡単に落ちます（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>・2026年11月27日確認）。</li>
        <li><strong>羽アリの飛来</strong>：東京都保健医療局は、羽アリの飛翔が見られた近くではシロアリによる被害がある可能性があるとしています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・2026年11月27日確認）。</li>
      </ol>

      <h2>業者へ依頼する前の準備</h2>
      <p>
        専門業者に依頼する前に、以下を写真やメモで記録しておき、現地調査の際に業者へ伝えてください。
      </p>
      <ul>
        <li>羽アリの飛来日時・出てきた場所・量（写真を撮影し、出てきた虫は袋などに入れて保管）</li>
        <li>床の沈み・浮き、木材を叩いた時の空洞音などの自覚症状</li>
        <li>過去のシロアリ駆除履歴（あれば施工日と業者名）</li>
        <li>新築年月日と床下構造（ベタ基礎／布基礎）</li>
        <li>使用した市販薬剤の名称（残量も含めて）</li>
      </ul>

      <h2>まとめ：ご自身で対応できる範囲と業者に依頼すべき範囲</h2>
      <p>
        シロアリ対策は「予防」と「駆除」で対応が大きく変わります。<strong>予防レベル</strong>（屋外の整理・床下の湿気対策）は、秋田市や川崎市が挙げている、ご自身でできる対策です。一方、<strong>構造材に及ぶ被害の駆除</strong>は、秋田市・東京都保健医療局とも専門業者への依頼を勧めています。市販の殺虫剤で羽アリがいなくなっても、木材内部の働きアリによる加害は続くため、駆除できたと判断せずに点検を受けてください。
      </p>
      <p>
        業者に依頼するときは、複数の業者から見積もりを取って内容を比較し、最終的にかかる費用と施工後の保証期間を事前に確認するよう、中野区が案内しています（<a href="https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/pet-eisei/pet-doubutsu/shiroari.html" target="_blank" rel="noopener noreferrer">中野区「シロアリについて」</a>）。突然訪問してきて無料点検を持ちかける業者には応対せず、点検を受けた場合もその場で契約しないよう、国民生活センターが注意を呼びかけています（<a href="https://www.kokusen.go.jp/news/data/n-20180301_1.html" target="_blank" rel="noopener noreferrer">国民生活センター 2018年3月1日公表</a>・いずれも2026年12月25日確認）。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
