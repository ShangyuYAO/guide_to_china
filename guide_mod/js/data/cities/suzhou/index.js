registerCity({
  id:"suzhou",
  nameFr:"Suzhou",
  nameCn:"苏州",
  //pinyin:"Suzhou",
  theme:"sz",
  intro:"Cité des jardins et des canaux, au cœur du Jiangnan romantique.",
  keywords:["Jardins chinois","Rue Shantang","Broderie de Suzhou","Opéra Kunqu"],
  weatherPlaceholder:"⛅ 25°C • AQI 40",
  categories:{
    attractions:{ title:"Attractions 景点", items:[{ id:"humble-administrators-garden", fr:"Jardin de l’Humble Administrateur", cn:"拙政园", py:"Zhuo Zheng Yuan", type:"Culture", duration:"1.5–2 h", ticket:"¥70",
      detail:{ intro:"Le plus grand jardin classique de Suzhou.", open:"07:30–17:30", transport:"Bus touristique/Taxi" } }]},
    restaurants:{ title:"Restaurants 餐厅", items:[{ id:"song-he-lou", fr:"Song He Lou", cn:"松鹤楼", py:"Song He Lou", category:"中餐", tags:["Suzhou"], price:"¥¥¥", open:"10:00–21:00", reserve:"Recommandé",
      dish:{ fr:"Noodles aux crevettes", cn:"虾仁面", py:"Xia ren mian" } }]},
    food:{ title:"Cuisine locale 美食", items:[ { fr:"Su Style mooncake", cn:"苏式月饼", py:"Su shi yuebing", tip:"Saison automnale." } ] },
    souvenirs:{ title:"Produits typiques 特产", items:[ { fr:"Broderie de Suzhou", cn:"苏绣", py:"Su xiu" } ] },
    shopping:{ title:"Shopping 购物", items:[ { id:"guanqian", fr:"Rue Guanqian", cn:"观前街", py:"Guanqian Jie", type:"Rue commerçante",
      detail:{ intro:"Vieille rue commerçante, snacks et boutiques.", open:"Toute la journée", metro:"L1 Leqiao", address:"Guanqian St" } } ] }
  }
});