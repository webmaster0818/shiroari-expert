import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-tenken-jiki")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-tenken-jiki/" },
};

const faqs: FaqItem[] = [
  {
    question: "点検は何年おきに受ければよいですか？",
    answer:
      "日本しろあり対策協会は「シロアリの薬剤は5年の効果を目処に作られているので、確実に防ぐためには5年ごとに施工して下さい」としています。これは施工の間隔です。点検については、住宅金融支援機構の「マイホーム維持管理の目安（一戸建て・木造住宅）」が、土台・床組の点検時期の目安を4〜5年ごととしています。前回の施工時期が分からない場合は、まず床下の現状を点検してもらうことをおすすめします。",
  },
  {
    question: "羽アリを見つけてから依頼するのでは遅いですか？",
    answer:
      "見つけた時点でご相談ください。東京都保健医療局は、羽アリの飛翔が見られた近くではシロアリによる被害がある可能性があるとし、早期発見・早期対応を呼びかけています。日本しろあり対策協会も、群飛期はシロアリが人前に姿を現す唯一の時期で、発見の絶好のチャンスだとしています。一方、北海道立総合研究機構 林産試験場は、巣から羽アリが出るのは巣が十分に成熟しているということで、過去何年かにわたって食害し続けていたと考えられるため、早急に専門業者に相談するよう案内しています。羽アリを待たず、定期的に点検を受けることをおすすめします。",
  },
  {
    question: "点検に適した季節はありますか？",
    answer:
      "点検の季節を定めた公的な基準は確認できませんでした。日本しろあり対策協会は、建物の土台部分や床下の被害はなかなか発見しにくいため、定期的な調査を行うよう案内しており、季節は指定していません。季節よりも、前回の施工や点検からの年数を目安にすることをおすすめします。群飛の時期（ヤマトシロアリは4〜5月の昼間、イエシロアリは6〜7月の夜）に羽アリを見かけた場合は、時期を待たずにご相談ください。",
  },
  {
    question: "冬のシロアリはどこにいますか？冬に姿が見えなければ点検は不要ですか？",
    answer:
      "シロアリはもともと熱帯・亜熱帯を中心に分布する昆虫で、低温に耐える機能を持たず、温度によって行動範囲が決まります。北海道立総合研究機構 林産試験場の試験地（旭川市・積雪期）では、外気温が約14〜−27℃の間を上下するなかでも、土の中は深さ15cmで0.9〜3.4℃、深さ30cmで1.3〜4.8℃とほぼ一定に保たれていました。同試験場は、さらに深い部分や、土の中にある木材の中では、それ以上の温度であることが予想されるとしています。また、日本しろあり対策協会は、羽アリの群飛期を「シロアリが人前に姿を現す唯一の時期」としています。そのため、冬に羽アリや姿を見かけないことだけでは、シロアリがいないとは判断できません。協会は、床下などの被害は発見しにくいため定期的な調査を行うよう案内しており、冬の点検を不要とする公的な基準は確認できませんでした。",
  },
  {
    question: "無料点検を受けても問題ありませんか？",
    answer:
      "国民生活センターは、「無料で点検します」と訪問した業者に不安をあおられ、不要不急の工事を契約させられる「点検商法」の相談が寄せられているとして、点検結果を冷静に確認し業者の話をうのみにしないこと、その場で契約しないことを呼びかけています。「点検させてほしい」と訪問してくる業者には応対せず、工事の契約をする場合は複数の業者から見積もりを取って比較検討するよう案内しています。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} updatedAt="2026-12-28">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリ点検を受ける季節を定めた公的な基準は、確認できませんでした。
        日本しろあり対策協会は、建物の土台部分や床下の被害はなかなか発見しにくいため、<strong>定期的な調査を行う</strong>よう案内しています（
        <a href="https://www.hakutaikyo.or.jp/faq/2274.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>・2026年12月28日確認）。
      </p>
      <p>
        羽アリが発生する時期は、シロアリに気づく手がかりになります。協会は、群飛（巣から多数の羽アリが飛び出すこと）の時期を
        「シロアリ発見の絶好のチャンス」とし、東京都保健医療局は、羽アリの飛翔が見られた近くでは
        シロアリによる被害がある可能性があるとしています（出典は各項目に記載）。
      </p>

      <h2>群飛の時期（種類と地域による違い）</h2>
      <ul>
        <li><strong>ヤマトシロアリ</strong>：4〜5月の昼間。ただし沖縄は2月、東北・北海道は6月ごろ</li>
        <li><strong>イエシロアリ</strong>：6〜7月の夜。電灯に飛来する</li>
        <li><strong>アメリカカンザイシロアリ</strong>：6〜9月の昼間に複数回</li>
      </ul>
      <p className="text-sm">
        出典：公益社団法人 日本しろあり対策協会
        <a href="https://www.hakutaikyo.or.jp/faq/2278.html" target="_blank" rel="noopener noreferrer">
          「羽アリが飛ぶ時期はいつごろですか？」
        </a>
        （2026年12月28日確認）
      </p>
      <p>
        お住まいの地域でどの種類が対象となるかは
        <Link href="/articles/shiroari-shurui-bunpu/">種類と分布</Link>、
        都道府県別の時期は<Link href="/area/">エリア別ページ</Link>でご確認いただけます。
      </p>

      <h2>施工は5年ごと、土台・床組の点検は4〜5年ごとが目安です</h2>
      <p>
        日本しろあり対策協会は、シロアリの薬剤は5年の効果を目処に作られているため、
        確実に防ぐためには5年ごとに施工するよう案内しています。
        これは施工の間隔で、点検の間隔を定めたものではありません。
      </p>
      <p>
        点検については、住宅金融支援機構の「マイホーム維持管理の目安（一戸建て・木造住宅）」が、
        土台・床組の点検時期の目安を4〜5年ごと、防腐・防蟻の再処理の目安を5〜10年としています（
        <a href="https://www.jhf.go.jp/hensai/hosyu/kanri.html" target="_blank" rel="noopener noreferrer">住宅金融支援機構「入居後の住まいの保守管理」</a>・2026年12月28日確認）。
        同機構は、工法・仕様・所在地の気候等によって時期は異なるとしています。
      </p>
      <p className="text-sm">
        出典：公益社団法人 日本しろあり対策協会
        <a href="https://www.hakutaikyo.or.jp/faq/2679.html" target="_blank" rel="noopener noreferrer">
          「シロアリ工事は何年ごとにするものなのでしょうか。」
        </a>
        （2026年12月28日確認）
      </p>
      <p>
        前回の施工時期が分からない住宅や中古で取得した住宅は、年数を推測せず、
        <Link href="/articles/shiroari-yukashita-tenken/">床下点検</Link>で現状を確認することをおすすめします。
      </p>
      <p>
        新築時・築5年前後・中古住宅・リフォーム時の段階ごとの確認事項は
        <Link href="/articles/shiroari-chikunensu-meyasu/">築年数別のシロアリ対策</Link>にまとめています。
      </p>

      <h2>群飛の前に点検を受ける場合の考え方</h2>
      <p>
        群飛の前に点検を受けるよう定めた公的な基準は確認できませんでした。
        群飛の前でも後でも、点検の結果をもとに<strong>その場で契約しない</strong>ことが大切です。
        国民生活センターは、「点検させてほしい」と訪問してくる業者には応対せず、点検の結果で工事を勧められてもその場で契約しないこと、
        契約をする場合は複数の業者から見積もりを取って比較検討することを呼びかけています（
        <a href="https://www.kokusen.go.jp/news/data/n-20180301_1.html" target="_blank" rel="noopener noreferrer">国民生活センター「点検商法」2018年3月1日公表</a>
        、2026年12月28日確認）。
      </p>
      <p>
        比較の手順は<Link href="/articles/shiroari-aimitsumori/">相見積もりの取り方</Link>にまとめています。
      </p>

      <h2>点検の前にご自身で確認しておくこと</h2>
      <ul>
        <li>台所・洗面所・トイレ・浴室など水を使う場所の床に、沈み・浮きがないか</li>
        <li>基礎の外側や床下に蟻道（土でできた細いトンネル）がないか</li>
        <li>玄関まわりなどの木部を軽くたたいて、空洞音がしないか</li>
        <li>春〜夏に羽アリを見たか。見た場合はその<strong>時間帯</strong>（昼か夜か）</li>
      </ul>
      <p>
        東京都保健医療局は、シロアリの被害の例として「床が沈んだり、木材をたたくと空洞音がしたり」すること、移動のために「蟻道」を作ることを挙げています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>）。川崎市は、台所・洗面所・トイレ・浴室の床下や玄関まわりが被害を受けやすく、被害が進むと床が浮いてくるとしています（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」</a>）（いずれも2026年12月28日確認）。
      </p>
      <p>
        該当するものがあれば、点検時にお伝えください。症状の詳しい見方は
        <Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>でご説明しています。
      </p>

      <FAQ items={faqs} />
      <p className="text-sm">
        冬のシロアリに関する出典：地方独立行政法人 北海道立総合研究機構 林産試験場
        <a href="https://www.hro.or.jp/upload/10413/10304010104.pdf" target="_blank" rel="noopener noreferrer">
          「道北地域におけるシロアリの生息状況 ―シロアリの生態と生息環境―」
        </a>
        、
        羽アリと食害の年数に関する出典：同
        <a href="https://www.hro.or.jp/upload/8038/1308-4.pdf" target="_blank" rel="noopener noreferrer">「住宅に発生した羽アリ」</a>
        （いずれも2026年12月28日確認）
      </p>
    </ArticleLayout>
  );
}
