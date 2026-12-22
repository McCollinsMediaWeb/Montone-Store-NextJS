const WA = '058 552 8604';
const ic = {
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.6 4-5.2 7.5-5.2s6.3 1.6 7.5 5.2" stroke-linecap="round"/></svg>',
  bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8" stroke-linecap="round"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4.5 19.5 6 15.6A7.5 7.5 0 1 1 9 18.6l-4.5.9Z"/></svg>',
  truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 6.5h11v10H3zM14 10h4l3 3.2v3.3h-7z"/><circle cx="7" cy="17.5" r="1.8" fill="#fff"/><circle cx="17.5" cy="17.5" r="1.8" fill="#fff"/></svg>',
  leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z"/><path d="M5 19 13 11"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/></svg>',
  doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v4h4M9 13h6M9 16.5h6"/></svg>',
  cup:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V8Z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z"/></svg>',
  grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
  calc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 7.5h7M8.5 12h1M12 12h1M15.5 12h0M8.5 16h1M12 16h1M15.5 16h0"/></svg>',
  chev:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m9 6 6 6-6 6"/></svg>'
};
const LOGO = '<svg viewBox="0 0 170 48" role="img" aria-label="Montone"><text x="83" y="32" text-anchor="end" font-family="Marcellus, Georgia, serif" font-size="23" letter-spacing="1.5" fill="currentColor">MONT</text><ellipse cx="94.5" cy="24.5" rx="9.2" ry="10.6" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M98 14.5C101 8.5 106.5 3.6 112 1.6C110.8 6.8 105.8 12 99.6 15.6Z" fill="#c41f33"/><path d="M91 35C88 40.6 82.6 45 77 46.6C78.4 41.6 83.4 37 89.4 34Z" fill="#13773d"/><text x="106" y="32" font-family="Marcellus, Georgia, serif" font-size="23" letter-spacing="1.5" fill="currentColor">NE</text></svg>';

const CATS = {syrups:['Syrups','vanilla'],pulps:['Fruit pulps','mangopulp'],creams:['Sweet creams','pist30'],acai:['Açai','acai'],milk:['Plant milk','oat'],coffee:['Coffee beans','colombia'],blends:['Speciality blends','beet'],softserve:['Soft serve','vanice'],choc:['Chocolate','chocpowder'],granola:['Granola','granola'],water:['Water','stillw']};
const CATINTRO = {syrups:'1 L bottles for coffee, mocktails, milkshakes and desserts.',pulps:'1.25 kg bottles of fruit pulp for drinks and desserts.',creams:'Pistachio, hazelnut and more for pastry and fillings.',acai:'Brazilian açai with guaraná for bowls and smoothies.',milk:'MilkLab barista milks, made for steaming.',coffee:'Single-origin whole beans.',blends:'Colour-rich powders for lattes and baking.',softserve:'Powder mixes for soft-serve machines.',choc:'Chocolate powder and callets for drinks and baking.',granola:'Crunchy granola for bowls and breakfast.',water:'Still and sparkling water in glass, plus coconut water.'};
const P = [
 {id:'acai',n:'Montone Açai with guaraná',c:'acai',s:'3.2 kg tub',l:'24 months',o:'Brazil',im:['acai','acai2','acai3'],d:'Creamy açai sorbet made from Brazilian açai berries with guaraná. Scoop straight into bowls, blend into smoothies or serve as a dessert.',dose:100,du:'g',unit:3200,pk:'tubs',sku:'MT-ACA-GUA-3K'},
 {id:'mangopulp',n:'Montone mango pulp',c:'pulps',s:'1.25 kg bottle',l:'24 months',o:'UAE',im:['mangopulp','mango3','mango2'],d:'Natural mango pulp for smoothies, mango lassi, iced teas and desserts.',dose:40,du:'g',unit:1250,pk:'bottles',sku:'MT-PLP-MNG-125'},
 {id:'passionpulp',n:'Montone passion fruit pulp with seed',c:'pulps',s:'1.25 kg bottle',l:'24 months',o:'UAE',im:['passionpulp'],d:'Passion fruit pulp with the seeds left in, for tropical mocktails and desserts that need texture.',dose:40,du:'g',unit:1250,pk:'bottles',sku:'MT-PLP-PSN-125'},
 {id:'strawpulp',n:'Montone strawberry pulp',c:'pulps',s:'1.25 kg bottle',l:'24 months',o:'UAE',im:['strawpulp'],d:'Thick strawberry pulp for fruit drinks, milkshakes and desserts.',dose:40,du:'g',unit:1250,pk:'bottles',sku:'MT-PLP-STR-125'},
 {id:'vanilla',n:'Montone vanilla syrup',c:'syrups',s:'1 L bottle',l:'24 months',o:'UAE',im:['vanilla'],d:'Vanilla syrup for lattes, iced coffee, milkshakes and mocktails.',dose:30,du:'ml',unit:1000,pk:'bottles',sku:'MT-SYR-VAN-1L'},
 {id:'caramel',n:'Montone caramel syrup',c:'syrups',s:'1 L bottle',l:'24 months',o:'UAE',im:['caramel'],d:'Caramel syrup for coffee, cocktails, milkshakes and desserts.',dose:30,du:'ml',unit:1000,pk:'bottles',sku:'MT-SYR-CAR-1L'},
 {id:'passion',n:'Montone passion fruit syrup',c:'syrups',s:'1 L bottle',l:'24 months',o:'UAE',im:['passion'],d:'Smooth tropical syrup with passion fruit flavour for soft drinks and mocktails.',dose:30,du:'ml',unit:1000,pk:'bottles',sku:'MT-SYR-PSN-1L'},
 {id:'mojito',n:'Montone mojito syrup',c:'syrups',s:'1 L bottle',l:'24 months',o:'UAE',im:['mojito'],d:'Mint and lime syrup for virgin mojitos and mocktails.',dose:30,du:'ml',unit:1000,pk:'bottles',sku:'MT-SYR-MOJ-1L'},
 {id:'curacao',n:'Montone blue curaçao syrup',c:'syrups',s:'1 L bottle',l:'24 months',o:'UAE',im:['curacao'],d:'Bright blue curaçao syrup for colourful mocktails.',dose:30,du:'ml',unit:1000,pk:'bottles',sku:'MT-SYR-BLU-1L'},
 {id:'rose',n:'Montone rose syrup',c:'syrups',s:'1 L bottle',l:'24 months',o:'UAE',im:['rose'],d:'Rose syrup for lattes, lemonades, falooda and desserts.',dose:30,du:'ml',unit:1000,pk:'bottles',sku:'MT-SYR-ROS-1L'},
 {id:'pist30',n:'Montone pistachio cream 30%',c:'creams',s:'1 kg tub',l:'18 months',o:'Italy',im:['pist30'],d:'Smooth pistachio cream with 30% pistachio, for desserts, croissants and pastry.',dose:20,du:'g',unit:1000,pk:'tubs',sku:'MT-CRM-PIS-1K'},
 {id:'pistcrunch',n:'Montone crunchy pistachio cream 30%',c:'creams',s:'1 kg tub',l:'18 months',o:'Italy',im:['pistcrunch'],d:'Pistachio cream with 30% pistachio and a crunchy texture, for fillings, toppings, coffee and shakes.',dose:20,du:'g',unit:1000,pk:'tubs',sku:'MT-CRM-PIC-1K'},
 {id:'hazel',n:'Montone hazelnut cream',c:'creams',s:'3 kg tub',l:'24 months',o:'UAE',im:['hazel'],d:'Classic hazelnut cream for pastry, crêpes and desserts.',dose:20,du:'g',unit:3000,pk:'tubs',sku:'MT-CRM-HAZ-3K'},
 {id:'oat',n:'MilkLab oat milk',c:'milk',s:'1 L carton',l:'12 months',o:'Australia',im:['oat'],d:'Barista oat milk made for speciality cafés, with a rich texture and good froth.',dose:200,du:'ml',unit:1000,pk:'cartons',sku:'ML-OAT-1L'},
 {id:'almond',n:'MilkLab almond milk',c:'milk',s:'1 L carton',l:'12 months',o:'Australia',im:['almond'],d:'Almond barista milk designed for coffee, with good texture and stretch.',dose:200,du:'ml',unit:1000,pk:'cartons',sku:'ML-ALM-1L'},
 {id:'colombia',n:'Montone coffee beans Colombia Supremo',c:'coffee',s:'Whole bean',l:'See pack',o:'Colombia',im:['colombia'],d:'Colombian Supremo beans with a rich aroma and smooth taste.',dose:18,du:'g',unit:1000,pk:'bags',sku:'MT-COF-COL'},
 {id:'beet',n:'Montone beetroot powder (pink matcha)',c:'blends',s:'Pouch',l:'24 months',o:'Italy',im:['beet'],d:'Natural beetroot powder for pink lattes, smoothies and baking.',dose:5,du:'g',unit:250,pk:'pouches',sku:'MT-BLD-BET'},
 {id:'vanice',n:'Montone vanilla soft ice cream powder',c:'softserve',s:'1 bag (makes ~3.5 L mix)',l:'24 months',o:'UAE',im:['vanice'],d:'Mix one bag with 3.5 L of water until smooth, pour into the soft-serve machine and serve.',dose:100,du:'ml',unit:3500,pk:'bags',sku:'MT-ICE-VAN'}
];
P.push(
 {id:'lime',n:'Montone lime syrup',c:'syrups',s:'1 L bottle',l:'24 months',o:'UAE',im:['lime'],d:'Zesty lime syrup for lemonades, mojitos and mocktails.',dose:30,du:'ml',unit:1000,pk:'bottles',sku:'MT-SYR-LIM-1L'},
 {id:'strawsyr',n:'Montone strawberry syrup',c:'syrups',s:'1 L bottle',l:'24 months',o:'UAE',im:['strawsyr'],d:'Sweet strawberry syrup for milkshakes, drinks and desserts.',dose:30,du:'ml',unit:1000,pk:'bottles',sku:'MT-SYR-STR-1L'},
 {id:'raspsyr',n:'Montone raspberry syrup',c:'syrups',s:'1 L bottle',l:'24 months',o:'UAE',im:['raspsyr'],d:'Raspberry syrup for coffee, mocktails, milkshakes and desserts.',dose:30,du:'ml',unit:1000,pk:'bottles',sku:'MT-SYR-RAS-1L'},
 {id:'bubble',n:'Montone bubble gum syrup',c:'syrups',s:'1 L bottle',l:'24 months',o:'UAE',im:['bubble'],d:'Bubble gum syrup for milkshakes and kids’ drinks.',dose:30,du:'ml',unit:1000,pk:'bottles',sku:'MT-SYR-BUB-1L'},
 {id:'granola',n:'Montone granola',c:'granola',s:'Pouch',l:'See pack',o:null,im:['granola'],d:'Crunchy granola with gluten-free oats, almonds, coconut flakes and Himalayan pink salt.',dose:40,du:'g',unit:null,pk:'pouches',sku:'MT-GRA'},
 {id:'chocpowder',n:'Montone Italian chocolate powder',c:'choc',s:'Bag',l:'See pack',o:'Italy',im:['chocpowder'],d:'Rich Italian chocolate powder for hot chocolate, shakes and desserts.',dose:25,du:'g',unit:null,pk:'bags',sku:'MT-CHO-POW'},
 {id:'callets',n:'Montone dark chocolate callets',c:'choc',s:'Bag',l:'See pack',o:null,im:['callets'],d:'Dark chocolate callets for melting, baking and hot chocolate.',dose:20,du:'g',unit:null,pk:'bags',sku:'MT-CHO-DRK'},
 {id:'matchaice',n:'Montone matcha soft ice cream powder',c:'softserve',s:'1 bag (makes ~3.5 L mix)',l:'24 months',o:'UAE',im:['matchaice'],d:'Mix one bag with 3.5 L of water until smooth, pour into the soft-serve machine and serve.',dose:100,du:'ml',unit:3500,pk:'bags',sku:'MT-ICE-MAT'},
 {id:'coconutwater',n:'Rubicon coconut water',c:'water',s:'1 L carton',l:'See pack',o:null,im:['coconutwater'],d:'Natural coconut water, rich in electrolytes, for hydration and tropical drinks.',dose:250,du:'ml',unit:1000,pk:'cartons',sku:'RB-COC-1L',b:'rubicon'},
 {id:'stillw',n:'Mai Dubai still water, glass bottle',c:'water',s:'330 ml or 750 ml',l:'See pack',o:'UAE',im:['stillw'],d:'Still water in a glass bottle for restaurant tables, lounges and hotel rooms.',dose:330,du:'ml',unit:750,pk:'bottles',sku:'MD-STL-GL',b:'maidubai'},
 {id:'sparkw',n:'Mai Dubai sparkling water, glass bottle',c:'water',s:'330 ml or 750 ml',l:'See pack',o:'UAE',im:['sparkw'],d:'Sparkling water in a glass bottle, also a clean base for mocktails.',dose:330,du:'ml',unit:750,pk:'bottles',sku:'MD-SPK-GL',b:'maidubai'}
);
P.forEach(p=>{ if(!p.b) p.b = p.id==='oat'||p.id==='almond' ? 'milklab' : 'montone'; });
const BRANDS = {
  montone:{n:'Montone',d:'Syrups, pulps, creams and more'},
  milklab:{n:'MilkLab',d:'Barista plant milks'},
  maidubai:{n:'Mai Dubai',d:'Still and sparkling, in glass'},
  rubicon:{n:'Rubicon',d:'Coconut water'}
};
const PURP = {
  coffee:{n:'Coffee at home',d:'Syrups, barista milk and beans',ids:['vanilla','caramel','raspsyr','oat','almond','colombia','chocpowder'],im:['caramel','oat','vanilla'],bg:'#f3eee6'},
  mocktail:{n:'Mocktails and iced drinks',d:'Bright syrups and sparkling water',ids:['mojito','passion','curacao','rose','lime','raspsyr','strawsyr','sparkw'],im:['mojito','curacao','lime'],bg:'#e9f0f2'},
  bowls:{n:'Smoothies and açai bowls',d:'Açai, fruit pulps and granola',ids:['acai','mangopulp','strawpulp','passionpulp','granola','coconutwater'],im:['mangopulp','acai','strawpulp'],bg:'#f0ebf2'},
  bake:{n:'Baking and desserts',d:'Pistachio, hazelnut and chocolate',ids:['pist30','pistcrunch','hazel','callets','chocpowder'],im:['hazel','pist30','callets'],bg:'#edf1e9'},
  dairyfree:{n:'Dairy-free drinks',d:'Plant milks and coconut water',ids:['oat','almond','coconutwater'],im:['almond','oat','coconutwater'],bg:'#f2f1ec'},
  kids:{n:'Shakes and kids’ treats',d:'Fun flavours and soft serve',ids:['bubble','strawsyr','vanice','matchaice','chocpowder'],im:['bubble','vanice','strawsyr'],bg:'#f6ecee'}
};
const VEN = {
  cafe:{n:'Speciality cafés',d:'Flavoured lattes, iced drinks and plant milk',ids:['vanilla','caramel','raspsyr','oat','almond','colombia','pistcrunch','chocpowder'],im:['caramel','oat','vanilla'],orders:150,unit:'orders',mix:{coffee:30,mocktail:8,smoothie:8,acai:3,milk:22,dessert:10}},
  restaurant:{n:'Restaurants',d:'Mocktails, desserts and table water',ids:['mojito','passion','curacao','rose','mangopulp','stillw','sparkw','pist30'],im:['mojito','stillw','mangopulp'],orders:120,unit:'covers',mix:{coffee:8,mocktail:25,smoothie:8,acai:0,milk:4,dessert:15}},
  hotel:{n:'Hotels and banquets',d:'Breakfast buffets, lounges and in-room',ids:['stillw','sparkw','granola','acai','mangopulp','oat','colombia','vanilla'],im:['stillw','granola','acai'],orders:300,unit:'covers',mix:{coffee:12,mocktail:12,smoothie:10,acai:5,milk:8,dessert:10}},
  juice:{n:'Juice and smoothie bars',d:'Pulps, açai and coconut water',ids:['mangopulp','strawpulp','passionpulp','acai','coconutwater','granola','mojito','lime'],im:['strawpulp','acai','mangopulp'],orders:200,unit:'orders',mix:{coffee:0,mocktail:22,smoothie:45,acai:15,milk:4,dessert:0}},
  dessert:{n:'Dessert and gelato shops',d:'Creams, chocolate and soft serve',ids:['pist30','pistcrunch','hazel','callets','vanice','matchaice','chocpowder','strawsyr'],im:['pist30','vanice','hazel'],orders:150,unit:'orders',mix:{coffee:8,mocktail:4,smoothie:8,acai:8,milk:4,dessert:45}},
  bakery:{n:'Bakeries',d:'Fillings, chocolate and coffee',ids:['pist30','pistcrunch','hazel','callets','chocpowder','vanilla','caramel','oat'],im:['hazel','callets','pistcrunch'],orders:180,unit:'orders',mix:{coffee:18,mocktail:2,smoothie:2,acai:0,milk:10,dessert:35}},
  cloud:{n:'Cloud kitchens',d:'Delivery-friendly drinks and desserts',ids:['mojito','passion','mangopulp','acai','pistcrunch','hazel','granola','coconutwater'],im:['acai','mojito','pistcrunch'],orders:100,unit:'orders',mix:{coffee:4,mocktail:20,smoothie:15,acai:10,milk:2,dessert:15}},
  office:{n:'Office pantries',d:'Coffee, plant milk and water',ids:['colombia','oat','almond','vanilla','caramel','stillw','sparkw','coconutwater'],im:['colombia','oat','stillw'],orders:80,unit:'drinks',mix:{coffee:20,mocktail:0,smoothie:0,acai:0,milk:30,dessert:0}}
};
const LINES = [
  {k:'coffee',n:'Flavoured coffees',hint:'Lattes and iced coffees with a syrup shot',dose:30,du:'ml',size:1000,ids:['vanilla','caramel']},
  {k:'mocktail',n:'Mocktails and iced teas',hint:'One syrup pump per drink',dose:30,du:'ml',size:1000,ids:['mojito','passion','curacao']},
  {k:'smoothie',n:'Smoothies and shakes',hint:'Fruit pulp as the base',dose:40,du:'g',size:1250,ids:['mangopulp','strawpulp','passionpulp']},
  {k:'acai',n:'Açai bowls',hint:'One scoop per bowl',dose:100,du:'g',size:3200,ids:['acai']},
  {k:'milk',n:'Plant-milk drinks',hint:'Oat or almond instead of dairy',dose:200,du:'ml',size:1000,ids:['oat','almond']},
  {k:'dessert',n:'Desserts and pastry',hint:'Filling or topping per portion',dose:20,du:'g',size:1000,ids:['pist30','pistcrunch']}
];



