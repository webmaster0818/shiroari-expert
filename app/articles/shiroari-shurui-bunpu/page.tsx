import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";
import { AREAS } from "../../lib/areas";

// 出典：公益社団法人 日本しろあり対策協会（2026-09-17確認・2026-11-12 協会原文と再照合し一致）。
// 2026-11-25 FAQ2件（春・秋の羽アリ＝協会の群飛時期、好む木＝徳島県PDF）追加。
// 2026-10-23 追記分は自治体の公式ページ（東京都・名古屋市・秋田市・さいたま市・板橋区・大阪市港区）で当日確認したもの。
// 協会サイトは 10/23〜11/10 公開停止中だった。11/11 再開・11/12 に faq/1813・2278 の原文と照合し値の変更なし。
// ⚠️ 分布は県境で切れないので、断定できない県は「要確認」と書く。
// 兵アリの頭の形は協会 faq/1818 に記載あり（2027-01-02 確認）。分布地図は協会リンクの tanaka-online.net/hakutaikyo/lp/。
const baseMeta = getArticle("shiroari-shurui-bunpu")!;
// title・description はこのページだけ差し替え（TOP・関連記事のカードは articles.ts のまま）
const meta = {
  ...baseMeta,
  title: "シロアリの種類｜日本の主な4種の見分け方と分布（羽アリの色・時期）",
  description:
    "日本で確認されているシロアリの種類は資料により18〜22種。住宅を加害する主な種類はヤマトシロアリ・イエシロアリ・アメリカカンザイシロアリ・ダイコクシロアリです。羽アリの大きさ・色・飛ぶ時期による見分け方と、地域ごとの分布を自治体と協会の公式情報で整理しました。",
};
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-shurui-bunpu/" },
};

