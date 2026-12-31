import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-aimitsumori")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-aimitsumori/" },
};

const faqs: FaqItem[] = [
  {
    question: "何社から見積もりを取ればよいですか？",
    answer:
      "中野区「シロアリについて」は、複数の業者から見積もりを取り、内容を比較して納得できる業者を選ぶよう案内しています。社数は示されていません（2026年12月31日確認）。本記事の手順では、まず2社に依頼する流れをご紹介しています。2社の説明が異なり判断に迷う場合は、3社目にも依頼して比べてください。",
  },
  {
    question: "相見積もりであることを伝えてもよいですか？",
    answer:
      "伝えて問題ありません。伝えることで、各社が条件をそろえて見積もりを作成しやすくなります。伝えずに進めると、後から工法や保証の異なる見積もりを比較していたと判明することがあります。",
  },
  {
    question: "金額が大きく異なる場合はどのように判断すればよいですか？",
    answer:
      "まず工法（バリア/ベイト）と施工範囲が同じかを確認してください。見積書の面積の数え方も確認が必要です。日本しろあり対策協会は、ヤマトシロアリでは通常1階の床面積を基準とするが業者によって表現に多少の違いがあり、イエシロアリの場合は2階の床面積も加わる場合があると回答しています（シロアリQ&A、2026年12月31日確認）。あわせて薬剤の種類、保証の範囲、床下に入れない場所の扱いを各社に確認し、説明に納得できるかどうかで判断してください。",
  },
  {
    question: "その場で契約を求められた場合はどうすればよいですか？",
    answer:
      "その場では契約せず、いったん持ち帰って検討してください。国民生活センターは、害虫駆除のトラブルについて、不安をあおるなどしてその場で契約をさせようとし、他の事業者と比較・検討する機会を奪うような事業者とは契約しないよう呼びかけています（2025年3月4日公表）。訪問販売で契約した場合は、クーリング・オフができることがあります。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} updatedAt="2026-12-31">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリ駆除は、同じ住宅でも会社によって見積もりが異なります。
        ただし、<strong>条件をそろえずに取得した見積もりは比較の材料になりません</strong>。
        床面積・工法・保証が異なる見積もりを金額だけで比較し、安い方を選んでしまうことは、よくある失敗の一つです。
      </p>

      <h2>そろえるべき4つの条件</h2>
      <ul>
        <li><strong>施工範囲</strong>：床下全体か、被害箇所のみか。何坪分か</li>
        <li><strong>工法</strong>：バリア工法（薬剤処理）か、ベイト工法（設置型）か</li>
        <li><strong>保証</strong>：年数に加え、再施工までか修繕までか</li>
        <li><strong>追加費用の条件</strong>：床下に進入できない区画、被害材の交換が出た場合の扱い</li>
      </ul>
      <p>
        この4つの条件をあらかじめ決めたうえで、各社に同じ内容で依頼します。
        条件を指定せずに依頼すると、会社ごとに見積もりの前提が異なってしまいます。
      </p>

      <h2>手順</h2>
      <ol>
        <li>床面積（坪数）と築年数、気になる症状をメモにする</li>
        <li>2社に現地調査を依頼する（相見積もりであることは伝えて問題ありません）</li>
        <li>調査時に「床下に入れない箇所があったか」を確認する</li>
        <li>見積書は<strong>項目別の内訳</strong>で受け取る（「一式」の表記にしない）</li>
        <li>金額差が出たら、工法・薬剤・保証・進入可否のどれが原因かを確認する</li>
      </ol>

      <h2>見積書で確認すべき項目</h2>
      <p>
        比較の際に重要となるのは、総額よりも内訳です。薬剤散布費・木部処理費・土壌処理費・点検費・保証費が
        それぞれいくらかを確認してください。「一式」とまとめられている場合は、内訳の提示を依頼してください。
        内訳を提示できない見積もりは、他社との比較に適しません。
      </p>
      <p>
        保証の読み方は<Link href="/articles/shiroari-hosho-naiyou/">「5年保証」は何を保証するのか</Link>、
        費用の相場観は<Link href="/articles/shiroari-kuchu-hiyou/">駆除費用の相場</Link>にまとめています。
      </p>

      <h2>価格だけで選ばない理由</h2>
      <p>
        国民生活センターは、害虫駆除の料金トラブル（相談事例はゴキブリ駆除）について「極端に安い価格を表示するウェブサイトや広告には気を付けましょう」と呼びかけています。
        作業終了後に、広告等で提示された料金と異なる高額な請求を受けた事例が多くみられるとし、複数社から見積もりを取って比較・検討することが大切だと説明しています（<a href="https://www.kokusen.go.jp/news/data/n-20250304_1.html" target="_blank" rel="noopener noreferrer">国民生活センター 2025年3月4日公表</a>、2026年12月24日確認）。
      </p>
      <p>
        金額とあわせて、次の3点を見積もりの段階で確認してください（いずれも2026年12月24日確認）。
      </p>
      <ul>
        <li><strong>薬剤</strong>：名称・濃度・使用量を確認します。協会の仕様書が、施工者に記録と5年間の保存を求めている項目です（<a href="https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「防除施工標準仕様書」</a>）。会社によって薬剤の種類が違っても、協会認定の薬剤であれば防蟻効力の基準を満たしています（<a href="https://www.hakutaikyo.or.jp/faq/2643.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「2社の見積もりで薬剤の種類が違う」</a>）。</li>
        <li><strong>施工方法</strong>：協会は、施工方法を事前に説明するよう業者を指導しており、納得できなければ他の業者を呼んで比べたほうがよいと案内しています（<a href="https://www.hakutaikyo.or.jp/faq/2706.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「施工方法の説明」</a>）。</li>
        <li><strong>保証の範囲と免責事項</strong>：協会は保証内容を定めていないため、施工する業者に確認が必要です（<a href="https://www.hakutaikyo.or.jp/faq/2639.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「保証の対象」</a>）。</li>
      </ul>
      <p>
        業者の見極め方は<Link href="/articles/shiroari-gyousha-erabikata/">業者の選び方</Link>、
        お住まいの地域で対応している会社は<Link href="/area/">エリア別ページ</Link>からご確認いただけます。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