/* ---------- live catalogue merge ---------- */
const CDN = 'https://cdn.shopify.com/s/files/1/0949/7814/6604/files/';
const IMG = {vanilla:'Vanilla_pic_copy.jpg',caramel:'Caramelsyrup_jpg.jpg',passion:'Passion_syrup_copy.jpg',mojito:'Mojito_syrup_copy.jpg',curacao:'Blu_curacao_syrup_copy.jpg',rose:'Rose_pic_copy.jpg',
  mangopulp:'Mango_pulp.jpg',passionpulp:'Passion_pulp_bottle.jpg',strawpulp:'Strawberry_pulp_bottle.jpg',pist30:'Montone-PISTACHIO-30.jpg',pistcrunch:'new2.jpg',hazel:'Montone-HAZELNUT-CREAM.jpg',
  acai:'klio_1.png',acai2:'DSC_3510_1.jpg',acai3:'DSC_3650.jpg',oat:'MILKLAB-Oat.jpg',almond:'MILKLAB-Almond.jpg',colombia:'Montone_-_colombia.jpg',beet:'MontoneBeetrootPowderPinkMatchaDoyBagFrontMockup.jpg',
  vanice:'Montone_-_-Vanilla-Soft-Ice-Cream-Serve_page-0001.jpg',mango2:'DSC_3595.jpg',mango3:'DSC_3602.jpg',lime:'lime_pic_copy.jpg',strawsyr:'Strawberry_syrup_copy.jpg',bubble:'bubble_gum_pic.jpg',raspsyr:'Raspberry-Syrup.jpg',
  granola:'Granola.webp',coconutwater:'Rubicon_coconut_1_liter.jpg',stillw:'StillWater330mlOnlyBottle.jpg',sparkw:'Sparklingwater330mlOnlyBottle.jpg',callets:'BEE_7913_1.jpg',chocpowder:'Chocolate_powder.jpg',matchaice:'MATCHA.jpg',toppings:'2_jpg.jpg'};
Object.keys(IMG).forEach(k=>IMG[k]=CDN+IMG[k]);
const HANDLE = {acai:'montone-acai-with-guarana',mangopulp:'montone-mango-pulp',passionpulp:'montone-passion-fruit-pulp-with-seed',strawpulp:'montone-strawberry-pulp',vanilla:'montone-vanilla-syrup',caramel:'montone-caramel-syrup',
  passion:'montone-passion-fruit-syrup',mojito:'montone-mojito-syrup',curacao:'montone-blue-curacao-syrup',rose:'montone-rose-syrup',pist30:'montone-pistachio-cream-30',pistcrunch:'montonecrunchy-pistachio-cream-30',
  hazel:'montone-hazelnut-cream',oat:'milklab-oat-milk',almond:'milklab-almond-milk',colombia:'montone-coffee-beans-colombia-supremo',beet:'montone-beetroot-powder-pink-matcha',vanice:'vanilla-soft-ice-cream-powder',
  lime:'montone-lime-syrup',strawsyr:'montone-strawberry-syrup',raspsyr:'montone-raspberry-syrup',bubble:'montone-bubble-gum-syrup',granola:'granola',chocpowder:'montone-italian-chocolate-powder-for-sweet-preparation',
  callets:'dark-chocolate',matchaice:'matcha-soft-ice-cream-powder',coconutwater:'coconut-water',stillw:'mai-dubai-glass-bottle-still-water',sparkw:'mai-dubai-glass-bottle-sparkling-water'};
CATS.toppings = ['Sauces and toppings','toppings'];
CATINTRO.toppings = 'Sauces and toppings for desserts, shakes and bowls.';
const CATORDER = ['syrups','pulps','creams','toppings','acai','milk','coffee','blends','softserve','choc','granola','water'];
const NAMES = {'white-chocolate':'Montone white chocolate callets','milk-chocolate':'Montone milk chocolate callets','peanut-sauce':'Montone peanut sauce','white-chocolate-topping':'Montone white chocolate topping','caramel-topping':'Montone caramel topping','ube-powder':'Montone ube powder','coconut-soft-ice-cream-powder':'Montone coconut soft ice cream powder','mango-soft-ice-cream-powder':'Montone mango soft ice cream powder','montone-ke-bueno':'Montone Ke Bueno hazelnut cream','mai-dubai-glass-bottle-still-water-1':'Mai Dubai still water, glass bottle 750 ml','mai-dubai-glass-bottle-sparkling-water-1':'Mai Dubai sparkling water, glass bottle 750 ml'};
const DESC = {'montone-mango-syrup':'Mango syrup by Montone, for coffee, cocktails, milkshakes and desserts. Supplied in a 1 L bottle. Made in the UAE with a shelf life of 24 months.'};
const CATDEF = {syrups:[30,'ml','bottles'],pulps:[40,'g','bottles'],creams:[20,'g','tubs'],toppings:[20,'g','bottles'],acai:[100,'g','tubs'],milk:[200,'ml','cartons'],coffee:[18,'g','bags'],blends:[5,'g','pouches'],softserve:[100,'ml','bags'],choc:[25,'g','bags'],granola:[40,'g','pouches'],water:[330,'ml','bottles']};
function catOf(l){
  const t=l.tags.join('|'), h=l.h;
  if(/mai-dubai|water/.test(t+'|'+h)) return 'water';
  if(/syrups/.test(t)||/ice-tea/.test(h)) return 'syrups'; if(/fruit pulp/.test(t)) return 'pulps'; if(/sweet creams/.test(t)) return 'creams';
  if(/plant based milk/.test(t)) return 'milk'; if(/coffee beans/.test(t)) return 'coffee'; if(/chocolate/.test(t)) return 'choc';
  if(/speciality blends|tea powder/.test(t)) return 'blends'; if(/ice cream/.test(t)) return 'softserve'; if(/toppings/.test(t)) return 'toppings';
  if(/granola/.test(t)) return 'granola'; if(/acai/.test(t)) return 'acai'; return 'toppings';
}
function typeOf(c,n){
  n=n.toLowerCase();
  if(c==='syrups') return /tea/.test(n)?'Iced tea syrups':/vanilla|caramel|chocolate|hazelnut/.test(n)?'Coffee and dessert syrups':/mojito|cura|bubble/.test(n)?'Mocktail syrups':/rose|hibiscus/.test(n)?'Floral syrups':'Fruit syrups';
  if(c==='pulps') return /straw|rasp|berry/.test(n)?'Berry pulps':/peach/.test(n)?'Stone-fruit pulps':'Tropical pulps';
  if(c==='creams') return /pistac/.test(n)?'Pistachio creams':/hazel|bueno/.test(n)?'Hazelnut creams':/peanut/.test(n)?'Peanut creams':'Other sweet creams';
  if(c==='milk') return n.includes('coconut')?'Coconut milk':n.includes('soy')?'Soy milk':n.includes('macadamia')?'Macadamia milk':n.includes('almond')?'Almond milk':'Oat milk';
  if(c==='choc') return /powder/.test(n)?'Chocolate powder':'Chocolate callets';
  if(c==='water') return /tonic/.test(n)?'Tonic water':/sparkling|soda/.test(n)?'Sparkling water':/coconut/.test(n)?'Coconut water':'Still water';
  return {coffee:'Whole beans',blends:'Latte powders',softserve:'Soft-serve mixes',toppings:'Sauces and toppings',granola:'Granola',acai:'Açai sorbet'}[c];
}
const LIVE = (window.LIVE||[]);
const used = new Set(Object.values(HANDLE));
P.forEach(p=>{p.h=HANDLE[p.id];});
LIVE.filter(l=>!used.has(l.h)).forEach(l=>{
  const c=catOf(l), def=CATDEF[c];
  const n=NAMES[l.h]||(l.n.charAt(0).toUpperCase()+l.n.slice(1)).replace(/\s+/g,' ');
  const full=(DESC[l.h]||l.d||'').replace(/\n{2,}/g,'\n').replace(/throughly/g,'thoroughly').replace(/(\d)bag\b/g,'$1 bag').trim(); const d=full.split('\n')[0]||'';
  const size=(d.match(/supplied in a ([\d.,]+ ?(?:kg|l|ml|g))\b\s*(bottle|tub|bag|carton)?/i)||[]);
  const life=(d.match(/shelf life of (\d+ ?months)/i)||[])[1];
  const orig=(d.match(/made in (the )?(UAE|Italy|Australia|Brazil)/i)||[])[2];
  P.push({id:l.h,h:l.h,n,c,s:size[1]?size[1].replace(/(\d)(kg|l|ml|g)\b/i,'$1 $2').replace(/ l$/i,' L')+(size[2]?' '+size[2]:''):'',l:life||'See pack',o:orig||(n.startsWith('Mai Dubai')?'UAE':null),im:l.im,
    d:d||`${n}. Ask us on WhatsApp for the pack size and spec sheet.`,full:full,dose:def[0],du:def[1],unit:null,pk:def[2],sku:l.sku||'',b:/^milklab/i.test(n)?'milklab':/^mai dubai/i.test(n)?'maidubai':/rubicon/i.test(n)?'rubicon':'montone'});
});
function normSize(x){ if(!x) return ''; const m=x.replace(',','.').match(/([\d.]+)\s*(kg|g|ml|l)\b/i); if(!m) return x.trim(); let n=parseFloat(m[1]), u=m[2].toLowerCase(); if(u==='g'&&n>=1000){n=n/1000;u='kg';} if(u==='ml'&&n>=1000){n=n/1000;u='l';} return (+n.toFixed(2))+' '+(u==='l'?'L':u); }
const LIVEBY=Object.fromEntries(LIVE.map(l=>[l.h,l]));
P.forEach(p=>{ p.sku=(LIVEBY[p.h]&&LIVEBY[p.h].sku)||''; });
P.forEach(p=>{ const l=LIVEBY[p.h]; if(!l) return; const auto=p.id===p.h;
  if(l.size && (auto||!p.s)) p.s=normSize(l.size);
  if(l.shelf && (auto||!p.l||p.l.startsWith('See'))) p.l=l.shelf.toLowerCase().replace(/^(\d+)\s*/,'$1 ');
  if(l.origin && (auto||!p.o)) p.o=l.origin; });
P.forEach(p=>{ if(p.id==='stillw'){p.n='Mai Dubai still water, glass bottle 330 ml';p.s='330 ml bottle';} if(p.id==='sparkw'){p.n='Mai Dubai sparkling water, glass bottle 330 ml';p.s='330 ml bottle';} });
/* white-background replacements for pack shots that came on a coloured background */
const IMGFIX={'coconut-soft-ice-cream-powder':'/assets/img/v7/product-coconut-soft-ice-cream.jpg'};
const IMGFIX_SRC={};
function applyLive(list){
  const m=Object.fromEntries(list.map(x=>[x.h,x]));
  const nm=k=>String(IMG[k]||k).split('/').pop().split('?')[0].toLowerCase();
  P.forEach(p=>{const l=m[p.h]; if(l){p.v=l.v; p.price=parseFloat(l.p)||0; p.available=l.a!==false; if(l.sku) p.sku=l.sku; if(!/^http/.test(p.im[0])&&l.im&&l.im.length&&!IMG[p.im[0]]) p.im=l.im;
      const extra=(l.i||l.im||[]); if(extra.length){const have=new Set(p.im.map(nm)); extra.forEach(u=>{if(!have.has(nm(u))){p.im=p.im.concat(u); have.add(nm(u));}});}
      if(IMGFIX[p.h]) p.im=[IMGFIX[p.h]].concat(p.im.filter(u=>nm(u)!==IMGFIX_SRC[p.h]));}
    p.buyable=!!(p.v&&p.price>0&&p.available);});
}
applyLive(LIVE);

const byId = Object.fromEntries(P.map(p=>[p.id,p]));
const CASE = 6;
const USUALS_HOME=[];
Object.assign(ic,{
  list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><rect x="5" y="4.5" width="14" height="16" rx="2"/><path d="M9 3.5h6v3H9zM8.5 11h7M8.5 14.5h7M8.5 18h4"/></svg>',
  filter:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h9M18 7h2M4 17h3M12 17h8"/><circle cx="15.5" cy="7" r="2.2"/><circle cx="9.5" cy="17" r="2.2"/></svg>',
  wa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4.5 19.5 6 15.6A7.5 7.5 0 1 1 9 18.6l-4.5.9Z"/><path d="M9.3 9.2c.3 2.3 2.2 4.4 4.6 5 .5.1.9-.2 1.1-.6l.3-.6-1.6-.8-.6.6c-1-.4-1.8-1.2-2.2-2.2l.6-.6-.8-1.6-.6.3c-.5.2-.8.6-.8 1.1Z" fill="currentColor" stroke="none"/></svg>'
});

/* ---------- product facets ---------- */
const TYPE = {vanilla:'Coffee and dessert syrups',caramel:'Coffee and dessert syrups',passion:'Fruit syrups',lime:'Fruit syrups',strawsyr:'Fruit syrups',raspsyr:'Fruit syrups',mojito:'Mocktail syrups',curacao:'Mocktail syrups',bubble:'Mocktail syrups',rose:'Floral syrups',
  mangopulp:'Tropical pulps',passionpulp:'Tropical pulps',strawpulp:'Berry pulps',pist30:'Pistachio creams',pistcrunch:'Pistachio creams',hazel:'Hazelnut creams',acai:'Açai sorbet',oat:'Oat milk',almond:'Almond milk',
  colombia:'Whole beans',beet:'Latte powders',vanice:'Soft-serve mixes',matchaice:'Soft-serve mixes',chocpowder:'Chocolate powder',callets:'Chocolate callets',granola:'Granola',stillw:'Still water',sparkw:'Sparkling water',coconutwater:'Coconut water'};
const PR = {vanilla:30,caramel:31,passion:32,mojito:33,curacao:34,rose:35,lime:36,strawsyr:37,raspsyr:38,bubble:39,mangopulp:45,passionpulp:46,strawpulp:47,pist30:90,pistcrunch:92,hazel:85,acai:110,oat:20,almond:22,colombia:70,beet:55,vanice:60,matchaice:62,chocpowder:50,callets:65,granola:28,stillw:8,sparkw:9,coconutwater:15};
const NW = {callets:10,stillw:9,sparkw:9,raspsyr:8,matchaice:7,vanice:7,strawpulp:6,granola:5,coconutwater:5};
P.forEach((p,i)=>{p.t=TYPE[p.id]||typeOf(p.c,p.n); p.pr=PR[p.id]||50; p.nw=NW[p.id]||0; p.ix=i;});
const BEST = ['acai','mangopulp','pistcrunch','vanilla','caramel','oat','passionpulp','pist30'];
const TRADE_BEST = ['mangopulp','vanilla','caramel','acai','oat','pist30','passionpulp','vanice'];
const short = n => n.replace(/^(Montone|MilkLab|Mai Dubai|Rubicon) /,'');
function packLabel(p){const size = /^\d/.test(p.s) && !p.s.startsWith('1 bag') ? ' · '+p.s.replace(/ (bottle|tub|carton|bag)$/,'')+' '+p.pk : ''; return `Sold by the case${size}`;}

