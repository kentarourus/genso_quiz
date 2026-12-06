export const CATEGORY_META = {
  "nonmetal": { label: "非金属", short: "非金属" },
  "noble-gas": { label: "貴ガス", short: "貴ガス" },
  "alkali-metal": { label: "アルカリ金属", short: "アルカリ金属" },
  "alkaline-earth": { label: "アルカリ土類金属", short: "2族元素" },
  "metalloid": { label: "半金属", short: "半金属" },
  "halogen": { label: "ハロゲン", short: "ハロゲン" },
  "transition-metal": { label: "遷移金属", short: "遷移金属" },
  "post-transition": { label: "その他金属", short: "その他金属" },
  "lanthanide": { label: "ランタノイド", short: "ランタノイド" },
  "actinide": { label: "アクチノイド", short: "アクチノイド" },
};

export const STATE_META = {
  gas: "気体",
  liquid: "液体",
  solid: "固体",
  unknown: "未確認（人工合成）",
};

const RAW_ELEMENTS = [
  {
    number: 1, symbol: "H", name: "水素", kana: "スイソ", en: "Hydrogen",
    aliases: [], period: 1, group: 1, category: "nonmetal", state: "gas", weight: "1.008", major: true,
    clues: [
      "宇宙で最も多く存在し、すべての元素の中で最も軽い気体。酸素と結びついて水をつくる。",
      "燃えると水だけを生じるクリーンな燃料として、燃料電池車やロケット推進剤に利用される。",
    ],
  },
  {
    number: 2, symbol: "He", name: "ヘリウム", kana: "ヘリウム", en: "Helium",
    aliases: [], period: 1, group: 18, category: "noble-gas", state: "gas", weight: "4.0026", major: true,
    clues: [
      "空気より軽く燃えない貴ガスで、風船や飛行船の浮揚ガスとして使われる。",
      "太陽のスペクトル観測から地球上より先に発見され、極低温の超伝導磁石の冷却にも不可欠。",
    ],
  },
  {
    number: 3, symbol: "Li", name: "リチウム", kana: "リチウム", en: "Lithium",
    aliases: [], period: 2, group: 1, category: "alkali-metal", state: "solid", weight: "6.94", major: true,
    clues: [
      "すべての金属の中で最も密度が小さく軽いアルカリ金属。スマートフォンや電気自動車の充電池の主役。",
      "炎色反応で鮮やかな赤色（深紅色）を示し、水と反応して気体を発生する。",
    ],
  },
  {
    number: 4, symbol: "Be", name: "ベリリウム", kana: "ベリリウム", en: "Beryllium",
    aliases: [], period: 2, group: 2, category: "alkaline-earth", state: "solid", weight: "9.0122", major: true,
    clues: [
      "エメラルドやアクアマリンの主成分に含まれる軽量で硬い2族の金属。",
      "X線をよく通すためX線管の窓材や、宇宙望遠鏡の鏡材に使われるが、粉塵には強い毒性がある。",
    ],
  },
  {
    number: 5, symbol: "B", name: "ホウ素", kana: "ホウソ", en: "Boron",
    aliases: ["ボロン", "硼素"], period: 2, group: 13, category: "metalloid", state: "solid", weight: "10.81", major: true,
    clues: [
      "耐熱ガラス（パイレックス）や洗眼薬の成分、ゴキブリ駆除の団子などに広く使われる半金属。",
      "中性子をよく吸収するため原子炉の制御棒にも利用され、植物の生育にも欠かせない微量要素。",
    ],
  },
  {
    number: 6, symbol: "C", name: "炭素", kana: "タンソ", en: "Carbon",
    aliases: ["カーボン"], period: 2, group: 14, category: "nonmetal", state: "solid", weight: "12.011", major: true,
    clues: [
      "ダイヤモンド、黒鉛、フラーレンなどの同素体をもち、すべての有機化合物の骨格となる元素。",
      "4本の共有結合をつくる能力に優れ、生命を構成する分子やプラスチック、鉛筆の芯の主成分になる。",
    ],
  },
  {
    number: 7, symbol: "N", name: "窒素", kana: "チッソ", en: "Nitrogen",
    aliases: [], period: 2, group: 15, category: "nonmetal", state: "gas", weight: "14.007", major: true,
    clues: [
      "地球の大気の体積の約78%を占める無色・無臭の気体。食品の酸化防止パックにも封入される。",
      "タンパク質やDNAの構成要素であり、アンモニア合成（ハーバー・ボッシュ法）の原料となる。",
    ],
  },
  {
    number: 8, symbol: "O", name: "酸素", kana: "サンソ", en: "Oxygen",
    aliases: [], period: 2, group: 16, category: "nonmetal", state: "gas", weight: "15.999", major: true,
    clues: [
      "地球の大気の約21%を占め、地殻の質量でも最大の割合を占める元素。生物の呼吸と燃焼に不可欠。",
      "同素体として成層圏で有害な紫外線を吸収するオゾンをつくる。",
    ],
  },
  {
    number: 9, symbol: "F", name: "フッ素", kana: "フッソ", en: "Fluorine",
    aliases: ["弗素"], period: 2, group: 17, category: "halogen", state: "gas", weight: "18.998", major: true,
    clues: [
      "すべての元素の中で電気陰性度が最も大きく、極めて反応性が高い淡黄色のハロゲン気体。",
      "虫歯予防の歯磨き粉や、焦げ付きにくいフライパンのテフロン加工の原料として身近に利用される。",
    ],
  },
  {
    number: 10, symbol: "Ne", name: "ネオン", kana: "ネオン", en: "Neon",
    aliases: [], period: 2, group: 18, category: "noble-gas", state: "gas", weight: "20.180", major: true,
    clues: [
      "低圧の放電管に封入して電圧をかけると、鮮やかな赤橙色に発光する貴ガス。",
      "看板や夜の街のイルミネーションの代名詞として知られ、化学反応をほとんど起こさない。",
    ],
  },
  {
    number: 11, symbol: "Na", name: "ナトリウム", kana: "ナトリウム", en: "Sodium",
    aliases: ["ソジウム"], period: 3, group: 1, category: "alkali-metal", state: "solid", weight: "22.990", major: true,
    clues: [
      "食塩の主成分の一つで、単体はナイフで切れるほど軟らかく水と激しく反応するアルカリ金属。",
      "炎色反応で強い黄色を示し、トンネルのオレンジ色の街灯や生体の神経伝達にも関わる。",
    ],
  },
  {
    number: 12, symbol: "Mg", name: "マグネシウム", kana: "マグネシウム", en: "Magnesium",
    aliases: [], period: 3, group: 2, category: "alkaline-earth", state: "solid", weight: "24.305", major: true,
    clues: [
      "点火するとまぶしい白色の光を出して激しく燃える2族の軽量金属。豆腐のにがり成分にも含まれる。",
      "植物の葉緑素（クロロフィル）の中心金属であり、軽量合金としてノートPC筐体などにも使われる。",
    ],
  },
  {
    number: 13, symbol: "Al", name: "アルミニウム", kana: "アルミニウム", en: "Aluminum",
    aliases: ["アルミ", "アルミニュウム"], period: 3, group: 13, category: "post-transition", state: "solid", weight: "26.982", major: true,
    clues: [
      "地殻中に最も多く存在する金属元素。軽くてさびにくく、一円硬貨や飲料缶、航空機に使われる。",
      "ボーキサイトから精錬され、酸にも強塩基にも溶ける両性元素の代表例。",
    ],
  },
  {
    number: 14, symbol: "Si", name: "ケイ素", kana: "ケイソ", en: "Silicon",
    aliases: ["シリコン", "珪素"], period: 3, group: 14, category: "metalloid", state: "solid", weight: "28.085", major: true,
    clues: [
      "地殻中で酸素に次いで多く、砂や水晶・ガラスの主成分となる半金属。",
      "高純度の単結晶は半導体チップや太陽電池の基盤として現代のIT社会を支えている。",
    ],
  },
  {
    number: 15, symbol: "P", name: "リン", kana: "リン", en: "Phosphorus",
    aliases: ["燐"], period: 3, group: 15, category: "nonmetal", state: "solid", weight: "30.974", major: true,
    clues: [
      "自然発火しやすい黄色（白色）と安全な赤色の同素体をもち、マッチ箱の側薬や肥料の三大要素の一つとして知られる非金属。",
      "骨や歯、DNA、エネルギー通貨であるATPの構成要素として生命に不可欠。",
    ],
  },
  {
    number: 16, symbol: "S", name: "硫黄", kana: "イオウ", en: "Sulfur",
    aliases: ["ユオウ", "サルファー"], period: 3, group: 16, category: "nonmetal", state: "solid", weight: "32.06", major: true,
    clues: [
      "火山地帯や温泉の付近に産出する黄色の非金属。斜方・単斜・ゴム状の同素体をもつ。",
      "硫酸の原料やゴムの加硫、黒色火薬の成分として古代から広く利用されてきた。",
    ],
  },
  {
    number: 17, symbol: "Cl", name: "塩素", kana: "エンソ", en: "Chlorine",
    aliases: [], period: 3, group: 17, category: "halogen", state: "gas", weight: "35.45", major: true,
    clues: [
      "強い殺菌力と漂白作用をもつ刺激臭のある黄緑色のハロゲン気体。水道水やプールの消毒に使われる。",
      "食塩の成分の一つであり、塩化ビニル樹脂などのプラスチック原料としても重要。",
    ],
  },
  {
    number: 18, symbol: "Ar", name: "アルゴン", kana: "アルゴン", en: "Argon",
    aliases: [], period: 3, group: 18, category: "noble-gas", state: "gas", weight: "39.948", major: true,
    clues: [
      "地球の大気の約0.93%を占め、空気中で3番目に多い成分となる貴ガス。",
      "ギリシャ語の「怠け者」に由来する名を持ち、白熱電球の封入ガスや金属溶接のシールドガスに使われる。",
    ],
  },
  {
    number: 19, symbol: "K", name: "カリウム", kana: "カリウム", en: "Potassium",
    aliases: ["ポタシウム"], period: 4, group: 1, category: "alkali-metal", state: "solid", weight: "39.098", major: true,
    clues: [
      "バナナや野菜に多く含まれ、植物肥料の三大要素の一つでもあるアルカリ金属。",
      "炎色反応で赤紫色を示し、水に入れると激しく反応して発火する。",
    ],
  },
  {
    number: 20, symbol: "Ca", name: "カルシウム", kana: "カルシウム", en: "Calcium",
    aliases: [], period: 4, group: 2, category: "alkaline-earth", state: "solid", weight: "40.078", major: true,
    clues: [
      "人間の骨や歯、貝殻、石灰岩やチョークの主成分を構成するアルカリ土類金属。",
      "炎色反応で橙赤色を示し、セメントや石膏など建築資材の原料としても重要。",
    ],
  },
  {
    number: 21, symbol: "Sc", name: "スカンジウム", kana: "スカンジウム", en: "Scandium",
    aliases: [], period: 4, group: 3, category: "transition-metal", state: "solid", weight: "44.956", major: false,
    clues: [
      "メンデレーエフが「エカホウ素」として存在を予言し、北欧の半島にちなんで命名された最初の遷移金属。",
      "アルミ合金に少量混ぜると強度と耐熱性が飛躍的に高まり、航空機部品や金属バットに使われる。",
    ],
  },
  {
    number: 22, symbol: "Ti", name: "チタン", kana: "チタン", en: "Titanium",
    aliases: ["チタニウム"], period: 4, group: 4, category: "transition-metal", state: "solid", weight: "47.867", major: true,
    clues: [
      "軽くて強度が高く、海水にもさびにくい遷移金属。眼鏡フレームや人工関節、航空機の機体に使われる。",
      "酸化物は光触媒や白色顔料・日焼け止めの紫外線散乱剤として広く利用される。",
    ],
  },
  {
    number: 23, symbol: "V", name: "バナジウム", kana: "バナジウム", en: "Vanadium",
    aliases: [], period: 4, group: 5, category: "transition-metal", state: "solid", weight: "50.942", major: false,
    clues: [
      "北欧神話の美の女神にちなんで命名され、酸化数によって紫・青・緑・黄と多彩な色のイオンをつくる遷移金属。",
      "鋼に少量加えると靭性が増すため高級工具（スパナなど）に使われ、富士山の天然水にも微量含まれる。",
    ],
  },
  {
    number: 24, symbol: "Cr", name: "クロム", kana: "クロム", en: "Chromium",
    aliases: ["クロミウム"], period: 4, group: 6, category: "transition-metal", state: "solid", weight: "51.996", major: true,
    clues: [
      "ステンレス鋼をさびにくくする主要添加元素であり、美しい鏡面めっきに使われる硬い遷移金属。",
      "ギリシャ語の「色」が語源で、ルビーの赤色やエメラルドの緑色の発色原因にもなっている。",
    ],
  },
  {
    number: 25, symbol: "Mn", name: "マンガン", kana: "マンガン", en: "Manganese",
    aliases: [], period: 4, group: 7, category: "transition-metal", state: "solid", weight: "54.938", major: true,
    clues: [
      "乾電池の正極材料や、過酸化水素水から酸素を発生させる実験の黒色触媒の成分として有名な遷移金属。",
      "鮮やかな赤紫色を示すオキソ酸塩の水溶液は、強力な酸化剤として高校化学の滴定実験によく登場する。",
    ],
  },
  {
    number: 26, symbol: "Fe", name: "鉄", kana: "テツ", en: "Iron",
    aliases: ["アイアン"], period: 4, group: 8, category: "transition-metal", state: "solid", weight: "55.845", major: true,
    clues: [
      "地球の中心核の主成分であり、鋼（はがね）として建築や橋梁、自動車など現代文明の骨格を支える強磁性の金属。",
      "赤血球のヘモグロビンに含まれ、体内で酸素を運ぶ重要な役割を担う。",
    ],
  },
  {
    number: 27, symbol: "Co", name: "コバルト", kana: "コバルト", en: "Cobalt",
    aliases: [], period: 4, group: 9, category: "transition-metal", state: "solid", weight: "58.933", major: true,
    clues: [
      "鮮やかな深青色の顔料・ガラスの着色剤や、湿気検知の試験紙で知られる強磁性の遷移金属。",
      "ビタミンB12の中心金属であり、リチウムイオン電池の正極材料や耐熱合金にも使われる。",
    ],
  },
  {
    number: 28, symbol: "Ni", name: "ニッケル", kana: "ニッケル", en: "Nickel",
    aliases: [], period: 4, group: 10, category: "transition-metal", state: "solid", weight: "58.693", major: true,
    clues: [
      "五十円硬貨や百円硬貨（白銅）、ステンレス鋼、ニクロム線などの合金に幅広く使われる銀白色の遷移金属。",
      "ドイツの鉱山の悪霊にちなんだ語源をもち、マーガリン製造などの水素付加反応の触媒にも使われる。",
    ],
  },
  {
    number: 29, symbol: "Cu", name: "銅", kana: "ドウ", en: "Copper",
    aliases: ["カッパー"], period: 4, group: 11, category: "transition-metal", state: "solid", weight: "63.546", major: true,
    clues: [
      "赤みを帯びた光沢をもち、銀に次ぐ高い電気伝導率から電線や十円硬貨に使われる金属。",
      "炎色反応で青緑色を示し、長年空気にさらされると緑青（ろくしょう）という緑色のさびを生じる。",
    ],
  },
  {
    number: 30, symbol: "Zn", name: "亜鉛", kana: "アエン", en: "Zinc",
    aliases: ["ジンク"], period: 4, group: 12, category: "transition-metal", state: "solid", weight: "65.38", major: true,
    clues: [
      "鉄板にめっきしてトタンをつくったり、銅と混ぜて黄銅（真鍮・五円硬貨）にする青白色の金属。",
      "酸にも強塩基にも溶ける両性元素であり、牡蠣に多く含まれ人の味覚維持に重要な必須ミネラル。",
    ],
  },
  {
    number: 31, symbol: "Ga", name: "ガリウム", kana: "ガリウム", en: "Gallium",
    aliases: [], period: 4, group: 13, category: "post-transition", state: "solid", weight: "69.723", major: true,
    clues: [
      "融点が約30℃と非常に低く、手のひらの体温だけでドロリと溶ける不思議な金属。",
      "窒化物やヒ化物は青色LEDや高速半導体の材料として現代のエレクトロニクスに欠かせない。",
    ],
  },
  {
    number: 32, symbol: "Ge", name: "ゲルマニウム", kana: "ゲルマニウム", en: "Germanium",
    aliases: [], period: 4, group: 14, category: "metalloid", state: "solid", weight: "72.630", major: true,
    clues: [
      "初期のトランジスタやラジオの検波ダイオードに広く使われ、半導体時代の幕開けを支えた半金属。",
      "発見者の祖国ドイツのラテン名に由来し、赤外線レンズや光ファイバーの添加剤にも利用される。",
    ],
  },
  {
    number: 33, symbol: "As", name: "ヒ素", kana: "ヒソ", en: "Arsenic",
    aliases: ["砒素"], period: 4, group: 15, category: "metalloid", state: "solid", weight: "74.922", major: true,
    clues: [
      "古くから強い毒物として歴史上の事件にも登場する一方、化合物半導体としてLEDや通信素子に使われる半金属。",
      "ある種の白血病の治療薬として酸化物が医療現場で用いられる側面ももつ。",
    ],
  },
  {
    number: 34, symbol: "Se", name: "セレン", kana: "セレン", en: "Selenium",
    aliases: ["セレニウム"], period: 4, group: 16, category: "nonmetal", state: "solid", weight: "78.971", major: false,
    clues: [
      "光を当てると電気抵抗が大きく下がる光導電性をもち、コピー機の感光体や露出計に利用されてきた非金属。",
      "ギリシャ神話の月の女神にちなんで名付けられ、人体にも微量の抗酸化酵素の材料として必要。",
    ],
  },
  {
    number: 35, symbol: "Br", name: "臭素", kana: "シュウソ", en: "Bromine",
    aliases: ["ブロミン"], period: 4, group: 17, category: "halogen", state: "liquid", weight: "79.904", major: true,
    clues: [
      "非金属の中で唯一、常温常圧で液体として存在する赤褐色のハロゲン元素。",
      "強い刺激臭を放ち、プラスチックの難燃剤や写真フィルムの感光材料（銀塩）に利用される。",
    ],
  },
  {
    number: 36, symbol: "Kr", name: "クリプトン", kana: "クリプトン", en: "Krypton",
    aliases: [], period: 4, group: 18, category: "noble-gas", state: "gas", weight: "83.798", major: true,
    clues: [
      "ギリシャ語の「隠されたもの」に由来する名を持ち、かつて1メートルの長さの定義にその発光波長が使われた貴ガス。",
      "小型で明るいミニ電球やカメラのストロボ、レーザー装置の封入ガスとして利用される。",
    ],
  },
  {
    number: 37, symbol: "Rb", name: "ルビジウム", kana: "ルビジウム", en: "Rubidium",
    aliases: [], period: 5, group: 1, category: "alkali-metal", state: "solid", weight: "85.468", major: false,
    clues: [
      "スペクトル線の深い赤色（ラテン語でルビドゥス）にちなんで命名された、反応性の非常に高いアルカリ金属。",
      "小型で高精度な原子時計や、極低温のボース・アインシュタイン凝縮の実験によく使われる。",
    ],
  },
  {
    number: 38, symbol: "Sr", name: "ストロンチウム", kana: "ストロンチウム", en: "Strontium",
    aliases: [], period: 5, group: 2, category: "alkaline-earth", state: "solid", weight: "87.62", major: true,
    clues: [
      "炎色反応で鮮やかな紅色（深紅）を示すため、打ち上げ花火の赤い星や発煙筒に使われるアルカリ土類金属。",
      "スコットランドの村に由来する名をもち、超高精度な光格子時計の原子としても注目されている。",
    ],
  },
  {
    number: 39, symbol: "Y", name: "イットリウム", kana: "イットリウム", en: "Yttrium",
    aliases: [], period: 5, group: 3, category: "transition-metal", state: "solid", weight: "88.906", major: false,
    clues: [
      "スウェーデンの鉱山村イッテルビーにちなんで名付けられた4元素の一つで、代表的なレアアース遷移金属。",
      "YAGレーザーの結晶や高温超伝導体、白色LEDの蛍光体材料に広く使われる。",
    ],
  },
  {
    number: 40, symbol: "Zr", name: "ジルコニウム", kana: "ジルコニウム", en: "Zirconium",
    aliases: [], period: 5, group: 4, category: "transition-metal", state: "solid", weight: "91.224", major: false,
    clues: [
      "ダイヤモンドの模造宝石（キュービックジルコニア）やセラミック包丁、歯科用クラウンの材料で知られる遷移金属。",
      "中性子をほとんど吸収せず耐食性が高いため、原子力発電の燃料被覆管にも採用されている。",
    ],
  },
  {
    number: 41, symbol: "Nb", name: "ニオブ", kana: "ニオブ", en: "Niobium",
    aliases: ["ニオビウム"], period: 5, group: 5, category: "transition-metal", state: "solid", weight: "92.906", major: false,
    clues: [
      "チタンとの合金がMRIやリニアモーターカーの超伝導磁石コイルとして大活躍する遷移金属。",
      "タンタルと化学的性質がそっくりなため、ギリシャ神話のタンタロスの娘にちなんで名付けられた。",
    ],
  },
  {
    number: 42, symbol: "Mo", name: "モリブデン", kana: "モリブデン", en: "Molybdenum",
    aliases: [], period: 5, group: 6, category: "transition-metal", state: "solid", weight: "95.95", major: false,
    clues: [
      "融点が約2623℃と極めて高く、特殊鋼の耐熱強化やエンジンの固体潤滑剤（二硫化物）に使われる遷移金属。",
      "植物の根粒菌が空気中の窒素を固定する酵素（ニトロゲナーゼ）の働きにも不可欠。",
    ],
  },
  {
    number: 43, symbol: "Tc", name: "テクネチウム", kana: "テクネチウム", en: "Technetium",
    aliases: [], period: 5, group: 7, category: "transition-metal", state: "solid", weight: "[98]", major: false,
    clues: [
      "人類が初めて人工的に作り出した元素で、すべての同位体が放射能をもつ最も軽い元素。",
      "ギリシャ語の「人工」に由来し、準安定同位体は病院の核医学画像診断（シンチグラフィ）に広く使われる。",
    ],
  },
  {
    number: 44, symbol: "Ru", name: "ルテニウム", kana: "ルテニウム", en: "Ruthenium",
    aliases: [], period: 5, group: 8, category: "transition-metal", state: "solid", weight: "101.07", major: false,
    clues: [
      "白金族の一員で、ロシアの古名「ルテニア」にちなんで名付けられた硬い銀白色の貴金属。",
      "ハードディスクの記録密度を高める磁性膜や、ノーベル化学賞を受賞した有機合成触媒の核心に使われる。",
    ],
  },
  {
    number: 45, symbol: "Rh", name: "ロジウム", kana: "ロジウム", en: "Rhodium",
    aliases: [], period: 5, group: 9, category: "transition-metal", state: "solid", weight: "102.91", major: false,
    clues: [
      "極めて高価な白金族の貴金属で、自動車の排気ガスを浄化する三元触媒に欠かせない。",
      "化合物がバラ色を示すことからギリシャ語の「バラ」に由来し、変色を防ぐ高級アクセサリーのめっきにも使われる。",
    ],
  },
  {
    number: 46, symbol: "Pd", name: "パラジウム", kana: "パラジウム", en: "Palladium",
    aliases: [], period: 5, group: 10, category: "transition-metal", state: "solid", weight: "106.42", major: false,
    clues: [
      "自身の体積の約900倍もの水素を吸蔵できる特異な性質をもつ白金族の貴金属。",
      "歯科治療の銀歯の合金や自動車の排ガス浄化触媒、鈴木・宮浦カップリングなどの触媒に利用される。",
    ],
  },
  {
    number: 47, symbol: "Ag", name: "銀", kana: "ギン", en: "Silver",
    aliases: ["シルバー"], period: 5, group: 11, category: "transition-metal", state: "solid", weight: "107.87", major: true,
    clues: [
      "すべての金属の中で電気伝導率・熱伝導率・可視光の反射率が最も高い白く輝く貴金属。",
      "強い抗菌作用をもち、鏡の反射膜、電子回路の接点、かつての写真フィルムの感光材に広く使われた。",
    ],
  },
  {
    number: 48, symbol: "Cd", name: "カドミウム", kana: "カドミウム", en: "Cadmium",
    aliases: [], period: 5, group: 12, category: "transition-metal", state: "solid", weight: "112.41", major: true,
    clues: [
      "かつて充電池（ニカド電池）や鮮やかな黄色・赤色の絵の具顔料に使われた銀白色の重金属。",
      "日本の公害病「イタイイタイ病」の原因物質として知られ、現在は環境規制で厳しく管理されている。",
    ],
  },
  {
    number: 49, symbol: "In", name: "インジウム", kana: "インジウム", en: "Indium",
    aliases: [], period: 5, group: 13, category: "post-transition", state: "solid", weight: "114.82", major: false,
    clues: [
      "スズとの酸化物（ITO）が電気を通す透明膜になるため、スマホのタッチパネルや液晶ディスプレイに不可欠な金属。",
      "スペクトル線の藍色（インディゴ）に由来する名をもち、曲げると「鳴き」と呼ばれる独特の音が出るほど軟らかい。",
    ],
  },
  {
    number: 50, symbol: "Sn", name: "スズ", kana: "スズ", en: "Tin",
    aliases: ["錫", "すず"], period: 5, group: 14, category: "post-transition", state: "solid", weight: "118.71", major: true,
    clues: [
      "銅と混ぜて青銅（ブロンズ）をつくり、鉄板にめっきして缶詰のブリキにする軟らかい金属。",
      "電子基板の部品をつなぐハンダの主成分であり、さびにくく酒器や食器にも古くから使われる。",
    ],
  },
  {
    number: 51, symbol: "Sb", name: "アンチモン", kana: "アンチモン", en: "Antimony",
    aliases: ["スチビウム"], period: 5, group: 15, category: "metalloid", state: "solid", weight: "121.76", major: false,
    clues: [
      "固まるときに体積が膨張する珍しい性質をもち、精密な活版印刷の活字合金に使われてきた半金属。",
      "現代ではプラスチックや繊維の難燃助剤や、鉛蓄電池の電極強度を高める添加剤として利用される。",
    ],
  },
  {
    number: 52, symbol: "Te", name: "テルル", kana: "テルル", en: "Tellurium",
    aliases: [], period: 5, group: 16, category: "metalloid", state: "solid", weight: "127.60", major: false,
    clues: [
      "ラテン語の「地球（テルス）」にちなんで命名され、書き換え可能DVDや薄膜太陽電池の材料になる半金属。",
      "体内にごく微量でも取り込むと、ニンニクのような強烈な口臭が数日間続くことで知られる。",
    ],
  },
  {
    number: 53, symbol: "I", name: "ヨウ素", kana: "ヨウソ", en: "Iodine",
    aliases: ["ヨード", "沃素"], period: 5, group: 17, category: "halogen", state: "solid", weight: "126.90", major: true,
    clues: [
      "常温では黒紫色の固体で、加熱すると液体を経ずに紫色の気体に昇華するハロゲン元素。",
      "デンプンと反応して青紫色になる性質があり、うがい薬や昆布などの海藻に豊富に含まれる。",
    ],
  },
  {
    number: 54, symbol: "Xe", name: "キセノン", kana: "キセノン", en: "Xenon",
    aliases: ["ゼノン"], period: 5, group: 18, category: "noble-gas", state: "gas", weight: "131.29", major: true,
    clues: [
      "小惑星探査機「はやぶさ」のイオンエンジンの推進剤として使われた重い貴ガス。",
      "ギリシャ語の「見知らぬもの」が語源で、自動車の明るいHIDヘッドライトや映画館の映写ランプにも使われる。",
    ],
  },
  {
    number: 55, symbol: "Cs", name: "セシウム", kana: "セシウム", en: "Cesium",
    aliases: ["セシュウム"], period: 6, group: 1, category: "alkali-metal", state: "solid", weight: "132.91", major: true,
    clues: [
      "「1秒」の国際的な定義にその原子の振動数が採用されている、淡い金色のアルカリ金属。",
      "融点が約28.5℃と低く、水と接触すると爆発的に反応する極めて強い反応性をもつ。",
    ],
  },
  {
    number: 56, symbol: "Ba", name: "バリウム", kana: "バリウム", en: "Barium",
    aliases: [], period: 6, group: 2, category: "alkaline-earth", state: "solid", weight: "137.33", major: true,
    clues: [
      "硫酸塩がX線をよく遮るため、健康診断の胃のX線検査で飲む造影剤としておなじみのアルカリ土類金属。",
      "炎色反応で黄緑色を示し、打ち上げ花火の緑色の発色剤としても使われる。",
    ],
  },
  {
    number: 57, symbol: "La", name: "ランタン", kana: "ランタン", en: "Lanthanum",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "138.91", major: false,
    clues: [
      "15元素からなる希土類グループ（系列）の名前の由来となった先頭のレアアース金属。",
      "カメラの高級光学レンズの屈折率を高める材料や、ニッケル水素電池の電極合金に使われる。",
    ],
  },
  {
    number: 58, symbol: "Ce", name: "セリウム", kana: "セリウム", en: "Cerium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "140.12", major: false,
    clues: [
      "準惑星ケレスにちなんで命名され、ランタノイドの中で地殻に最も多く存在するレアアース。",
      "こすると火花が出やすくライターの発火石に使われるほか、ガラスや半導体ウエハーの精密研磨剤にも不可欠。",
    ],
  },
  {
    number: 59, symbol: "Pr", name: "プラセオジム", kana: "プラセオジム", en: "Praseodymium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "140.91", major: false,
    clues: [
      "ギリシャ語の「ネギの緑」と「双子」を合わせた名を持ち、ガラス吹き職人の防眩ゴーグルの着色に使われるランタノイド。",
      "航空機エンジンの高強度マグネシウム合金や、強力な希土類磁石の添加剤としても利用される。",
    ],
  },
  {
    number: 60, symbol: "Nd", name: "ネオジム", kana: "ネオジム", en: "Neodymium",
    aliases: ["ネオジウム"], period: 6, group: null, category: "lanthanide", state: "solid", weight: "144.24", major: true,
    clues: [
      "鉄やホウ素と組み合わせることで世界最強クラスの永久磁石をつくり出すランタノイド。",
      "電気自動車の駆動モーター、風力発電機、イヤホンやハードディスクなど現代機器に欠かせない。",
    ],
  },
  {
    number: 61, symbol: "Pm", name: "プロメチウム", kana: "プロメチウム", en: "Promethium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "[145]", major: false,
    clues: [
      "ランタノイドの中で唯一、安定同位体が一切存在せずすべて放射性である元素。",
      "ギリシャ神話で人類に火を与えた巨神にちなんで名付けられ、かつて自発光塗料や小型原子力電池に利用された。",
    ],
  },
  {
    number: 62, symbol: "Sm", name: "サマリウム", kana: "サマリウム", en: "Samarium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "150.36", major: false,
    clues: [
      "コバルトとの合金が高温環境でも磁力が落ちにくい強力な永久磁石として航空宇宙機器に使われるランタノイド。",
      "ロシアの鉱山技師に由来する鉱石から見つかり、人の名が間接的に付いた最初の元素とされる。",
    ],
  },
  {
    number: 63, symbol: "Eu", name: "ユウロピウム", kana: "ユウロピウム", en: "Europium",
    aliases: ["ユーロピウム"], period: 6, group: null, category: "lanthanide", state: "solid", weight: "151.96", major: false,
    clues: [
      "ヨーロッパ大陸にちなんで名付けられ、紫外線を受けると鮮やかに赤や青に光るランタノイド。",
      "ユーロ紙幣の偽造防止インクやLED照明・ディスプレイの赤色蛍光体として大活躍する。",
    ],
  },
  {
    number: 64, symbol: "Gd", name: "ガドリニウム", kana: "ガドリニウム", en: "Gadolinium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "157.25", major: false,
    clues: [
      "強い常磁性をもち、病院のMRI検査で画像をくっきり写すための静脈注射造影剤に使われるランタノイド。",
      "すべての安定元素の中で熱中性子の吸収断面積が最大級であり、原子炉の制御材にも使われる。",
    ],
  },
  {
    number: 65, symbol: "Tb", name: "テルビウム", kana: "テルビウム", en: "Terbium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "158.93", major: false,
    clues: [
      "スウェーデンのイッテルビー村にちなんだ4元素の一つで、蛍光灯やディスプレイの緑色蛍光体に使われるランタノイド。",
      "磁場をかけると形がわずかに伸縮する超磁歪合金（テルフェノールD）の成分としても知られる。",
    ],
  },
  {
    number: 66, symbol: "Dy", name: "ジスプロシウム", kana: "ジスプロシウム", en: "Dysprosium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "162.50", major: false,
    clues: [
      "ギリシャ語で「手に入れにくい」を意味し、高温のEVモーター用ネオジム磁石の減磁を防ぐ必須添加元素。",
      "レアアースの中でも特に希少価値が高く、ハイブリッド車や風力タービンの性能を左右する。",
    ],
  },
  {
    number: 67, symbol: "Ho", name: "ホルミウム", kana: "ホルミウム", en: "Holmium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "164.93", major: false,
    clues: [
      "自然界に存在する元素の中で最大の磁気モーメント（磁力の強さ）をもつランタノイド。",
      "ストックホルムのラテン名に由来し、強力な磁場集中装置の磁極や眼科・泌尿器科の医療レーザーに使われる。",
    ],
  },
  {
    number: 68, symbol: "Er", name: "エルビウム", kana: "エルビウム", en: "Erbium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "167.26", major: false,
    clues: [
      "光ファイバーに微量添加すると光信号をそのまま増幅できるため、大陸間の海底ケーブル通信を支えるランタノイド。",
      "イッテルビー村に由来する名を持ち、淡いピンク色のガラスやサングラスの着色にも使われる。",
    ],
  },
  {
    number: 69, symbol: "Tm", name: "ツリウム", kana: "ツリウム", en: "Thulium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "168.93", major: false,
    clues: [
      "安定同位体をもつランタノイドの中で最も希少で、古代の伝説の極北の地「トゥーレ」にちなんで名付けられた元素。",
      "持ち運び可能な小型X線装置の線源や、手術用の赤外線レーザー結晶に利用される。",
    ],
  },
  {
    number: 70, symbol: "Yb", name: "イッテルビウム", kana: "イッテルビウム", en: "Ytterbium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "173.05", major: false,
    clues: [
      "スウェーデンのイッテルビー村の名前をほぼそのまま冠するランタノイドで、次世代の光格子時計に使われる。",
      "高出力のファイバーレーザーの発振材料や、地殻の圧力を測る応力センサーにも応用されている。",
    ],
  },
  {
    number: 71, symbol: "Lu", name: "ルテチウム", kana: "ルテチウム", en: "Lutetium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "174.97", major: false,
    clues: [
      "ランタノイド系列の最後に位置し、フランスの首都パリの古名「ルテティア」にちなんで命名された重希土類。",
      "がん診断のPET検査装置の検出結晶や、石油精製の触媒、隕石の年代測定に利用される。",
    ],
  },
  {
    number: 72, symbol: "Hf", name: "ハフニウム", kana: "ハフニウム", en: "Hafnium",
    aliases: [], period: 6, group: 4, category: "transition-metal", state: "solid", weight: "178.49", major: false,
    clues: [
      "デンマークの首都コペンハーゲンのラテン名にちなみ、最新CPUの微細なゲート絶縁膜材料として大活躍する遷移金属。",
      "ジルコニウムと性質が酷似する一方、中性子を非常によく吸収するため原子炉の制御棒にも使われる。",
    ],
  },
  {
    number: 73, symbol: "Ta", name: "タンタル", kana: "タンタル", en: "Tantalum",
    aliases: ["タンタラム"], period: 6, group: 5, category: "transition-metal", state: "solid", weight: "180.95", major: false,
    clues: [
      "王水にもほとんど溶けない驚異的な耐食性をもち、スマホの小型大容量コンデンサに使われる遷移金属。",
      "生体適合性にも優れるため体内インプラントや手術器具に利用され、ギリシャ神話の王タンタロスに由来する。",
    ],
  },
  {
    number: 74, symbol: "W", name: "タングステン", kana: "タングステン", en: "Tungsten",
    aliases: ["ウォルフラム"], period: 6, group: 6, category: "transition-metal", state: "solid", weight: "183.84", major: true,
    clues: [
      "すべての金属の中で最も高い融点（約3422℃）をもち、白熱電球のフィラメントに使われてきた遷移金属。",
      "極めて硬く密度も高いため、超硬切削工具やダーツのバレル、ボールペンのペン先球にも利用される。",
    ],
  },
  {
    number: 75, symbol: "Re", name: "レニウム", kana: "レニウム", en: "Rhenium",
    aliases: [], period: 6, group: 7, category: "transition-metal", state: "solid", weight: "186.21", major: false,
    clues: [
      "ライン川にちなんで命名され、安定同位体をもつ元素の中で最後に発見された超高融点のレアメタル。",
      "ジェットエンジンのタービンブレードの耐熱超合金や、高オクタン価ガソリンをつくる触媒に使われる。",
    ],
  },
  {
    number: 76, symbol: "Os", name: "オスミウム", kana: "オスミウム", en: "Osmium",
    aliases: [], period: 6, group: 8, category: "transition-metal", state: "solid", weight: "190.23", major: true,
    clues: [
      "自然界に存在するすべての元素の中で最も密度が高い（約22.59 g/cm³）青白い白金族の金属。",
      "酸化物が強い刺激臭を放つことからギリシャ語の「におい」に由来し、高級万年筆のペン先合金などに使われる。",
    ],
  },
  {
    number: 77, symbol: "Ir", name: "イリジウム", kana: "イリジウム", en: "Iridium",
    aliases: [], period: 6, group: 9, category: "transition-metal", state: "solid", weight: "192.22", major: true,
    clues: [
      "恐竜絶滅期の地層（K-Pg境界）に高濃度で含まれ、巨大隕石衝突説の決定的な証拠となった白金族元素。",
      "極めて耐食性が高く、自動車のスパークプラグや旧国際メートル原器・キログラム原器の合金に使われた。",
    ],
  },
  {
    number: 78, symbol: "Pt", name: "白金", kana: "ハッキン", en: "Platinum",
    aliases: ["プラチナ"], period: 6, group: 10, category: "transition-metal", state: "solid", weight: "195.08", major: true,
    clues: [
      "酸や熱に極めて強く美しい銀白色を保つ貴金属。結婚指輪などの宝飾品や自動車の排ガス浄化触媒の主役。",
      "燃料電池の電極触媒や抗がん剤（シスプラチン）の原料としても欠かせない。",
    ],
  },
  {
    number: 79, symbol: "Au", name: "金", kana: "キン", en: "Gold",
    aliases: ["ゴールド"], period: 6, group: 11, category: "transition-metal", state: "solid", weight: "196.97", major: true,
    clues: [
      "展性・延性が極めて高く、光が透けるほど薄い箔に伸ばせる黄色の元素。王水以外の酸にはほとんど溶けない。",
      "古代から貨幣・装飾品として尊ばれ、現代ではさびない信頼性から半導体や宇宙服のバイザーに使われる。",
    ],
  },
  {
    number: 80, symbol: "Hg", name: "水銀", kana: "スイギン", en: "Mercury",
    aliases: ["マーキュリー"], period: 6, group: 12, category: "transition-metal", state: "liquid", weight: "200.59", major: true,
    clues: [
      "すべての金属の中で唯一、常温常圧で液体として存在する銀白色の重金属。",
      "かつて体温計や蛍光灯に広く使われたが、有機化合物は水俣病の原因となる強い神経毒をもつ。",
    ],
  },
  {
    number: 81, symbol: "Tl", name: "タリウム", kana: "タリウム", en: "Thallium",
    aliases: [], period: 6, group: 13, category: "post-transition", state: "solid", weight: "204.38", major: false,
    clues: [
      "スペクトル線の鮮やかな新緑色（ギリシャ語の「若枝」）にちなんで命名された、極めて毒性の強い軟らかい重金属。",
      "かつて殺鼠剤に使われたほか、現在では赤外線光学結晶や心筋の血流を調べる核医学検査に利用される。",
    ],
  },
  {
    number: 82, symbol: "Pb", name: "鉛", kana: "ナマリ", en: "Lead",
    aliases: ["レッド"], period: 6, group: 14, category: "post-transition", state: "solid", weight: "207.2", major: true,
    clues: [
      "重くて軟らかく放射線を遮る力が強いため、X線防護エプロンや自動車のバッテリー（蓄電池）に使われる金属。",
      "古代ローマの水道管（プルンブム）が記号の由来であり、釣りのおもりやステンドグラスの枠にも使われてきた。",
    ],
  },
  {
    number: 83, symbol: "Bi", name: "ビスマス", kana: "ビスマス", en: "Bismuth",
    aliases: ["蒼鉛"], period: 6, group: 15, category: "post-transition", state: "solid", weight: "208.98", major: true,
    clues: [
      "融かして冷やすと階段状の美しい虹色の骸晶（がいしょう）結晶をつくることで人気の重金属。",
      "重金属の中では珍しく毒性が非常に低く、整腸剤・胃薬や鉛フリーのハンダ、釣りのおもりの代替材に使われる。",
    ],
  },
  {
    number: 84, symbol: "Po", name: "ポロニウム", kana: "ポロニウム", en: "Polonium",
    aliases: [], period: 6, group: 16, category: "post-transition", state: "solid", weight: "[209]", major: true,
    clues: [
      "キュリー夫妻が発見し、マリ・キュリーの祖国ポーランドにちなんで名付けた強いα線を出す放射性元素。",
      "極めて強い放射能と毒性をもち、静電気除去ブラシやかつての月面探査車の熱源に利用された。",
    ],
  },
  {
    number: 85, symbol: "At", name: "アスタチン", kana: "アスタチン", en: "Astatine",
    aliases: [], period: 6, group: 17, category: "halogen", state: "solid", weight: "[210]", major: false,
    clues: [
      "ギリシャ語の「不安定」に由来し、自然界の地殻全体でもごくわずかしか存在しない最も希少な放射性ハロゲン。",
      "短い半減期で強力なα線を放出する性質を活かし、次世代のがん標的アイソトープ治療薬として研究が進んでいる。",
    ],
  },
  {
    number: 86, symbol: "Rn", name: "ラドン", kana: "ラドン", en: "Radon",
    aliases: [], period: 6, group: 18, category: "noble-gas", state: "gas", weight: "[222]", major: true,
    clues: [
      "ラジウムの放射性崩壊によって生じる、無色・無臭で極めて重い放射性の貴ガス。",
      "岩石や土壌から微量に湧き出し、日本の各地にある放射能温泉の成分としても知られている。",
    ],
  },
  {
    number: 87, symbol: "Fr", name: "フランシウム", kana: "フランシウム", en: "Francium",
    aliases: [], period: 7, group: 1, category: "alkali-metal", state: "solid", weight: "[223]", major: false,
    clues: [
      "自然界に存在する最も不安定で重いアルカリ金属で、最長半減期でも約22分しかない放射性元素。",
      "マルグリット・ペレーが発見し、母国フランスにちなんで名付けた。",
    ],
  },
  {
    number: 88, symbol: "Ra", name: "ラジウム", kana: "ラジウム", en: "Radium",
    aliases: [], period: 7, group: 2, category: "alkaline-earth", state: "solid", weight: "[226]", major: true,
    clues: [
      "キュリー夫妻がピッチブレンド鉱石から分離・発見し、暗闇で青白く光る性質で話題となった放射性アルカリ土類金属。",
      "ラテン語の「光線」に由来し、かつて夜光塗料や放射線治療、温泉療法に広く注目された。",
    ],
  },
  {
    number: 89, symbol: "Ac", name: "アクチニウム", kana: "アクチニウム", en: "Actinium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[227]", major: false,
    clues: [
      "第7周期の放射性元素グループ（系列）の先頭であり、その系列名の由来となった銀白色の金属。",
      "強い放射能のため暗所で周囲の空気を青白く輝かせ、がんのα線内用療法の研究でも注目されている。",
    ],
  },
  {
    number: 90, symbol: "Th", name: "トリウム", kana: "トリウム", en: "Thorium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "232.04", major: false,
    clues: [
      "北欧神話の雷神トールにちなんで名付けられ、ウランより地殻に多く存在する放射性アクチノイド。",
      "かつてガスランタンの発光マントルや溶接電極に使われ、次世代原子炉の燃料候補としても研究される。",
    ],
  },
  {
    number: 91, symbol: "Pa", name: "プロトアクチニウム", kana: "プロトアクチニウム", en: "Protactinium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "231.04", major: false,
    clues: [
      "崩壊するとアクチニウムに変わることから「アクチニウムの親」を意味する名が付けられた希少な放射性元素。",
      "ウラン鉱石中にごく微量だけ含まれ、海底堆積物の年代測定など地球科学の分野で利用される。",
    ],
  },
  {
    number: 92, symbol: "U", name: "ウラン", kana: "ウラン", en: "Uranium",
    aliases: ["ウラニウム"], period: 7, group: null, category: "actinide", state: "solid", weight: "238.03", major: true,
    clues: [
      "原子力発電の核燃料として広く使われる、自然界にまとまった量で存在する最も重い元素。",
      "天王星（ウラヌス）にちなんで命名され、微量を混ぜたガラスは紫外線で緑色に美しく光る。",
    ],
  },
  {
    number: 93, symbol: "Np", name: "ネプツニウム", kana: "ネプツニウム", en: "Neptunium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[237]", major: false,
    clues: [
      "人類が合成した最初の超ウラン元素で、天王星の次の惑星である海王星にちなんで名付けられた。",
      "原子炉の使用済み核燃料中に副産物として生成され、中性子検出器や宇宙探査機用熱源の製造原料になる。",
    ],
  },
  {
    number: 94, symbol: "Pu", name: "プルトニウム", kana: "プルトニウム", en: "Plutonium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[244]", major: true,
    clues: [
      "海王星の先にある冥王星（プルート）にちなんで命名された、核燃料（MOX燃料）や深宇宙探査機の電池に使われる元素。",
      "ボイジャーや火星探査車の放射性同位体熱電気転換器（RTG）の熱源として長期間電力を供給している。",
    ],
  },
  {
    number: 95, symbol: "Am", name: "アメリシウム", kana: "アメリシウム", en: "Americium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[243]", major: true,
    clues: [
      "周期表でユウロピウムの真下に位置することから、アメリカ大陸にちなんで名付けられた人工放射性元素。",
      "ごく微量が家庭やビルのイオン化式煙感知器のセンサーとして身近に利用されてきた。",
    ],
  },
  {
    number: 96, symbol: "Cm", name: "キュリウム", kana: "キュリウム", en: "Curium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[247]", major: false,
    clues: [
      "放射能研究の先駆者であるピエールとマリのキュリー夫妻を称えて名付けられたアクチノイド。",
      "火星探査車に搭載された岩石成分分析装置（APXS）のα線源として惑星探査に活躍している。",
    ],
  },
  {
    number: 97, symbol: "Bk", name: "バークリウム", kana: "バークリウム", en: "Berkelium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[247]", major: false,
    clues: [
      "多くの超ウラン元素が発見された米カリフォルニア大学バークレー校の所在地にちなんで命名された元素。",
      "テネシンなどさらに重い超重元素を合成する際の貴重なターゲット材料として使われる。",
    ],
  },
  {
    number: 98, symbol: "Cf", name: "カリホルニウム", kana: "カリホルニウム", en: "Californium",
    aliases: ["カリフォルニウム"], period: 7, group: null, category: "actinide", state: "solid", weight: "[251]", major: false,
    clues: [
      "アメリカのカリフォルニア州にちなんで命名され、自発核分裂で極めて多くの中性子を放出する人工元素。",
      "原子炉の起動用中性子源や、鉱石・金属内部の非破壊検査装置に利用されている。",
    ],
  },
  {
    number: 99, symbol: "Es", name: "アインスタイニウム", kana: "アインスタイニウム", en: "Einsteinium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[252]", major: true,
    clues: [
      "相対性理論で知られる物理学者アルベルト・アインシュタインを称えて命名された人工放射性元素。",
      "1952年の最初の水爆実験の降下物の中からフェルミウムとともに発見された。",
    ],
  },
  {
    number: 100, symbol: "Fm", name: "フェルミウム", kana: "フェルミウム", en: "Fermium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[257]", major: false,
    clues: [
      "最初の原子炉を建設した物理学者エンリコ・フェルミにちなんで名付けられた人工放射性元素。",
      "中性子捕獲の連鎖によって原子炉や核爆発で合成できる事実上最も重い元素とされる。",
    ],
  },
  {
    number: 101, symbol: "Md", name: "メンデレビウム", kana: "メンデレビウム", en: "Mendelevium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[258]", major: true,
    clues: [
      "元素の周期表を考案したロシアの化学者ドミトリ・メンデレーエフの功績を称えて名付けられた元素。",
      "一度にわずか十数個という極微量の原子を加速器で合成・分離して発見された。",
    ],
  },
  {
    number: 102, symbol: "No", name: "ノーベリウム", kana: "ノーベリウム", en: "Nobelium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[259]", major: true,
    clues: [
      "ダイナマイトの発明者であり、世界最高峰の賞の創設者アルフレッド・ノーベルにちなんで命名された元素。",
      "スウェーデンの研究所が最初に報告し、後にロシアと米国の研究グループによって確実な合成が確認された。",
    ],
  },
  {
    number: 103, symbol: "Lr", name: "ローレンシウム", kana: "ローレンシウム", en: "Lawrencium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[266]", major: false,
    clues: [
      "アクチノイド系列の最後を飾り、サイクロトロン加速器を発明したアーネスト・ローレンスにちなんで命名された元素。",
      "バークレー研究所で合成され、半減期が短いため化学的性質の研究は数原子単位で行われる。",
    ],
  },
  {
    number: 104, symbol: "Rf", name: "ラザホージウム", kana: "ラザホージウム", en: "Rutherfordium",
    aliases: ["ラザフォージウム"], period: 7, group: 4, category: "transition-metal", state: "unknown", weight: "[267]", major: false,
    clues: [
      "原子核の存在を発見した物理学者アーネスト・ラザフォードにちなんで名付けられた最初の超アクチノイド元素。",
      "冷戦期にはソ連と米国がそれぞれ異なる名前を提案し、長年にわたる命名論争の末に現在の名に落ち着いた。",
    ],
  },
  {
    number: 105, symbol: "Db", name: "ドブニウム", kana: "ドブニウム", en: "Dubnium",
    aliases: [], period: 7, group: 5, category: "transition-metal", state: "unknown", weight: "[268]", major: false,
    clues: [
      "数多くの超重元素を合成してきたロシアの合同原子核研究所がある都市「ドゥブナ」にちなんで名付けられた元素。",
      "5族のタンタルの下に位置し、かつて米国側からは「ハーニウム」と呼ばれていた時期がある。",
    ],
  },
  {
    number: 106, symbol: "Sg", name: "シーボーギウム", kana: "シーボーギウム", en: "Seaborgium",
    aliases: [], period: 7, group: 6, category: "transition-metal", state: "unknown", weight: "[269]", major: false,
    clues: [
      "10個もの超ウラン元素の発見に関わったグレン・シーボーグが存命中に命名された初の元素。",
      "周期表の6族に属し、タングステンと同様に一酸化炭素とカルボニル錯体をつくることが実験で確かめられた。",
    ],
  },
  {
    number: 107, symbol: "Bh", name: "ボーリウム", kana: "ボーリウム", en: "Bohrium",
    aliases: [], period: 7, group: 7, category: "transition-metal", state: "unknown", weight: "[270]", major: false,
    clues: [
      "前期量子論と原子構造モデルを築いたデンマークの物理学者ニールス・ボーアにちなんで命名された超重元素。",
      "ドイツの重イオン研究所（GSI）でビスマスにクロム原子核を衝突させて確実に合成された。",
    ],
  },
  {
    number: 108, symbol: "Hs", name: "ハッシウム", kana: "ハッシウム", en: "Hassium",
    aliases: [], period: 7, group: 8, category: "transition-metal", state: "unknown", weight: "[277]", major: false,
    clues: [
      "発見地であるドイツのヘッセン州のラテン名「ハッシア」にちなんで命名された第7周期8族の超重元素。",
      "オスミウムと同じく揮発性の高い四酸化物をつくることが、ごくわずかな原子を使った化学実験で確認された。",
    ],
  },
  {
    number: 109, symbol: "Mt", name: "マイトネリウム", kana: "マイトネリウム", en: "Meitnerium",
    aliases: [], period: 7, group: 9, category: "transition-metal", state: "unknown", weight: "[278]", major: false,
    clues: [
      "核分裂の理論的解明に大きく貢献したオーストリア出身の女性物理学者リーゼ・マイトナーを称えて名付けられた元素。",
      "ドイツの重イオン研究所でビスマスに鉄原子核を衝突させて合成された。",
    ],
  },
  {
    number: 110, symbol: "Ds", name: "ダームスタチウム", kana: "ダームスタチウム", en: "Darmstadtium",
    aliases: ["ダルムスタチウム"], period: 7, group: 10, category: "transition-metal", state: "unknown", weight: "[281]", major: false,
    clues: [
      "重イオン研究所（GSI）が所在するドイツの都市ダルムシュタットにちなんで命名された10族の超重元素。",
      "鉛にニッケル原子核を衝突させて合成され、白金の下に位置する。",
    ],
  },
  {
    number: 111, symbol: "Rg", name: "レントゲニウム", kana: "レントゲニウム", en: "Roentgenium",
    aliases: [], period: 7, group: 11, category: "transition-metal", state: "unknown", weight: "[282]", major: false,
    clues: [
      "X線を発見し第1回ノーベル物理学賞を受賞したヴィルヘルム・レントゲンにちなんで名付けられた11族の超重元素。",
      "周期表では金の真下に位置し、相対論効果の影響が強く表れると予測されている。",
    ],
  },
  {
    number: 112, symbol: "Cn", name: "コペルニシウム", kana: "コペルニシウム", en: "Copernicium",
    aliases: [], period: 7, group: 12, category: "transition-metal", state: "unknown", weight: "[285]", major: false,
    clues: [
      "地動説を唱えたポーランドの天文学者ニコラウス・コペルニクスを称えて名付けられた12族の超重元素。",
      "水銀の真下に位置し、相対論効果により常温では極めて揮発性が高く貴ガスに近い振る舞いをすると考えられている。",
    ],
  },
  {
    number: 113, symbol: "Nh", name: "ニホニウム", kana: "ニホニウム", en: "Nihonium",
    aliases: [], period: 7, group: 13, category: "post-transition", state: "unknown", weight: "[286]", major: true,
    clues: [
      "日本の理化学研究所（森田浩介らのチーム）が発見し、アジアで初めて命名権を獲得した超重元素。",
      "ビスマスに亜鉛の原子核を光速の約10%で衝突させて合成され、日本にちなんで名付けられた。",
    ],
  },
  {
    number: 114, symbol: "Fl", name: "フレロビウム", kana: "フレロビウム", en: "Flerovium",
    aliases: [], period: 7, group: 14, category: "post-transition", state: "unknown", weight: "[289]", major: false,
    clues: [
      "ソ連の重イオン核物理学者ゲオルギー・フリョロフと、彼の名を冠したドゥブナの研究所にちなんで名付けられた14族元素。",
      "鉛の真下に位置し、理論上の「安定の島」の近傍にある超重元素として注目されている。",
    ],
  },
  {
    number: 115, symbol: "Mc", name: "モスコビウム", kana: "モスコビウム", en: "Moscovium",
    aliases: [], period: 7, group: 15, category: "post-transition", state: "unknown", weight: "[290]", major: false,
    clues: [
      "合同原子核研究所があるロシアの首都周辺の「モスクワ州」にちなんで命名された15族の超重元素。",
      "アメリシウムにカルシウム原子核を衝突させて合成され、崩壊するとニホニウムに変わる。",
    ],
  },
  {
    number: 116, symbol: "Lv", name: "リバモリウム", kana: "リバモリウム", en: "Livermorium",
    aliases: [], period: 7, group: 16, category: "post-transition", state: "unknown", weight: "[293]", major: false,
    clues: [
      "共同発見に携わった米ローレンス・リバモア国立研究所とその所在都市にちなんで名付けられた16族の超重元素。",
      "キュリウムにカルシウム原子核を衝突させて合成された。",
    ],
  },
  {
    number: 117, symbol: "Ts", name: "テネシン", kana: "テネシン", en: "Tennessine",
    aliases: [], period: 7, group: 17, category: "halogen", state: "unknown", weight: "[294]", major: false,
    clues: [
      "オークリッジ国立研究所などが位置する米国の「テネシー州」にちなんで命名された17族（ハロゲン）の超重元素。",
      "バークリウムにカルシウム原子核を衝突させて合成され、他のハロゲンと異なり金属的な性質をもつと予測される。",
    ],
  },
  {
    number: 118, symbol: "Og", name: "オガネソン", kana: "オガネソン", en: "Oganesson",
    aliases: [], period: 7, group: 18, category: "noble-gas", state: "unknown", weight: "[294]", major: true,
    clues: [
      "現在周期表の最後を飾る最も重い元素。超重元素合成の第一人者ユーリ・オガネシアンが存命中に命名された。",
      "18族（貴ガス）の枠に位置するが、強い相対論効果により常温では固体で反応性も高いと理論予測されている。",
    ],
  },
];

export const ELEMENTS = RAW_ELEMENTS.map((el) => {
  let tableRow = el.period;
  let tableCol = el.group;
  if (el.number >= 57 && el.number <= 71) {
    tableRow = 9;
    tableCol = el.number - 57 + 4;
  } else if (el.number >= 89 && el.number <= 103) {
    tableRow = 10;
    tableCol = el.number - 89 + 4;
  }
  return Object.freeze({
    ...el,
    aliases: Object.freeze([...el.aliases]),
    clues: Object.freeze([...el.clues]),
    tableRow,
    tableCol,
  });
});

export const ELEMENT_BY_NUMBER = new Map(ELEMENTS.map((el) => [el.number, el]));
