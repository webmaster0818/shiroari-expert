import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-kujo-nioi")!;
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/articles/shiroari-kujo-nioi/" },
};

const faq = (n: number) => `https://www.hakutaikyo.or.jp/faq/${n}.html`;
const ANZEN = "https://www.hakutaikyo.or.jp/tmp_renew/files/anzenkanri.pdf";
const SHIYOUSHO = "https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf";
const LIST = "https://www.hakutaikyo.or.jp/contents/uploads/yakuzai.xlsx";
const MLIT_SICK = "https://www.mlit.go.jp/jutakukentiku/build/jutakukentiku_house_tk_000043.html";

const faqs: FaqItem[] = [
  {
    question: "シロアリ駆除の後の臭いは何日くらい続きますか？",
    answer:
      "日本しろあり対策協会の資料に、臭いが続く期間の目安は記載されていません。協会の安全管理基準は、施工中・施工後の臭いを、業者が施主・居住者に事前に説明すべき事項の一つとしています。使う薬剤によって異なるため、契約前に施工業者へご確認ください。",
  },
  {
    question: "駆除の後に家族が咳をするようになりました。どこに相談すればよいですか？",
    answer:
      "協会は、薬剤メーカーには専用の相談窓口があるとし、施工業者に問い合わせて使用薬剤を確認したうえで、かかりつけの医師に相談するよう回答しています。",
  },
  {
    question: "施工の日に洗濯物を外に干してもよいですか？",
    answer:
      "協会の資料に洗濯物についての個別の記載はありませんでした。安全管理基準は、業者が食品・食器・家財・動植物などに薬剤がかからないよう十分注意することを定めています。屋外の基礎まわりに処理を行う場合は、干す場所と処理の範囲を施工前に業者に確認することをおすすめします。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} publishedAt="2026-12-09" updatedAt="2026-12-09">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリ駆除や予防の施工では、床下などに薬剤を処理するため、臭いを気にする方も少なくありません。
        日本しろあり対策協会の「しろあり防除施工における安全管理基準」は、業者が施主・居住者に事前に説明すべき事項として、
        <strong>使用薬剤（内容・安全性）、施工内容、施工中・施工後の臭い</strong>の3つを挙げています。
        さらに、<strong>“におい”は苦情につながりやすいため、事前に十分説明し、施主と関係者の了承を取っておく</strong>よう業者に求めています（
        <a href={ANZEN} target="_blank" rel="noopener noreferrer">協会「安全管理基準」（PDF）</a>）。
        臭いが続く期間の目安は協会の資料に記載がなく、使う薬剤によって異なります。
        本記事では、協会の安全管理基準・防除施工標準仕様書・Q&amp;Aから、施工の前後に確認しておきたいことを整理します。
      </p>

      <h2>協会の基準が業者に求めている、臭いと薬剤への配慮</h2>
      <p>
        安全管理基準と仕様書（令和8年10月版）のうち、居住者に関わる項目を当サイトで施工の段階ごとに並べると、次のとおりです。
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>段階</th><th>業者に求められていること</th><th>出典</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>施工前</td>
              <td>居住者の構成（妊婦・乳幼児・高齢者等）、健康状態、体質（アレルギー・過敏症等）、ペット・家畜、周辺の環境を「現場調査確認シート」で確認する（個人情報の観点から強要はしない）</td>
              <td>安全管理基準 Ⅱ-2</td>
            </tr>
            <tr>
              <td>施工前</td>
              <td>使用薬剤・施工内容・施工中と施工後の臭いを説明する。病人・特異体質者・妊婦・乳幼児等に影響のない施工方法を検討する</td>
              <td>安全管理基準 Ⅱ-1・Ⅱ-2・Ⅲ-1</td>
            </tr>
            <tr>
              <td>施工前</td>
              <td>愛玩動物・観葉植物などを、薬剤の影響を受けない所へ移動する</td>
              <td>仕様書 防除処理 5(4)</td>
            </tr>
            <tr>
              <td>施工中</td>
              <td>食品・食器・家財・動植物等に薬剤がかからないよう十分注意する。室内では薬剤散布に際し換気を行う。作業現場に関係者以外が入らないよう表示等を行う</td>
              <td>安全管理基準 Ⅲ-2、仕様書 防除処理 5(1)</td>
            </tr>
            <tr>
              <td>施工後</td>
              <td>土壌表面に皮膜をつくる工法では、処理後は換気に努め、床下と周辺を立入り禁止にし、処理後48時間以上は皮膜面に触れないようにする</td>
              <td>安全管理基準 Ⅱ-4(4)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        出典：
        <a href={ANZEN} target="_blank" rel="noopener noreferrer">公益社団法人日本しろあり対策協会「しろあり防除施工における安全管理基準」（2018年4月改訂）</a>、
        <a href={SHIYOUSHO} target="_blank" rel="noopener noreferrer">同「防除施工標準仕様書」令和8年10月版</a>
        （いずれも2026年12月9日確認）をもとに当サイトが整理
      </p>
      <p>
        協会は、近隣の住宅で防蟻工事が行われる場合について、協会の仕様書と安全管理基準にもとづいて施工する限り心配はないとしつつ、散布中は現場に入らないよう回答しています（
        <a href={faq(2735)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        施工にかかる時間については、条件によって大きく異なり、1時間で終わる場合も1日で終わらない場合もあるとしています（
        <a href={faq(2680)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
      </p>

      <h2>臭いや体調が気になるときの相談先</h2>
      <p>
        協会は、施工の2週間後から家族がひどい咳をするようになったという相談に対し、
        <strong>薬剤メーカーには専用の相談窓口がある</strong>とし、施工業者に問い合わせて使用薬剤を確認したうえで、かかりつけの医師に相談するよう回答しています（
        <a href={faq(2641)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        相談の際に必要になるため、施工後も見積書や報告書で薬剤の製品名を控えておくことをおすすめします。
      </p>
      <p>
        床下の空気を室内に循環させる仕組みの住宅について、協会はベイト工法をすすめています（
        <a href={faq(2646)} target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）。
        ベイト工法と薬剤を散布する工法との違いは<Link href="/articles/shiroari-baria-beito/">バリア工法とベイト工法の違い</Link>でご説明しています。
        新生児やアレルギーのある家族がいる場合の協会の回答は<Link href="/articles/shiroari-yakuzai/">シロアリ駆除の薬剤</Link>で整理しています。
        現地調査から施工後の記録までの全体の流れは<Link href="/articles/shiroari-kujo-nagare/">シロアリ駆除の流れ</Link>をご覧ください。
      </p>

      <h2>室内の空気についての法令</h2>
      <p>
        建築基準法では、平成15年（2003年）7月1日に施行されたシックハウス対策の規定により、
        <strong>居室を有する建築物には、クロルピリホスを添加した建築材料の使用が禁止</strong>されています（建築基準法施行令第20条の6）（
        <a href={MLIT_SICK} target="_blank" rel="noopener noreferrer">国土交通省「建築基準法に基づくシックハウス対策について」</a>）。
        協会の安全管理基準も、シックハウス対策の章でこの規制を取り上げています。
      </p>
      <p>
        当サイトで協会の「しろあり防除薬剤・工法等認定登録製品」（令和8年9月28日現在）を確認したところ、有効成分にクロルピリホスを含む製品は0件でした（
        <a href={LIST} target="_blank" rel="noopener noreferrer">協会 認定登録製品一覧（Excel）</a>）。
        認定製品の区分と有効成分の内訳は<Link href="/articles/shiroari-yakuzai/">シロアリ駆除の薬剤</Link>で集計しています。
      </p>

      <h2>契約前に確認しておきたいこと</h2>
      <ul>
        <li>使う薬剤の製品名と、協会の認定製品かどうか</li>
        <li>施工中・施工後に臭いが出るか、出る場合はどの程度の期間か（薬剤により異なるため業者に確認）</li>
        <li>室内（床上）で処理を行うか、行う場合の範囲と換気の方法</li>
        <li>施工中に家族やペットが別の場所にいたほうがよいか、食品・食器などを片付ける必要があるか</li>
        <li>臭いや体調が気になった場合の連絡先（施工業者・薬剤メーカーの相談窓口）</li>
      </ul>
      <p>
        見積もりの比べ方は<Link href="/articles/shiroari-aimitsumori/">シロアリ駆除の相見積もりの取り方</Link>を、
        自分でできる対策の範囲は<Link href="/articles/shiroari-jibun-de/">シロアリ駆除は自分でできる？</Link>をご覧ください。
      </p>
      <p className="text-sm">
        出典：公益社団法人日本しろあり対策協会「しろあり防除施工における安全管理基準」「防除施工標準仕様書」令和8年10月版「しろあり防除薬剤・工法等認定登録製品」令和8年9月28日現在「シロアリQ&amp;A」2641・2646・2680・2735、国土交通省「建築基準法に基づくシックハウス対策について」（いずれも2026年12月9日確認）
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
