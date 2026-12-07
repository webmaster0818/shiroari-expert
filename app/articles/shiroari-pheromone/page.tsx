import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-pheromone")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-pheromone/" },
};

const KU2017 = "https://www.kyoto-u.ac.jp/ja/research-news/2017-08-07";
const AFFRC = "https://www.affrc.maff.go.jp/docs/10topics/2007/attach/pdf/2007-19.pdf";
const KAKEN = "https://kaken.nii.ac.jp/file/KAKENHI-PROJECT-21687002/21687002seika.pdf";
const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;

const faqs: FaqItem[] = [
  {
    question: "フェロモンとは何ですか？",
    answer:
      "京都大学の研究成果の発表では、同じ種の他の個体に対して特定の行動や生理的変化を引き起こす化学物質をフェロモンと説明しています。社会性昆虫（アリ・ハチ・シロアリ）は、採餌や繁殖、巣の建設、カースト分化の制御など、すべての社会活動にフェロモンが関わっていると考えられています。",
  },
  {
    question: "兵隊フェロモンにはどんな働きがありますか？",
    answer:
      "京都大学の研究グループは、ヤマトシロアリの兵隊アリだけが大量に持つ（−）-β-エレメンに、働きアリが兵隊アリに分化するのを抑える働き、働きアリを集合拘束させる働き、昆虫病原糸状菌の成長を抑える働きがあることを明らかにしています（2017年）。",
  },
  {
    question: "シロアリのフェロモンは駆除に使われていますか？",
    answer:
      "農林水産技術会議事務局の資料は、卵認識フェロモン（リゾチーム）を塗った擬似卵に殺虫剤を含ませて巣の中心部へ運ばせる駆除技術の開発が期待されるとしています（2007年）。製品化の状況や、市販品・業者の工法でフェロモンが使われているかは、当サイトでは確認できておりません。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-08" updatedAt="2026-12-08">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリは、女王・王、働きアリ、兵アリなどの階級に分かれて暮らす社会性昆虫です（
        <a href={faq(1816)} target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A</a>）。
        京都大学の研究成果の発表は、社会性昆虫は数多くの種類のフェロモンを使っており、<strong>採餌や繁殖、巣の建設、カースト（役割に特化した個体の集まり）分化の制御など、すべての社会活動にフェロモンが関わっている</strong>と考えられていると説明しています（
        <a href={KU2017} target="_blank" rel="noopener noreferrer">京都大学</a>）。
        本記事では、日本のシロアリで成分が特定されたフェロモンを、大学・研究機関の発表と研究成果報告書から整理します。
      </p>

      <h2>成分が特定されたシロアリのフェロモン</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>フェロモン</th><th>成分</th><th>主な働き</th><th>出典</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>兵隊フェロモン</td>
              <td>（−）-β-エレメン（炭素数15の揮発性のテルペン類）。ヤマトシロアリの兵隊アリでのみ大量に検出</td>
              <td>働きアリから兵隊アリへの分化を抑える／働きアリを集合拘束させる／黒きょう病菌・白きょう病菌などの昆虫病原糸状菌の成長を抑える</td>
              <td><a href={KU2017} target="_blank" rel="noopener noreferrer">京都大学 2017年</a></td>
            </tr>
            <tr>
              <td>卵認識フェロモン</td>
              <td>リゾチーム（細菌の細胞壁を分解するタンパク質）</td>
              <td>働きアリに卵を運ばせる（卵運搬行動を強力に誘発）。卵が女王の卵巣内にある段階でリゾチーム遺伝子が発現</td>
              <td><a href={AFFRC} target="_blank" rel="noopener noreferrer">農林水産技術会議事務局 2007年（岡山大学の成果）</a></td>
            </tr>
            <tr>
              <td>女王フェロモン</td>
              <td>2-メチル-1-ブタノールとブチルブチレート（ヤマトシロアリ）</td>
              <td>二次女王（副女王）の分化を抑える。卵からも放出され、卵の糸状菌に対する抗菌機能を持つ</td>
              <td><a href={KAKEN} target="_blank" rel="noopener noreferrer">科研費 研究成果報告書 21687002（京都大学）</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：京都大学「世界で初めて兵隊フェロモンを特定 －衛生兵としての役割も担う兵隊シロアリ－」（2017年8月7日公開）、
        農林水産技術会議事務局「2007年農林水産研究成果10大トピックス：シロアリが卵を認識する化学物質、卵認識フェロモンの正体を明らかに」（PDF）、
        科学研究費助成事業 研究成果報告書「シロアリと卵擬態菌核菌の相互作用メカニズムの解明」（課題番号21687002・平成25年）、日本しろあり対策協会「シロアリQ&amp;A」（いずれも2026年12月8日確認）。表は当サイトが各資料の記載を並べたものです。
      </p>

      <h2>3つのフェロモンに共通すること</h2>
      <p>
        3つの資料を並べると、どのフェロモンも<strong>階級の数の調整</strong>か<strong>卵や仲間の世話</strong>に関わっていることが分かります。
        兵隊フェロモンは兵隊アリが増えすぎないようにし、女王フェロモンは副女王が生まれるのを抑えます。卵認識フェロモンは、働きアリが卵を育室に運ぶきっかけになります。
      </p>
      <p>
        もう一つの共通点は、<strong>カビなどの糸状菌への防御</strong>です。京都大学は、兵隊アリが巣を物理的に守る「門番」だけでなく、病原菌のまん延を化学的に防ぐ「衛生兵」の役割も担うことが強く示唆されたとしています。
        研究成果報告書も、女王フェロモンは糸状菌への防衛機能として進化した物質が、二次的に女王の存在と繁殖能力を示すシグナルとして進化した可能性を示しています。
        卵認識フェロモンのリゾチームも、細菌の細胞壁を分解するタンパク質です。
      </p>
      <p>
        なお、研究成果報告書によると、ヤマトシロアリの女王フェロモンは近縁のヤマトシロアリ属6種のうち2種でのみ女王の分化を有意に抑えており、種によって別の物質を女王フェロモンとしている可能性があるとされています。
        ここで紹介した成分は、主にヤマトシロアリでの研究結果です。
      </p>

      <h2>駆除への応用について</h2>
      <p>
        農林水産技術会議事務局の資料は、卵認識フェロモンを塗った人工の擬似卵をシロアリに与えると巣の生殖中枢に運ばせることができ、
        擬似卵に殺虫剤を含ませれば微量の薬剤で効果的に駆除できる新しいシステムの開発が期待されるとしています（2007年時点）。
        製品化の状況は、当サイトでは確認できておりません。現在の防除の工法は<Link href="/articles/shiroari-baria-beito/">バリア工法とベイト工法の違い</Link>でご説明しています。
      </p>
      <p>
        女王の役割は<Link href="/articles/shiroari-joou/">シロアリの女王</Link>で、卵の世話と卵に擬態する菌核菌については<Link href="/articles/shiroari-tamago/">シロアリの卵</Link>でご説明しています。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
