registerCity({
  id:"suzhou",
  nameFr:"Suzhou",
  nameCn:"苏州",
  theme:"sz",
  heroImages:[
    "image/sz1.jpg","image/sz2.jpg","image/sz3.jpg"
  ],
  intro:"Cité des jardins et des canaux, au cœur du Jiangnan romantique.",
  keywords:["Jardins chinois","Rue Shantang","Broderie de Suzhou","Opéra Kunqu"],
  weatherPlaceholder:"⛅ 25°C • AQI 40",
  categories:{
    attractions:{ title:"Attractions 景点", items: window.SUZHOU_ATTRACTIONS || [] },
    restaurants:{ title:"Restaurants 餐厅", items: window.SUZHOU_RESTAURANTS || [] },
    food:{ title:"Cuisine locale", items: []},
    souvenirs:{ title:"Produits typiques 特产", items: window.SUZHOU_SOUVENIRS || [] },
    shopping:{ title:"Shopping 购物", items: window.SUZHOU_SHOPPING || [] }
  }
});