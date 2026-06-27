import { useState, useMemo } from "react";

const C = {
  pageBg:"#F5F8FF", card:"#FFFFFF", nav:"#FFFFFF", inp:"#F0F4FA",
  terra:"#E8622A", terraL:"#FDF1EB",
  sky:"#2478C5",   skyL:"#EAF3FD",
  gold:"#C9880A",  goldL:"#FEF7E6", goldB:"#EEC84A",
  red:"#D42B2B",
  txt:"#111827", txtM:"#374151", txtMu:"#9CA3AF",
  bdr:"#E5EAF3", bdrM:"#C5D0E0",
  ok:"#0D7A3C", okBg:"#EDFAF3",
  bad:"#C0392B", badBg:"#FEF0F0",
  pend:"#B45309", pendBg:"#FFFBEB",
};

const T = {
  en:{
    app:"Bina", tag:"Real Estate in Georgia",
    pickLang:"Choose your language",
    welcome:"Find Your Home in Georgia",
    sub:"Buy, rent or sell across Georgia's most beautiful cities",
    create:"Create Account", login:"Log In", guest:"Browse as Guest",
    guestNote:"Guests can browse but cannot contact landlords.",
    contWith:"Continue with", orPhone:"or with phone number",
    fullName:"Full name", sendCode:"Send Verification Code",
    phoneReq:"Phone verification required for all accounts.",
    verifyTitle:"Enter Verification Code", sentTo:"Code sent to",
    verify:"Verify & Enter", resend:"Resend in 0:45",
    forSale:"For Sale", forRent:"For Rent", all:"All", allCities:"All Cities",
    props:"properties", promo:"Promoted", pinned:"Pinned",
    search:"Search", searchPh:"City, district or title…",
    beds:"Beds", baths:"Bath", contactBtn:"Sign Up to Contact",
    call:"Call", msg:"Message", admin:"Admin", logout:"Log Out",
    guestBadge:"Guest", listedBy:"Listed by",
    filters:"Filters", apply:"Apply Filters", clearAll:"Clear All",
    minP:"Min Price", maxP:"Max Price",
    minB:"Min Bedrooms", maxB:"Max Bedrooms",
    minS:"Min Area (m²)", maxS:"Max Area (m²)",
    guests:"Min Guests", amenLabel:"Amenities",

    noRes:"No listings match your filters.",
    membersOnly:"Members Only",
    membersDesc:"Sign up to view phone numbers and message landlords.",
    signUp:"Sign Up — It's Free", keepBrowsing:"Continue Browsing",
    typeMsg:"Type a message…", send:"Send", back:"Back", backSite:"← Back",
    msgSent:"Message sent!", notifSent:"Notification sent to",
    activ:"Account activated", banned:"Account banned",
    listUpd:"Listing updated", promoUpd:"Promotion updated",
    banBtn:"Ban", activBtn:"Activate", chatBtn:"Chat", notifyBtn:"Notify",
    makeMod:"Make Moderator", removeMod:"Remove Moderator",
    modBadge:"Moderator", modDone:"Moderator assigned", modRemoved:"Moderator removed",
    totalMod:"Mods",
    subActive:"Posting Active", subExpired:"Posting Expired", subNone:"No Subscription",
    subActivate:"Activate Posting", subDeactivate:"Deactivate", subDaysLeft:"days left",
    subDone:"Subscription activated", subRemoved:"Posting access removed", subPlan:"Duration",
    pinBtn:"Pin", unpinBtn:"Unpin", promBtn:"Promote", removeBtn:"Remove",
    sendNotif:"Send Notification", allUsers:"All Users", sendTo:"Send To",
    templates:"Templates",
    t1:"Your account expires in 3 days.",
    t2:"New complaint about your listing.",
    t3:"Your listing has been approved!",
    t4:"Please verify your phone number.",
    writeMsg:"Write notification…", selectUser:"Select a user to chat",
    convos:"Conversations", noMsgs:"No messages yet.",
    usersTab:"Users", listTab:"Listings", chatsTab:"Chats", pushTab:"Push",
    totalU:"Users", activeU:"Active", bannedU:"Banned", statsP:"Promoted",
    userMgmt:"User Management", listMgmt:"Listings",
  },
  ka:{
    app:"Bina", tag:"უძრავი ქონება საქართველოში",
    pickLang:"აირჩიეთ ენა",
    welcome:"იპოვეთ სახლი საქართველოში",
    sub:"შეიძინეთ, დაქირავეთ ან გაყიდეთ ქონება",
    create:"რეგისტრაცია", login:"შესვლა", guest:"სტუმრად დათვალიერება",
    guestNote:"სტუმრებს არ შეუძლიათ მეიჯარეებთან კავშირი.",
    contWith:"გაგრძელება", orPhone:"ან ტელეფონით",
    fullName:"სრული სახელი", sendCode:"კოდის გაგზავნა",
    phoneReq:"ტელეფონის ვერიფიკაცია სავალდებულოა.",
    verifyTitle:"კოდის შეყვანა", sentTo:"კოდი გაიგზავნა",
    verify:"დადასტურება", resend:"ხელახლა 0:45-ში",
    forSale:"იყიდება", forRent:"ქირავდება", all:"ყველა", allCities:"ყველა ქალაქი",
    props:"ობიექტი", promo:"რეკლამ.", pinned:"დაფიქს.",
    search:"ძიება", searchPh:"ქალაქი, უბანი ან სათაური…",
    beds:"საძინ.", baths:"სველი", contactBtn:"საკონტაქტოს სანახავად",
    call:"დარეკვა", msg:"შეტყობინება", admin:"ადმინი", logout:"გამოსვლა",
    guestBadge:"სტუმარი", listedBy:"განმცხადებელი",
    filters:"ფილტრები", apply:"გამოყენება", clearAll:"გასუფთავება",
    minP:"მინ. ფასი", maxP:"მაქს. ფასი",
    minB:"მინ. საძინ.", maxB:"მაქს. საძინ.",
    minS:"მინ. ფართი (მ²)", maxS:"მაქს. ფართი (მ²)",
    guests:"მინ. სტუმრები", amenLabel:"კეთილმოწყობა",

    noRes:"ფილტრები არ ემთხვევა.",
    membersOnly:"მხოლოდ წევრებისთვის",
    membersDesc:"დარეგისტრირდით ნომრებისა და შეტყობინებების სანახავად.",
    signUp:"რეგისტრაცია — უფასოა", keepBrowsing:"დათვალიერება",
    typeMsg:"შეიყვანეთ…", send:"გაგზავნა", back:"უკან", backSite:"← უკან",
    msgSent:"გაიგზავნა!", notifSent:"შეტყობინება გაიგზავნა",
    activ:"გააქტიურდა", banned:"დაიბლოკა",
    listUpd:"განახლდა", promoUpd:"განახლდა",
    banBtn:"დაბლოკვა", activBtn:"გააქტიურება", chatBtn:"ჩატი", notifyBtn:"შეატყობინე",
    makeMod:"მოდერატორად დანიშვნა", removeMod:"მოდერატორის მოხსნა",
    modBadge:"მოდერატორი", modDone:"მოდერატორი დაინიშნა", modRemoved:"მოდერატორი მოიხსნა",
    totalMod:"მოდერ.",
    subActive:"განცხ. აქტიურია", subExpired:"ვადა გასულია", subNone:"აბონემენტი არ არის",
    subActivate:"განცხ. გააქტიურება", subDeactivate:"გამორთვა", subDaysLeft:"დღე დარჩა",
    subDone:"აბონემენტი გააქტიურდა", subRemoved:"განცხ. წვდომა მოიხსნა", subPlan:"ვადა",
    pinBtn:"დაფიქს.", unpinBtn:"მოხსნა", promBtn:"რეკლამა", removeBtn:"მოხსნა",
    sendNotif:"შეტყობინების გაგზავნა", allUsers:"ყველა", sendTo:"ვის",
    templates:"შაბლონები",
    t1:"ანგარიში 3 დღეში ვადაგასულია.", t2:"ახალი საჩივარი.",
    t3:"განცხადება დამტკიცებულია!", t4:"დაადასტურეთ ტელეფონი.",
    writeMsg:"შეტყობინება…", selectUser:"აირჩიეთ მომხმარებელი",
    convos:"საუბრები", noMsgs:"შეტყობინება არ არის.",
    usersTab:"მომხ.", listTab:"განცხ.", chatsTab:"ჩატი", pushTab:"შეტყ.",
    totalU:"მომხ.", activeU:"აქტიური", bannedU:"დაბლოკ.", statsP:"რეკლამ.",
    userMgmt:"მომხმარებლები", listMgmt:"განცხადებები",
  },
  ru:{
    app:"Bina", tag:"Недвижимость в Грузии",
    pickLang:"Выберите язык",
    welcome:"Найдите дом в Грузии",
    sub:"Покупайте, арендуйте или продавайте недвижимость",
    create:"Создать аккаунт", login:"Войти", guest:"Смотреть как гость",
    guestNote:"Гости не могут связаться с арендодателями.",
    contWith:"Продолжить через", orPhone:"или по телефону",
    fullName:"Полное имя", sendCode:"Отправить код",
    phoneReq:"Верификация телефона обязательна.",
    verifyTitle:"Введите код", sentTo:"Код отправлен на",
    verify:"Подтвердить и войти", resend:"Повтор через 0:45",
    forSale:"Продажа", forRent:"Аренда", all:"Все", allCities:"Все города",
    props:"объектов", promo:"Продвиг.", pinned:"Закреп.",
    search:"Поиск", searchPh:"Город, район или название…",
    beds:"Спальни", baths:"Ванная", contactBtn:"Войдите для контакта",
    call:"Позвонить", msg:"Написать", admin:"Админ", logout:"Выйти",
    guestBadge:"Гость", listedBy:"Объявление от",
    filters:"Фильтры", apply:"Применить", clearAll:"Сбросить",
    minP:"Мин. цена", maxP:"Макс. цена",
    minB:"Мин. спальни", maxB:"Макс. спальни",
    minS:"Мин. площадь (м²)", maxS:"Макс. площадь (м²)",
    guests:"Мин. гостей", amenLabel:"Удобства",

    noRes:"Нет объявлений по вашим фильтрам.",
    membersOnly:"Только для участников",
    membersDesc:"Зарегистрируйтесь для контакта.",
    signUp:"Зарегистрироваться — бесплатно", keepBrowsing:"Продолжить просмотр",
    typeMsg:"Введите сообщение…", send:"Отправить", back:"Назад", backSite:"← Назад",
    msgSent:"Отправлено!", notifSent:"Уведомление отправлено",
    activ:"Аккаунт активирован", banned:"Аккаунт заблокирован",
    listUpd:"Обновлено", promoUpd:"Обновлено",
    banBtn:"Заблок.", activBtn:"Активир.", chatBtn:"Чат", notifyBtn:"Уведомить",
    makeMod:"Назначить модератором", removeMod:"Снять модератора",
    modBadge:"Модератор", modDone:"Модератор назначен", modRemoved:"Модератор снят",
    totalMod:"Модер.",
    subActive:"Размещение активно", subExpired:"Срок истёк", subNone:"Нет подписки",
    subActivate:"Активировать размещение", subDeactivate:"Деактивировать", subDaysLeft:"дней осталось",
    subDone:"Подписка активирована", subRemoved:"Доступ к размещению снят", subPlan:"Срок",
    pinBtn:"Закреп.", unpinBtn:"Открепить", promBtn:"Продвигать", removeBtn:"Убрать",
    sendNotif:"Отправить уведомление", allUsers:"Всем", sendTo:"Кому",
    templates:"Шаблоны",
    t1:"Аккаунт истекает через 3 дня.", t2:"Новая жалоба.",
    t3:"Объявление одобрено!", t4:"Подтвердите телефон.",
    writeMsg:"Текст уведомления…", selectUser:"Выберите пользователя",
    convos:"Переписки", noMsgs:"Сообщений нет.",
    usersTab:"Польз.", listTab:"Объявл.", chatsTab:"Чаты", pushTab:"Пуш",
    totalU:"Польз.", activeU:"Активные", bannedU:"Заблок.", statsP:"Продвиг.",
    userMgmt:"Пользователи", listMgmt:"Объявления",
  },
};

const COUNTRIES = [
  {code:"+995",flag:"🇬🇪",name:"Georgia",s:"GE"},
  {code:"+374",flag:"🇦🇲",name:"Armenia",s:"AM"},
  {code:"+994",flag:"🇦🇿",name:"Azerbaijan",s:"AZ"},
  {code:"+7",  flag:"🇷🇺",name:"Russia",s:"RU"},
  {code:"+380",flag:"🇺🇦",name:"Ukraine",s:"UA"},
  {code:"+90", flag:"🇹🇷",name:"Turkey",s:"TR"},
  {code:"+44", flag:"🇬🇧",name:"United Kingdom",s:"GB"},
  {code:"+49", flag:"🇩🇪",name:"Germany",s:"DE"},
  {code:"+33", flag:"🇫🇷",name:"France",s:"FR"},
  {code:"+39", flag:"🇮🇹",name:"Italy",s:"IT"},
  {code:"+34", flag:"🇪🇸",name:"Spain",s:"ES"},
  {code:"+351",flag:"🇵🇹",name:"Portugal",s:"PT"},
  {code:"+31", flag:"🇳🇱",name:"Netherlands",s:"NL"},
  {code:"+32", flag:"🇧🇪",name:"Belgium",s:"BE"},
  {code:"+41", flag:"🇨🇭",name:"Switzerland",s:"CH"},
  {code:"+43", flag:"🇦🇹",name:"Austria",s:"AT"},
  {code:"+352",flag:"🇱🇺",name:"Luxembourg",s:"LU"},
  {code:"+353",flag:"🇮🇪",name:"Ireland",s:"IE"},
  {code:"+354",flag:"🇮🇸",name:"Iceland",s:"IS"},
  {code:"+45", flag:"🇩🇰",name:"Denmark",s:"DK"},
  {code:"+46", flag:"🇸🇪",name:"Sweden",s:"SE"},
  {code:"+47", flag:"🇳🇴",name:"Norway",s:"NO"},
  {code:"+358",flag:"🇫🇮",name:"Finland",s:"FI"},
  {code:"+372",flag:"🇪🇪",name:"Estonia",s:"EE"},
  {code:"+371",flag:"🇱🇻",name:"Latvia",s:"LV"},
  {code:"+370",flag:"🇱🇹",name:"Lithuania",s:"LT"},
  {code:"+48", flag:"🇵🇱",name:"Poland",s:"PL"},
  {code:"+420",flag:"🇨🇿",name:"Czech Republic",s:"CZ"},
  {code:"+421",flag:"🇸🇰",name:"Slovakia",s:"SK"},
  {code:"+36", flag:"🇭🇺",name:"Hungary",s:"HU"},
  {code:"+40", flag:"🇷🇴",name:"Romania",s:"RO"},
  {code:"+359",flag:"🇧🇬",name:"Bulgaria",s:"BG"},
  {code:"+375",flag:"🇧🇾",name:"Belarus",s:"BY"},
  {code:"+373",flag:"🇲🇩",name:"Moldova",s:"MD"},
  {code:"+30", flag:"🇬🇷",name:"Greece",s:"GR"},
  {code:"+385",flag:"🇭🇷",name:"Croatia",s:"HR"},
  {code:"+386",flag:"🇸🇮",name:"Slovenia",s:"SI"},
  {code:"+387",flag:"🇧🇦",name:"Bosnia",s:"BA"},
  {code:"+381",flag:"🇷🇸",name:"Serbia",s:"RS"},
  {code:"+382",flag:"🇲🇪",name:"Montenegro",s:"ME"},
  {code:"+383",flag:"🇽🇰",name:"Kosovo",s:"XK"},
  {code:"+389",flag:"🇲🇰",name:"North Macedonia",s:"MK"},
  {code:"+355",flag:"🇦🇱",name:"Albania",s:"AL"},
  {code:"+356",flag:"🇲🇹",name:"Malta",s:"MT"},
  {code:"+357",flag:"🇨🇾",name:"Cyprus",s:"CY"},
  {code:"+1",  flag:"🇺🇸",name:"USA / Canada",s:"US"},
  {code:"+52", flag:"🇲🇽",name:"Mexico",s:"MX"},
  {code:"+971",flag:"🇦🇪",name:"UAE",s:"AE"},
  {code:"+966",flag:"🇸🇦",name:"Saudi Arabia",s:"SA"},
  {code:"+972",flag:"🇮🇱",name:"Israel",s:"IL"},
  {code:"+962",flag:"🇯🇴",name:"Jordan",s:"JO"},
  {code:"+961",flag:"🇱🇧",name:"Lebanon",s:"LB"},
  {code:"+964",flag:"🇮🇶",name:"Iraq",s:"IQ"},
  {code:"+98", flag:"🇮🇷",name:"Iran",s:"IR"},
  {code:"+974",flag:"🇶🇦",name:"Qatar",s:"QA"},
  {code:"+973",flag:"🇧🇭",name:"Bahrain",s:"BH"},
  {code:"+968",flag:"🇴🇲",name:"Oman",s:"OM"},
  {code:"+965",flag:"🇰🇼",name:"Kuwait",s:"KW"},
  {code:"+993",flag:"🇹🇲",name:"Turkmenistan",s:"TM"},
  {code:"+998",flag:"🇺🇿",name:"Uzbekistan",s:"UZ"},
  {code:"+992",flag:"🇹🇯",name:"Tajikistan",s:"TJ"},
  {code:"+996",flag:"🇰🇬",name:"Kyrgyzstan",s:"KG"},
  {code:"+7",  flag:"🇰🇿",name:"Kazakhstan",s:"KZ"},
  {code:"+86", flag:"🇨🇳",name:"China",s:"CN"},
  {code:"+81", flag:"🇯🇵",name:"Japan",s:"JP"},
  {code:"+82", flag:"🇰🇷",name:"South Korea",s:"KR"},
  {code:"+91", flag:"🇮🇳",name:"India",s:"IN"},
  {code:"+92", flag:"🇵🇰",name:"Pakistan",s:"PK"},
  {code:"+880",flag:"🇧🇩",name:"Bangladesh",s:"BD"},
  {code:"+94", flag:"🇱🇰",name:"Sri Lanka",s:"LK"},
  {code:"+977",flag:"🇳🇵",name:"Nepal",s:"NP"},
  {code:"+66", flag:"🇹🇭",name:"Thailand",s:"TH"},
  {code:"+84", flag:"🇻🇳",name:"Vietnam",s:"VN"},
  {code:"+62", flag:"🇮🇩",name:"Indonesia",s:"ID"},
  {code:"+60", flag:"🇲🇾",name:"Malaysia",s:"MY"},
  {code:"+65", flag:"🇸🇬",name:"Singapore",s:"SG"},
  {code:"+63", flag:"🇵🇭",name:"Philippines",s:"PH"},
  {code:"+886",flag:"🇹🇼",name:"Taiwan",s:"TW"},
  {code:"+852",flag:"🇭🇰",name:"Hong Kong",s:"HK"},
  {code:"+853",flag:"🇲🇴",name:"Macau",s:"MO"},
  {code:"+850",flag:"🇰🇵",name:"North Korea",s:"KP"},
  {code:"+976",flag:"🇲🇳",name:"Mongolia",s:"MN"},
  {code:"+95", flag:"🇲🇲",name:"Myanmar",s:"MM"},
  {code:"+855",flag:"🇰🇭",name:"Cambodia",s:"KH"},
  {code:"+856",flag:"🇱🇦",name:"Laos",s:"LA"},
  {code:"+20", flag:"🇪🇬",name:"Egypt",s:"EG"},
  {code:"+27", flag:"🇿🇦",name:"South Africa",s:"ZA"},
  {code:"+234",flag:"🇳🇬",name:"Nigeria",s:"NG"},
  {code:"+254",flag:"🇰🇪",name:"Kenya",s:"KE"},
  {code:"+212",flag:"🇲🇦",name:"Morocco",s:"MA"},
  {code:"+216",flag:"🇹🇳",name:"Tunisia",s:"TN"},
  {code:"+213",flag:"🇩🇿",name:"Algeria",s:"DZ"},
  {code:"+251",flag:"🇪🇹",name:"Ethiopia",s:"ET"},
  {code:"+55", flag:"🇧🇷",name:"Brazil",s:"BR"},
  {code:"+54", flag:"🇦🇷",name:"Argentina",s:"AR"},
  {code:"+56", flag:"🇨🇱",name:"Chile",s:"CL"},
  {code:"+57", flag:"🇨🇴",name:"Colombia",s:"CO"},
  {code:"+61", flag:"🇦🇺",name:"Australia",s:"AU"},
  {code:"+64", flag:"🇳🇿",name:"New Zealand",s:"NZ"},
];

