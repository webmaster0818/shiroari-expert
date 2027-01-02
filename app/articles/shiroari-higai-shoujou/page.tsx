import type { Metadata } from "next";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-higai-shoujou")!;

export const metadata: Metadata = {
  alternates: { canonical: "/articles/shiroari-higai-shoujou/" },
  title: meta.title,
  description: meta.description,
};

const faqs: FaqItem[] = [
  {
    question: "床がきしむのはシロアリのサインですか？",
    answer:
      "きしみだけでは判断できません。住宅金融支援機構の「マイホーム維持管理の目安」では、「きしみ」は土台・床組の点検項目に腐朽・蟻害・床の沈みと並んで挙げられている一方、フローリング床の仕上げの点検項目にも入っています。東京都保健医療局がシロアリ被害のサインに挙げているのは、床の沈み、木材をたたいたときの空洞音、蟻道で、きしみは含まれていません（いずれも2027年1月2日確認）。きしみに加えてこれらのサインがある場合は、専門業者に床下の点検を依頼してください。",
  },
  {
    question: "蟻道（ぎどう）とは何ですか？",
    answer:
      "さいたま市によると、蟻道はシロアリの排泄物や土砂、食害片などを練り合わせたもので作ったトンネルです。日本しろあり対策協会は、シロアリは地中から蟻道をつくって建物へ侵入してくることが多いため、建物の基礎や束石、土台などに蟻道がついていないかを時どき確かめるよう案内しています。さいたま市は、ヤマトシロアリは光や空気の流れを嫌い、蟻道の内部や木材の内部を移動して生活するとしています。",
  },
  {
    question: "畳の沈みもシロアリ被害ですか？",
    answer:
      "その可能性があります。東京都保健医療局は、ヤマトシロアリ・イエシロアリの被害に気づくサインとして「床が沈んだり、木材をたたくと空洞音がしたりします」と案内しています。日本しろあり対策協会は、たんすや家具の下の畳が気付かぬうちに食害されていることがあるとしています。ただし同協会は、風呂場の敷居の傷みについての質問に、水分で腐っているだけの場合とシロアリによる場合とがあり、現場を確認しないとわからないと回答しています（いずれも2027年1月2日確認）。畳の沈みも、それだけでは断定できません。畳を上げて床板に土の筋（蟻道）や食害が見られる場合は、専門業者に床下の点検を依頼してください。",
  },
  {
    question: "畳の下にシロアリがいるか、自分で確かめる方法はありますか？",
    answer:
      "和室の畳を1枚持ち上げ、床板の表面に土の筋（蟻道）や崩れがないか、床板や敷居を軽く叩いて空洞音がしないかを確認します（確認箇所は当サイトの整理です）。床下点検口がある場合は、懐中電灯で土台・束・大引きに蟻道がないかもご確認ください。東京都保健医療局は、ヤマトシロアリが「床下が土の地面になっている木造の家屋など、通気性の悪い床下」に巣を作るとしています。目視で異常が見つからなくても見えない箇所で進んでいることがあるため、気になる場合は専門業者の床下点検をおすすめします。",
  },
  {
    question: "柱や木材を叩いた時の空洞音は何のサインですか？",
    answer:
      "東京都保健医療局は、ヤマトシロアリ・イエシロアリの被害に気づくサインとして「木材をたたくと空洞音がしたりします」と案内しています。川崎市は、シロアリは木材の表面を薄く残して内部を食い荒らし、空洞化させるとしています。外観に異常がなくても内部が食害されている可能性があるため、空洞音に気づいた場合は専門業者の床下点検をご検討ください。",
  },
  {
    question: "被害が広がる前に発見する方法は？",
    answer:
      "日本しろあり対策協会は、建物の土台部分や床下の被害は発見しにくいため、定期的な調査を行い、できるだけ早く発見することを挙げています。また、羽アリが飛ぶ時期（日本しろあり対策協会によると、ヤマトシロアリは4〜5月、イエシロアリは6〜7月、アメリカカンザイシロアリは6〜9月）に羽アリが出ていないかを確認してください。予防策として、川崎市は建物の周辺に木片・廃材・ダンボールなどを置かないこと、浴室・トイレの水漏れや雨どいの破損に注意することを挙げています（2027年1月2日確認）。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} updatedAt="2027-01-02">
      <FaqJsonLd items={faqs} />
      <p>
        日本しろあり対策協会は、建物の土台部分や床下のシロアリ被害はなかなか発見しにくいとしています。本記事では、<strong>床下・柱・畳・天井裏で起こる初期サイン</strong>と、防蟻処理の効果期間と再施工の目安、自宅でできるセルフチェック手順を整理します。
      </p>
      {/* 畳の下の初期症状（「シロアリ 畳の下」「シロアリ 初期症状 畳」）。事実は東京都保健医療局「シロアリ」（2027-01-02 再確認）・協会 Q&A 2670。和室での確認箇所は当サイトの整理 */}
      <div className="notice-box">
        <p className="font-bold text-primary-dark mb-1">結論：畳の下のシロアリは「床の沈み」「空洞音」「蟻道」で気づきます</p>
        <ul className="text-sm leading-relaxed mb-0">
          <li><strong>初期症状</strong>：東京都保健医療局は、ヤマトシロアリ・イエシロアリの被害に気づくサインとして「床が沈んだり、木材をたたくと空洞音がしたりします」と案内し、ヤマトシロアリは「蟻道」と呼ばれる通路を、イエシロアリは一般的にそれより幅の広い蟻道を作るとしています。和室で確認する場合は、畳を踏んだときの沈み、畳を上げた床板や敷居を叩いたときの音、床板の土の筋（蟻道）の3点を見てください（確認箇所は当サイトの整理です）。</li>
          <li><strong>起こりやすい場所</strong>：ヤマトシロアリは「床下が土の地面になっている木造の家屋など、通気性の悪い床下」に巣を作るとされています。和室の床下がこうした状態の場合は、蟻道がないかを確認してください。</li>
          <li><strong>羽アリの時期</strong>：ヤマトシロアリは主に4〜5月の昼間、イエシロアリは主に6〜7月ごろの夕方（夜間も）に飛びます。羽アリが飛んだ近くでは、シロアリ被害がある可能性があります。</li>
          <li><strong>確かめ方</strong>：畳を1枚上げて床板を確認し、床下点検口があれば土台・束を照らして蟻道を探します。日本しろあり対策協会は、木部の傷みには水分で腐っているだけの場合もあり、現場を確認しないとわからないとしています。沈みだけで断定せず、気になる場合は専門業者に床下の点検を依頼してください。</li>
        </ul>
        <p className="text-xs text-foreground/60 mt-2 mb-0">
          出典：
          <a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>
          ・<a href="https://www.hakutaikyo.or.jp/faq/2670.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A「風呂場の敷居がベコベコ」</a>（2027年1月2日確認）
        </p>
      </div>

      <h2>シロアリ被害を疑うときに確認したい5つの症状</h2>
      <h3>1. 蟻道（ぎどう）の発見</h3>
      <p>
        蟻道は、シロアリの排泄物や土砂、食害片などを練り合わせたもので作ったトンネルです（
        <a href="https://www.city.saitama.lg.jp/sciencenavi/kenkou/003/p076262.html" target="_blank" rel="noopener noreferrer">さいたま市「建材を食べる害虫『ヤマトシロアリ』」</a>
        ・2027年1月2日確認）。日本しろあり対策協会は、シロアリは地中から蟻道をつくって建物へ侵入してくることが多いため、建物の基礎や束石、土台などに蟻道がついていないかを時どき確かめるよう案内しています（
        <a href="https://www.hakutaikyo.or.jp/faq/1826.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「誰でも簡単に確かめられるシロアリ発見法を教えて下さい」</a>
        ・2027年1月2日確認）。東京都保健医療局も、ヤマトシロアリ・イエシロアリの被害に気づくサインの一つとして「蟻道」を挙げ、イエシロアリは一般的にヤマトシロアリより幅の広い蟻道を作るとしています（
        <a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>
        ・2027年1月2日確認）。なお、蟻道はアリ類も作りますが、川崎市は「シロアリよりもろく、手で簡単に落ちます」としています（
        <a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」</a>
        ・2027年1月2日確認）。蟻道を見つけた場合は、専門業者の床下点検をご検討ください。
      </p>
      <h3>2. 柱・床を叩いた時の空洞音</h3>
      <p>
        東京都保健医療局は、ヤマトシロアリ・イエシロアリの被害に気づくサインとして「床が沈んだり、木材をたたくと<strong>空洞音</strong>がしたりします」と案内しています（
        <a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>
        ・2027年1月2日確認）。川崎市は、シロアリは「木材の表面を薄く残して内部を食い荒らし、空洞化させます」としています（
        <a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」</a>
        ・2027年1月2日確認）。日本しろあり対策協会は、土台や床束、柱などの下部が食害されると、柱が浮いたり傾いたりして地震や台風の際に思わぬ大被害を受けるおそれがあるとしています（
        <a href="https://www.hakutaikyo.or.jp/faq/2252.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「シロアリによる家屋の被害の代表的なものを教えてください。」</a>
        ・2027年1月2日確認）。
      </p>
      <h3>3. 床のきしみ・沈み</h3>
      <p>
        東京都保健医療局は「床が沈んだり」することを被害に気づくサインに挙げ（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>）、川崎市は「被害が進むと床が浮いてきます」としています（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」</a>）。いずれも、床の<strong>きしみ</strong>はサインに挙げていません。住宅金融支援機構の「マイホーム維持管理の目安」では、「きしみ」は土台・床組の点検項目に腐朽・さび・蟻害・床の沈みと並んで入っており、点検時期の目安は4〜5年ごとです。一方、フローリング床の仕上げの点検項目にも「きしみ」があります（<a href="https://www.jhf.go.jp/hensai/hosyu/kanri.html" target="_blank" rel="noopener noreferrer">住宅金融支援機構「入居後の住まいの保守管理」（マイホーム維持管理の目安・点検・補修記録シート）</a>・いずれも2027年1月2日確認）。きしみだけではシロアリかどうかを判断できないため、床の沈みや浮き、空洞音、蟻道がないかを合わせて確認してください。
      </p>
      <h3>4. 畳の沈み・床鳴り</h3>
      <p>
        日本しろあり対策協会は、畳の被害として、気付かぬうちに、たんすや家具の下の畳がシロアリに食害されていることがあるとしています（<a href="https://www.hakutaikyo.or.jp/faq/2252.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A「シロアリによる家屋の被害の代表的なもの」</a>）。一方、同協会は、風呂場の敷居の傷みについての質問に、水分で腐っているだけの場合とシロアリによる場合とがあり、現場を確認しないとわからないと回答しています（<a href="https://www.hakutaikyo.or.jp/faq/2670.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A「風呂場の敷居がベコベコ」</a>・いずれも2027年1月2日確認）。畳の沈みや床鳴りも、それだけでシロアリとは決められません。畳を上げて、床板に蟻道や食害がないかを確認してください。
      </p>
      <h3>5. 羽アリの群飛</h3>
      <p>
        羽アリが群飛する時期はシロアリの種類によって異なります。日本しろあり対策協会によると、ヤマトシロアリは4〜5月（沖縄は2月、東北・北海道は6月頃）の昼間、イエシロアリは6〜7月の夜、アメリカカンザイシロアリは6〜9月の昼間に群飛します（
        <a href="https://www.hakutaikyo.or.jp/faq/2278.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「羽アリが飛ぶ時期はいつごろですか？」</a>
        ・2027年1月2日確認）。東京都保健医療局は、羽アリが飛んだ近くではシロアリによる被害がある可能性があるとしています。羽アリを見かけたら種類を判別し、シロアリと特定された場合は専門業者の床下点検を依頼してください。
      </p>

      <p>
        サインに気づく前に予防的に点検を受けるなら、時期の目安は
        <a href="/articles/shiroari-tenken-jiki/">シロアリ点検はいつ受ける？</a>を参考にしてください。
      </p>

      <h2>防蟻処理の効果期間と再施工の目安</h2>
      <p>
        日本しろあり対策協会は、シロアリの薬剤は5年の効果を目処に作られているため、確実に防ぐためには5年ごとに施工するよう案内しています（
        <a href="https://www.hakutaikyo.or.jp/faq/2679.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「シロアリ工事は何年ごとにするものなのでしょうか。」</a>
        ・2027年1月2日確認）。また、薬剤の有効期限は5年で、5年を過ぎたからといってすぐに被害が出るわけではないものの、確実に防ぐには再施工を勧めるとしています（
        <a href="https://www.hakutaikyo.or.jp/faq/2654.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「５年間の保証がついていますが、５年経ったら必ず再施工しなければならないのでしょうか。」</a>
        ・2027年1月2日確認）。
      </p>
      <p>
        同協会は、建物の土台部分や床下の被害はなかなか発見しにくいため、定期的な調査を行い、シロアリやその被害をできるだけ早く発見することを挙げています（
        <a href="https://www.hakutaikyo.or.jp/faq/2274.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「住まいをシロアリ被害から守るにはどうすればいいの？」</a>
        ・2027年1月2日確認）。築年数ごとの対策は<a href="/articles/shiroari-chikunensu-meyasu/">築年数別のシロアリ対策</a>をご覧ください。
      </p>

      <h2>場所別の被害症状</h2>
      <h3>床下</h3>
      <p>
        日本しろあり対策協会は、ヤマトシロアリは日当たりの悪い、湿気の多いところに多く見られ、台所・洗面所・トイレ・風呂場などに多く、換気の悪い床下では土台や床束などに被害が多く発生するとしています（
        <a href="https://www.hakutaikyo.or.jp/faq/2277.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「建物でしろありの被害にあいやすい場所はどこですか？」</a>
        ・2027年1月2日確認）。川崎市も、台所・洗面所・トイレ・浴室の床下や玄関まわりが被害を受けやすいとし、直射日光が当たらない部分や床下に蟻道があるかを確認するよう案内しています（
        <a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」</a>
        ・2027年1月2日確認）。同協会によると、被害の進んだ木材はハンマーでたたくと空洞音がし、ドライバーでほじくると簡単に穴があきます（
        <a href="https://www.hakutaikyo.or.jp/faq/1826.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「誰でも簡単に確かめられるシロアリ発見法を教えて下さい」</a>
        ・2027年1月2日確認）。
      </p>
      <h3>柱・壁</h3>
      <p>
        日本しろあり対策協会は、シロアリは地中から建物に侵入してくることが多いため、まず土台や床束、柱などの下部が食害され、気付かぬうちに柱や壁などの内部を食い進んで、ときには天井裏にまで被害が及ぶとしています（
        <a href="https://www.hakutaikyo.or.jp/faq/2252.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「シロアリによる家屋の被害の代表的なものを教えてください。」</a>
        ・2027年1月2日確認）。被害の進んだ建物では、柱が下がる、ふすまや雨戸などの立てつけが悪くなる、といった異常が現れることがあります（同協会 Q&amp;A 1826）。
      </p>
      <h3>畳・和室</h3>
      <p>
        日本しろあり対策協会は、気付かぬうちに、たんすや家具の下の畳がシロアリに食害されていることがあり、押入れに入れたり壁に接して積み重ねたりした本や書類も被害を受けるとしています（同協会 Q&amp;A 2252・2027年1月2日確認）。畳を上げて床板に土の筋（蟻道）や食害がないかを確認し、気になる場合は専門業者の床下点検をご検討ください。
      </p>
      <h3>天井裏（アメリカカンザイシロアリ）</h3>
      <p>
        東京都保健医療局は、アメリカカンザイシロアリは他のシロアリのように地面から侵入するのではなく、羽アリが住宅等へ直接入り込み、屋根裏や壁の中、家具などで繁殖するとしています。被害に気づくサインとして、軒先や窓の近く、床の周辺などに砂粒のような小さな粒（糞）が落ちていることを挙げ、中古家具や輸入木材製品を搬入する際の注意も呼びかけています（
        <a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>
        ・2027年1月2日確認）。
      </p>

      <h2>自宅でできるセルフチェック手順</h2>
      <p>
        次の手順は、東京都保健医療局・川崎市・日本しろあり対策協会が挙げているサインと確認箇所をもとに、当サイトが整理したものです（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>・<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」</a>・<a href="https://www.hakutaikyo.or.jp/faq/1826.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A「誰でも簡単に確かめられるシロアリ発見法」</a>・2027年1月2日確認）。
      </p>
      <ol>
        <li><strong>床下点検口から目視確認</strong>：懐中電灯で土台・大引きを照らし、蟻道や食害の有無を確認。</li>
        <li><strong>柱・床の打診</strong>：気になる箇所を軽くたたき、空洞音の有無を確認。日本しろあり対策協会は、被害の進んだ木材はハンマーでたたくと空洞音がするとしています。</li>
        <li><strong>畳の点検</strong>：和室の畳を1枚持ち上げ、床板の状態を確認。</li>
        <li><strong>外周の点検</strong>：基礎コンクリートの表面、束石、外壁の土に接する部分に蟻道がないか確認。</li>
        <li><strong>湿気のチェック</strong>：床下換気口の周辺、雨樋の漏水、配管下の湿気状況を確認。</li>
      </ol>

      <div className="warning-box">
        <p className="font-bold text-danger mb-1">セルフチェックの範囲について</p>
        <p className="text-sm leading-relaxed mb-0">
          セルフチェックで「異常なし」と判断しても、被害が見えない箇所で進行している可能性は残ります。日本しろあり対策協会は、床下の被害は発見しにくいため定期的な調査を行うよう案内しています。気になる場合は専門業者の床下点検をご検討ください。
        </p>
      </div>

      <h2>被害発見後の対応フロー</h2>
      <p>
        手順の並びは当サイトの整理です。各項目の根拠は、それぞれの出典をご確認ください。
      </p>
      <ol>
        <li><strong>記録</strong>：被害箇所・蟻道・羽アリの写真を撮っておきます。日本しろあり対策協会は、羽アリに殺虫剤を使う場合、出てきた箇所をメモし、出てきた虫は袋などに入れて保管して、業者に見せるよう案内しています（<a href="https://www.hakutaikyo.or.jp/faq/2669.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A「羽アリに殺虫剤をスプレーしてもよいか」</a>）。</li>
        <li><strong>業者の現地調査依頼</strong>：中野区は、複数の業者から見積もりを取って内容を比較するよう案内しています（<a href="https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/pet-eisei/pet-doubutsu/shiroari.html" target="_blank" rel="noopener noreferrer">中野区「シロアリについて」</a>）。調査が無料かどうかは、申し込みの際に業者へ確認してください。国民生活センターは、「点検させてほしい」と訪問してくる業者には応対せず、その場で契約しないよう呼びかけています（<a href="https://www.kokusen.go.jp/news/data/n-20180301_1.html" target="_blank" rel="noopener noreferrer">国民生活センター「点検商法」</a>）。</li>
        <li><strong>見積もりと説明の確認</strong>：協会の仕様書は、居住者に施工内容や使用薬剤などを十分に説明してから施工することを定めています（<a href="https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「防除施工標準仕様書」（PDF）</a>）。保証の内容は協会では定めておらず、業者への確認が必要です（<a href="https://www.hakutaikyo.or.jp/faq/2639.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A「保証書の対象がヤマトシロアリのみ」</a>）。中野区は、最終的にかかる費用と施工後の保証期間を事前に確認するよう案内しています。</li>
        <li><strong>必要に応じた被害材交換</strong>：協会は、駆除後に被害部材を交換する場合、通常は交換した部分に再度の施工が必要で、無断でリフォームすると保証が無効になることがあるため、施工した業者に相談するよう回答しています（<a href="https://www.hakutaikyo.or.jp/faq/2692.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A「駆除後の被害部材の交換」</a>）。穴をあけて薬剤を注入する処理と部材交換の注意点は<a href="/articles/shiroari-hashira-hoshu/">シロアリに食われた柱の補修</a>をご覧ください。水分で木が腐っているだけの場合との見分け方は<a href="/articles/shiroari-fukyu/">腐った木とシロアリ</a>で整理しています。</li>
        <li><strong>施工後の予防</strong>：東京都保健医療局は、床下の換気を良くすることや、雨漏り・水漏れを放置しないことを予防策に挙げています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>）。薬剤による処理は、協会が5年ごとの施工を案内しています（<a href="https://www.hakutaikyo.or.jp/faq/2679.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A「シロアリ工事は何年ごとにするものなのでしょうか。」</a>）。</li>
      </ol>
      <p className="text-sm">上記の出典は、いずれも2027年1月2日確認です。</p>

      <h2>まとめ：サインに気づいたら床下の点検を</h2>
      <p>
        日本しろあり対策協会は、被害にあった場合は<strong>「早期発見」がポイント</strong>になるとし、定期的な調査を挙げています（<a href="https://www.hakutaikyo.or.jp/faq/2274.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A「住まいをシロアリ被害から守るにはどうすればいいの？」</a>・2027年1月2日確認）。蟻道・空洞音・床の沈み・羽アリの群飛に気づいたら、専門業者に床下の点検を依頼してください。日本しろあり対策協会は、これまで点検で異常がなかった住宅についても、建物に侵入してくるかどうかは確率の要素もあり、今まで大丈夫だからといって明日来ない保証はないとしています（
        <a href="https://www.hakutaikyo.or.jp/faq/2675.html" target="_blank" rel="noopener noreferrer">日本しろあり対策協会 Q&amp;A（築30年の住宅の予防施工）</a>
        ・2027年1月2日確認）。点検の時期は<a href="/articles/shiroari-tenken-jiki/">シロアリ点検はいつ受ける？</a>をご覧ください。被害と地震時の建物の倒壊について公的資料に書かれていることは<a href="/articles/shiroari-ie-toukai/">シロアリで家は倒壊する？</a>で整理しています。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