const store={get(k,d){try{const v=localStorage.getItem('mt-'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('mt-'+k,JSON.stringify(v))}catch(e){}}};
const S = {mode:store.get('mode','home'),screen:'home',pid:'acai',coll:{t:'all',v:'all'},f:{sel:[],sort:'featured'},htab:'all',
  plan:{venue:'cafe',orders:150,days:7,freq:1,mix:{coffee:30,mocktail:8,smoothie:8,acai:3,milk:22,dessert:10}},
  img:0,qty:1,cases:1,cart:store.get('cart',[]),quote:store.get('quote',[]),qfreq:'Weekly',quoteDone:false,lastQuote:null,lastOrder:store.get('last',null),
  over:null,popStep:1,toast:null,q:'',sending:false};
S.cart=S.cart.filter(x=>byId[x.id]); S.quote=S.quote.filter(x=>byId[x.id]);
const WAN='971585528604';
const waLink=t=>'https://wa.me/'+WAN+'?text='+encodeURIComponent(t);
const fmt=n=>'AED '+n.toFixed(2);
const ext=(href,label,cls='link')=>`<a class="${cls}" href="${href}" target="_blank" rel="noopener">${label}</a>`;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const imgSrc=(k,w=600)=>{if(/^\/assets\//.test(k||'')) return k; const u=IMG[k]||(/^http/.test(k||'')?k:'');return u?u+(u.includes('?')?'&':'?')+'width='+w:'';};
let EAGER=0;
const img=(k,cls='',alt='',w,sizes)=>{const u=imgSrc(k,w); if(!u) return `<img alt="${esc(alt)}" class="${cls}">`; const ws=[300,600,900,1200,1600].filter(x=>x<=Math.max(w||600,600)*2); const loc=/^\/assets\//.test(k); const set=loc?(SMALL.has(k)?k.replace(/\.jpg$/,'-sm.jpg')+' 800w, '+k+' '+(LOCW[k]||1600)+'w':k+' 800w'):ws.map(x=>imgSrc(k,x)+' '+x+'w').join(', '); const eager=EAGER>0; if(eager) EAGER--; return `<img src="${u}" srcset="${set}" sizes="${sizes||'(min-width: 760px) 25vw, 50vw'}" alt="${esc(alt)}" class="${cls}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;};
const trade = () => S.mode==='trade';
const items = () => trade() ? S.quote : S.cart;
const qtyOf = id => (items().find(x=>x.id===id)||{}).q || 0;
const casesWord = n => n===1?'case':'cases';

function priceHTML(p){ if(trade()) return ''; return p.price>0?`<span class="price">${fmt(p.price)}</span>`:`<span class="soon">Price coming soon</span>`; }
function stepper(key,val,lg,unit){return `<span class="step${lg?' lg':''}"><button data-act="dec" data-k="${key}" aria-label="Decrease">${ic.minus}</button><output>${val}${unit?` <small>${unit}</small>`:''}</output><button data-act="inc" data-k="${key}" aria-label="Increase">${ic.plus}</button></span>`;}
function card(p){
  const head = `<button class="ph" data-act="pdp" data-id="${p.id}" aria-label="${esc(p.n)}">${img(p.im[0],'',p.n)}${p.o?`<span class="org">Made in ${p.o}</span>`:''}</button>
    <button class="nm" data-act="pdp" data-id="${p.id}">${esc(p.n)}</button>`;
  if(trade()){
    const q = qtyOf(p.id);
    return `<article class="card">${head}<span class="meta">${packLabel(p)}</span>
      ${q?`<div class="qin">${stepper('cart:'+p.id,q,false,casesWord(q))}</div>`:`<button class="qadd" data-act="add" data-id="${p.id}">${ic.plus} Add to quote</button>`}</article>`;
  }
  return `<article class="card">${head}
    <span class="meta">${[p.s,p.l.startsWith('See')?'':p.l+' shelf life'].filter(Boolean).join(' · ')}</span>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">${priceHTML(p)}
      ${p.buyable?` <button class="ib" style="width:44px;height:44px;border:1px solid var(--line)" data-act="add" data-id="${p.id}" aria-label="Add ${esc(p.n)} to cart">${ic.plus}</button>`:''}</div>
  </article>`;
}

/* ---------- v5: images, recipes, story ---------- */
Object.assign(IMG,{
  b01:CDN+'Montone_Category_Banner-01.jpg',b02:CDN+'Montone_Category_Banner-02_166dba10-8346-400e-b584-8027bb367af1.jpg',b03:CDN+'Montone_Category_Banner-03.jpg',b04:CDN+'Montone_Category_Banner-04.jpg',
  b05:CDN+'Montone_Category_Banner-05.jpg',b06:CDN+'Montone_Category_Banner-06.jpg',b07:CDN+'Montone_Category_Banner-07.jpg',b08:CDN+'Montone_Category_Banner-08.jpg',
  b09:CDN+'Montone_Category_Banner-09.jpg',b10:CDN+'Montone_Category_Banner-10.jpg',b11:CDN+'Montone_Category_Banner-11.jpg',
  d1:CDN+'Montone_Desktop_Banner_1.jpg',d2:CDN+'Montone_Desktop_Banner_2.jpg',d5:CDN+'Montone_Desktop_Banner_5.jpg',d6:CDN+'Montone_Desktop_Banner_6.jpg',
  m1:CDN+'Montone_Mobile_Banner_1.jpg',m2:CDN+'Montone_Mobile_Banner_2.jpg',m5:CDN+'Montone_Mobile_Banner_5.jpg',m6:CDN+'Montone_Mobile_Banner_6.jpg',
  founders:CDN+'DSC_9923.jpg',cafe1:CDN+'imgi_40_montone-specialty-blends_4c6832fd-47b7-4777-9763-fb91054d2e9e.jpg',cafe2:CDN+'imgi_39_montone-milks.jpg',cafe3:CDN+'imgi_41_montone-catalogue.jpg',
  kitchen:CDN+'Website_Text_Banner-01.jpg',sauce:CDN+'2_jpg.jpg'
});
const LOGO_IMG='<img src="/assets/img/montone-logo.png" alt="Montone" class="logo-img" width="800" height="544">';
const BRAND_LOGO={montone:'/assets/img/montone-logo.png',milklab:'/assets/img/milklab.png',maidubai:'/assets/img/maidubai.png',rubicon:'/assets/img/rubicon.png'};
const V7=n=>'/assets/img/v7/'+n+'.jpg';
const LOCW={};['hero-home-1','hero-home-2','hero-cafe-1','hero-cafe-2'].forEach(n=>LOCW[V7(n)]=2000);['venue-cafe','venue-restaurant','venue-hotel','venue-juice','venue-dessert','venue-bakery','venue-cloud','venue-office'].forEach(n=>LOCW[V7(n)]=1200);['purpose-bowls','purpose-bake','purpose-dairyfree','purpose-coffee','purpose-mocktail','purpose-kids'].forEach(n=>LOCW[V7(n)]=1080);
Object.values({a:'recipe-virgin-mojito',b:'recipe-mango-mania',c:'recipe-pistachio-rose',d:'recipe-the-sky',e:'recipe-red-velvet',f:'recipe-acai-smoothie',g:'recipe-caramel-coffee',h:'recipe-virgin-colada'}).forEach(n=>LOCW[V7(n)]=1080);LOCW[V7('season-pistachio')]=1600;
const SMALL=new Set(Object.keys(LOCW));
const CATIMG=Object.fromEntries(['syrups','pulps','creams','toppings','acai','milk','coffee','blends','softserve','choc','granola','water'].map(k=>[k,V7('cat-'+k)]));
CATS.milk[0]='Plant-based milks'; CATINTRO.milk='MilkLab barista milks: oat, almond, soy, coconut and macadamia, made for steaming.';
BRANDS.milklab.d='Plant-based barista milks';
const RECS=(window.RECIPES_DATA||[]);
/* New recipe photos (title start -> image) */
const RECNEW={'Virgin Mojito':'recipe-virgin-mojito','Mango Mania':'recipe-mango-mania','Pistachio Rose':'recipe-pistachio-rose','The Sky':'recipe-the-sky','Red Velvet':'recipe-red-velvet','Açaí Smoothie':'recipe-acai-smoothie','Caramel Coffee':'recipe-caramel-coffee','Virgin Colada':'recipe-virgin-colada'};
RECS.forEach(r=>{for(const [t,n] of Object.entries(RECNEW)) if(r.t.toLowerCase().startsWith(t.toLowerCase())) r.img='/assets/img/v7/'+n+'.jpg';});
const recBy=t=>RECS.find(r=>r.t.toLowerCase().startsWith(t.toLowerCase()))||{};
const recImg=t=>recBy(t).img||'';
const PURPIMG={coffee:V7('purpose-coffee'),mocktail:V7('purpose-mocktail'),bowls:V7('purpose-bowls'),bake:V7('purpose-bake'),dairyfree:V7('purpose-dairyfree'),kids:V7('purpose-kids')};
const VENIMG=Object.fromEntries(['cafe','restaurant','hotel','juice','dessert','bakery','cloud','office'].map(k=>[k,V7('venue-'+k)]));
/* Hero slides: edit the headline (h), line (p) and buttons (a) for each slide here */
const HERO_HOME=[
  {k:'hero-home-1',alt:'Montone caramel syrup and MilkLab oat milk',e:'For home kitchens',h:'The syrups, pulps, açai and creams UAE cafés use',p:'Order Montone products. We deliver everywhere in the UAE.',a:[['Shop all products','data-act="cat" data-c="all"'],['Shop for your café','data-act="mode" data-v="trade"','ghost']]},
  {k:'hero-home-2',alt:'Montone açai, mango pulp, syrup and pistachio cream',e:'Açai, pulps, creams and syrups',h:'Make café-style açai bowls and smoothies at home',p:'Delivered everywhere in the UAE.',a:[['Shop açai','data-act="cat" data-c="acai"'],['Shop fruit pulps','data-act="cat" data-c="pulps"','ghost']]}
];
const HERO_TRADE=[
  {k:'hero-cafe-1',dark:1,alt:'MilkLab plant milks and Montone syrups',e:'For cafés, restaurants and hotels',h:'Ingredients priced for your business',p:'Send your list and Montone replies with your prices on WhatsApp. No account needed.',a:[['Browse the catalogue','data-act="cat" data-c="all"'],['Plan quantities','data-act="go" data-s="planner"','ghost']]},
  {k:'hero-cafe-2',alt:'Montone açai, syrups and fruit pulps',e:'Free delivery and free samples',h:'Get one quote for your whole menu',p:'Syrups, pulps, açai and plant milks by the case.',a:[['Request a quote','data-act="go" data-s="quote"'],['Browse the catalogue','data-act="cat" data-c="all"','ghost']]}
];
const PROMOS=[['d5','m5','syrups','Syrups'],[V7('banner-pulps-desktop'),V7('banner-pulps-mobile'),'pulps','Fruit pulps'],['d2','m2','creams','Sweet creams'],[V7('banner-acai-desktop'),V7('banner-acai-mobile'),'acai','Açai'],['d1','m1','blends','Speciality blends'],['d6','m6','milk','Plant-based milks']];
const RCAT={'signature-syrups':'Signature syrups','signature-pulps':'Signature pulps','signature-acai':'Signature açai','sweet-creams':'Sweet creams','coffee-beans':'Coffee recipes','latest-insights':'For cafés'};

function heroCarousel(slides,o={}){
  const btn=([l,at,c])=>`<button class="btn${c?' '+c:''}" ${at}>${l}</button>`;
  return `<div class="hcar" data-n="${slides.length}" role="region" aria-roledescription="carousel" aria-label="Featured">${slides.map((x,i)=>`<div class="hs${i===0?' on':''}${x.dark?' dark':''}${x.darkall?' darkall':''}" aria-hidden="${i!==0}">
      <picture><source media="(min-width: 760px)" srcset="${V7(x.k+'-wide-sm')} 1000w, ${V7(x.k+'-wide')} 1942w" sizes="100vw"><img class="hfg" src="${V7(x.k+'-phone')}" alt="${esc(x.alt||'')}" ${i===0&&!o.h2?'fetchpriority="high"':'loading="lazy"'} decoding="async"></picture>
      <div class="ht"><div class="ht-in">${x.e?`<span class="hk">${x.e}</span>`:''}${i===0&&!o.h2?`<h1>${x.h}</h1>`:`<h2 class="h1">${x.h}</h2>`}<p>${x.p}</p><div class="cta">${x.a.map(btn).join('')}</div></div></div>
    </div>`).join('')}
    ${slides.length>1?`<button class="hnav prev" data-act="hslide" data-d="-1" aria-label="Previous slide">‹</button><button class="hnav next" data-act="hslide" data-d="1" aria-label="Next slide">›</button>
    <div class="hdots">${slides.map((_,i)=>`<button class="${i===0?'on':''}" data-act="hslide" data-i="${i}" aria-label="Slide ${i+1}"></button>`).join('')}</div>`:''}</div>`;
}
/* Promo banners: edit label (e), headline (h), line (p) and button (a) here */
const PROMO_SLIDES=[
  {k:'promo-syrups',alt:'Montone syrups with an iced latte and a mocktail',e:'Montone syrups',h:'Flavour every latte, mocktail and shake',p:'Vanilla, mango, mint, blue curaçao, passion fruit, blueberry and more.',a:[['Shop syrups','data-act="cat" data-c="syrups"']]},
  {k:'promo-pulps',darkall:1,alt:'Montone fruit purees with mango and strawberry smoothies',e:'Montone fruit pulps',h:'Blend real fruit smoothies in minutes',p:'Passion fruit, strawberry and mango, ready to pour.',a:[['Shop fruit pulps','data-act="cat" data-c="pulps"']]},
  {k:'promo-creams',alt:'Montone sweet creams with a croissant, waffle and milkshake',e:'Montone sweet creams',h:'Turn croissants, waffles and shakes into dessert',p:'Hazelnut, biscuit, Ke Bueno, coconut crunch and peanut.',a:[['Shop sweet creams','data-act="cat" data-c="creams"']]},
  {k:'promo-acai',alt:'Montone açai puree and classic granola with an açai bowl',e:'Montone açai',h:'Make café-style açai bowls at home',p:'Açai puree with guaraná and classic granola.',a:[['Shop açai','data-act="cat" data-c="acai"']]},
  {k:'promo-blends',alt:'Montone matcha, beetroot and butterfly pea lattes',e:'Montone speciality blends',h:'Make matcha, pink and blue lattes at home',p:'Matcha, beetroot and butterfly pea powders.',a:[['Shop speciality blends','data-act="cat" data-c="blends"']]},
  {k:'promo-milk',dark:1,alt:'MilkLab almond, macadamia, soy and oat milk with a flat white',e:'MilkLab plant-based milks',h:'Get barista-style foam without dairy',p:'Almond, macadamia, soy and oat, made for coffee.',a:[['Shop plant-based milks','data-act="cat" data-c="milk"']]}
];
function promoStrip(){
  return `<section class="hero promo-hero" aria-label="Featured ranges">${heroCarousel(PROMO_SLIDES,{h2:true})}</section>`;
}
function recCard(r){
  return `<a class="rcard2" href="/recipes/${r.h}" data-act="recipe" data-h="${r.h}"><i>${r.img?img(r.img,'',r.t.split(' — ')[0],600,'(min-width: 760px) 25vw, 70vw'):''}</i><small>${esc(RCAT[r.blog]||'')}</small><b>${esc(r.t.split(' — ')[0])}</b></a>`;
}
function storyBlock(){
  return `<section class="s story"><div class="wrap"><div class="story-in">
    <div class="story-im">${img('founders','','Stefania and Walter, founders of Montone',900,'(min-width: 760px) 45vw, 100vw')}</div>
    <div class="story-t"><h2>From a Dubai idea to a made-in-UAE range</h2>
      <p>Stefania and Walter founded Montone in Dubai to bring high quality food and ingredients to the UAE's cafés, hotels and restaurants. We started by importing from around the world. Today 70% of our range is made here in the UAE, and we are working towards becoming a fully made-in-UAE company.</p>
      <a class="btn ghost" href="/pages/our-story" data-act="go" data-s="story">Read our story</a></div>
  </div></div></section>`;
}
function storyPage(){
  return `<div class="wrap"><nav class="crumb"><button data-act="go" data-s="home">Home</button>/<span>Our story</span></nav></div>
  <section class="s" style="padding-top:8px"><div class="wrap"><div class="story-in">
    <div class="story-im">${(EAGER=1,'')}${img('founders','','Stefania and Walter, founders of Montone',1200,'(min-width: 760px) 50vw, 100vw')}</div>
    <div class="story-t"><span class="kick">Our story</span><h1>We are Stefania and Walter</h1>
      <p>We founded Montone in Dubai with a clear vision: to bring high quality food and ingredients to the HoReCa sector in the UAE.</p>
      <p>In the early stages, our entire range was sourced from international suppliers. As we grew, we saw the importance of local production, not only for consistency and freshness, but also to support the UAE's growing community of entrepreneurs and small businesses. Sharing this vision, we made the strategic decision to invest in local manufacturing.</p></div>
  </div></div></section>
  <section class="s" style="padding-top:0"><div class="wrap"><div class="growth"><div><b>70%</b><span>of our product range is proudly produced in the UAE</span></div>
    <p>This milestone reflects our commitment to quality, innovation and the local economy we are proud to be part of. Our goal is to become a fully made-in-UAE company.</p></div></div></section>
  <section class="s" style="padding-top:0"><div class="wrap"><div class="vals">
    <div class="val">${img('cafe1','','',700)}<h3>What we do</h3><p>Montone supplies premium food and beverage products to coffee shops, hotels and restaurants across the UAE. Our range is curated for the changing needs of the HoReCa industry.</p></div>
    <div class="val">${img('cafe2','','',700)}<h3>Our added value</h3><p>We go beyond supply and partner with our clients on their success:</p><ul><li>Menu development and concept support</li><li>Barista training and skill development</li><li>Tailored solutions for HoReCa businesses</li></ul></div>
  </div></div></section>
  <section class="s" style="padding-top:0"><div class="wrap"><div class="band"><div><h2>Work with Montone</h2><p>Tell us about your café, hotel or restaurant and we will put together a quote for your menu.</p></div><button class="btn" data-act="tradego" data-s="home">Get a trade quote</button></div></div></section>`;
}
function contactPage(){
  const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Montone, Al Quoz Industrial Area 2, Street 17a, Warehouse C17, Dubai');
  return `<div class="wrap"><nav class="crumb"><button data-act="go" data-s="home">Home</button>/<span>Contact</span></nav>
    <div class="lhead"><h1>Contact us</h1><p class="muted">We'd love to hear from you, whether you're ordering for home, running a café, or have a product you'd like to work on with us.</p></div>
    <div class="contact">
      <div class="cbox"><h3>WhatsApp</h3><p>The fastest way to reach us for orders and quotes.</p>${ext(waLink('Hello Montone'),ic.chat+' '+WA,'btn wa')}</div>
      <div class="cbox"><h3>Call or email</h3><p><a href="tel:+97142621391">04 262 1391</a><br><a href="mailto:info@montone.ae">info@montone.ae</a></p><p class="muted">9 am to 6 pm, Monday to Saturday</p></div>
      <div class="cbox"><h3>Visit</h3><p>Al Quoz Industrial Area 2<br>Street 17a, Warehouse C17<br>Dubai, UAE</p>${ext(maps,'Open in Google Maps')}</div>
      <div class="cbox"><h3>Follow us</h3><p>${ext('https://www.instagram.com/montone.ae/','Instagram')}<br>${ext('https://www.facebook.com/montoneuae/','Facebook')}<br>${ext('https://www.linkedin.com/company/montone-uae','LinkedIn')}</p></div>
    </div></div>`;
}
function recipesPage(){
  const f=S.rcat||'all', cats=['all',...Object.keys(RCAT).filter(k=>RECS.some(r=>r.blog===k))];
  const list=RECS.filter(r=>f==='all'||r.blog===f);
  return `<div class="wrap"><nav class="crumb"><button data-act="go" data-s="home">Home</button>/<span>Recipes</span></nav>
    <div class="lhead"><h1>Recipes</h1><p class="muted">Drinks and desserts from the Montone kitchen, made with our syrups, pulps, creams and açai.</p></div>
    <div class="tabs" role="tablist">${cats.map(k=>`<button class="tab" role="tab" aria-selected="${k===f}" data-act="rcat" data-v="${k}">${k==='all'?'All recipes':RCAT[k]}<small>${k==='all'?RECS.length:RECS.filter(r=>r.blog===k).length}</small></button>`).join('')}</div>
    <div class="rgrid">${list.map(recCard).join('')}</div></div>`;
}
/* recipe wording that names a Montone product differently */
const REC_ALIAS={'raspberry fruit pur':'montone-red-raspberry-pulp','açaí':'montone-acai-with-guarana'};
function recipeProducts(r){
  const txt=(r.t+' '+r.html).toLowerCase().replace(/<[^>]+>/g,' ');
  return P.filter(p=>['syrups','pulps','creams','acai','milk','toppings','blends','coffee'].includes(p.c)).filter(p=>{
    const k=short(p.n).toLowerCase().replace(/\s*\d+%|\(.*?\)/g,'').replace(/\bwith guaran[aá]\b/,'').trim();
    return (k.length>3 && txt.includes(k)) || Object.entries(REC_ALIAS).some(([w,h])=>h===p.h&&txt.includes(w));
  }).slice(0,6);
}
function mainProduct(r,prods){
  if(!prods.length) return null;
  const txt=(r.html||'').toLowerCase().replace(/<[^>]+>/g,' '); const s0=Math.max(0,txt.indexOf('ingredients'));
  const pos=p=>{const k=short(p.n).toLowerCase().replace(/\s*\d+%|\(.*?\)/g,'').replace(/\bwith guaran[aá]\b/,'').trim(); const i=txt.indexOf(k,s0); return i<0?1e9:i;};
  const tl=r.t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); const inT=p=>tl.includes(p.c==='acai'?'acai':'§')?0:1;
  const posA=p=>{const al=Object.entries(REC_ALIAS).find(([w,h])=>h===p.h); return al?Math.min(pos(p),txt.indexOf(al[0],s0)<0?1e9:txt.indexOf(al[0],s0)):pos(p);};
  return prods.slice().sort((a,b)=>inT(a)-inT(b)||posA(a)-posA(b))[0];
}
/* recipe photos that already show the Montone product */
const REC_HAS_PACK=new Set(['Virgin Mojito','Mango Mania','Pistachio Rose','The Sky','Açaí Smoothie','Virgin Colada']);
/* recipes made with Scyavuru creams, which montone.ae does not sell: no product badge */
const REC_NO_BADGE=['caramel-coffee','kinder-coffee','speculous-milkshake','saffron-milkshake','red-velvet-milkshake'];
function recipePage(){
  const r=RECS.find(x=>x.h===S.rh)||RECS[0]; const [title,sub]=r.t.split(' — '); const prods=recipeProducts(r);
  const more=RECS.filter(x=>x.blog===r.blog&&x.h!==r.h).slice(0,4);
  return `<div class="wrap"><nav class="crumb"><button data-act="go" data-s="home">Home</button>/<a href="/recipes" data-act="go" data-s="recipes">Recipes</a>/<span>${esc(title)}</span></nav>
    ${(()=>{const mp=mainProduct(r,prods); const has=[...REC_HAS_PACK].some(t=>r.t.toLowerCase().startsWith(t.toLowerCase()))||REC_NO_BADGE.some(x=>r.h.startsWith(x));
      return `<article class="recipe-pg"><div class="rp-im">${r.img?(EAGER=1,img(r.img,'',title,1200,'(min-width: 760px) 55vw, 100vw')):''}${mp&&!has?`<button class="rp-prod" data-act="pdp" data-id="${mp.id}"><span class="rp-pi">${img(mp.im[0],'',mp.n,300,'120px')}</span><span class="rp-pt"><small>Made with</small><b>${esc(short(mp.n))}</b><em>View product</em></span></button>`:''}</div>`;})()}
      <div class="rp-t"><span class="kick">${esc(RCAT[r.blog]||'')}</span><h1>${esc(title)}</h1>${sub?`<p class="lede">${esc(sub)}</p>`:''}<div class="rp-body">${r.html}</div></div></article>
    ${prods.length?`<section class="s"><div class="sh"><div><h2>${trade()?'Add the ingredients to your quote':'Shop the ingredients'}</h2></div></div><div class="grid">${prods.map(card).join('')}</div></section>`:''}
    ${more.length?`<section class="s" style="padding-top:0"><div class="sh"><div><h2>More ${esc((RCAT[r.blog]||'recipes').toLowerCase())}</h2></div><a class="link" href="/recipes" data-act="go" data-s="recipes">All recipes</a></div><div class="rgrid">${more.map(recCard).join('')}</div></section>`:''}
  </div>`;
}
function zoomView(){
  const p=byId[S.pid]; if(!p) return ''; const n=p.im.length, i=((S.zi||0)%n+n)%n, k=p.im[i];
  const src=/^\/assets\//.test(k)?k:imgSrc(k,2000);
  return `<div class="zoomv" role="dialog" aria-label="${esc(p.n)} images">
    <div class="zbar"><span>${i+1} / ${n}</span><button class="ib zx" data-act="close" aria-label="Close">${ic.x}</button></div>
    <div class="zstage${S.zin?' in':''}" data-act="zin"><img src="${src}" alt="${esc(p.n)} image ${i+1}" draggable="false"></div>
    ${n>1?`<button class="znav prev" data-act="zgo" data-d="-1" aria-label="Previous image">‹</button><button class="znav next" data-act="zgo" data-d="1" aria-label="Next image">›</button>
    <div class="zthumbs">${p.im.map((x,j)=>`<button data-act="zgo" data-i="${j}" aria-current="${j===i}" aria-label="Image ${j+1}">${img(x,'','',160,'56px')}</button>`).join('')}</div>`:''}
    <p class="zhelp">${S.zin?'Tap again to zoom out':'Tap the image to zoom in'}</p>
  </div>`;
}
function waFloat(){
  return `<a class="wafloat" href="${waLink('Hello Montone')}" target="_blank" rel="noopener" aria-label="Chat with Montone on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.3 1.4 3.5c.2.2 2.4 3.6 5.8 5.1 2.2.9 3 1 4.1.8.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.3z"/></svg></a>`;
}
function hShow(c,i){const n=+c.dataset.n; i=((i%n)+n)%n; c.dataset.i=i; c.querySelectorAll('.hs').forEach((s,j)=>{s.classList.toggle('on',j===i); s.setAttribute('aria-hidden',String(j!==i));}); c.querySelectorAll('.hdots button').forEach((d,j)=>d.classList.toggle('on',j===i));}
setInterval(()=>{ if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return; document.querySelectorAll('.hcar').forEach(c=>{ if(+c.dataset.n<2||c.matches(':hover')||c.contains(document.activeElement)) return; hShow(c,(+c.dataset.i||0)+1); }); },6000);
setInterval(()=>{ document.querySelectorAll('.pstrip').forEach(s=>{ if(s.matches(':hover')||s.dataset.touch) return; const w=s.clientWidth; const max=s.scrollWidth-w-4; s.scrollTo({left: s.scrollLeft>=max?0:s.scrollLeft+w, behavior:'smooth'}); }); },5500);
document.addEventListener('touchstart',e=>{const s=e.target.closest&&e.target.closest('.pstrip'); if(s) s.dataset.touch='1';},{passive:true});

/* ---------- header / footer ---------- */
function header(){
  const count = trade() ? S.quote.length : S.cart.reduce((a,c)=>a+c.q,0);
  const ann = trade() ? 'Free delivery across the UAE · Customised quotes · Free samples'
    : 'We deliver everywhere in the UAE';
  const nav = trade()
    ? `<button data-act="cat" data-c="all">Catalogue</button><button data-act="venue" data-v="cafe">Shop by venue</button><button data-act="go" data-s="planner">Order planner</button><button data-act="anchor" data-a="how">How quotes work</button><a href="/pages/our-story" data-act="go" data-s="story">Our story</a>`
    : `<button data-act="cat" data-c="all">Shop all</button><button data-act="cat" data-c="syrups">Syrups</button><button data-act="cat" data-c="pulps">Fruit pulps</button><button data-act="cat" data-c="creams">Sweet creams</button><button class="nav-x" data-act="cat" data-c="acai">Açai</button><button class="nav-x" data-act="cat" data-c="milk">Plant-based milks</button><a href="/recipes" data-act="go" data-s="recipes">Recipes</a><a href="/pages/our-story" data-act="go" data-s="story">Our story</a>`;
  const icons = `<button class="ib" data-act="search" aria-label="Search">${ic.search}</button>` + (trade()
    ? `<button class="ib" data-act="go" data-s="cart" aria-label="Quote list">${ic.list}${count?`<span class="badge">${count}</span>`:''}</button>`
    : `<button class="ib" data-act="go" data-s="cart" aria-label="Cart">${ic.bag}${count?`<span class="badge">${count}</span>`:''}</button>`);
  const sw = `<span class="segl">Shopping for</span><button data-act="mode" data-v="home" aria-pressed="${!trade()}">For home</button><button data-act="mode" data-v="trade" aria-pressed="${trade()}">For your café</button>`;
  return `<div class="ann">${ann}</div>
  <header class="hd"><div class="wrap" style="position:relative">
    <div class="hd-row">
      <div style="display:flex;align-items:center;gap:2px"><button class="ib menu-btn" data-act="menu" aria-label="Menu">${ic.menu}</button><a class="logo" href="/" data-act="go" data-s="home" aria-label="Montone home">${LOGO_IMG}</a></div>
      <nav class="nav" aria-label="Main">${nav}</nav>
      <div class="icons"><div class="seg modesm" role="group" aria-label="Who are you buying for?">${sw}</div>${icons}</div>
    </div>
    <div class="modebar" role="group" aria-label="Who are you buying for?">${sw}</div>
  </div></header>`;
}
function footer(){
  const L=(h,t)=>`<li><a href="${h}" target="_blank" rel="noopener">${t}</a></li>`, I=(a,t,x='')=>`<li><button data-act="${a}" ${x}>${t}</button></li>`, G=(s,t,h)=>`<li><a href="${h}" data-act="go" data-s="${s}">${t}</a></li>`;
  return `<footer class="ft"><div class="wrap">
    <div class="ft-top"><div class="ft-brand"><span class="logo">${LOGO_IMG}</span>
      <p>Syrups, fruit pulps, sweet creams and plant milks for home kitchens and cafés, delivered across the UAE.</p></div>
      <div class="ft-news"><b>Recipes and new launches</b><form class="news" id="ftform" novalidate><input id="ftmail" type="email" placeholder="Your email address" aria-label="Email" required><button type="submit">Join</button></form><p class="fine" id="ftmsg" style="margin:0" hidden></p></div></div>
    <div class="ft-cols">
      <div><h4>Shop</h4><ul>${I('cat','Syrups','data-c="syrups"')}${I('cat','Fruit pulps','data-c="pulps"')}${I('cat','Sweet creams','data-c="creams"')}${I('cat','Plant-based milks','data-c="milk"')}${I('cat','Shop all','data-c="all"')}</ul></div>
      <div><h4>For cafés</h4><ul>${I('tradego','Request a quote','data-s="quote"')}${I('tradego','Order planner','data-s="planner"')}${I('venue','Shop by venue','data-v="cafe"')}</ul></div>
      <div><h4>Montone</h4><ul>${G('story','Our story','/pages/our-story')}${G('recipes','Recipes','/recipes')}${G('contact','Contact','/pages/contact')}${L('https://montone.ae/policies/shipping-policy','Shipping policy')}${L('https://montone.ae/policies/privacy-policy','Privacy policy')}</ul></div>
      <div><h4>Talk to us</h4><ul>${L('https://wa.me/'+WAN,'WhatsApp '+WA)}<li><a href="tel:+97142621391">Call 04 262 1391</a></li><li><a href="mailto:info@montone.ae">info@montone.ae</a></li>${L('https://www.instagram.com/montone.ae/','Instagram')}${L('https://www.facebook.com/montoneuae/','Facebook')}${L('https://www.linkedin.com/company/montone-uae','LinkedIn')}</ul></div>
    </div>
    <div class="legal"><span>© ${new Date().getFullYear()} Montone · Al Quoz Industrial Area 2, Dubai</span><span>Developed by McCollins Media</span></div>
  </div></footer>`;
}

/* ---------- shared blocks ---------- */
function catsRail(){
  return `<div class="cats">${Object.entries(CATS).map(([k,[n]])=>`<button class="cat${k==='toppings'?' cat-pk':''}" data-act="cat" data-c="${k}"><i>${img(CATIMG[k],'',n,400,'160px')}</i><span>${n}</span></button>`).join('')}</div>`;
}
function ticker(){
  if(!trade()) return '';
  const t = ['Free delivery across the UAE','Delivery everywhere in the UAE','Customised quote','No account needed','Free samples'];
  const row = t.map(x=>`<span>${x}</span>`).join('');
  return `<div class="ticker tk-trade" aria-label="Highlights"><div>${row}${row}${row}</div></div>`;
}
function brandStrip(){
  return `<section class="s"><div class="wrap"><div class="sh"><div><h2>Our brands</h2><p>Montone's own range and the brands it distributes in the UAE.</p></div></div>
    <div class="brands">${Object.entries(BRANDS).map(([k,b])=>{const n=P.filter(p=>p.b===k).length;return `<button class="brand" data-act="brand" data-v="${k}" aria-label="${b.n}"><span class="bl"><img src="${BRAND_LOGO[k]}" alt="${b.n}" loading="lazy"></span><small>${b.d} · ${n} product${n>1?'s':''}</small></button>`}).join('')}</div>
  </div></section>`;
}
function stack(ids){return ids.map(i=>img(i,'','')).join('');}
function purposeTiles(){return `<div class="purp">${Object.entries(PURP).map(([k,x])=>`<button class="ptile" data-act="purpose" data-v="${k}"><i>${img(PURPIMG[k],'',x.n,700,'(min-width: 760px) 33vw, 75vw')}</i><b>${x.n}</b><span>${x.d}</span></button>`).join('')}</div>`;}
function venueTiles(){return `<div class="venues">${Object.entries(VEN).map(([k,x])=>`<button class="venue" data-act="venue" data-v="${k}"><span class="vi">${img(VENIMG[k],'',x.n,600,'(min-width: 760px) 25vw, 50vw')}</span><span class="vt"><b>${x.n}</b><span>${x.d}</span></span></button>`).join('')}</div>`;}

/* ---------- home: for home ---------- */
const BUNDLES = [
  {n:'Home barista set',ids:['vanilla','caramel','oat']},
  {n:'Mocktail trio',ids:['mojito','passion','curacao']},
  {n:'Açai bowl kit',ids:['acai','granola','mangopulp']}
];
const RB='https://montone.ae/blogs/signature-syrups/';
const RECIPES = [['Virgin mojito','Signature syrups','mojito','#e9f0e6',RB+'virgin-mojito-a-classic-refresher-with-mint-and-lime'],['The Sky cocktail','Signature syrups','curacao','#e7eef4',RB+'the-sky-cocktail-a-tropical-breeze-in-every-sip'],['The Red Cup','Signature syrups','rose','#f5e9ec',RB+'the-red-cup-a-bold-fusion-of-floral-berry-and-spice'],['Raspberry mint','Signature syrups','raspsyr','#f4e8ea',RB+'raspberry-mint-a-cool-and-fruity-refresher']];
function setBuy(ids,label){const ps=ids.map(i=>byId[i]);const ok=ps.every(p=>p&&p.buyable);const sum=ps.reduce((a,p)=>a+((p&&p.price)||0),0);return ok?`<span class="price">${fmt(sum)}</span><button class="btn sm" data-act="addset" data-ids="${ids.join(',')}">${label}</button>`:`<span class="soon">Price coming soon</span>`;}
USUALS_HOME.length;
function homeHome(){
  let top='';
  const LO=(S.lastOrder&&S.lastOrder.items||[]).filter(x=>byId[x.id]);
  if(LO.length) top=`<div class="greet"><div class="sh" style="margin:0"><div><h2>Welcome back</h2><p>Your last order, ready to add again.</p></div>${LO.some(x=>byId[x.id].buyable)?`<button class="btn sm" data-act="reorder">Add all again</button>`:''}</div>
      <div class="row">${LO.map(x=>{const p=byId[x.id];return `<div class="mini">${img(p.im[0],'',p.n,160)}<div><b>${esc(short(p.n))}</b><small>Ordered ${esc(S.lastOrder.date)}</small><br>${p.buyable?`<button class="link" style="font-size:12.5px;padding:6px 0" data-act="add" data-id="${p.id}">Add again</button>`:''}</div></div>`}).join('')}</div></div>`;
  return `<div class="wrap">${top}
    <section class="hero">${heroCarousel(HERO_HOME)}</section>
  </div>
  <section class="s cats-s"><div class="wrap"><div class="sh"><div><h2>Shop by category</h2></div><button class="link" data-act="cat" data-c="all">Shop all</button></div>${catsRail()}</div></section>
  ${promoStrip()}
  ${brandStrip()}
  <section class="s" style="padding-top:0"><div class="wrap"><div class="sh"><div><h2>Shop by purpose</h2><p>Start from what you want to make.</p></div></div>${purposeTiles()}</div></section>
  <section class="s" style="padding-top:0" id="best"><div class="wrap"><div class="sh"><div><h2>Where to start</h2><p>Eight products from across the range.</p></div><button class="link" data-act="cat" data-c="all">Shop all</button></div>
    <div class="grid">${BEST.map(id=>card(byId[id])).join('')}</div></div></section>
  <section class="s" style="padding-top:0"><div class="wrap"><div class="sh"><div><h2>Bundles</h2><p>Sets for coffee, mocktails and açai bowls.</p></div></div>
    <div class="bundles">${BUNDLES.map(b=>`<article class="bundle"><div class="st">${stack(b.ids.map(i=>byId[i].im[0]))}</div><div><b>${b.n}</b><ul>${b.ids.map(i=>`<li>${esc(byId[i].n)}</li>`).join('')}</ul><div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">${setBuy(b.ids,'Add set')}</div></div></article>`).join('')}</div></div></section>
  <section class="s" style="padding-top:0"><div class="wrap"><div class="season">
    <div class="t"><h2>Pistachio lattes for cooler evenings</h2><p>Stir a spoon of Montone pistachio cream into steamed MilkLab oat.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">${setBuy(['pist30','oat'],'Add both to cart')}<button class="link" data-act="pdp" data-id="pist30">See pistachio cream</button></div></div>
    <div class="im photo">${img(V7('season-pistachio'),'','Pistachio latte with Montone pistachio cream and MilkLab oat',900,'(min-width: 760px) 50vw, 100vw')}</div>
  </div></div></section>
  <section class="s" style="padding-top:0" id="recipes"><div class="wrap"><div class="sh"><div><h2>Recipes from the Montone kitchen</h2><p>Drinks and desserts made with Montone products.</p></div><a class="link" href="/recipes" data-act="go" data-s="recipes">All recipes</a></div>
    <div class="recipes">${['Virgin Mojito','Mango Mania','Pistachio Rose','The Sky','Red Velvet','Açaí Smoothie','Caramel Coffee','Virgin Colada'].map(t=>recBy(t)).filter(r=>r.h).map(recCard).join('')}</div></div></section>
  ${storyBlock()}
  <section class="s" style="padding-top:0"><div class="wrap"><div class="band"><div><h2>Trade prices for cafés and restaurants</h2><p>Switch to café view, add products by the case and send the list. Montone replies with prices for your business.</p></div><button class="btn" data-act="mode" data-v="trade">Get a trade quote</button></div></div></section>`;
}

/* ---------- home: for your café ---------- */
function planTeaser(){
  const save=S.plan; S.plan={venue:'cafe',orders:150,days:7,freq:1,mix:{...VEN.cafe.mix}}; const tot=planCalc().reduce((a,x)=>a+x.cases,0); S.plan=save;
  return `<div class="pl-teaser"><div><h2>Work out how much to order</h2><p class="muted" style="margin:8px 0 0;max-width:52ch">Enter your orders per day and your menu. The planner works out cases per delivery and adds them to your quote list.</p></div>
    <div style="display:grid;gap:12px;justify-items:start"><div class="eg"><span>Example: café, 150 orders a day<b>${tot} cases a week</b></span></div><button class="btn" data-act="go" data-s="planner">Open the order planner</button></div></div>`;
}
function howSteps(){
  return `<ol class="steps" style="padding:0;margin:0">
    <li><div><b>Build your list</b><span>Add products by the case from the catalogue, or let the order planner suggest quantities.</span></div></li>
    <li><div><b>Send it with your business details</b><span>Your business name and a contact number. No account or password.</span></div></li>
    <li><div><b>Get your prices</b><span>Montone replies on WhatsApp within one working day. Confirm the quote and delivery is booked.</span></div></li>
  </ol>`;
}
function tradeHome(){
  const tab=S.htab;
  const list=(tab==='all'?TRADE_BEST.map(i=>byId[i]):P.filter(p=>p.c===tab)).slice(0,8);
  const tabs=[['all','Popular'],...Object.entries(CATS).map(([k,[n]])=>[k,n])];
  return `<div class="wrap">
    <section class="hero">${heroCarousel(HERO_TRADE)}</section>
    <div class="benefits">
      <div><b>Prices for your volume</b><span>Every business gets its own quote.</span></div>
      <div><b>No account needed</b><span>Send your list with your business details.</span></div>
      <div><b>Reply in one working day</b><span>On WhatsApp, with prices and delivery days.</span></div>
      <div><b>Free samples</b><span>Test new menu items before you commit.</span></div>
    </div>
  </div>
  <section class="s"><div class="wrap"><div class="sh"><div><h2>Catalogue</h2><p>Add products to your quote list by the case.</p></div><button class="link" data-act="cat" data-c="${tab}">View all</button></div>
    <div class="tabs" role="tablist" aria-label="Categories">${tabs.map(([k,n])=>`<button class="tab" role="tab" aria-selected="${k===tab}" data-act="htab" data-v="${k}">${n}</button>`).join('')}</div>
    <div class="grid" style="margin-top:20px">${list.map(card).join('')}</div></div></section>
  <section class="s" style="padding-top:0" id="how"><div class="wrap"><div class="sh"><div><h2>How quotes work</h2></div></div>${howSteps()}<div class="how-start"><button class="btn lg" data-act="cat" data-c="all">Start a quote list</button></div></div></section>
  <section class="s" style="padding-top:0"><div class="wrap"><div class="sh"><div><h2>Shop by venue</h2><p>A starter range picked for how your kitchen works.</p></div></div>${venueTiles()}</div></section>
  <section class="s" style="padding-top:0"><div class="wrap">${planTeaser()}</div></section>
  ${brandStrip()}
  ${storyBlock()}
  <section class="s" style="padding-top:0"><div class="wrap"><div class="band"><div><h2>Free samples for new menus</h2><p>Ask for samples and recipe cards for your team on WhatsApp.</p></div>${ext(waLink('Hello Montone, I would like samples for a new menu.'),'Request samples','btn')}</div></div></section>`;
}

/* ---------- listing: tabs, filter, sort ---------- */
function sortOpts(field){
  const g = field==='t' ? 'Product type' : 'Category';
  return trade()
    ? [['featured','Featured'],['az','Name, A to Z'],['za','Name, Z to A'],['group',g],['new','Newest']]
    : [['featured','Featured'],['best','Bestselling'],['price-asc','Price, low to high'],['price-desc','Price, high to low'],['az','Name, A to Z'],['group',g],['new','Newest']];
}
function catTabs(){return [['all','All products',P.length],...Object.entries(CATS).map(([k,[n]])=>[k,n,P.filter(p=>p.c===k).length])];}
const pv=p=>p.price>0?p.price:Infinity;
function listData(){
  const c=S.coll; let d;
  if(c.t==='purpose'){const x=PURP[c.v]; d={base:x.ids.map(i=>byId[i]),title:x.n,intro:x.d+'.',crumb:'Shop by purpose',tabs:Object.entries(PURP).map(([k,y])=>[k,y.n,y.ids.length]),tact:'purpose',field:'c'};}
  else if(c.t==='brand'){const x=BRANDS[c.v]; d={base:P.filter(p=>p.b===c.v),title:x.n,intro:x.d+'.',crumb:'Brands',tabs:Object.entries(BRANDS).map(([k,y])=>[k,y.n,P.filter(p=>p.b===k).length]),tact:'brand',field:'c'};}
  else if(c.t==='venue'){const x=VEN[c.v]; d={base:x.ids.map(i=>byId[i]),title:'For '+x.n.toLowerCase(),intro:x.d+'. A starter range for this kind of venue.',crumb:'Shop by venue',tabs:Object.entries(VEN).map(([k,y])=>[k,y.n,y.ids.length]),tact:'venue',field:'c'};}
  else if(c.t==='cat'){d={base:P.filter(p=>p.c===c.v),title:CATS[c.v][0],intro:CATINTRO[c.v],crumb:trade()?'Catalogue':'Shop',tabs:catTabs(),tact:'cat',field:'t'};}
  else d={base:P.slice(),title:trade()?'Catalogue':'All products',intro:trade()?'Everything Montone supplies. Add what you need to your quote list by the case.':'The full Montone range, delivered across the UAE.',crumb:trade()?'Catalogue':'Shop',tabs:catTabs(),tact:'cat',field:'c'};
  d.cur = c.t==='all' ? 'all' : c.v;
  const seen=[]; d.base.forEach(p=>{const v=p[d.field]; if(!seen.includes(v)) seen.push(v);});
  if(d.field==='c') seen.sort((a,b)=>CATORDER.indexOf(a)-CATORDER.indexOf(b));
  d.opts = seen.map(v=>[v, d.field==='c'?CATS[v][0]:v, d.base.filter(p=>p[d.field]===v).length]);
  d.flabel = d.field==='t' ? 'Product type' : 'Category';
  d.sel = S.f.sel.filter(v=>seen.includes(v));
  let shown = d.sel.length ? d.base.filter(p=>d.sel.includes(p[d.field])) : d.base.slice();
  const s=S.f.sort, gi=p=> d.field==='c' ? CATORDER.indexOf(p.c) : seen.indexOf(p.t);
  const by={best:(a,b)=>((BEST.indexOf(a.id)+1)||99)-((BEST.indexOf(b.id)+1)||99),'price-asc':(a,b)=>pv(a)-pv(b),'price-desc':(a,b)=>pv(b)-pv(a),az:(a,b)=>short(a.n).localeCompare(short(b.n)),za:(a,b)=>short(b.n).localeCompare(short(a.n)),group:(a,b)=>gi(a)-gi(b)||short(a.n).localeCompare(short(b.n)),new:(a,b)=>b.nw-a.nw||a.ix-b.ix}[s];
  if(by) shown.sort(by);
  d.shown=shown; d.sorts=sortOpts(d.field);
  return d;
}
function facetList(d,pre){
  return d.opts.map(([v,label,n])=>`<label class="fopt" for="${pre}-${esc(v).replace(/\W+/g,'')}"><input type="checkbox" class="fchk" id="${pre}-${esc(v).replace(/\W+/g,'')}" data-f="${esc(v)}" ${d.sel.includes(v)?'checked':''}><span>${esc(label)}</span><small>${n}</small></label>`).join('');
}
function resultsGrid(d){
  if(!d.shown.length) return `<div class="noresult"><b>No products match these filters</b><button class="btn sm ghost" data-act="fclear">Clear filters</button></div>`;
  if(S.f.sort!=='group') return `<div class="grid">${d.shown.map(card).join('')}</div>`;
  let out='', last=null;
  d.shown.forEach(p=>{const g=p[d.field]; if(g!==last){const n=d.shown.filter(x=>x[d.field]===g).length; out+=`<div class="ghead"><h3>${esc(d.field==='c'?CATS[g][0]:g)}</h3><small>${n}</small></div>`; last=g;} out+=card(p);});
  return `<div class="grid">${out}</div>`;
}
function listing(){
  const d=listData(), c=S.coll;
  const tabs=`<div class="tabs" role="tablist" aria-label="${d.crumb}">${d.tabs.map(([k,n,cnt])=>`<button class="tab" role="tab" aria-selected="${k===d.cur}" data-act="${d.tact}" data-c="${k}" data-v="${k}">${esc(n)}<small>${cnt}</small></button>`).join('')}</div>`;
  const chips = d.sel.length ? `<div class="afchips">${d.sel.map(v=>`<button class="afchip" data-act="unf" data-v="${esc(v)}">${esc(d.field==='c'?CATS[v][0]:v)}${ic.x}</button>`).join('')}<button class="link" style="font-size:13px;padding:8px 2px" data-act="fclear">Clear all</button></div>` : '';
  let extra='';
  if(c.t==='venue'){
    const v=VEN[c.v];
    extra = `<section class="s" style="padding-bottom:0"><div class="pl-teaser"><div><h2>Starter kit</h2><p class="muted" style="margin:6px 0 0">One case of each product in this range: ${v.ids.length} cases in total. Adjust quantities in your quote list.</p></div>
      <button class="btn" data-act="addset" data-ids="${v.ids.join(',')}">Add starter kit to quote list</button></div></section>
      <section class="s"><div class="sh"><div><h2>Plan your volumes</h2><p>Preset for ${v.n.toLowerCase()}. Change the numbers to match your venue.</p></div></div>${planner()}</section>`;
  } else if(!trade()){
    extra = `<div style="height:40px"></div><div class="band"><div><h2>Trade prices for cafés</h2><p>Switch to café view to add products by the case and request a quote.</p></div><button class="btn" data-act="mode" data-v="trade">Switch to café view</button></div>`;
  }
  return `<div class="wrap">
    <nav class="crumb"><button data-act="go" data-s="home">Home</button>/<span>${d.crumb}</span>${c.t==='all'?'':`/<span>${esc(d.title)}</span>`}</nav>
    <div class="lhead"><h1>${esc(d.title)}</h1><p class="muted">${esc(d.intro)}</p></div>
    ${tabs}
    <div class="lst">
      <aside class="facets" aria-label="Filters"><div class="fh"><h3>${d.flabel}</h3>${d.sel.length?'<button class="link" data-act="fclear">Clear</button>':''}</div>${facetList(d,'fd')}</aside>
      <div class="res">
        <div class="fbar"><button class="fbtn" data-act="filters">${ic.filter}Filter${d.sel.length?`<b>${d.sel.length}</b>`:''}</button><span class="count">${d.shown.length} product${d.shown.length===1?'':'s'}</span>
          <label class="sortsel" for="sort"><span>Sort</span><select id="sort">${d.sorts.map(([k,n])=>`<option value="${k}" ${k===S.f.sort?'selected':''}>${n}</option>`).join('')}</select></label></div>
        ${chips}
        ${resultsGrid(d)}
      </div>
    </div>
    ${extra}
  </div>`;
}
function filterSheet(){
  const d=listData();
  return `<div class="scrim" data-act="close"></div><div class="sheet" role="dialog" aria-label="Filter">
    <div class="sht"><h3>Filter</h3><button class="ib" data-act="close" aria-label="Close">${ic.x}</button></div>
    <div class="shb"><p class="flab">${d.flabel}</p>${facetList(d,'fm')}</div>
    <div class="shf"><button class="btn ghost" data-act="fclear">Clear</button><button class="btn" style="flex:1" data-act="close">Show ${d.shown.length} product${d.shown.length===1?'':'s'}</button></div></div>`;
}

/* ---------- order planner ---------- */
function planCalc(){
  const pl=S.plan;
  return LINES.map(L=>{const serv=Math.round(pl.orders*(pl.mix[L.k]||0)/100*pl.days);const units=serv*L.dose/L.size;const perDel=units*pl.freq*1.1;const cases=perDel>0?Math.ceil(perDel/CASE):0;return {...L,serv,perDel,cases,pk:byId[L.ids[0]].pk};});
}
function planLive(){const t=planCalc().reduce((a,x)=>a+x.cases,0);return `<span>Suggested order<br><span class="muted" style="font-size:12px">Breakdown below</span></span><b>${t} cases</b>`;}
function planOut(){
  const pl=S.plan, r=planCalc(), tot=r.reduce((a,x)=>a+x.cases,0);
  const per={1:'every week',2:'every 2 weeks',4:'every month'}[pl.freq];
  return `<h3>Your suggested order</h3><div class="big"><b>${tot}</b><span>cases ${per}</span></div>
  <table class="pl-tab"><thead><tr><th>Product line</th><th>Serves a week</th><th>Units per delivery</th><th>Cases</th></tr></thead><tbody>
  ${r.map(x=>`<tr class="${x.cases?'':'zero'}"><td>${x.n}<small>${x.ids.map(i=>esc(short(byId[i].n))).join(', ')}</small></td><td>${x.serv.toLocaleString()}</td><td>${x.perDel.toFixed(1)}<small>${x.pk}</small></td><td>${x.cases}</td></tr>`).join('')}
  </tbody></table>
  <button class="btn block" data-act="planadd" ${tot?'':'disabled'}>Add ${tot} cases to quote list</button>
  <p class="fine">Standard doses plus a 10% buffer, assuming ${CASE} units per case. Montone confirms case sizes and prices in your quote.</p>`;
}
function planner(){
  const pl=S.plan, v=VEN[pl.venue];
  const lab = v.unit==='covers'?'Covers per day':v.unit==='drinks'?'Drinks per day':'Orders per day';
  return `<div class="planner" id="planner">
   <div class="pl-in">
    <div class="grp"><span class="gl">Your venue</span><div class="chips" style="flex-wrap:wrap">${Object.entries(VEN).map(([k,x])=>`<button class="chip" data-act="pvenue" data-v="${k}" aria-pressed="${k===pl.venue}">${x.n}</button>`).join('')}</div></div>
    <div class="grp"><label class="gl" for="porders">${lab}</label><div class="num"><input type="number" id="porders" min="10" max="3000" step="10" value="${pl.orders}"><input type="range" id="pordersr" min="20" max="800" step="10" value="${Math.min(800,pl.orders)}" aria-label="${lab}"></div></div>
    <div class="pl-live" id="pllive">${planLive()}</div>
    <div class="grp"><span class="gl">Days open a week</span><div class="seg" style="justify-self:start">${[5,6,7].map(d=>`<button data-act="pdays" data-v="${d}" aria-pressed="${pl.days===d}">${d} days</button>`).join('')}</div></div>
    <div class="grp"><span class="gl">How often you want deliveries</span><div class="seg" style="justify-self:start">${[[1,'Weekly'],[2,'Every 2 weeks'],[4,'Monthly']].map(([f,n])=>`<button data-act="pfreq" data-v="${f}" aria-pressed="${pl.freq===f}">${n}</button>`).join('')}</div></div>
    <div class="grp"><span class="gl">Share of orders that include each line</span><div class="mix">${LINES.map(L=>`<div class="mix-r"><b>${L.n}</b><output id="po-${L.k}">${pl.mix[L.k]}%</output><small>${L.hint} · ${L.dose} ${L.du} each</small><input type="range" id="pm-${L.k}" data-line="${L.k}" min="0" max="60" value="${pl.mix[L.k]}" aria-label="${L.n} share of orders"></div>`).join('')}</div></div>
   </div>
   <aside class="pl-out" id="plout" aria-live="polite">${planOut()}</aside>
  </div>`;
}
function plannerPage(){
  return `<div class="wrap"><nav class="crumb"><button data-act="go" data-s="home">Home</button>/<span>Order planner</span></nav>
    <div class="lhead"><h1>Order planner</h1><p class="muted">Work out how many cases to order from your daily orders and menu mix, then add them to your quote list.</p></div>
    ${planner()}</div>
    <section class="s"><div class="wrap"><div class="sh"><div><h2>Starter ranges by venue</h2></div></div>${venueTiles()}</div></section>`;
}

/* ---------- search + bottom nav ---------- */
function searchBox(){
  return `<div class="scrim" data-act="close"></div><div class="search" role="dialog" aria-label="Search">
    <div class="sb">${ic.search}<input id="sq" type="search" placeholder="Search syrups, pulps, creams…" aria-label="Search products" autocomplete="off"><button class="ib" data-act="close" aria-label="Close search">${ic.x}</button></div>
    <div><span class="muted" style="font-size:12.5px">Popular searches</span><div class="chips" style="flex-wrap:wrap;margin-top:8px">${['Vanilla syrup','Beetroot powder','Pistachio','Açai','Oat milk'].map(q=>`<button class="chip" data-act="sq" data-q="${q}">${q}</button>`).join('')}</div></div>
    <div class="sres" id="sres">${searchResults('')}</div></div>`;
}
function searchResults(q){
  q=q.trim().toLowerCase();
  const list = q ? P.filter(p=>(p.n+' '+CATS[p.c][0]+' '+p.t+' '+p.d).toLowerCase().includes(q)) : BEST.map(i=>byId[i]).slice(0,4);
  if(!list.length) return `<p class="muted" style="margin:0">No match for "${esc(q)}". Ask us on WhatsApp ${WA}.</p>`;
  return (q?'':'<span class="muted" style="font-size:12.5px">Bestsellers</span>')+list.slice(0,6).map(p=>`<button data-act="pdp" data-id="${p.id}">${img(p.im[0],'','')}<span><b style="font-weight:600;font-size:14px">${esc(p.n)}</b><small>${esc(p.t)} · ${trade()?packLabel(p):p.s}</small></span></button>`).join('');
}
function bottomNav(){
  const cur = S.over==='cart'?'cart':S.screen==='collection'?'collection':S.screen;
  const count = trade() ? S.quote.length : S.cart.reduce((a,c)=>a+c.q,0);
  const b = (k,label,svg,attrs)=>`<button ${attrs} aria-current="${cur===k}">${svg}${label}${k==='cart'&&count?`<span class="badge">${count}</span>`:''}</button>`;
  const list = trade()
    ? [b('home','Home',ic.home,'data-act="go" data-s="home"'),b('collection','Catalogue',ic.grid,'data-act="cat" data-c="all"'),b('planner','Planner',ic.calc,'data-act="go" data-s="planner"'),b('cart','Quote list',ic.list,'data-act="go" data-s="cart"')]
    : [b('home','Home',ic.home,'data-act="go" data-s="home"'),b('collection','Shop',ic.grid,'data-act="cat" data-c="all"'),b('recipes','Recipes',ic.cup,'data-act="go" data-s="recipes"'),b('story','Our story',ic.leaf,'data-act="go" data-s="story"'),b('cart','Cart',ic.bag,'data-act="go" data-s="cart"')];
  return `<nav class="bnav" aria-label="Quick links" style="grid-template-columns:repeat(${list.length},1fr)">${list.join('')}</nav>`;
}

/* ---------- product ---------- */
const APLUS={"milklab-soy-milk":{"s":4},"montone-100-pure-green-matcha":{"s":4},"montone-ke-bueno":{"s":3},"perfetta-al-pistacchio":{"s":4},"montone-butterfly-pea-blue-matcha-250g":{"s":4},"montonecrunchy-pistachio-cream-30":{"s":4},"montone-pistachio-cream-30":{"s":4},"montone-coconut-crunchy-cream":{"s":4},"montone-hazelnut-cream":{"s":4},"milklab-almond-milk":{"s":4},"montone-biscuit-cream":{"s":4},"milklab-oat-milk":{"s":4},"montone-beetroot-powder-pink-matcha":{"s":4},"peanut-butter-crunchy":{"s":4},"montone-peanut-butter":{"s":4},"milklab-coconut-milk":{"s":4},"white-chocolate-topping":{"w":5,"s":4},"caramel-topping":{"w":5,"s":4},"coconut-water":{"s":4,"w":5},"montone-coffee-beans-colombia-supremo":{"s":4,"w":5},"montone-coffee-beans-brazil":{"s":4,"w":5}};
function aplusReal(p,a){
  const b='/assets/img/aplus/'+p.h+'/', both=a.w&&a.s, alt=i=>esc(p.n)+' – image '+i;
  const W=a.w?`<div class="apw">${Array.from({length:a.w},(_,i)=>`<img loading="lazy" decoding="async" src="${b}w${i+1}.jpg" srcset="${b}w${i+1}-sm.jpg 900w, ${b}w${i+1}.jpg 1600w" sizes="(min-width: 1280px) 1200px, 100vw" width="1600" height="990" alt="${alt(i+1)}">`).join('')}</div>`:'';
  const Sq=a.s?`<div class="aps${a.s===3?' c3':''}">${Array.from({length:a.s},(_,i)=>`<img loading="lazy" decoding="async" src="${b}s${i+1}.jpg" srcset="${b}s${i+1}-sm.jpg 600w, ${b}s${i+1}.jpg 1000w" sizes="(min-width: 760px) 50vw, 100vw" width="1000" height="1000" alt="${alt(i+1)}">`).join('')}</div>`:'';
  return `<section class="s apx${both?' both':''}" aria-labelledby="aph"><div class="wrap"><div class="sh"><div><h2 id="aph">From the brand</h2></div></div>${W}${Sq}</div></section>`;
}
function aplus(p){
  if(APLUS[p.h]) return aplusReal(p,APLUS[p.h]);
  return '';
  const banner = p.id==='acai'?'acai3':p.id==='mangopulp'?'mango3':null;
  const three = p.c==='syrups' ? [[p.im[0],'Coffee bar','30 ml in a latte or iced coffee.'],['mojito','Mocktails','Build over ice and top with soda.'],['caramel','Shakes and desserts','Blend into shakes or drizzle over desserts.']]
    : p.c==='pulps' ? [[p.im[0],'Smoothies','Blend 40 g with ice and milk or yoghurt.'],['passionpulp','Mocktails','Shake with soda water, lime and mint.'],['mango2','Desserts','Layer or fold through cream.']] : null;
  const pulps = ['mangopulp','passionpulp','strawpulp'];
  if(!banner && !three) return '';
  return `<section class="s" aria-labelledby="aph"><div class="wrap">
    <div class="sh"><div><h2 id="aph">From the Montone kitchen</h2><p>How cafés use it.</p></div></div>
    <div class="aplus">
      ${banner?`<div class="ap ap-banner">${img(banner,'','',1400)}<div class="t"><h3>${p.id==='acai'?'Brazil\'s superfruit, ready to scoop':'Real mango, ready to pour'}</h3><p>${p.id==='acai'?'Açai with guaraná for bowls, smoothies and desserts.':'Pulp from ripe mangoes for lassi, smoothies and iced teas.'}</p></div></div>`:''}
      ${three?`<div class="ap ap-three">${three.map(x=>`<div>${img(x[0],'','')}<b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div>`:''}
      ${p.c==='pulps'?`<div class="ap ap-cmp"><div class="sc"><table>
        <thead><tr><th></th>${pulps.map(id=>`<td>${img(byId[id].im[0],'','',200)}<b>${esc(short(byId[id].n))}</b></td>`).join('')}</tr></thead>
        <tbody><tr><th>Pack</th><td>1.25 kg</td><td>1.25 kg</td><td>1.25 kg</td></tr><tr><th>Shelf life</th><td>24 months</td><td>24 months</td><td>24 months</td></tr><tr><th>Made in</th><td>UAE</td><td>UAE</td><td>UAE</td></tr><tr><th>Texture</th><td>Smooth</td><td>With seeds</td><td>Thick</td></tr></tbody>
      </table></div></div>`:''}
    </div></div></section>`;
}
function howTo(p){
  const t={syrups:'Shake well. Add to coffee, iced drinks, mocktails or milkshakes to taste.',pulps:'Shake well. Blend with ice, milk or yoghurt for smoothies, or use in mocktails and desserts.',
    creams:'Stir before use. Spread, pipe or use as a filling and topping.',toppings:'Drizzle over desserts, shakes, pancakes and bowls.',acai:'Scoop straight from the tub into bowls, or blend into smoothies.',
    milk:'Shake well. Steam for coffee or serve chilled.',coffee:'Grind fresh just before brewing, to suit your machine.',blends:'Whisk into hot or cold milk until smooth.',
    softserve:'Mix the powder with water as shown on the pack until smooth, then pour into the soft-serve machine.',choc:'Melt gently for baking and coatings, or whisk into hot milk for drinks.',
    granola:'Sprinkle over açai bowls, yoghurt or fruit.',water:'Serve chilled.'}[p.c]||'See the pack for directions.';
  return t;
}
function pdp(){
  const p = byId[S.pid];
  const cover = /acai2|acai3|mango2|mango3/.test(p.im[S.img]||'');
  EAGER=1; const gal = `<div class="gal"><button class="main zoomable" data-act="zoom" data-i="${S.img||0}" aria-label="Zoom image">${img(p.im[S.img]||p.im[0], cover?'cover':'', p.n, 900, '(min-width: 760px) 50vw, 100vw')}<span class="zhint">${ic.search} Tap to zoom</span></button>
    ${p.im.length>1?`<div class="thumbs">${p.im.map((k,i)=>`<button data-act="img" data-i="${i}" aria-current="${i===S.img}" aria-label="Image ${i+1}">${img(k,'',p.n+' image '+(i+1),160,'64px')}</button>`).join('')}</div>`:''}</div>`;
  const pills = `<div class="pills">${p.o?`<span class="pill">Made in ${p.o}</span>`:''}${p.l.startsWith('See')?'':`<span class="pill">${p.l} shelf life</span>`}${p.available===false?'<span class="pill">Out of stock</span>':(trade()||p.buyable)?'<span class="pill ok">In stock</span>':''}</div>`;
  let info;
  if(!trade()){
    info = `<div class="info">${pills}<h1>${esc(p.n)}</h1>
      <div class="bigprice">${priceHTML(p)}</div>
      <p class="lede">${esc(p.d)}</p>
      ${p.s?`<div class="opt"><label>Size</label><div class="chips"><span class="chip" aria-pressed="true">${esc(p.s)}</span></div></div>`:''}
      ${p.buyable?`<div class="buyrow">${stepper('qty',S.qty,true)}<button class="btn" data-act="addq">Add to cart · ${fmt(p.price*S.qty)}</button></div>`
        :`<div class="qnote">This product isn't available to order online yet. Message us on WhatsApp using the green button and we'll help you order.</div>`}
      <div class="ship"><span>${ic.truck.replace('<svg','<svg width="18" height="18" style="vertical-align:-4px;margin-right:6px"')}<b>Delivered across the UAE</b></span><span class="muted">Delivery options and costs are shown at checkout. ${ext('https://montone.ae/policies/shipping-policy','Shipping policy')}</span></div>
      <ul class="facts">${p.unit?`<li>${ic.cup}<span>About ${Math.floor(p.unit/p.dose)} servings per pack at ${p.dose} ${p.du} each</span></li>`:''}<li>${ic.leaf}<span>The same product Montone supplies to UAE cafés</span></li></ul>
    </div>`;
  } else {
    const inList = qtyOf(p.id);
    const rows = [p.sku?['SKU',p.sku]:null,['Pack',packLabel(p)],p.unit?['Serves per pack',`About ${Math.floor(p.unit/p.dose)} at ${p.dose} ${p.du}`]:null,p.l.startsWith('See')?null:['Shelf life',p.l],p.o?['Made in',p.o]:null,['Storage','Cool, dry place. Refrigerate after opening']].filter(Boolean);
    info = `<div class="info">${pills}<h1>${esc(p.n)}</h1>
      <p class="lede">${esc(p.d)}</p>
      <div class="opt"><label>Pack</label><div class="chips"><button class="chip" aria-pressed="true">${packLabel(p)}</button></div></div>
      <div class="opt"><label>Quantity</label><div class="buyrow">${stepper('cases',S.cases,true,casesWord(S.cases))}<button class="btn" data-act="addcases">Add to quote list</button></div>
        ${inList?`<span class="inlist">${ic.check} ${inList} ${casesWord(inList)} in your quote list · <button class="link" data-act="go" data-s="cart">View list</button></span>`:''}</div>
      <div class="qnote">Prices are quoted for each business. Send your list and Montone replies with prices within one working day.</div>
      <button class="link" style="justify-self:start;padding:6px 0" data-act="go" data-s="planner">Not sure how many cases? Use the order planner</button>
      <table class="spec">${rows.map(r=>`<tr><td>${r[0]}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>
      <div class="dl">${ext(waLink('Hello Montone, please send the spec sheet for '+p.n),ic.doc+' Request spec sheet','')}${ext(waLink('Hello Montone, I would like a sample of '+p.n),ic.cup+' Request a sample','')}</div>
      ${ext(waLink('Hello Montone, I have a question about '+p.n),ic.chat+' Ask about this product on WhatsApp','btn ghost wa2')}
    </div>`;
  }
  const AP=aplus(p);
  const pair = P.filter(x=>x.id!==p.id && (x.c===p.c || ['pistcrunch','oat','vanilla'].includes(x.id))).slice(0,5);
  const faqs = trade() ? [
    ['Why aren’t prices shown?','Trade prices depend on your volumes and delivery schedule, so Montone prices each business separately. Send your list and you’ll get prices within one working day.'],
    ['Do I need an account?','No. Send your quote request with your business name and a contact number.'],
    ['Can I mix products?','Yes. Cases are single-product, and you can mix any products in one quote.'],
    ['How long does it keep?',`${p.l.startsWith('See')?'See the pack for the date':p.l+' unopened'}. Once opened, close tightly and store as shown on the label.`]
  ] : [
    ['How long does it keep?',`${p.l.startsWith('See')?'See the pack for the date':p.l+' unopened'}. Once opened, close tightly and store as shown on the label.`],
    ['Do you deliver outside Dubai?','Yes, Montone delivers across the UAE. Delivery days are shown at checkout.'],
    ['Can I buy in bulk for my café?','Yes. Switch to “For your café” at the top of the page, add products by the case and send the list. Montone replies with prices for your business.']
  ];
  return `<div class="wrap"><nav class="crumb"><button data-act="go" data-s="home">Home</button>/<button data-act="cat" data-c="${p.c}">${CATS[p.c][0]}</button>/<span>${esc(p.n)}</span></nav>
    <div class="pdp">${gal}${info}</div></div>
    ${AP}
    <section class="s" style="padding-top:${AP?0:'40px'}"><div class="wrap two">
      <div>${[['Description',p.full||p.d],['How to use',howTo(p)],['Ingredients and allergens',(p.im.length>1?'Ingredients and allergens are printed on the pack. Tap the photos above to zoom in on the label. ':'Ingredients and allergens are printed on the pack. ')+'Ask us on WhatsApp for the full spec sheet.'],['Storage','Store in a cool, dry place away from sunlight. Refrigerate after opening.'],trade()?['Delivery','Delivered across the UAE. Delivery days are confirmed with your quote.']:['Delivery','Delivered across the UAE. See the shipping policy on montone.ae for delivery times and costs.']].map((a,i)=>`<details class="acc" ${i===0?'open':''}><summary>${a[0]}</summary><div class="bd">${esc(a[1])}</div></details>`).join('')}</div>
      <div><h2 style="font-size:26px;margin-bottom:10px">Questions</h2>${faqs.map(f=>`<details class="acc"><summary>${f[0]}</summary><div class="bd">${esc(f[1])}</div></details>`).join('')}</div>
    </div></section>
    <section class="s" style="padding-top:0"><div class="wrap"><div class="sh"><div><h2>Pairs well with</h2></div></div><div class="rail">${pair.map(card).join('')}</div></div></section>
    <div class="pad-bottom"></div>`;
}

/* ---------- account (home buyers only) ---------- */
function account(){ return ''; }

/* ---------- quote request (café view) ---------- */
function qLines(editable){
  return S.quote.map(c=>{const p=byId[c.id]; return `<div class="qline">${img(p.im[0],'',p.n)}<div><b>${esc(p.n)}</b><small>${p.sku} · ${packLabel(p)}</small></div>
    ${editable?stepper('cart:'+c.id,c.q,false):`<span class="qq">${c.q} ${casesWord(c.q)}</span>`}</div>`}).join('');
}
function quotePage(){
  if(S.quoteDone){
    const L=S.lastQuote;
    return `<div class="wrap"><div class="panel qdone">
      <span class="tick">${ic.check}</span><h1>Quote request sent</h1>
      <p class="muted" style="margin:0">${L.delivered?`Montone has your request and will reply on WhatsApp with prices for ${esc(L.biz)}.`:`To make sure Montone receives it, send it on WhatsApp now.`}</p>
      <span class="ref">Reference ${L.ref}</span>
      <div class="qsum flat"><div class="qsh"><b>${L.items.length} products · ${L.items.reduce((a,c)=>a+c.q,0)} cases</b></div>
        ${L.items.map(c=>{const p=byId[c.id];return `<div class="qline">${img(p.im[0],'',p.n)}<div><b>${esc(p.n)}</b><small>${packLabel(p)}</small></div><span class="qq">${c.q} ${casesWord(c.q)}</span></div>`}).join('')}</div>
      <div class="qnext"><b>What happens next</b><ol><li>Montone checks your list and volumes.</li><li>You get prices and delivery days on WhatsApp.</li><li>Reply to confirm and your delivery is booked.</li></ol></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">${ext(waLink(L.wa),ic.chat+(L.delivered?' Also send on WhatsApp':' Send on WhatsApp'),L.delivered?'btn ghost wa2':'btn wa')}<button class="btn ${L.delivered?'':'ghost'}" data-act="cat" data-c="all">Back to catalogue</button></div>
    </div></div>`;
  }
  if(!S.quote.length) return `<div class="wrap"><div class="panel" style="text-align:center;justify-items:center">
    <h1>Request a quote</h1><p class="muted" style="margin:0;max-width:44ch">Your quote list is empty. Add products by the case from the catalogue, or let the order planner suggest quantities.</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn" data-act="cat" data-c="all">Browse the catalogue</button><button class="btn ghost" data-act="go" data-s="planner">Order planner</button></div></div></div>`;
  const total=S.quote.reduce((a,c)=>a+c.q,0);
  const sel=(id,opts)=>`<select id="${id}">${opts.map(o=>`<option>${o}</option>`).join('')}</select>`;
  return `<div class="wrap"><nav class="crumb"><button data-act="go" data-s="home">Home</button>/<span>Request a quote</span></nav>
    <div class="lhead"><h1>Request a quote</h1><p class="muted">Send your list with your business details. No account needed. Montone replies with your prices within one working day.</p></div>
    <div class="qgrid">
      <aside class="qsum"><div class="qsh"><b>Your list</b><span class="muted">${S.quote.length} products · ${total} cases</span></div>${qLines(true)}
        <button class="link" style="justify-self:start;font-size:13.5px;padding:6px 0" data-act="cat" data-c="all">Add more products</button></aside>
      <form class="qform" id="qform" novalidate><input class="hp" id="qhp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
        <fieldset><legend>Your business</legend><div class="fgrid two-c">
          <div class="field"><label for="qb">Business name</label><input id="qb" autocomplete="organization" placeholder="Café Rosso" required></div>
          <div class="field"><label for="qt">Business type</label>${sel('qt',[...Object.values(VEN).map(v=>v.n),'Other'])}</div>
          <div class="field"><label for="qe">Emirate</label>${sel('qe',['Dubai','Abu Dhabi','Sharjah','Ajman','Ras Al Khaimah','Fujairah','Umm Al Quwain'])}</div>
          <div class="field"><label for="qa">Area</label><input id="qa" placeholder="e.g. JLT"></div>
        </div></fieldset>
        <fieldset><legend>Contact</legend><div class="fgrid two-c">
          <div class="field"><label for="qn">Your name</label><input id="qn" autocomplete="name" required></div>
          <div class="field"><label for="qm">Mobile (WhatsApp)</label><input id="qm" type="tel" autocomplete="tel" placeholder="+971 5X XXX XXXX" required></div>
          <div class="field" style="grid-column:1/-1"><label for="qem">Email <span class="opt-l">optional</span></label><input id="qem" type="email" autocomplete="email"></div>
        </div></fieldset>
        <div class="field"><label for="qx">Notes <span class="opt-l">optional</span></label><textarea id="qx" rows="3" placeholder="Anything we should know, such as brands you use now or delivery times"></textarea></div>
        <label class="check"><input type="checkbox" id="qc" checked> Send me new product launches and recipe ideas on WhatsApp. You can stop them at any time.</label>
        <p class="ferr" id="qerr" role="alert" hidden>Add your business name, your name and a mobile number so Montone can reply.</p>
        <button class="btn block" type="submit" id="qsend">Send quote request</button>
        <p class="fine" style="margin:0">Montone uses these details only to reply to this request.</p>
      </form>
    </div></div>`;
}

/* ---------- overlays ---------- */
function cartDrawer(){
  if(trade()) return quoteDrawer();
  const L = S.cart, sub = L.reduce((a,c)=>a+(byId[c.id].price||0)*c.q,0);
  const body = !L.length ? `<div class="empty"><span>Your cart is empty.</span><button class="btn sm" data-act="cat" data-c="all">Shop all products</button></div>`
    : L.map(c=>{const p=byId[c.id];return `<div class="line">${img(p.im[0],'',p.n,160)}<div><b>${esc(p.n)}</b><span class="muted" style="font-size:12.5px">${esc(p.s)}</span><div class="r">${stepper('cart:'+c.id,c.q)}<span class="price">${fmt(p.price*c.q)}</span></div></div></div>`}).join('');
  return `<div class="scrim" data-act="close"></div><aside class="drawer" role="dialog" aria-label="Cart"><div class="dh"><h3>Your cart</h3><button class="ib" data-act="close" aria-label="Close">${ic.x}</button></div>
    <div class="db">${body}</div>
    ${L.length?`<div class="df"><div class="tot"><span>Subtotal</span><b>${fmt(sub)}</b></div>
      <p class="fine" style="margin:0">Delivery and any taxes are calculated at checkout.</p>
      <a class="btn block" href="${checkoutUrl()}" data-act="checkout">Checkout</a>
      <p class="fine" style="margin:0;text-align:center">You'll pay on Montone's secure Shopify checkout. Questions about delivery or returns? ${ext(waLink('Hello Montone, I have a question about my order.'),'WhatsApp us')}</p></div>`:''}
  </aside>`;
}
function checkoutUrl(){ return 'https://montone.ae/cart/'+S.cart.filter(c=>byId[c.id]&&byId[c.id].buyable).map(c=>byId[c.id].v+':'+c.q).join(',')+'?ref=montone-new-site'; }
function quoteDrawer(){
  const L=S.quote, total=L.reduce((a,c)=>a+c.q,0);
  const body = !L.length
    ? `<div class="empty"><b style="color:var(--ink);font-size:16px">Your quote list is empty</b><span style="max-width:30ch">Add products by the case, or let the order planner suggest quantities.</span><button class="btn sm" data-act="cat" data-c="all">Browse the catalogue</button><button class="link" data-act="go" data-s="planner">Open the order planner</button></div>`
    : L.map(c=>{const p=byId[c.id];return `<div class="line">${img(p.im[0],'',p.n,160)}<div><b>${esc(p.n)}</b><span class="muted" style="font-size:12.5px">${packLabel(p)}</span><div class="r">${stepper('cart:'+c.id,c.q,false,casesWord(c.q))}<button class="link" style="font-size:13px;padding:8px 0" data-act="rm" data-id="${c.id}">Remove</button></div></div></div>`}).join('')
      + `<form class="dform" id="dform" novalidate><input class="hp" id="dhp" tabindex="-1" autocomplete="off" aria-hidden="true">
          <b class="dform-h">Send your quote request</b>
          <div class="field"><label for="db">Business name</label><input id="db" autocomplete="organization" placeholder="Café Rosso"></div>
          <div class="field"><label for="dn">Your name</label><input id="dn" autocomplete="name"></div>
          <div class="field"><label for="dm">Mobile (WhatsApp)</label><input id="dm" type="tel" autocomplete="tel" placeholder="+971 5X XXX XXXX"></div>
          <div class="field"><label for="dem">Email <span class="opt-l">optional</span></label><input id="dem" type="email" autocomplete="email"></div>
          <p class="ferr" id="derr" role="alert" hidden>Add your business name, your name and a mobile number so Montone can reply.</p>
        </form>`;
  return `<div class="scrim" data-act="close"></div><aside class="drawer" role="dialog" aria-label="Quote list"><div class="dh"><h3>Quote list</h3><button class="ib" data-act="close" aria-label="Close">${ic.x}</button></div>
    <div class="db">${body}</div>
    ${L.length?`<div class="df"><div class="tot"><span>${L.length} product${L.length>1?'s':''}</span><b>${total} ${casesWord(total)}</b></div>
      <button class="btn block" type="submit" form="dform" id="dsend">Send quote request</button>
      <p class="fine" style="margin:0;text-align:center">No prices at this stage. Montone prices your list for your business. <a class="link" href="/pages/request-a-quote" data-act="go" data-s="quote">Add more details</a></p></div>`:''}
  </aside>`;
}
function popup(){
  const X=`<button class="ib x" data-act="close" aria-label="Close">${ic.x}</button>`;
  if(S.popStep!==3) return `<div class="scrim" data-act="close"></div><form class="pop" id="popform" role="dialog" aria-labelledby="ph" novalidate>${X}
    <span class="logo" style="width:120px">${LOGO_IMG}</span>
    <h2 id="ph">Recipes and new launches</h2><p>Get a Montone recipe every fortnight and hear first about new flavours.</p>
    <div class="field"><label for="pemail">Email</label><input id="pemail" type="email" autocomplete="email" placeholder="Your email address" required></div>
    <p class="ferr" id="perr" hidden>Enter a valid email address.</p>
    <button class="btn block" type="submit">Sign me up</button>
    <p class="fine" style="margin:0">You can unsubscribe at any time. Buying for a café? <button type="button" class="link" style="font-size:12px;padding:6px 0" data-act="popTrade">Switch to café view</button></p></form>`;
  return `<div class="scrim" data-act="close"></div><div class="pop" role="dialog" aria-labelledby="ph">${X}
    <h2 id="ph">You're on the list</h2><p>The first recipe arrives soon.</p>
    <button class="btn block" data-act="popShop">Keep shopping</button></div>`;
}
function menu(){
  const head = trade()
    ? `<button data-act="cat" data-c="all">Catalogue${ic.chev}</button><button data-act="venue" data-v="cafe">Shop by venue${ic.chev}</button><button data-act="go" data-s="planner">Order planner${ic.chev}</button><button data-act="go" data-s="cart">Quote list${S.quote.length?` (${S.quote.length})`:''}${ic.chev}</button>`
    : `<button data-act="cat" data-c="all">Shop all${ic.chev}</button><button data-act="purpose" data-v="coffee">Shop by purpose${ic.chev}</button><button data-act="brand" data-v="montone">Brands${ic.chev}</button>`;
  return `<div class="scrim" data-act="close"></div><aside class="drawer left" aria-label="Menu"><div class="dh"><span class="logo" style="width:120px">${LOGO_IMG}</span><button class="ib" data-act="close" aria-label="Close">${ic.x}</button></div>
    <div class="db"><div class="seg" style="justify-self:start"><button data-act="mode" data-v="home" aria-pressed="${!trade()}">For home</button><button data-act="mode" data-v="trade" aria-pressed="${trade()}">For your café</button></div>
    <div class="menu-l">${head}${Object.entries(CATS).map(([k,[n]])=>`<button data-act="cat" data-c="${k}">${n}${ic.chev}</button>`).join('')}<button data-act="go" data-s="recipes">Recipes${ic.chev}</button><button data-act="go" data-s="story">Our story${ic.chev}</button><button data-act="go" data-s="contact">Contact${ic.chev}</button></div>
    <div class="box"><b>Need help choosing?</b><span class="muted" style="font-size:13.5px">WhatsApp ${WA}</span></div>
    </div></aside>`;
}

/* ---------- render ---------- */
const BOOTQS=(()=>{const q=new URLSearchParams(location.search); q.delete('view'); return q.toString();})();
const FROM_AD=/(^|&)(utm_[a-z]+|gclid|fbclid|ttclid|sccid|gbraid|wbraid)=/.test(BOOTQS);
if(FROM_AD){ try{sessionStorage.setItem('mt-ad','1')}catch(e){} }
let keepQS=!!BOOTQS;
function pathFor(){
  const s=S.screen; let p='/';
  if(s==='collection'){const c=S.coll; p='/collections/'+(c.t==='all'?'all':({cat:'',purpose:'for-',brand:'brand-',venue:'venue-'}[c.t])+c.v);}
  else if(s==='product') p='/products/'+(byId[S.pid].h||S.pid);
  else if(s==='quote') p='/pages/request-a-quote';
  else if(s==='planner') p='/pages/order-planner';
  else if(s==='story') p='/pages/our-story';
  else if(s==='contact') p='/pages/contact';
  else if(s==='recipes') p='/recipes';
  else if(s==='recipe') p='/recipes/'+S.rh;
  return p + (trade() && !['quote','planner'].includes(s) && !(s==='collection'&&S.coll.t==='venue') ? '?view=trade' : '');
}
function parseURL(){
  const u=new URL(location.href), parts=u.pathname.replace(/\/+$/,'').split('/').filter(Boolean), view=u.searchParams.get('view');
  S.mode = view==='trade' ? 'trade' : view==='home' ? 'home' : (parts.length===0 && store.get('mode','home')==='trade' ? 'trade' : 'home');
  S.screen='home';
  if(parts[0]==='collections'&&parts[1]){
    const v=decodeURIComponent(parts[1]); let c={t:'all',v:'all'};
    if(v.startsWith('for-')&&PURP[v.slice(4)]) c={t:'purpose',v:v.slice(4)};
    else if(v.startsWith('brand-')&&BRANDS[v.slice(6)]) c={t:'brand',v:v.slice(6)};
    else if(v.startsWith('venue-')&&VEN[v.slice(6)]){c={t:'venue',v:v.slice(6)}; S.mode='trade'; setVenue(c.v);}
    else if(CATS[v]) c={t:'cat',v};
    if(S.coll.t!==c.t||S.coll.v!==c.v){S.coll=c; S.f.sel=[];}
    S.screen='collection';
  } else if(parts[0]==='products'&&parts[1]){
    const p=P.find(x=>x.h===parts[1]||x.id===parts[1]); if(p){S.screen='product'; if(S.pid!==p.id){S.pid=p.id; S.img=0; S.qty=1; S.cases=1;}}
  } else if(parts[0]==='pages'&&parts[1]==='request-a-quote'){S.screen='quote'; S.mode='trade';}
  else if(parts[0]==='pages'&&parts[1]==='order-planner'){S.screen='planner'; S.mode='trade';}
  else if(parts[0]==='pages'&&(parts[1]==='our-story'||parts[1]==='aboutus')){S.screen='story';}
  else if(parts[0]==='pages'&&parts[1]==='contact'){S.screen='contact';}
  else if(parts[0]==='recipes'&&parts[1]&&RECS.some(r=>r.h===parts[1])){S.screen='recipe'; S.rh=parts[1];}
  else if(parts[0]==='recipes'){S.screen='recipes';}
  if(!sortOpts('c').some(o=>o[0]===S.f.sort)) S.f.sort='featured';
}
function titleFor(){
  const s=S.screen;
  if(s==='product') return byId[S.pid].n+' | Montone';
  if(s==='collection') return listData().title+' | Montone';
  if(s==='quote') return 'Request a quote | Montone';
  if(s==='planner') return 'Order planner | Montone';
  if(s==='story') return 'Our story | Montone';
  if(s==='contact') return 'Contact | Montone';
  if(s==='recipes') return 'Recipes | Montone';
  if(s==='recipe') return ((RECS.find(r=>r.h===S.rh)||{}).t||'Recipe').split(' — ')[0]+' | Montone recipes';
  return trade() ? 'Montone for cafés, restaurants and hotels' : 'Montone | Syrups, fruit pulps and sweet creams in the UAE';
}
let navMode='push';
function render(){
  const scr = S.screen;
  const main = scr==='home' ? (trade()?tradeHome():homeHome()) : scr==='planner' ? plannerPage() : scr==='collection' ? listing() : scr==='product' ? pdp() : scr==='quote' ? quotePage() : scr==='story' ? storyPage() : scr==='contact' ? contactPage() : scr==='recipes' ? recipesPage() : scr==='recipe' ? recipePage() : '';
  $('site').innerHTML = header() + `<main id="main">${main}</main>` + footer();
  const p = byId[S.pid];
  $('sticky').innerHTML = scr!=='product' ? bottomNav()
    : trade() ? `<div class="sticky-atc"><div class="t"><b>${esc(p.n)}</b><span class="muted" style="font-size:12px">${packLabel(p)}</span></div><button class="btn" data-act="addcases">Add to quote</button></div>`
    : p.buyable ? `<div class="sticky-atc"><div class="t"><b>${esc(p.n)}</b>${priceHTML(p)}</div><button class="btn" data-act="addq">Add to cart</button></div>` : bottomNav();
  let lay = '';
  if(S.over==='zoom') lay = zoomView(); else if(S.over==='cart') lay = cartDrawer(); else if(S.over==='popup') lay = popup(); else if(S.over==='menu') lay = menu(); else if(S.over==='search') lay = searchBox(); else if(S.over==='filter') lay = filterSheet();
  if(S.toast) lay += `<div class="toast" role="status">${ic.check}${esc(S.toast)}</div>`;
  $('layer').innerHTML = lay + (S.over?'':waFloat());
  document.body.classList.toggle('has-atc', scr==='product' && (trade()||p.buyable));
  document.body.classList.toggle('scroll-lock', !!S.over && S.over!=='toast');
  if(S.over==='search'){const q=$('sq'); if(q){q.value=S.q||''; $('sres').innerHTML=searchResults(S.q||''); try{q.focus({preventScroll:true})}catch(e){}}}
  document.querySelectorAll('.tabs').forEach(t=>{const a=t.querySelector('[aria-selected="true"]'); if(a&&a.offsetLeft+a.offsetWidth>t.clientWidth) t.scrollLeft=a.offsetLeft-24;});
  store.set('cart',S.cart); store.set('quote',S.quote); store.set('mode',S.mode);
  if(navMode==='push') keepQS=false;
  let want=pathFor(); if(keepQS) want+=(want.includes('?')?'&':'?')+BOOTQS;
  if(location.pathname+location.search!==want){ try{ history[navMode==='replace'?'replaceState':'pushState']({}, '', want); }catch(e){} }
  navMode='push';
  document.title=titleFor();
}
let tt;
function setVenue(v){S.plan.venue=v; S.plan.orders=VEN[v].orders; S.plan.mix={...VEN[v].mix};}
function setMode(v){
  S.mode=v; S.over=null; S.quoteDone=false;
  if(v==='home'){ if(['quote','planner'].includes(S.screen)) S.screen='home'; if(S.coll.t==='venue') S.coll={t:'all',v:'all'}; }
  if(v==='trade'&&!sortOpts('c').some(o=>o[0]===S.f.sort)) S.f.sort='featured';
}
const top0=()=>window.scrollTo({top:0,behavior:'instant'});
function setColl(c){ S.coll=c; S.f.sel=[]; go('collection'); }
function toast(t){S.toast=t;render();clearTimeout(tt);tt=setTimeout(()=>{S.toast=null;navMode='replace';render();},1800);}
function go(screen){S.over=null; if(screen==='cart'){S.over='cart';render();return;} if(screen==='popup'){S.popStep=1;S.over='popup';render();return;} if(screen!=='quote') S.quoteDone=false; S.screen=screen; render(); top0();}
function addItem(id,q=1){ if(!trade()&&!(byId[id]&&byId[id].buyable)) return false; const L=items(); const c=L.find(x=>x.id===id); if(c) c.q+=q; else L.push({id,q}); return true; }
async function post(url,data){
  const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  const j=await r.json().catch(()=>({})); if(!r.ok) throw new Error(j.error||'Request failed'); return j;
}

document.addEventListener('click',e=>{
  const a = e.target.closest('[data-act]'); if(!a) return;
  const act=a.dataset.act, id=a.dataset.id;
  if(a.tagName==='A' && act!=='checkout'){ if(e.metaKey||e.ctrlKey||e.shiftKey) return; e.preventDefault(); }
  switch(act){
    case 'go': go(a.dataset.s); break;
    case 'tradego': setMode('trade'); go(a.dataset.s); break;
    case 'menu': S.over='menu'; render(); break;
    case 'close': if(S.over==='popup') store.set('pop',1); S.over=null; navMode='replace'; render(); break;
    case 'mode': setMode(a.dataset.v); render(); top0(); break;
    case 'cat': {const v=a.dataset.c||a.dataset.v; setColl(v==='all'?{t:'all',v:'all'}:{t:'cat',v}); break;}
    case 'purpose': setColl({t:'purpose',v:a.dataset.v}); break;
    case 'brand': setColl({t:'brand',v:a.dataset.v}); break;
    case 'venue': S.mode='trade'; setVenue(a.dataset.v); setColl({t:'venue',v:a.dataset.v}); break;
    case 'hslide': { const c=a.closest('.hcar'); hShow(c, a.dataset.i!=null ? +a.dataset.i : (+c.dataset.i||0)+(+a.dataset.d)); break; }
    case 'recipe': S.rh=a.dataset.h; go('recipe'); break;
    case 'rcat': S.rcat=a.dataset.v; navMode='replace'; render(); break;
    case 'htab': S.htab=a.dataset.v; navMode='replace'; render(); break;
    case 'filters': S.over='filter'; navMode='replace'; render(); break;
    case 'unf': S.f.sel=S.f.sel.filter(x=>x!==a.dataset.v); navMode='replace'; render(); break;
    case 'fclear': S.f.sel=[]; navMode='replace'; render(); break;
    case 'pvenue': setVenue(a.dataset.v); navMode='replace'; render(); break;
    case 'pdays': S.plan.days=+a.dataset.v; navMode='replace'; render(); break;
    case 'pfreq': S.plan.freq=+a.dataset.v; navMode='replace'; render(); break;
    case 'planadd': S.mode='trade'; planCalc().forEach(x=>{for(let n=0;n<x.cases;n++) addItem(x.ids[n%x.ids.length],1);}); S.over='cart'; render(); break;
    case 'addset': {let n=0; a.dataset.ids.split(',').forEach(i=>{if(addItem(i,1)) n++;}); if(n){S.over='cart'; render();} break;}
    case 'search': S.over='search'; S.q=''; render(); break;
    case 'sq': S.q=a.dataset.q; navMode='replace'; render(); break;
    case 'anchor': { S.over=null; if(S.screen!=='home'){S.screen='home';} render(); const el=document.getElementById(a.dataset.a); if(el){window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-80,behavior:'instant'});} break; }
    case 'pdp': S.q=''; S.pid=id; S.img=0; S.qty=1; S.cases=1; go('product'); break;
    case 'img': S.img=+a.dataset.i; navMode='replace'; render(); break;
    case 'zoom': S.zi=+a.dataset.i||0; S.zin=false; S.over='zoom'; navMode='replace'; render(); break;
    case 'zgo': { const n=byId[S.pid].im.length; S.zi=a.dataset.i!=null?+a.dataset.i:((S.zi||0)+(+a.dataset.d)+n)%n; S.zin=false; navMode='replace'; render(); break; }
    case 'zin': { S.zin=!S.zin; const st=a, im=st.querySelector('img'); st.classList.toggle('in',S.zin); const h=st.parentNode.querySelector('.zhelp'); if(h) h.textContent=S.zin?'Tap again to zoom out':'Tap the image to zoom in';
      if(S.zin&&im){ const r=st.getBoundingClientRect(); requestAnimationFrame(()=>{ st.scrollLeft=(e.clientX-r.left)/r.width*st.scrollWidth-r.width/2; st.scrollTop=(e.clientY-r.top)/r.height*st.scrollHeight-r.height/2; }); }
      break; }
    case 'add': if(addItem(id,1)){ S.over=null; toast(trade()?'Added to quote list':'Added to cart'); } break;
    case 'rm': S.quote=S.quote.filter(x=>x.id!==id); navMode='replace'; render(); break;
    case 'addq': if(addItem(S.pid,S.qty)){ S.over='cart'; render(); } break;
    case 'addcases': addItem(S.pid,S.cases); S.cases=1; S.over='cart'; render(); break;
    case 'reorder': (S.lastOrder&&S.lastOrder.items||[]).forEach(x=>addItem(x.id,x.q)); S.over='cart'; render(); break;
    case 'checkout': { const d=new Date(); S.lastOrder={date:d.toLocaleDateString('en-GB',{day:'numeric',month:'short'}),items:S.cart.map(x=>({...x}))}; store.set('last',S.lastOrder); break; }
    case 'qfreq': S.qfreq=a.dataset.v; a.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===a))); break;
    case 'inc': case 'dec': {
      const k=a.dataset.k, d=act==='inc'?1:-1;
      if(k==='qty') S.qty=Math.max(1,S.qty+d);
      else if(k==='cases') S.cases=Math.max(1,S.cases+d);
      else if(k.startsWith('cart:')){const i=k.slice(5); const L=items(); const c=L.find(x=>x.id===i); if(c){c.q+=d; if(c.q<=0) L.splice(L.indexOf(c),1);}}
      navMode='replace'; render(); break;}
    case 'toast': toast(a.dataset.t); break;
    case 'popHome': S.mode='home'; S.popStep=2; navMode='replace'; render(); break;
    case 'popTrade': store.set('pop',1); setMode('trade'); go('home'); break;
    case 'popShop': S.over=null; navMode='replace'; render(); break;
  }
});

