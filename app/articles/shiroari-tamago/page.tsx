import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-tamago")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-tamago/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const KU2014 = "https://www.kyoto-u.ac.jp/ja/research-news/2014-11-18";
const KAKEN = "https://kaken.nii.ac.jp/file/KAKENHI-PROJECT-21687002/21687002seika.pdf";
const NAGOYA = "https://www.city.nagoya.jp/kenkofukushi/eisei/1015269/1034848/1015298/1034489/1015332.html";
const SAITAMA = "https://www.city.saitama.lg.jp/sciencenavi/kenkou/003/p076262.html";

const faqs: FaqItem[] = [
  {
    question: "シロアリの卵を家の中で見かけることはありますか？",
    answer:
      "卵は巣の中で働きアリに運ばれ、卵塊として世話をされています（京都大学の研究報告）。ヤマトシロアリは光の届かない閉所に生息するため、通常は家の中で卵だけを目にすることはほとんどありません。木材の中や床下で白い小さな粒がまとまっているのを見つけた場合は、殺虫剤をかけずに場所を記録し、専門業者に見てもらうことをおすすめします。",
  },
  {
    question: "シロアリは一生でどのくらいの卵を産みますか？",
    answer:
      "日本しろあり対策協会は、イエシロアリの女王は一生の間に100万個以上の卵を産むと説明しています。ヤマトシロアリの産卵数について、当サイトでは公的機関の数値を確認できていません。",
  },
  {
    question: "シロアリの卵からは、さなぎを経て成虫になりますか？",
    answer:
      "なりません。名古屋市衛生研究所とさいたま市は、シロアリは蛹（さなぎ）の期間がない不完全変態の昆虫で、卵・幼虫・成虫の順に育つと説明しています。アリは卵・幼虫・蛹・成虫の完全変態です。",
  },
  {
    question: "卵に効く薬剤はありますか？",
    answer:
      "卵だけを対象にした駆除は、公的機関の資料では案内されていません。卵は巣の中で働きアリに世話されているため、駆除は巣や侵入経路全体を対象に専門業者が行うものとお考えください。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-07" updatedAt="2026-12-07">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリの卵は<strong>女王が産み、働きアリが巣の中で運んで世話をします</strong>。
        卵からは蛹（さなぎ）の時期を経ずに幼虫が育つため、アリとは育ち方が異なります。
        本記事では、卵の産まれ方と世話のされ方、京都大学が卵の表面の孔（卵門）から明らかにした女王の繁殖の仕組み、
        卵に擬態する菌核菌の研究を、大学・公的機関の資料にもとづいてご説明します。
      </p>

      <h2>卵を産むのは女王、世話をするのは働きアリ</h2>
      <p>
        日本しろあり対策協会は、女王・王の任務を交尾・産卵によって子孫を増やすことと説明し、イエシロアリの女王は一生の間に100万個以上の卵を産むとしています（
        <a href={faq(1816)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        女王の大きさや寿命は<Link href="/articles/shiroari-joou/">シロアリの女王</Link>でご説明しています。
      </p>
      <p>
        産まれた卵は、働きアリが世話をします。京都大学の研究グループの科研費報告書によると、女王が産んだ卵はワーカー（働きアリ）が巣内の複数か所に運搬して卵塊を形成し、世話を行います。
        ヤマトシロアリは光の届かない閉所に生息するため視覚情報を使えず、卵から出る揮発性の物質を手がかりに卵へ近づき、卵表面の化学的な情報で卵を認識していることが明らかになっています（
        <a href={KAKEN} target="_blank" rel="noopener noreferrer">科研費 研究成果報告書「シロアリと卵擬態菌核菌の相互作用メカニズムの解明」</a>）。
      </p>
      <p>
        同じ報告書は、卵の揮発性物質が女王フェロモンと共通の物質であり、卵の保護で重要な働きをするとともに、二次女王（副女王）の分化を抑える役割を果たしているとも報告しています。
      </p>

      <h2>卵の表面の孔（卵門）と、後継の女王の誕生</h2>
      <p>
        昆虫の卵の表面には、精子が通るための孔（卵門）があります。京都大学の松浦健二教授らは、60の巣から100個ずつ、計6,000個のヤマトシロアリの卵を調べ、次のことを明らかにしました（2014年・
        <a href={KU2014} target="_blank" rel="noopener noreferrer">京都大学 研究成果</a>）。
      </p>
      <ul>
        <li>ヤマトシロアリの卵の表面には、平均9個の卵門が開いている</li>
        <li>卵門の数にはばらつきがあり、一部の卵には卵門がまったくない</li>
        <li>卵門のない卵は単為生殖、卵門のある卵は有性生殖で発生している</li>
        <li>女王は若いうちは卵門の多い卵を産み、老化とともに卵門のない卵を産むようになる。卵門の数は季節的にも制御されている</li>
      </ul>
      <p>
        つまり女王は、通常は有性生殖で働きアリや羽アリを産み、死ぬ前に卵門のない卵を産んで自分の後継の女王を単為生殖で生産しています。
        この成果は米国科学誌PNASに掲載されています。
      </p>

      <h2>卵からの育ち方（不完全変態）</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>項目</th><th>シロアリ</th><th>アリ</th></tr>
          </thead>
          <tbody>
            <tr><td>育ち方</td><td>卵 → 幼虫 → 成虫（不完全変態）</td><td>卵 → 幼虫 → 蛹 → 成虫（完全変態）</td></tr>
            <tr><td>幼虫の姿</td><td>成虫と似た外観</td><td>成虫とは異なる姿（蛹を経て成虫になる）</td></tr>
            <tr><td>近い仲間</td><td>ゴキブリ類</td><td>ハチ類</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：
        <a href={NAGOYA} target="_blank" rel="noopener noreferrer">名古屋市衛生研究所「シロアリ類」</a>・
        <a href={SAITAMA} target="_blank" rel="noopener noreferrer">さいたま市「建材を食べる害虫『ヤマトシロアリ』」</a>
        （2026年12月7日確認）をもとに当サイトが整理
      </p>
      <p>
        幼虫がどのように働きアリや羽アリになるかは<Link href="/articles/shiroari-youchuu/">シロアリの幼虫</Link>でご説明しています。
      </p>

      <h2>シロアリの卵に擬態する菌（ターマイトボール）</h2>
      <p>
        前出の科研費報告書は、ある菌核菌がシロアリの卵に物理的・化学的に擬態した菌核をつくり、シロアリに保護・運搬させるという現象を研究対象としています。
        報告書によると、この菌核菌はシロアリの卵を運ぶ本能を利用しており、沖縄県西表島のタカサゴシロアリの巣からは別系統の菌核菌も見つかり、
        菌核菌によるシロアリの卵擬態は少なくとも独立に2回進化したことが明らかにされています。
        シロアリが卵をどれほど丁寧に扱う昆虫であるかを示す研究といえます。
      </p>

      <h2>住まいで卵に関係する対策</h2>
      <p>
        卵は巣の中で世話をされているため、住まいの対策で卵だけを狙う方法はありません。被害や羽アリを見つけた場合の対応について、日本しろあり対策協会は、
        毎年5月ごろに羽アリが出る住宅は専門業者に見てもらうこと（
        <a href={faq(2665)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）、
        業者を待つ間は虫が逃げてしまうためできればそのままにし、殺虫剤を使う場合は出てきた箇所を記録して虫を袋などに保管し業者に見せること（
        <a href={faq(2669)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）を案内しています。
        業者への相談の進め方は<Link href="/articles/shiroari-gyousha-erabikata/">シロアリ駆除業者の選び方</Link>をご覧ください。
        卵認識フェロモン・女王フェロモン・兵隊フェロモンの成分は<Link href="/articles/shiroari-pheromone/">シロアリのフェロモン</Link>で整理しています。
      </p>
      <p className="text-sm">
        出典：京都大学「研究成果」、科学研究費助成事業 研究成果報告書（課題番号 21687002）、公益社団法人日本しろあり対策協会「シロアリQ&amp;A」、名古屋市衛生研究所、さいたま市（いずれも2026年12月7日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