const faqs: FaqItem[] = [
  {
    question: "日本には何種類のシロアリがいますか？",
    answer:
      "資料によって数が異なります。秋田市は「日本では18種」、大阪市港区の資料は「約20種類」、日本しろあり対策協会は22種としています。このうち建築物を加害するのは主にヤマトシロアリとイエシロアリで、近年はアメリカカンザイシロアリの被害も増えています。奄美大島以南にはダイコクシロアリも分布しています。",
  },
  {
    question: "ヤマトシロアリとイエシロアリの羽アリはどう見分けますか？",
    answer:
      "名古屋市の説明では、ヤマトシロアリの羽アリは体長約5mmで、頭部と腹部が黒褐色、前胸の背が黄色です。イエシロアリの羽アリは7〜8mmと大きく、翅は淡黄色で、体色もヤマトシロアリほど黒くありません。飛ぶ時期も異なり、ヤマトシロアリは4〜5月の昼間、イエシロアリは6〜7月の夕方から夜です。",
  },
  {
    question: "アメリカカンザイシロアリはどこで確認されていますか？",
    answer:
      "大阪市港区の資料（大阪府ペストコントロール協会の資料による）は「宮城県から沖縄県まで24都府県で点在」としています。東京都も「都内でも一部の区域で発生が確認されています」と説明しています。中野区は「現在までに日本の半数以上の都道府県で見つかっています」としています。日本しろあり対策協会は、種類を選んで表示する「シロアリ分布情報」の地図を公開しています。",
  },
  {
    question: "自宅で発生するのはどの種類ですか？",
    answer:
      "ヤマトシロアリは北海道北部を除く日本全土に分布するため、ほぼ全国で対象となります。イエシロアリは神奈川県以西の海岸線に沿った温暖な地域と千葉県の一部、南西諸島、小笠原諸島に限られます。このほか、アメリカカンザイシロアリは宮城県から沖縄県までの24都府県で点在するとされ（大阪市港区の資料）、奄美大島以南にはダイコクシロアリが分布しています。種類の特定は、点検を依頼する業者にご相談ください。",
  },
  {
    question: "ヤマトシロアリとイエシロアリで対策は変わりますか？",
    answer:
      "日本しろあり対策協会の防除施工標準仕様書は、ヤマトシロアリとイエシロアリの2種を対象に、土壌処理・木材処理などの方法を定めています。被害の出方は異なり、協会は、ヤマトシロアリは湿った木材や土中で生活して主に建物下部を加害し、イエシロアリは大きな巣をつくって加害速度が速く、被害が建物全体に及ぶと説明しています。群飛の時期と時間帯も異なり、ヤマトシロアリは昼間、イエシロアリは夜間に電灯へ飛来します。羽アリを見た時間帯は業者にお伝えください。",
  },
  {
    question: "アメリカカンザイシロアリは何が違いますか？",
    answer:
      "東京都保健医療局は、他のシロアリのように地面から侵入するのではなく、羽アリが住宅等へ直接入り込み、屋根裏や壁の中、家具などで繁殖することを大きな特徴に挙げています。被害箇所の特定が難しいとも説明しています。日本しろあり対策協会の防除施工標準仕様書はヤマトシロアリとイエシロアリを対象としており、アメリカカンザイシロアリの駆除は「乾材シロアリの総合管理システム」によるとしています。群飛は6〜9月の昼間に複数回発生します。",
  },
  {
    question: "北海道にもシロアリはいますか？",
    answer:
      "生息しています。協会はヤマトシロアリの分布を「北海道北部を除く日本全土」としており、道内でも地域によって対象になります。一方でイエシロアリの分布域ではありません。",
  },
  {
    question: "春や秋に羽アリを見ました。シロアリですか？",
    answer:
      "日本しろあり対策協会の説明では、羽アリが飛ぶ時期はヤマトシロアリが4〜5月の昼間（沖縄は2月、東北・北海道は6月ごろ）、イエシロアリが6〜7月の夜、アメリカカンザイシロアリが6〜9月の昼間、ダイコクシロアリが5〜8月の夜です。春の昼間に一斉に飛ぶ黒っぽい羽アリはヤマトシロアリの可能性があります。10月以降の秋に飛ぶ時期として挙げられている種類はなく、秋に見た羽アリはクロアリなど別の虫の可能性もあるため、触角・胴のくびれ・羽の形で見分けてください。",
  },
  {
    question: "シロアリが好む木・食べられにくい木はありますか？",
    answer:
      "徳島県立工業技術センターと京都大学がイエシロアリのコロニー内に土台用の木材を3か月置いた試験では、スギ心材とヒノキ心材の食害は「痕跡程度」でした。質量減少率はスギ辺材9.7％、ベイマツ心材9.9％で、ベイツガ心材は38.9％と最も大きく食害されました。同じ資料は、木材の耐蟻性の順位は試験法やシロアリの種類で変わりやすく一般的な分類は難しいとも述べています。樹種だけで安心せず、防蟻処理と定期点検を前提にしてください。",
  },
];

