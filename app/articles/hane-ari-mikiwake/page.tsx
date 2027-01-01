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
      "ヤマトシロアリの羽アリは白くありません。川崎市・秋田市の解説では、体は黒褐色（川崎市は「大部分が黒褐色」）で、翅は暗褐色とされています。乳白色なのは働きアリ・兵アリです。名古屋市は、イエシロアリの羽アリは翅が淡黄色で、体色もヤマトシロアリのように黒くないと説明しています。窓際などで見かける黒っぽい羽アリもシロアリの可能性があるため、触角・くびれ・翅の形で見分けてください。",
  },
  {
    question: "シロアリの羽アリとクロアリの羽アリはどう違いますか？",
    answer:
      "触角・胴・翅の3点が違います。シロアリは触角が数珠状でまっすぐ、胴がずん胴で、前後の翅がほぼ同じ大きさです。アリは触角が「く」の字形、胴がくびれ、前翅が後翅より大きくなります（中野区・川崎市・大阪市港区の資料、2027年1月1日確認）。",
  },
  {
    question: "ヤマトシロアリとイエシロアリの違いは？",
    answer:
      "分布と羽アリが飛ぶ時期が異なります。日本しろあり対策協会は、ヤマトシロアリは北海道北部を除く日本全土に分布して4〜5月の昼間（沖縄は2月、東北・北海道は6月頃）に、イエシロアリは神奈川県以西の海岸線に沿った温暖な地域と千葉県の一部、南西諸島、小笠原諸島に分布して6〜7月の夜に群飛すると説明しています。中野区は、イエシロアリは加害速度が速く、被害は建物全体に及ぶとしています（2027年1月1日確認）。",
  },
  {
    question: "アメリカカンザイシロアリは在来種と何が違いますか？",
    answer:
      "東京都保健医療局は、ほかのシロアリのように地面から侵入するのではなく、羽アリが住宅などへ直接入り込み、屋根裏や壁の中、家具などで繁殖することを大きな特徴に挙げています。木材の内部に巣を作るため被害箇所の特定が難しく、中古家具や輸入木材製品を搬入する際は注意するよう案内しています。中野区は、対応していない業者もあるとしています（2027年1月1日確認）。",
  },
  {
    question: "羽アリを発見したら写真を撮るべきですか？",
    answer:
      "写真に加えて、虫そのものと出てきた場所の記録を残すことをおすすめします。日本しろあり対策協会は、業者が来るまで出来ればそのままにしておいたほうがよいとし、殺虫剤を使う場合は、出てきた箇所をメモし、出てきた虫は袋などに入れて保管して、業者が来た際に見せるよう回答しています（2027年1月1日確認）。",
  },
  {
    question: "羽アリの群飛は何回起こりますか？",
    answer:
      "日本しろあり対策協会は、アメリカカンザイシロアリは6〜9月の昼間に数回ずつ何度も群飛すると説明しています。ヤマトシロアリとイエシロアリの群飛の回数は、確認した自治体と協会の資料には記載がありませんでした。毎年5月ごろに羽アリが出るという相談に対し、日本しろあり対策協会は「シロアリの羽アリにほぼ間違いないので専門業者に見てもらって下さい」と回答しています（2027年1月1日確認）。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} updatedAt="2027-01-01">
      <FaqJsonLd items={faqs} />
      <p>
        春から夏にかけて、窓際に羽のある虫が集まることがあります。シロアリの羽アリであれば、近くに被害がある可能性があります。本記事では、<strong>触角・くびれ・翅の3点</strong>でアリと見分ける方法と、ヤマトシロアリ・イエシロアリ・アメリカカンザイシロアリの違いを、自治体と日本しろあり対策協会の資料にもとづいて整理します。
      </p>

      <div className="notice-box">
        <p className="font-bold text-primary-dark mb-1">結論：ヤマトシロアリの羽アリは白くなく、黒褐色です</p>
        <ul className="text-sm leading-relaxed mb-0">
          <li><strong>羽アリの色</strong>：ヤマトシロアリの羽アリは体の大部分が黒褐色で、翅は暗褐色です（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>・<a href="https://www.city.akita.lg.jp/kurashi/kenko/1005367/1013033/1009997/1005527.html" target="_blank" rel="noopener noreferrer">秋田市「衛生害虫（シロアリ）」</a>）。イエシロアリの羽アリは翅が淡黄色で、体色もヤマトシロアリのように黒くありません（<a href="https://www.city.nagoya.jp/kenkofukushi/eisei/1015269/1034848/1015298/1034489/1015332.html" target="_blank" rel="noopener noreferrer">名古屋市衛生研究所「シロアリ類」</a>）。</li>
          <li><strong>白いのは巣の中の個体</strong>：働きアリ・兵アリは体色が乳白色です（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>）。</li>
          <li><strong>見分け方</strong>：シロアリは触角がじゅず状、胴がずん胴、前後の翅がほぼ同じ大きさです。アリは触角が「く」の字形、胴がくびれ、前翅が後翅より大きくなります（<a href="https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/pet-eisei/pet-doubutsu/shiroari.html" target="_blank" rel="noopener noreferrer">中野区「シロアリについて」</a>・<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>）。</li>
        </ul>
      </div>

      <h2>シロアリとクロアリの基本判別</h2>
      <p>
        シロアリは名前に「アリ」と付きますが、アリの仲間ではありません。川崎市は、シロアリの祖先はゴキブリの祖先と一緒だと言われていると説明しています。羽アリは見た目が似ていますが、次の3点が異なります。
      </p>
      <table>
        <thead>
          <tr><th>判別点</th><th>シロアリの羽アリ</th><th>アリの羽アリ</th></tr>
        </thead>
        <tbody>
          <tr><td>触角の形</td><td>数珠状でまっすぐ</td><td>「く」の字形（まっすぐ伸ばすこともある）</td></tr>
          <tr><td>胴</td><td>ずん胴</td><td>くびれている</td></tr>
          <tr><td>翅の大きさ</td><td>前後の翅がほぼ同じ大きさ</td><td>前翅が大きく、後翅が小さい</td></tr>
        </tbody>
      </table>
      <p className="text-sm">
        出典：<a href="https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/pet-eisei/pet-doubutsu/shiroari.html" target="_blank" rel="noopener noreferrer">中野区「シロアリについて」</a>・<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>・<a href="https://www.city.osaka.lg.jp/minato/cmsfiles/contents/0000623/623811/003.pdf" target="_blank" rel="noopener noreferrer">大阪市港区「シロアリ」（PDF）</a>（2027年1月1日確認）
      </p>

      <h2>日本で被害をもたらす主要3種</h2>
      <p>
        日本しろあり対策協会は、建築物を加害するシロアリは主にヤマトシロアリとイエシロアリで、最近は「乾材シロアリ」の仲間であるアメリカカンザイシロアリとダイコクシロアリの被害が増えてきていると説明しています（<a href="https://www.hakutaikyo.or.jp/faq/1813.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「わが国で建築物を加害するシロアリの種類と分布」</a>・2027年1月1日確認）。ここでは、このうち3種を取り上げます。
      </p>
      <h3>1. ヤマトシロアリ</h3>
      <ul>
        <li><strong>分布</strong>：北海道北部を除く日本全土（協会）</li>
        <li><strong>羽アリの色</strong>：体は黒褐色、翅は暗褐色（秋田市）</li>
        <li><strong>羽アリの体長</strong>：4.5〜7.5mm（秋田市）</li>
        <li><strong>巣</strong>：特別な巣は作らず、加害した場所が巣を兼ねる（中野区）</li>
        <li><strong>被害</strong>：湿った木材や土の中で生活し、主に建物の下部を加害する（中野区）</li>
      </ul>

      <h3>2. イエシロアリ</h3>
      <ul>
        <li><strong>分布</strong>：神奈川県以西の海岸線に沿った温暖な地域と千葉県の一部、南西諸島、小笠原諸島（協会）</li>
        <li><strong>羽アリの色</strong>：翅は淡黄色で、体色もヤマトシロアリのように黒くない（名古屋市）</li>
        <li><strong>羽アリの体長</strong>：7〜8mm（名古屋市・板橋区）、7.4〜9.4mm（大阪市港区の資料）</li>
        <li><strong>巣</strong>：建物や地中に塊状の大きな巣を作り、大きいものでは100万頭に達する（中野区）</li>
        <li><strong>被害</strong>：水を運んで木材を湿らせながら加害し、被害は建物全体に及ぶ（中野区）</li>
      </ul>

      <h3>3. アメリカカンザイシロアリ</h3>
      <ul>
        <li><strong>分布</strong>：日本の半数以上の都道府県で見つかっている（中野区）。宮城県から沖縄県まで24都府県で点在（大阪市港区の資料）</li>
        <li><strong>体長</strong>：6〜8mm（大阪市港区の資料）</li>
        <li><strong>巣</strong>：特別に加工した巣や蟻道は作らず、乾燥した木材の中に小集団で生活する（中野区）</li>
        <li><strong>被害</strong>：建物の乾いた木材や、ピアノ・たんす・机などの家具類を食害する（中野区）</li>
        <li><strong>特徴</strong>：被害材の孔から、乾いた砂粒状の糞を排出する（中野区）</li>
      </ul>
      <p className="text-sm">
        出典：<a href="https://www.hakutaikyo.or.jp/faq/1813.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「わが国で建築物を加害するシロアリの種類と分布」</a>・<a href="https://www.city.akita.lg.jp/kurashi/kenko/1005367/1013033/1009997/1005527.html" target="_blank" rel="noopener noreferrer">秋田市「衛生害虫（シロアリ）」</a>・<a href="https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/pet-eisei/pet-doubutsu/shiroari.html" target="_blank" rel="noopener noreferrer">中野区「シロアリについて」</a>・<a href="https://www.city.nagoya.jp/kenkofukushi/eisei/1015269/1034848/1015298/1034489/1015332.html" target="_blank" rel="noopener noreferrer">名古屋市衛生研究所「シロアリ類」</a>・<a href="https://www.city.itabashi.tokyo.jp/kenko/eisei/doubutsu/sumai/1004038.html" target="_blank" rel="noopener noreferrer">板橋区「すまいの虫図鑑 シロアリ」</a>・<a href="https://www.city.osaka.lg.jp/minato/cmsfiles/contents/0000623/623811/003.pdf" target="_blank" rel="noopener noreferrer">大阪市港区「シロアリ」（PDF）</a>（2027年1月1日確認）
      </p>

      <h2>群飛（ぐんぴ）を見つけたら確認すべきこと</h2>
      <h3>群飛とは何か</h3>
      <p>
        群飛は、巣から多数の羽アリが飛び出すことです。飛び立った羽アリは翅を落として交尾し、新しい巣を作ります（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>）。東京都保健医療局は、羽アリの飛翔が見られた近くでは<strong>シロアリによる被害がある可能性がある</strong>としています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>）。いずれも2027年1月1日確認。
      </p>
      <h3>群飛発見時の3ステップ</h3>
      <ol>
        <li><strong>出てきた場所を記録する</strong>：秋田市は、羽アリの這い出すところから被害箇所がわかることがあるとしています（<a href="https://www.city.akita.lg.jp/kurashi/kenko/1005367/1013033/1009997/1005527.html" target="_blank" rel="noopener noreferrer">秋田市「衛生害虫（シロアリ）」</a>）。</li>
        <li><strong>虫を保管する</strong>：殺虫剤を使う場合、協会は、出てきた箇所をメモし、出てきた虫を袋などに入れて保管し、業者に見せるよう回答しています（<a href="https://www.hakutaikyo.or.jp/faq/2669.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「殺虫剤をスプレーしてもよいでしょうか」</a>）。</li>
        <li><strong>専門業者に建物を見てもらう</strong>：玄関前に羽アリの死骸が数匹落ちていたという相談にも、協会は念のため点検してもらうよう回答しています（<a href="https://www.hakutaikyo.or.jp/faq/2673.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「羽アリの死骸が数匹落ちていました」</a>）。</li>
      </ol>
      <p>
        秋田市は、這い出てきた羽アリは市販の殺虫剤で駆除できるものの、木材の内部にはまだ職アリがいるため、引き続き加害されると説明しています（<a href="https://www.city.akita.lg.jp/kurashi/kenko/1005367/1013033/1009997/1005527.html" target="_blank" rel="noopener noreferrer">秋田市「衛生害虫（シロアリ）」</a>・2027年1月1日確認）。
      </p>

      <h2>群飛時期カレンダー</h2>
      <table>
        <thead>
          <tr><th>種類</th><th>日本しろあり対策協会</th><th>東京都保健医療局</th><th>大阪市港区の資料</th></tr>
        </thead>
        <tbody>
          <tr><td>ヤマトシロアリ</td><td>4〜5月の昼間（沖縄2月、東北・北海道6月頃）</td><td>主に4〜5月、雨上がりで晴れた風のある日の昼間</td><td>4〜6月の昼間</td></tr>
          <tr><td>イエシロアリ</td><td>6〜7月の夜。電灯に飛来</td><td>主に6〜7月頃の夕方。夜間にも飛翔することがある</td><td>6〜7月の夕方〜夜</td></tr>
          <tr><td>アメリカカンザイシロアリ</td><td>6〜9月の昼間に数回ずつ何度も</td><td>主に5〜9月の日中</td><td>6〜9月の昼間</td></tr>
        </tbody>
      </table>
      <p className="text-sm">
        出典：<a href="https://www.hakutaikyo.or.jp/faq/2278.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「羽アリが飛ぶ時期はいつごろですか？」</a>・<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・<a href="https://www.city.osaka.lg.jp/minato/cmsfiles/contents/0000623/623811/003.pdf" target="_blank" rel="noopener noreferrer">大阪市港区「シロアリ」（PDF）</a>（2027年1月1日確認）
      </p>

      <h2>まとめ：出てきた場所の記録と虫の保管をおすすめします</h2>
      <p>
        羽アリを見つけたら、<strong>触角・くびれ・翅の3点</strong>でシロアリかどうかを見分けます。シロアリと思われる場合は、出てきた場所と日時を記録し、虫を袋などに保管したうえで、専門業者に建物の点検を依頼してください。
        室内のどこから羽アリが出やすいかは<a href="/articles/shiroari-haneari-dokokara/">羽アリはどこから出る？</a>でご説明しています。
      </p>
      <p>
        アメリカカンザイシロアリには対応していない業者もあると中野区は案内しています（<a href="https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/pet-eisei/pet-doubutsu/shiroari.html" target="_blank" rel="noopener noreferrer">中野区「シロアリについて」</a>・2027年1月1日確認）。点検を依頼する際は、羽アリを見た時期と時間帯もあわせて伝えてください。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
