import type { Metadata } from "next";
import { ArticleLayout } from "../../components/ArticleLayout";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-yobou")!;

export const metadata: Metadata = {
  alternates: { canonical: "/articles/shiroari-yobou/" },
  title: meta.title,
  description: meta.description,
};

const faqs: FaqItem[] = [
  {
    question: "新築でもシロアリ予防は必要ですか？",
    answer:
      "日本しろあり対策協会は、建築基準法に「必要に応じて防蟻措置を講じなければならない」と記載されており、シロアリが生息している地域では実質的に義務付けだと回答しています。新築時のほうが防蟻施工がやりやすく、比較的安価な経費で対策を講じられるとも説明しています。協会が認定する薬剤の有効期間は5年のため、その後もシロアリを確実に防ぐには再施工が勧められています（いずれも2027年1月1日確認）。新築時の処理の内容と保証書の有無は、住宅を引き渡した事業者にご確認ください。",
  },
  {
    question: "予防の費用はいくらかかりますか？",
    answer:
      "業者や建物によって異なるため、具体的な金額は見積もりでご確認ください。日本しろあり対策協会は、新築時のほうが比較的安価な経費で防蟻対策を講じられること、ベイト工法は薬剤の散布施工より一般的に費用がかかることを説明しています。見積もりの面積は、ヤマトシロアリでは通常1階の床面積を基準としますが、業者によって表現に違いがあり、イエシロアリの場合は2階の床面積も加わる場合があります（2027年1月1日確認）。",
  },
  {
    question: "床下に湿気が多い場合の対策は？",
    answer:
      "東京都保健医療局は、床下の換気を良くすること、雨漏りや水漏れを放置しないことを予防策に挙げています。川崎市は、床下の換気口の前に物を置かないよう勧めています。床下換気扇や床下調湿材について、日本しろあり対策協会は「床下の環境を改善するもの」で「シロアリ防除効果とは関係ありません」と回答しています（いずれも2027年1月1日確認）。",
  },
  {
    question: "ベイト工法は予防にも使えますか？",
    answer:
      "日本しろあり対策協会の防除施工標準仕様書は、維持管理型ベイト工法を新築時の予防と駆除に用いることができる工法としています。建物を取り囲むように餌木を入れた容器を設置し、定期的に訪問点検を行い、容器内にシロアリの生息を確認したときにベイト剤を投与します（2027年1月1日確認）。点検の頻度や契約期間は仕様書に記載がないため、見積もりの際に業者へご確認ください。",
  },
  {
    question: "防蟻塗料は効果がありますか？",
    answer:
      "日本しろあり対策協会の仕様書は、木材の表面に予防駆除剤を刷毛などで塗る「塗布処理法」を、木材処理の方法の一つとしています。ただし、仕様書の予防処理は土壌処理と木材処理で行うもので、塗布だけで建物全体を予防する方法とはしていません。処理をした建物は5年を目途に再処理を行うとしています。リフォームの後に施工できない部分ができる場合は、先にシロアリ工事をしたほうがよいと協会は回答しています（2027年1月1日確認）。",
  },
];

