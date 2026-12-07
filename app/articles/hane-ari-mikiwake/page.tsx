import type { Metadata } from "next";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("hane-ari-mikiwake")!;

export const metadata: Metadata = {
  alternates: { canonical: "/articles/hane-ari-mikiwake/" },
  title: meta.title,
  description: meta.description,
};

const faqs: FaqItem[] = [
  {
    question: "シロアリの羽アリは白くないのですか？",
    answer:
      "白くありません。川崎市・秋田市の解説では、ヤマトシロアリの羽アリ（有翅虫）は体の大部分が黒褐色で、翅は暗褐色とされています。白っぽく見えるのは巣の中で暮らす働きアリ・兵アリで、体色は乳白色です。窓際などで見かける黒っぽい羽アリもシロアリの可能性があるため、触角・くびれ・翅の形で見分けてください。",
  },
  {
    question: "シロアリの羽アリとクロアリの羽アリはどう違いますか？",
    answer:
      "触角・くびれ・羽の3点で判別できます。シロアリは触角がまっすぐな数珠状、腹部にくびれがなく、4枚の羽が同じ大きさです。クロアリは触角がL字に曲がり、腹部に明確なくびれがあり、前後で羽の大きさが異なります。",
  },
  {
    question: "ヤマトシロアリとイエシロアリの違いは？",
    answer:
      "ヤマトシロアリは全国に分布し、4〜5月の昼間に黒っぽい羽アリで群飛します。イエシロアリは関東以西の温暖地に分布し、6〜7月の夜間に黄褐色の羽アリで群飛します。イエシロアリのほうが加害力が強く、被害規模が大きくなる傾向があります。",
  },
  {
    question: "アメリカカンザイシロアリは在来種と何が違いますか？",
    answer:
      "アメリカカンザイシロアリは乾燥材を加害する外来種で、土壌からの侵入経路を持たないため、床下点検では発見しにくい特徴があります。屋根裏や家具からも侵入し、駆除には別途専門技術が必要です。輸入家具や輸入木材からの侵入例が報告されています。",
  },
  {
    question: "羽アリを発見したら写真を撮るべきですか？",
    answer:
      "はい。羽アリの種類判別は専門業者でも実物・写真で行うため、群飛時に複数枚の写真を撮影してください。触角・腹部・羽の形がわかる接写があると判別精度が高まります。日時と場所もメモすると、業者の調査に役立ちます。",
  },
  {
    question: "羽アリの群飛は何回起こりますか？",
    answer:
      "群飛は通常1日〜数日続き、その後収まります。同じ住宅で複数年続けて群飛が確認される場合は、敷地内または建物内に巣が定着している可能性が高く、専門業者の床下点検を強く推奨します。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta}>
      <FaqJsonLd items={faqs} />
      <p>
        春から夏にかけて、窓際に黒っぽい羽のある虫が集まることがあります。これがシロアリの羽アリかクロアリの羽アリかによって、対応は大きく異なります。本記事では、<strong>触角・くびれ・羽の3点</strong>で判別する方法と、ヤマトシロアリ・イエシロアリ・アメリカカンザイシロアリの違いを整理します。
      </p>

      <div className="notice-box">
        <p className="font-bold text-primary-dark mb-1">結論：シロアリの羽アリは白くなく、黒褐色です</p>
        <ul className="text-sm leading-relaxed mb-0">
          <li><strong>羽アリの色</strong>：ヤマトシロアリの羽アリは体の大部分が黒褐色で、翅は暗褐色です（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>・<a href="https://www.city.akita.lg.jp/kurashi/kenko/1005367/1013033/1009997/1005527.html" target="_blank" rel="noopener noreferrer">秋田市「衛生害虫（シロアリ）」</a>）。</li>
          <li><strong>白いのは巣の中の個体</strong>：働きアリ・兵アリは体色が乳白色で、通常は木材や土の中で生活しているため目に触れにくい個体です（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>）。</li>
          <li><strong>見分け方</strong>：シロアリは触角がじゅず状、胴がずん胴、前後の翅がほぼ同じ大きさです。アリは触角が「く」の字形、胴がくびれ、前翅が後翅より大きくなります（<a href="https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/pet-eisei/pet-doubutsu/shiroari.html" target="_blank" rel="noopener noreferrer">中野区「シロアリについて」</a>・<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>）。</li>
        </ul>
      </div>

      <h2>シロアリとクロアリの基本判別</h2>
      <p>
        シロアリは名前に「アリ」と付きますが、分類上はゴキブリに近い仲間で、クロアリ（ハチの仲間）とは生物分類が大きく異なります。羽アリの段階では見た目が似ていますが、以下の3点で確実に判別できます。
      </p>
      <table>
        <thead>
          <tr><th>判別点</th><th>シロアリの羽アリ</th><th>クロアリの羽アリ</th></tr>
        </thead>
        <tbody>
          <tr><td>触角の形</td><td>まっすぐな数珠状</td><td>L字に曲がる</td></tr>
          <tr><td>腹部のくびれ</td><td>くびれなし（寸胴）</td><td>明確なくびれあり</td></tr>
          <tr><td>羽の大きさ</td><td>前後4枚すべて同じ大きさ</td><td>前羽が大きく後羽が小さい</td></tr>
          <tr><td>体長</td><td>4〜7mm（種により異なる）</td><td>4〜13mm</td></tr>
        </tbody>
      </table>

      <h2>日本で被害をもたらす主要3種</h2>
      <h3>1. ヤマトシロアリ</h3>
      <p>
        日本全国に分布する最も一般的な在来種です。北海道の一部を除き全国で被害が確認されています。
      </p>
      <ul>
        <li><strong>体色</strong>：黒褐色〜暗褐色</li>
        <li><strong>体長</strong>：4〜7mm</li>
        <li><strong>群飛時期</strong>：4〜5月の昼間（雨上がりの暖かい日）</li>
        <li><strong>加害力</strong>：中程度。土壌からの侵入が主</li>
        <li><strong>巣の特徴</strong>：明確な巣を作らず、加害箇所＝巣となる「分散巣」型</li>
      </ul>

      <h3>2. イエシロアリ</h3>
      <p>
        関東以西の温暖地に分布し、ヤマトシロアリより加害力が強い種です。千葉県・神奈川県以西、四国・九州・沖縄で多く確認されます。
      </p>
      <ul>
        <li><strong>体色</strong>：黄褐色〜橙色</li>
        <li><strong>体長</strong>：7〜9mm（ヤマトシロアリより大型）</li>
        <li><strong>群飛時期</strong>：6〜7月の夜間（蒸し暑い夜）</li>
        <li><strong>加害力</strong>：強い。1コロニーで100万頭規模の大きな巣を作る</li>
        <li><strong>巣の特徴</strong>：地中や床下・壁内に明確な巣を作る</li>
      </ul>

      <h3>3. アメリカカンザイシロアリ</h3>
      <p>
        北米原産の外来種で、乾燥材を加害する特殊な生態を持ちます。1970年代に日本に侵入したとされ、関東を中心に被害が拡大しています。
      </p>
      <ul>
        <li><strong>体色</strong>：黄褐色〜赤褐色</li>
        <li><strong>体長</strong>：5〜8mm</li>
        <li><strong>群飛時期</strong>：6〜9月の昼間（高温期）</li>
        <li><strong>加害力</strong>：強い。床下を経由せず家具・建材から直接侵入</li>
        <li><strong>巣の特徴</strong>：構造材内部に小規模な巣を多数作る</li>
        <li><strong>特異性</strong>：粒状のフン（砂粒状）を排出する</li>
      </ul>

      <h2>群飛（ぐんぴ）を見つけたら確認すべきこと</h2>
      <h3>群飛とは何か</h3>
      <p>
        群飛は、シロアリの巣から羽アリが一斉に飛び立ち、新しい巣を作るためにペアリングする現象です。群飛が確認された場所は、近隣にシロアリの巣が存在することを示す<strong>最も確実なサイン</strong>です。
      </p>
      <h3>群飛発見時の3ステップ</h3>
      <ol>
        <li><strong>個体を採取し写真撮影</strong>：触角・腹部・羽の形がわかる接写を3枚以上撮影。死骸は密閉できる袋などに保管。</li>
        <li><strong>群飛場所と日時を記録</strong>：建物のどこから出てきたか（窓・床下点検口・換気口など）を特定。</li>
        <li><strong>専門業者に連絡</strong>：群飛は活動中の巣の証拠のため、できるだけ早く現地調査を依頼。</li>
      </ol>

      <h2>羽アリと間違えやすい虫</h2>
      <ul>
        <li><strong>ユスリカ</strong>：体が細長く、口の周りに毛束がある。シロアリより明らかに細い。</li>
        <li><strong>ハネカクシ</strong>：羽が小さく短い。腹部の節が明確。</li>
        <li><strong>シバンムシ</strong>：丸みのある体形で羽は背中に隠れる。シロアリとは形状が大きく異なる。</li>
      </ul>

      <h2>群飛時期カレンダー</h2>
      <table>
        <thead>
          <tr><th>時期</th><th>種類</th><th>地域</th><th>時間帯</th></tr>
        </thead>
        <tbody>
          <tr><td>4〜5月</td><td>ヤマトシロアリ</td><td>全国</td><td>昼間（雨上がり）</td></tr>
          <tr><td>6〜7月</td><td>イエシロアリ</td><td>関東以西</td><td>夜間（蒸し暑い夜）</td></tr>
          <tr><td>6〜9月</td><td>アメリカカンザイシロアリ</td><td>関東中心に拡大中</td><td>昼間（高温期）</td></tr>
        </tbody>
      </table>

      <h2>まとめ：写真による記録と早期のご相談をおすすめします</h2>
      <p>
        羽アリを見つけた段階で正確な判別ができれば、被害規模を最小限に抑える対応が可能です。<strong>触角・くびれ・羽の3点</strong>でシロアリかどうかを判別し、シロアリと判断された場合は群飛の写真と日時を記録のうえ、速やかに専門業者の床下点検を依頼してください。
        室内のどこから羽アリが出やすいかは<a href="/articles/shiroari-haneari-dokokara/">羽アリはどこから出る？</a>でご説明しています。
      </p>
      <p>
        在来の2種（ヤマトシロアリ・イエシロアリ）と外来種（アメリカカンザイシロアリ）では駆除手順が異なるため、種類の判別は対応方針の決定に直結する重要な情報です。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
