import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";
import { PROVIDERS } from "../../lib/providers";

// ⚠️ 保証の中身は会社ごとに違う。既定は providers.ts の表記を並べ、公式を読み直した会社だけ WARRANTY_CHECKED で差し替える
//    （providers.ts は TOP・比較表・口コミページでも使うため、この記事の都合では変えない）。「全社こうです」とまとめない。
const meta = getArticle("shiroari-hosho-naiyou")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-hosho-naiyou/" },
};

// 2026-12-30 に公式を読み直した会社（シロアリ110番・害獣駆除110番・ミツモアは公式を開けず、くらしのマーケットは該当ページを確認できず据え置き）
const WARRANTY_CHECKED: Record<string, { warranty: string; confirmed: string }> = {
  asante: {
    warranty:
      "5年間保証。保証期間中にシロアリが再発した場合は無料で再施工。年1回の無料点検と、リフォームで交換した部材への再処理（構造上必要と判断した部材）を含む。保証書は希望者のみに発行",
    confirmed: "2026年12月30日",
  },
  "house-protect": {
    warranty:
      "害獣駆除の案内に「安心の10年保証」と記載。期間内の再発は無償で対応。保証期間は築年数や施工内容などにより変動し、詳しくは現場調査時に説明。公式トップページにシロアリの保証の記載はなし",
    confirmed: "2026年12月30日",
  },
};