function waQuoteText(ref,f,items){
  const lines=items.map(c=>{const p=byId[c.id]; return `- ${c.q} ${casesWord(c.q)}: ${p.n}${p.sku?' ('+p.sku+')':''}`;}).join('\n');
  const loc=[f.area,f.emirate].filter(Boolean).join(', ');
  return `Quote request ${ref}\nBusiness: ${f.business}${f.type?' ('+f.type+')':''}${loc?', '+loc:''}\nContact: ${f.name}, ${f.mobile}${f.email?', '+f.email:''}\n\nProducts:\n${lines}${f.notes?'\n\nNotes: '+f.notes:''}`;
}
document.addEventListener('submit',async e=>{
  const fm=e.target;
  if(fm.id==='qform'||fm.id==='dform'){
    e.preventDefault(); if(S.sending) return;
    const d=fm.id==='dform', id=k=>d?{b:'db',n:'dn',m:'dm',em:'dem',err:'derr',hp:'dhp',send:'dsend'}[k]:{b:'qb',n:'qn',m:'qm',em:'qem',err:'qerr',hp:'qhp',send:'qsend'}[k];
    const v=k=>{const el=$(k);return el?el.value.trim():''};
    const need=[id('b'),id('n'),id('m')], miss=need.filter(i=>!v(i));
    need.forEach(i=>$(i).setAttribute('aria-invalid',String(miss.includes(i))));
    const err=$(id('err'));
    if(miss.length){ err.textContent='Add your business name, your name and a mobile number so Montone can reply.'; err.hidden=false; $(miss[0]).focus(); return; }
    const f={business:v(id('b')),type:d?'':v('qt'),emirate:d?'':v('qe'),area:d?'':v('qa'),name:v(id('n')),mobile:v(id('m')),email:v(id('em')),
      notes:d?'':v('qx'),marketing:d?false:!!($('qc')&&$('qc').checked),website:v(id('hp'))};
    const items=S.quote.map(x=>({...x}));
    const payload={...f,items:items.map(c=>{const p=byId[c.id];return {handle:p.h||p.id,name:p.n,sku:p.sku||'',cases:c.q,pack:packLabel(p)};}),page:location.href};
    const btn=$(id('send')); S.sending=true; if(btn){btn.disabled=true; btn.textContent='Sending…';} err.hidden=true;
    let ref, delivered=false;
    try{ const r=await post('/api/quote',payload); ref=r.ref; delivered=(r.delivered||[]).length>0; }
    catch(x){ S.sending=false; if(btn){btn.disabled=false; btn.textContent='Send quote request';}
      err.innerHTML=`We couldn't send your request just now. Try again, or ${ext(waLink(waQuoteText('(not sent)',f,items)),'send it on WhatsApp')}.`; err.hidden=false; return; }
    S.sending=false;
    S.lastQuote={ref,biz:f.business,items,delivered,wa:waQuoteText(ref,f,items)};
    S.quote=[]; S.quoteDone=true; S.over=null; S.screen='quote'; navMode='push'; render(); top0();
    try{ window.dataLayer&&window.dataLayer.push({event:'quote_request',ref}); }catch(x){}
  }
  if(fm.id==='popform'||fm.id==='ftform'){
    e.preventDefault();
    const inp=fm.id==='popform'?$('pemail'):$('ftmail'), v=inp.value.trim();
    const bad=!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
    if(fm.id==='popform'){ $('perr').hidden=!bad; if(bad) return; }
    else { const m=$('ftmsg'); m.hidden=false; if(bad){ m.textContent='Enter a valid email address.'; return; } m.textContent='Signing you up…'; }
    try{ await post('/api/subscribe',{email:v,source:fm.id==='popform'?'pop-up':'footer',mode:S.mode,website:''}); }catch(x){}
    if(fm.id==='popform'){ store.set('pop',1); S.popStep=3; navMode='replace'; render(); } else { $('ftmsg').textContent='Thanks, you’re on the list.'; inp.value=''; }
  }
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.classList.contains('fchk')){const v=t.dataset.f; S.f.sel = t.checked ? [...new Set([...S.f.sel,v])] : S.f.sel.filter(x=>x!==v); navMode='replace'; render();}
  if(t.id==='sort'){S.f.sort=t.value; navMode='replace'; render();}
});
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.id==='porders'||t.id==='pordersr'){S.plan.orders=Math.max(0,parseInt(t.value)||0); const o=t.id==='porders'?$('pordersr'):$('porders'); if(o) o.value=S.plan.orders; $('plout').innerHTML=planOut(); const pl=$('pllive'); if(pl) pl.innerHTML=planLive();}
  if(t.dataset&&t.dataset.line){S.plan.mix[t.dataset.line]=+t.value; $('po-'+t.dataset.line).textContent=t.value+'%'; $('plout').innerHTML=planOut(); const pl=$('pllive'); if(pl) pl.innerHTML=planLive();}
  if(t.id==='sq'){S.q=t.value; $('sres').innerHTML=searchResults(t.value);}
  if(['qb','qn','qm'].includes(t.id) && t.value.trim()){t.removeAttribute('aria-invalid');}
});
document.addEventListener('keydown',e=>{ if(S.over==='zoom'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){ const n=byId[S.pid].im.length; S.zi=((S.zi||0)+(e.key==='ArrowRight'?1:-1)+n)%n; S.zin=false; navMode='replace'; render(); return; } if(e.key==='Escape'&&S.over){ if(S.over==='popup') store.set('pop',1); S.over=null; navMode='replace'; render();} });
window.addEventListener('popstate',()=>{ S.over=null; parseURL(); navMode='replace'; render(); });

/* boot */
parseURL(); navMode='replace'; render();
fetch('/api/products').then(r=>r.ok?r.json():null).then(d=>{ if(d&&Array.isArray(d.products)){ applyLive(d.products); navMode='replace'; render(); } }).catch(()=>{});
/* email pop-up: never on ad landings or café view; only after real browsing (2nd page or 50% scroll on home), once */
(function(){
  let fromAd=FROM_AD; try{fromAd=fromAd||sessionStorage.getItem('mt-ad')==='1'}catch(e){}
  let views=0;
  const can=()=>!store.get('pop',0)&&!fromAd&&!trade()&&!S.over&&['home','collection'].includes(S.screen);
  const show=()=>{ if(can()){ S.popStep=1; S.over='popup'; navMode='replace'; render(); } };
  window.addEventListener('popstate',()=>{});
  const origPush=history.pushState.bind(history);
  history.pushState=function(){ origPush.apply(history,arguments); views++; if(views>=2) setTimeout(show,1500); };
  window.addEventListener('scroll',()=>{ if(S.screen==='home' && window.scrollY>(document.body.scrollHeight-innerHeight)*0.5) show(); },{passive:true});
})();