const CONFIG = {
  FIREBASE_API_KEY:     "AIzaSyAsHucGthPM8-UIfAnsman3Sb8p6Hc4ZCk",
  FIREBASE_AUTH_DOMAIN: "bina-app-13a1c.firebaseapp.com",
  FIREBASE_PROJECT_ID:  "bina-app-13a1c",

  SUPABASE_URL:         "https://crsztrazfidvwwtiouoc.supabase.co",
  SUPABASE_ANON_KEY:    "sb_publishable_UWijE4q62DnFydXu5EGXNQ_dF_5tMZz",

  CLOUDINARY_CLOUD:     "dotvpbrih",
  CLOUDINARY_PRESET:    "bina_listings",

  FACEBOOK_APP_ID:      "21585481949899952",

  GOOGLE_CLIENT_ID:     "382476201873-de17rgnj193ca6ud8ogn3kc61plct730.apps.googleusercontent.com",

  WHATSAPP_NUMBER:      "+995595424447",

  TELEGRAM_USERNAME:    "bina",

  // Your Google account email — gets admin access automatically when you log in with Google
  ADMIN_EMAIL:          "loladze_i@yahoo.com",
};

const APP_VERSION = "3.0.1";
const CITIES = ["All","Tbilisi","Batumi","Kutaisi","Rustavi","Bakuriani",
  "Gudauri","Sighnaghi","Mestia","Kobuleti","Gonio","Borjomi","Kazbegi","Anaklia"];

const AMENITIES = ["WiFi","Parking","Pool","AC","Fireplace","Sea View",
  "Mountain View","Balcony","Garden","Gym","Pet Friendly","Kitchen"];

const p = (seed) => `https://picsum.photos/seed/${seed}/700/400`;

const AD_TIERS = {
  red:    { label:'TOP',      emoji:'🔴', color:'#C53030', bg:'#FFF5F5', border:'#FC8181', price:49, days:30, desc:'Appears FIRST — above all other ads' },
  green:  { label:'FEATURED', emoji:'🟢', color:'#276749', bg:'#F0FFF4', border:'#68D391', price:29, days:30, desc:'Appears above yellow ads' },
  yellow: { label:'BOOST',    emoji:'🟡', color:'#744210', bg:'#FFFFF0', border:'#F6E05E', price:14, days:30, desc:'Appears above free listings' },
};
const TIER_ORDER = { red:3, green:2, yellow:1 };

const LISTINGS = [
  {id:1,adTier:"red",   promo:true, pin:true, type:"sale",title:"Historic Townhouse, Old Tbilisi",
    price:285000,city:"Tbilisi",  dist:"Mtatsminda", beds:4,baths:2,sqm:180,guests:8,
    amen:["WiFi","Balcony","Garden"],
    img:p("tbilisi1"), agent:"Nino Kvaratskhelia", phone:"+995 555 100 200",
    desc:"Beautifully restored 19th-century townhouse with carved wooden balconies and private courtyard.",
    tags:["Historic","Balcony","Garden"]},
  {id:2,adTier:null,   promo:false,pin:false,type:"rent",title:"Modern Studio in Vake",
    price:800,city:"Tbilisi",dist:"Vake",beds:1,baths:1,sqm:52,guests:2,
    amen:["WiFi","Parking","AC"],
    img:p("vake2"), agent:"Giorgi Beridze", phone:"+995 555 300 400",
    desc:"Stylish fully-furnished studio in the upscale Vake district, near parks and metro.",
    tags:["Furnished","AC","Parking"]},
  {id:3,adTier:"red",   promo:true, pin:true, type:"sale",title:"Sea-View Villa, Batumi",
    price:420000,city:"Batumi",dist:"Makhinjauri",beds:5,baths:3,sqm:320,guests:10,
    amen:["Pool","Sea View","AC","WiFi"],
    img:p("batumi3"), agent:"Tamara Gvenetadze", phone:"+995 555 500 600",
    desc:"Luxurious villa above the Black Sea with infinity pool and panoramic terraces.",
    tags:["Sea View","Pool","Terrace"]},
  {id:4,adTier:"yellow",promo:false,pin:false,type:"rent",title:"Ski Chalet, Bakuriani",
    price:1200,city:"Bakuriani",dist:"Center",beds:3,baths:2,sqm:110,guests:6,
    amen:["Fireplace","WiFi","Parking"],
    img:p("bakuriani4"), agent:"Levan Dgebuadze", phone:"+995 555 700 800",
    desc:"Cozy wooden chalet right on the ski slopes. Perfect for winter getaways.",
    tags:["Ski","Fireplace","Mountain View"]},
  {id:5,adTier:"green", promo:true, pin:false,type:"rent",title:"Boutique Flat, Sighnaghi",
    price:550,city:"Sighnaghi",dist:"Old Town",beds:2,baths:1,sqm:65,guests:4,
    amen:["WiFi","Balcony","Mountain View"],
    img:p("sighnaghi5"), agent:"Ana Jikia", phone:"+995 555 900 010",
    desc:"Charming apartment in the 'City of Love' with panoramic Alazani Valley views.",
    tags:["Valley View","Wine Region","Romantic"]},
  {id:6,adTier:null,   promo:false,pin:false,type:"sale",title:"Mountain Guesthouse, Mestia",
    price:145000,city:"Mestia",dist:"Svaneti",beds:5,baths:3,sqm:200,guests:10,
    amen:["WiFi","Mountain View","Kitchen"],
    img:p("mestia6"), agent:"Irakli Tsiklauri", phone:"+995 555 020 030",
    desc:"Traditional Svan tower guesthouse in the heart of the Caucasus.",
    tags:["Svan Tower","Trekking","Unique"]},
  {id:7,adTier:"yellow",promo:false,pin:false,type:"rent",title:"Beachfront Studio, Kobuleti",
    price:700,city:"Kobuleti",dist:"Beachfront",beds:1,baths:1,sqm:48,guests:2,
    amen:["Sea View","Balcony","WiFi","AC"],
    img:p("kobuleti7"), agent:"Nino Kvaratskhelia", phone:"+995 555 100 200",
    desc:"Bright studio steps from the Black Sea beach with private sea-view balcony.",
    tags:["Sea View","Balcony","Beach"]},
  {id:8,adTier:null,   promo:false,pin:false,type:"sale",title:"Ski Apartment, Gudauri",
    price:98000,city:"Gudauri",dist:"Resort Zone",beds:2,baths:1,sqm:72,guests:4,
    amen:["WiFi","Mountain View","Parking"],
    img:p("gudauri8"), agent:"Giorgi Beridze", phone:"+995 555 300 400",
    desc:"Slope-side apartment in Georgia's premier ski resort. Excellent rental income.",
    tags:["Ski Resort","Investment","Mountain"]},
];

const SUB_PLANS = [
  { id:"1m",  label:"1 Month",  days:30,  color:"#4A90D9", bg:"#EBF4FF" },
  { id:"3m",  label:"3 Months", days:90,  color:"#7B61FF", bg:"#F3F0FF" },
  { id:"6m",  label:"6 Months", days:180, color:"#E8622A", bg:"#FDF1EB" },
  { id:"1y",  label:"1 Year",   days:365, color:"#0D7A3C", bg:"#EDFAF3" },
];

const addDays = (d) => {
  const dt = new Date();
  dt.setDate(dt.getDate() + d);
  return dt.toISOString();
};

const daysLeft = (expiry) => {
  if (!expiry) return -1;
  return Math.ceil((new Date(expiry) - new Date()) / 86400000);
};

const canPost = (user) => {
  if (!user) return false;
  if (user.role === "admin" || user.role === "moderator") return true;
  return daysLeft(user.subExpiry) > 0;
};

const USERS = [
  {id:1,name:"Nino Kvaratskhelia",phone:"+995 555 100 200",status:"active", role:"user",      subExpiry:addDays(22), listings:3,joined:"Jan 2025"},
  {id:2,name:"Giorgi Beridze",    phone:"+995 555 300 400",status:"active", role:"user",      subExpiry:addDays(5),  listings:1,joined:"Feb 2025"},
  {id:3,name:"Tamara Gvenetadze",phone:"+995 555 500 600",status:"banned", role:"user",      subExpiry:null,        listings:2,joined:"Mar 2025"},
  {id:4,name:"Levan Dgebuadze",  phone:"+995 555 700 800",status:"active", role:"moderator", subExpiry:addDays(90), listings:4,joined:"Mar 2025"},
  {id:5,name:"Ana Jikia",        phone:"+995 555 900 010",status:"pending",role:"user",      subExpiry:null,        listings:0,joined:"Apr 2025"},
];

const DFLT_F = {minP:"",maxP:"",minB:"",maxB:"",minS:"",maxS:"",guests:"",amen:[]};

const GEL_RATE = 2.65; // 1 USD = 2.65 GEL

const fmt = (price, type, currency = "USD") => {
  const amount = currency === "GEL"
    ? Math.round(price * GEL_RATE)
    : price;
  const symbol = currency === "GEL" ? "₾" : "$";
  const formatted = amount.toLocaleString();
  return type === "rent" ? `${symbol}${formatted}/mo` : `${symbol}${formatted}`;
};

const ADMIN_PHONE = "+995595424447";

const HERO_URL = "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Gergeti_Trinity_Church%2C_Kazbegi%2C_Georgia_%282%29.jpg/1200px-Gergeti_Trinity_Church%2C_Kazbegi%2C_Georgia_%282%29.jpg";
const HERO_FALLBACK = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Kazbegi_georgia.jpg/1200px-Kazbegi_georgia.jpg";

function GeoCross({ size = 20, color = C.red }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="17" y="2"  width="6" height="36" fill={color}/>
      <rect x="2"  y="17" width="36" height="6"  fill={color}/>
      <rect x="4"  y="4"  width="10" height="10" fill={color}/>
      <rect x="26" y="4"  width="10" height="10" fill={color}/>
      <rect x="4"  y="26" width="10" height="10" fill={color}/>
      <rect x="26" y="26" width="10" height="10" fill={color}/>
    </svg>
  );
}

function Toast({ msg, color = C.ok }) {
  if (!msg) return null;
  return (
    <div style={{
      position:"fixed", bottom:24, left:"50%", transform:"translateX(-50%)",
      background:color, color:"#fff", padding:"10px 22px", borderRadius:24,
      fontSize:13, fontWeight:700, zIndex:9999, whiteSpace:"nowrap",
      boxShadow:"0 4px 16px rgba(0,0,0,0.2)"
    }}>{msg}</div>
  );
}

function StatusBadge({ status }) {
  const map = {active:[C.ok,C.okBg], banned:[C.bad,C.badBg], pending:[C.pend,C.pendBg]};
  const [fg, bg] = map[status] || [C.txtMu, C.inp];
  return (
    <span style={{fontSize:10,fontWeight:700,padding:"2px 9px",borderRadius:14,
      background:bg, color:fg, textTransform:"uppercase"}}>{status}</span>
  );
}

