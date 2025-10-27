registerCity({
  id:"shanghai",
  nameFr:"Shanghai",
  nameCn:"上海",
  theme:"sh",
  heroImages:[
    "image/sh1.jpg","image/sh2.jpg","image/sh3.jpg"
  ],
  intro:"Métropole moderne, mélange d’Orient et d’Occident.",
  keywords:["Le Bund","Jardin Yuyuan","Concession française"],
  weatherPlaceholder:"🌤 16°C • AQI 52",
  categories:{
    attractions:{ title:"Attractions 景点", items: window.SHANGHAI_ATTRACTIONS || [] },
    restaurants:{ title:"Restaurants 餐厅", items: window.SHANGHAI_RESTAURANTS || [] },
    food:{ title:"Cuisine locale", items: []},
    souvenirs:{ title:"Produits typiques 特产", items: window.SHANGHAI_SOUVENIRS || [] },
    shopping:{ title:"Shopping 购物", items: window.SHANGHAI_SHOPPING || [] }
  }
});