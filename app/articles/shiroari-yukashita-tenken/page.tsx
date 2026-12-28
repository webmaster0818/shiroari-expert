import type { Metadata } from "next";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-yukashita-tenken")!;

export const metadata: Metadata = {
  alternates: { canonical: "/articles/shiroari-yukashita-tenken/" },
  title: meta.title,
  description: meta.description,
};

const faqs: FaqItem[] = [
  {
    question: "床下点検は無料ですか？",
    answer:
      "シロアリ110番・アサンテ・ハウスプロテクトの3社は、公式サイトで調査・見積もりを無料と記載しています（2026年11月20日確認）。ただしシロアリ110番は、対応エリア・加盟店・現場状況により、事前に確認したうえで調査・見積もりに費用がかかる場合があるとしています。無料かどうかは業者により異なるため、依頼前にご確認ください。見積もり後に断った場合の費用について、シロアリ110番は公式サイトで「この時点でキャンセルしても、料金は一切かかりません」と記載していますが、その他の業者については依頼前にご確認ください。契約を強要する業者は避けてください。",
  },
  {
    question: "無料点検と有料点検の違いは？",
    answer:
      "駆除業者の無料点検は、調査・見積もりを無料で行うものです。たとえばアサンテは公式サイトで「床下診断・お見積りは無料です。施工は有料となります」と記載しています。有料の住宅診断（ホームインスペクション）は、日本ホームインスペクターズ協会によると、住宅に精通したホームインスペクターが「第三者的な立場から、また専門家の見地から」行うものです。中古住宅の取引で使われる建物状況調査は、国土交通省の手引きによると、講習を修了した建築士（既存住宅状況調査技術者）が行い、費用は「6万円程度～」が目安とされています（いずれも2026年12月28日確認）。",
  },
  {
    question: "点検時に何を確認してもらえますか？",
    answer:
      "駆除業者の無料点検で確認する項目を定めた公的な基準は確認できませんでした。目安として、日本しろあり対策協会の「蟻害・腐朽検査制度」では、協会認定の検査士が、床下の柱脚部・筋かい下部・土台・床組材・基礎・束石・床下土壌などを検査し、シロアリ、腐朽、カビ、変色の兆候、湿気・通風状態などを診断して、写真つきの報告書で報告します（2026年12月28日確認）。無料点検を依頼する際は、確認する範囲と報告書の有無を事前にご確認ください。",
  },
  {
    question: "点検商法の見分け方は？",
    answer:
      "国民生活センターは、「無料で点検します」と突然訪問し、「このままでは大変なことになる」などと不安をあおって工事を契約させる手口を点検商法として注意を呼びかけています。訪問してくる業者には応対しないこと、点検結果をうのみにしないこと、その場で契約しないことを案内しています（2026年12月28日確認）。不安に思った場合は、消費者ホットライン188にご相談ください。",
  },
  {
    question: "点検前に準備することは？",
    answer:
      "過去にシロアリ工事をしている場合は、その保証書を用意しておくと、前回の施工日などを業者に伝えられます。日本しろあり対策協会のQ&Aは、保証書の記載内容に特に決まりはなく、必要であれば業者に請求するよう案内しています（Q&A 2699）。また同協会は、薬剤の有効期限は5年で、シロアリを確実に防ぐには再施工を勧めるとしています（Q&A 2654・いずれも2026年12月28日確認）。点検の日時や床下への入り口（点検口など）は、依頼する業者に確認してください。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} updatedAt="2026-12-28">
      <FaqJsonLd items={faqs} />
      <p>
        <strong>床下点検の費用は、点検を誰に頼むかで分かれます。</strong>
        シロアリ駆除業者の点検は無料のところがあり、シロアリ110番・アサンテ・ハウスプロテクトは公式サイトで調査・見積もりを無料と記載しています（2026年11月20日確認）。
        中古住宅の取引で使われる建物状況調査は、国土交通省の手引きが費用の目安を「6万円程度～」としています（2026年12月28日確認・出典は下の「費用相場」に記載）。
      </p>
      <p>
        日本しろあり対策協会は、シロアリは地中から建物に侵入してくることが多く、まず土台や床束、柱などの下部が食害されるとしています（<a href="https://www.hakutaikyo.or.jp/faq/2252.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>・2026年12月28日確認）。川崎市は、シロアリ発見のポイントとして、直射日光が当たらない部分や床下に蟻道（ぎどう）があるかの確認を挙げています（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」</a>・2026年12月28日確認）。点検が無料かどうかは業者により異なるため、依頼前にご確認ください。本記事では、費用の目安、契約義務の有無、訪問販売への注意点を整理します。
      </p>

      <h2>シロアリ床下点検の費用相場</h2>
      <h3>無料点検（駆除業者の調査・見積もり）</h3>
      <p>
        シロアリ110番・アサンテ・ハウスプロテクトの3社は、公式サイトで調査・見積もりを無料と記載しています（2026年11月20日確認）。その他の業者については、無料かどうかが業者により異なるため、依頼前にご確認ください。
      </p>
      <ul>
        <li>シロアリ110番：<a href="https://www.sharing-tech.co.jp/shiroari/" target="_blank" rel="noopener noreferrer">公式サイト</a>に「無料で事前調査をさせていただきます」と記載（「対応エリア・加盟店・現場状況により、事前にお客様にご確認したうえで調査・見積もりに費用をいただく場合がございます」との注記あり）</li>
        <li>アサンテ：<a href="https://www.asante.co.jp/termite/" target="_blank" rel="noopener noreferrer">公式サイト</a>に「床下診断・お見積りは無料です。施工は有料となります」と記載</li>
        <li>ハウスプロテクト：<a href="https://house-protect.net/" target="_blank" rel="noopener noreferrer">公式サイト</a>に「無料で調査・お見積もりを実施しています」と記載（同社サイトは害獣駆除が中心で、シロアリは施工事例に掲載）</li>
      </ul>
      <h3>有料点検（住宅診断・建物状況調査）</h3>
      <p>
        ホームインスペクター（住宅診断士）が実施する有料点検の費用は、依頼先にご確認ください。
        <a href="https://www.jshi.org/faq/" target="_blank" rel="noopener noreferrer">日本ホームインスペクターズ協会</a>は費用の基準を設けておらず、公認ホームインスペクターや所属会社によって異なるとしています。
        国土交通省の<a href="https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/content/001735147.pdf" target="_blank" rel="noopener noreferrer">「建物状況調査（インスペクション）活用の手引き」</a>（令和6年4月）は、建物状況調査の費用について、物件の規模や調査実施者によって異なるものの「6万円程度～」を目安としています（いずれも2026年12月28日確認）。
        調査の対象は構造耐力上主要な部分と雨水の浸入を防止する部分です。シロアリの確認が目的の場合は、床下やシロアリの被害が調査の範囲に含まれるかを依頼前にご確認ください。
      </p>

      <h2>床下点検で確認される項目</h2>
      <h3>協会の検査制度の項目</h3>
      <p>
        駆除業者の無料点検で確認する項目を定めた公的な基準は、確認できませんでした。目安として、日本しろあり対策協会の「蟻害・腐朽検査制度」の項目をご紹介します。協会認定の検査士が行う検査で、駆除業者の無料点検とは別の制度です。
      </p>
      <ul>
        <li><strong>床下の検査箇所</strong>：柱脚部、筋かい下部、土台、床組材、基礎、束石、床下土壌など</li>
        <li><strong>診断の対象</strong>：シロアリ、腐朽、カビ、変色の兆候、湿気・通風状態など</li>
        <li><strong>診断の方法</strong>：目視・打診・触診などの非破壊検査と、床下の温湿度・木材の含水率などの環境検査</li>
        <li><strong>聞き取り</strong>：保守・補修・増改築の履歴、不具合</li>
        <li><strong>報告</strong>：蟻害・腐朽の兆候や有無を写真つきの報告書で説明</li>
      </ul>
      <p>
        出典：<a href="https://www.hakutaikyo.or.jp/jigyou/jigyou3" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「蟻害・腐朽検査制度」</a>（2026年12月28日確認）。なお協会は、現在の薬剤は無色透明のものが多く、施工したかどうかは見ただけではわからないとしています（<a href="https://www.hakutaikyo.or.jp/faq/2688.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>・2026年12月28日確認）。過去の施工歴は、保証書などの記録でご確認ください。
      </p>
      <h3>点検所要時間</h3>
      <p>
        アサンテは<a href="https://www.asante.co.jp/termite/" target="_blank" rel="noopener noreferrer">公式サイト</a>で、シロアリ駆除の専門業者は「1時間程度の短い時間で的確な調査・点検」をすると説明し、診断時間は家の広さによって変わるとしています。建物状況調査は、国土交通省の上記の手引きが「1～3時間程度」を見込みとしています（いずれも2026年12月28日確認）。所要時間は依頼時にご確認ください。
      </p>

      <h2>無料点検を受ける際の注意点</h2>
      <h3>1. 契約義務の有無を事前確認</h3>
      <p>
        見積もり後に断った場合に費用がかかるかどうかは、業者により異なります（シロアリ110番は公式サイトで、見積もりを検討した時点でキャンセルしても料金は一切かからないと記載・2026年11月20日確認）。電話相談時に「点検後にキャンセルできるか」「キャンセルに費用がかかるか」を必ず確認してください。
      </p>
      <h3>2. 複数社の点検を受けて比較</h3>
      <p>
        国民生活センターは害虫駆除のトラブルについて「複数社から見積もりを取って比較・検討する前提で話を聞くことが大切です」と呼びかけています（<a href="https://www.kokusen.go.jp/news/data/n-20250304_1.html" target="_blank" rel="noopener noreferrer">国民生活センター</a>・2026年12月28日確認）。不具合があると言われた場合に、別の専門家に確認を依頼することも案内しています（<a href="https://www.kokusen.go.jp/pdf/n-20180301_1.pdf" target="_blank" rel="noopener noreferrer">国民生活センター「点検商法」報告書</a>・2026年12月28日確認）。
      </p>
      <h3>3. 見積書の項目を確認</h3>
      <p>
        国民生活センターは、契約の前に見積書と工事内容の詳細を確認し、どのような作業にいくらかかるのかを把握するよう案内しています（<a href="https://www.kokusen.go.jp/pdf/n-20180301_1.pdf" target="_blank" rel="noopener noreferrer">国民生活センター「点検商法」報告書</a>）。日本しろあり対策協会の仕様書は、施工内容や使用薬剤を居住者に十分に説明してから施工すること、薬剤の名称・濃度・使用量や処理の箇所を記録することを定めています（<a href="https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf" target="_blank" rel="noopener noreferrer">協会「防除施工標準仕様書」</a>）。面積の数え方は業者によって表現に違いがあるため（<a href="https://www.hakutaikyo.or.jp/faq/2703.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>）、薬剤・処理の箇所・面積・保証の範囲・追加費用の条件を書面でご確認ください（いずれも2026年12月28日確認）。
      </p>
      <h3>4. 即決を求める業者への注意</h3>
      <p>
        国民生活センターは、「すぐにやらないと大変なことになる」「今日中の契約なら安くなる」など、考える時間を与えずに契約をせかす業者とは契約しないよう呼びかけています（<a href="https://www.kokusen.go.jp/pdf/n-20180301_1.pdf" target="_blank" rel="noopener noreferrer">国民生活センター「点検商法」報告書</a>・2026年12月28日確認）。
      </p>

      <h2>点検商法の典型パターンと対策</h2>
      <div className="warning-box">
        <p className="font-bold text-danger mb-1">点検商法にご注意ください</p>
        <p className="text-sm leading-relaxed mb-0">
          訪問販売では、勧誘の目的を告げずに点検を行い、その後に工事を勧誘する行為、断った後も勧誘を続ける行為、事実と違う説明や脅しで契約させる行為は、特定商取引法で禁止されています。不安に思った場合は、消費者ホットライン（局番なし188）にご相談ください。
        </p>
      </div>
      <h3>典型的な手口</h3>
      <ul>
        <li>「近くで工事をしているので、ついでに点検する」などと言って訪問する</li>
        <li>床下に潜った後、「大変なことになっている」と言って不安をあおる</li>
        <li>「今日なら割り引く」などと言って契約を急がせる</li>
        <li>床下の写真や映像を見せて契約を勧める（自宅のものか疑わしい事例がある）</li>
        <li>「クーリング・オフはできない」と言ったり、脅したりして解約を妨げる</li>
      </ul>
      <p className="text-sm">
        出典：<a href="https://www.kokusen.go.jp/pdf/n-20180301_1.pdf" target="_blank" rel="noopener noreferrer">国民生活センター「点検商法」報告書</a>、<a href="https://www.kokusen.go.jp/soudan_topics/data/reformtenken.html" target="_blank" rel="noopener noreferrer">同「訪問販売によるリフォーム工事・点検商法」</a>、<a href="https://www.kokusen.go.jp/soudan_now/data/coolingoff.html" target="_blank" rel="noopener noreferrer">国民生活センター「クーリング・オフ」</a>、<a href="https://www.no-trouble.caa.go.jp/what/doortodoorsales/" target="_blank" rel="noopener noreferrer">消費者庁 特定商取引法ガイド「訪問販売」</a>（いずれも2026年12月28日確認）
      </p>
      <h3>対策</h3>
      <ol>
        <li>「点検させてほしい」と訪問してくる業者には応対しない</li>
        <li>工事を勧められても、その場で契約しない</li>
        <li>写真や映像を見せられたら、自宅のものかどうかを確認する</li>
        <li>契約の前に見積書と工事内容の詳細を確認し、契約書面を必ず受け取る</li>
        <li>不安に思ったら早めに消費者ホットライン（188）に相談する</li>
      </ol>
      <p className="text-sm">
        出典：<a href="https://www.kokusen.go.jp/pdf/n-20180301_1.pdf" target="_blank" rel="noopener noreferrer">国民生活センター「点検商法」報告書</a>（2026年12月28日確認）
      </p>

      <h2>点検後の流れ</h2>
      <p>上の国民生活センターの案内をもとに、当サイトで手順を整理しました。</p>
      <ol>
        <li><strong>点検結果の報告</strong>：被害状況の説明を受け、写真がある場合は自宅のものかを確認</li>
        <li><strong>見積書の受け取り</strong>：使用薬剤・処理の箇所・保証の条件を確認</li>
        <li><strong>判断のための持ち帰り</strong>：その場で契約せず、家族と相談</li>
        <li><strong>複数社の見積もり比較</strong>：他社の見積もりと内容を比較</li>
        <li><strong>契約・施工日の決定</strong>：納得した上で契約</li>
        <li><strong>施工後の保証書受領</strong>：保証期間と保証の範囲を確認</li>
      </ol>
      <p>
        日本しろあり対策協会は、保証書の記載内容に特に決まりはなく、必要であれば業者に請求するよう案内しています（<a href="https://www.hakutaikyo.or.jp/faq/2699.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>・2026年12月28日確認）。
      </p>
      <p>
        依頼から施工後の記録・再処理までの流れを日本しろあり対策協会の仕様書と安全管理基準で整理した記事は
        <a href="/articles/shiroari-kujo-nagare/">シロアリ駆除の流れ</a>をご覧ください。
      </p>

      <h2>有料の診断・検査が向くケース</h2>
      <ul>
        <li><strong>中古住宅の購入前・自宅の売り出し前</strong>：<a href="https://www.jshi.org/faq/" target="_blank" rel="noopener noreferrer">日本ホームインスペクターズ協会</a>は、この時期に住宅診断を行うのが理想的としています</li>
        <li><strong>住宅全体の劣化を確認したい場合</strong>：同協会は、住宅診断で劣化具合や不具合の有無、購入後のメンテナンス費用などを把握しやすくなるとしています</li>
        <li><strong>既存住宅売買瑕疵保険に加入する場合</strong>：保険の加入に必要な検査は、建物状況調査と併せて実施できます（国土交通省<a href="https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/content/001735147.pdf" target="_blank" rel="noopener noreferrer">「建物状況調査（インスペクション）活用の手引き」</a>）</li>
        <li><strong>シロアリや腐朽の有無を確認したい場合</strong>：<a href="https://www.hakutaikyo.or.jp/jigyou/jigyou3" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「蟻害・腐朽検査制度」</a>は、中古住宅の売買前、近隣で被害が出ている場合、新築以来シロアリの防除施工をしていない場合などに利用できるとしています。費用は同ページに記載がないため、協会にご確認ください</li>
      </ul>
      <p className="text-sm">（いずれも2026年12月28日確認）</p>

      <h2>クーリングオフ制度の活用</h2>
      <p>
        訪問販売で契約した場合、申込書面または契約書面のいずれか早いほうを受け取った日から数えて<strong>8日以内</strong>であれば、無条件で契約を解除（クーリングオフ）できます。条件によってはクーリングオフできない場合もあります。一方、業者から「できない」と言われたり、脅されたりしてクーリングオフができなかった場合は、所定の期間を過ぎてもクーリングオフができます。対象かどうか不明なときは、消費生活センターに確認してください。
      </p>
      <p>
        クーリングオフは書面（はがき可）または電子メールなどの電磁的記録で業者に通知します。はがきで送る場合は、送付前に両面をコピーし、特定記録郵便や簡易書留など発信の記録が残る方法で送り、コピーと送付の記録を一緒に保管してください。手続きに不安があれば、消費生活センターに相談してください。
      </p>
      <p className="text-sm">
        出典：国民生活センター
        <a href="https://www.kokusen.go.jp/soudan_now/data/coolingoff.html" target="_blank" rel="noopener noreferrer">「クーリング・オフ」</a>
        、<a href="https://www.no-trouble.caa.go.jp/what/doortodoorsales/" target="_blank" rel="noopener noreferrer">消費者庁 特定商取引法ガイド「訪問販売」</a>（いずれも2026年12月28日確認）
      </p>
      <p>
        国民生活センターが公表している点検商法の相談件数・事例と、クーリング・オフの具体的な手順は
        <a href="/articles/shiroari-houmon-hanbai/">シロアリ駆除の訪問販売トラブルと対処</a>にまとめています。
      </p>

      <h2>まとめ：無料点検の活用について</h2>
      <p>
        シロアリ床下点検が無料かどうかは<strong>業者により異なるため、依頼前に確認</strong>してください。無料点検を受ける場合は、契約義務の有無と見積書の内容を確認し、その場で契約せずに複数社を比較してください。中古住宅の購入前や自宅の売り出し前は、有料の住宅診断も選択肢となります。
      </p>
      <p>
        日本しろあり対策協会は、床下などの被害はなかなか発見しにくいため、定期的な調査を行うよう案内しています（<a href="https://www.hakutaikyo.or.jp/faq/2274.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A</a>・2026年12月28日確認）。点検の間隔の目安と羽アリの時期は
        <a href="/articles/shiroari-tenken-jiki/">シロアリ点検はいつ受ける？（羽アリの発生時期から考える適期）</a>で解説しています。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
