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
      "日本しろあり対策協会は「シロアリの薬剤は5年の効果を目処に作られているので、確実に防ぐためには5年ごとに施工して下さい」としています。前回の施工からの年数を目安に、次の施工の前に点検を受けておくと判断しやすくなります。前回の施工時期が分からない場合は、まず床下の現状を点検してもらうことをおすすめします。",
  },
  {
    question: "羽アリを見つけてから依頼するのでは遅いですか？",
    answer:
      "見つけた時点でご相談ください。東京都保健医療局は、羽アリの飛翔が見られた近くではシロアリによる被害がある可能性があるとし、早期発見・早期対応を呼びかけています。日本しろあり対策協会も、群飛期はシロアリが人前に姿を現す唯一の時期で、発見の絶好のチャンスだとしています。",
  },
  {
    question: "点検に適した季節はありますか？",
    answer:
      "点検の季節を定めた公的な基準は確認できませんでした。冬でもシロアリは土の中や木材の中で過ごしていると考えられるため（下の質問を参照）、ご都合のよい時期に受けていただいて差し支えありません。群飛の時期（ヤマトシロアリは4〜5月の昼間、イエシロアリは6〜7月の夜）より前に受けておくと、群飛が発生した際にも落ち着いて対応できます。",
  },
  {
    question: "冬のシロアリはどこにいますか？冬に姿が見えなければ点検は不要ですか？",
    answer:
      "シロアリはもともと熱帯・亜熱帯を中心に分布する昆虫で、低温に耐える機能を持たず、温度によって行動範囲が決まります。北海道立総合研究機構 林産試験場の試験地（旭川市・積雪期）では、外気温が約14〜−27℃の間を上下するなかでも、土の中は深さ15cmで0.9〜3.4℃、深さ30cmで1.3〜4.8℃とほぼ一定に保たれていました。冬のシロアリは、外から見えにくい土の中や木材の中で過ごしていると考えられます。そのため、冬に羽アリや姿を見かけないことは、いなくなったことを意味しません。被害の有無は季節によって変わらないため、冬でも床下の点検で現状を確認できます。",
  },
  {
    question: "無料点検を受けても問題ありませんか？",
    answer:
      "国民生活センターは、「無料で点検します」と訪問した業者に不安をあおられ、不要不急の工事を契約させられる「点検商法」の相談が寄せられているとして、点検結果を冷静に確認し業者の話をうのみにしないこと、その場で契約しないことを呼びかけています。点検後に契約を求められた場合は、いったん保留にし、同じ条件で他社からも見積もりを取ることをおすすめします。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} updatedAt="2026-12-21">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリ点検の時期は、<strong>羽アリが発生する時期から逆算する</strong>と決めやすくなります。
        群飛（巣から多数の羽アリが飛び出すこと）が見られた近くでは、
        シロアリによる被害がある可能性があります（東京都保健医療局・川崎市）。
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
        （2026年11月12日確認）
      </p>
      <p>
        お住まいの地域でどの種類が対象となるかは
        <Link href="/articles/shiroari-shurui-bunpu/">種類と分布</Link>、
        都道府県別の時期は<Link href="/area/">エリア別ページ</Link>でご確認いただけます。
      </p>

      <h2>点検のサイクルは5年が基準です</h2>
      <p>
        日本しろあり対策協会は、シロアリの薬剤は5年の効果を目処に作られているため、
        確実に防ぐためには5年ごとに施工するよう案内しています。
        前回の施工から5年を迎える前に点検を受けておくと、次の施工の要否を判断しやすくなります。
      </p>
      <p className="text-sm">
        出典：公益社団法人 日本しろあり対策協会
        <a href="https://www.hakutaikyo.or.jp/faq/2679.html" target="_blank" rel="noopener noreferrer">
          「シロアリ工事は何年ごとにするものなのでしょうか。」
        </a>
        （2026年12月21日確認）
      </p>
      <p>
        前回の施工時期が分からない住宅や中古で取得した住宅は、年数を推測するよりも
        <Link href="/articles/shiroari-yukashita-tenken/">床下点検</Link>で現状を確認することをおすすめします。
      </p>
      <p>
        新築時・築5年前後・中古住宅・リフォーム時の段階ごとの確認事項は
        <Link href="/articles/shiroari-chikunensu-meyasu/">築年数別のシロアリ対策</Link>にまとめています。
      </p>

      <h2>群飛の前に点検を受けるメリット</h2>
      <p>
        群飛の時期より前に点検を済ませておくと、被害があった場合でも
        <strong>複数社から見積もりを取る時間</strong>が確保しやすくなります。
        国民生活センターは、点検をきっかけにした工事の契約について
        「その場で契約しないようにしましょう」と呼びかけています（
        <a href="https://www.kokusen.go.jp/news/data/n-20180301_1.html" target="_blank" rel="noopener noreferrer">
          国民生活センター「点検商法」2018年3月1日公表
        </a>
        、2026年12月21日確認）。
      </p>
      <p>
        比較の手順は<Link href="/articles/shiroari-aimitsumori/">相見積もりの取り方</Link>にまとめています。
      </p>

      <h2>点検の前にご自身で確認しておくこと</h2>
      <ul>
        <li>台所・洗面所・トイレ・浴室など水を使う場所の床に、沈み・浮きがないか</li>
        <li>基礎の外側や床下に蟻道（土でできた細いトンネル）がないか</li>
        <li>玄関まわりなどの木部を軽くたたいて、空洞音がしないか</li>
        <li>春〜初夏に羽アリを見たか。見た場合はその<strong>時間帯</strong>（昼か夜か）</li>
      </ul>
      <p>
        東京都保健医療局は、シロアリの被害の例として「床が沈んだり、木材をたたくと空洞音がしたり」すること、移動のために「蟻道」を作ることを挙げています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>）。川崎市は、台所・洗面所・トイレ・浴室の床下や玄関まわりが被害を受けやすく、被害が進むと床が浮いてくるとしています（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」</a>）（いずれも2026年12月11日確認）。
      </p>
      <p>
        該当するものがあれば、点検時にお伝えください。症状の詳しい見方は
        <Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>でご説明しています。
      </p>

      <FAQ items={faqs} />
      <p className="text-sm">
        冬のシロアリに関する出典：地方独立行政法人 北海道立総合研究機構 林産試験場
        <a href="https://www.hro.or.jp/upload/8038/1308-4.pdf" target="_blank" rel="noopener noreferrer">
          「道北地域におけるシロアリの生息状況 ―シロアリの生態と生息環境―」
        </a>
        （2026年11月22日確認）
      </p>
    </ArticleLayout>
  );
}