function CountryPicker({ selected, onSelect }) {
  const [open, setOpen] = useState(false);
  const [q, setQ]       = useState("");
  const list = COUNTRIES.filter(c =>
    c.name.toLowerCase().includes(q.toLowerCase()) || c.code.includes(q)
  );
  return (
    <div style={{position:"relative", flexShrink:0}}>
      <button onClick={() => setOpen(o => !o)} style={{
        display:"flex", alignItems:"center", gap:5,
        padding:"10px 10px", borderRadius:10, background:C.inp,
        border:`1px solid ${open ? C.terra : C.bdr}`,
        fontSize:13, color:C.txtM, cursor:"pointer",
        fontFamily:"inherit", whiteSpace:"nowrap"
      }}>
        <span style={{fontSize:16}}>{selected.flag}</span>
        <span style={{fontWeight:700}}>{selected.code}</span>
        <span style={{fontSize:9, color:C.txtMu}}>▼</span>
      </button>
      {open && (
        <div style={{
          position:"absolute", top:"calc(100% + 4px)", left:0, width:230,
          background:C.card, border:`1px solid ${C.bdr}`, borderRadius:14,
          boxShadow:"0 8px 32px rgba(0,0,0,0.14)", zIndex:500, overflow:"hidden"
        }}>
          <div style={{padding:"8px 10px", borderBottom:`1px solid ${C.bdr}`}}>
            <input autoFocus placeholder="Search country…" value={q}
              onChange={e => setQ(e.target.value)}
              style={{width:"100%", padding:"7px 10px", borderRadius:8,
                border:`1px solid ${C.bdr}`, fontSize:12, background:C.inp,
                outline:"none", fontFamily:"inherit", boxSizing:"border-box"}}/>
          </div>
          <div style={{maxHeight:190, overflowY:"auto"}}>
            {list.map(c => (
              <button key={c.s} onClick={() => { onSelect(c); setOpen(false); setQ(""); }}
                style={{display:"flex", alignItems:"center", gap:10, width:"100%",
                  padding:"8px 12px",
                  background:selected.s === c.s ? C.terraL : "transparent",
                  border:"none", borderBottom:`1px solid ${C.bdr}`,
                  cursor:"pointer", fontFamily:"inherit", textAlign:"left"}}>
                <span style={{fontSize:18}}>{c.flag}</span>
                <span style={{fontSize:12, color:C.txt, flex:1}}>{c.name}</span>
                <span style={{fontSize:12, fontWeight:700, color:C.txtMu}}>{c.code}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function PhoneInput({ phone, setPhone, country, setCountry }) {
  return (
    <div style={{display:"flex", gap:8, marginBottom:13}}>
      <CountryPicker selected={country} onSelect={setCountry}/>
      <input
        type="tel" inputMode="numeric" autoComplete="tel"
        placeholder="555 123 456"
        value={phone}
        onChange={e => setPhone(e.target.value)}
        style={{flex:1, padding:"10px 13px", borderRadius:10,
          border:`1px solid ${C.bdr}`, fontSize:16,
          background:C.inp, color:C.txt, outline:"none", fontFamily:"inherit"}}
      />
    </div>
  );
}

async function loadFirebase() {
  if (window.__fbAuth) return window.__fbAuth;
  const load = src => new Promise((res,rej) => {
    const s = document.createElement("script");
    s.src = src; s.onload = res; s.onerror = rej;
    document.head.appendChild(s);
  });
  await load("https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js");
  await load("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth-compat.js");
  if (!window.firebase.apps.length) {
    window.firebase.initializeApp({
      apiKey: CONFIG.FIREBASE_API_KEY,
      authDomain: CONFIG.FIREBASE_AUTH_DOMAIN,
      projectId: CONFIG.FIREBASE_PROJECT_ID,
    });
  }
  window.__fbAuth = window.firebase.auth();
  return window.__fbAuth;
}

async function sendSMSCode(phone, onOK, onErr) {
  try {
    const auth = await loadFirebase();
    if (!window._rcv) {
      let el = document.getElementById("rcv");
      if (!el) { el = document.createElement("div"); el.id="rcv"; document.body.appendChild(el); }
      window._rcv = new window.firebase.auth.RecaptchaVerifier("rcv", {size:"invisible"});
    }
    window._conf = await auth.signInWithPhoneNumber(phone, window._rcv);
    onOK();
  } catch(e) {
    if (window._rcv) { try { window._rcv.clear(); } catch(_) {} window._rcv = null; }
    const msg = e.code==="auth/invalid-phone-number" ? "Invalid phone number. Use format: +995591234567"
      : e.code==="auth/too-many-requests" ? "Too many attempts. Wait a few minutes and try again."
      : e.message;
    onErr(msg);
  }
}

async function verifySMSCode(code, name, phone, onOK, onErr) {
  try {
    if (!window._conf) throw new Error("Request a new SMS code first.");
    const r = await window._conf.confirm(code);
    if (name) await r.user.updateProfile({ displayName: name });
    onOK({ name: r.user.displayName || name || "User", phone, uid: r.user.uid, provider: "phone" });
  } catch(e) {
    const msg = e.code==="auth/invalid-verification-code" ? "Wrong code — check your SMS and try again."
      : e.code==="auth/code-expired" ? "Code expired — request a new one."
      : e.message;
    onErr(msg);
  }
}

async function signInEmail(email, pass, onOK, onErr) {
  try {
    const auth = await loadFirebase();
    const r = await auth.signInWithEmailAndPassword(email, pass);
    onOK({ name: r.user.displayName || email.split("@")[0], email: r.user.email, uid: r.user.uid, provider: "email" });
  } catch(e) {
    onErr(e.code==="auth/user-not-found"?"No account with this email. Sign up first."
      :e.code==="auth/wrong-password"?"Wrong password."
      :e.code==="auth/invalid-email"?"Enter a valid email address."
      :e.message);
  }
}

async function signUpEmail(email, pass, name, onOK, onErr) {
  try {
    const auth = await loadFirebase();
    const r = await auth.createUserWithEmailAndPassword(email, pass);
    await r.user.updateProfile({ displayName: name });
    await r.user.sendEmailVerification();
    onOK({ name, email: r.user.email, uid: r.user.uid, provider: "email" });
  } catch(e) {
    onErr(e.code==="auth/email-already-in-use"?"Email already registered. Log in instead."
      :e.code==="auth/weak-password"?"Password must be at least 6 characters."
      :e.message);
  }
}

async function resetPass(email, onOK, onErr) {
  try {
    const auth = await loadFirebase();
    await auth.sendPasswordResetEmail(email);
    onOK();
  } catch(e) { onErr(e.code==="auth/user-not-found"?"No account with this email.":e.message); }
}

async function signInSocial(providerName, onOK, onErr) {
  try {
    if (!CONFIG.FIREBASE_API_KEY || CONFIG.FIREBASE_API_KEY.includes("YOUR_")) {
      alert(`${providerName} login: add your Firebase API key to CONFIG in the app file.`); return;
    }
    const auth = await loadFirebase();
    const provider = providerName === "google"
      ? new window.firebase.auth.GoogleAuthProvider()
      : new window.firebase.auth.FacebookAuthProvider();
    if (providerName === "google") { provider.addScope("email"); provider.addScope("profile"); }
    else { provider.addScope("email"); provider.addScope("public_profile"); }
    const r = await auth.signInWithPopup(provider);
    const u = r.user;
    onOK({ name: u.displayName || "User", email: u.email, photo: u.photoURL, uid: u.uid, provider: providerName });
  } catch(e) {
    if (e.code !== "auth/popup-closed-by-user") onErr(e.message);
  }
}

function ErrBox({ error }) {
  if (!error) return null;
  return <div style={{background:C.badBg,border:`1px solid ${C.bad}33`,borderRadius:10,padding:"9px 12px",marginBottom:12,fontSize:12,color:C.bad,lineHeight:1.5,display:"flex",gap:8}}><span>⚠️</span><span>{error}</span></div>;
}

function AuthTabs({ subMode, setSubMode, onSwitch }) {
  return <div style={{display:"flex",background:C.inp,borderRadius:10,padding:3,marginBottom:14,border:`1px solid ${C.bdr}`}}>
    {[["phone","📱 Phone"],["email","✉️ Email"]].map(([id,lb])=>(
      <button key={id} onClick={()=>{setSubMode(id);onSwitch();}}
        style={{flex:1,padding:"8px",borderRadius:8,border:"none",background:subMode===id?"#fff":"transparent",color:subMode===id?C.txt:C.txtMu,fontSize:12,fontWeight:subMode===id?700:400,cursor:"pointer",fontFamily:"inherit",transition:"all 0.15s"}}>
        {lb}
      </button>
    ))}
  </div>;
}

function SocialBtn({ icon, label, prefix, provider, onAuth }) {
  const [loading, setLoading] = useState(false);
  return <button onClick={async()=>{
      setLoading(true);
      await signInSocial(provider, d=>{setLoading(false);onAuth(d);}, e=>{setLoading(false);alert(e);});
    }} disabled={loading}
    style={{display:"flex",alignItems:"center",gap:10,width:"100%",padding:"11px 16px",borderRadius:12,border:`1.5px solid ${loading?C.terra:C.bdr}`,background:loading?C.terraL:C.card,color:C.txt,fontSize:13,cursor:loading?"default":"pointer",fontFamily:"inherit",marginBottom:8,boxSizing:"border-box",opacity:loading?0.8:1}}>
    <span style={{fontSize:18}}>{loading?"⏳":icon}</span>
    {loading?`Opening ${label}…`:`${prefix} ${label}`}
  </button>;
}


function OrDivider({ label }) {
  return (
    <div style={{display:"flex", alignItems:"center", gap:8, margin:"4px 0 13px"}}>
      <div style={{flex:1, height:1, background:C.bdr}}/>
      <span style={{fontSize:11, color:C.txtMu}}>{label}</span>
      <div style={{flex:1, height:1, background:C.bdr}}/>
    </div>
  );
}

function MiniHero({ appName, backLabel, onBack }) {
  return (
    <div style={{flexShrink:0, position:"relative", height:128,
      overflow:"hidden", background:"#2A3A4A"}}>
      <img src={HERO_URL} alt="Georgia Mountains"
        style={{width:"100%", height:"100%", objectFit:"cover",
          objectPosition:"center 30%", filter:"brightness(0.72)"}}
        onError={e => { e.target.src = HERO_FALLBACK; }}/>
      <div style={{position:"absolute", inset:0,
        background:"linear-gradient(to bottom,transparent 25%,rgba(245,248,255,0.96) 100%)"}}/>
      <div style={{position:"absolute", top:12, left:14,
        display:"flex", alignItems:"center", gap:7,
        background:"rgba(255,255,255,0.92)", backdropFilter:"blur(6px)",
        padding:"5px 12px", borderRadius:18}}>
        <GeoCross size={15}/>
        <span style={{fontSize:13, fontWeight:800, color:C.txt}}>{appName}</span>
      </div>
      <button onClick={onBack} style={{position:"absolute", top:12, right:14,
        background:"rgba(255,255,255,0.9)", border:"none", borderRadius:18,
        padding:"5px 12px", fontSize:12, color:C.txtM,
        cursor:"pointer", fontFamily:"inherit", fontWeight:600}}>
        {backLabel}
      </button>
    </div>
  );
}

function FormCard({ appName, backLabel, onBack, children }) {
  return (
    <div style={{flex:1, display:"flex", flexDirection:"column",
      overflow:"hidden", background:C.pageBg,
      fontFamily:"'Segoe UI',Georgia,sans-serif"}}>
      <MiniHero appName={appName} backLabel={backLabel} onBack={onBack}/>
      <div style={{flex:1, overflowY:"auto"}}>
        <div style={{background:C.card, margin:"0 14px", borderRadius:20,
          padding:"18px 16px", border:`1px solid ${C.bdr}`,
          boxShadow:"0 2px 20px rgba(30,60,120,0.08)",
          position:"relative", top:-18}}>
          {children}
        </div>
      </div>
    </div>
  );
}

function ListingCard({ listing, promoLabel, pinnedLabel, onSelect, currency = "USD" }) {
  const l = listing;
  const tier = l.adTier ? AD_TIERS[l.adTier] : null;
  return (
    <div onClick={() => onSelect(l)}
      style={{
        background: tier ? tier.bg : C.card,
        border:`1.5px solid ${tier ? tier.border : C.bdr}`,
        borderRadius:16, overflow:"hidden", cursor:"pointer",
        marginBottom:12, position:"relative"}}
      onMouseEnter={e => e.currentTarget.style.boxShadow=`0 6px 24px ${tier ? tier.border+"55" : "rgba(30,60,120,0.12)"}`}
      onMouseLeave={e => e.currentTarget.style.boxShadow="none"}>
      {/* Tier badge — top right */}
      {tier && (
        <div style={{position:"absolute",top:9,right:9,zIndex:2,
          background:tier.color, color:"#fff",
          fontSize:9,fontWeight:800,padding:"2px 9px",borderRadius:20,
          boxShadow:`0 2px 8px ${tier.color}66`}}>
          {tier.emoji} {tier.label}
        </div>
      )}
      {l.pin && (
        <div style={{position:"absolute",top:9,left:9,zIndex:2,background:C.red,
          color:"#fff",fontSize:9,fontWeight:800,padding:"2px 9px",borderRadius:20}}>
          📌 {pinnedLabel}
        </div>
      )}
      <div style={{height:148, overflow:"hidden"}}>
        <img src={l.img} alt={l.title}
          style={{width:"100%", height:"100%", objectFit:"cover"}}
          onError={e => { e.target.src = `https://picsum.photos/seed/${l.id}x/700/400`; }}/>
      </div>
      <div style={{padding:"10px 12px 12px"}}>
        <div style={{display:"flex", justifyContent:"space-between",
          alignItems:"flex-start", marginBottom:2}}>
          <div style={{fontSize:13, fontWeight:700, color:C.txt,
            lineHeight:1.3, flex:1, marginRight:8}}>{l.title}</div>
          <div style={{fontSize:14, fontWeight:800, color:C.terra,
            whiteSpace:"nowrap"}}>{fmt(l.price, l.type, currency)}</div>
        </div>
        <div style={{fontSize:11, color:C.txtMu, marginBottom:8}}>
          📍 {l.dist}, {l.city}
        </div>
        <div style={{display:"flex", gap:8, fontSize:11, color:C.txtM, flexWrap:"wrap"}}>
          {[["🛏",l.beds],["🚿",l.baths],["📐",`${l.sqm}m²`],["👥",l.guests]].map(([ic,v]) => (
            <span key={ic} style={{background:C.inp, padding:"2px 7px", borderRadius:8}}>
              {ic} {v}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function UserRow({ user, t, onChat, onNotify, onToggle, onToggleMod, onDelete, onActivateSub, onDeactivateSub }) {
  const isMod    = user.role === "moderator";
  const dl       = daysLeft(user.subExpiry);
  const hasSub   = dl > 0;
  const [confirmDel, setConfirmDel] = useState(false);
  const [showSub,    setShowSub]    = useState(false);

  const subColor = hasSub
    ? dl <= 7 ? C.pend : C.ok
    : C.bad;
  const subBg = hasSub
    ? dl <= 7 ? C.pendBg : C.okBg
    : C.badBg;

  return (
    <div style={{background:C.card,
      border:`1.5px solid ${isMod ? "#A855F7" : hasSub ? C.ok+"44" : C.bdr}`,
      borderRadius:14, padding:"12px 13px", marginBottom:8}}>

      {/* Top row — avatar + name + status badges */}
      <div style={{display:"flex", alignItems:"center", gap:10, marginBottom:8}}>
        <div style={{width:38, height:38, borderRadius:"50%", flexShrink:0,
          background:user.status==="banned" ? C.badBg : isMod ? "#F3E8FF" : C.skyL,
          display:"flex", alignItems:"center", justifyContent:"center",
          fontSize:15, fontWeight:800,
          color:user.status==="banned" ? C.bad : isMod ? "#7C3AED" : C.sky}}>
          {user.name[0]}
        </div>
        <div style={{flex:1, minWidth:0}}>
          <div style={{fontWeight:700, color:C.txt, fontSize:13,
            display:"flex", alignItems:"center", gap:5,
            overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>
            {user.name} {isMod && "👑"}
          </div>
          <div style={{fontSize:10, color:C.txtMu}}>{user.phone}</div>
        </div>
        <div style={{display:"flex", flexDirection:"column", alignItems:"flex-end", gap:3}}>
          <StatusBadge status={user.status}/>
          {/* Subscription badge */}
          <span style={{fontSize:9, fontWeight:700, padding:"2px 7px", borderRadius:10,
            background:subBg, color:subColor, textTransform:"uppercase", whiteSpace:"nowrap"}}>
            {hasSub
              ? `✅ ${dl}d left`
              : user.subExpiry ? `⛔ ${t.subExpired}` : `— ${t.subNone}`}
          </span>
        </div>
      </div>

      {/* Subscription expiry bar */}
      {hasSub && (
        <div style={{marginBottom:8}}>
          <div style={{display:"flex", justifyContent:"space-between",
            fontSize:9, color:C.txtMu, marginBottom:3}}>
            <span>📅 {t.subExpires}: {new Date(user.subExpiry).toLocaleDateString()}</span>
            <span style={{color:dl<=7?C.pend:C.ok, fontWeight:700}}>{dl} {t.subDaysLeft}</span>
          </div>
          <div style={{height:4, borderRadius:2, background:C.bdr, overflow:"hidden"}}>
            <div style={{height:"100%", borderRadius:2,
              background:dl<=7?C.pend:C.ok,
              width:`${Math.min(100, (dl/365)*100)}%`,
              transition:"width 0.3s"}}/>
          </div>
        </div>
      )}

      {/* Action buttons row */}
      <div style={{display:"flex", gap:5, marginBottom:6}}>
        <button onClick={onChat} style={{flex:1, padding:"6px 0", borderRadius:9,
          background:C.skyL, border:"none", color:C.sky,
          fontSize:10, fontWeight:700, cursor:"pointer", fontFamily:"inherit"}}>
          💬 {t.chatBtn}
        </button>
        <button onClick={onNotify} style={{flex:1, padding:"6px 0", borderRadius:9,
          background:C.goldL, border:"none", color:C.gold,
          fontSize:10, fontWeight:700, cursor:"pointer", fontFamily:"inherit"}}>
          📣 {t.notifyBtn}
        </button>
        <button onClick={onToggle} style={{flex:1, padding:"6px 0", borderRadius:9,
          background:user.status==="banned" ? C.okBg : C.badBg, border:"none",
          color:user.status==="banned" ? C.ok : C.bad,
          fontSize:10, fontWeight:700, cursor:"pointer", fontFamily:"inherit"}}>
          {user.status==="banned" ? `✅ ${t.activBtn}` : `🚫 ${t.banBtn}`}
        </button>
      </div>

      {/* Subscription control */}
      <div style={{background:hasSub ? C.okBg : "#FFF8F0",
        borderRadius:10, padding:"10px 11px", marginBottom:6,
        border:`1px solid ${hasSub ? C.ok+"33" : C.terra+"33"}`}}>
        <div style={{display:"flex", alignItems:"center",
          justifyContent:"space-between", marginBottom: showSub ? 10 : 0}}>
          <div>
            <div style={{fontSize:11, fontWeight:700,
              color:hasSub ? C.ok : C.terra, marginBottom:1}}>
              📋 {hasSub ? t.subActive : t.subNone}
            </div>
            <div style={{fontSize:9, color:C.txtMu}}>
              {hasSub
                ? `Until ${new Date(user.subExpiry).toLocaleDateString()} · Can post ads`
                : "Cannot post ads — activate to enable"}
            </div>
          </div>
          <button onClick={() => setShowSub(s=>!s)}
            style={{padding:"5px 10px", borderRadius:8, border:"none",
              background: hasSub ? C.badBg : C.terra,
              color: hasSub ? C.bad : "#fff",
              fontSize:10, fontWeight:700, cursor:"pointer", fontFamily:"inherit"}}>
            {hasSub ? t.subDeactivate : t.subActivate}
          </button>
        </div>

        {/* Duration picker — shown when toggling */}
        {showSub && (
          <div>
            {hasSub ? (
              <div>
                <div style={{fontSize:11, color:C.bad, marginBottom:8, fontWeight:600}}>
                  Remove posting access from {user.name}?
                </div>
                <div style={{display:"flex", gap:8}}>
                  <button onClick={() => { onDeactivateSub(user.id); setShowSub(false); }}
                    style={{flex:1, padding:"8px", borderRadius:9, background:C.bad,
                      border:"none", color:"#fff", fontSize:11, fontWeight:700,
                      cursor:"pointer", fontFamily:"inherit"}}>
                    Yes, Deactivate
                  </button>
                  <button onClick={() => setShowSub(false)}
                    style={{flex:1, padding:"8px", borderRadius:9, background:C.inp,
                      border:"none", color:C.txtM, fontSize:11, fontWeight:700,
                      cursor:"pointer", fontFamily:"inherit"}}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div style={{fontSize:10, color:C.txtMu, marginBottom:8, fontWeight:600}}>
                  {t.subPlan}:
                </div>
                <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:7}}>
                  {SUB_PLANS.map(plan => (
                    <button key={plan.id}
                      onClick={() => { onActivateSub(user.id, plan.days); setShowSub(false); }}
                      style={{padding:"9px 6px", borderRadius:10,
                        background:plan.bg, border:`1.5px solid ${plan.color}44`,
                        color:plan.color, fontSize:11, fontWeight:800,
                        cursor:"pointer", fontFamily:"inherit",
                        display:"flex", flexDirection:"column",
                        alignItems:"center", gap:2}}>
                      <span style={{fontSize:13}}>
                        {plan.id==="1m"?"📅":plan.id==="3m"?"📆":plan.id==="6m"?"🗓️":"⭐"}
                      </span>
                      {plan.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mod toggle + Delete */}
      <div style={{display:"flex", gap:6}}>
        <button onClick={onToggleMod}
          style={{flex:1, padding:"7px 0", borderRadius:9, border:"none",
            background:isMod ? "#F3E8FF" : "#EDE9FE",
            color:isMod ? "#7C3AED" : "#6D28D9",
            fontSize:10, fontWeight:700, cursor:"pointer", fontFamily:"inherit",
            display:"flex", alignItems:"center", justifyContent:"center", gap:4}}>
          {isMod ? `👑 ${t.removeMod}` : `👑 ${t.makeMod}`}
        </button>
        <button onClick={() => setConfirmDel(true)}
          style={{padding:"7px 12px", borderRadius:9, border:"none",
            background:C.badBg, color:C.bad,
            fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"inherit"}}>
          🗑️
        </button>
      </div>

      {/* Delete confirmation */}
      {confirmDel && (
        <div style={{marginTop:8, background:"#FEF0F0", borderRadius:10,
          padding:"10px 12px", border:`1px solid ${C.bad}22`}}>
          <div style={{fontSize:12, fontWeight:700, color:C.bad, marginBottom:8}}>
            Delete {user.name}? Cannot be undone.
          </div>
          <div style={{display:"flex", gap:8}}>
            <button onClick={() => { onDelete(user.id); setConfirmDel(false); }}
              style={{flex:1, padding:"7px", borderRadius:8, background:C.bad,
                border:"none", color:"#fff", fontSize:12, fontWeight:700,
                cursor:"pointer", fontFamily:"inherit"}}>
              Yes, Delete
            </button>
            <button onClick={() => setConfirmDel(false)}
              style={{flex:1, padding:"7px", borderRadius:8, background:C.inp,
                border:"none", color:C.txtM, fontSize:12, fontWeight:700,
                cursor:"pointer", fontFamily:"inherit"}}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ListingRow({ listing, pinLabel, unpinLabel, promLabel, removeLabel, onPin, onPromo }) {
  const l = listing;
  return (
    <div style={{background:l.promo ? C.goldL : C.card,
      border:`1.5px solid ${l.promo ? C.goldB : C.bdr}`,
      borderRadius:13, padding:"10px 12px", marginBottom:8,
      display:"flex", gap:10, alignItems:"center"}}>
      <img src={l.img} alt={l.title}
        style={{width:52, height:40, objectFit:"cover", borderRadius:9, flexShrink:0}}
        onError={e => { e.target.src = `https://picsum.photos/seed/${l.id}a/104/80`; }}/>
      <div style={{flex:1, minWidth:0}}>
        <div style={{fontWeight:700, color:C.txt, fontSize:12,
          overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>
          {l.title}
        </div>
        <div style={{fontSize:10, color:C.txtMu}}>
          {l.city} · {fmt(l.price, l.type)} / {fmt(l.price, l.type, "GEL")}
        </div>
        <div style={{display:"flex", gap:4, marginTop:2}}>
          {l.promo && <span style={{fontSize:8,background:C.gold,color:"#fff",
            padding:"1px 6px",borderRadius:10,fontWeight:700}}>⭐ AD</span>}
          {l.pin   && <span style={{fontSize:8,background:C.red, color:"#fff",
            padding:"1px 6px",borderRadius:10,fontWeight:700}}>📌</span>}
        </div>
      </div>
      <div style={{display:"flex", flexDirection:"column", gap:5}}>
        <button onClick={onPin} style={{padding:"4px 9px", borderRadius:8,
          background:l.pin ? C.badBg : C.inp, border:"none",
          color:l.pin ? C.bad : C.txtM,
          fontSize:10, fontWeight:700, cursor:"pointer",
          fontFamily:"inherit", whiteSpace:"nowrap"}}>
          {l.pin ? unpinLabel : `📌 ${pinLabel}`}
        </button>
        <button onClick={onPromo} style={{padding:"4px 9px", borderRadius:8,
          background:l.promo ? C.badBg : C.goldL, border:"none",
          color:l.promo ? C.bad : C.gold,
          fontSize:10, fontWeight:700, cursor:"pointer",
          fontFamily:"inherit", whiteSpace:"nowrap"}}>
          {l.promo ? removeLabel : `⭐ ${promLabel}`}
        </button>
      </div>
    </div>
  );
}

function ChatBubble({ msg }) {
  const isAdmin = msg.from === "admin";
  return (
    <div style={{alignSelf: isAdmin ? "flex-end" : "flex-start",
      background: isAdmin ? C.terra : C.inp,
      color: isAdmin ? "#fff" : C.txt,
      padding:"7px 12px", borderRadius:12, fontSize:12, maxWidth:"75%"}}>
      {msg.text}
      {msg.time && (
        <div style={{fontSize:9, opacity:0.6, marginTop:2}}>{msg.time}</div>
      )}
    </div>
  );
}

function FiltersPanel({ filters, setFilters, onClose, t, currency = "USD" }) {
  const [lc, setLc] = useState({ ...filters });
  const set  = (k, v) => setLc(prev => ({ ...prev, [k]: v }));
  const togA = a => setLc(prev => ({
    ...prev,
    amen: prev.amen.includes(a) ? prev.amen.filter(x => x !== a) : [...prev.amen, a],
  }));

  return (
    <div style={{position:"absolute",inset:0,background:"rgba(10,20,50,0.5)",
      zIndex:300,display:"flex",alignItems:"flex-end"}} onClick={onClose}>
      <div style={{background:C.card,borderRadius:"22px 22px 0 0",
        width:"100%",maxHeight:"88%",overflowY:"auto"}}
        onClick={e => e.stopPropagation()}>
        <div style={{display:"flex",justifyContent:"center",padding:"10px 0 4px"}}>
          <div style={{width:36,height:4,borderRadius:3,background:C.bdr}}/>
        </div>
        <div style={{padding:"0 18px 24px"}}>
          <div style={{display:"flex",justifyContent:"space-between",
            alignItems:"center",marginBottom:18}}>
            <h3 style={{fontSize:17,fontWeight:800,color:C.txt,margin:0}}>
              🔍 {t.filters}
            </h3>
            <button onClick={() => setLc({ ...DFLT_F })}
              style={{fontSize:12,color:C.terra,background:"none",border:"none",
                cursor:"pointer",fontWeight:700,fontFamily:"inherit"}}>
              {t.clearAll}
            </button>
          </div>

          {/* Price */}
          <div style={{marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
              <div style={{fontSize:12,fontWeight:700,color:C.txtM}}>💰 Price</div>
              <span style={{fontSize:11,fontWeight:700,color:C.terra,
                background:C.terraL,padding:"2px 10px",borderRadius:12}}>
                {currency === "GEL" ? "₾ GEL" : "$ USD"}
              </span>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[[t.minP,"minP","0"],[t.maxP,"maxP","999999"]].map(([label,k,ph]) => (
                <div key={k}>
                  <label style={{fontSize:10,fontWeight:700,color:C.txtMu,
                    textTransform:"uppercase",letterSpacing:"0.07em",
                    display:"block",marginBottom:4}}>{label}</label>
                  <input type="number" placeholder={ph} value={lc[k]}
                    onChange={e => set(k, e.target.value)}
                    style={{width:"100%",padding:"9px 12px",borderRadius:10,
                      border:`1px solid ${C.bdr}`,fontSize:13,background:C.inp,
                      color:C.txt,outline:"none",fontFamily:"inherit",boxSizing:"border-box"}}/>
                </div>
              ))}
            </div>
          </div>

          {/* Bedrooms */}
          <div style={{marginBottom:16}}>
            <div style={{fontSize:12,fontWeight:700,color:C.txtM,marginBottom:10}}>
              🛏 {t.beds}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[[t.minB,"minB","1"],[t.maxB,"maxB","10"]].map(([label,k,ph]) => (
                <div key={k}>
                  <label style={{fontSize:10,fontWeight:700,color:C.txtMu,
                    textTransform:"uppercase",letterSpacing:"0.07em",
                    display:"block",marginBottom:4}}>{label}</label>
                  <input type="number" placeholder={ph} value={lc[k]}
                    onChange={e => set(k, e.target.value)}
                    style={{width:"100%",padding:"9px 12px",borderRadius:10,
                      border:`1px solid ${C.bdr}`,fontSize:13,background:C.inp,
                      color:C.txt,outline:"none",fontFamily:"inherit",boxSizing:"border-box"}}/>
                </div>
              ))}
            </div>
          </div>

          {/* Area */}
          <div style={{marginBottom:16}}>
            <div style={{fontSize:12,fontWeight:700,color:C.txtM,marginBottom:10}}>
              📐 Area m²
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[[t.minS,"minS","20"],[t.maxS,"maxS","500"]].map(([label,k,ph]) => (
                <div key={k}>
                  <label style={{fontSize:10,fontWeight:700,color:C.txtMu,
                    textTransform:"uppercase",letterSpacing:"0.07em",
                    display:"block",marginBottom:4}}>{label}</label>
                  <input type="number" placeholder={ph} value={lc[k]}
                    onChange={e => set(k, e.target.value)}
                    style={{width:"100%",padding:"9px 12px",borderRadius:10,
                      border:`1px solid ${C.bdr}`,fontSize:13,background:C.inp,
                      color:C.txt,outline:"none",fontFamily:"inherit",boxSizing:"border-box"}}/>
                </div>
              ))}
            </div>
          </div>

          {/* Guests */}
          <div style={{marginBottom:16}}>
            <div style={{fontSize:12,fontWeight:700,color:C.txtM,marginBottom:10}}>
              👥 {t.guests}
            </div>
            <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
              {[1,2,3,4,5,6,8,10].map(n => (
                <button key={n} onClick={() => set("guests", lc.guests == n ? "" : n)}
                  style={{padding:"6px 14px",borderRadius:20,
                    border:`1.5px solid ${lc.guests == n ? C.terra : C.bdr}`,
                    background:lc.guests == n ? C.terraL : "transparent",
                    color:lc.guests == n ? C.terra : C.txtM,
                    fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                  {n}+
                </button>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div style={{marginBottom:22}}>
            <div style={{fontSize:12,fontWeight:700,color:C.txtM,marginBottom:10}}>
              ✨ {t.amenLabel}
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
              {AMENITIES.map(a => {
                const on = lc.amen.includes(a);
                return (
                  <button key={a} onClick={() => togA(a)}
                    style={{padding:"6px 12px",borderRadius:20,
                      border:`1.5px solid ${on ? C.sky : C.bdr}`,
                      background:on ? C.skyL : "transparent",
                      color:on ? C.sky : C.txtM,
                      fontSize:11,fontWeight:on ? 700 : 400,
                      cursor:"pointer",fontFamily:"inherit"}}>
                    {a}
                  </button>
                );
              })}
            </div>
          </div>

          <button onClick={() => { setFilters(lc); onClose(); }}
            style={{width:"100%",padding:"14px",borderRadius:14,
              background:C.terra,border:"none",color:"#fff",
              fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"inherit",
              boxShadow:`0 4px 18px ${C.terra}50`}}>
            {t.apply}
          </button>
        </div>
      </div>
    </div>
  );
}

function PhoneShell({ children }) {
  return (
    <div style={{minHeight:"100vh",
      background:"linear-gradient(150deg,#C8DFF7 0%,#EAF4FE 30%,#D6EFE8 65%,#FFF0E6 100%)",
      display:"flex",flexDirection:"column",
      alignItems:"center",justifyContent:"flex-start",padding:"20px 0 48px"}}>
      <div style={{width:"100%",maxWidth:430,background:C.card,borderRadius:46,
        border:`2px solid ${C.bdr}`,
        boxShadow:"0 24px 64px rgba(30,60,120,0.14),0 4px 16px rgba(0,0,0,0.07)",
        overflow:"hidden",height:780,
        display:"flex",flexDirection:"column",position:"relative"}}>
        {/* Status bar */}
        <div style={{flexShrink:0,background:C.nav,padding:"10px 22px 6px",
          display:"flex",justifyContent:"space-between",alignItems:"center",
          borderBottom:`1px solid ${C.bdr}`}}>
          <span style={{fontSize:11,fontWeight:800,color:C.txt}}>9:41</span>
          <div style={{width:76,height:13,background:C.txt,borderRadius:10}}/>
          <div style={{display:"flex",gap:4,alignItems:"center",fontSize:10,color:C.txtMu}}>
            <span>▲▲▲</span><span>WiFi</span><span>🔋</span>
          </div>
        </div>
        {/* Screen area fills remaining height */}
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
          {children}
        </div>
      </div>
    </div>
  );
}

const LANG_OPTIONS = [
  {code:"en", flag:"🇬🇧", native:"English",  name:"English" },
  {code:"ka", flag:"🇬🇪", native:"ქართული", name:"Georgian"},
  {code:"ru", flag:"🇷🇺", native:"Русский",  name:"Russian" },
];

function SplashScreen({ onPick }) {
  const [hov, setHov] = useState(null);
  return (
    <div style={{flex:1,overflowY:"auto",position:"relative",background:"#1A2A3A",
      fontFamily:"'Segoe UI',Georgia,sans-serif"}}>

      {/* Full hero photo */}
      <div style={{position:"relative",height:300,overflow:"hidden",background:"#243040"}}>
        <img src={HERO_URL} alt="Georgia Mountains"
          style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center 38%"}}
          onError={e => { e.target.src = HERO_FALLBACK; }}/>
        <div style={{position:"absolute",inset:0,
          background:"linear-gradient(to bottom,rgba(0,0,0,0.15) 0%,rgba(0,0,0,0.5) 65%,rgba(26,42,58,1) 100%)"}}/>
        {/* Logo */}
        <div style={{position:"absolute",top:16,left:16,
          display:"flex",alignItems:"center",gap:9,
          background:"rgba(255,255,255,0.15)",backdropFilter:"blur(10px)",
          padding:"8px 16px",borderRadius:24,border:"1px solid rgba(255,255,255,0.25)"}}>
          <GeoCross size={20} color="#FF6B6B"/>
          <span style={{fontSize:18,fontWeight:800,color:"#fff",letterSpacing:"-0.5px"}}>
            Bina
          </span>
        </div>
        <div style={{position:"absolute",top:16,right:16,
          display:"flex",alignItems:"center",gap:6,
          background:"rgba(255,255,255,0.15)",backdropFilter:"blur(10px)",
          padding:"7px 13px",borderRadius:20,border:"1px solid rgba(255,255,255,0.22)"}}>
          <span style={{fontSize:15}}>🇬🇪</span>
          <span style={{fontSize:11,color:"rgba(255,255,255,0.9)",fontWeight:600}}>Georgia</span>
        </div>
        <div style={{position:"absolute",bottom:14,left:0,right:0,textAlign:"center"}}>
          <div style={{fontSize:11,letterSpacing:"0.35em",
            color:"rgba(255,220,180,0.85)",textTransform:"uppercase",marginBottom:6}}>
            თბილისი · Tbilisi · Тбилиси
          </div>
          <div style={{fontSize:26,fontWeight:800,color:"#fff",lineHeight:1.2,
            textShadow:"0 2px 12px rgba(0,0,0,0.4)"}}>Real Estate in</div>
          <div style={{fontSize:30,fontWeight:800,color:"#FFD580",lineHeight:1.1,
            textShadow:"0 2px 16px rgba(0,0,0,0.5)"}}>Beautiful Georgia</div>
        </div>
      </div>

      {/* City thumbnails */}
      <div style={{display:"flex",gap:8,padding:"14px 18px 0",justifyContent:"center"}}>
        {[
          {src:"https://picsum.photos/seed/tbs-old/200/120",  label:"Tbilisi"},
          {src:"https://picsum.photos/seed/bat-night/200/120",label:"Batumi"},
          {src:"https://picsum.photos/seed/mes-mtn/200/120",  label:"Mestia"},
        ].map(({ src, label }) => (
          <div key={label} style={{position:"relative",width:88,height:64,borderRadius:12,
            overflow:"hidden",border:"2px solid rgba(255,255,255,0.35)",
            boxShadow:"0 4px 14px rgba(0,0,0,0.3)"}}>
            <img src={src} alt={label}
              style={{width:"100%",height:"100%",objectFit:"cover"}}/>
            <div style={{position:"absolute",bottom:0,left:0,right:0,
              background:"linear-gradient(transparent,rgba(0,0,0,0.7))",
              padding:"6px 4px 4px",textAlign:"center"}}>
              <span style={{fontSize:9,color:"#fff",fontWeight:700}}>{label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Language picker card */}
      <div style={{margin:"14px 16px 20px",background:"rgba(255,255,255,0.97)",
        backdropFilter:"blur(16px)",borderRadius:24,padding:"18px 18px 20px",
        border:"1px solid rgba(255,255,255,0.8)",boxShadow:"0 8px 32px rgba(0,0,0,0.2)"}}>
        <div style={{textAlign:"center",marginBottom:14}}>
          <div style={{fontSize:10,letterSpacing:"0.2em",color:C.txtMu,
            textTransform:"uppercase",marginBottom:4}}>
            Select Language · აირჩიეთ ენა · Выберите язык
          </div>
          <div style={{fontSize:15,fontWeight:700,color:C.txt}}>
            Choose your language
          </div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:9}}>
          {LANG_OPTIONS.map(l => (
            <button key={l.code}
              onClick={() => onPick(l.code)}
              onMouseEnter={() => setHov(l.code)}
              onMouseLeave={() => setHov(null)}
              style={{display:"flex",alignItems:"center",gap:14,padding:"13px 16px",
                borderRadius:14,
                border:`2px solid ${hov === l.code ? C.terra : C.bdr}`,
                background:hov === l.code ? C.terraL : C.inp,
                cursor:"pointer",transition:"all 0.15s",fontFamily:"inherit"}}>
              <span style={{fontSize:28,lineHeight:1}}>{l.flag}</span>
              <div style={{flex:1,textAlign:"left"}}>
                <div style={{fontSize:15,fontWeight:700,color:C.txt}}>{l.native}</div>
                <div style={{fontSize:11,color:C.txtMu}}>{l.name}</div>
              </div>
              <span style={{fontSize:18,color:hov === l.code ? C.terra : C.bdrM}}>›</span>
            </button>
          ))}
        </div>
        <div style={{textAlign:"center",marginTop:12,fontSize:10,color:C.txtMu,lineHeight:1.5}}>
          🇬🇪 Tbilisi · Batumi · Bakuriani · Gudauri · Sighnaghi · Mestia · Kobuleti
        </div>
      </div>
    </div>
  );
}


function AuthScreen({ onAuth, onChangeLang, lang, t }) {
  const [mode,    setMode]    = useState("home");
  const [subMode, setSubMode] = useState("phone");
  const [phone,   setPhone]   = useState("");
  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [pass,    setPass]    = useState("");
  const [otp,     setOtp]     = useState(["","","","","",""]);
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const [resetOK, setResetOK] = useState(false);

  const clearErr = () => setError("");
  const social = d => onAuth("user", d.name, "", d);

  const doSendSMS = async () => {
    clearErr();
    if (!phone.trim()) { setError("Enter your phone number."); return; }
    setLoading(true);
    const full = country.code + phone.replace(/\s/g,"");
    await sendSMSCode(full, ()=>{setLoading(false);setMode("otp");}, e=>{setLoading(false);setError(e);});
  };

  const doVerify = async () => {
    clearErr();
    const code = otp.join("");
    if (code.length < 6) { setError("Enter all 6 digits."); return; }
    setLoading(true);
    const full = country.code + phone.replace(/\s/g,"");
    await verifySMSCode(code, name, full, d=>{setLoading(false);onAuth("user",d.name,full,d);}, e=>{setLoading(false);setError(e);});
  };

  const doEmailLogin = async () => {
    clearErr();
    if (!email.trim()) { setError("Enter your email."); return; }
    if (!pass.trim()) { setError("Enter your password."); return; }
    setLoading(true);
    await signInEmail(email, pass, d=>{setLoading(false);onAuth("user",d.name,"",d);}, e=>{setLoading(false);setError(e);});
  };

  const doEmailSignup = async () => {
    clearErr();
    if (!name.trim()) { setError("Enter your name."); return; }
    if (!email.trim()) { setError("Enter your email."); return; }
    if (pass.length < 6) { setError("Password needs at least 6 characters."); return; }
    setLoading(true);
    await signUpEmail(email, pass, name, d=>{setLoading(false);onAuth("user",d.name,"",d);}, e=>{setLoading(false);setError(e);});
  };

  const doReset = async () => {
    clearErr();
    if (!email.trim()) { setError("Enter your email first."); return; }
    setLoading(true);
    await resetPass(email, ()=>{setLoading(false);setResetOK(true);}, e=>{setLoading(false);setError(e);});
  };

  const inputStyle = {width:"100%",padding:"10px 13px",borderRadius:10,border:`1px solid ${C.bdr}`,fontSize:16,background:C.inp,color:C.txt,marginBottom:9,boxSizing:"border-box",outline:"none",fontFamily:"inherit"};
  const submitBtn = (onClick, label) => (
    <button onClick={onClick} disabled={loading}
      style={{width:"100%",padding:"13px",borderRadius:12,border:"none",
        background:loading?C.bdr:C.terra,color:loading?C.txtMu:"#fff",
        fontSize:14,fontWeight:700,cursor:loading?"default":"pointer",
        fontFamily:"inherit",marginBottom:8,
        boxShadow:loading?"none":`0 3px 12px ${C.terra}44`}}>
      {label}
    </button>
  );
  const errBox = error ? (
    <div style={{background:C.badBg,border:`1px solid ${C.bad}33`,borderRadius:10,padding:"9px 12px",marginBottom:12,fontSize:12,color:C.bad,display:"flex",gap:8}}>
      <span>⚠️</span><span>{error}</span>
    </div>
  ) : null;
  const tabBar = (
    <div style={{display:"flex",background:C.inp,borderRadius:10,padding:3,marginBottom:14,border:`1px solid ${C.bdr}`}}>
      {[["phone","📱 Phone"],["email","✉️ Email"]].map(([id,lb])=>(
        <button key={id} onClick={()=>{setSubMode(id);clearErr();setResetOK(false);}}
          style={{flex:1,padding:"8px",borderRadius:8,border:"none",background:subMode===id?"#fff":"transparent",color:subMode===id?C.txt:C.txtMu,fontSize:12,fontWeight:subMode===id?700:400,cursor:"pointer",fontFamily:"inherit"}}>
          {lb}
        </button>
      ))}
    </div>
  );

  if (mode === "home") return (
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",background:C.card,fontFamily:"'Segoe UI',Georgia,sans-serif"}}>
      <div style={{flexShrink:0,position:"relative",height:265,overflow:"hidden",background:"#2A3A4A"}}>
        <img src={HERO_URL} alt="Georgia" style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center 30%"}} onError={e=>{e.target.src=HERO_FALLBACK;}}/>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,rgba(0,0,0,0.08) 0%,rgba(255,255,255,1) 100%)"}}/>
        <div style={{position:"absolute",top:14,left:14,display:"flex",alignItems:"center",gap:8,background:"rgba(255,255,255,0.92)",backdropFilter:"blur(8px)",padding:"7px 14px",borderRadius:22}}>
          <GeoCross size={17}/><span style={{fontSize:15,fontWeight:800,color:C.txt}}>{t.app}</span>
        </div>
        <button onClick={onChangeLang} style={{position:"absolute",top:14,right:14,background:"rgba(255,255,255,0.92)",border:"none",borderRadius:18,padding:"6px 12px",fontSize:11,color:C.txtM,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>🌐 {lang.toUpperCase()}</button>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"4px 22px 24px"}}>
        <h2 style={{fontSize:21,fontWeight:800,color:C.txt,margin:"0 0 5px"}}>{t.welcome}</h2>
        <p style={{color:C.txtMu,fontSize:12,margin:"0 0 20px",lineHeight:1.6}}>{t.sub}</p>
        <button onClick={()=>setMode("signup")} style={{width:"100%",padding:"14px",borderRadius:14,background:C.terra,border:"none",color:"#fff",fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"inherit",marginBottom:10}}>{t.create}</button>
        <button onClick={()=>setMode("login")} style={{width:"100%",padding:"14px",borderRadius:14,background:C.card,border:`1.5px solid ${C.bdr}`,color:C.txt,fontSize:15,fontWeight:600,cursor:"pointer",fontFamily:"inherit",marginBottom:10}}>{t.login}</button>
        <button onClick={()=>onAuth("guest","Guest")} style={{width:"100%",padding:"12px",borderRadius:14,background:C.inp,border:"none",color:C.txtMu,fontSize:13,cursor:"pointer",fontFamily:"inherit",marginBottom:8}}>{t.guest}</button>
        <p style={{textAlign:"center",fontSize:11,color:C.txtMu,margin:"6px 0 0"}}>{t.guestNote}</p>
      </div>
    </div>
  );

  if (mode === "login") return (
    <FormCard appName={t.app} backLabel={t.back} onBack={()=>{setMode("home");clearErr();}}>
      <h2 style={{fontSize:18,fontWeight:800,color:C.txt,margin:"0 0 14px"}}>{t.login}</h2>
      <SocialBtn icon="🔵" label="Facebook" prefix={t.contWith} provider="facebook" onAuth={social}/>
      <SocialBtn icon="🔴" label="Google"   prefix={t.contWith} provider="google"   onAuth={social}/>
      <OrDivider label="or"/>
      {tabBar}
      {errBox}
      {subMode==="phone" ? <>
        <PhoneInput phone={phone} setPhone={setPhone} country={country} setCountry={setCountry}/>
        {submitBtn(doSendSMS, loading?"⏳ Sending SMS…":t.sendCode)}
        <p style={{textAlign:"center",fontSize:10,color:C.txtMu,margin:"0 0 4px"}}>6-digit code sent to your phone</p>
      </> : <>
        <input placeholder="Email" value={email} type="email" autoComplete="email" onChange={e=>setEmail(e.target.value)} style={inputStyle}/>
        <input placeholder="Password" value={pass} type="password" onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doEmailLogin()} style={inputStyle}/>
        {resetOK && <div style={{background:C.okBg,borderRadius:8,padding:"8px 12px",marginBottom:8,fontSize:12,color:C.ok}}>✅ Reset email sent.</div>}
        {submitBtn(doEmailLogin, loading?"⏳ Logging in…":"Log In with Email")}
        <button onClick={doReset} style={{width:"100%",padding:"8px",background:"none",border:"none",color:C.sky,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>Forgot password?</button>
      </>}
      <p style={{textAlign:"center",fontSize:12,color:C.txtMu,margin:"8px 0 0"}}>
        No account? <button onClick={()=>{setMode("signup");clearErr();}} style={{background:"none",border:"none",color:C.terra,fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>Sign up</button>
      </p>
    </FormCard>
  );

  if (mode === "signup") return (
    <FormCard appName={t.app} backLabel={t.back} onBack={()=>{setMode("home");clearErr();}}>
      <h2 style={{fontSize:18,fontWeight:800,color:C.txt,margin:"0 0 14px"}}>{t.create}</h2>
      <SocialBtn icon="🔵" label="Facebook" prefix={t.contWith} provider="facebook" onAuth={social}/>
      <SocialBtn icon="🔴" label="Google"   prefix={t.contWith} provider="google"   onAuth={social}/>
      <OrDivider label="or"/>
      {tabBar}
      {errBox}
      <input placeholder={t.fullName} value={name} autoComplete="name" onChange={e=>setName(e.target.value)} style={inputStyle}/>
      {subMode==="phone" ? <>
        <PhoneInput phone={phone} setPhone={setPhone} country={country} setCountry={setCountry}/>
        {submitBtn(doSendSMS, loading?"⏳ Sending SMS…":t.sendCode)}
        <p style={{textAlign:"center",fontSize:10,color:C.txtMu,margin:"0 0 4px"}}>6-digit code sent to your phone</p>
      </> : <>
        <input placeholder="Email" value={email} type="email" onChange={e=>setEmail(e.target.value)} style={inputStyle}/>
        <input placeholder="Password (min 6 characters)" value={pass} type="password" onChange={e=>setPass(e.target.value)} style={inputStyle}/>
        {submitBtn(doEmailSignup, loading?"⏳ Creating…":"Create Account with Email")}
      </>}
      <p style={{textAlign:"center",fontSize:12,color:C.txtMu,margin:"8px 0 0"}}>
        Have account? <button onClick={()=>{setMode("login");clearErr();}} style={{background:"none",border:"none",color:C.terra,fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>Log in</button>
      </p>
    </FormCard>
  );

  if (mode === "otp") return (
    <FormCard appName={t.app} backLabel={t.back} onBack={()=>{setMode("login");clearErr();setOtp(["","","","","",""]);if(window._rcv){try{window._rcv.clear();}catch(_){}window._rcv=null;}}}>
      <div style={{textAlign:"center",marginBottom:14}}>
        <div style={{fontSize:36,marginBottom:8}}>📱</div>
        <h2 style={{fontSize:17,fontWeight:800,color:C.txt,margin:"0 0 4px"}}>{t.verifyTitle}</h2>
        <p style={{color:C.txtMu,fontSize:12,margin:0}}>{t.sentTo} {country.code} {phone}</p>
        <p style={{color:C.ok,fontSize:11,margin:"6px 0 0",background:C.okBg,borderRadius:8,padding:"5px 10px"}}>✅ SMS sent! Enter the 6-digit code.</p>
      </div>
      {errBox}
      <div style={{display:"flex",gap:6,justifyContent:"center",marginBottom:18}}>
        {otp.map((d,i)=>(
          <input key={i} id={`otp${i}`} maxLength={1} value={d} inputMode="numeric" pattern="[0-9]*"
            onChange={e=>{const v=e.target.value.replace(/\D/,"").slice(-1);const n=[...otp];n[i]=v;setOtp(n);if(v&&i<5)document.getElementById(`otp${i+1}`)?.focus();}}
            onKeyDown={e=>{if(e.key==="Backspace"&&!otp[i]&&i>0)document.getElementById(`otp${i-1}`)?.focus();}}
            style={{width:40,height:48,textAlign:"center",fontSize:18,fontWeight:800,border:`2px solid ${d?C.terra:C.bdr}`,borderRadius:10,background:d?C.terraL:C.inp,color:C.txt,outline:"none",fontFamily:"inherit"}}/>
        ))}
      </div>
      {submitBtn(doVerify, loading?"⏳ Verifying…":t.verify)}
      <button onClick={()=>{setOtp(["","","","","",""]);clearErr();setMode("login");}} style={{width:"100%",padding:"8px",background:"none",border:"none",color:C.sky,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>← Change number</button>
      <button onClick={async()=>{setOtp(["","","","","",""]);clearErr();await doSendSMS();}} style={{width:"100%",padding:"8px",background:"none",border:"none",color:C.txtMu,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>Resend SMS</button>
    </FormCard>
  );

  return null;
}

function BottomBar({tab,onTab,favCount,isGuest,userCanPost,onProfile}){
  const tabs=isGuest
    ?[{id:"browse",ic:"🔍",lb:"Browse"}]
    :[
      {id:"browse",ic:"🔍",lb:"Browse"},
      {id:"post",  ic:"➕",lb:"Post",  locked:!userCanPost},
      {id:"mylist",ic:"📋",lb:"Mine"},
      {id:"favs",  ic:"❤️",lb:"Saved"},
      {id:"profile",ic:"👤",lb:"Profile"},
    ];
  return <div style={{flexShrink:0,background:C.nav,borderTop:`1px solid ${C.bdr}`,display:"flex",padding:"6px 0 8px",boxShadow:"0 -2px 12px rgba(30,60,120,0.06)"}}>
    {tabs.map(tb=><button key={tb.id} onClick={()=>{
        if(tb.locked){onTab(tb.id,true);return;}
        if(tb.id==="profile"){onProfile();return;}
        onTab(tb.id,false);
      }}
      style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:2,background:"none",border:"none",cursor:tb.locked?"default":"pointer",padding:"4px 0",position:"relative",opacity:tb.locked?0.5:1}}>
      <span style={{fontSize:19,lineHeight:1,position:"relative"}}>
        {tb.locked?"🔒":tb.ic}
        {tb.id==="favs"&&favCount>0&&<span style={{position:"absolute",top:-4,right:-6,background:C.bad,color:"#fff",borderRadius:"50%",width:14,height:14,fontSize:8,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center"}}>{favCount>9?"9+":favCount}</span>}
      </span>
      <span style={{fontSize:9,fontWeight:tab===tb.id?800:400,color:tab===tb.id?C.terra:C.txtMu}}>{tb.lb}</span>
      {tab===tb.id&&<div style={{position:"absolute",bottom:-8,left:"50%",transform:"translateX(-50%)",width:20,height:2,background:C.terra,borderRadius:2}}/>}
    </button>)}
  </div>;
}

function PostScreen({onBack,onSubmit,editL,user,t}){
  const isEdit=!!editL;

  if (!canPost(user)) return (
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",
      fontFamily:"'Segoe UI',Georgia,sans-serif"}}>
      <div style={{flexShrink:0,background:C.nav,padding:"0 14px",height:50,
        display:"flex",alignItems:"center",borderBottom:`1px solid ${C.bdr}`}}>
        <button onClick={onBack} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:C.txtM}}>←</button>
        <span style={{fontSize:14,fontWeight:800,color:C.txt,marginLeft:10}}>Post a Listing</span>
      </div>
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",
        justifyContent:"center",padding:28,textAlign:"center"}}>
        <div style={{fontSize:52,marginBottom:16}}>🔒</div>
        <div style={{fontSize:18,fontWeight:800,color:C.txt,marginBottom:8}}>
          Subscription Required
        </div>
        <div style={{fontSize:13,color:C.txtMu,lineHeight:1.7,marginBottom:24,maxWidth:280}}>
          To post ads on Bina, you need an active posting subscription.<br/><br/>
          Contact the admin to activate your account for <b>1 month, 3 months, 6 months, or 1 year</b>.
        </div>
        <div style={{background:C.inp,borderRadius:14,padding:"14px 20px",
          border:`1px solid ${C.bdr}`,marginBottom:20,width:"100%",maxWidth:280}}>
          <div style={{fontSize:11,color:C.txtMu,marginBottom:4}}>Contact admin via WhatsApp:</div>
          <a href={`https://wa.me/${CONFIG.WHATSAPP_NUMBER.replace(/\D/g,"")}?text=${encodeURIComponent("Hi! I'd like to activate my posting subscription on Bina.")}`}
            target="_blank" rel="noreferrer"
            style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,
              padding:"11px",borderRadius:11,background:"#25D366",color:"#fff",
              fontSize:13,fontWeight:700,textDecoration:"none"}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Message Admin on WhatsApp
          </a>
        </div>
        <button onClick={onBack}
          style={{padding:"10px 24px",borderRadius:12,background:C.inp,border:"none",
            color:C.txtM,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>
          ← Back to Browse
        </button>
      </div>
    </div>
  );
  const[form,setForm]=useState(editL?{title:editL.title,type:editL.type,city:editL.city,dist:editL.dist,price:String(editL.price),beds:String(editL.beds),baths:String(editL.baths),sqm:String(editL.sqm||""),guests:String(editL.guests),desc:editL.desc,amen:[...(editL.amen||[])],tags:(editL.tags||[]).join(", ")}:{title:"",type:"rent",city:"Tbilisi",dist:"",price:"",beds:"1",baths:"1",sqm:"",guests:"2",desc:"",amen:[],tags:""});
  const[errs,setErrs]=useState({});
  const[step,setStep]=useState(1);
  const set=(k,v)=>setForm(p=>({...p,[k]:v}));
  const togA=a=>setForm(p=>({...p,amen:p.amen.includes(a)?p.amen.filter(x=>x!==a):[...p.amen,a]}));
  const ok=()=>{const e={};if(!form.title.trim())e.title="Required";if(!form.price||isNaN(+form.price))e.price="Required";if(!form.dist.trim())e.dist="Required";if(!form.desc.trim())e.desc="Required";setErrs(e);return!Object.keys(e).length;};
  const submit=()=>{if(!ok())return;onSubmit({id:editL?.id||Date.now(),promo:editL?.promo||false,pin:editL?.pin||false,type:form.type,title:form.title.trim(),price:+form.price,city:form.city,dist:form.dist.trim(),beds:+form.beds,baths:+form.baths,sqm:+form.sqm||0,guests:+form.guests,desc:form.desc.trim(),amen:form.amen,tags:form.tags.split(",").map(s=>s.trim()).filter(Boolean),img:`https://picsum.photos/seed/${editL?.id||Date.now()}/700/400`,agent:user.name,phone:user.phone||"",ownerId:user.name},isEdit);};
  const renderField=(k,ph,type="text",opts=null)=>opts?<select value={form[k]} onChange={e=>set(k,e.target.value)} style={{width:"100%",padding:"9px 12px",borderRadius:10,marginBottom:12,border:`1px solid ${errs[k]?C.bad:C.bdr}`,fontSize:14,background:C.inp,color:C.txt,outline:"none",fontFamily:"inherit",boxSizing:"border-box"}}>{opts.map(o=><option key={o} value={o}>{o}</option>)}</select>:<input type={type} placeholder={ph} value={form[k]} onChange={e=>set(k,e.target.value)} style={{width:"100%",padding:"9px 12px",borderRadius:10,marginBottom:12,border:`1px solid ${errs[k]?C.bad:C.bdr}`,fontSize:type==="text"?16:14,background:C.inp,color:C.txt,outline:"none",fontFamily:"inherit",boxSizing:"border-box"}}/>;
  return <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",fontFamily:"'Segoe UI',Georgia,sans-serif"}}>
    <div style={{flexShrink:0,background:C.nav,padding:"0 14px",height:50,display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:`1px solid ${C.bdr}`}}>
      <button onClick={onBack} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:C.txtM}}>←</button>
      <span style={{fontSize:14,fontWeight:800,color:C.txt}}>{isEdit?"✏️ Edit":"➕ Post a Listing"}</span>
      <div style={{display:"flex",gap:5}}>{[1,2,3].map(s=><div key={s} style={{width:8,height:8,borderRadius:"50%",background:step>=s?C.terra:C.bdr}}/>)}</div>
    </div>
    <div style={{flex:1,overflowY:"auto",padding:"14px 16px 24px"}}>
      {step===1&&<div>
        <div style={{fontSize:15,fontWeight:800,color:C.txt,marginBottom:14}}>📋 Basic Info</div>
        <div style={{fontSize:10,fontWeight:700,color:C.txtMu,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:5}}>{errs?.title?<span style={{color:C.bad}}>⚠️ Title * — {errs.title}</span>:"Title *"}</div>{renderField("title","e.g. Modern 2BR in Vake")}
        <div style={{fontSize:10,fontWeight:700,color:C.txtMu,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:5}}>Type</div><div style={{display:"flex",gap:8,marginBottom:12}}>{["rent","sale"].map(tp=><button key={tp} onClick={()=>set("type",tp)} style={{flex:1,padding:"10px",borderRadius:11,border:`2px solid ${form.type===tp?C.terra:C.bdr}`,background:form.type===tp?C.terraL:"transparent",color:form.type===tp?C.terra:C.txtM,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{tp==="rent"?"🏠 For Rent":"🏷️ For Sale"}</button>)}</div>
        <div style={{fontSize:10,fontWeight:700,color:C.txtMu,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:5}}>City</div>{renderField("city","","",["Tbilisi","Batumi","Kutaisi","Bakuriani","Gudauri","Sighnaghi","Mestia","Kobuleti","Gonio","Borjomi","Kazbegi","Rustavi","Anaklia"])}
        <div style={{fontSize:10,fontWeight:700,color:C.txtMu,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:5}}>{errs?.dist?<span style={{color:C.bad}}>⚠️ District * — {errs.dist}</span>:"District *"}</div>{renderField("dist","e.g. Vake, Old Town")}
        <div style={{fontSize:10,fontWeight:700,color:C.txtMu,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:5}}>{errs?.price?<span style={{color:C.bad}}>⚠️ Price (USD) * — {errs.price}</span>:"Price (USD) *"}</div>
        <div style={{display:"flex",gap:8,marginBottom:4}}><input type="number" placeholder={form.type==="rent"?"e.g. 800":"e.g. 120000"} value={form.price} onChange={e=>set("price",e.target.value)} style={{flex:1,padding:"9px 12px",borderRadius:10,border:`1px solid ${errs.price?C.bad:C.bdr}`,fontSize:14,background:C.inp,color:C.txt,outline:"none",fontFamily:"inherit"}}/><div style={{padding:"9px 14px",borderRadius:10,background:C.terraL,color:C.terra,fontSize:12,fontWeight:700,display:"flex",alignItems:"center"}}>{form.type==="rent"?"/mo":"total"}</div></div>
        {form.price&&!isNaN(+form.price)&&<div style={{fontSize:11,color:C.txtMu,marginBottom:12}}>≈ ₾{Math.round(+form.price*GEL_RATE).toLocaleString()} GEL</div>}
        <button onClick={()=>{if(ok())setStep(2);}} style={{width:"100%",padding:"13px",borderRadius:12,background:C.terra,border:"none",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",marginTop:4,boxShadow:`0 3px 12px ${C.terra}44`}}>Continue →</button>
      </div>}
      {step===2&&<div>
        <div style={{fontSize:15,fontWeight:800,color:C.txt,marginBottom:14}}>🏠 Details</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          <div><div style={{fontSize:10,fontWeight:700,color:C.txtMu,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:5}}>Bedrooms</div>{renderField("beds","","",["1","2","3","4","5","6"])}</div>
          <div><div style={{fontSize:10,fontWeight:700,color:C.txtMu,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:5}}>Bathrooms</div>{renderField("baths","","",["1","2","3","4"])}</div>
          <div><div style={{fontSize:10,fontWeight:700,color:C.txtMu,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:5}}>Area m²</div>{renderField("sqm","e.g. 65","number")}</div>
          <div><div style={{fontSize:10,fontWeight:700,color:C.txtMu,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:5}}>Max Guests</div>{renderField("guests","","",["1","2","3","4","5","6","8","10"])}</div>
        </div>
        <div style={{fontSize:10,fontWeight:700,color:C.txtMu,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:5}}>{errs?.desc?<span style={{color:C.bad}}>⚠️ Description * — {errs.desc}</span>:"Description *"}</div>
        <textarea placeholder="Describe the property…" value={form.desc} onChange={e=>set("desc",e.target.value)} rows={3} style={{width:"100%",padding:"9px 12px",borderRadius:10,marginBottom:12,border:`1px solid ${errs.desc?C.bad:C.bdr}`,fontSize:13,background:C.inp,color:C.txt,outline:"none",fontFamily:"inherit",resize:"vertical",boxSizing:"border-box",lineHeight:1.6}}/>
        <div style={{fontSize:10,fontWeight:700,color:C.txtMu,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:5}}>Amenities</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:7,marginBottom:16}}>{AMENITIES.map(a=>{const on=form.amen.includes(a);return<button key={a} onClick={()=>togA(a)} style={{padding:"6px 12px",borderRadius:20,border:`1.5px solid ${on?C.sky:C.bdr}`,background:on?C.skyL:"transparent",color:on?C.sky:C.txtM,fontSize:11,fontWeight:on?700:400,cursor:"pointer",fontFamily:"inherit"}}>{a}</button>;})}</div>
        <div style={{display:"flex",gap:10}}>
          <button onClick={()=>setStep(1)} style={{flex:1,padding:"13px",borderRadius:12,background:C.inp,border:`1px solid ${C.bdr}`,color:C.txtM,fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>← Back</button>
          <button onClick={()=>{if(ok())setStep(3);}} style={{flex:2,padding:"13px",borderRadius:12,background:C.terra,border:"none",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 3px 12px ${C.terra}44`}}>Preview →</button>
        </div>
      </div>}
      {step===3&&<div>
        <div style={{fontSize:15,fontWeight:800,color:C.txt,marginBottom:14}}>👁️ Preview</div>
        <div style={{background:C.card,border:`1.5px solid ${C.bdr}`,borderRadius:16,overflow:"hidden",marginBottom:14}}>
          <div style={{height:100,background:`linear-gradient(135deg,${C.terraL},${C.skyL})`,display:"flex",alignItems:"center",justifyContent:"center"}}><div style={{textAlign:"center"}}><div style={{fontSize:24}}>📷</div><div style={{fontSize:10,color:C.txtMu}}>Photo upload after posting</div></div></div>
          <div style={{padding:"10px 12px"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}><div style={{fontSize:13,fontWeight:700,color:C.txt,flex:1,marginRight:8}}>{form.title||"Title"}</div><div style={{fontSize:13,fontWeight:800,color:C.terra,whiteSpace:"nowrap"}}>{form.price?`$${(+form.price).toLocaleString()}${form.type==="rent"?"/mo":""}` :"$—"}</div></div>
            <div style={{fontSize:11,color:C.txtMu,marginBottom:7}}>📍 {form.dist||"District"}, {form.city}</div>
            <div style={{display:"flex",gap:8,fontSize:11,color:C.txtM,flexWrap:"wrap"}}>{[["🛏",form.beds],["🚿",form.baths],form.sqm&&["📐",`${form.sqm}m²`],["👥",form.guests]].filter(Boolean).map(([ic,v])=><span key={ic} style={{background:C.inp,padding:"2px 7px",borderRadius:8}}>{ic} {v}</span>)}</div>
          </div>
        </div>
        {form.price&&<div style={{background:C.terraL,borderRadius:12,padding:"9px 14px",marginBottom:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:12,color:C.terra,fontWeight:600}}>Price in GEL</span><span style={{fontSize:14,fontWeight:800,color:C.terra}}>₾{Math.round(+form.price*GEL_RATE).toLocaleString()}{form.type==="rent"?"/mo":""}</span></div>}
        <div style={{background:"#FFFBEB",borderRadius:12,padding:"9px 14px",marginBottom:14,fontSize:11,color:C.pend,lineHeight:1.6}}>⚠️ Listing goes to admin review before going live.</div>
        <div style={{display:"flex",gap:10}}>
          <button onClick={()=>setStep(2)} style={{flex:1,padding:"13px",borderRadius:12,background:C.inp,border:`1px solid ${C.bdr}`,color:C.txtM,fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>← Edit</button>
          <button onClick={submit} style={{flex:2,padding:"13px",borderRadius:12,background:C.ok,border:"none",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 3px 12px ${C.ok}44`}}>{isEdit?"✅ Save Changes":"🚀 Post Listing"}</button>
        </div>
      </div>}
    </div>
  </div>;
}

function BoostScreen({ listing, onBack, onBoost }) {
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);

  const handlePay = () => {
    if (!selected) return;
    setDone(true);
    setTimeout(() => {
      onBoost(listing.id, selected);
      onBack();
    }, 1800);
  };

  if (done) return (
    <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",
      justifyContent:"center",padding:32,fontFamily:"'Segoe UI',Georgia,sans-serif"}}>
      <div style={{fontSize:56,marginBottom:16}}>🎉</div>
      <div style={{fontSize:20,fontWeight:800,color:C.ok,marginBottom:8}}>Boost Activated!</div>
      <div style={{fontSize:14,color:C.txtMu,textAlign:"center",lineHeight:1.6}}>
        Your listing is now a <b style={{color:AD_TIERS[selected].color}}>{AD_TIERS[selected].label}</b> ad.<br/>
        It will appear at the top for 30 days.
      </div>
    </div>
  );

  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",
      fontFamily:"'Segoe UI',Georgia,sans-serif"}}>
      {/* Header */}
      <div style={{flexShrink:0,background:C.nav,padding:"0 14px",height:50,
        display:"flex",alignItems:"center",justifyContent:"space-between",
        borderBottom:`1px solid ${C.bdr}`}}>
        <button onClick={onBack} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:C.txtM}}>←</button>
        <span style={{fontSize:14,fontWeight:800,color:C.txt}}>🚀 Boost Listing</span>
        <div style={{width:32}}/>
      </div>

      <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
        {/* Listing preview */}
        <div style={{background:C.inp,borderRadius:12,padding:"10px 13px",
          marginBottom:20,display:"flex",gap:10,alignItems:"center"}}>
          <img src={listing.img} alt={listing.title}
            style={{width:56,height:44,objectFit:"cover",borderRadius:8,flexShrink:0}}
            onError={e=>{e.target.src=`https://picsum.photos/seed/${listing.id}/112/88`;}}/>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:13,fontWeight:700,color:C.txt,
              overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{listing.title}</div>
            <div style={{fontSize:11,color:C.txtMu}}>📍 {listing.dist}, {listing.city}</div>
          </div>
        </div>

        <div style={{fontSize:13,fontWeight:700,color:C.txt,marginBottom:4}}>
          Choose your boost plan
        </div>
        <div style={{fontSize:11,color:C.txtMu,marginBottom:16,lineHeight:1.5}}>
          Paid ads appear above free listings. Higher tier = higher position. Valid for 30 days.
        </div>

        {/* Tier cards */}
        {Object.entries(AD_TIERS).map(([key, tier]) => (
          <div key={key} onClick={() => setSelected(key)}
            style={{background: selected===key ? tier.bg : C.card,
              border:`2px solid ${selected===key ? tier.color : C.bdr}`,
              borderRadius:16, padding:"14px 16px", marginBottom:12,
              cursor:"pointer", transition:"all 0.15s",
              boxShadow: selected===key ? `0 4px 20px ${tier.color}33` : "none"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontSize:22}}>{tier.emoji}</span>
                <div>
                  <div style={{fontSize:14,fontWeight:800,color:tier.color}}>{tier.label}</div>
                  <div style={{fontSize:11,color:C.txtMu}}>{tier.desc}</div>
                </div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:20,fontWeight:800,color:tier.color}}>${tier.price}</div>
                <div style={{fontSize:10,color:C.txtMu}}>{tier.days} days</div>
              </div>
            </div>
            {/* Visual position indicator */}
            <div style={{display:"flex",gap:4,marginTop:8}}>
              {key==="red"   && <><div style={{flex:1,height:5,borderRadius:3,background:"#C53030"}}/><div style={{flex:2,height:5,borderRadius:3,background:C.bdr}}/></>}
              {key==="green" && <><div style={{flex:1,height:5,borderRadius:3,background:C.bdr}}/><div style={{flex:1,height:5,borderRadius:3,background:"#276749"}}/><div style={{flex:1,height:5,borderRadius:3,background:C.bdr}}/></>}
              {key==="yellow"&& <><div style={{flex:2,height:5,borderRadius:3,background:C.bdr}}/><div style={{flex:1,height:5,borderRadius:3,background:"#744210"}}/></>}
            </div>
            <div style={{fontSize:9,color:C.txtMu,marginTop:4}}>
              {key==="red"?"Position: #1 — top of all results":key==="green"?"Position: after 🔴 TOP ads":"Position: after 🔴🟢 paid ads"}
            </div>
            {selected===key && (
              <div style={{marginTop:10,padding:"6px 10px",borderRadius:8,
                background:tier.color,color:"#fff",fontSize:11,fontWeight:700,
                textAlign:"center"}}>
                ✓ Selected — {tier.emoji} {tier.label} for ${tier.price}
              </div>
            )}
          </div>
        ))}

        {/* Payment note */}
        <div style={{background:"#EBF8FF",borderRadius:12,padding:"12px 14px",
          marginBottom:16,fontSize:11,color:"#2C5282",lineHeight:1.6}}>
          💳 <b>Payment:</b> After tapping "Activate Boost", you'll be redirected to the secure payment page (TBC Pay / Bank of Georgia). Your listing goes live immediately after payment is confirmed.
        </div>

        {/* Pay button */}
        <button onClick={handlePay} disabled={!selected}
          style={{width:"100%",padding:"14px",borderRadius:14,border:"none",
            background: selected ? AD_TIERS[selected].color : C.bdr,
            color: selected ? "#fff" : C.txtMu,
            fontSize:15,fontWeight:800,cursor:selected?"pointer":"default",
            fontFamily:"inherit",
            boxShadow: selected ? `0 4px 18px ${AD_TIERS[selected].color}55` : "none",
            transition:"all 0.2s"}}>
          {selected
            ? `🚀 Activate ${AD_TIERS[selected].emoji} ${AD_TIERS[selected].label} — $${AD_TIERS[selected].price}`
            : "Select a plan above"}
        </button>
      </div>
    </div>
  );
}

function MyListScreen({user,listings,onBack,onEdit,onDelete,onPost,onBoost,t,currency}){
  const mine=listings.filter(l=>l.ownerId===user.name);
  const[del,setDel]=useState(null);
  const userCanPost=canPost(user);
  return <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",fontFamily:"'Segoe UI',Georgia,sans-serif"}}>
    <div style={{flexShrink:0,background:C.nav,padding:"0 14px",height:50,display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:`1px solid ${C.bdr}`}}>
      <button onClick={onBack} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:C.txtM}}>←</button>
      <span style={{fontSize:14,fontWeight:800,color:C.txt}}>📋 My Listings</span>
      <button onClick={userCanPost?onPost:null} style={{padding:"5px 12px",borderRadius:9,background:userCanPost?C.terra:C.bdr,border:"none",color:userCanPost?"#fff":C.txtMu,fontSize:11,fontWeight:700,cursor:userCanPost?"pointer":"default",fontFamily:"inherit",opacity:userCanPost?1:0.6}}>{userCanPost?"+ New":"🔒"}</button>
    </div>
    <div style={{flex:1,overflowY:"auto",padding:"14px"}}>
      {/* No subscription notice */}
      {!userCanPost&&(
        <div style={{background:"#FFF8F0",borderRadius:12,padding:"12px 14px",
          marginBottom:14,border:`1px solid ${C.terra}33`,
          display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontSize:22,flexShrink:0}}>🔒</span>
          <div>
            <div style={{fontSize:12,fontWeight:700,color:C.terra,marginBottom:2}}>Subscription Required</div>
            <div style={{fontSize:11,color:C.txtMu,lineHeight:1.5}}>Your account is not activated for posting. Contact admin on WhatsApp to activate.</div>
          </div>
        </div>
      )}
      {mine.length===0?<div style={{textAlign:"center",padding:"40px 20px"}}><div style={{fontSize:48,marginBottom:10}}>🏠</div><div style={{fontSize:15,fontWeight:700,color:C.txt,marginBottom:8}}>No listings yet</div><div style={{fontSize:13,color:C.txtMu,marginBottom:22,lineHeight:1.6}}>Post your first property and start getting enquiries.</div>{userCanPost&&<button onClick={onPost} style={{padding:"12px 28px",borderRadius:13,background:C.terra,border:"none",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 3px 12px ${C.terra}44`}}>➕ Post a Listing</button>}</div>
      :mine.map(l=><div key={l.id} style={{background:C.card,border:`1.5px solid ${C.bdr}`,borderRadius:14,overflow:"hidden",marginBottom:12}}>
        <div style={{display:"flex"}}>
          <img src={l.img} alt={l.title} style={{width:90,height:72,objectFit:"cover",flexShrink:0}} onError={e=>{e.target.src=`https://picsum.photos/seed/${l.id}m/90/72`;}}/>
          <div style={{padding:"9px 12px",flex:1,minWidth:0}}>
            <div style={{fontSize:13,fontWeight:700,color:C.txt,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",marginBottom:2}}>{l.title}</div>
            <div style={{fontSize:11,color:C.txtMu,marginBottom:4}}>📍 {l.dist}, {l.city}</div>
            <div style={{display:"flex",alignItems:"center",gap:7}}><span style={{fontSize:13,fontWeight:800,color:C.terra}}>{fmt(l.price,l.type,currency)}</span><span style={{fontSize:9,fontWeight:700,padding:"2px 7px",borderRadius:10,background:l.promo?C.goldL:C.okBg,color:l.promo?C.gold:C.ok,textTransform:"uppercase"}}>{l.promo?"⭐ Promoted":"✅ Active"}</span></div>
          </div>
        </div>
        <div style={{display:"flex",borderTop:`1px solid ${C.bdr}`}}>
          <button onClick={()=>onEdit(l)} style={{flex:1,padding:"8px 0",background:"transparent",border:"none",borderRight:`1px solid ${C.bdr}`,color:C.sky,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>✏️ Edit</button>
                  <button onClick={()=>onBoost(l)} style={{flex:1,padding:"8px 0",background:"transparent",border:"none",borderRight:`1px solid ${C.bdr}`,color:l.adTier?AD_TIERS[l.adTier].color:C.terra,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{l.adTier?`${AD_TIERS[l.adTier].emoji} Boosted`:"🚀 Boost"}</button>
          <button onClick={()=>setDel(l)} style={{flex:1,padding:"8px 0",background:"transparent",border:"none",color:C.bad,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>🗑️ Delete</button>
        </div>
      </div>)}
    </div>
    {del&&<div style={{position:"absolute",inset:0,background:"rgba(10,20,50,0.6)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300,padding:20}} onClick={()=>setDel(null)}>
      <div style={{background:C.card,borderRadius:20,width:"100%",padding:"24px 20px",textAlign:"center"}} onClick={e=>e.stopPropagation()}>
        <div style={{fontSize:38,marginBottom:10}}>🗑️</div>
        <h3 style={{fontSize:16,fontWeight:800,color:C.txt,margin:"0 0 8px"}}>Delete this listing?</h3>
        <p style={{fontSize:12,color:C.txtMu,margin:"0 0 18px",lineHeight:1.6}}>"{del.title}" will be permanently removed.</p>
        <button onClick={()=>{onDelete(del.id);setDel(null);}} style={{width:"100%",padding:"12px",borderRadius:12,background:C.bad,border:"none",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",marginBottom:8}}>Yes, Delete</button>
        <button onClick={()=>setDel(null)} style={{width:"100%",padding:"9px",borderRadius:12,background:"transparent",border:"none",color:C.txtMu,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>Cancel</button>
      </div>
    </div>}
  </div>;
}

function ProfileScreen({ user, onBack, onLogout, onSaveName }) {
  const [name, setName] = useState(user.name || "");
  const [saved, setSaved] = useState(false);

  const save = () => {
    if (!name.trim()) return;
    onSaveName(name.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",fontFamily:"'Segoe UI',Georgia,sans-serif"}}>
      <div style={{flexShrink:0,background:C.nav,padding:"0 14px",height:50,display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:`1px solid ${C.bdr}`}}>
        <button onClick={onBack} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:C.txtM}}>←</button>
        <span style={{fontSize:14,fontWeight:800,color:C.txt}}>👤 My Profile</span>
        <div style={{width:32}}/>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"20px 16px"}}>
        {/* Avatar */}
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",marginBottom:24}}>
          {user.photo
            ? <img src={user.photo} alt={user.name} style={{width:80,height:80,borderRadius:"50%",objectFit:"cover",border:`3px solid ${C.terra}`,marginBottom:10}}/>
            : <div style={{width:80,height:80,borderRadius:"50%",background:C.terraL,display:"flex",alignItems:"center",justifyContent:"center",fontSize:32,fontWeight:800,color:C.terra,marginBottom:10}}>{(user.name||"U")[0]}</div>
          }
          {user.isAdmin && <span style={{background:C.red,color:"#fff",fontSize:10,fontWeight:700,padding:"2px 10px",borderRadius:12}}>👑 ADMIN</span>}
        </div>

        {/* Name */}
        <div style={{background:C.card,borderRadius:14,padding:"16px",marginBottom:12,border:`1px solid ${C.bdr}`}}>
          <div style={{fontSize:10,fontWeight:700,color:C.txtMu,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:8}}>Display Name</div>
          <input value={name} onChange={e=>setName(e.target.value)}
            style={{width:"100%",padding:"10px 13px",borderRadius:10,border:`1px solid ${C.bdr}`,fontSize:16,background:C.inp,color:C.txt,outline:"none",fontFamily:"inherit",boxSizing:"border-box",marginBottom:10}}/>
          <button onClick={save}
            style={{width:"100%",padding:"11px",borderRadius:11,background:saved?C.ok:C.terra,border:"none",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
            {saved ? "✅ Saved!" : "Save Name"}
          </button>
        </div>

        {/* Account info */}
        <div style={{background:C.card,borderRadius:14,padding:"16px",marginBottom:12,border:`1px solid ${C.bdr}`}}>
          <div style={{fontSize:10,fontWeight:700,color:C.txtMu,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:12}}>Account Info</div>
          {user.email && <div style={{display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:13}}><span style={{color:C.txtMu}}>Email</span><span style={{color:C.txt,fontWeight:600}}>{user.email}</span></div>}
          {user.phone && <div style={{display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:13}}><span style={{color:C.txtMu}}>Phone</span><span style={{color:C.txt,fontWeight:600}}>{user.phone}</span></div>}
          <div style={{display:"flex",justifyContent:"space-between",fontSize:13}}><span style={{color:C.txtMu}}>Role</span><span style={{color:user.isAdmin?C.red:C.ok,fontWeight:700}}>{user.isAdmin?"Admin":"User"}</span></div>
        </div>

        {/* Logout */}
        <button onClick={onLogout}
          style={{width:"100%",padding:"13px",borderRadius:13,background:C.badBg,border:`1px solid ${C.bad}22`,color:C.bad,fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
          🚪 Log Out
        </button>
      </div>
    </div>
  );
}

function FavsScreen({favIds,listings,onBack,t,currency}){
  const favs=listings.filter(l=>favIds.includes(l.id));
  return <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",fontFamily:"'Segoe UI',Georgia,sans-serif"}}>
    <div style={{flexShrink:0,background:C.nav,padding:"0 14px",height:50,display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:`1px solid ${C.bdr}`}}>
      <button onClick={onBack} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:C.txtM}}>←</button>
      <span style={{fontSize:14,fontWeight:800,color:C.txt}}>❤️ Saved Listings</span>
      <span style={{fontSize:12,color:C.txtMu}}>{favs.length}</span>
    </div>
    <div style={{flex:1,overflowY:"auto",padding:"14px"}}>
      {favs.length===0?<div style={{textAlign:"center",padding:"60px 20px"}}><div style={{fontSize:48,marginBottom:10}}>🤍</div><div style={{fontSize:15,fontWeight:700,color:C.txt,marginBottom:8}}>No saved listings yet</div><div style={{fontSize:13,color:C.txtMu,lineHeight:1.6}}>Tap the ❤️ on any listing to save it here.</div></div>
      :favs.map(l=><div key={l.id} style={{background:C.card,border:`1.5px solid ${C.bdr}`,borderRadius:14,overflow:"hidden",marginBottom:12,cursor:"pointer",display:"flex"}} onMouseEnter={e=>e.currentTarget.style.boxShadow="0 4px 16px rgba(30,60,120,0.1)"} onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}>
        <img src={l.img} alt={l.title} style={{width:96,height:76,objectFit:"cover",flexShrink:0}} onError={e=>{e.target.src=`https://picsum.photos/seed/${l.id}f/96/76`;}}/>
        <div style={{padding:"9px 12px",flex:1,minWidth:0}}>
          <div style={{fontSize:13,fontWeight:700,color:C.txt,lineHeight:1.3,marginBottom:3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{l.title}</div>
          <div style={{fontSize:11,color:C.txtMu,marginBottom:4}}>📍 {l.dist}, {l.city}</div>
          <div style={{display:"flex",gap:10,fontSize:11,color:C.txtM}}><span style={{fontWeight:800,color:C.terra}}>{fmt(l.price,l.type,currency)}</span><span>🛏 {l.beds}</span><span>📐 {l.sqm}m²</span></div>
        </div>
      </div>)}
    </div>
  </div>;
}

function ShareListingBtn({ listing: l }) {
  const [copied, setCopied] = useState(false);
  const url   = `https://bina.com.ge/listing/${l.id}`;
  const title = `${l.title} — Bina`;
  const text  = `🏠 ${l.title}\n📍 ${l.dist}, ${l.city} 🇬🇪\n💰 ${fmt(l.price, l.type, "USD")} / ${fmt(l.price, l.type, "GEL")}\n🛏 ${l.beds} beds · 📐 ${l.sqm}m²`;

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch(e) { /* user cancelled */ return; }
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch(e) {
      const ta = document.createElement("textarea");
      ta.value = url; document.body.appendChild(ta);
      ta.select(); document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button onClick={share} style={{
      display:"flex", alignItems:"center", gap:6,
      padding:"6px 12px", borderRadius:20, border:"none",
      background: copied ? C.okBg : "rgba(255,255,255,0.92)",
      color: copied ? C.ok : C.txtM,
      fontSize:11, fontWeight:700, cursor:"pointer",
      fontFamily:"inherit", backdropFilter:"blur(4px)",
      boxShadow:"0 2px 8px rgba(0,0,0,0.12)", transition:"all 0.15s",
    }}>
      {copied ? "✅" : "🔗"} {copied ? "Link copied!" : "Share listing"}
    </button>
  );
}

function FavBtn({id,isFav,onToggle}){
  return <button onClick={e=>{e.stopPropagation();onToggle(id);}} style={{position:"absolute",top:8,right:8,zIndex:3,background:isFav?"#FF4B6E":"rgba(255,255,255,0.88)",border:"none",borderRadius:"50%",width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,cursor:"pointer",boxShadow:"0 2px 8px rgba(0,0,0,0.15)"}}>{isFav?"❤️":"🤍"}</button>;
}

function BrowseScreen({user,listings,onLogout,onAdmin,onProfile,t,favIds,toggleFav,tab,setTab,onPost,onMyList,onFavs}){
  const isGuest=user.role==="guest";
  const[currency,setCurrency]=useState("USD");
  const[search,setSearch]=useState("");
  const[typeF,setTypeF]=useState("all");
  const[cityF,setCityF]=useState("All");
  const[showF,setShowF]=useState(false);
  const[filters,setFilters]=useState({...DFLT_F});
  const[selected,setSel]=useState(null);
  const[gate,setGate]=useState(false);
  const[chat,setChat]=useState(false);
  const[showNoSub,setShowNoSub]=useState(false);
  const[chatTxt,setChatTxt]=useState("");
  const[chatMsgs,setChatMsgs]=useState([{from:"sys",text:"Chat with the landlord."}]);
  const afc=Object.entries(filters).filter(([k,v])=>k!=="amen"&&v!=="").length+filters.amen.length;
  const sorted=useMemo(()=>{
    const toUSD=v=>currency==="GEL"?+v/GEL_RATE:+v;
    const inCitySearch = cityF !== "All"; // user has selected a specific city

    const filtered = [...listings].filter(l=>{
      if(typeF!=="all"&&l.type!==typeF)return false;
      if(cityF!=="All"&&l.city!==cityF)return false;
      const q=search.toLowerCase();
      if(q&&!l.title.toLowerCase().includes(q)&&!l.city.toLowerCase().includes(q)&&!l.dist.toLowerCase().includes(q))return false;
      if(filters.minP!==""&&l.price<toUSD(filters.minP))return false;
      if(filters.maxP!==""&&l.price>toUSD(filters.maxP))return false;
      if(filters.minB!==""&&l.beds<+filters.minB)return false;
      if(filters.maxB!==""&&l.beds>+filters.maxB)return false;
      if(filters.minS!==""&&l.sqm<+filters.minS)return false;
      if(filters.maxS!==""&&l.sqm>+filters.maxS)return false;
      if(filters.guests!==""&&l.guests<+filters.guests)return false;
      if(filters.amen.length>0&&!filters.amen.every(a=>l.amen?.includes(a)))return false;
      return true;
    });

    return filtered.sort((a,b)=>{
      const aTier = TIER_ORDER[a.adTier] || 0;
      const bTier = TIER_ORDER[b.adTier] || 0;
      if(bTier !== aTier) return bTier - aTier;   // higher tier first
      if(b.pin !== a.pin) return (b.pin?1:0)-(a.pin?1:0); // pinned next
      return 0;
    });
  },[listings,typeF,cityF,search,filters,currency]);

  const tierRed    = sorted.filter(l=>l.adTier==="red");
  const tierGreen  = sorted.filter(l=>l.adTier==="green");
  const tierYellow = sorted.filter(l=>l.adTier==="yellow");
  const tierFree   = sorted.filter(l=>!l.adTier);

  const sendChat=()=>{if(!chatTxt.trim())return;setChatMsgs(p=>[...p,{from:"user",text:chatTxt}]);setChatTxt("");};

  return <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",background:C.pageBg,fontFamily:"'Segoe UI',Georgia,sans-serif",position:"relative"}}>
    <div style={{flexShrink:0,background:C.nav,padding:"0 14px",height:50,display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:`1px solid ${C.bdr}`}}>
      <div style={{display:"flex",alignItems:"center",gap:7}}><GeoCross size={17}/><span style={{fontSize:15,fontWeight:800,color:C.txt,letterSpacing:"-0.5px"}}>{t.app}</span></div>
      <div style={{display:"flex",gap:6,alignItems:"center"}}>
        <div style={{display:"flex",background:C.inp,borderRadius:16,padding:2,border:`1px solid ${C.bdr}`,gap:1}}>
          {["USD","GEL"].map(cur=><button key={cur} onClick={()=>setCurrency(cur)} style={{padding:"3px 8px",borderRadius:14,border:"none",background:currency===cur?"#fff":"transparent",color:currency===cur?C.txt:C.txtMu,fontSize:10,fontWeight:currency===cur?800:400,cursor:"pointer",boxShadow:currency===cur?"0 1px 4px rgba(0,0,0,0.1)":"none"}}>{cur==="USD"?"$":"₾"}</button>)}
        </div>
        {isGuest?<span style={{fontSize:10,color:C.txtMu,background:C.inp,padding:"3px 10px",borderRadius:14,border:`1px solid ${C.bdr}`}}>{t.guestBadge}</span>
        :<>
          {/* Tappable avatar → opens Profile */}
          <button onClick={onProfile} style={{display:"flex",alignItems:"center",gap:6,background:"none",border:"none",cursor:"pointer",padding:0}}>
            {user.photo
              ? <img src={user.photo} alt={user.name} style={{width:28,height:28,borderRadius:"50%",objectFit:"cover",border:`2px solid ${user.isAdmin?C.red:C.terra}`}}/>
              : <div style={{width:28,height:28,borderRadius:"50%",background:C.terraL,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:C.terra,border:`2px solid ${C.terra}`}}>{(user.name||"U")[0]}</div>
            }
            <span style={{fontSize:11,color:C.txtM,fontWeight:600,maxWidth:60,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{user.name}</span>
          </button>
          {user.isAdmin&&<button onClick={onAdmin} style={{padding:"4px 9px",borderRadius:9,background:C.red,border:"none",color:"#fff",fontSize:10,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{t.admin}</button>}
        </>}
      </div>
    </div>
    <div style={{flexShrink:0,position:"relative",height:155,overflow:"hidden",background:"#2A3A4A"}}>
      <img src={HERO_URL} alt="Georgia Mountains" style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center 42%"}} onError={e=>{e.target.src=HERO_FALLBACK;}}/>
      <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,rgba(0,0,0,0.06) 0%,rgba(0,0,0,0.3) 55%,rgba(245,248,255,1) 100%)"}}/>
      <div style={{position:"absolute",bottom:18,left:0,right:0,padding:"0 14px"}}>
        <div style={{fontSize:9,letterSpacing:"0.22em",color:"rgba(255,255,255,0.85)",textTransform:"uppercase",marginBottom:5}}>Real Estate in Georgia 🇬🇪</div>
        <div style={{display:"flex",boxShadow:"0 4px 20px rgba(0,0,0,0.18)"}}>
          <input placeholder={t.searchPh} value={search} onChange={e=>setSearch(e.target.value)} style={{flex:1,padding:"10px 14px",borderRadius:"12px 0 0 12px",border:"none",fontSize:12,background:"rgba(255,255,255,0.97)",color:C.txt,outline:"none",fontFamily:"inherit"}}/>
          <div style={{padding:"10px 14px",background:C.terra,borderRadius:"0 12px 12px 0",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer"}}>{t.search}</div>
        </div>
      </div>
    </div>
    <div style={{flexShrink:0,background:C.nav,borderBottom:`1px solid ${C.bdr}`,padding:"7px 14px",overflowX:"auto",whiteSpace:"nowrap"}}>
      <div style={{display:"inline-flex",gap:6}}>{CITIES.map(c=><button key={c} onClick={()=>setCityF(c)} style={{padding:"4px 12px",borderRadius:20,fontSize:11,cursor:"pointer",border:`1.5px solid ${cityF===c?C.sky:C.bdr}`,background:cityF===c?C.sky:"transparent",color:cityF===c?"#fff":C.txtM,fontWeight:cityF===c?700:400,fontFamily:"inherit",flexShrink:0}}>{c==="All"?t.allCities:c}</button>)}</div>
    </div>
    <div style={{flexShrink:0,background:C.nav,borderBottom:`1px solid ${C.bdr}`,padding:"6px 14px",display:"flex",gap:6,alignItems:"center"}}>
      {["all","sale","rent"].map(tp=><button key={tp} onClick={()=>setTypeF(tp)} style={{padding:"4px 12px",borderRadius:20,fontSize:11,cursor:"pointer",border:`1.5px solid ${typeF===tp?C.terra:C.bdr}`,background:typeF===tp?C.terra:"transparent",color:typeF===tp?"#fff":C.txtM,fontWeight:typeF===tp?700:400,fontFamily:"inherit"}}>{tp==="all"?t.all:tp==="sale"?t.forSale:t.forRent}</button>)}
      <button onClick={()=>setShowF(true)} style={{display:"flex",alignItems:"center",gap:4,padding:"4px 11px",borderRadius:20,fontSize:11,cursor:"pointer",fontFamily:"inherit",border:`1.5px solid ${afc>0?C.terra:C.bdr}`,background:afc>0?C.terraL:"transparent",color:afc>0?C.terra:C.txtM,fontWeight:afc>0?700:400}}>⚙️ {t.filters}{afc>0&&<span style={{background:C.terra,color:"#fff",borderRadius:"50%",width:15,height:15,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800}}>{afc}</span>}</button>
      <span style={{marginLeft:"auto",fontSize:10,color:C.txtMu,whiteSpace:"nowrap"}}>{sorted.length} {t.props}</span>
    </div>
    <div style={{flex:1,overflowY:"auto",padding:"12px 14px"}}>
      {sorted.length===0&&<div style={{textAlign:"center",padding:"40px 0",color:C.txtMu}}><div style={{fontSize:36,marginBottom:10}}>🔍</div><div style={{fontSize:14,marginBottom:12}}>{t.noRes}</div><button onClick={()=>setFilters({...DFLT_F})} style={{padding:"8px 20px",borderRadius:20,background:C.terraL,border:`1px solid ${C.terra}`,color:C.terra,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{t.clearAll}</button></div>}
      {/* 🔴 TOP ads — most expensive, always first */}
      {tierRed.length>0&&<>
        <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:9}}>
          <span style={{fontSize:10,letterSpacing:"0.12em",color:"#C53030",textTransform:"uppercase",fontWeight:800}}>🔴 TOP ADS</span>
          <div style={{flex:1,height:1,background:"#FC8181",opacity:0.4}}/>
        </div>
        {tierRed.map(l=><div key={l.id} style={{position:"relative"}}><ListingCard listing={l} promoLabel={t.promo} pinnedLabel={t.pinned} onSelect={setSel} currency={currency}/>{!isGuest&&<FavBtn id={l.id} isFav={favIds.includes(l.id)} onToggle={toggleFav}/>}</div>)}
        <div style={{height:1,background:C.bdr,margin:"4px 0 12px"}}/>
      </>}
      {/* 🟢 FEATURED ads */}
      {tierGreen.length>0&&<>
        <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:9}}>
          <span style={{fontSize:10,letterSpacing:"0.12em",color:"#276749",textTransform:"uppercase",fontWeight:800}}>🟢 FEATURED</span>
          <div style={{flex:1,height:1,background:"#68D391",opacity:0.4}}/>
        </div>
        {tierGreen.map(l=><div key={l.id} style={{position:"relative"}}><ListingCard listing={l} promoLabel={t.promo} pinnedLabel={t.pinned} onSelect={setSel} currency={currency}/>{!isGuest&&<FavBtn id={l.id} isFav={favIds.includes(l.id)} onToggle={toggleFav}/>}</div>)}
        <div style={{height:1,background:C.bdr,margin:"4px 0 12px"}}/>
      </>}
      {/* 🟡 BOOST ads */}
      {tierYellow.length>0&&<>
        <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:9}}>
          <span style={{fontSize:10,letterSpacing:"0.12em",color:"#744210",textTransform:"uppercase",fontWeight:800}}>🟡 BOOSTED</span>
          <div style={{flex:1,height:1,background:"#F6E05E",opacity:0.4}}/>
        </div>
        {tierYellow.map(l=><div key={l.id} style={{position:"relative"}}><ListingCard listing={l} promoLabel={t.promo} pinnedLabel={t.pinned} onSelect={setSel} currency={currency}/>{!isGuest&&<FavBtn id={l.id} isFav={favIds.includes(l.id)} onToggle={toggleFav}/>}</div>)}
        <div style={{height:1,background:C.bdr,margin:"4px 0 12px"}}/>
      </>}
      {/* Free listings */}
      {(tierRed.length>0||tierGreen.length>0||tierYellow.length>0)&&tierFree.length>0&&
        <div style={{fontSize:10,letterSpacing:"0.12em",color:C.txtMu,textTransform:"uppercase",fontWeight:700,marginBottom:9}}>All listings</div>}
      {tierFree.map(l=><div key={l.id} style={{position:"relative"}}><ListingCard listing={l} promoLabel={t.promo} pinnedLabel={t.pinned} onSelect={setSel} currency={currency}/>{!isGuest&&<FavBtn id={l.id} isFav={favIds.includes(l.id)} onToggle={toggleFav}/>}</div>)}
    </div>
    <BottomBar tab={tab}
      onTab={(t2, locked) => {
        if (locked) { setShowNoSub(true); return; }
        if(t2==="post") onPost();
        else if(t2==="mylist") onMyList();
        else if(t2==="favs") onFavs();
        else setTab(t2);
      }}
      onProfile={onProfile}
      favCount={favIds.length} isGuest={isGuest} userCanPost={canPost(user)}/>
    {selected&&<div style={{position:"absolute",inset:0,background:"rgba(10,20,50,0.55)",display:"flex",alignItems:"flex-end",zIndex:200}} onClick={()=>setSel(null)}>
      <div style={{background:C.card,borderRadius:"22px 22px 0 0",width:"100%",maxHeight:"88%",overflowY:"auto"}} onClick={e=>e.stopPropagation()}>
        <div style={{display:"flex",justifyContent:"center",padding:"10px 0 0"}}><div style={{width:36,height:4,borderRadius:3,background:C.bdr}}/></div>
        <div style={{position:"relative"}}>
          <img src={selected.img} alt={selected.title} style={{width:"100%",height:185,objectFit:"cover"}} onError={e=>{e.target.src=`https://picsum.photos/seed/${selected.id}z/700/400`;}}/>
          <button onClick={()=>setSel(null)} style={{position:"absolute",top:10,right:10,background:"rgba(255,255,255,0.92)",border:"none",borderRadius:"50%",width:30,height:30,fontSize:16,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:C.txt}}>×</button>
          <div style={{position:"absolute",top:10,left:isGuest?10:44}}>
            <ShareListingBtn listing={selected}/>
          </div>
          {!isGuest&&<button onClick={()=>toggleFav(selected.id)} style={{position:"absolute",top:10,left:10,background:"rgba(255,255,255,0.92)",border:"none",borderRadius:"50%",width:30,height:30,fontSize:16,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>{favIds.includes(selected.id)?"❤️":"🤍"}</button>}
          {selected.promo&&<div style={{position:"absolute",bottom:10,left:10,background:C.gold,color:"#fff",fontSize:9,fontWeight:800,padding:"2px 8px",borderRadius:16}}>⭐ {t.promo}</div>}
        </div>
        <div style={{padding:"14px 18px 24px"}}>
          <div style={{fontSize:18,fontWeight:800,color:C.txt,marginBottom:2}}>{selected.title}</div>
          <div style={{color:C.txtMu,fontSize:12,marginBottom:8}}>📍 {selected.dist}, {selected.city} 🇬🇪</div>
          <div style={{display:"flex",alignItems:"baseline",gap:10,marginBottom:12}}>
            <div style={{fontSize:20,fontWeight:800,color:C.terra}}>{fmt(selected.price,selected.type,currency)}</div>
            <div style={{fontSize:12,color:C.txtMu}}>{currency==="USD"?`≈ ₾${Math.round(selected.price*GEL_RATE).toLocaleString()}${selected.type==="rent"?"/mo":""}`:`≈ $${selected.price.toLocaleString()}${selected.type==="rent"?"/mo":""}`}</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6,marginBottom:12}}>
            {[["🛏",`${selected.beds} ${t.beds}`],["🚿",selected.baths],["📐",`${selected.sqm}m²`],["👥",selected.guests]].map(([ic,v])=>(
              <div key={String(v)} style={{background:C.inp,borderRadius:10,padding:"7px 4px",textAlign:"center",fontSize:10,color:C.txtM,border:`1px solid ${C.bdr}`}}><div style={{fontSize:15,marginBottom:2}}>{ic}</div><div style={{fontWeight:700}}>{v}</div></div>
            ))}
          </div>
          <p style={{color:C.txtM,lineHeight:1.65,fontSize:12,marginBottom:12}}>{selected.desc}</p>
          {selected.amen?.length>0&&<div style={{display:"flex",gap:5,marginBottom:14,flexWrap:"wrap"}}>{selected.amen.map(a=><span key={a} style={{background:C.skyL,color:C.sky,fontSize:10,padding:"3px 10px",borderRadius:20,fontWeight:600}}>{a}</span>)}</div>}
          <div style={{background:C.inp,borderRadius:14,padding:"12px 14px",border:`1px solid ${C.bdr}`}}>
            {/* Agent info */}
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
              <div style={{width:40,height:40,borderRadius:"50%",background:C.terraL,
                display:"flex",alignItems:"center",justifyContent:"center",
                fontSize:16,fontWeight:800,color:C.terra,flexShrink:0}}>
                {selected.agent[0]}
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:11,color:C.txtMu}}>{t.listedBy}</div>
                <div style={{fontWeight:700,color:C.txt,fontSize:14}}>{selected.agent}</div>
              </div>
              {!isGuest&&<div style={{fontSize:12,color:C.txtM,fontWeight:600}}>{selected.phone}</div>}
            </div>
            {isGuest
              ? <><div style={{fontSize:12,color:C.txtMu,marginBottom:10,filter:"blur(4px)",userSelect:"none"}}>+995 555 *** ***</div>
                  <button onClick={()=>setGate(true)} style={{width:"100%",padding:"12px",borderRadius:12,background:C.terra,border:"none",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>🔓 {t.contactBtn}</button>
                </>
              : <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  {/* WhatsApp — primary, most prominent */}
                  <a href={`https://wa.me/${selected.phone.replace(/[\s\+\-]/g,"")}?text=${encodeURIComponent(`Hi! I saw your listing on Bina:\n\n🏠 ${selected.title}\n📍 ${selected.dist}, ${selected.city}\n💰 ${fmt(selected.price,selected.type,"USD")} (${fmt(selected.price,selected.type,"GEL")})\n\nIs it still available?`)}`}
                    target="_blank" rel="noreferrer"
                    style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10,
                      padding:"13px",borderRadius:13,background:"#25D366",color:"#fff",
                      fontSize:14,fontWeight:800,textDecoration:"none",
                      boxShadow:"0 4px 16px rgba(37,211,102,0.4)"}}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Contact on WhatsApp
                  </a>
                  {/* Secondary row — Call and Telegram */}
                  <div style={{display:"flex",gap:8}}>
                    <a href={`tel:${selected.phone}`}
                      style={{flex:1,padding:"11px 8px",borderRadius:12,background:C.ok,
                        color:"#fff",fontSize:12,fontWeight:700,textAlign:"center",
                        textDecoration:"none",display:"flex",alignItems:"center",
                        justifyContent:"center",gap:6}}>
                      📞 {t.call}
                    </a>
                    <a href={`https://t.me/${selected.phone.replace(/[\s\+\-]/g,"")}`}
                      target="_blank" rel="noreferrer"
                      style={{flex:1,padding:"11px 8px",borderRadius:12,background:"#2AABEE",
                        color:"#fff",fontSize:12,fontWeight:700,textAlign:"center",
                        textDecoration:"none",display:"flex",alignItems:"center",
                        justifyContent:"center",gap:6}}>
                      ✈️ Telegram
                    </a>
                    <button onClick={()=>setChat(true)}
                      style={{flex:1,padding:"11px 8px",borderRadius:12,background:C.sky,
                        border:"none",color:"#fff",fontSize:12,fontWeight:700,
                        cursor:"pointer",fontFamily:"inherit",display:"flex",
                        alignItems:"center",justifyContent:"center",gap:6}}>
                      💬 {t.msg}
                    </button>
                  </div>
                </div>
            }
          </div>
        </div>
      </div>
    </div>}
    {gate&&<div style={{position:"absolute",inset:0,background:"rgba(10,20,50,0.6)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300,padding:20}} onClick={()=>setGate(false)}>
      <div style={{background:C.card,borderRadius:22,width:"100%",padding:"28px 22px",textAlign:"center"}} onClick={e=>e.stopPropagation()}>
        <div style={{fontSize:42,marginBottom:10}}>🔒</div><h3 style={{fontSize:18,fontWeight:800,color:C.txt,margin:"0 0 8px"}}>{t.membersOnly}</h3>
        <p style={{color:C.txtMu,fontSize:13,margin:"0 0 20px",lineHeight:1.6}}>{t.membersDesc}</p>
        <button onClick={()=>{setGate(false);onLogout();}} style={{width:"100%",padding:"13px",borderRadius:13,background:C.terra,border:"none",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",marginBottom:9,boxShadow:`0 3px 12px ${C.terra}44`}}>{t.signUp}</button>
        <button onClick={()=>setGate(false)} style={{width:"100%",padding:"10px",borderRadius:13,background:"transparent",border:"none",color:C.txtMu,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>{t.keepBrowsing}</button>
      </div>
    </div>}
    {chat&&!isGuest&&<div style={{position:"absolute",bottom:56,left:0,right:0,background:C.card,borderRadius:"18px 18px 0 0",border:`1px solid ${C.bdr}`,boxShadow:"0 -4px 24px rgba(0,0,0,0.08)",zIndex:400}}>
      <div style={{padding:"12px 16px",borderBottom:`1px solid ${C.bdr}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{color:C.txt,fontWeight:700,fontSize:13}}>💬 {t.msg}</span><button onClick={()=>setChat(false)} style={{background:"none",border:"none",color:C.txtMu,cursor:"pointer",fontSize:18}}>×</button></div>
      <div style={{height:140,overflowY:"auto",padding:12,display:"flex",flexDirection:"column",gap:7}}>{chatMsgs.map((m,i)=><ChatBubble key={i} msg={m}/>)}</div>
      <div style={{padding:"8px 12px",borderTop:`1px solid ${C.bdr}`,display:"flex",gap:7}}><input placeholder={t.typeMsg} value={chatTxt} onChange={e=>setChatTxt(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")sendChat();}} style={{flex:1,padding:"8px 12px",borderRadius:10,border:`1px solid ${C.bdr}`,fontSize:12,background:C.inp,outline:"none",fontFamily:"inherit"}}/><button onClick={sendChat} style={{padding:"8px 14px",borderRadius:10,background:C.terra,border:"none",color:"#fff",cursor:"pointer",fontSize:12,fontFamily:"inherit"}}>{t.send}</button></div>
    </div>}
    {/* No subscription modal — shown when non-subscriber taps Post */}
    {showNoSub&&(
      <div style={{position:"absolute",inset:0,background:"rgba(10,20,50,0.6)",
        display:"flex",alignItems:"center",justifyContent:"center",zIndex:300,padding:20}}
        onClick={()=>setShowNoSub(false)}>
        <div style={{background:C.card,borderRadius:22,width:"100%",padding:"28px 22px",
          textAlign:"center"}} onClick={e=>e.stopPropagation()}>
          <div style={{fontSize:44,marginBottom:10}}>🔒</div>
          <h3 style={{fontSize:17,fontWeight:800,color:C.txt,margin:"0 0 8px"}}>
            Subscription Required
          </h3>
          <p style={{color:C.txtMu,fontSize:13,margin:"0 0 10px",lineHeight:1.6}}>
            To post listings you need an active subscription.
          </p>
          <div style={{background:"#FFF8F0",borderRadius:12,padding:"12px 14px",
            marginBottom:20,fontSize:12,color:C.terra,lineHeight:1.6,textAlign:"left"}}>
            📋 <b>How to activate:</b><br/>
            Contact us on WhatsApp — we'll activate your account for 1 month, 3 months, 6 months or 1 year.
            <br/><br/>
            <a href={`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi! I want to activate my Bina account to post listings.")}`}
              target="_blank" rel="noreferrer"
              style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,
                padding:"10px",borderRadius:10,background:"#25D366",color:"#fff",
                fontWeight:700,textDecoration:"none",marginTop:8,fontSize:13}}>
              <span style={{fontSize:16}}>💬</span> Contact on WhatsApp
            </a>
          </div>
          <button onClick={()=>setShowNoSub(false)}
            style={{width:"100%",padding:"11px",borderRadius:13,background:C.inp,
              border:"none",color:C.txtMu,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>
            Close
          </button>
        </div>
      </div>
    )}
    {showF&&<FiltersPanel filters={filters} setFilters={setFilters} onClose={()=>setShowF(false)} t={t} currency={currency}/>}
  </div>;
}

function AdminScreen({ onBack, listings: initL, t }) {
  const [tab,     setTab]    = useState("users");
  const [users,   setUsers]  = useState(USERS);
  const [lists,   setLists]  = useState(initL);
  const [chatU,   setChatU]  = useState(null);
  const [chatIn,  setChatIn] = useState("");
  const [chats,   setChats]  = useState({
    1:[{from:"admin",text:"Your listing is approved!",time:"10:32"},
       {from:"user", text:"Thanks!",                  time:"10:45"}],
    3:[{from:"admin",text:"Account suspended.",        time:"09:00"}],
  });
  const [notifU,  setNotifU]  = useState(null);
  const [notifTx, setNotifTx] = useState("");
  const [toast,   setToast]   = useState(null);
  const [toastC,  setToastC]  = useState(C.ok);

  const showToast = (msg, color = C.ok) => {
    setToast(msg); setToastC(color);
    setTimeout(() => setToast(null), 2800);
  };
  const toggleUser = id => {
    const u = users.find(u => u.id === id);
    setUsers(prev => prev.map(u =>
      u.id === id ? { ...u, status: u.status === "banned" ? "active" : "banned" } : u
    ));
    showToast(u?.status === "banned" ? t.activ : t.banned,
              u?.status === "banned" ? C.ok : C.bad);
  };
  const togglePin  = id => {
    setLists(prev => prev.map(l => l.id === id ? { ...l, pin:  !l.pin }  : l));
    showToast(t.listUpd);
  };
  const toggleProm = id => {
    setLists(prev => prev.map(l => l.id === id ? { ...l, promo: !l.promo } : l));
    showToast(t.promoUpd);
  };
  const toggleMod = id => {
    const u = users.find(u => u.id === id);
    const becomingMod = u?.role !== "moderator";
    setUsers(prev => prev.map(u =>
      u.id === id ? { ...u, role: u.role === "moderator" ? "user" : "moderator" } : u
    ));
    showToast(becomingMod ? t.modDone : t.modRemoved, "#7C3AED");
  };
  const deleteUser = id => {
    const u = users.find(u => u.id === id);
    setUsers(prev => prev.filter(u => u.id !== id));
    if (chatU?.id === id) setChatU(null);
    showToast(`${u?.name || "User"} deleted`, C.bad);
  };
  const activateSub = (id, days) => {
    const u = users.find(u => u.id === id);
    setUsers(prev => prev.map(u =>
      u.id === id ? { ...u, subExpiry: addDays(days) } : u
    ));
    const planName = SUB_PLANS.find(p => p.days === days)?.label || `${days} days`;
    showToast(`${u?.name} — posting activated (${planName})`, C.ok);
  };
  const deactivateSub = id => {
    const u = users.find(u => u.id === id);
    setUsers(prev => prev.map(u =>
      u.id === id ? { ...u, subExpiry: null } : u
    ));
    showToast(`${u?.name} — posting access removed`, C.bad);
  };
  const sendChat = () => {
    if (!chatIn.trim()) return;
    const now = new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"});
    setChats(prev => ({
      ...prev,
      [chatU.id]: [...(prev[chatU.id] || []), {from:"admin",text:chatIn,time:now}],
    }));
    setChatIn("");
    showToast(t.msgSent);
  };
  const sendNotif = () => {
    if (!notifTx.trim()) return;
    showToast(`${t.notifSent} ${notifU ? notifU.name : t.allUsers}`);
    setNotifTx(""); setNotifU(null);
  };

  const TABS = [
    {id:"users",    ic:"👥"},
    {id:"listings", ic:"🏠"},
    {id:"chat",     ic:"💬"},
    {id:"notifs",   ic:"📣"},
  ];

  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",
      background:C.pageBg,fontFamily:"'Segoe UI',Georgia,sans-serif"}}>

      {/* Nav */}
      <div style={{flexShrink:0,background:C.nav,padding:"0 14px",height:50,
        display:"flex",alignItems:"center",justifyContent:"space-between",
        borderBottom:`1px solid ${C.bdr}`}}>
        <div style={{display:"flex",alignItems:"center",gap:7}}>
          <GeoCross size={16}/>
          <span style={{fontSize:14,fontWeight:800,color:C.txt}}>{t.admin}</span>
          <span style={{fontSize:9,background:C.terraL,color:C.terra,
            padding:"2px 8px",borderRadius:10,fontWeight:700}}>
            {t.app}
          </span>
        </div>
        <button onClick={onBack}
          style={{padding:"4px 12px",borderRadius:9,background:C.inp,
            border:`1px solid ${C.bdr}`,color:C.txtM,fontSize:10,
            cursor:"pointer",fontFamily:"inherit"}}>
          {t.backSite}
        </button>
      </div>

      {/* Stats */}
      <div style={{flexShrink:0,padding:"10px 14px",display:"flex",gap:7}}>
        {[
          [t.totalU,  users.length,                                              C.sky,    C.skyL  ],
          ["📋 Subs", users.filter(u=>daysLeft(u.subExpiry)>0).length,           C.ok,     C.okBg  ],
          [t.bannedU, users.filter(u=>u.status==="banned").length,               C.bad,    C.badBg ],
          [t.totalMod,users.filter(u=>u.role==="moderator").length,              "#7C3AED","#F3E8FF"],
          ["⚠️ Exp",  users.filter(u=>{ const d=daysLeft(u.subExpiry); return d>0&&d<=7; }).length, C.pend, C.pendBg],
        ].map(([label, val, fg, bg]) => (
          <div key={label} style={{flex:1,background:bg,borderRadius:12,
            padding:"8px 4px",textAlign:"center",border:`1px solid ${fg}22`}}>
            <div style={{fontSize:16,fontWeight:800,color:fg}}>{val}</div>
            <div style={{fontSize:8,color:fg,opacity:0.7,
              textTransform:"uppercase",marginTop:1}}>
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{flexShrink:0,background:C.nav,
        borderBottom:`1px solid ${C.bdr}`,padding:"0 14px",display:"flex"}}>
        {TABS.map(tb => (
          <button key={tb.id} onClick={() => setTab(tb.id)}
            style={{flex:1,padding:"11px 0",background:"none",border:"none",
              borderBottom:`2.5px solid ${tab === tb.id ? C.terra : "transparent"}`,
              color:tab === tb.id ? C.terra : C.txtMu,
              fontSize:17,cursor:"pointer"}}>
            {tb.ic}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div style={{flex:1,overflowY:"auto",padding:"12px 14px"}}>

        {tab === "users" && (
          <>
            <div style={{fontSize:12,fontWeight:700,color:C.txt,marginBottom:10}}>
              {t.userMgmt}
            </div>
            {users.map(u => (
              <UserRow key={u.id} user={u} t={t}
                onChat={()            => { setChatU(u); setTab("chat"); }}
                onNotify={()          => { setNotifU(u); setTab("notifs"); }}
                onToggle={()          => toggleUser(u.id)}
                onToggleMod={()       => toggleMod(u.id)}
                onDelete={()          => deleteUser(u.id)}
                onActivateSub={(id,days) => activateSub(id, days)}
                onDeactivateSub={(id)    => deactivateSub(id)}/>
            ))}
          </>
        )}

        {tab === "listings" && (
          <>
            <div style={{fontSize:12,fontWeight:700,color:C.txt,marginBottom:10}}>
              {t.listMgmt}
            </div>
            {lists.map(l => (
              <ListingRow key={l.id} listing={l}
                pinLabel={t.pinBtn}     unpinLabel={t.unpinBtn}
                promLabel={t.promBtn}   removeLabel={t.removeBtn}
                onPin={()  => togglePin(l.id)}
                onPromo={() => toggleProm(l.id)}/>
            ))}
          </>
        )}

        {tab === "chat" && (
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {/* User avatars */}
            <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:4}}>
              {users.map(u => (
                <div key={u.id} onClick={() => setChatU(u)}
                  style={{flexShrink:0,display:"flex",flexDirection:"column",
                    alignItems:"center",gap:4,cursor:"pointer"}}>
                  <div style={{width:42,height:42,borderRadius:"50%",
                    background:chatU?.id === u.id ? C.terra : C.skyL,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    fontSize:15,fontWeight:800,
                    color:chatU?.id === u.id ? "#fff" : C.sky,
                    border:`2px solid ${chatU?.id === u.id ? C.terra : C.bdr}`}}>
                    {u.name[0]}
                  </div>
                  <span style={{fontSize:9,color:C.txtMu,maxWidth:40,
                    overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                    {u.name.split(" ")[0]}
                  </span>
                </div>
              ))}
            </div>
            {chatU ? (
              <div style={{background:C.card,border:`1px solid ${C.bdr}`,
                borderRadius:14,overflow:"hidden"}}>
                <div style={{padding:"10px 14px",borderBottom:`1px solid ${C.bdr}`,
                  fontWeight:700,color:C.txt,fontSize:12}}>
                  💬 {chatU.name}
                </div>
                <div style={{height:175,overflowY:"auto",padding:12,
                  display:"flex",flexDirection:"column",gap:7}}>
                  {(chats[chatU.id] || []).map((m, i) => (
                    <ChatBubble key={i} msg={m}/>
                  ))}
                  {!(chats[chatU.id]?.length) && (
                    <div style={{color:C.txtMu,fontSize:12,textAlign:"center",marginTop:50}}>
                      {t.noMsgs}
                    </div>
                  )}
                </div>
                <div style={{padding:"8px 12px",borderTop:`1px solid ${C.bdr}`,
                  display:"flex",gap:7}}>
                  <input placeholder={t.typeMsg} value={chatIn}
                    onChange={e => setChatIn(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && sendChat()}
                    style={{flex:1,padding:"8px 12px",borderRadius:9,
                      border:`1px solid ${C.bdr}`,fontSize:12,
                      background:C.inp,outline:"none",fontFamily:"inherit"}}/>
                  <button onClick={sendChat}
                    style={{padding:"8px 14px",borderRadius:9,background:C.terra,
                      border:"none",color:"#fff",cursor:"pointer",
                      fontSize:12,fontFamily:"inherit"}}>
                    {t.send}
                  </button>
                </div>
              </div>
            ) : (
              <div style={{color:C.txtMu,fontSize:12,textAlign:"center",padding:24}}>
                {t.selectUser}
              </div>
            )}
          </div>
        )}

        {tab === "notifs" && (
          <div style={{background:C.card,border:`1px solid ${C.bdr}`,
            borderRadius:14,padding:"15px 14px"}}>
            <label style={{fontSize:10,fontWeight:700,color:C.txtMu,
              textTransform:"uppercase",letterSpacing:"0.08em",
              display:"block",marginBottom:5}}>
              {t.sendTo}
            </label>
            <select value={notifU?.id || "all"}
              onChange={e => setNotifU(
                e.target.value === "all" ? null :
                users.find(u => u.id === +e.target.value)
              )}
              style={{width:"100%",padding:"9px 12px",borderRadius:10,
                border:`1px solid ${C.bdr}`,background:C.inp,
                fontSize:12,fontFamily:"inherit",color:C.txt,marginBottom:12}}>
              <option value="all">📣 {t.allUsers}</option>
              {users.map(u => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
            <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:12}}>
              {[t.t1, t.t2, t.t3, t.t4].map(tp => (
                <button key={tp} onClick={() => setNotifTx(tp)}
                  style={{padding:"4px 10px",borderRadius:16,
                    border:`1px solid ${C.bdr}`,background:C.inp,
                    color:C.txtM,fontSize:10,cursor:"pointer",fontFamily:"inherit"}}>
                  {tp}
                </button>
              ))}
            </div>
            <textarea value={notifTx} onChange={e => setNotifTx(e.target.value)}
              rows={3} placeholder={t.writeMsg}
              style={{width:"100%",padding:"9px 12px",borderRadius:10,
                border:`1px solid ${C.bdr}`,fontSize:12,resize:"none",
                fontFamily:"inherit",color:C.txt,background:C.inp,
                boxSizing:"border-box",marginBottom:12,outline:"none"}}/>
            <button onClick={sendNotif}
              style={{width:"100%",padding:"12px",borderRadius:12,background:C.terra,
                border:"none",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",
                fontFamily:"inherit",boxShadow:`0 3px 12px ${C.terra}44`}}>
              📣 {t.sendNotif} {notifU ? `→ ${notifU.name}` : `→ ${t.allUsers}`}
            </button>
          </div>
        )}
      </div>

      <Toast msg={toast} color={toastC}/>
    </div>
  );
}

export default function App() {
  const[screen,  setScreen]  = useState("splash");
  const[lang,    setLang]    = useState("en");
  const[user,    setUser]    = useState(null);
  const[listings,setListings]= useState(LISTINGS);  // → replace with getListings() from bina-api.js
  const[favIds,  setFavIds]  = useState([]);         // → replace with getFavorites(user.id)
  const[tab,     setTab]     = useState("browse");
  const[editL,   setEditL]   = useState(null);
  const[boostL,  setBoostL]  = useState(null);
  const[showProf,setShowProf]= useState(false);
  const[loading, setLoading] = useState(false);
  const[toast,   setToast]   = useState(null);
  const t = T[lang];

  /*
  useEffect(() => {
    const path = window.location.pathname;
    const match = path.match(/^\/listing\/(.+)$/);
    if (match) {
      getListingById(match[1]).then(listing => {
        if (listing) { setScreen("browse"); setTab("browse"); setDeepListing(listing); }
      });
    }
  }, []);
  */

  /*
  useEffect(() => {
    setLoading(true);
    getListings()
      .then(setListings)
      .catch(e => setToast("Failed to load listings"))
      .finally(() => setLoading(false));
  }, []);
  */

  /*
  useEffect(() => {
    if (!user?.id) return;
    getFavorites(user.id).then(favs => setFavIds(favs.map(f => f.id)));
  }, [user?.id]);
  */

  const toggleFav = id => {
    setFavIds(p => p.includes(id) ? p.filter(x=>x!==id) : [...p,id]);
  };

  const handleSubmit = (listing, isEdit) => {
    if(isEdit) setListings(p=>p.map(l=>l.id===listing.id?listing:l));
    else       setListings(p=>[listing,...p]);
    setEditL(null); setScreen("browse"); setTab("mylist");
  };

  const handleDel = id => {
    setListings(p=>p.filter(l=>l.id!==id));
    setFavIds(p=>p.filter(f=>f!==id));
  };

  const handleBoost = (listingId, tier) => {
    setListings(p => p.map(l => l.id === listingId ? { ...l, adTier: tier } : l));
  };

  return (
    <PhoneShell>
      {loading && (
        <div style={{position:"fixed",inset:0,background:"rgba(255,255,255,0.8)",
          display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999}}>
          <div style={{textAlign:"center"}}>
            <div style={{fontSize:32,marginBottom:8}}>🏔️</div>
            <div style={{fontSize:13,color:C.txtMu,fontWeight:600}}>Loading Bina…</div>
          </div>
        </div>
      )}
      {toast && <Toast msg={toast} color={C.bad}/>}
      {screen==="splash"  && <SplashScreen onPick={code=>{setLang(code);setScreen("auth");}}/>}
      {screen==="auth"    && <AuthScreen
          onAuth={(role,name,fp,socialData)=>{
            const fullPhone = fp || "";
            // Admin if: phone matches, OR email matches admin email in CONFIG
            const isAdmin = (fullPhone === ADMIN_PHONE) ||
                            (socialData?.email && CONFIG.ADMIN_EMAIL && 
                             socialData.email.toLowerCase() === CONFIG.ADMIN_EMAIL.toLowerCase());
            setUser({role, name:socialData?.name||name||"User", isAdmin,
                     phone:fullPhone, photo:socialData?.photo||null,
                     email:socialData?.email||""});
            setScreen("browse"); setTab("browse");
          }}
          onChangeLang={()=>setScreen("splash")} lang={lang} t={t}/>}
      {screen==="browse"&&tab==="browse"  && <BrowseScreen user={user} listings={listings} onLogout={()=>{setUser(null);setScreen("auth");setFavIds([]);}} onAdmin={()=>setScreen("admin")} onProfile={()=>setScreen("profile")} t={t} favIds={favIds} toggleFav={toggleFav} tab={tab} setTab={setTab} onPost={()=>{setEditL(null);setScreen("post");}} onMyList={()=>setTab("mylist")} onFavs={()=>setTab("favs")}/>}
      {screen==="browse"&&tab==="mylist"  && <MyListScreen user={user} listings={listings} onBack={()=>setTab("browse")} onEdit={l=>{setEditL(l);setScreen("post");}} onDelete={handleDel} onPost={()=>{setEditL(null);setScreen("post");}} onBoost={l=>{setBoostL(l);setScreen("boost");}} t={t} currency="USD"/>}
      {screen==="browse"&&tab==="favs"    && <FavsScreen favIds={favIds} listings={listings} onBack={()=>setTab("browse")} t={t} currency="USD"/>}
      {screen==="post" && canPost(user) && <PostScreen onBack={()=>{setEditL(null);setScreen("browse");setTab(editL?"mylist":"browse");}} onSubmit={handleSubmit} editL={editL} user={user} t={t}/>}
      {screen==="post" && !canPost(user) && (()=>{ setScreen("browse"); setTab("browse"); return null; })()}
      {screen==="boost"   && boostL && <BoostScreen listing={boostL} onBack={()=>{setBoostL(null);setScreen("browse");setTab("mylist");}} onBoost={handleBoost}/>}
      {screen==="profile" && user && <ProfileScreen user={user} onBack={()=>setScreen("browse")} onLogout={()=>{setUser(null);setScreen("auth");setFavIds([]);}} onSaveName={n=>setUser(u=>({...u,name:n}))}/>}
      {screen==="admin"   && <AdminScreen onBack={()=>setScreen("browse")} listings={listings} t={t}/>}
    </PhoneShell>
  );
}

