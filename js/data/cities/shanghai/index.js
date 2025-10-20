registerCity({
  id:"shanghai",
  nameFr:"Shanghai",
  nameCn:"上海",
  //pinyin:"Shanghai",
  theme:"sh",
  intro:"Métropole moderne, mélange d’Orient et d’Occident.",
  keywords:["Le Bund","Jardin Yuyuan","Concession française"],
  weatherPlaceholder:"🌤 26°C • AQI 52",
  categories:{
    attractions:{ title:"Attractions 景点", items:[{ id:"bund", fr:"Le Bund", cn:"外滩", py:"Wai Tan", type:"Moderne", duration:"1–2 h", ticket:"Gratuit", note:"Skyline le soir.",
      detail:{ intro:"Promenade emblématique le long du fleuve Huangpu.", open:"24h", transport:"Métro L2/10 Nanjing East Rd" } }]},
    restaurants:{ title:"Restaurants 餐厅", items:[{ id:"jia-jia-tangbao", fr:"Xiaolongbao (Jia Jia Tangbao)", cn:"佳家汤包", py:"Jia Jia Tangbao", category:"中餐", tags:["Xiaolongbao"], price:"¥", open:"10:00–21:00", reserve:"Non",
      dish:{ fr:"Xiaolongbao", cn:"小笼包", py:"Xiaolongbao" } }]},
    food:{ title:"Cuisine locale 美食", items:[ { fr:"Crabe poilu (saison)", cn:"大闸蟹", py:"Da zha xie", tip:"Automne." } ] },
    souvenirs:{ title:"Produits typiques 特产", items:[ { fr:"Gâteaux à la lune (saison)", cn:"月饼", py:"Yuebing" } ] },
    shopping:{ title:"Shopping 购物", items:[ { id:"iapm", fr:"iapm Mall", cn:"环贸 iapm", py:"iapm", type:"Centre commercial",
      detail:{ intro:"Grand mall sur Huaihai Rd.", open:"10:00–22:00", metro:"L1/10/12 South Shaanxi Rd", address:"999 Huaihai Rd" } } ] }
  }
});