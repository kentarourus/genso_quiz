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

export const CLUE_TYPE_META = {
  random: { label: "ランダム（全パターン）", short: "ランダム" },
  property: { label: "性質・特徴", short: "性質" },
  usage: { label: "用途・存在", short: "用途" },
  origin: { label: "語源・歴史", short: "語源" },
};

const RAW_ELEMENTS = [
  {
    number: 1, symbol: "H", name: "水素", kana: "スイソ", en: "Hydrogen",
    aliases: [], period: 1, group: 1, category: "nonmetal", state: "gas", weight: "1.008", major: true,
    clues: [
      { type: "property", text: "すべての元素の中で最も軽い無色・無臭の気体。酸素と結びついて水をつくる。" },
      { type: "usage", text: "宇宙に最も多く存在し、燃えても水しか出さないため燃料電池車やロケット推進剤に使われる。" },
      { type: "origin", text: "キャヴェンディッシュが発見し、ラヴォアジエがギリシャ語の「水を生むもの」から命名した。" },
    ],
  },
  {
    number: 2, symbol: "He", name: "ヘリウム", kana: "ヘリウム", en: "Helium",
    aliases: [], period: 1, group: 18, category: "noble-gas", state: "gas", weight: "4.0026", major: true,
    clues: [
      { type: "property", text: "空気より軽く燃えない無色・無臭の貴ガス。大気圧下では絶対零度近くまで液体のまま凍らない。" },
      { type: "usage", text: "風船や飛行船の浮揚ガス、MRIなどの超伝導磁石を冷やす極低温冷媒として不可欠。" },
      { type: "origin", text: "皆既日食の太陽光スペクトルから地球より先に発見され、ギリシャ神話の太陽神にちなんで命名された。" },
    ],
  },
  {
    number: 3, symbol: "Li", name: "リチウム", kana: "リチウム", en: "Lithium",
    aliases: [], period: 2, group: 1, category: "alkali-metal", state: "solid", weight: "6.94", major: true,
    clues: [
      { type: "property", text: "すべての金属の中で最も密度が小さく軽いアルカリ金属。炎色反応で鮮やかな深紅色を示す。" },
      { type: "usage", text: "スマートフォンやノートPC、電気自動車を支える高容量の充電池の主役として世界中で需要が高い。" },
      { type: "origin", text: "植物ではなく鉱石から初めて見つかったアルカリ金属のため、ギリシャ語の「石」にちなんで名付けられた。" },
    ],
  },
  {
    number: 4, symbol: "Be", name: "ベリリウム", kana: "ベリリウム", en: "Beryllium",
    aliases: [], period: 2, group: 2, category: "alkaline-earth", state: "solid", weight: "9.0122", major: true,
    clues: [
      { type: "property", text: "軽量かつ非常に剛性が高く、X線をよく透過する2族の金属。粉塵には強い毒性がある。" },
      { type: "usage", text: "エメラルドやアクアマリンの成分に含まれ、X線管の窓材や宇宙望遠鏡の鏡材に利用される。" },
      { type: "origin", text: "緑柱石（ベリル）から発見されたことにちなんで命名され、かつては甘味から「グルシニウム」とも呼ばれた。" },
    ],
  },
  {
    number: 5, symbol: "B", name: "ホウ素", kana: "ホウソ", en: "Boron",
    aliases: ["ボロン", "硼素"], period: 2, group: 13, category: "metalloid", state: "solid", weight: "10.81", major: true,
    clues: [
      { type: "property", text: "非常に硬く高い融点をもち、中性子を効率よく吸収する13族の半金属。" },
      { type: "usage", text: "耐熱ガラス（パイレックス）や洗眼薬、ゴキブリ駆除剤、原子炉の制御棒に広く使われる。" },
      { type: "origin", text: "古くから釉薬に使われた鉱物「ホウ砂」に由来し、ゲイ＝リュサックやデービーらによって単離された。" },
    ],
  },
  {
    number: 6, symbol: "C", name: "炭素", kana: "タンソ", en: "Carbon",
    aliases: ["カーボン"], period: 2, group: 14, category: "nonmetal", state: "solid", weight: "12.011", major: true,
    clues: [
      { type: "property", text: "ダイヤモンド、黒鉛、フラーレンなど多彩な同素体をもち、4本の共有結合をつくれる非金属。" },
      { type: "usage", text: "すべての有機化合物の骨格となり、生命分子からプラスチック、鉛筆の芯、繊維強化材まで幅広く使われる。" },
      { type: "origin", text: "ラテン語の「木炭（カルボ）」に由来し、古代から炭や煤として人類に親しまれてきた。" },
    ],
  },
  {
    number: 7, symbol: "N", name: "窒素", kana: "チッソ", en: "Nitrogen",
    aliases: [], period: 2, group: 15, category: "nonmetal", state: "gas", weight: "14.007", major: true,
    clues: [
      { type: "property", text: "常温では極めて安定な三重結合の二原子分子で、地球の大気の約78%を占める無色・無臭の気体。" },
      { type: "usage", text: "タンパク質やDNAの構成要素であり、食品の酸化防止パックやアンモニア肥料の原料として不可欠。" },
      { type: "origin", text: "ラザフォードが発見し、英語名は硝石（ニトロ）を生むもの、日本語名は「生き物を窒息させる気体」に由来する。" },
    ],
  },
  {
    number: 8, symbol: "O", name: "酸素", kana: "サンソ", en: "Oxygen",
    aliases: [], period: 2, group: 16, category: "nonmetal", state: "gas", weight: "15.999", major: true,
    clues: [
      { type: "property", text: "地球の大気の約21%を占め、強い助燃性をもつ気体。同素体として紫外線を防ぐオゾンをつくる。" },
      { type: "usage", text: "地殻の質量で最大の割合を占め、生物の呼吸や医療用吸入器、製鉄の燃焼プロセスに不可欠。" },
      { type: "origin", text: "シェーレとプリーストリーが独立に発見し、ラヴォアジエが「酸をつくるもの」という意味で命名した。" },
    ],
  },
  {
    number: 9, symbol: "F", name: "フッ素", kana: "フッソ", en: "Fluorine",
    aliases: ["弗素"], period: 2, group: 17, category: "halogen", state: "gas", weight: "18.998", major: true,
    clues: [
      { type: "property", text: "すべての元素の中で電気陰性度が最大で、極めて激しい反応性をもつ淡黄色のハロゲン気体。" },
      { type: "usage", text: "虫歯予防の歯磨き粉や、焦げ付きにくいフライパンのテフロン加工、撥水コートに利用される。" },
      { type: "origin", text: "蛍石（フルオライト）に由来する名をもち、あまりの反応性の高さに単離まで70年以上かかりモアッサンが成功した。" },
    ],
  },
  {
    number: 10, symbol: "Ne", name: "ネオン", kana: "ネオン", en: "Neon",
    aliases: [], period: 2, group: 18, category: "noble-gas", state: "gas", weight: "20.180", major: true,
    clues: [
      { type: "property", text: "低圧の放電管で電圧をかけると鮮やかな赤橙色に発光する、化学的に極めて不活性な貴ガス。" },
      { type: "usage", text: "夜の街を彩る発光看板や高電圧表示灯、レーザー装置の封入ガスとして広く利用されてきた。" },
      { type: "origin", text: "ラムゼーとトラバースが液体空気の分留で発見し、ギリシャ語の「新しい」を意味する言葉から命名した。" },
    ],
  },
  {
    number: 11, symbol: "Na", name: "ナトリウム", kana: "ナトリウム", en: "Sodium",
    aliases: ["ソジウム"], period: 3, group: 1, category: "alkali-metal", state: "solid", weight: "22.990", major: true,
    clues: [
      { type: "property", text: "ナイフで切れるほど軟らかく水と激しく反応するアルカリ金属。炎色反応で強い黄色を示す。" },
      { type: "usage", text: "食塩や重曹の主成分であり、トンネルのオレンジ色の街灯や人体の神経伝達・体液調整に不可欠。" },
      { type: "origin", text: "デービーが電気分解で単離し、古代エジプトの天然炭酸塩「ナトロン」が元素名と記号の語源となった。" },
    ],
  },
  {
    number: 12, symbol: "Mg", name: "マグネシウム", kana: "マグネシウム", en: "Magnesium",
    aliases: [], period: 3, group: 2, category: "alkaline-earth", state: "solid", weight: "24.305", major: true,
    clues: [
      { type: "property", text: "点火するとまぶしい白色の光を出して激しく燃える、実用金属の中でも特に軽い2族元素。" },
      { type: "usage", text: "植物の葉緑素の中心金属であり、豆腐のにがりやカメラ・ノートPCの軽量ボディ合金に使われる。" },
      { type: "origin", text: "ギリシャの古代地域「マグネシア」で産出した鉱物に由来し、デービーが電気分解で単離した。" },
    ],
  },
  {
    number: 13, symbol: "Al", name: "アルミニウム", kana: "アルミニウム", en: "Aluminum",
    aliases: ["アルミ", "アルミニュウム"], period: 3, group: 13, category: "post-transition", state: "solid", weight: "26.982", major: true,
    clues: [
      { type: "property", text: "表面に緻密な酸化被膜をつくってさびにくく、酸にも強塩基にも溶ける両性元素の代表例。" },
      { type: "usage", text: "地殻中に最も多く存在する金属で、一円硬貨や飲料缶、窓枠サッシ、航空機の機体に使われる。" },
      { type: "origin", text: "ミョウバン（ラテン語でアルメン）に由来し、かつては金より高価だったが電解法（ホール・エルー法）で普及した。" },
    ],
  },
  {
    number: 14, symbol: "Si", name: "ケイ素", kana: "ケイソ", en: "Silicon",
    aliases: ["シリコン", "珪素"], period: 3, group: 14, category: "metalloid", state: "solid", weight: "28.085", major: true,
    clues: [
      { type: "property", text: "金属光沢をもつ灰黒色の結晶で、温度や不純物によって電気の流れ方を制御できる代表的な半導体元素。" },
      { type: "usage", text: "地殻中で酸素に次いで多く、砂・水晶・ガラスの主成分であり、CPUチップや太陽電池の基盤となる。" },
      { type: "origin", text: "ラテン語の「火打石（シレクス）」に由来し、米カリフォルニアのハイテク産業地域の愛称にもなった。" },
    ],
  },
  {
    number: 15, symbol: "P", name: "リン", kana: "リン", en: "Phosphorus",
    aliases: ["燐"], period: 3, group: 15, category: "nonmetal", state: "solid", weight: "30.974", major: true,
    clues: [
      { type: "property", text: "自然発火しやすい黄色（白色）と安全な赤色の同素体をもつ非金属。暗所でほのかに発光する性質がある。" },
      { type: "usage", text: "マッチ箱の側薬や肥料の三大要素の一つであり、骨や歯、DNA、エネルギー通貨ATPの構成要素。" },
      { type: "origin", text: "錬金術師ブラントが大量の尿を煮詰めて偶然発見し、ギリシャ語の「光を運ぶもの」から命名された。" },
    ],
  },
  {
    number: 16, symbol: "S", name: "硫黄", kana: "イオウ", en: "Sulfur",
    aliases: ["ユオウ", "サルファー"], period: 3, group: 16, category: "nonmetal", state: "solid", weight: "32.06", major: true,
    clues: [
      { type: "property", text: "斜方・単斜・ゴム状の同素体をもつ黄色の非金属。燃やすと青い炎を上げて刺激臭の気体を出す。" },
      { type: "usage", text: "火山地帯や温泉付近に産出し、硫酸の原料、タイヤ用ゴムの加硫、黒色火薬の成分として利用される。" },
      { type: "origin", text: "古代文明の時代から「燃える石」として知られ、ラヴォアジエによって化合物ではなく元素であることが証明された。" },
    ],
  },
  {
    number: 17, symbol: "Cl", name: "塩素", kana: "エンソ", en: "Chlorine",
    aliases: [], period: 3, group: 17, category: "halogen", state: "gas", weight: "35.45", major: true,
    clues: [
      { type: "property", text: "強い酸化力・殺菌力・漂白作用をもつ、空気より重い刺激臭のある黄緑色のハロゲン気体。" },
      { type: "usage", text: "水道水やプールの消毒、漂白剤、食塩の構成成分、塩化ビニル樹脂の原料として広く使われる。" },
      { type: "origin", text: "シェーレが発見し、デービーがギリシャ語の「黄緑色（クロロス）」にちなんで命名した。" },
    ],
  },
  {
    number: 18, symbol: "Ar", name: "アルゴン", kana: "アルゴン", en: "Argon",
    aliases: [], period: 3, group: 18, category: "noble-gas", state: "gas", weight: "39.948", major: true,
    clues: [
      { type: "property", text: "地球の大気の約0.93%を占めて空気中で3番目に多い、極めて反応しにくい無色・無臭の貴ガス。" },
      { type: "usage", text: "白熱電球や複層ガラスの封入ガス、金属を酸化させずに溶接するためのシールドガスに広く使われる。" },
      { type: "origin", text: "レイリーとラムゼーが空気から発見し、何とも反応しないことからギリシャ語の「怠け者」にちなんで命名した。" },
    ],
  },
  {
    number: 19, symbol: "K", name: "カリウム", kana: "カリウム", en: "Potassium",
    aliases: ["ポタシウム"], period: 4, group: 1, category: "alkali-metal", state: "solid", weight: "39.098", major: true,
    clues: [
      { type: "property", text: "水に入れると激しく反応して発火するほど反応性が高いアルカリ金属。炎色反応で赤紫色を示す。" },
      { type: "usage", text: "バナナや野菜に多く含まれて血圧調整に働き、植物肥料の三大要素の一つとしても重要。" },
      { type: "origin", text: "植物の灰を煮出した「カリ（アラビア語由来）」から名付けられ、英語名は鍋の灰（ポットアッシュ）に由来する。" },
    ],
  },
  {
    number: 20, symbol: "Ca", name: "カルシウム", kana: "カルシウム", en: "Calcium",
    aliases: [], period: 4, group: 2, category: "alkaline-earth", state: "solid", weight: "40.078", major: true,
    clues: [
      { type: "property", text: "炎色反応で橙赤色を示し、単体は常温の水と穏やかに反応して気体を発生するアルカリ土類金属。" },
      { type: "usage", text: "人間の骨や歯、貝殻、石灰岩、チョーク、セメント、石膏の主成分として身近にあふれている。" },
      { type: "origin", text: "ラテン語の「石灰（カルクス）」にちなんで名付けられ、1808年にデービーが電気分解で単離した。" },
    ],
  },
  {
    number: 21, symbol: "Sc", name: "スカンジウム", kana: "スカンジウム", en: "Scandium",
    aliases: [], period: 4, group: 3, category: "transition-metal", state: "solid", weight: "44.956", major: false,
    clues: [
      { type: "property", text: "周期表で最初に登場する遷移金属で、アルミに近い軽さをもちながら融点が1500℃以上と高い。" },
      { type: "usage", text: "アルミ合金に少量加えると強度と耐熱性が飛躍的に高まり、航空機部品や金属バット、高輝度ランプに使われる。" },
      { type: "origin", text: "メンデレーエフが「エカホウ素」として予言し、発見地の北欧半島にちなんでニルソンが命名した。" },
    ],
  },
  {
    number: 22, symbol: "Ti", name: "チタン", kana: "チタン", en: "Titanium",
    aliases: ["チタニウム"], period: 4, group: 4, category: "transition-metal", state: "solid", weight: "47.867", major: true,
    clues: [
      { type: "property", text: "鉄の約半分の軽さでありながら高い強度と耐熱性をもち、海水にもほとんどさびない遷移金属。" },
      { type: "usage", text: "眼鏡フレームや人工関節、航空機の機体に使われ、酸化物は光触媒や日焼け止め、白色顔料になる。" },
      { type: "origin", text: "ギリシャ神話の巨神族（タイタン）にちなんでクラプロートによって命名された。" },
    ],
  },
  {
    number: 23, symbol: "V", name: "バナジウム", kana: "バナジウム", en: "Vanadium",
    aliases: [], period: 4, group: 5, category: "transition-metal", state: "solid", weight: "50.942", major: false,
    clues: [
      { type: "property", text: "水溶液中で酸化数が変わると紫・青・緑・黄と鮮やかな色に変化する硬い遷移金属。" },
      { type: "usage", text: "鋼に加えると靭性が増すため高級スパナなどの工具や大型蓄電池に使われ、富士山の天然水にも微量含まれる。" },
      { type: "origin", text: "化合物の美しい色彩から、北欧神話の美の女神「ヴァナディース（フレイヤ）」にちなんで名付けられた。" },
    ],
  },
  {
    number: 24, symbol: "Cr", name: "クロム", kana: "クロム", en: "Chromium",
    aliases: ["クロミウム"], period: 4, group: 6, category: "transition-metal", state: "solid", weight: "51.996", major: true,
    clues: [
      { type: "property", text: "金属の中でトップクラスの硬さと耐食性をもち、化合物が赤・黄・緑など多彩な色を示す遷移金属。" },
      { type: "usage", text: "ステンレス鋼をさびにくくする主要添加元素であり、鏡面めっきやルビー・エメラルドの発色原因にもなる。" },
      { type: "origin", text: "鮮やかな化合物を多くつくることから、ギリシャ語の「色（クローマ）」にちなんで命名された。" },
    ],
  },
  {
    number: 25, symbol: "Mn", name: "マンガン", kana: "マンガン", en: "Manganese",
    aliases: [], period: 4, group: 7, category: "transition-metal", state: "solid", weight: "54.938", major: true,
    clues: [
      { type: "property", text: "酸化数が+2から+7まで幅広く変化し、赤紫色のオキソ酸塩水溶液は強力な酸化剤として滴定実験に頻出する。" },
      { type: "usage", text: "乾電池の正極材料や過酸化水素水から酸素を発生させる黒色触媒、鋼の脱酸・強化材として広く使われる。" },
      { type: "origin", text: "古くからガラスの脱色に使われた黒色鉱石（軟鉱）に由来し、シェーレの示唆を受けてガーンが単離した。" },
    ],
  },
  {
    number: 26, symbol: "Fe", name: "鉄", kana: "テツ", en: "Iron",
    aliases: ["アイアン"], period: 4, group: 8, category: "transition-metal", state: "solid", weight: "55.845", major: true,
    clues: [
      { type: "property", text: "磁石に強く引きつけられる強磁性をもち、湿った空気中では赤さびを生じる最も身近な遷移金属。" },
      { type: "usage", text: "地球の中心核の主成分であり、鋼として建築や橋梁を支えるほか、赤血球のヘモグロビンで酸素を運ぶ。" },
      { type: "origin", text: "ラテン語の「フェルム」が元素記号の由来となり、人類史では青銅器時代に続く文明の時代名にもなった。" },
    ],
  },
  {
    number: 27, symbol: "Co", name: "コバルト", kana: "コバルト", en: "Cobalt",
    aliases: [], period: 4, group: 9, category: "transition-metal", state: "solid", weight: "58.933", major: true,
    clues: [
      { type: "property", text: "高温でも磁力を保ちやすい強磁性の遷移金属。塩化物は乾燥時に青、湿ると桃色に変わる性質をもつ。" },
      { type: "usage", text: "鮮やかな深青色の顔料・ガラス着色剤、リチウムイオン電池の正極材料、ビタミンB12の中心金属として重要。" },
      { type: "origin", text: "製錬時に有害ガスを出して鉱夫を悩ませたため、ドイツの伝承の妖精「コボルト」にちなんで名付けられた。" },
    ],
  },
  {
    number: 28, symbol: "Ni", name: "ニッケル", kana: "ニッケル", en: "Nickel",
    aliases: [], period: 4, group: 10, category: "transition-metal", state: "solid", weight: "58.693", major: true,
    clues: [
      { type: "property", text: "さびにくく粘り強い銀白色の強磁性遷移金属。有機化合物への水素付加反応の触媒としても優秀。" },
      { type: "usage", text: "五十円・百円硬貨（白銅）、ステンレス鋼、電熱線のニクロム線、充電池の電極に幅広く使われる。" },
      { type: "origin", text: "銅鉱石に似ているのに銅が取れなかったため、ドイツの鉱山に棲む「悪魔の銅」を意味する悪霊の名に由来する。" },
    ],
  },
  {
    number: 29, symbol: "Cu", name: "銅", kana: "ドウ", en: "Copper",
    aliases: ["カッパー"], period: 4, group: 11, category: "transition-metal", state: "solid", weight: "63.546", major: true,
    clues: [
      { type: "property", text: "赤みを帯びた光沢をもち、銀に次ぐ高い電気伝導率をもつ金属。炎色反応で青緑色を示し、長年で緑青を生じる。" },
      { type: "usage", text: "電線やモーターコイル、十円硬貨の主成分であり、ブロンズや真鍮などの歴史的な合金材料としても欠かせない。" },
      { type: "origin", text: "古代ローマ時代に一大産地だった地中海の「キプロス島」にちなんだラテン語が記号と英語名の語源となった。" },
    ],
  },
  {
    number: 30, symbol: "Zn", name: "亜鉛", kana: "アエン", en: "Zinc",
    aliases: ["ジンク"], period: 4, group: 12, category: "transition-metal", state: "solid", weight: "65.38", major: true,
    clues: [
      { type: "property", text: "青白色の金属で、酸にも強塩基にも溶ける両性元素。鉄よりイオン化傾向が大きく、さび止めの犠牲防食に働く。" },
      { type: "usage", text: "トタン板のめっきや真鍮（五円硬貨）、乾電池の負極に使われ、牡蠣に豊富で人の味覚維持に必須のミネラル。" },
      { type: "origin", text: "ドイツ語の「突起（ツィンケ）」が語源とされ、インドや中国では欧州より数百年早く精錬技術が確立していた。" },
    ],
  },
  {
    number: 31, symbol: "Ga", name: "ガリウム", kana: "ガリウム", en: "Gallium",
    aliases: [], period: 4, group: 13, category: "post-transition", state: "solid", weight: "69.723", major: true,
    clues: [
      { type: "property", text: "融点が約30℃と極めて低く、手のひらの体温だけでドロリと溶ける銀白色の金属。" },
      { type: "usage", text: "窒化物やヒ化物が青色LED、レーザーダイオード、高速通信用半導体の材料として現代技術を支える。" },
      { type: "origin", text: "メンデレーエフが「エカアルミニウム」と予言し、発見者ボアボードランが祖国フランスの古名「ガリア」から命名した。" },
    ],
  },
  {
    number: 32, symbol: "Ge", name: "ゲルマニウム", kana: "ゲルマニウム", en: "Germanium",
    aliases: [], period: 4, group: 14, category: "metalloid", state: "solid", weight: "72.630", major: true,
    clues: [
      { type: "property", text: "銀白色の金属光沢をもちながら脆く、赤外線をよく透過する14族の代表的な半金属（半導体）。" },
      { type: "usage", text: "初期のトランジスタやラジオ検波器で半導体時代を切り開き、現在は赤外線レンズや光ファイバーに使われる。" },
      { type: "origin", text: "メンデレーエフの「エカケイ素」の予言と性質が驚くほど一致し、発見者ウィンクラーが祖国ドイツにちなんで命名した。" },
    ],
  },
  {
    number: 33, symbol: "As", name: "ヒ素", kana: "ヒソ", en: "Arsenic",
    aliases: ["砒素"], period: 4, group: 15, category: "metalloid", state: "solid", weight: "74.922", major: true,
    clues: [
      { type: "property", text: "灰色・黄色・黒色の同素体をもち、常圧で加熱すると液体を経ずに昇華する強い毒性をもつ半金属。" },
      { type: "usage", text: "化合物半導体として高速通信素子やLEDに使われる一方、酸化物は特定の白血病の治療薬としても利用される。" },
      { type: "origin", text: "古代から顔料や毒物として歴史上の事件にたびたび登場し、ギリシャ語の「雄黄（アルセニコン）」が英語名の語源。" },
    ],
  },
  {
    number: 34, symbol: "Se", name: "セレン", kana: "セレン", en: "Selenium",
    aliases: ["セレニウム"], period: 4, group: 16, category: "nonmetal", state: "solid", weight: "78.971", major: false,
    clues: [
      { type: "property", text: "光が当たると電気伝導率が大きく上昇する「光導電性」をもつ16族の非金属。" },
      { type: "usage", text: "コピー機の感光体や露出計、赤いガラスの着色剤に使われ、人体にも微量の抗酸化酵素の材料として必要。" },
      { type: "origin", text: "地球を意味するテルルに性質が似ていたため、発見者ベルセリウスがギリシャ神話の月の女神「セレネ」から命名した。" },
    ],
  },
  {
    number: 35, symbol: "Br", name: "臭素", kana: "シュウソ", en: "Bromine",
    aliases: ["ブロミン"], period: 4, group: 17, category: "halogen", state: "liquid", weight: "79.904", major: true,
    clues: [
      { type: "property", text: "非金属の中で唯一、常温常圧で液体として存在する揮発性の高い赤褐色のハロゲン元素。" },
      { type: "usage", text: "プラスチックの難燃剤や写真フィルムの銀塩感光材、有機合成試薬として幅広く利用されている。" },
      { type: "origin", text: "極めて強烈な刺激臭を放つことから、ギリシャ語の「悪臭（ブロモス）」にちなんで命名された。" },
    ],
  },
  {
    number: 36, symbol: "Kr", name: "クリプトン", kana: "クリプトン", en: "Krypton",
    aliases: [], period: 4, group: 18, category: "noble-gas", state: "gas", weight: "83.798", major: true,
    clues: [
      { type: "property", text: "大気中にわずか約1ppmしか含まれない重い貴ガスで、放電すると非常に明るく白い光を放つ。" },
      { type: "usage", text: "小型で明るいミニ電球やカメラのストロボ、半導体露光用エキシマレーザーの封入ガスに使われる。" },
      { type: "origin", text: "ラムゼーとトラバースが液体空気から発見し、ギリシャ語の「隠されたもの」から命名。旧1mの定義にも使われた。" },
    ],
  },
  {
    number: 37, symbol: "Rb", name: "ルビジウム", kana: "ルビジウム", en: "Rubidium",
    aliases: [], period: 5, group: 1, category: "alkali-metal", state: "solid", weight: "85.468", major: false,
    clues: [
      { type: "property", text: "融点が約39℃と低く、空気中で自然発火し水と爆発的に反応する極めて反応性の高いアルカリ金属。" },
      { type: "usage", text: "通信基地局やGPS向けの小型高精度原子時計や、極低温のボース・アインシュタイン凝縮の実験に活躍する。" },
      { type: "origin", text: "ブンゼンとキルヒホッフが分光分析で発見し、スペクトル線の深い赤色（ラテン語のルビドゥス）から命名した。" },
    ],
  },
  {
    number: 38, symbol: "Sr", name: "ストロンチウム", kana: "ストロンチウム", en: "Strontium",
    aliases: [], period: 5, group: 2, category: "alkaline-earth", state: "solid", weight: "87.62", major: true,
    clues: [
      { type: "property", text: "炎色反応でひときわ鮮やかな深紅色を示す、カルシウムより反応性が高いアルカリ土類金属。" },
      { type: "usage", text: "打ち上げ花火の赤い星や発煙筒に使われるほか、宇宙年齢でも1秒狂わない光格子時計の原子として注目される。" },
      { type: "origin", text: "鉱石が見つかったスコットランドの村「ストロンチアン」にちなんで名付けられた。" },
    ],
  },
  {
    number: 39, symbol: "Y", name: "イットリウム", kana: "イットリウム", en: "Yttrium",
    aliases: [], period: 5, group: 3, category: "transition-metal", state: "solid", weight: "88.906", major: false,
    clues: [
      { type: "property", text: "ランタノイドと極めてよく似た性質をもち、レアアース（希土類）の代表格とされる3族の遷移金属。" },
      { type: "usage", text: "YAGレーザーの結晶、高温超伝導体（YBCO）、白色LEDの蛍光体やジルコニアセラミックスの安定化剤に不可欠。" },
      { type: "origin", text: "スウェーデンの鉱山村「イッテルビー」にちなんで名付けられた4つの元素のうち最初に発見された元素。" },
    ],
  },
  {
    number: 40, symbol: "Zr", name: "ジルコニウム", kana: "ジルコニウム", en: "Zirconium",
    aliases: [], period: 5, group: 4, category: "transition-metal", state: "solid", weight: "91.224", major: false,
    clues: [
      { type: "property", text: "耐食性と耐熱性が極めて高く、熱中性子をほとんど吸収しない性質をもつ第5周期4族の遷移金属。" },
      { type: "usage", text: "模造ダイヤ（キュービックジルコニア）やセラミック包丁、歯科クラウン、原子力発電の燃料被覆管に使われる。" },
      { type: "origin", text: "古代から宝石として知られた鉱物「ジルコン（ペルシャ語の金色に由来）」からクラプロートが発見した。" },
    ],
  },
  {
    number: 41, symbol: "Nb", name: "ニオブ", kana: "ニオブ", en: "Niobium",
    aliases: ["ニオビウム"], period: 5, group: 5, category: "transition-metal", state: "solid", weight: "92.906", major: false,
    clues: [
      { type: "property", text: "単体元素の中で超伝導転移温度が最も高く（約9.2K）、タンタルと化学的性質が酷似する遷移金属。" },
      { type: "usage", text: "チタンとの合金がMRIやリニアモーターカーの超伝導磁石コイル、高張力鋼板の添加剤として大活躍する。" },
      { type: "origin", text: "タンタルと双子のように似ているため、ギリシャ神話のタンタロスの娘「ニオベ」にちなんで命名された。" },
    ],
  },
  {
    number: 42, symbol: "Mo", name: "モリブデン", kana: "モリブデン", en: "Molybdenum",
    aliases: [], period: 5, group: 6, category: "transition-metal", state: "solid", weight: "95.95", major: false,
    clues: [
      { type: "property", text: "融点が約2623℃と全元素でも有数の高さを誇り、高温でも強度を保つ銀白色の遷移金属。" },
      { type: "usage", text: "耐熱特殊鋼の強化やエンジンの固体潤滑剤（二硫化物）に使われ、植物の窒素固定酵素の働きにも不可欠。" },
      { type: "origin", text: "黒鉛や鉛鉱石と見分けがつかなかったことから、ギリシャ語の「鉛（モリブドス）」にちなんで名付けられた。" },
    ],
  },
  {
    number: 43, symbol: "Tc", name: "テクネチウム", kana: "テクネチウム", en: "Technetium",
    aliases: [], period: 5, group: 7, category: "transition-metal", state: "solid", weight: "[98]", major: false,
    clues: [
      { type: "property", text: "すべての同位体が放射能をもつ最も軽い元素で、自然界にはほとんど存在しない7族の遷移金属。" },
      { type: "usage", text: "準安定同位体がγ線を放出しやすいため、病院の核医学画像診断（シンチグラフィ）で最も広く利用される。" },
      { type: "origin", text: "1937年に人類が初めて人工合成に成功した元素であり、ギリシャ語の「人工（テクネトス）」から命名された。" },
    ],
  },
  {
    number: 44, symbol: "Ru", name: "ルテニウム", kana: "ルテニウム", en: "Ruthenium",
    aliases: [], period: 5, group: 8, category: "transition-metal", state: "solid", weight: "101.07", major: false,
    clues: [
      { type: "property", text: "硬くて脆く、常温では王水にもほとんど溶けない耐食性抜群の白金族貴金属。" },
      { type: "usage", text: "ハードディスクの高密度磁性膜や、ノーベル化学賞を受賞した有機合成メタセシス触媒の核心に使われる。" },
      { type: "origin", text: "ロシアの化学者クラウスがウラル山脈の鉱石から発見し、ロシアのラテン古名「ルテニア」にちなんで命名した。" },
    ],
  },
  {
    number: 45, symbol: "Rh", name: "ロジウム", kana: "ロジウム", en: "Rhodium",
    aliases: [], period: 5, group: 9, category: "transition-metal", state: "solid", weight: "102.91", major: false,
    clues: [
      { type: "property", text: "極めて高い光反射率と耐食性をもち、酸にもほとんど侵されない非常に高価な白金族貴金属。" },
      { type: "usage", text: "自動車の排ガスに含まれる窒素酸化物を浄化する三元触媒や、高級アクセサリーの変色防止めっきに欠かせない。" },
      { type: "origin", text: "塩酸に溶かした塩が美しいバラ色を示すことから、発見者ウラストンがギリシャ語の「バラ（ロドン）」から命名した。" },
    ],
  },
  {
    number: 46, symbol: "Pd", name: "パラジウム", kana: "パラジウム", en: "Palladium",
    aliases: [], period: 5, group: 10, category: "transition-metal", state: "solid", weight: "106.42", major: false,
    clues: [
      { type: "property", text: "自身の体積の約900倍もの水素を吸蔵・透過できる特異な性質をもつ銀白色の白金族貴金属。" },
      { type: "usage", text: "歯科の銀歯合金、自動車の排ガス浄化触媒、鈴木・宮浦カップリングなど有機合成触媒として大活躍する。" },
      { type: "origin", text: "発見の前年に見つかった小惑星「パラス（知恵の女神アテナの別名）」にちなんでウラストンが命名した。" },
    ],
  },
  {
    number: 47, symbol: "Ag", name: "銀", kana: "ギン", en: "Silver",
    aliases: ["シルバー"], period: 5, group: 11, category: "transition-metal", state: "solid", weight: "107.87", major: true,
    clues: [
      { type: "property", text: "すべての金属の中で電気伝導率・熱伝導率・可視光の反射率が最も高い白く輝く貴金属。" },
      { type: "usage", text: "強い抗菌作用をもち、鏡の反射膜、電子回路の接点、抗菌スプレー、写真フィルムの感光材に利用される。" },
      { type: "origin", text: "ラテン語の「輝く白（アルゲントゥム）」が元素記号の語源であり、南米アルゼンチンの国名とも同じ由来をもつ。" },
    ],
  },
  {
    number: 48, symbol: "Cd", name: "カドミウム", kana: "カドミウム", en: "Cadmium",
    aliases: [], period: 5, group: 12, category: "transition-metal", state: "solid", weight: "112.41", major: true,
    clues: [
      { type: "property", text: "軟らかく低融点で、中性子吸収能力に優れる銀白色の重金属。人体に蓄積すると強い毒性を示す。" },
      { type: "usage", text: "かつて充電池（ニカド電池）や鮮やかな黄色・赤色顔料に使われたが、イタイイタイ病の原因として厳しく規制される。" },
      { type: "origin", text: "ギリシャ神話のテーバイ建国者カドモスに由来する亜鉛鉱石「カドミア」からシュトロマイヤーが発見した。" },
    ],
  },
  {
    number: 49, symbol: "In", name: "インジウム", kana: "インジウム", en: "Indium",
    aliases: [], period: 5, group: 13, category: "post-transition", state: "solid", weight: "114.82", major: false,
    clues: [
      { type: "property", text: "爪で傷がつくほど軟らかく、棒を曲げると結晶のずれによる「鳴き」と呼ばれる独特の音がする銀白色の金属。" },
      { type: "usage", text: "スズとの酸化物（ITO）が透明導電膜になるため、スマホのタッチパネルや液晶ディスプレイに欠かせない。" },
      { type: "origin", text: "分光分析で鮮やかな藍色（インディゴ）の輝線が観測されたことから、ライヒとリヒターによって命名された。" },
    ],
  },
  {
    number: 50, symbol: "Sn", name: "スズ", kana: "スズ", en: "Tin",
    aliases: ["錫", "すず"], period: 5, group: 14, category: "post-transition", state: "solid", weight: "118.71", major: true,
    clues: [
      { type: "property", text: "融点が約232℃と低くさびにくい軟らかい金属。極低温に長く置くと灰色粉末に崩れる「ペスト」現象を起こす。" },
      { type: "usage", text: "銅と混ぜて青銅、鉄にめっきしてブリキ缶、電子基板をつなぐハンダの主成分として広く利用される。" },
      { type: "origin", text: "古代メソポタミアから青銅器の原料として交易され、ラテン語の「スタンヌム」が元素記号の由来となった。" },
    ],
  },
  {
    number: 51, symbol: "Sb", name: "アンチモン", kana: "アンチモン", en: "Antimony",
    aliases: ["スチビウム"], period: 5, group: 15, category: "metalloid", state: "solid", weight: "121.76", major: false,
    clues: [
      { type: "property", text: "液体から固体に凝固するときに体積がわずかに膨張する珍しい性質をもつ、銀白色で脆い15族の半金属。" },
      { type: "usage", text: "くっきり鋳造できるため活版印刷の活字合金に使われ、現代ではプラスチックの難燃助剤やバッテリー電極に利用される。" },
      { type: "origin", text: "古代エジプトで目元の化粧墨（コール）に使われた鉱物のラテン名「スチビウム」が元素記号の語源となった。" },
    ],
  },
  {
    number: 52, symbol: "Te", name: "テルル", kana: "テルル", en: "Tellurium",
    aliases: [], period: 5, group: 16, category: "metalloid", state: "solid", weight: "127.60", major: false,
    clues: [
      { type: "property", text: "熱を電気に変える熱電性能に優れる銀白色の半金属。ごく微量でも体に入るとニンニクのような強烈な口臭が続く。" },
      { type: "usage", text: "書き換え可能DVDの相変化記録膜、薄膜太陽電池（CdTe）、ペルチェ冷却素子の材料として利用される。" },
      { type: "origin", text: "1798年にクラプロートがラテン語の「地球（テルス）」にちなんで命名した。" },
    ],
  },
  {
    number: 53, symbol: "I", name: "ヨウ素", kana: "ヨウソ", en: "Iodine",
    aliases: ["ヨード", "沃素"], period: 5, group: 17, category: "halogen", state: "solid", weight: "126.90", major: true,
    clues: [
      { type: "property", text: "常温で黒紫色の固体で、加熱すると紫色の気体に昇華するハロゲン。デンプンと反応して青紫色に呈色する。" },
      { type: "usage", text: "うがい薬や消毒液、甲状腺ホルモンの材料として重要で、昆布などの海藻に豊富に含まれる。日本は世界有数の産出国。" },
      { type: "origin", text: "ナポレオン戦争中に海藻灰から火薬原料をつくる過程でクルトワが発見し、ギリシャ語の「スミレ色」から命名された。" },
    ],
  },
  {
    number: 54, symbol: "Xe", name: "キセノン", kana: "キセノン", en: "Xenon",
    aliases: ["ゼノン"], period: 5, group: 18, category: "noble-gas", state: "gas", weight: "131.29", major: true,
    clues: [
      { type: "property", text: "安定な貴ガスの中で最も重く、1962年に世界で初めて貴ガス化合物の合成に成功したことで化学の常識を覆した。" },
      { type: "usage", text: "小惑星探査機「はやぶさ」のイオンエンジン推進剤や、明るい自動車用HIDヘッドライト・映画館映写灯に使われる。" },
      { type: "origin", text: "ラムゼーとトラバースが液体空気の残りから発見し、ギリシャ語の「見知らぬもの（クセノス）」から命名した。" },
    ],
  },
  {
    number: 55, symbol: "Cs", name: "セシウム", kana: "セシウム", en: "Cesium",
    aliases: ["セシュウム"], period: 6, group: 1, category: "alkali-metal", state: "solid", weight: "132.91", major: true,
    clues: [
      { type: "property", text: "淡い金色を帯び、融点が約28.5℃と常温付近で溶けるアルカリ金属。水と触れると爆発的に反応する。" },
      { type: "usage", text: "原子の極めて規則的な振動数が国際単位系の「1秒」の定義に採用され、超高精度な原子時計の基準となっている。" },
      { type: "origin", text: "ブンゼンとキルヒホッフが鉱泉水の分光分析で発見し、空色の輝線（ラテン語の「空青」）にちなんで命名した。" },
    ],
  },
  {
    number: 56, symbol: "Ba", name: "バリウム", kana: "バリウム", en: "Barium",
    aliases: [], period: 6, group: 2, category: "alkaline-earth", state: "solid", weight: "137.33", major: true,
    clues: [
      { type: "property", text: "炎色反応で鮮やかな黄緑色を示す重いアルカリ土類金属。硫酸塩は水にも酸にもほとんど溶けずX線を遮る。" },
      { type: "usage", text: "健康診断の胃のX線検査で飲む白い造影剤や、打ち上げ花火の緑色の発色剤として広く使われる。" },
      { type: "origin", text: "鉱石の重晶石が異常に重かったことから、ギリシャ語の「重い（バリュス）」にちなんでデービーが命名した。" },
    ],
  },
  {
    number: 57, symbol: "La", name: "ランタン", kana: "ランタン", en: "Lanthanum",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "138.91", major: false,
    clues: [
      { type: "property", text: "ナイフで切れるほど軟らかく、空気中で速やかに酸化する希土類元素グループの先頭金属。" },
      { type: "usage", text: "カメラの高級光学レンズの屈折率を高めるガラス材料や、ハイブリッド車用ニッケル水素電池の電極合金に使われる。" },
      { type: "origin", text: "セリウム鉱石の中に長年隠れていたことから、モサンデルがギリシャ語の「隠れている」にちなんで命名した。" },
    ],
  },
  {
    number: 58, symbol: "Ce", name: "セリウム", kana: "セリウム", en: "Cerium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "140.12", major: false,
    clues: [
      { type: "property", text: "ランタノイドの中で地殻に最も多く存在し、金属片をこすり合わせると簡単に強い火花を散らすレアアース。" },
      { type: "usage", text: "使い捨てライターの発火石、ガラスや半導体ウエハーの精密研磨剤、自動車の排ガス浄化助触媒に不可欠。" },
      { type: "origin", text: "発見の2年前に見つかった準惑星「ケレス」にちなんで、ベルセリウスらが命名した。" },
    ],
  },
  {
    number: 59, symbol: "Pr", name: "プラセオジム", kana: "プラセオジム", en: "Praseodymium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "140.91", major: false,
    clues: [
      { type: "property", text: "イオンが鮮やかな黄緑色を示し、ガラスに混ぜると特定の黄色光だけを強く吸収する特性をもつランタノイド。" },
      { type: "usage", text: "ガラス吹き職人の防眩ゴーグル、航空機エンジンの高強度マグネシウム合金、強力磁石の添加剤に利用される。" },
      { type: "origin", text: "「ジジミウム」と呼ばれた混合物から分離され、ギリシャ語の「ネギの緑」と「双子」を合わせて命名された。" },
    ],
  },
  {
    number: 60, symbol: "Nd", name: "ネオジム", kana: "ネオジム", en: "Neodymium",
    aliases: ["ネオジウム"], period: 6, group: null, category: "lanthanide", state: "solid", weight: "144.24", major: true,
    clues: [
      { type: "property", text: "鉄・ホウ素と組み合わせることで、現存する永久磁石の中で最強クラスの磁力を生み出すランタノイド。" },
      { type: "usage", text: "電気自動車の駆動モーター、風力発電機、イヤホン、ハードディスク、固体レーザーに欠かせない。" },
      { type: "origin", text: "ヴェルズバッハが混合物から分離し、ギリシャ語の「新しい（ネオス）」と「双子（ディディモス）」から名付けた。" },
    ],
  },
  {
    number: 61, symbol: "Pm", name: "プロメチウム", kana: "プロメチウム", en: "Promethium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "[145]", major: false,
    clues: [
      { type: "property", text: "ランタノイドの中で唯一、安定同位体が一切存在せずすべて放射性である人工元素。" },
      { type: "usage", text: "β線を出す性質を活かして、かつて腕時計の自発光塗料や宇宙探査機・ペースメーカーの小型原子力電池に使われた。" },
      { type: "origin", text: "核分裂生成物から単離され、ギリシャ神話で人類に火をもたらした巨神にちなんで命名された。" },
    ],
  },
  {
    number: 62, symbol: "Sm", name: "サマリウム", kana: "サマリウム", en: "Samarium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "150.36", major: false,
    clues: [
      { type: "property", text: "コバルトとの合金が300℃以上の高温でも磁力を失いにくい強力な永久磁石になるランタノイド。" },
      { type: "usage", text: "耐熱性が求められる航空宇宙機器・モーターの磁石や、がんの骨転移の痛みを和らげる放射線医薬品に使われる。" },
      { type: "origin", text: "ロシアの鉱山技師サマルスキーにちなむ鉱石から発見され、実在の人物名が間接的に付いた最初の元素とされる。" },
    ],
  },
  {
    number: 63, symbol: "Eu", name: "ユウロピウム", kana: "ユウロピウム", en: "Europium",
    aliases: ["ユーロピウム"], period: 6, group: null, category: "lanthanide", state: "solid", weight: "151.96", major: false,
    clues: [
      { type: "property", text: "ランタノイドの中で最も反応性が高く、紫外線を受けると極めて鮮やかな赤色や青色に発光するレアアース。" },
      { type: "usage", text: "LED照明やディスプレイの赤色蛍光体、ユーロ紙幣の紫外線偽造防止インクに大活躍している。" },
      { type: "origin", text: "フランスの化学者ドマルセーが単離に成功し、「ヨーロッパ大陸」にちなんで名付けた。" },
    ],
  },
  {
    number: 64, symbol: "Gd", name: "ガドリニウム", kana: "ガドリニウム", en: "Gadolinium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "157.25", major: false,
    clues: [
      { type: "property", text: "極めて強い常磁性をもち、すべての安定元素の中で熱中性子の吸収断面積が最大級のランタノイド。" },
      { type: "usage", text: "病院のMRI検査で画像を鮮明にする静脈注射造影剤や、原子炉の制御材、磁気冷凍の実験材料に使われる。" },
      { type: "origin", text: "希土類研究の先駆者であるフィンランドの化学者ヨハン・ガドリンを称えて命名された。" },
    ],
  },
  {
    number: 65, symbol: "Tb", name: "テルビウム", kana: "テルビウム", en: "Terbium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "158.93", major: false,
    clues: [
      { type: "property", text: "磁場をかけると形が伸縮する超磁歪特性を示し、紫外線で鮮やかな緑色に発光する銀灰色のランタノイド。" },
      { type: "usage", text: "蛍光灯やディスプレイの緑色蛍光体、高温用ネオジム磁石の添加剤、水中ソナーの振動子に使われる。" },
      { type: "origin", text: "スウェーデンの鉱山村「イッテルビー」の名前の一部を取って、モサンデルが命名した4元素の一つ。" },
    ],
  },
  {
    number: 66, symbol: "Dy", name: "ジスプロシウム", kana: "ジスプロシウム", en: "Dysprosium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "162.50", major: false,
    clues: [
      { type: "property", text: "極めて大きな磁気感受率をもち、ネオジム磁石に少量加えるだけで高温時の減磁を劇的に防ぐ重希土類。" },
      { type: "usage", text: "ハイブリッド車・EVの駆動モーターや風力発電タービンの性能を左右する希少な戦略資源として重要。" },
      { type: "origin", text: "分離に30回以上の精製を要した苦労から、ボアボードランがギリシャ語の「手に入れにくい」にちなんで命名した。" },
    ],
  },
  {
    number: 67, symbol: "Ho", name: "ホルミウム", kana: "ホルミウム", en: "Holmium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "164.93", major: false,
    clues: [
      { type: "property", text: "自然界に存在するすべての元素の中で最大の磁気モーメント（磁力の強さ）をもつランタノイド。" },
      { type: "usage", text: "超強力磁場を集中させる磁極材料や、尿路結石を砕く泌尿器科・眼科の医療用レーザー結晶に利用される。" },
      { type: "origin", text: "スウェーデンの首都ストックホルムのラテン名「ホルミア」にちなんでクレーベが名付けた。" },
    ],
  },
  {
    number: 68, symbol: "Er", name: "エルビウム", kana: "エルビウム", en: "Erbium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "167.26", major: false,
    clues: [
      { type: "property", text: "イオンが美しい淡いピンク色を示し、光通信波長の赤外線を電気に変換せず直接増幅できるランタノイド。" },
      { type: "usage", text: "大陸間を結ぶ海底光ファイバーケーブルの光増幅器に不可欠で、ピンク色のサングラスや装飾ガラスにも使われる。" },
      { type: "origin", text: "スウェーデンの鉱山村「イッテルビー」に由来する4つの元素の一つとしてモサンデルが命名した。" },
    ],
  },
  {
    number: 69, symbol: "Tm", name: "ツリウム", kana: "ツリウム", en: "Thulium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "168.93", major: false,
    clues: [
      { type: "property", text: "安定同位体をもつランタノイドの中で地殻存在量が最も少ない、極めて希少な銀灰色のレアアース。" },
      { type: "usage", text: "電源不要の携帯型X線装置の線源や、外科手術用の赤外線レーザー結晶、偽造防止の青色蛍光材に使われる。" },
      { type: "origin", text: "古代ギリシャ・ローマで世界の果ての極北の地と呼ばれた伝説の島「トゥーレ」にちなんでクレーベが命名した。" },
    ],
  },
  {
    number: 70, symbol: "Yb", name: "イッテルビウム", kana: "イッテルビウム", en: "Ytterbium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "173.05", major: false,
    clues: [
      { type: "property", text: "強い圧力をかけると電気抵抗が大きく変化する性質をもち、原子時計の基準としても優秀なランタノイド。" },
      { type: "usage", text: "次世代の光格子時計、金属加工用の高出力ファイバーレーザー、地殻の圧力を測る応力センサーに応用される。" },
      { type: "origin", text: "スウェーデンの鉱山村「イッテルビー」の名前をほぼそのまま冠してマリニャックが命名した。" },
    ],
  },
  {
    number: 71, symbol: "Lu", name: "ルテチウム", kana: "ルテチウム", en: "Lutetium",
    aliases: [], period: 6, group: null, category: "lanthanide", state: "solid", weight: "174.97", major: false,
    clues: [
      { type: "property", text: "ランタノイド系列の最後に位置し、同系列の中で最も密度が高く最も硬い重希土類金属。" },
      { type: "usage", text: "がん診断のPET検査装置の検出結晶、石油精製触媒、隕石の年代測定などに利用される非常に高価な元素。" },
      { type: "origin", text: "フランスの化学者ユルバンが分離に成功し、パリの古代ローマ名「ルテティア」にちなんで名付けた。" },
    ],
  },
  {
    number: 72, symbol: "Hf", name: "ハフニウム", kana: "ハフニウム", en: "Hafnium",
    aliases: [], period: 6, group: 4, category: "transition-metal", state: "solid", weight: "178.49", major: false,
    clues: [
      { type: "property", text: "ジルコニウムと化学的性質が酷似する一方、対照的に中性子を極めてよく吸収する高融点の遷移金属。" },
      { type: "usage", text: "最新CPUの微細なゲート絶縁膜（High-k材料）や原子炉の制御棒、プラズマ切断機の電極に使われる。" },
      { type: "origin", text: "コスターとヘヴェシーが発見し、研究地コペンハーゲンのラテン名「ハフニア」にちなんで命名した。" },
    ],
  },
  {
    number: 73, symbol: "Ta", name: "タンタル", kana: "タンタル", en: "Tantalum",
    aliases: ["タンタラム"], period: 6, group: 5, category: "transition-metal", state: "solid", weight: "180.95", major: false,
    clues: [
      { type: "property", text: "融点が3000℃を超え、150℃以下では王水にもほとんど溶けない驚異的な耐食性と生体適合性をもつ遷移金属。" },
      { type: "usage", text: "スマホやPCの小型大容量コンデンサ、体内に埋め込むインプラントや手術器具、化学プラントの配管に使われる。" },
      { type: "origin", text: "酸に浸してもびくともしない様子を、水を飲めない罰を受けたギリシャ神話の王「タンタロス」になぞらえて命名された。" },
    ],
  },
  {
    number: 74, symbol: "W", name: "タングステン", kana: "タングステン", en: "Tungsten",
    aliases: ["ウォルフラム"], period: 6, group: 6, category: "transition-metal", state: "solid", weight: "183.84", major: true,
    clues: [
      { type: "property", text: "すべての金属の中で最も高い融点（約3422℃）をもち、極めて硬く金とほぼ同じ高密度を誇る遷移金属。" },
      { type: "usage", text: "白熱電球のフィラメント、超硬切削工具、ボールペンのペン先球、ダーツのバレルなどに広く利用される。" },
      { type: "origin", text: "スウェーデン語の「重い石」が名前の由来で、元素記号は鉱石の古名「ウォルフラム（狼の泡）」から取られた。" },
    ],
  },
  {
    number: 75, symbol: "Re", name: "レニウム", kana: "レニウム", en: "Rhenium",
    aliases: [], period: 6, group: 7, category: "transition-metal", state: "solid", weight: "186.21", major: false,
    clues: [
      { type: "property", text: "タングステンに次ぐ極めて高い融点（約3186℃）をもち、極めて希少で高温強度に優れたレアメタル。" },
      { type: "usage", text: "ジェットエンジンのタービンブレードの耐熱超合金や、高オクタン価ガソリンをつくる白金との複合触媒に使われる。" },
      { type: "origin", text: "安定同位体をもつ元素の中で最後に発見され（1925年）、ドイツを流れる大河「ライン川」にちなんで命名された。" },
    ],
  },
  {
    number: 76, symbol: "Os", name: "オスミウム", kana: "オスミウム", en: "Osmium",
    aliases: [], period: 6, group: 8, category: "transition-metal", state: "solid", weight: "190.23", major: true,
    clues: [
      { type: "property", text: "自然界に存在するすべての元素の中で最も密度が高い（約22.59 g/cm³）青白い硬質な白金族金属。" },
      { type: "usage", text: "極めて摩耗しにくいため高級万年筆のペン先合金や電子顕微鏡の試料染色剤（四酸化物）として利用される。" },
      { type: "origin", text: "酸化物が強烈な刺激臭を放つことから、発見者テナントがギリシャ語の「におい（オスメ）」にちなんで名付けた。" },
    ],
  },
  {
    number: 77, symbol: "Ir", name: "イリジウム", kana: "イリジウム", en: "Iridium",
    aliases: [], period: 6, group: 9, category: "transition-metal", state: "solid", weight: "192.22", major: true,
    clues: [
      { type: "property", text: "オスミウムに次ぐ超高密度と全金属最強クラスの耐食性をもち、王水でも溶かせない硬い白金族元素。" },
      { type: "usage", text: "自動車の高性能スパークプラグや旧国際メートル原器・キログラム原器の合金、有機ELの燐光材料に使われる。" },
      { type: "origin", text: "ギリシャ神話の虹の女神「イリス」に由来。恐竜絶滅期の地層（K-Pg境界）に高濃度で見つかり巨大隕石説の証拠となった。" },
    ],
  },
  {
    number: 78, symbol: "Pt", name: "白金", kana: "ハッキン", en: "Platinum",
    aliases: ["プラチナ"], period: 6, group: 10, category: "transition-metal", state: "solid", weight: "195.08", major: true,
    clues: [
      { type: "property", text: "酸や熱に極めて強く変色しない美しい銀白色の貴金属。高い触媒活性をもち化学反応を促進する。" },
      { type: "usage", text: "結婚指輪などの宝飾品、自動車の排ガス浄化触媒、燃料電池の電極触媒、抗がん剤（シスプラチン）の原料に不可欠。" },
      { type: "origin", text: "南米で見つかった際にスペイン人が「小さな銀（プラティーナ）」と呼んだことが英語名の語源となった。" },
    ],
  },
  {
    number: 79, symbol: "Au", name: "金", kana: "キン", en: "Gold",
    aliases: ["ゴールド"], period: 6, group: 11, category: "transition-metal", state: "solid", weight: "196.97", major: true,
    clues: [
      { type: "property", text: "展性・延性が極めて高く、光が透けるほど薄い箔に伸ばせる黄色の元素。王水以外の酸にはほとんど溶けない。" },
      { type: "usage", text: "古代から貨幣・装飾品として尊ばれ、現代ではさびない信頼性から半導体配線や宇宙服バイザーに使われる。" },
      { type: "origin", text: "ラテン語の「輝く夜明け（アウルム）」が元素記号の由来であり、数千年にわたり富と価値の象徴となってきた。" },
    ],
  },
  {
    number: 80, symbol: "Hg", name: "水銀", kana: "スイギン", en: "Mercury",
    aliases: ["マーキュリー"], period: 6, group: 12, category: "transition-metal", state: "liquid", weight: "200.59", major: true,
    clues: [
      { type: "property", text: "すべての金属の中で唯一、常温常圧で液体として存在する高密度の重金属。多くの金属を溶かしてアマルガムをつくる。" },
      { type: "usage", text: "かつて体温計や蛍光灯に広く使われたが、有機化合物は水俣病の原因となる強い神経毒をもつため規制が進む。" },
      { type: "origin", text: "素早く転がる性質から英語名はローマ神話の伝令神（水星）に由来し、記号はギリシャ語の「液体の銀」から取られた。" },
    ],
  },
  {
    number: 81, symbol: "Tl", name: "タリウム", kana: "タリウム", en: "Thallium",
    aliases: [], period: 6, group: 13, category: "post-transition", state: "solid", weight: "204.38", major: false,
    clues: [
      { type: "property", text: "ナイフで切れるほど軟らかい青灰色の重金属。カリウムに似たイオン挙動をとり、人体に極めて強い毒性を示す。" },
      { type: "usage", text: "かつて殺鼠剤に使われたほか、現代では赤外線光学結晶や心臓の血流を調べる核医学検査に利用される。" },
      { type: "origin", text: "クルックスが分光分析で鮮やかな新緑色の輝線を発見し、ギリシャ語の「若枝（タロス）」にちなんで命名した。" },
    ],
  },
  {
    number: 82, symbol: "Pb", name: "鉛", kana: "ナマリ", en: "Lead",
    aliases: ["レッド"], period: 6, group: 14, category: "post-transition", state: "solid", weight: "207.2", major: true,
    clues: [
      { type: "property", text: "重くて軟らかく融点が低い金属で、X線やγ線などの放射線を遮蔽する能力に非常に優れる。" },
      { type: "usage", text: "自動車のバッテリー（蓄電池）、病院のX線防護エプロン、ステンドグラスの枠、釣りのおもりなどに使われてきた。" },
      { type: "origin", text: "古代ローマで水道管（プルンブム）に多用されたことが元素記号と英語の配管工（プラマー）の語源になった。" },
    ],
  },
  {
    number: 83, symbol: "Bi", name: "ビスマス", kana: "ビスマス", en: "Bismuth",
    aliases: ["蒼鉛"], period: 6, group: 15, category: "post-transition", state: "solid", weight: "208.98", major: true,
    clues: [
      { type: "property", text: "融かして冷やすと階段状の美しい虹色の骸晶結晶をつくり、極めて強い反磁性を示す重金属。" },
      { type: "usage", text: "重金属としては珍しく毒性が非常に低いため、胃薬・整腸剤や鉛フリーのハンダ、釣りのおもりの代替材に使われる。" },
      { type: "origin", text: "ドイツ語の「白い塊（ヴァイセ・マッセ）」が語源とされ、2003年に宇宙年齢の10億倍以上の超長半減期をもつと判明した。" },
    ],
  },
  {
    number: 84, symbol: "Po", name: "ポロニウム", kana: "ポロニウム", en: "Polonium",
    aliases: [], period: 6, group: 16, category: "post-transition", state: "solid", weight: "[209]", major: true,
    clues: [
      { type: "property", text: "極めて強いα線を放出し、自身の崩壊熱で発熱するほど放射能と毒性が強い第6周期16族の放射性元素。" },
      { type: "usage", text: "工業用の静電気除去ブラシや、かつてソ連の月面探査車ルノホートの保温用熱源として利用された。" },
      { type: "origin", text: "1898年にキュリー夫妻がウラン鉱石から発見し、マリ・キュリーの祖国ポーランドの独立を願って命名した。" },
    ],
  },
  {
    number: 85, symbol: "At", name: "アスタチン", kana: "アスタチン", en: "Astatine",
    aliases: [], period: 6, group: 17, category: "halogen", state: "solid", weight: "[210]", major: false,
    clues: [
      { type: "property", text: "地殻全体でもわずか数十グラム以下しか存在しないと推定される、自然界で最も希少な放射性ハロゲン。" },
      { type: "usage", text: "約7時間の半減期で強力なα線を放出する特性を活かし、次世代のがん標的アイソトープ治療薬として研究が進む。" },
      { type: "origin", text: "1940年に加速器で人工合成され、極めて崩壊しやすいことからギリシャ語の「不安定（アスタトス）」にちなんで名付けられた。" },
    ],
  },
  {
    number: 86, symbol: "Rn", name: "ラドン", kana: "ラドン", en: "Radon",
    aliases: [], period: 6, group: 18, category: "noble-gas", state: "gas", weight: "[222]", major: true,
    clues: [
      { type: "property", text: "常温で空気の約7.5倍もの密度をもつ、無色・無臭で最も重い放射性の貴ガス。" },
      { type: "usage", text: "ウランを含む岩石や土壌から自然に湧き出し、日本の各地にある放射能温泉の成分としても知られている。" },
      { type: "origin", text: "ラジウムの放射性崩壊によって発生する気体（ラジウム・エマネーション）として見つかり、その名に由来して命名された。" },
    ],
  },
  {
    number: 87, symbol: "Fr", name: "フランシウム", kana: "フランシウム", en: "Francium",
    aliases: [], period: 7, group: 1, category: "alkali-metal", state: "solid", weight: "[223]", major: false,
    clues: [
      { type: "property", text: "自然界に存在する最も不安定で重いアルカリ金属。最長半減期でも約22分しかなく、まとまった量を集められない。" },
      { type: "usage", text: "寿命が短すぎるため実用用途はなく、加速器で微量生成して精密な原子構造や基本物理法則の検証実験に使われる。" },
      { type: "origin", text: "1939年にキュリー研究所のマルグリット・ペレーが自然界から最後の元素として発見し、母国フランスにちなんで命名した。" },
    ],
  },
  {
    number: 88, symbol: "Ra", name: "ラジウム", kana: "ラジウム", en: "Radium",
    aliases: [], period: 7, group: 2, category: "alkaline-earth", state: "solid", weight: "[226]", major: true,
    clues: [
      { type: "property", text: "強い放射能により暗闇で青白く発光する銀白色のアルカリ土類金属。水と激しく反応する。" },
      { type: "usage", text: "かつて時計の文字盤の夜光塗料や放射線がん治療、温泉療法に利用され、現在も一部のがん骨転移治療薬に使われる。" },
      { type: "origin", text: "1898年にキュリー夫妻が数トンの鉱石から分離・発見し、ラテン語の「光線（ラディウス）」にちなんで命名した。" },
    ],
  },
  {
    number: 89, symbol: "Ac", name: "アクチニウム", kana: "アクチニウム", en: "Actinium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[227]", major: false,
    clues: [
      { type: "property", text: "強い放射能のため暗所で周囲の空気を青白く輝かせる、第7周期の放射性元素グループの先頭金属。" },
      { type: "usage", text: "中性子源や、がん細胞だけを狙い撃ちする次世代のα線内用療法の医薬品候補として医療分野で注目されている。" },
      { type: "origin", text: "ドビエルヌがウラン鉱石の残留物から発見し、ギリシャ語の「光線（アクティス）」にちなんで命名した。" },
    ],
  },
  {
    number: 90, symbol: "Th", name: "トリウム", kana: "トリウム", en: "Thorium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "232.04", major: false,
    clues: [
      { type: "property", text: "非常に長い半減期（約140億年）をもつ弱放射性のアクチノイドで、地殻にはウランの3倍以上も存在する。" },
      { type: "usage", text: "かつてガスランタンの発光マントルや溶接電極に使われ、次世代の溶融塩原子炉の燃料候補としても研究される。" },
      { type: "origin", text: "1828年にベルセリウスがノルウェーの鉱石から発見し、北欧神話の雷神「トール」にちなんで命名した。" },
    ],
  },
  {
    number: 91, symbol: "Pa", name: "プロトアクチニウム", kana: "プロトアクチニウム", en: "Protactinium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "231.04", major: false,
    clues: [
      { type: "property", text: "強い放射能と毒性をもち、極めて希少な銀白色の放射性アクチノイド金属。" },
      { type: "usage", text: "ウラン鉱石中にごく微量含まれ、同位体比を用いて数万〜数十万年前の海底堆積物や海流の年代測定に利用される。" },
      { type: "origin", text: "α崩壊するとアクチニウムに変化することから、「アクチニウムの親（プロト）」という意味の名が付けられた。" },
    ],
  },
  {
    number: 92, symbol: "U", name: "ウラン", kana: "ウラン", en: "Uranium",
    aliases: ["ウラニウム"], period: 7, group: null, category: "actinide", state: "solid", weight: "238.03", major: true,
    clues: [
      { type: "property", text: "自然界にまとまった量で存在する最も重い高密度の放射性元素。特定同位体は中性子を当てると核分裂連鎖反応を起こす。" },
      { type: "usage", text: "原子力発電の核燃料として広く使われるほか、微量を混ぜたガラスは紫外線で鮮やかな緑色に光る。" },
      { type: "origin", text: "1789年にクラプロートが発見し、その8年前に見つかった新惑星「天王星（ウラヌス）」にちなんで命名した。" },
    ],
  },
  {
    number: 93, symbol: "Np", name: "ネプツニウム", kana: "ネプツニウム", en: "Neptunium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[237]", major: false,
    clues: [
      { type: "property", text: "ウランのすぐ右隣に位置する最初の超ウラン元素で、複数の結晶構造と酸化状態をもつ放射性金属。" },
      { type: "usage", text: "原子炉の使用済み燃料中に副産物として生成され、高エネルギー中性子検出器や深宇宙探査機用熱源の製造原料になる。" },
      { type: "origin", text: "1940年にマクミランとアベルソンが合成に成功し、天王星の次の惑星である「海王星」にちなんで名付けた。" },
    ],
  },
  {
    number: 94, symbol: "Pu", name: "プルトニウム", kana: "プルトニウム", en: "Plutonium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[244]", major: true,
    clues: [
      { type: "property", text: "温度によって6種類もの結晶構造に変化し、崩壊熱で触れると温かく感じるほどの強い放射能をもつ超ウラン金属。" },
      { type: "usage", text: "MOX核燃料のほか、ボイジャーや火星探査車キュリオシティの放射性同位体電池（RTG）の熱源として宇宙で活躍する。" },
      { type: "origin", text: "シーボーグらが1940年に合成し、天王星・海王星の先にある「冥王星（プルート）」にちなんで命名した。" },
    ],
  },
  {
    number: 95, symbol: "Am", name: "アメリシウム", kana: "アメリシウム", en: "Americium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[243]", major: true,
    clues: [
      { type: "property", text: "銀白色の人工放射性アクチノイドで、空気を電離させるα線と低エネルギーのγ線を放出する。" },
      { type: "usage", text: "ごく微量が家庭やビルのイオン化式煙感知器のセンサーや、工業用の厚み測定ゲージとして身近に利用されてきた。" },
      { type: "origin", text: "周期表でユウロピウムの真下に位置することから、対になるように「アメリカ大陸」にちなんで命名された。" },
    ],
  },
  {
    number: 96, symbol: "Cm", name: "キュリウム", kana: "キュリウム", en: "Curium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[247]", major: false,
    clues: [
      { type: "property", text: "強いα線を放出して暗闇で赤く光るほどの崩壊熱を発する、硬く高密度な人工放射性アクチノイド。" },
      { type: "usage", text: "火星探査車に搭載された岩石成分分析装置（APXS）のα線源として、火星の鉱物調査に貢献している。" },
      { type: "origin", text: "放射能研究の先駆者ピエールとマリのキュリー夫妻を称えて、シーボーグらの研究チームが命名した。" },
    ],
  },
  {
    number: 97, symbol: "Bk", name: "バークリウム", kana: "バークリウム", en: "Berkelium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[247]", major: false,
    clues: [
      { type: "property", text: "軟らかく銀白色の人工放射性アクチノイド。極めて少量しか製造できないため、主に基礎科学研究に用いられる。" },
      { type: "usage", text: "テネシンをはじめとする、さらに重い超重元素を加速器で合成する際の貴重なターゲット材料として活躍する。" },
      { type: "origin", text: "数多くの超ウラン元素を生み出した米カリフォルニア大学バークレー校の所在都市にちなんで命名された。" },
    ],
  },
  {
    number: 98, symbol: "Cf", name: "カリホルニウム", kana: "カリホルニウム", en: "Californium",
    aliases: ["カリフォルニウム"], period: 7, group: null, category: "actinide", state: "solid", weight: "[251]", major: false,
    clues: [
      { type: "property", text: "わずか1マイクログラムで毎分約1億7千万個もの中性子を自発核分裂で放出する、極めて強力な人工放射性元素。" },
      { type: "usage", text: "原子炉の起動用中性子源、油田の地層探査、金属内部の非破壊検査装置や手荷物検査の分析源に使われる。" },
      { type: "origin", text: "1950年に発見され、研究拠点のある米国「カリフォルニア州」と大学にちなんで名付けられた。" },
    ],
  },
  {
    number: 99, symbol: "Es", name: "アインスタイニウム", kana: "アインスタイニウム", en: "Einsteinium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[252]", major: true,
    clues: [
      { type: "property", text: "強い放射能で青白く発光し、自身の放射線で結晶構造を壊してしまうほど激しい崩壊を起こす人工アクチノイド。" },
      { type: "usage", text: "年間でマイクログラム単位しか得られず、メンデレビウムなどさらに重い元素の合成ターゲットとして研究に使われる。" },
      { type: "origin", text: "1952年の初の水爆実験の降下物から見つかり、相対性理論の物理学者アルベルト・アインシュタインにちなんで命名された。" },
    ],
  },
  {
    number: 100, symbol: "Fm", name: "フェルミウム", kana: "フェルミウム", en: "Fermium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[257]", major: false,
    clues: [
      { type: "property", text: "原子炉の中性子捕獲反応の連鎖で合成できる事実上最も重い元素で、すべての同位体が短寿命の放射性アクチノイド。" },
      { type: "usage", text: "目に見える量を集めることはできず、加速器や原子炉で生成された極微量原子の化学的・核物理的性質の解明に使われる。" },
      { type: "origin", text: "世界初の原子炉を建設した物理学者エンリコ・フェルミの功績を称えて、水爆実験の分析チームが命名した。" },
    ],
  },
  {
    number: 101, symbol: "Md", name: "メンデレビウム", kana: "メンデレビウム", en: "Mendelevium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[258]", major: true,
    clues: [
      { type: "property", text: "中性子照射では作れず、軽原子核を加速器で衝突させる方法で初めて合成された人工放射性アクチノイド。" },
      { type: "usage", text: "一度にわずか数個〜数十個の原子単位で合成され、水溶液中で+2価と+3価のイオンになる性質が基礎研究で調べられている。" },
      { type: "origin", text: "元素の周期表を考案したロシアの化学者ドミトリ・メンデレーエフの偉業を称えて1955年に命名された。" },
    ],
  },
  {
    number: 102, symbol: "No", name: "ノーベリウム", kana: "ノーベリウム", en: "Nobelium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[259]", major: true,
    clues: [
      { type: "property", text: "多くのアクチノイドと異なり、水溶液中では+3価より+2価のイオン状態の方が安定という特異な性質をもつ人工元素。" },
      { type: "usage", text: "最長半減期が約58分と短く実用用途はないが、重元素の電子配置やイオン化エネルギーを測る重要な研究対象。" },
      { type: "origin", text: "ダイナマイトの発明者で世界最高峰の賞の創設者アルフレッド・ノーベルにちなんで名付けられた。" },
    ],
  },
  {
    number: 103, symbol: "Lr", name: "ローレンシウム", kana: "ローレンシウム", en: "Lawrencium",
    aliases: [], period: 7, group: null, category: "actinide", state: "solid", weight: "[266]", major: false,
    clues: [
      { type: "property", text: "アクチノイド系列の最後を飾る人工放射性元素で、極めて低いイオン化エネルギーをもつことが実験で確かめられた。" },
      { type: "usage", text: "数原子レベルでの気相・液相化学実験により、周期表の3族・fブロック境界の正確な配置を検証する研究に使われる。" },
      { type: "origin", text: "サイクロトロン加速器を発明しノーベル物理学賞を受賞したアーネスト・ローレンスにちなんで命名された。" },
    ],
  },
  {
    number: 104, symbol: "Rf", name: "ラザホージウム", kana: "ラザホージウム", en: "Rutherfordium",
    aliases: ["ラザフォージウム"], period: 7, group: 4, category: "transition-metal", state: "unknown", weight: "[267]", major: false,
    clues: [
      { type: "property", text: "周期表でハフニウムの下に位置する最初の超アクチノイド元素で、4族元素としての化学的性質が確認されている。" },
      { type: "usage", text: "重イオン加速器で1原子ずつ合成され、超重元素における相対論効果の影響を調べる基礎研究の対象となっている。" },
      { type: "origin", text: "原子核を発見した物理学者アーネスト・ラザフォードに由来。冷戦期にはソ連提案の「クルチャトビウム」と命名論争があった。" },
    ],
  },
  {
    number: 105, symbol: "Db", name: "ドブニウム", kana: "ドブニウム", en: "Dubnium",
    aliases: [], period: 7, group: 5, category: "transition-metal", state: "unknown", weight: "[268]", major: false,
    clues: [
      { type: "property", text: "5族のタンタルの下に位置する人工の超重元素で、一部の性質は同族のニオブに似ていることが実験で示された。" },
      { type: "usage", text: "半減期が最大約1日と超重元素としては比較的長いため、単一原子レベルでの化学結合実験に活用されている。" },
      { type: "origin", text: "数多くの超重元素を発見したロシアの合同原子核研究所がある都市「ドゥブナ」にちなんで命名された。" },
    ],
  },
  {
    number: 106, symbol: "Sg", name: "シーボーギウム", kana: "シーボーギウム", en: "Seaborgium",
    aliases: [], period: 7, group: 6, category: "transition-metal", state: "unknown", weight: "[269]", major: false,
    clues: [
      { type: "property", text: "6族のタングステンの下に位置し、一酸化炭素と結びついてヘキサカルボニル錯体をつくることが実験で確認された超重元素。" },
      { type: "usage", text: "理化学研究所などによる気相化学実験で、超重元素でも周期律が成り立つかを検証する象徴的な研究対象となった。" },
      { type: "origin", text: "10個もの超ウラン元素の発見に関わったグレン・シーボーグが存命中に命名された初の元素として知られる。" },
    ],
  },
  {
    number: 107, symbol: "Bh", name: "ボーリウム", kana: "ボーリウム", en: "Bohrium",
    aliases: [], period: 7, group: 7, category: "transition-metal", state: "unknown", weight: "[270]", major: false,
    clues: [
      { type: "property", text: "7族のレニウムの下に位置する人工の超重元素で、揮発性のオキシ塩化物をつくる7族らしい挙動が実験で確認された。" },
      { type: "usage", text: "加速器でビスマスにクロム原子核を衝突させて合成され、重元素の核安定性を探る研究に用いられる。" },
      { type: "origin", text: "前期量子論と原子構造モデルを築いたデンマークの物理学者ニールス・ボーアを称えて命名された。" },
    ],
  },
  {
    number: 108, symbol: "Hs", name: "ハッシウム", kana: "ハッシウム", en: "Hassium",
    aliases: [], period: 7, group: 8, category: "transition-metal", state: "unknown", weight: "[277]", major: false,
    clues: [
      { type: "property", text: "8族のオスミウムの下に位置し、酸素と反応して揮発性の高い四酸化物をつくることが実験で確かめられた超重元素。" },
      { type: "usage", text: "鉛に鉄原子核を衝突させて合成され、超重元素の化学的性質を明らかにする国際共同実験の対象となっている。" },
      { type: "origin", text: "発見した重イオン研究所（GSI）が所在するドイツの「ヘッセン州」のラテン名ハッシアにちなんで名付けられた。" },
    ],
  },
  {
    number: 109, symbol: "Mt", name: "マイトネリウム", kana: "マイトネリウム", en: "Meitnerium",
    aliases: [], period: 7, group: 9, category: "transition-metal", state: "unknown", weight: "[278]", major: false,
    clues: [
      { type: "property", text: "9族のイリジウムの下に位置する極めて短寿命な人工の超重元素で、化学的性質はまだ理論予測の段階にある。" },
      { type: "usage", text: "ドイツの重イオン研究所でビスマスに鉄原子核を衝突させて合成され、超重核の崩壊連鎖の研究に使われる。" },
      { type: "origin", text: "核分裂の理論的解明に大きく貢献したオーストリア出身の女性物理学者リーゼ・マイトナーを称えて命名された。" },
    ],
  },
  {
    number: 110, symbol: "Ds", name: "ダームスタチウム", kana: "ダームスタチウム", en: "Darmstadtium",
    aliases: ["ダルムスタチウム"], period: 7, group: 10, category: "transition-metal", state: "unknown", weight: "[281]", major: false,
    clues: [
      { type: "property", text: "10族の白金の真下に位置する人工の超重元素で、非常に高い密度をもつ貴金属的な性質が理論予測されている。" },
      { type: "usage", text: "鉛にニッケル原子核を衝突させて合成され、超重核の合成断面積や半減期を調べる核物理研究に用いられる。" },
      { type: "origin", text: "発見地である重イオン研究所（GSI）の所在都市、ドイツの「ダルムシュタット」にちなんで命名された。" },
    ],
  },
  {
    number: 111, symbol: "Rg", name: "レントゲニウム", kana: "レントゲニウム", en: "Roentgenium",
    aliases: [], period: 7, group: 11, category: "transition-metal", state: "unknown", weight: "[282]", major: false,
    clues: [
      { type: "property", text: "11族の金の真下に位置する超重元素。相対論効果の影響が強く、金と異なり銀白色に見えると理論計算されている。" },
      { type: "usage", text: "ビスマスにニッケル原子核を衝突させて合成され、相対論的量子化学の理論予測を検証する対象となっている。" },
      { type: "origin", text: "X線を発見し第1回ノーベル物理学賞を受賞したヴィルヘルム・レントゲンにちなんで、X線発見100年後に命名された。" },
    ],
  },
  {
    number: 112, symbol: "Cn", name: "コペルニシウム", kana: "コペルニシウム", en: "Copernicium",
    aliases: [], period: 7, group: 12, category: "transition-metal", state: "unknown", weight: "[285]", major: false,
    clues: [
      { type: "property", text: "12族の水銀の真下に位置するが、強い相対論効果により極めて揮発性が高く貴ガスに近い振る舞いをすると考えられている。" },
      { type: "usage", text: "金の表面への吸着実験が行われ、超重元素の中で実際に化学的揮発性の手がかりが観測された数少ない元素。" },
      { type: "origin", text: "地動説を唱えて世界観を一変させたポーランドの天文学者ニコラウス・コペルニクスを称えて命名された。" },
    ],
  },
  {
    number: 113, symbol: "Nh", name: "ニホニウム", kana: "ニホニウム", en: "Nihonium",
    aliases: [], period: 7, group: 13, category: "post-transition", state: "unknown", weight: "[286]", major: true,
    clues: [
      { type: "property", text: "13族のタリウムの下に位置する超重元素。極めて短い寿命でα崩壊を繰り返し、既知の原子核へと変化する。" },
      { type: "usage", text: "ビスマスに亜鉛原子核を光速の約10%で衝突させる途方もない実験で3個の合成に成功し、日本の核物理研究の象徴となった。" },
      { type: "origin", text: "理化学研究所の森田浩介らのチームが発見し、アジアで初めて命名権を得て「日本」にちなんで名付けられた。" },
    ],
  },
  {
    number: 114, symbol: "Fl", name: "フレロビウム", kana: "フレロビウム", en: "Flerovium",
    aliases: [], period: 7, group: 14, category: "post-transition", state: "unknown", weight: "[289]", major: false,
    clues: [
      { type: "property", text: "14族の鉛の真下に位置する超重元素で、相対論効果により金属というより貴ガスに近い不活性さを示すと議論されている。" },
      { type: "usage", text: "プルトニウムにカルシウム原子核を衝突させて合成され、理論上の「安定の島」の入り口を探る重要な研究対象。" },
      { type: "origin", text: "ソ連の重イオン核物理学者ゲオルギー・フリョロフと、彼の名を冠したドゥブナの研究所にちなんで命名された。" },
    ],
  },
  {
    number: 115, symbol: "Mc", name: "モスコビウム", kana: "モスコビウム", en: "Moscovium",
    aliases: [], period: 7, group: 15, category: "post-transition", state: "unknown", weight: "[290]", major: false,
    clues: [
      { type: "property", text: "15族のビスマスの下に位置する超重元素で、α崩壊するとすぐにニホニウムの原子核に変わる。" },
      { type: "usage", text: "アメリシウムにカルシウム原子核を衝突させて合成され、超重元素の崩壊連鎖の解明に大きく寄与している。" },
      { type: "origin", text: "合同原子核研究所が所在するロシアの首都周辺の「モスクワ州」にちなんで2016年に正式命名された。" },
    ],
  },
  {
    number: 116, symbol: "Lv", name: "リバモリウム", kana: "リバモリウム", en: "Livermorium",
    aliases: [], period: 7, group: 16, category: "post-transition", state: "unknown", weight: "[293]", major: false,
    clues: [
      { type: "property", text: "16族のポロニウムの下に位置する超重元素で、数十分の一秒以内にフレロビウムへとα崩壊する。" },
      { type: "usage", text: "キュリウムにカルシウム原子核を衝突させて合成され、ロシアと米国の国際共同研究の成果として確認された。" },
      { type: "origin", text: "共同発見に携わった米カリフォルニア州の「ローレンス・リバモア国立研究所」とその所在都市にちなんで命名された。" },
    ],
  },
  {
    number: 117, symbol: "Ts", name: "テネシン", kana: "テネシン", en: "Tennessine",
    aliases: [], period: 7, group: 17, category: "halogen", state: "unknown", weight: "[294]", major: false,
    clues: [
      { type: "property", text: "17族（ハロゲン）の最下段に位置するが、相対論効果により他のハロゲンと異なり半金属的な性質をもつと予測される。" },
      { type: "usage", text: "貴重なバークリウムにカルシウム原子核を衝突させて合成され、周期表第7周期の最後の空席を埋めた元素の一つ。" },
      { type: "origin", text: "ターゲット材料を提供したオークリッジ国立研究所などがある米国の「テネシー州」にちなんで命名された。" },
    ],
  },
  {
    number: 118, symbol: "Og", name: "オガネソン", kana: "オガネソン", en: "Oganesson",
    aliases: [], period: 7, group: 18, category: "noble-gas", state: "unknown", weight: "[294]", major: true,
    clues: [
      { type: "property", text: "現在の周期表の最後を飾る最も重い元素。18族だが強い相対論効果により常温では固体で反応性も高いと予測される。" },
      { type: "usage", text: "カリホルニウムにカルシウム原子核を衝突させて数個のみ合成され、さらに重い第8周期元素への扉を開く研究の基準点。" },
      { type: "origin", text: "数々の超重元素合成を主導したロシアの物理学者ユーリ・オガネシアンが存命中に命名された2例目の元素。" },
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
    clues: Object.freeze(el.clues.map((c) => Object.freeze({ ...c }))),
    tableRow,
    tableCol,
  });
});

export const ELEMENT_BY_NUMBER = new Map(ELEMENTS.map((el) => [el.number, el]));