export default function Page() {
  return (
    <ArticleLayout meta={meta} updatedAt="2027-01-01">
      <FaqJsonLd items={faqs} />
      <p>
        日本しろあり対策協会は、シロアリの薬剤は5年の効果を目処に作られているとして、<strong>確実に防ぐためには5年ごとに施工する</strong>よう案内しています（<a href="https://www.hakutaikyo.or.jp/faq/2679.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「シロアリ工事は何年ごとにするものなのでしょうか」</a>・2027年1月1日確認）。本記事では、新築時・築5年目以降・防蟻処理の履歴がわからない住宅に分けて、予防の時期と方法を公的資料と協会の仕様書にもとづいて整理します。
      </p>

      <h2>新築時の防蟻処理</h2>
      <h3>住宅瑕疵担保責任との関係</h3>
      <p>
        新築住宅を供給する事業者は、構造耐力上主要な部分と雨水の浸入を防止する部分の瑕疵（欠陥）について、10年間の瑕疵担保責任を負っています。さらに住宅瑕疵担保履行法により、平成21年（2009年）10月1日から、この責任を確実に果たすための資力確保措置（供託または保険加入）が義務付けられています。
      </p>
      <p>
        国土交通省のこの法律の解説とQ&amp;Aには、シロアリ被害が対象になるかどうかの記載が見つかりませんでした。新築時の防蟻処理の内容と、防蟻処理の保証書が発行されているかを、住宅を引き渡した事業者に確認してください。
      </p>
      <p className="text-sm">
        出典：<a href="https://www.mlit.go.jp/jutakukentiku/jutaku-kentiku.files/kashitanpocorner/consumer/newly_house.html" target="_blank" rel="noopener noreferrer">国土交通省「新築住宅に関する法制度」</a>・<a href="https://www.mlit.go.jp/jutakukentiku/jutaku-kentiku.files/kashitanpocorner/rikouhou/qanda.html" target="_blank" rel="noopener noreferrer">同「住宅瑕疵担保履行法に関するQ＆A」</a>（2027年1月1日確認）
      </p>
      <h3>新築時の標準的な防蟻処理</h3>
      <p>
        日本しろあり対策協会の仕様書は、新築時の予防処理を<strong>土壌処理と木材処理</strong>で行うとしています。
      </p>
      <ul>
        <li><strong>土壌処理</strong>：基礎に囲まれた床下の土壌が対象です。北海道では、シロアリの生息・被害状況により必要に応じて行います。</li>
        <li><strong>木材処理</strong>：原則として1階部分の外壁や床組に使われている木材が対象です。外壁では基礎の上端から1m以内にある土台・柱・筋かいなど、床組では土台・大引・根太・床束などに、薬剤を吹き付けるか塗布します。</li>
      </ul>
      <p>
        協会は、予防工事には一般的に5年の保証が付いていると思われるとしたうえで、保証書を確認するよう回答しています。
      </p>
      <p className="text-sm">
        出典：<a href="https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「防除施工標準仕様書」令和8年10月版（PDF）</a>・<a href="https://www.hakutaikyo.or.jp/faq/2652.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「予防工事をしてから１年後にシロアリが出ました」</a>（2027年1月1日確認）
      </p>

      <h2>築5年目以降の再施工タイミング</h2>
      <p>
        日本しろあり対策協会によると、<strong>協会が認定する薬剤の有効期間は5年</strong>です（5年を超えて長期間有効な薬剤は環境によくないとの考えによるもの）。5年を過ぎたからといってすぐに被害が出るわけではありませんが、シロアリを確実に防ぐには再施工が勧められています。
      </p>
      <p className="text-sm">
        出典：<a href="https://www.hakutaikyo.or.jp/faq/2659.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「保証は５年となっていますが、なぜなのですか」</a>・<a href="https://www.hakutaikyo.or.jp/faq/2654.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「５年経ったら必ず再施工しなければならないのでしょうか」</a>（2027年1月1日確認）
      </p>
      <h3>再施工と点検の目安（公的資料の記載）</h3>
      <ul>
        <li><strong>再処理</strong>：協会の仕様書は、処理をした建物は5年を目途に再処理を行うとしています。住宅金融支援機構の目安は、防腐・防蟻の再処理を5〜10年としており、幅が異なります。</li>
        <li><strong>点検</strong>：住宅金融支援機構は、土台・床組の点検時期の目安を4〜5年ごと、基礎（コンクリート基礎立上り）を5〜6年ごととし、どちらの点検項目にも蟻害または蟻道を挙げています。</li>
        <li><strong>保証</strong>：保証の内容は業者によって異なるため、協会は保証書をよく確認するよう回答しています。</li>
        <li><strong>記録</strong>：住宅金融支援機構は、点検結果や修繕工事の図面などの保管を勧めています。その後の点検や工事の資料になり、住宅を売却する場合には中古住宅の価値を判断する際の材料として活用できるとしています。</li>
      </ul>
      <p className="text-sm">
        出典：<a href="https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「防除施工標準仕様書」令和8年10月版（PDF）</a>・<a href="https://www.jhf.go.jp/files/a/public/jhf/300237187.pdf" target="_blank" rel="noopener noreferrer">住宅金融支援機構「マイホーム維持管理の目安（一戸建て・木造住宅）」（PDF）</a>・<a href="https://www.jhf.go.jp/hensai/hosyu/kanri.html" target="_blank" rel="noopener noreferrer">同「入居後の住まいの保守管理」</a>・<a href="https://www.hakutaikyo.or.jp/faq/2650.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「床上は保証出来ないといわれました」</a>（2027年1月1日確認）
      </p>

      <h2>築古住宅（防蟻処理の履歴がわからない住宅）での予防</h2>
      <p>
        過去の防蟻処理の履歴や保証書が確認できない住宅について、協会の資料に書かれていることを当サイトで順に並べると、次のとおりです。
      </p>
      <ol>
        <li><strong>床下の状態を調べる</strong>：協会は、土台や床下の被害は発見しにくいため、定期的な調査を勧めています。協会の「蟻害・腐朽検査制度」は、新築以来シロアリの防除施工をしていない場合や、リフォーム前に劣化の具合を把握したい場合の利用を案内しています。</li>
        <li><strong>過去の施工は見た目では判断できない</strong>：現在の薬剤は無色透明のものが多く、見ただけではわからないと協会は回答しています。薬剤の分析は可能ですが、費用がかかります。</li>
        <li><strong>被害があれば、部材の交換と施工の順番を決める</strong>：被害部分を交換する場合は、交換した後に施工するほうが二度手間になりません。リフォーム後に施工できない部分ができる場合は、先に施工します。協会は、リフォーム業者とシロアリ業者の立ち会いで打ち合わせるよう勧めています。</li>
        <li><strong>被害がない場合に予防をするか決める</strong>：協会は、シロアリが建物に侵入するかどうかは確率の要素もあり、これまで大丈夫だったからといって今後も来ない保証はないとして、予防を行うかどうかは「お客様の考え方次第」と回答しています。</li>
      </ol>
      <p className="text-sm">
        出典：<a href="https://www.hakutaikyo.or.jp/faq/2274.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「住まいをシロアリ被害から守るにはどうすればいいの？」</a>・<a href="https://www.hakutaikyo.or.jp/jigyou/jigyou3" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「蟻害・腐朽検査制度」</a>・<a href="https://www.hakutaikyo.or.jp/faq/2688.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「きちんと施工したかどうか、わかるのでしょうか」</a>・<a href="https://www.hakutaikyo.or.jp/faq/2684.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「リフォーム工事を止めて先にシロアリ工事をすべきでしょうか」</a>・<a href="https://www.hakutaikyo.or.jp/faq/2675.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「今後も予防施工をしなくても大丈夫でしょうか」</a>（2027年1月1日確認）
      </p>
      <p>
        国民生活センターは、屋根や床下を「無料で点検します」と突然訪問した業者から不安をあおられ、工事の契約をしてしまう相談が寄せられているとして、注意を呼びかけています（<a href="https://www.kokusen.go.jp/news/data/n-20180301_1.html" target="_blank" rel="noopener noreferrer">国民生活センター「点検商法」2018年3月1日公表</a>・2027年1月1日確認）。訪問を受けた場合の対応は<a href="/articles/shiroari-houmon-hanbai/">シロアリの訪問販売・点検商法</a>でご説明しています。
      </p>

      <h2>シロアリ予防における湿気対策</h2>
      <h3>公的資料が挙げている対策</h3>
      <ul>
        <li><strong>床下の換気口をふさがない</strong>：床下の換気口のまわりに、植木鉢などの物を置かないようにします（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>・<a href="https://www.jhf.go.jp/files/a/public/jhf/300237187.pdf" target="_blank" rel="noopener noreferrer">住宅金融支援機構「マイホーム維持管理の目安（一戸建て・木造住宅）」（PDF）</a>）。</li>
        <li><strong>雨漏り・水漏れを放置しない</strong>：東京都は、湿気を減らすことが予防につながるとしています（<a href="https://www.hokeniryo.metro.tokyo.lg.jp/kankyo/eisei/yomimono/nezukon/shiroari" target="_blank" rel="noopener noreferrer">東京都保健医療局「シロアリ」</a>）。川崎市は、浴室・トイレからの水漏れと雨どいの破損に注意するよう案内しています（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>）。</li>
        <li><strong>擁壁の水抜き孔を詰まらせない</strong>：水抜き孔が詰まると敷地内の湿気が抜けず、建物の劣化を早めたり、シロアリの発生原因にもなると住宅金融支援機構は注意を促しています（<a href="https://www.jhf.go.jp/files/a/public/jhf/300237187.pdf" target="_blank" rel="noopener noreferrer">住宅金融支援機構「マイホーム維持管理の目安（一戸建て・木造住宅）」（PDF）</a>）。</li>
      </ul>
      <p className="text-sm">（いずれも2027年1月1日確認）</p>
      <h3>床下換気扇・調湿材・防カビ工事を勧められたとき</h3>
      <p>
        床下換気扇と床下調湿材は床下の環境を改善するもので、協会は「シロアリ防除効果とは関係ありません」と回答しています（<a href="https://www.hakutaikyo.or.jp/faq/2696.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「床下換気扇と調湿シート」</a>）。シロアリ工事と同時に勧められた防カビ工事と調湿材についても、シロアリ工事の効果に関しては必要なく、別の目的の工事になると回答しています（<a href="https://www.hakutaikyo.or.jp/faq/2702.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「防カビ工事と調湿材は必要あるのでしょうか」</a>）。いずれも2027年1月1日確認。
      </p>

      <h2>屋外環境の整備</h2>
      <p>
        建物の外まわりについて、自治体・協会・住宅金融支援機構の資料に書かれていることは次のとおりです。
      </p>
      <ul>
        <li><strong>木片・廃材・段ボール</strong>：建物の周辺に、エサになるものを置かないようにします（<a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000006/6005/siroari.pdf" target="_blank" rel="noopener noreferrer">川崎市「シロアリ」（PDF）</a>）。</li>
        <li><strong>切り株</strong>：ヤマトシロアリは、屋外で土中の切り株や埋もれ木などを利用して生活しているものも多いとされています（<a href="https://www.city.nagoya.jp/kenkofukushi/eisei/1015269/1034848/1015298/1034489/1015332.html" target="_blank" rel="noopener noreferrer">名古屋市衛生研究所「シロアリ類」</a>）。</li>
        <li><strong>ウッドデッキ</strong>：シロアリがつきにくいとされる南洋材でも全くつかないわけではなく、10年以上の耐久性を求めるなら適切なメンテナンスが必要です（<a href="https://www.hakutaikyo.or.jp/faq/2672.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「シロアリがつかない木材があると聞きました」</a>）。</li>
        <li><strong>基礎のひび割れ</strong>：シロアリは、コンクリートの割れ目を拡げたり、給排水管との隙間を通ったりして建物内に侵入します（<a href="https://www.hakutaikyo.or.jp/faq/1809.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「どんなものを加害しますか？」</a>）。住宅金融支援機構は、幅5mm以上を大きなひび割れの目安とし、見つけたら専門業者に相談するよう勧めています（<a href="https://www.jhf.go.jp/files/a/public/jhf/300237187.pdf" target="_blank" rel="noopener noreferrer">住宅金融支援機構「マイホーム維持管理の目安（一戸建て・木造住宅）」（PDF）</a>）。</li>
      </ul>
      <p>
        協会の仕様書は、土壌処理の対象を基礎の内側の土壌とし、建物の外周辺では行わないとしています。例外は、玄関ポーチや犬走りなどコンクリートで覆われた部分の土壌と、基礎の外側に蟻道があり駆除のために必要な場合の局所的な処理です（<a href="https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「防除施工標準仕様書」令和8年10月版（PDF）</a>）。庭や植栽への薬剤の散布を勧められた場合は、目的と使用する薬剤を業者に確認してください。以上はいずれも2027年1月1日確認。
      </p>
      <p>
        庭木・切り株・ウッドデッキについての協会と自治体の記載は<a href="/articles/shiroari-niwaki/">庭木・ウッドデッキのシロアリ</a>で、木材の樹種と耐蟻性は<a href="/articles/shiroari-hinoki/">ヒノキはシロアリに強い？</a>でご説明しています。
      </p>

      <h2>バリア工法とベイト工法、予防としての比較</h2>
      <table>
        <thead>
          <tr><th>項目</th><th>バリア工法（予防）</th><th>ベイト工法（予防）</th></tr>
        </thead>
        <tbody>
          <tr><td>費用</td><td colSpan={2}>日本しろあり対策協会の回答は「一般的にベイト工法のほうが費用がかかります」。具体的な金額は業者・建物によって異なります</td></tr>
          <tr><td>運用形態</td><td>5年を目途に再処理</td><td>設置後、定期的に訪問点検を行い、シロアリの生息を確認した容器にベイト剤を投与</td></tr>
          <tr><td>薬剤への配慮</td><td>ペット・観葉植物などは、薬剤の影響を受けない所へ移動してから施工</td><td>薬剤を大量に散布しない。ベイト剤は容器に入れて使用</td></tr>
          <tr><td>監視体制</td><td>業者が加入する保険会社が年1回の点検を義務付けている場合が一般的</td><td>定期的な訪問点検で容器内の活動状況を記録（頻度は業者に確認）</td></tr>
        </tbody>
      </table>
      <p className="text-sm">
        出典：日本しろあり対策協会
        <a href="https://www.hakutaikyo.or.jp/faq/2682.html" target="_blank" rel="noopener noreferrer">Q&amp;A「ベイト工法と薬剤の散布施工はどう違うのですか」</a>
        ・<a href="https://www.hakutaikyo.or.jp/faq/2700.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「点検をしなければいけない決まりがあるのですか」</a>
        ・<a href="https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「防除施工標準仕様書」（PDF）</a>
        （2027年1月1日確認）
      </p>
      <p>
        各工法の仕組みと協会の仕様書上の位置付けは
        <a href="/articles/shiroari-baria-beito/">バリア工法とベイト工法の違い</a>で詳しくご説明しています。
      </p>

      <h2>まとめ：5年サイクルで管理する</h2>
      <p>
        日本しろあり対策協会が認定する薬剤の有効期間は5年で、協会は<strong>5年ごとの施工</strong>を案内しています。新築時の処理の内容と保証書を保管し、5年を目途に再施工を検討してください。防蟻処理の履歴がわからない住宅は、まず床下の点検を受けて状態を確かめます。床下の換気と水漏れの修理は湿気を減らす対策として自治体が勧めていますが、床下換気扇や調湿材は防蟻処理の代わりにはなりません。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