function QA({ id, children }: { id: number; children: React.ReactNode }) {
  return (
    <a href={`https://www.hakutaikyo.or.jp/faq/${id}.html`} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

const faqs: FaqItem[] = [
  {
    question: "5年保証があれば再発しても無料ですか？",
    answer:
      "保証書の記載内容によります。日本しろあり対策協会は、再発したシロアリを駆除することまでが保証内容の場合もあり、修復費用まで責任を負う場合は上限金額が記載されていると回答しています（シロアリQ&A）。契約前に、再発時に何がどこまで無料となるのかを書面でご確認ください。",
  },
  {
    question: "保証が無効になるのはどのような場合ですか？",
    answer:
      "日本しろあり対策協会のシロアリQ&Aでは、無断でリフォームすると保証が無効になってしまう場合があること、施工した業者がなくなった場合は保証が無効になることが挙げられています。このほかの条件は業者によって異なるため、雨漏り・漏水や自然災害があった場合、定期点検を受けなかった場合の扱いを、契約前に保証書の書式でご確認ください。",
  },
  {
    question: "保証年数が長いほど良い業者といえますか？",
    answer:
      "年数だけでは判断できません。日本しろあり対策協会によると、保証内容は業者によって異なり、協会が認定する薬剤の有効期間は5年です。5年を超える保証を提示された場合は、期間の途中で再施工や点検が必要か、その費用をどちらが負担するかを見積もりのときにご確認ください。",
  },
  {
    question: "床下に入れない場所があると言われた場合はどうすればよいですか？",
    answer:
      "見積もりのときに「進入できなかった箇所は保証に含まれるか」をご確認ください。日本しろあり対策協会は、保証は各業者の判断で行っており統一したルールはなく、一般的には部分施工の場合は保証がつかない場合が多いと回答しています。床下の一部を施工できないときの扱いも、業者に確かめて書面に残しておくと安心です。",
  },
  {
    question: "シロアリ駆除は何年おきに行えばよいですか？保証が切れたら必ず再施工が必要ですか？",
    answer:
      "公益社団法人日本しろあり対策協会は、シロアリの薬剤は5年の効果を目処に作られているため、確実に防ぐには5年ごとに施工するよう回答しています。また、薬剤の有効期限は5年で、5年を過ぎたからといってすぐに被害が出るわけではないものの、確実に防ぐには再施工を勧めるとしています（いずれも同協会「シロアリQ&A」）。5年保証の期限が近づいたら、再施工の時期を施工した業者にご相談ください。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} updatedAt="2026-12-30">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリの工事には、一般的に5年の保証が付いているとされています（
        <QA id={2652}>日本しろあり対策協会Q&amp;A</QA>）。
        ただし、<strong>保証の内容は業者によって異なります</strong>（<QA id={2650}>同Q&amp;A</QA>）。
        協会は、どこまで責任を負うかは保証書の記載内容によるとし、再発したシロアリを駆除することまでが保証内容の場合もあること、
        修復費用まで責任を負う場合は上限金額が記載されていることを説明しています（<QA id={2653}>同Q&amp;A</QA>）。
        そのため、年数だけで比較することはおすすめできません。
      </p>
      <p>
        なお、シロアリ駆除を<strong>何年おきに行うかの目安は5年</strong>です。日本しろあり対策協会は、薬剤が5年の効果を目処に作られているため、確実に防ぐには5年ごとの施工を勧めています（
        <QA id={2679}>協会Q&amp;A</QA>）。
        保証が5年である理由についても、協会は、認定する薬剤の有効期間が5年になっていることを挙げています（<QA id={2659}>同Q&amp;A</QA>）。
      </p>

      <h2>保証で確認すべき4つの項目</h2>
      <p>
        保証に関して<strong>協会で統一したルールはなく、各業者の判断で行われています</strong>（<QA id={2651}>協会Q&amp;A</QA>）。
        次の4つは、協会の回答をもとに当サイトが整理した、見積もりのときに確認しておきたい項目です。
      </p>
      <ul>
        <li><strong>範囲</strong>：再発時の駆除だけか、被害を受けた木材の修復費用まで含むか。修復費用を含む場合の上限金額はいくらか。風呂場だけなどの部分施工でも保証が付くか（協会によると、部分施工では保証がつかない場合が多い）</li>
        <li><strong>年数</strong>：何年か。いつから数えるか（施工日か、引き渡し日か）</li>
        <li><strong>免責</strong>：どのような場合に無効になるか。協会は、無断でリフォームすると保証が無効になる場合があると説明しています（<QA id={2692}>協会Q&amp;A</QA>）。漏水や自然災害があった場合の扱いも確認</li>
        <li><strong>義務</strong>：定期点検を受けることが保証の条件か。受けなかった場合にどうなるか、点検は有料か</li>
      </ul>
      <p>
        <strong>定期点検</strong>について、協会は、業者が加入している保険会社が年1回の点検を義務付けている場合が一般的だと回答しています（
        <QA id={2700}>協会Q&amp;A</QA>）。
        点検を受けなかったときに保証が続くかどうかは、この回答では触れられていないため、契約する業者にご確認ください。
        あわせて、点検の案内が届く連絡先と、転居した場合の変更方法も確認しておくことをおすすめします。
      </p>

      <h2>各社の公式表記</h2>
      <p>
        当サイトで掲載している業者の保証について、<strong>公式サイトの記載をもとに</strong>まとめています。
        確認日は会社ごとに異なります。条件は加盟店や施工内容によって異なるため、最終的な内容は見積もり時にご確認ください。
      </p>
      <div className="table-wrapper">
        <table className="w-full border-collapse text-sm bg-white">
          <thead>
            <tr className="bg-primary text-white">
              <th className="px-3 py-3 text-left font-bold">業者</th>
              <th className="px-3 py-3 text-left font-bold">保証（公式サイトの記載）</th>
              <th className="px-3 py-3 text-left font-bold whitespace-nowrap">確認日</th>
            </tr>
          </thead>
          <tbody>
            {PROVIDERS.map((p, i) => (
              <tr key={p.slug} className={i % 2 === 0 ? "bg-white" : "bg-muted-bg"}>
                <td className="px-3 py-3 align-top border-t border-border font-bold">{p.name}</td>
                <td className="px-3 py-3 align-top border-t border-border">{WARRANTY_CHECKED[p.slug]?.warranty ?? p.warranty}</td>
                <td className="px-3 py-3 align-top border-t border-border whitespace-nowrap text-xs">
                  {WARRANTY_CHECKED[p.slug]?.confirmed ?? p.sourceConfirmed}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        ※加盟店や出店事業者が施工するサービスでは、<strong>保証をどの会社が行うのか</strong>（窓口の会社か、実際に施工する会社か）を契約前にご確認ください。
        協会は、保証は業者が行うものであり、その業者がなくなった場合は無効になると回答しています（<QA id={2657}>協会Q&amp;A</QA>）。
      </p>

      <h2>保証書の受け取りまで確認してください</h2>
      <p>
        再発時にどこまで責任を負うかは保証書の記載内容によるため（<QA id={2653}>協会Q&amp;A</QA>）、
        口頭の説明や見積書の「5年保証」の一行だけで済ませず、施工後に保証書を受け取って内容を確認することをおすすめします。
      </p>
      <ul>
        <li>保証書の発行は会社により扱いが異なります。たとえばアサンテは、保証書を希望者のみに発行すると公式サイトに記載しています（2026年12月30日確認）</li>
        <li>リフォーム会社を通じて依頼した場合、シロアリ業者の保証書を渡すかどうかはリフォーム会社の判断によります（<QA id={2656}>協会Q&amp;A</QA>）</li>
        <li>保証書などに載せる明細に決まりはなく、協会は、必要であれば業者に請求するよう回答しています（<QA id={2699}>協会Q&amp;A</QA>）</li>
      </ul>
      <p>
        費用そのものの考え方は<Link href="/articles/shiroari-kuchu-hiyou/">駆除費用の相場</Link>、
        業者の比べ方は<Link href="/articles/shiroari-gyousha-erabikata/">業者の選び方</Link>にまとめています。
        保証が切れた後の再処理の時期（何年おきか）は<Link href="/articles/shiroari-chikunensu-meyasu/">築年数別の目安</Link>でご説明しています。
      </p>
      <p>
        出典：公益社団法人日本しろあり対策協会「シロアリQ&amp;A」
        （<a href="https://www.hakutaikyo.or.jp/faq/faq_cat/promise" target="_blank" rel="noopener noreferrer">保証に関すること</a>／
        <QA id={2679}>シロアリ工事は何年ごとにするものなのでしょうか</QA>／
        <QA id={2654}>5年経ったら必ず再施工しなければならないのでしょうか</QA>／
        <QA id={2692}>被害部材を交換する場合</QA>／
        <QA id={2699}>保証書の明細</QA>／
        <QA id={2700}>定期点検の決まり</QA>、いずれも2026年12月30日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
