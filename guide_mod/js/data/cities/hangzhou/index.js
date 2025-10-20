registerCity({
  id:"hangzhou",
  nameFr:"Hangzhou",
  nameCn:"杭州",
  theme:"hz",

  // 轮播横幅（每城自定义）
  heroImages: [
    "image/hz1.jpg",
    "image/hz2.jpg",
    "image/hz3.jpg"
  ],
  // （可选）每张图的小标题/说明——如果用得到
  // heroCaptions: [
  //   "Su Causeway au lever du soleil",
  //   "Pavillon près du Lac de l’Ouest",
  //   "Thé Longjing au printemps"
  // ],

  // 原 intro 用于卡片上的短介绍
  intro:"Ville de lacs et de thé, symbole du Jiangnan.",

  // 格言 & 长介绍
  quote: "Ville de lacs et de thé, symbole du Jiangnan.",
  introLong: `
« Au-dessus, il y a le paradis ; sur terre, il y a Suzhou et Hangzhou. »（上有天堂，下有苏杭）

Hangzhou, capitale de la province du Zhejiang, possède plus de deux mille ans d’histoire.

Elle est célèbre dans le monde entier pour la beauté poétique du Lac de l’Ouest (西湖, Xī Hú) et pour la célèbre légende du Serpent Blanc (白蛇传, Bái Shé Zhuàn). Entourée de montagnes et d’eaux calmes, la ville se transforme au fil des saisons, inspirant depuis toujours les poètes et les artistes.

Aujourd’hui, Hangzhou n’est pas seulement un joyau naturel et historique de l’Orient,
mais aussi une métropole moderne animée par un esprit d’innovation — berceau d’Alibaba et l’un des centres technologiques les plus dynamiques d’Asie.`,

  keywords:["Lac de l’Ouest","Temple Lingyin","Thé Longjing"],
  weatherPlaceholder:"☁ 24°C • AQI 45",
  categories:{
    attractions:{ title:"Attractions", items: window.HANGZHOU_ATTRACTIONS || [] },
    restaurants:{ title:"Restaurants", items: window.HANGZHOU_RESTAURANTS || [] },
    food:{ title:"Cuisine locale", items: window.HANGZHOU_FOOD || [] },
    souvenirs:{ title:"Produits typiques", items: window.HANGZHOU_SOUVENIRS || [] },
    shopping:{ title:"Shopping", items: window.HANGZHOU_SHOPPING || [] }
  }
});
