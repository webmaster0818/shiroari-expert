import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-kujo-hitsuyou-nai")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-kujo-hitsuyou-nai/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const TOKYO = "https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari";

const faqs: FaqItem[] = [
  {
    question: "点検で「シロアリはいない」と言われました。予防施工はしなくてもよいですか？",
    answer:
      "日本しろあり対策協会は、築30年で点検の異常がない住宅からの同様の質問に対し、シロアリはどこにでもいて、今まで大丈夫だからといって明日来ない保証はなく、偶然に任せて来ないことを期待するか、予防を行って確実に防ぐかはお客様の考え方次第と回答しています。予防施工をするかどうかは、所有者の判断に委ねられています。",
  },
  {
    question: "前回の施工から5年を過ぎたら、必ず再施工が必要ですか？",
    answer:
      "協会は、薬剤の有効期限は5年で、5年を過ぎたからといってすぐに被害が出るわけではないものの、シロアリを確実に防ぐには再施工を勧めると回答しています。義務ではありませんが、確実に防ぐことを優先するなら再施工が目安になります。",
  },
  {
    question: "羽アリの死骸が数匹落ちていただけでも、業者に見てもらう必要がありますか？",
    answer:
      "協会は、ゴールデンウィーク中に玄関前でシロアリの羽アリの死骸が数匹見つかったという質問に、念のためシロアリ業者に建物を点検してもらうよう回答しています。",
  },
  {
    question: "賃貸住宅でシロアリが出ました。大家さんに駆除の義務はありますか？",
    answer:
      "協会は、シロアリ駆除を義務付ける法律はないものの、建築基準法第8条に建築物の所有者は常時適法な状態に維持するよう努めなければならないとあり、シロアリの場合は被害程度によると回答しています。まず大家さんにご相談ください。",
  },
  {
    question: "訪問してきた業者に「すぐ駆除が必要」と言われました。",
    answer:
      "その場で契約せず、別の業者の点検・見積もりと比べてください。突然訪問して無料の床下点検を勧める手口は、国民生活センターが点検商法として注意を呼びかけています。手口と対処は当サイトの訪問販売トラブルの記事でご説明しています。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-07" updatedAt="2026-12-07">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリ駆除・予防が「必要ないか」は、<strong>いまシロアリや被害のサインがあるか</strong>で答えが分かれます。
        シロアリや羽アリが見つかっている場合、公益社団法人日本しろあり対策協会は専門業者に見てもらうよう回答しています。
        一方、点検で異常がない住宅の予防施工については「お客様の考え方次第」としています。
        当サイトでは、状況を問わず一律に「必要ない」「必ず必要」とは判断できないと考え、本記事では協会Q&amp;Aと建築基準法にもとづく判断の目安を状況別にご説明します。
      </p>

      <h2>状況別：協会の回答と判断の目安</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>状況</th><th>協会の回答（要旨）</th><th>判断の目安</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>毎年5月ごろに羽アリが出る</td>
              <td>シロアリの羽アリにほぼ間違いないので専門業者に見てもらう（<a href={faq(2665)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
              <td>点検と駆除の検討が必要</td>
            </tr>
            <tr>
              <td>玄関前にシロアリの羽アリの死骸が数匹</td>
              <td>念のためシロアリ業者に建物を点検してもらう（<a href={faq(2673)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
              <td>まず点検</td>
            </tr>
            <tr>
              <td>木材に穴があいている</td>
              <td>シロアリ以外にも穴をあける虫はいるが、状況からシロアリが疑われるので一度専門業者に診てもらう（<a href={faq(2664)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
              <td>まず点検</td>
            </tr>
            <tr>
              <td>点検でシロアリはいなかったが、クロアリの巣があった</td>
              <td>クロアリは建物を直接食べないが、壁の中に巣をつくると湿気で木材が腐る場合があり、状況によっては駆除したほうがよいかもしれない（<a href={faq(2674)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
              <td>シロアリ駆除は不要。クロアリは状況により判断</td>
            </tr>
            <tr>
              <td>点検でシロアリがおらず、床下も乾燥している（築30年）</td>
              <td>明日来ない保証はなく、予防を行うかは考え方次第（<a href={faq(2675)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
              <td>予防施工は所有者の判断</td>
            </tr>
            <tr>
              <td>前回の施工から5年を過ぎた</td>
              <td>5年を過ぎてすぐ被害が出るわけではないが、確実に防ぐには再施工を勧める（<a href={faq(2654)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
              <td>点検のうえ再施工を検討</td>
            </tr>
            <tr>
              <td>被害が出た部屋だけ施工したが、同じ場所から再発する</td>
              <td>部分的な施工で家全体を守ることは難しく、家全体の施工を勧める（<a href={faq(2677)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
              <td>家全体の施工を検討</td>
            </tr>
            <tr>
              <td>住宅を新築する</td>
              <td>シロアリが生息している地域では、予防施工は実質的に義務付け（<a href={faq(2716)} target="_blank" rel="noopener noreferrer">Q&amp;A</a>）</td>
              <td>予防処理が必要</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        ※「協会の回答」は公益社団法人日本しろあり対策協会「シロアリQ&amp;A」の要旨（2026年12月7日確認）、「判断の目安」は回答をもとに当サイトが整理したものです。個別の建物の状態は、点検の結果でご判断ください。
      </p>

      <h2>駆除が必要になるのは、シロアリや被害のサインがあるとき</h2>
      <p>
        東京都保健医療局は、シロアリ駆除は個人で対策するのは困難なため専門の業者に依頼するよう勧めています（
        <a href={TOKYO} target="_blank" rel="noopener noreferrer">東京都「シロアリ」</a>）。
        協会は、羽アリが出て業者を待つ間について、虫が逃げてしまうのでできればそのままにし、殺虫剤を使う場合は出てきた箇所をメモして虫を保管し業者に見せるよう案内しています（
        <a href={faq(2669)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
      </p>
      <p>
        協会が示す発見の手がかりは、蟻道、木材の割れ目や継ぎ目に詰められた蟻土、早材を食べて晩材を残す食痕、たたくと空洞音がする木材、柱の沈下や建具の立てつけの悪化、羽アリの群飛、乾いた砂粒状の糞です（
        <a href={faq(1826)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        詳しくは<Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>と<Link href="/articles/shiroari-fun/">シロアリのふん</Link>でご説明しています。
      </p>

      <h2>サインがないときの予防は「考え方次第」</h2>
      <p>
        点検でシロアリが見つからなかった住宅の予防施工について、協会は、シロアリはどこにでもいて建物に侵入するかどうかは確率の要素もあるとしたうえで、
        「偶然に任せて来ないことを期待するか、予防を行って確実に防ぐかはお客様の考え方次第」と回答しています（
        <a href={faq(2675)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        つまり、被害のない住宅の予防施工は義務ではなく、リスクをどう受け止めるかで所有者が決めるものです。
      </p>
      <p>判断の材料として、次の点を確認しておくことをおすすめします。</p>
      <ul>
        <li><strong>前回の防除処理からの年数</strong>：協会は薬剤の有効期限を5年としています。処理の記録が手元にあるかもご確認ください（<Link href="/articles/shiroari-chikunensu-meyasu/">築年数別のシロアリ対策</Link>）。</li>
        <li><strong>床下の状態</strong>：協会は、ヤマトシロアリは日当たりが悪く湿気の多い場所に多く、台所・洗面所・トイレ・浴室などに被害が多いと説明しています（<a href={faq(2277)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。</li>
        <li><strong>お住まいの地域の対象種</strong>：建物全体に被害が及ぶイエシロアリの分布域かどうかは<Link href="/area/">エリア別ページ</Link>でご確認いただけます。</li>
        <li><strong>点検の結果の記録</strong>：予防を見送る場合も、定期的に点検を受けて結果を残しておくと、次の判断がしやすくなります（<Link href="/articles/shiroari-tenken-jiki/">点検の時期</Link>）。</li>
      </ul>

      <h2>新築時の予防処理は、法令上必要とされる</h2>
      <p>
        建築基準法施行令第49条第2項は、構造耐力上主要な柱・筋かい・土台のうち地面から1m以内の部分について、防腐措置を講じるとともに、
        必要に応じてしろありその他の虫による害を防ぐための措置を講じなければならないと定めています。
        協会はこの規定について、シロアリが生息している地域では実質的に義務付けであると説明しています（
        <a href={faq(2716)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
      </p>
      <p>
        賃貸住宅でシロアリが出た場合の連絡先や費用負担の考え方は<Link href="/articles/shiroari-chintai/">賃貸住宅でシロアリが出たら</Link>でご説明しています。
      </p>

      <h2>「必要」と言われたときこそ、比べてから決める</h2>
      <p>
        反対に、突然訪問してきた業者に「すぐに駆除が必要」と言われた場合は、その場で契約しないことが大切です。
        点検商法の手口とクーリング・オフは<Link href="/articles/shiroari-houmon-hanbai/">シロアリ駆除の訪問販売トラブル</Link>、
        別の業者と比べる方法は<Link href="/articles/shiroari-aimitsumori/">相見積もりの取り方</Link>でご説明しています。
      </p>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「シロアリQ&amp;A」、東京都保健医療局「シロアリ」（いずれも2026年12月7日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