export default function Page() {
  const ie = AREAS.filter((a) => a.ie === "yes").map((a) => a.pref);
  const check = AREAS.filter((a) => a.ie === "check").map((a) => a.pref);
  return (
    <ArticleLayout meta={meta} updatedAt="2027-01-02">
      <FaqJsonLd items={faqs} />
      <p>
        日本で確認されているシロアリの種類は、資料によって<strong>18〜22種</strong>と幅があります
        （秋田市「日本では18種」、大阪市港区の資料「約20種類」、日本しろあり対策協会「22種」）。
        このうち建築物を加害するのは主に<strong>ヤマトシロアリ</strong>と<strong>イエシロアリ</strong>の2種で、
        近年は乾いた木材を食べる<strong>アメリカカンザイシロアリ</strong>の被害も増えています。
        奄美大島以南には<strong>ダイコクシロアリ</strong>も分布しています。
        種類によって<strong>分布も羽アリが飛ぶ時期も異なり</strong>、日本しろあり対策協会の仕様書では駆除の方法も種類によって分けられています。
      </p>
      <p>
        シロアリの羽アリと<strong>クロアリ（アリ）の羽アリの違い</strong>は、触角・胴・翅の3点です。
        シロアリは触角がじゅず状、胴がずん胴、前後の翅がほぼ同じ大きさで、アリは触角が「く」の字形、胴がくびれ、前翅が後翅より大きくなります（
        <a href="https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/pet-eisei/pet-doubutsu/shiroari.html" target="_blank" rel="noopener noreferrer">中野区「シロアリについて」</a>・
        <a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>）。
        写真つきの手順は<Link href="/articles/hane-ari-mikiwake/">羽アリの見分け方</Link>をご覧ください。
      </p>

      <h2>建築物を加害する主な種類</h2>
      <ul>
        <li>
          <strong>ヤマトシロアリ</strong>：北海道北部を除く日本全土に分布。群飛は4〜5月の昼間
          （沖縄は2月、東北・北海道は6月ごろ）。
        </li>
        <li>
          <strong>イエシロアリ</strong>：神奈川県以西の海岸線に沿った温暖な地域と千葉県の一部、
          南西諸島、小笠原諸島に分布。群飛は6〜7月の夜で、電灯に飛来します。
        </li>
        <li>
          <strong>アメリカカンザイシロアリ</strong>：乾いた木材の中で生活する「乾材シロアリ」。
          近年、被害が増えています。群飛は6〜9月の昼間に複数回発生します。
        </li>
        <li>
          <strong>ダイコクシロアリ</strong>：奄美大島以南に分布。群飛は5〜8月の夜で、電灯に集まります。
        </li>
      </ul>
      <p className="text-sm">
        出典：公益社団法人 日本しろあり対策協会
        <a href="https://www.hakutaikyo.or.jp/faq/1813.html" target="_blank" rel="noopener noreferrer">
          「わが国で建築物を加害するシロアリの種類と分布」
        </a>
        ／
        <a href="https://www.hakutaikyo.or.jp/faq/2278.html" target="_blank" rel="noopener noreferrer">
          「羽アリが飛ぶ時期はいつごろですか？」
        </a>
        （2027年1月2日確認）
      </p>

      <h2>羽アリで見分ける：大きさ・色・飛ぶ時期</h2>
      <p>
        シロアリの種類は、家の周りで見つかる羽アリ（有翅虫）の大きさ・色・飛ぶ時期でおおよその見当がつきます。
        自治体の公式ページの説明をまとめると、次のとおりです。体長や時期は資料によって幅があります。
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>種類</th>
              <th>羽アリの体長</th>
              <th>羽アリの色</th>
              <th>飛ぶ時期・時間帯</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>ヤマトシロアリ</th>
              <td>約5mm（名古屋市）／4.5〜7.5mm（秋田市）</td>
              <td>頭部と腹部は黒褐色、前胸の背は黄色、翅は淡い黒褐色（名古屋市）</td>
              <td>主に4〜5月の昼間。雨上がりの晴れた日に多い（東京都）</td>
            </tr>
            <tr>
              <th>イエシロアリ</th>
              <td>7〜8mm（名古屋市・板橋区）／7.4〜9.4mm（大阪市港区の資料）</td>
              <td>翅は淡黄色で、体色もヤマトシロアリほど黒くない（名古屋市）</td>
              <td>主に6〜7月の夕方。夜間にも飛ぶ（東京都）</td>
            </tr>
            <tr>
              <th>アメリカカンザイシロアリ</th>
              <td>6〜8mm（大阪市港区の資料）</td>
              <td>公的な説明を確認できませんでした</td>
              <td>主に5〜9月の日中（東京都）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        名古屋市は、イエシロアリの羽アリは翅が淡黄色で体色もヤマトシロアリほど黒くないため「容易に区別できる」と説明しています。
        夕方以降に電灯の周りに集まる大きめの淡い色の羽アリはイエシロアリ、春の昼間に一斉に飛ぶ黒っぽい羽アリはヤマトシロアリの可能性があります。
      </p>
      <h3>兵アリの頭の形で見分ける</h3>
      <p>
        日本しろあり対策協会は、被害箇所から兵アリを捕らえて<strong>頭部の形状</strong>で判定するのが「最も確実で簡単な方法」だと説明しています（
        <a href="https://www.hakutaikyo.or.jp/faq/1818.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A「シロアリの種類を簡単に判別する方法を教えてください」</a>
        ・2027年1月2日確認）。
      </p>
      <ul>
        <li><strong>ヤマトシロアリ</strong>：頭部はほぼ円筒形で、体長の約1/2の長さ。乳白色の液は出さない</li>
        <li><strong>イエシロアリ</strong>：頭部は卵形で、体長の約1/3の長さ。虫に触れると頭部の先端から乳白色の液を出す</li>
        <li><strong>アメリカカンザイシロアリ</strong>：頭部はヤマトシロアリに似ているが、体長が約2倍あり、頭部は体長の約1/3の長さ。乳白色の液は出さない</li>
        <li><strong>ダイコクシロアリ</strong>：頭部の前面が裁断したような形で、体長の約1/4の長さ。乳白色の液は出さない</li>
      </ul>
      <p>
        ヤマトシロアリの兵アリの体長は3.5〜6.0mmです（秋田市・さいたま市）。自分で判断がつかない場合は、点検を依頼する業者にご相談ください。
      </p>
      <p className="text-sm">
        出典：
        <a href="https://www.city.nagoya.jp/kenkofukushi/eisei/1015269/1034848/1015298/1034489/1015332.html" target="_blank" rel="noopener noreferrer">名古屋市「シロアリ」</a>
        ／
        <a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>
        ／
        <a href="https://www.city.akita.lg.jp/kurashi/kenko/1005367/1013033/1009997/1005527.html" target="_blank" rel="noopener noreferrer">秋田市「シロアリ」</a>
        ／
        <a href="https://www.city.saitama.lg.jp/sciencenavi/kenkou/003/p076262.html" target="_blank" rel="noopener noreferrer">さいたま市「ヤマトシロアリ」</a>
        ／
        <a href="https://www.city.itabashi.tokyo.jp/kenko/eisei/doubutsu/sumai/1004038.html" target="_blank" rel="noopener noreferrer">板橋区「すまいの虫図鑑 シロアリ」</a>
        ／
        <a href="https://www.city.osaka.lg.jp/minato/cmsfiles/contents/0000623/623811/003.pdf" target="_blank" rel="noopener noreferrer">大阪市港区「シロアリ」（PDF）</a>
        （2027年1月2日確認）
      </p>

      <h2>アメリカカンザイシロアリが確認されている地域</h2>
      <p>
        アメリカカンザイシロアリについて、大阪市港区の資料（大阪府ペストコントロール協会の資料による）は
        「宮城県から沖縄県まで24都府県で点在」としています。東京都も「都内でも一部の区域で発生が確認されています」と説明しています。
        中野区は「現在までに日本の半数以上の都道府県で見つかっています」とし、木材や荷物などとともに運ばれて生息圏が広がるおそれがあるとしています（<a href="https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/pet-eisei/pet-doubutsu/shiroari.html" target="_blank" rel="noopener noreferrer">中野区「シロアリについて」</a>）。
        日本しろあり対策協会は、種類を選んで表示する<a href="https://www.tanaka-online.net/hakutaikyo/lp/" target="_blank" rel="noopener noreferrer">「シロアリ分布情報」の地図</a>を公開しています（いずれも2027年1月2日確認）。
      </p>

      <h2>イエシロアリの分布にあたる都道府県</h2>
      <p>
        協会の記載をもとに整理すると、イエシロアリの分布域にあたるのは次の{ie.length}府県です。府県の全域ではなく、海岸線に沿った温暖な地域などが対象です。
      </p>
      <p><strong>{ie.join("・")}</strong></p>
      <p>
        一方、次の{check.length}都府県は<strong>県内で条件が分かれます</strong>。
        海岸線沿いの温暖な地域かどうかによって異なるため、当ページでは該当・非該当を断定していません。
      </p>
      <p><strong>{check.join("・")}</strong></p>
      <p>
        これ以外の道県は、協会が示す分布の条件（神奈川県以西の海岸線・千葉県の一部・南西諸島・小笠原諸島）に
        当たらないと当サイトで整理したものです。ヤマトシロアリは北海道北部を除く全国に分布し、アメリカカンザイシロアリは上記のとおり各地で見つかっているため、イエシロアリの分布域でなくても点検の対象になります。
      </p>
      <p>
        なお東京都は、イエシロアリは比較的低温に弱く「都内で見られることは稀」（島しょ部を除く）と説明しています。
      </p>
      <p>
        <Link href="/area/">エリア別のページ</Link>で、都道府県ごとに対象種・群飛時期・補助金の状況をまとめています。
      </p>

      <h2>種類によって対策が異なる理由</h2>
      <p>
        日本しろあり対策協会の防除施工標準仕様書は、<strong>ヤマトシロアリとイエシロアリの2種</strong>を対象に、土壌処理・木材処理やベイト工法などの方法を定めています。
        アメリカカンザイシロアリとダイコクシロアリの駆除は、別の「乾材シロアリの総合管理システム」によるとしています（<a href="https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「防除施工標準仕様書」（PDF）</a>・2027年1月2日確認）。
      </p>
      <p>
        ヤマトシロアリとイエシロアリでは、被害の出方が異なります。協会によると、ヤマトシロアリは湿った木材や土中で生活していることが多く、主に建物下部を加害します。
        イエシロアリは建物や土中に大きな巣をつくり、多いものでは100万匹にも達します。加害速度が速く、乾燥した木材でも水を運んで加害するため、被害は建物全体に及びます（
        <a href="https://www.hakutaikyo.or.jp/faq/1824.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A「ヤマトシロアリとイエシロアリの特徴」</a>・2027年1月2日確認）。
      </p>
      <p>
        アメリカカンザイシロアリなどの乾材シロアリは、乾燥した木材の中で小集団で生活し、生活に特別に水を必要としません。被害材の穴から乾いた砂粒状の糞を出すのが特徴です（
        <a href="https://www.hakutaikyo.or.jp/faq/1787.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A「乾材シロアリとはどんなシロアリですか」</a>・2027年1月2日確認）。
        小屋裏や窓の近くに砂粒状の糞が落ちている場合は、床下だけでなく、加害箇所の特定から業者に相談してください。
        糞の見分け方は<Link href="/articles/shiroari-fun/">シロアリのふん</Link>でご説明しています。
      </p>

      <h2>羽アリを見つけた場合は、まず種類をご確認ください</h2>
      <p>
        羽アリは、シロアリかクロアリかによって対応が大きく異なります。触角の形・胴のくびれ・羽の大きさで判別できます。
        手順は<Link href="/articles/hane-ari-mikiwake/">羽アリの見分け方</Link>にまとめました。
        見つけた<strong>時期と時間帯（昼か夜か）</strong>も種類の判別に役立つと、日本しろあり対策協会は説明しています（<a href="https://www.hakutaikyo.or.jp/faq/2278.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。業者に伝えられるよう記録しておいてください。
      </p>
      <p>
        種類ごとの巣の違いは<Link href="/articles/shiroari-su/">シロアリの巣</Link>で、羽アリが巣立った後の女王・王、卵、幼虫については、<Link href="/articles/shiroari-joou/">シロアリの女王</Link>・<Link href="/articles/shiroari-tamago/">シロアリの卵</Link>・<Link href="/articles/shiroari-youchuu/">シロアリの幼虫</Link>でご説明しています。
        イエシロアリ・アメリカカンザイシロアリの原産や侵入経路は<Link href="/articles/shiroari-gairaishu/">外来種のシロアリ</Link>をご覧ください。
      </p>

      <FAQ items={faqs} />
      <p className="text-sm">
        木材の耐蟻性の出典：
        <a href="https://www.pref.tokushima.lg.jp/file/attachment/431187.pdf" target="_blank" rel="noopener noreferrer">
          徳島県立工業技術センター・京都大学木質科学研究所「徳島すぎ土台角の耐蟻性評価―イエシロアリによる選択食害試験―」（PDF）
        </a>
        （2027年1月2日確認）。住宅の基準での樹種の扱いは<Link href="/articles/shiroari-hinoki/">ヒノキはシロアリに強い？</Link>でご説明しています。
      </p>
    </ArticleLayout>
  );
}
