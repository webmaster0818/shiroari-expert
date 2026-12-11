import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-amamori")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-amamori/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const NILIM_II = "https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0975pdf/ks097506.pdf";
const NILIM_III = "https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0975pdf/ks097512.pdf";
const NILIM_VI = "https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0975pdf/ks097520.pdf";
const SHIYOUSHO = "https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf";
const TOKYO = "https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari";

const faqs: FaqItem[] = [
  {
    question: "雨漏りがあるとシロアリが来やすくなりますか？",
    answer:
      "国土技術政策総合研究所の資料は、腐朽菌やシロアリが育つ条件のうち、水分が腐朽・蟻害の発生の有無を決める最大の要因だとしています。雨漏りは、その水分を建物の中の木材に供給する原因の一つに挙げられています。東京都保健医療局も、シロアリの予防として雨漏りや水漏れを放置しないことを挙げています。",
  },
  {
    question: "2階や天井裏にシロアリが出ることはありますか？",
    answer:
      "国土技術政策総合研究所の資料は、小屋組（屋根を支える骨組み）の蟻害は、雨漏りがあればヤマトシロアリしか生息していない地域でも発生し得るとし、雨漏りがなければイエシロアリの生息地域に限られるのが一般だとしています。イエシロアリは水を運ぶ能力があるため、被害が住宅の上部まで及ぶことがあります。",
  },
  {
    question: "雨漏りを直せば、シロアリの対策はしなくてよいですか？",
    answer:
      "国土技術政策総合研究所の資料は、部材の補修や交換にあたって、再発を防ぐために劣化の原因を把握して取り除くことが重要だとしています。一方、すでにシロアリの被害がある場合の処理は、日本しろあり対策協会の仕様書が駆除の方法として別に定めています。雨漏りの修理とシロアリの点検・駆除は、それぞれ確認することをおすすめします。",
  },
  {
    question: "雨漏りの場所がわからない場合は、どこに相談すればよいですか？",
    answer:
      "国土技術政策総合研究所の資料は、長期にわたる雨漏りや水漏れがあり、その原因がどこにあるか不明な場合は、点検・診断の専門家に依頼して雨水の浸入箇所などを特定し、対応措置を明確にする必要があるとしています。シロアリの被害が疑われる場合は、あわせてシロアリ防除業者の点検を受けてください。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-12" updatedAt="2026-12-12">
      <FaqJsonLd items={faqs} />
      <p>
        国土技術政策総合研究所（国総研）の資料は、木造住宅で腐朽やシロアリの被害（蟻害）が起こるかどうかを決める<strong>最大の要因は水分</strong>だとしています。
        雨漏りは、その水分を屋根裏や壁の中の木材に届けてしまう原因の一つです。
        同じ資料は、屋根を支える小屋組の蟻害について、<strong>雨漏りがあればヤマトシロアリしかいない地域でも発生し得る</strong>と説明しています。
        本記事では、国総研の資料「国総研資料第975号」の住まい手向けの章・メンテナンスの章と、日本しろあり対策協会の仕様書をもとに、雨漏りとシロアリ被害の関係、雨水が入りやすい場所、点検で確かめたい箇所を整理します。
      </p>

      <h2>雨漏りがシロアリ被害につながる仕組み</h2>
      <p>
        国総研の資料は、腐朽菌やシロアリが育つには、栄養になる木材のほか、適度な温度・水分・酸素の4つの条件がそろう必要があるとしています。
        このうち酸素はほぼ常に満たされ、温度も国内のほとんどの地域で生育できる範囲に入っているため、<strong>水分の条件が腐朽・蟻害の発生の有無を決める最大の要因</strong>だと説明しています（
        <a href={NILIM_III} target="_blank" rel="noopener noreferrer">第Ⅲ章 1.2</a>）。
        建物の木材に水分を供給する原因として、同資料は雨水・生活用水・結露水の3つを挙げ、雨水は防水や雨仕舞の不良箇所からの漏水・浸水で供給されるとしています。
      </p>
      <p>シロアリの種類によって、水との関係は次のように異なります。</p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>種類</th><th>水との関係（資料の説明）</th><th>被害が出やすい場所</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>ヤマトシロアリ</td>
              <td>水を運ぶ能力に乏しく、被害はしばしば腐朽するような条件のところで生じる。湿った木材や土中で生活していることが多い</td>
              <td>主に建物の下部</td>
            </tr>
            <tr>
              <td>イエシロアリ</td>
              <td>水を運ぶ能力があり、乾燥した木材でも水を運んで湿らせながら加害する</td>
              <td>住宅の上部まで及ぶことがあり、被害は建物全体に及ぶ</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：
        <a href={NILIM_VI} target="_blank" rel="noopener noreferrer">国総研資料第975号 第Ⅵ章 1.1</a>、
        日本しろあり対策協会「シロアリQ&amp;A」<a href={faq(1824)} target="_blank" rel="noopener noreferrer">1824</a>
        （いずれも2026年12月12日確認）をもとに当サイトが整理
      </p>
      <p>
        このため、国総研の資料は、小屋組の蟻害は<strong>雨漏りがあればヤマトシロアリしか生息していない地域でも発生し得る</strong>が、雨漏りがなければイエシロアリの生息地域に限られるのが一般だとしています（
        <a href={NILIM_III} target="_blank" rel="noopener noreferrer">第Ⅲ章 6.3.3</a>）。
        ふだんは建物の下部にとどまるヤマトシロアリでも、雨漏りで屋根裏や壁の中の木材が湿った状態になると、被害が上の階に及ぶ可能性があるということです。
        お住まいの地域にどの種類が分布しているかは<Link href="/articles/shiroari-shurui-bunpu/">シロアリの種類と分布</Link>でご説明しています。
      </p>
      <p>
        国総研の住まい手向けの章は、木材の腐朽が始まるには一定期間（16週間）含水率30%以上が保たれる必要があるとの知見を紹介したうえで、いったん腐朽が始まると腐朽菌が自ら水分を生成するため、周辺の木部の含水率が30%以下でも腐朽は進行するとしています。
        また、ヤマトシロアリの活動条件は木材腐朽菌の生育条件と似通っており、2つの被害が同時に確認されることが多いとしています（
        <a href={NILIM_II} target="_blank" rel="noopener noreferrer">第Ⅱ章 1.2.1</a>）。
        雨漏りを長く放置しないことが、腐朽とシロアリの両方の予防につながります。腐朽とシロアリ被害の見分け方は<Link href="/articles/shiroari-fukyu/">腐った木とシロアリ</Link>をご覧ください。
      </p>

      <h2>雨水が建物に入りやすい場所</h2>
      <p>国総研の資料は、雨水が建物の内部に入る経路として、次のような箇所を挙げています。</p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>部位</th><th>雨水が入る原因（資料の説明）</th></tr>
          </thead>
          <tbody>
            <tr><td>屋根</td><td>屋根材が破損したりずれたりしている箇所から、小屋組や壁の下地・骨組みへ浸水する。屋根材や規模に合った勾配でないと、屋根材の接合箇所から小屋組の内部へ漏水する</td></tr>
            <tr><td>外壁</td><td>隅の部分を中心とした仕上げ材や目地の亀裂、窓などの開口部の枠まわり、ベランダ・下屋など他の部位との接合部の防水不良箇所</td></tr>
            <tr><td>雨樋</td><td>軒樋・竪樋の接合不良や排水容量の不足によるあふれ</td></tr>
            <tr><td>基礎まわり</td><td>地面からの雨水の跳ね返り</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：<a href={NILIM_III} target="_blank" rel="noopener noreferrer">国総研資料第975号 第Ⅲ章 1.2「①雨水」</a>（2026年12月12日確認）をもとに当サイトが整理
      </p>
      <p>
        同資料は、住宅瑕疵担保責任保険法人の報告として、瑕疵による事故のうち<strong>9割以上が雨漏り関係</strong>であることを紹介しています（
        <a href={NILIM_III} target="_blank" rel="noopener noreferrer">第Ⅲ章 2.2</a>）。
        住まい手向けの章では、その中でも「屋根（軒天井）取合い部」「開口部（サッシなど）取合い部」「笠木（パラペット）取合い部」の事故が多いとしています（
        <a href={NILIM_II} target="_blank" rel="noopener noreferrer">第Ⅱ章 5.4.3</a>）。
        また、屋根や外壁から入った雨水は、柱などを伝って最終的に土台の部分まで下りてくるとされています（
        <a href={NILIM_III} target="_blank" rel="noopener noreferrer">第Ⅲ章 6.6.2</a>）。
        雨漏りの跡が天井に出ていなくても、壁の中や土台が湿っていることがある点に注意が必要です。
      </p>

      <h2>雨漏りがあるときに点検したい箇所</h2>
      <p>国総研のメンテナンスの章は、小屋裏と床下の点検項目を次のように示しています。</p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>場所</th><th>主な点検項目（資料の表から抜粋）</th><th>資料の補足</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>小屋裏</td>
              <td>雨漏り箇所の有無、温湿度、換気の状況、小屋組の腐朽・蟻害・蟻道、接合部の割れ</td>
              <td>雨水が小屋裏まで漏れている場合は、野地板や小屋組材に変色・しみ跡が残る。足場がないため、点検口から見える範囲にとどめるほうが無難</td>
            </tr>
            <tr>
              <td>1階の床下</td>
              <td>木材の腐朽、蟻害、蟻道、シロアリの生息の有無、食痕、床束の浮き・ずれ</td>
              <td>腐朽は浴室や洗面所などの水まわりの床下で多く、蟻害は浴室・玄関・勝手口・洗面所のほか排水まわりや居室の床下でも多い</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：<a href={NILIM_III} target="_blank" rel="noopener noreferrer">国総研資料第975号 第Ⅲ章 6.3（表6.3.2・6.3.9・6.3.10）・6.6.2</a>（2026年12月12日確認）をもとに当サイトが整理
      </p>
      <p>
        同資料は、長期にわたる雨漏りや水漏れがあるのに原因がわからない場合は、<strong>点検・診断の専門家に依頼して雨水の浸入箇所などを特定する</strong>必要があるとしています。
        部材を補修・交換する際は、再発を防ぐために劣化の原因を把握して取り除くことが重要だとしています（
        <a href={NILIM_III} target="_blank" rel="noopener noreferrer">第Ⅲ章 6.4</a>）。
        日本しろあり対策協会が示すシロアリの手がかり（基礎や土台の蟻道、木材の割れ目に詰められた蟻土、早材が食べられ晩材が残る食痕、たたいたときの空洞音、羽アリの群飛）もあわせて確認してください（
        <a href={faq(1826)} target="_blank" rel="noopener noreferrer">協会Q&amp;A 1826</a>）。
        床下の点検の内容は<Link href="/articles/shiroari-yukashita-tenken/">床下点検</Link>、症状の確かめ方は<Link href="/articles/shiroari-higai-shoujou/">シロアリ被害の症状</Link>でご説明しています。
      </p>

      <h2>シロアリ防除の仕様書での扱い</h2>
      <p>日本しろあり対策協会の「防除施工標準仕様書」（令和8年10月版）は、雨漏りや水まわりについて次のように定めています。</p>
      <ul>
        <li><strong>既存の建物の木材処理</strong>：原則として1階部分の木材を対象とし、2階以上であっても被害がある箇所には必要な処理を行う。水場まわり・結露などでシロアリの被害や腐朽のおそれがある箇所は特記による（Ⅱ 4(2)）</li>
        <li><strong>ベイト工法の事前調査</strong>：調査する事項の一つとして「日当たりの悪い場所、雨漏りのする場所、軒下、台所・風呂場・洗面所・便所等の水周り等」を挙げている（Ⅲ-1 2(1)⑥）</li>
      </ul>
      <p className="text-sm">
        出典：<a href={SHIYOUSHO} target="_blank" rel="noopener noreferrer">日本しろあり対策協会「防除施工標準仕様書」令和8年10月版</a>（2026年12月12日確認）
      </p>
      <p>
        雨漏りがある家でシロアリの点検を依頼する際は、雨漏りしている場所を業者に伝え、1階の床下だけでなく、その場所の周辺も確認の対象にするかを相談すると、点検の範囲を決めやすくなります。
        東京都保健医療局も、シロアリの予防として床下の換気をよくすることに加え、<strong>雨漏りや水漏れを放置しない</strong>など湿気を減らすことを挙げています（
        <a href={TOKYO} target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・2026年12月12日確認）。
        なお、シロアリの保証には雨漏り・漏水の放置などが免責事項として記載されている場合があります。保証の確認点は<Link href="/articles/shiroari-hosho-naiyou/">シロアリ保証の内容</Link>、古い家の点検の考え方は<Link href="/articles/shiroari-kominka/">古民家のシロアリ対策</Link>をご覧ください。
      </p>
      <p className="text-sm">
        出典：国土技術政策総合研究所「国総研資料第975号 木造住宅の耐久性向上に関わる建物外皮の構造・仕様とその評価に関する研究」第Ⅱ章・第Ⅲ章・第Ⅵ章（2017年）、
        公益社団法人日本しろあり対策協会「防除施工標準仕様書」令和8年10月版・「シロアリQ&amp;A」1824・1826、東京都保健医療局「シロアリ」（いずれも2026年12月12日確認）。費用は公的な資料で確認できないため掲載していません
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
