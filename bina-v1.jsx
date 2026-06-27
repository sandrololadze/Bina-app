// ================================================================
// BINA — Real Estate App for Georgia — bina-v1.jsx
//
// ⚠️  CRITICAL RULE: ALL components MUST be defined at TOP LEVEL.
//     NEVER define a component or `const X = () => <jsx>` inside
//     another function/component. This causes React white-screen.
// ================================================================

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth, signInWithPhoneNumber, RecaptchaVerifier,
  signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signInWithPopup, GoogleAuthProvider, FacebookAuthProvider,
  sendPasswordResetEmail, signOut, onAuthStateChanged,
} from 'firebase/auth';
import { createClient } from '@supabase/supabase-js';

// ================================================================
// CONFIG
// ================================================================
const CONFIG = {
  FIREBASE_API_KEY:    'AIzaSyAsHucGthPM8-UIfAnsman3Sb8p6Hc4ZCk',
  FIREBASE_AUTH_DOMAIN:'bina-app-13a1c.firebaseapp.com',
  FIREBASE_PROJECT_ID: 'bina-app-13a1c',
  SUPABASE_URL:        'https://crsztrazfidvwwtiouoc.supabase.co',
  SUPABASE_ANON_KEY:   'sb_publishable_UWijE4q62DnFydXu5EGXNQ_dF_5tMZz',
  CLOUDINARY_CLOUD:    'dotvpbrih',
  CLOUDINARY_PRESET:   'bina_listings',
  ADMIN_EMAIL:         'loladze_i@yahoo.com',
  ADMIN_PHONE:         '+995595424447',
  GEL_RATE:            2.65,
};

// ================================================================
// FIREBASE + SUPABASE INIT
// ================================================================
const fbApp   = initializeApp({
  apiKey:    CONFIG.FIREBASE_API_KEY,
  authDomain:CONFIG.FIREBASE_AUTH_DOMAIN,
  projectId: CONFIG.FIREBASE_PROJECT_ID,
});
const auth          = getAuth(fbApp);
const googleProv    = new GoogleAuthProvider();
const fbProv        = new FacebookAuthProvider();
const supabase      = createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);

// ================================================================
// TRANSLATIONS
// ================================================================
const T = {
  en: {
    appName:'Bina', tagline:'Find Your Home in Georgia', langPick:'Choose your language',
    phone:'Phone', email:'Email', social:'Social',
    enterPhone:'Phone number (e.g. 0599...)', sendCode:'Send Code',
    enterCode:'Enter 6-digit code', verify:'Verify',
    codeSent:'Code sent! Check your SMS.',
    enterEmail:'Email address', password:'Password',
    login:'Login', register:'Register',
    forgotPassword:'Forgot password?', resetSent:'Reset email sent!',
    signInGoogle:'Continue with Google', signInFacebook:'Continue with Facebook',
    continueGuest:'Browse without account',
    browse:'Browse', place:'Place Ad', favorites:'Saved', profile:'Profile', admin:'Admin',
    forSale:'For Sale', forRent:'For Rent', allCities:'All Cities',
    tbilisi:'Tbilisi', batumi:'Batumi', kutaisi:'Kutaisi', rustavi:'Rustavi',
    apartment:'Apartment', house:'House', office:'Office', land:'Land', commercial:'Commercial',
    noListings:'No listings found', loading:'Loading…',
    gel:'₾', usd:'$', rooms:'rooms', floor:'fl.', area:'m²',
    placeTitle:'Place an Ad',
    step1:'Type & Deal', step2:'Details', step3:'Location', step4:'Price & Photos', step5:'Preview',
    typeLabel:'Property type', dealLabel:'Deal type',
    titleLabel:'Title', descLabel:'Description',
    cityLabel:'City', districtLabel:'District', addressLabel:'Address',
    roomsLabel:'Rooms', floorLabel:'Floor', totalFloorsLabel:'Total floors', areaLabel:'Area (m²)',
    priceLabel:'Price (GEL)',
    next:'Next', back:'Back', submit:'Publish Listing',
    addPhoto:'+ Add Photo', uploadingPhoto:'Uploading…',
    myListings:'My Listings', noMyListings:'You have no listings yet',
    edit:'Edit', delete:'Delete', boost:'Boost',
    deleteConfirm:'Delete this listing?',
    boostTitle:'Boost Your Listing',
    topName:'TOP', topPrice:'$49 / month', topColor:'#FF3B30',
    topDesc:'Red badge · Pinned at the top of all results · Maximum visibility',
    featName:'FEATURED', featPrice:'$29 / month', featColor:'#34C759',
    featDesc:'Green badge · Featured section · 3× more views',
    boostName:'BOOST', boostPrice:'$14 / month', boostColor:'#FF9500',
    boostDesc:'Yellow badge · Pushed higher in search · 1.5× more views',
    boostContact:'To activate, contact us:',
    whatsapp:'WhatsApp', telegram:'Telegram',
    profileTitle:'My Profile', nameLabel:'Name', phoneLabel:'Phone', emailLabel:'Email address',
    save:'Save changes', logout:'Logout', logoutConfirm:'Log out?',
    noFavorites:'Nothing saved yet', removeFav:'Remove',
    adminPanel:'Admin Panel',
    usersTab:'Users', listingsTab:'Listings', chatTab:'Chat', notifsTab:'Notifications',
    activated:'Active accounts', deactivated:'Banned accounts',
    ban:'Ban', unban:'Unban', makeMod:'Moderator', removeUser:'Delete',
    searchUsers:'Search by name, phone or email…',
    approve:'Approve', reject:'Reject', featureL:'Feature',
    notifMsg:'Message to all users', sendNotif:'Send Notification',
    chatEmpty:'No support messages yet',
    success:'Done!', listingPublished:'Your listing is live!',
    toBrowse:'See listings', error:'Error',
    guestBlock:'Please log in to do that.', loginNow:'Log in',
    cannotPost:'You need an active subscription to place ads.',
    viewAll:'View all',
    noPhotos:'No photos',
    contactSeller:'Contact seller',
    views:'views',
    active:'Active', pending:'Pending', rejected:'Rejected',
    subscriptions:'Subscriptions',
  },
  ka: {
    appName:'ბინა', tagline:'იპოვე სახლი საქართველოში', langPick:'აირჩიე ენა',
    phone:'ტელეფონი', email:'ელ-ფოსტა', social:'სოციალური',
    enterPhone:'ნომერი (მაგ. 0599...)', sendCode:'კოდის გაგზავნა',
    enterCode:'6-ნიშნა კოდი', verify:'დადასტურება',
    codeSent:'კოდი გაიგზავნა! შეამოწმე SMS.',
    enterEmail:'ელ-ფოსტა', password:'პაროლი',
    login:'შესვლა', register:'რეგისტრაცია',
    forgotPassword:'პაროლი დაგავიწყდა?', resetSent:'გაიგზავნა!',
    signInGoogle:'Google-ით', signInFacebook:'Facebook-ით',
    continueGuest:'სტუმრად გათვალისწინება',
    browse:'ძიება', place:'განცხადება', favorites:'შენახული', profile:'პროფილი', admin:'ადმინი',
    forSale:'იყიდება', forRent:'ქირავდება', allCities:'ყველა ქალაქი',
    tbilisi:'თბილისი', batumi:'ბათუმი', kutaisi:'ქუთაისი', rustavi:'რუსთავი',
    apartment:'ბინა', house:'სახლი', office:'ოფისი', land:'მიწა', commercial:'კომერციული',
    noListings:'განცხადება ვერ მოიძებნა', loading:'იტვირთება…',
    gel:'₾', usd:'$', rooms:'ოთახი', floor:'სართ.', area:'მ²',
    placeTitle:'განცხადების დამატება',
    step1:'ტიპი', step2:'დეტალები', step3:'მდებარეობა', step4:'ფასი & ფოტო', step5:'გადახედვა',
    typeLabel:'ტიპი', dealLabel:'გარიგება',
    titleLabel:'სათაური', descLabel:'აღწერა',
    cityLabel:'ქალაქი', districtLabel:'უბანი', addressLabel:'მისამართი',
    roomsLabel:'ოთახები', floorLabel:'სართული', totalFloorsLabel:'სართულები', areaLabel:'ფართი (მ²)',
    priceLabel:'ფასი (₾)',
    next:'შემდეგი', back:'უკან', submit:'გამოქვეყნება',
    addPhoto:'+ ფოტოს დამატება', uploadingPhoto:'იტვირთება…',
    myListings:'ჩემი განცხადებები', noMyListings:'განცხადება არ გაქვს',
    edit:'რედ.', delete:'წაშლა', boost:'გაძლიერება',
    deleteConfirm:'წავშალო?',
    boostTitle:'განცხადების გაძლიერება',
    topName:'TOP', topPrice:'$49 / თვე', topColor:'#FF3B30',
    topDesc:'წითელი ბეჯი · ძიების თავში · მაქსიმალური ხილვადობა',
    featName:'FEATURED', featPrice:'$29 / თვე', featColor:'#34C759',
    featDesc:'მწვანე ბეჯი · გამორჩეული სექცია · 3× მეტი ნახვა',
    boostName:'BOOST', boostPrice:'$14 / თვე', boostColor:'#FF9500',
    boostDesc:'ყვითელი ბეჯი · ძიებაში მაღლა · 1.5× მეტი ნახვა',
    boostContact:'გასააქტიურებლად დაგვიკავშირდი:',
    whatsapp:'WhatsApp', telegram:'Telegram',
    profileTitle:'ჩემი პროფილი', nameLabel:'სახელი', phoneLabel:'ტელეფონი', emailLabel:'ელ-ფოსტა',
    save:'შენახვა', logout:'გასვლა', logoutConfirm:'გავიდე?',
    noFavorites:'შენახული არ არის', removeFav:'წაშლა',
    adminPanel:'ადმინ პანელი',
    usersTab:'მომხმარებლები', listingsTab:'განცხადებები', chatTab:'ჩატი', notifsTab:'შეტყობინებები',
    activated:'აქტიური', deactivated:'დაბლოკილი',
    ban:'ბლოკი', unban:'განბლოკვა', makeMod:'მოდერატ.', removeUser:'წაშლა',
    searchUsers:'ძიება სახელით, ტელ. ან ელ-ფოსტით…',
    approve:'დამტკიცება', reject:'უარყოფა', featureL:'გამოყოფა',
    notifMsg:'შეტყობინება მომხმარებლებს', sendNotif:'გაგზავნა',
    chatEmpty:'მხარდაჭერის შეტყობინება არ არის',
    success:'მზადაა!', listingPublished:'განცხადება გამოქვეყნდა!',
    toBrowse:'განცხადებები', error:'შეცდომა',
    guestBlock:'გთხოვ შევიდე.', loginNow:'შესვლა',
    cannotPost:'საჭიროა გამოწერა.',
    viewAll:'ყველა',
    noPhotos:'ფოტო არ არის',
    contactSeller:'კავშირი',
    views:'ნახვა',
    active:'აქტიური', pending:'მოლოდინში', rejected:'უარყოფილი',
    subscriptions:'გამოწერები',
  },
  ru: {
    appName:'Бина', tagline:'Найди дом в Грузии', langPick:'Выберите язык',
    phone:'Телефон', email:'Email', social:'Соцсети',
    enterPhone:'Номер телефона (напр. 0599...)', sendCode:'Отправить код',
    enterCode:'6-значный код', verify:'Подтвердить',
    codeSent:'Код отправлен! Проверьте SMS.',
    enterEmail:'Email адрес', password:'Пароль',
    login:'Войти', register:'Регистрация',
    forgotPassword:'Забыли пароль?', resetSent:'Письмо отправлено!',
    signInGoogle:'Войти через Google', signInFacebook:'Войти через Facebook',
    continueGuest:'Продолжить без аккаунта',
    browse:'Поиск', place:'Объявление', favorites:'Избранное', profile:'Профиль', admin:'Админ',
    forSale:'Продажа', forRent:'Аренда', allCities:'Все города',
    tbilisi:'Тбилиси', batumi:'Батуми', kutaisi:'Кутаиси', rustavi:'Рустави',
    apartment:'Квартира', house:'Дом', office:'Офис', land:'Земля', commercial:'Коммерция',
    noListings:'Объявления не найдены', loading:'Загрузка…',
    gel:'₾', usd:'$', rooms:'комн.', floor:'эт.', area:'м²',
    placeTitle:'Подать объявление',
    step1:'Тип', step2:'Детали', step3:'Адрес', step4:'Цена & фото', step5:'Просмотр',
    typeLabel:'Тип недвижимости', dealLabel:'Тип сделки',
    titleLabel:'Заголовок', descLabel:'Описание',
    cityLabel:'Город', districtLabel:'Район', addressLabel:'Адрес',
    roomsLabel:'Комнаты', floorLabel:'Этаж', totalFloorsLabel:'Этажей', areaLabel:'Площадь (м²)',
    priceLabel:'Цена (₾)',
    next:'Далее', back:'Назад', submit:'Опубликовать',
    addPhoto:'+ Добавить фото', uploadingPhoto:'Загрузка…',
    myListings:'Мои объявления', noMyListings:'Объявлений нет',
    edit:'Изм.', delete:'Удалить', boost:'Продвинуть',
    deleteConfirm:'Удалить объявление?',
    boostTitle:'Продвижение объявления',
    topName:'TOP', topPrice:'$49 / мес.', topColor:'#FF3B30',
    topDesc:'Красный бейдж · Вверху поиска · Максимум показов',
    featName:'FEATURED', featPrice:'$29 / мес.', featColor:'#34C759',
    featDesc:'Зелёный бейдж · Раздел Featured · 3× больше просмотров',
    boostName:'BOOST', boostPrice:'$14 / мес.', boostColor:'#FF9500',
    boostDesc:'Жёлтый бейдж · Выше в поиске · 1.5× больше просмотров',
    boostContact:'Для активации свяжитесь с нами:',
    whatsapp:'WhatsApp', telegram:'Telegram',
    profileTitle:'Мой профиль', nameLabel:'Имя', phoneLabel:'Телефон', emailLabel:'Email',
    save:'Сохранить', logout:'Выйти', logoutConfirm:'Выйти из аккаунта?',
    noFavorites:'Избранных нет', removeFav:'Убрать',
    adminPanel:'Панель администратора',
    usersTab:'Пользователи', listingsTab:'Объявления', chatTab:'Чат', notifsTab:'Уведомления',
    activated:'Активные', deactivated:'Заблокированные',
    ban:'Заблокировать', unban:'Разблокировать', makeMod:'Модератор', removeUser:'Удалить',
    searchUsers:'Поиск по имени, тел. или email…',
    approve:'Одобрить', reject:'Отклонить', featureL:'Выделить',
    notifMsg:'Сообщение всем пользователям', sendNotif:'Отправить',
    chatEmpty:'Сообщений в поддержке нет',
    success:'Готово!', listingPublished:'Объявление опубликовано!',
    toBrowse:'Смотреть объявления', error:'Ошибка',
    guestBlock:'Войдите, чтобы продолжить.', loginNow:'Войти',
    cannotPost:'Нужна активная подписка.',
    viewAll:'Все',
    noPhotos:'Нет фото',
    contactSeller:'Связаться',
    views:'просм.',
    active:'Активно', pending:'На проверке', rejected:'Отклонено',
    subscriptions:'Подписки',
  },
};

// ================================================================
// STYLE TOKENS
// ================================================================
const C = {
  primary:   '#2B5CE6',
  primaryDk: '#1E40AF',
  bg:        '#F5F7FA',
  card:      '#FFFFFF',
  text:      '#1A1A2E',
  muted:     '#6B7280',
  border:    '#E0E4EE',
  danger:    '#FF3B30',
  success:   '#34C759',
  warning:   '#FF9500',
  topRed:    '#FF3B30',
  featGreen: '#34C759',
  boostYel:  '#FF9500',
  splash1:   '#1A1A2E',
  splash2:   '#2B5CE6',
};

const S = {
  container: { minHeight:'100vh', background:C.bg, display:'flex', flexDirection:'column', maxWidth:480, margin:'0 auto', position:'relative' },
  card: { background:C.card, borderRadius:16, padding:16, marginBottom:12, boxShadow:'0 1px 4px rgba(0,0,0,0.07)' },
  btn: (bg=C.primary, color='#fff') => ({
    background:bg, color, border:'none', borderRadius:12, padding:'13px 24px',
    fontSize:15, fontWeight:600, cursor:'pointer', width:'100%', marginBottom:8,
  }),
  btnSm: (bg=C.primary, color='#fff') => ({
    background:bg, color, border:'none', borderRadius:8, padding:'6px 12px',
    fontSize:13, fontWeight:600, cursor:'pointer',
  }),
  input: {
    width:'100%', border:`1.5px solid ${C.border}`, borderRadius:10, padding:'12px 14px',
    fontSize:15, outline:'none', background:'#fff', color:C.text, marginBottom:10,
  },
  label: { fontSize:13, fontWeight:600, color:C.muted, marginBottom:4, display:'block' },
  row: { display:'flex', gap:8, alignItems:'center' },
  heading: { fontSize:22, fontWeight:800, color:C.text, marginBottom:4 },
  sub: { fontSize:14, color:C.muted, marginBottom:16 },
  badge: (color) => ({
    background:color, color:'#fff', fontSize:10, fontWeight:800,
    borderRadius:6, padding:'2px 7px', letterSpacing:0.5,
  }),
  tab: (active) => ({
    flex:1, padding:'10px 0', textAlign:'center', fontSize:13, fontWeight:600,
    background: active ? C.primary : 'transparent',
    color: active ? '#fff' : C.muted,
    border:'none', cursor:'pointer', borderRadius:8,
  }),
  chip: (active) => ({
    padding:'6px 14px', borderRadius:20, border:`1.5px solid ${active ? C.primary : C.border}`,
    background: active ? C.primary : '#fff', color: active ? '#fff' : C.muted,
    fontSize:13, fontWeight:600, cursor:'pointer', whiteSpace:'nowrap',
  }),
};

// ================================================================
// HELPERS
// ================================================================
function formatGEL(n) {
  if (!n) return '';
  return new Intl.NumberFormat('en-US').format(n) + ' ₾';
}
function formatUSD(gel) {
  if (!gel) return '';
  return '$' + new Intl.NumberFormat('en-US').format(Math.round(gel / CONFIG.GEL_RATE));
}
function boostColor(level) {
  if (level === 'top')      return C.topRed;
  if (level === 'featured') return C.featGreen;
  if (level === 'boost')    return C.boostYel;
  return null;
}
function boostLabel(level, t) {
  if (level === 'top')      return t.topName;
  if (level === 'featured') return t.featName;
  if (level === 'boost')    return t.boostName;
  return null;
}
async function uploadToCloudinary(file) {
  const fd = new FormData();
  fd.append('file', file);
  fd.append('upload_preset', CONFIG.CLOUDINARY_PRESET);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CONFIG.CLOUDINARY_CLOUD}/image/upload`, {
    method:'POST', body:fd,
  });
  const data = await res.json();
  if (!data.secure_url) throw new Error('Upload failed');
  return data.secure_url;
}
function isAdmin(user) {
  if (!user) return false;
  return user.email === CONFIG.ADMIN_EMAIL || user.phoneNumber === CONFIG.ADMIN_PHONE;
}
function timeAgo(ts) {
  if (!ts) return '';
  const diff = Date.now() - new Date(ts).getTime();
  const d = Math.floor(diff / 86400000);
  if (d > 30) return new Date(ts).toLocaleDateString();
  if (d > 0) return `${d}d ago`;
  const h = Math.floor(diff / 3600000);
  if (h > 0) return `${h}h ago`;
  return 'just now';
}

// ================================================================
// NOTIFICATION TOAST
// ================================================================
function Toast({ msg, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);
  const bg = type === 'error' ? C.danger : C.success;
  return (
    <div style={{
      position:'fixed', top:20, left:'50%', transform:'translateX(-50%)',
      background:bg, color:'#fff', padding:'12px 24px', borderRadius:12,
      fontSize:14, fontWeight:600, zIndex:9999, maxWidth:320, textAlign:'center',
      boxShadow:'0 4px 20px rgba(0,0,0,0.2)',
    }}>
      {msg}
    </div>
  );
}

// ================================================================
// SPLASH SCREEN
// ================================================================
function SplashScreen({ onLang }) {
  const langs = [
    { code:'en', label:'English',    flag:'🇬🇧' },
    { code:'ka', label:'ქართული',   flag:'🇬🇪' },
    { code:'ru', label:'Русский',   flag:'🇷🇺' },
  ];
  return (
    <div style={{
      minHeight:'100vh', background:`linear-gradient(160deg, ${C.splash1} 0%, ${C.splash2} 100%)`,
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
      padding:32,
    }}>
      {/* Logo */}
      <div style={{ marginBottom:48, textAlign:'center' }}>
        <div style={{ fontSize:72, fontWeight:900, color:'#fff', letterSpacing:-2, lineHeight:1 }}>
          ბინა
        </div>
        <div style={{ fontSize:16, color:'rgba(255,255,255,0.6)', marginTop:8, letterSpacing:2 }}>
          BINA
        </div>
        <div style={{ width:40, height:3, background:C.warning, margin:'16px auto 0', borderRadius:2 }} />
      </div>

      {/* Language prompt */}
      <div style={{ fontSize:13, color:'rgba(255,255,255,0.5)', marginBottom:20, letterSpacing:1 }}>
        CHOOSE LANGUAGE · აირჩიე ენა · ВЫБЕРИТЕ ЯЗЫК
      </div>

      {/* Language buttons */}
      <div style={{ width:'100%', maxWidth:280, display:'flex', flexDirection:'column', gap:12 }}>
        {langs.map(l => (
          <button key={l.code} onClick={() => onLang(l.code)} style={{
            background:'rgba(255,255,255,0.1)', border:'1.5px solid rgba(255,255,255,0.2)',
            borderRadius:14, padding:'16px 24px', color:'#fff', fontSize:16, fontWeight:600,
            cursor:'pointer', display:'flex', alignItems:'center', gap:12,
            backdropFilter:'blur(10px)',
          }}>
            <span style={{ fontSize:24 }}>{l.flag}</span>
            <span>{l.label}</span>
          </button>
        ))}
      </div>

      <div style={{ position:'absolute', bottom:32, fontSize:12, color:'rgba(255,255,255,0.3)' }}>
        Real estate in Georgia · bina.com.ge
      </div>
    </div>
  );
}

// ================================================================
// PHONE LOGIN TAB
// ================================================================
function PhoneLoginTab({ t, onSuccess, showToast }) {
  const [phone, setPhone]         = useState('');
  const [code, setCode]           = useState('');
  const [step, setStep]           = useState('phone'); // phone | code
  const [loading, setLoading]     = useState(false);
  const confirmRef                = useRef(null);
  const rcvRef                    = useRef(null);

  const setupRecaptcha = useCallback(() => {
    // Clean up previous verifier
    if (rcvRef.current) {
      try { rcvRef.current.clear(); } catch(e) {}
      rcvRef.current = null;
    }
    // Remove old container
    const oldId = 'rcv-container';
    const old = document.getElementById(oldId);
    if (old) old.remove();
    // Fresh container
    const container = document.createElement('div');
    container.id = oldId;
    container.style.display = 'none';
    document.body.appendChild(container);
    // New RecaptchaVerifier
    rcvRef.current = new RecaptchaVerifier(auth, oldId, {
      size: 'invisible',
      callback: () => {},
      'expired-callback': () => { rcvRef.current = null; },
    });
    return rcvRef.current;
  }, []);

  const sendCode = async () => {
    if (!phone.trim()) return;
    setLoading(true);
    try {
      // Format: if starts with 0, replace with +995; if already has +, use as-is
      let num = phone.trim();
      if (num.startsWith('0')) num = '+995' + num.slice(1);
      else if (!num.startsWith('+')) num = '+995' + num;

      const rcv = setupRecaptcha();
      const confirmation = await signInWithPhoneNumber(auth, num, rcv);
      confirmRef.current = confirmation;
      setStep('code');
      showToast(t.codeSent, 'success');
    } catch(e) {
      console.error(e);
      showToast(e.message || t.error, 'error');
    }
    setLoading(false);
  };

  const verifyCode = async () => {
    if (!code.trim() || !confirmRef.current) return;
    setLoading(true);
    try {
      await confirmRef.current.confirm(code.trim());
      // onAuthStateChanged in App will handle the rest
    } catch(e) {
      console.error(e);
      showToast(e.message || t.error, 'error');
    }
    setLoading(false);
  };

  if (step === 'code') {
    return (
      <div>
        <p style={{ fontSize:13, color:C.muted, marginBottom:16 }}>{t.codeSent}</p>
        <label style={S.label}>{t.enterCode}</label>
        <input
          style={{ ...S.input, fontSize:24, fontWeight:700, letterSpacing:8, textAlign:'center' }}
          value={code} onChange={e => setCode(e.target.value)}
          placeholder="000000" maxLength={6} inputMode="numeric"
        />
        <button style={S.btn()} onClick={verifyCode} disabled={loading}>
          {loading ? t.loading : t.verify}
        </button>
        <button style={S.btn('transparent', C.muted)} onClick={() => { setStep('phone'); setCode(''); }}>
          {t.back}
        </button>
      </div>
    );
  }

  return (
    <div>
      <label style={S.label}>{t.enterPhone}</label>
      <div style={{ ...S.row, marginBottom:10 }}>
        <div style={{
          background:'#F1F5FF', border:`1.5px solid ${C.border}`, borderRadius:10,
          padding:'12px 14px', fontSize:15, fontWeight:700, color:C.text, whiteSpace:'nowrap',
        }}>+995</div>
        <input
          style={{ ...S.input, marginBottom:0 }}
          value={phone} onChange={e => setPhone(e.target.value)}
          placeholder="599 424 447" inputMode="tel"
          onKeyDown={e => e.key === 'Enter' && sendCode()}
        />
      </div>
      <button style={S.btn()} onClick={sendCode} disabled={loading}>
        {loading ? t.loading : t.sendCode}
      </button>
    </div>
  );
}

// ================================================================
// EMAIL LOGIN TAB
// ================================================================
function EmailLoginTab({ t, showToast }) {
  const [email, setEmail]     = useState('');
  const [pass, setPass]       = useState('');
  const [mode, setMode]       = useState('login'); // login | register | reset
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email.trim()) return;
    setLoading(true);
    try {
      if (mode === 'reset') {
        await sendPasswordResetEmail(auth, email.trim());
        showToast(t.resetSent, 'success');
        setMode('login');
      } else if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email.trim(), pass);
      } else {
        await createUserWithEmailAndPassword(auth, email.trim(), pass);
      }
    } catch(e) {
      showToast(e.message || t.error, 'error');
    }
    setLoading(false);
  };

  if (mode === 'reset') {
    return (
      <div>
        <p style={{ fontSize:13, color:C.muted, marginBottom:16 }}>{t.forgotPassword}</p>
        <label style={S.label}>{t.enterEmail}</label>
        <input style={S.input} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
        <button style={S.btn()} onClick={handleSubmit} disabled={loading}>{loading ? t.loading : t.sendCode}</button>
        <button style={S.btn('transparent', C.muted)} onClick={() => setMode('login')}>{t.back}</button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ ...S.row, marginBottom:12, background:'#F1F5FF', borderRadius:10, padding:4 }}>
        <button style={S.tab(mode==='login')} onClick={() => setMode('login')}>{t.login}</button>
        <button style={S.tab(mode==='register')} onClick={() => setMode('register')}>{t.register}</button>
      </div>
      <label style={S.label}>{t.enterEmail}</label>
      <input style={S.input} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
      <label style={S.label}>{t.password}</label>
      <input style={S.input} type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••"
        onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
      <button style={S.btn()} onClick={handleSubmit} disabled={loading}>
        {loading ? t.loading : (mode==='login' ? t.login : t.register)}
      </button>
      {mode === 'login' && (
        <button style={{ ...S.btn('transparent', C.primary), textDecoration:'underline', fontSize:13 }}
          onClick={() => setMode('reset')}>{t.forgotPassword}</button>
      )}
    </div>
  );
}

// ================================================================
// SOCIAL LOGIN TAB
// ================================================================
function SocialLoginTab({ t, onGuest, showToast }) {
  const [loading, setLoading] = useState('');

  const doGoogle = async () => {
    setLoading('google');
    try { await signInWithPopup(auth, googleProv); }
    catch(e) { showToast(e.message, 'error'); }
    setLoading('');
  };

  const doFacebook = async () => {
    setLoading('fb');
    try { await signInWithPopup(auth, fbProv); }
    catch(e) { showToast(e.message, 'error'); }
    setLoading('');
  };

  return (
    <div>
      <button style={{ ...S.btn('#fff', C.text), border:`1.5px solid ${C.border}`, display:'flex', alignItems:'center', justifyContent:'center', gap:10 }}
        onClick={doGoogle} disabled={loading==='google'}>
        <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
        {loading==='google' ? t.loading : t.signInGoogle}
      </button>
      <button style={{ ...S.btn('#1877F2'), display:'flex', alignItems:'center', justifyContent:'center', gap:10 }}
        onClick={doFacebook} disabled={loading==='fb'}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
        {loading==='fb' ? t.loading : t.signInFacebook}
      </button>
      <div style={{ textAlign:'center', color:C.muted, fontSize:13, margin:'8px 0' }}>— or —</div>
      <button style={{ ...S.btn('#F1F5FF', C.muted), border:`1.5px solid ${C.border}` }}
        onClick={onGuest}>{t.continueGuest}</button>
    </div>
  );
}

// ================================================================
// LOGIN SCREEN
// ================================================================
function LoginScreen({ t, onGuest, showToast }) {
  const [tab, setTab] = useState('phone');
  const tabs = [
    { id:'phone', label:t.phone },
    { id:'email', label:t.email },
    { id:'social', label:t.social },
  ];

  return (
    <div style={{ minHeight:'100vh', background:C.bg, display:'flex', flexDirection:'column' }}>
      {/* Header */}
      <div style={{
        background:`linear-gradient(135deg, ${C.splash1}, ${C.splash2})`,
        padding:'40px 24px 28px', textAlign:'center',
      }}>
        <div style={{ fontSize:40, fontWeight:900, color:'#fff', letterSpacing:-1 }}>ბინა</div>
        <div style={{ fontSize:13, color:'rgba(255,255,255,0.55)', marginTop:4, letterSpacing:2 }}>BINA</div>
      </div>

      {/* Content */}
      <div style={{ flex:1, padding:'24px 20px', overflowY:'auto' }}>
        {/* Tab switcher */}
        <div style={{ display:'flex', background:'#EEF2FF', borderRadius:12, padding:4, marginBottom:24, gap:4 }}>
          {tabs.map(tb => (
            <button key={tb.id} style={S.tab(tab===tb.id)} onClick={() => setTab(tb.id)}>
              {tb.label}
            </button>
          ))}
        </div>

        {tab === 'phone'  && <PhoneLoginTab t={t} showToast={showToast} />}
        {tab === 'email'  && <EmailLoginTab t={t} showToast={showToast} />}
        {tab === 'social' && <SocialLoginTab t={t} onGuest={onGuest} showToast={showToast} />}
      </div>
    </div>
  );
}

// ================================================================
// LISTING CARD
// ================================================================
function ListingCard({ listing, t, isFav, onToggleFav, onClick }) {
  const photo = listing.photos && listing.photos[0];
  const bc = boostColor(listing.boost_level);
  const bl = boostLabel(listing.boost_level, t);

  return (
    <div onClick={() => onClick && onClick(listing)} style={{
      ...S.card, cursor:'pointer', overflow:'hidden', marginBottom:12,
      border: bc ? `1.5px solid ${bc}` : 'none',
    }}>
      {/* Photo */}
      <div style={{ position:'relative', height:200, background:'#E8EDF5', borderRadius:10, overflow:'hidden', marginBottom:10 }}>
        {photo
          ? <img src={photo} alt={listing.title} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
          : <div style={{ height:'100%', display:'flex', alignItems:'center', justifyContent:'center', color:C.muted, flexDirection:'column', gap:4 }}>
              <span style={{ fontSize:40 }}>🏠</span>
              <span style={{ fontSize:12 }}>{t.noPhotos}</span>
            </div>
        }
        {/* Boost badge */}
        {bc && bl && (
          <div style={{ position:'absolute', top:8, left:8, ...S.badge(bc), fontSize:11 }}>{bl}</div>
        )}
        {/* Deal badge */}
        <div style={{
          position:'absolute', top:8, right:8,
          background: listing.deal === 'rent' ? C.warning : C.primary,
          color:'#fff', fontSize:11, fontWeight:700, borderRadius:6, padding:'3px 8px',
        }}>
          {listing.deal === 'rent' ? t.forRent : t.forSale}
        </div>
        {/* Favorite button */}
        <button onClick={e => { e.stopPropagation(); onToggleFav && onToggleFav(listing.id); }}
          style={{
            position:'absolute', bottom:8, right:8, background:'rgba(255,255,255,0.9)',
            border:'none', borderRadius:50, width:34, height:34, cursor:'pointer',
            display:'flex', alignItems:'center', justifyContent:'center', fontSize:18,
          }}>
          {isFav ? '❤️' : '🤍'}
        </button>
      </div>

      {/* Info */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:18, fontWeight:800, color:C.text }}>{formatGEL(listing.price_gel)}</div>
          <div style={{ fontSize:12, color:C.muted, marginBottom:4 }}>{formatUSD(listing.price_gel)}</div>
          <div style={{ fontSize:14, fontWeight:600, color:C.text, marginBottom:2 }}>
            {listing.title || `${listing.type} · ${listing.city}`}
          </div>
          <div style={{ fontSize:12, color:C.muted, display:'flex', gap:8, flexWrap:'wrap' }}>
            {listing.district && <span>📍 {listing.district}, {listing.city}</span>}
            {listing.rooms && <span>🛏 {listing.rooms} {t.rooms}</span>}
            {listing.area && <span>📐 {listing.area} {t.area}</span>}
            {listing.floor && <span>🏢 {listing.floor}{t.floor}</span>}
          </div>
        </div>
      </div>

      {/* Age */}
      <div style={{ fontSize:11, color:C.muted, marginTop:6 }}>{timeAgo(listing.created_at)}</div>
    </div>
  );
}

// ================================================================
// LISTING DETAIL MODAL
// ================================================================
function ListingDetail({ listing, t, isFav, onToggleFav, onClose }) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const photos = listing.photos || [];

  return (
    <div style={{
      position:'fixed', top:0, left:0, right:0, bottom:0, background:'rgba(0,0,0,0.7)',
      zIndex:1000, display:'flex', alignItems:'flex-end',
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background:C.card, borderRadius:'20px 20px 0 0', width:'100%',
        maxHeight:'90vh', overflowY:'auto', padding:'0 0 24px',
      }}>
        {/* Photo carousel */}
        <div style={{ position:'relative', height:260, background:'#E8EDF5' }}>
          {photos.length > 0
            ? <img src={photos[photoIdx]} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
            : <div style={{ height:'100%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:60 }}>🏠</div>
          }
          <button onClick={onClose} style={{
            position:'absolute', top:16, left:16, background:'rgba(0,0,0,0.5)',
            border:'none', color:'#fff', borderRadius:50, width:36, height:36,
            cursor:'pointer', fontSize:18, display:'flex', alignItems:'center', justifyContent:'center',
          }}>←</button>
          <button onClick={() => onToggleFav && onToggleFav(listing.id)} style={{
            position:'absolute', top:16, right:16, background:'rgba(0,0,0,0.5)',
            border:'none', color:'#fff', borderRadius:50, width:36, height:36,
            cursor:'pointer', fontSize:18, display:'flex', alignItems:'center', justifyContent:'center',
          }}>{isFav ? '❤️' : '🤍'}</button>
          {photos.length > 1 && (
            <div style={{ position:'absolute', bottom:12, left:0, right:0, display:'flex', justifyContent:'center', gap:6 }}>
              {photos.map((_, i) => (
                <button key={i} onClick={() => setPhotoIdx(i)} style={{
                  width: i===photoIdx ? 20 : 8, height:8, borderRadius:4,
                  background: i===photoIdx ? '#fff' : 'rgba(255,255,255,0.5)', border:'none', cursor:'pointer',
                }} />
              ))}
            </div>
          )}
          {boostColor(listing.boost_level) && (
            <div style={{ position:'absolute', bottom:12, right:12, ...S.badge(boostColor(listing.boost_level)) }}>
              {boostLabel(listing.boost_level, t)}
            </div>
          )}
        </div>

        <div style={{ padding:'16px 20px' }}>
          {/* Price */}
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:4 }}>
            <div>
              <div style={{ fontSize:26, fontWeight:900, color:C.text }}>{formatGEL(listing.price_gel)}</div>
              <div style={{ fontSize:14, color:C.muted }}>{formatUSD(listing.price_gel)}</div>
            </div>
            <div style={{
              background: listing.deal === 'rent' ? C.warning : C.primary,
              color:'#fff', fontSize:12, fontWeight:700, borderRadius:8, padding:'4px 12px',
            }}>
              {listing.deal === 'rent' ? t.forRent : t.forSale}
            </div>
          </div>

          {/* Title */}
          <div style={{ fontSize:18, fontWeight:700, color:C.text, margin:'12px 0 4px' }}>
            {listing.title || `${listing.type} in ${listing.city}`}
          </div>

          {/* Location */}
          {(listing.address || listing.district) && (
            <div style={{ fontSize:13, color:C.muted, marginBottom:12 }}>
              📍 {[listing.address, listing.district, listing.city].filter(Boolean).join(', ')}
            </div>
          )}

          {/* Stats chips */}
          <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:16 }}>
            {listing.rooms    && <div style={{ background:'#EEF2FF', borderRadius:8, padding:'6px 12px', fontSize:13, fontWeight:600 }}>🛏 {listing.rooms} {t.rooms}</div>}
            {listing.area     && <div style={{ background:'#EEF2FF', borderRadius:8, padding:'6px 12px', fontSize:13, fontWeight:600 }}>📐 {listing.area} {t.area}</div>}
            {listing.floor    && <div style={{ background:'#EEF2FF', borderRadius:8, padding:'6px 12px', fontSize:13, fontWeight:600 }}>🏢 {listing.floor}{t.floor}</div>}
            {listing.total_floors && <div style={{ background:'#EEF2FF', borderRadius:8, padding:'6px 12px', fontSize:13, fontWeight:600 }}>/{listing.total_floors}</div>}
          </div>

          {/* Description */}
          {listing.description && (
            <p style={{ fontSize:14, color:C.text, lineHeight:1.6, marginBottom:16 }}>{listing.description}</p>
          )}

          {/* Contact buttons */}
          <a href={`https://wa.me/${CONFIG.ADMIN_PHONE.replace(/\D/g,'')}`} target="_blank" rel="noreferrer"
            style={{ ...S.btn('#25D366'), textDecoration:'none', display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
            📞 WhatsApp
          </a>
          <a href={`https://t.me/${CONFIG.TELEGRAM_USERNAME}`} target="_blank" rel="noreferrer"
            style={{ ...S.btn('#229ED9'), textDecoration:'none', display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
            ✈️ Telegram
          </a>
        </div>
      </div>
    </div>
  );
}

// ================================================================
// BROWSE SCREEN
// ================================================================
function BrowseScreen({ t, user, favorites, onToggleFav, showToast, onGoLogin }) {
  const [listings, setListings]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [deal, setDeal]           = useState('all');
  const [city, setCity]           = useState('all');
  const [type, setType]           = useState('all');
  const [detail, setDetail]       = useState(null);
  const [page, setPage]           = useState(0);
  const [hasMore, setHasMore]     = useState(true);
  const PAGE_SIZE = 20;

  const cities = ['all', 'tbilisi', 'batumi', 'kutaisi', 'rustavi'];
  const types  = ['all', 'apartment', 'house', 'office', 'land'];

  const fetchListings = useCallback(async (reset = false) => {
    setLoading(true);
    try {
      const pg = reset ? 0 : page;
      let q = supabase
        .from('listings')
        .select('*')
        .eq('status', 'active')
        .order('boost_level', { ascending: false, nullsFirst: false })
        .order('created_at', { ascending: false })
        .range(pg * PAGE_SIZE, pg * PAGE_SIZE + PAGE_SIZE - 1);

      if (deal !== 'all') q = q.eq('deal', deal);
      if (city !== 'all') q = q.eq('city', city);
      if (type !== 'all') q = q.eq('type', type);
      if (search.trim())  q = q.ilike('title', `%${search.trim()}%`);

      const { data, error } = await q;
      if (error) throw error;
      if (reset) {
        setListings(data || []);
        setPage(1);
      } else {
        setListings(prev => [...prev, ...(data || [])]);
        setPage(pg + 1);
      }
      setHasMore((data || []).length === PAGE_SIZE);
    } catch(e) {
      console.error(e);
    }
    setLoading(false);
  }, [deal, city, type, search, page]);

  useEffect(() => { fetchListings(true); }, [deal, city, type]); // eslint-disable-line

  const handleSearch = (e) => { e.preventDefault(); fetchListings(true); };

  const favSet = new Set(favorites);

  return (
    <div style={{ flex:1, overflowY:'auto', padding:'12px 12px 80px' }}>
      {/* Search bar */}
      <form onSubmit={handleSearch} style={{ marginBottom:12 }}>
        <div style={{ ...S.row, gap:8 }}>
          <input
            style={{ ...S.input, marginBottom:0, flex:1 }}
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="🔍  Tbilisi, 2-room, ₾500..."
          />
          <button type="submit" style={{ ...S.btnSm(), padding:'12px 16px' }}>→</button>
        </div>
      </form>

      {/* Deal filter */}
      <div style={{ display:'flex', gap:8, overflowX:'auto', marginBottom:8, paddingBottom:4 }}>
        {['all','sale','rent'].map(d => (
          <button key={d} style={S.chip(deal===d)} onClick={() => setDeal(d)}>
            {d === 'all' ? '🏡 All' : d === 'sale' ? t.forSale : t.forRent}
          </button>
        ))}
      </div>

      {/* City filter */}
      <div style={{ display:'flex', gap:8, overflowX:'auto', marginBottom:8, paddingBottom:4 }}>
        {cities.map(c => (
          <button key={c} style={S.chip(city===c)} onClick={() => setCity(c)}>
            {c === 'all' ? t.allCities : t[c] || c}
          </button>
        ))}
      </div>

      {/* Type filter */}
      <div style={{ display:'flex', gap:8, overflowX:'auto', marginBottom:16, paddingBottom:4 }}>
        {types.map(tp => (
          <button key={tp} style={S.chip(type===tp)} onClick={() => setType(tp)}>
            {tp === 'all' ? '🏠 All' : t[tp] || tp}
          </button>
        ))}
      </div>

      {/* Listings */}
      {loading && listings.length === 0 && (
        <div style={{ textAlign:'center', padding:40, color:C.muted }}>{t.loading}</div>
      )}
      {!loading && listings.length === 0 && (
        <div style={{ textAlign:'center', padding:40, color:C.muted }}>
          <div style={{ fontSize:48, marginBottom:8 }}>🔍</div>
          <div>{t.noListings}</div>
        </div>
      )}
      {listings.map(l => (
        <ListingCard
          key={l.id} listing={l} t={t}
          isFav={favSet.has(l.id)}
          onToggleFav={id => {
            if (!user) { onGoLogin(); return; }
            onToggleFav(id);
          }}
          onClick={setDetail}
        />
      ))}
      {hasMore && !loading && listings.length > 0 && (
        <button style={S.btn('#EEF2FF', C.primary)} onClick={() => fetchListings(false)}>
          {t.viewAll}
        </button>
      )}
      {loading && listings.length > 0 && (
        <div style={{ textAlign:'center', padding:16, color:C.muted }}>{t.loading}</div>
      )}

      {/* Detail modal */}
      {detail && (
        <ListingDetail
          listing={detail} t={t}
          isFav={favSet.has(detail.id)}
          onToggleFav={id => {
            if (!user) { onGoLogin(); return; }
            onToggleFav(id);
          }}
          onClose={() => setDetail(null)}
        />
      )}
    </div>
  );
}

// ================================================================
// PLACE SCREEN — multi-step form
// ================================================================
function PlaceScreen({ t, user, isGuest, showToast, onSuccess }) {
  const [step, setStep]   = useState(1);
  const [form, setForm]   = useState({
    type:'apartment', deal:'sale',
    title:'', description:'',
    city:'tbilisi', district:'', address:'',
    rooms:'', floor:'', total_floors:'', area:'',
    price_gel:'',
    photos:[],
  });
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef();

  if (isGuest) {
    return (
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:32 }}>
        <div style={{ fontSize:60, marginBottom:16 }}>🔒</div>
        <div style={S.heading}>{t.guestBlock}</div>
        <p style={S.sub}>{t.cannotPost}</p>
        <button style={S.btn()} onClick={onSuccess}>{t.loginNow}</button>
      </div>
    );
  }

  const upd = (k, v) => setForm(f => ({ ...f, [k]:v }));

  const handlePhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      setForm(f => ({ ...f, photos:[...f.photos, url] }));
    } catch(e) {
      showToast(e.message, 'error');
    }
    setUploading(false);
    fileRef.current.value = '';
  };

  const removePhoto = (i) => {
    setForm(f => ({ ...f, photos: f.photos.filter((_, idx) => idx !== i) }));
  };

  const handleSubmit = async () => {
    if (!form.price_gel) { showToast('Price required', 'error'); return; }
    setSubmitting(true);
    try {
      const { error } = await supabase.from('listings').insert({
        user_id:      user.uid,
        type:         form.type,
        deal:         form.deal,
        title:        form.title || null,
        description:  form.description || null,
        city:         form.city,
        district:     form.district || null,
        address:      form.address || null,
        rooms:        form.rooms ? parseInt(form.rooms) : null,
        floor:        form.floor ? parseInt(form.floor) : null,
        total_floors: form.total_floors ? parseInt(form.total_floors) : null,
        area:         form.area ? parseFloat(form.area) : null,
        price_gel:    parseFloat(form.price_gel),
        photos:       form.photos,
        status:       'active',
      });
      if (error) throw error;
      showToast(t.listingPublished, 'success');
      onSuccess();
    } catch(e) {
      showToast(e.message, 'error');
    }
    setSubmitting(false);
  };

  const types  = ['apartment','house','office','land','commercial'];
  const cities = ['tbilisi','batumi','kutaisi','rustavi'];

  // Step indicators
  const steps = [t.step1, t.step2, t.step3, t.step4, t.step5];

  return (
    <div style={{ flex:1, overflowY:'auto', padding:'16px 16px 100px' }}>
      <div style={S.heading}>{t.placeTitle}</div>

      {/* Step indicator */}
      <div style={{ display:'flex', gap:4, marginBottom:20 }}>
        {steps.map((s, i) => (
          <div key={i} style={{
            flex:1, height:4, borderRadius:2,
            background: i < step ? C.primary : i === step-1 ? C.primary : C.border,
            opacity: i < step ? 1 : i === step-1 ? 1 : 0.4,
          }} />
        ))}
      </div>

      {/* Step 1: Type & Deal */}
      {step === 1 && (
        <div>
          <label style={S.label}>{t.typeLabel}</label>
          <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:16 }}>
            {types.map(tp => (
              <button key={tp} style={S.chip(form.type===tp)} onClick={() => upd('type', tp)}>
                {t[tp] || tp}
              </button>
            ))}
          </div>
          <label style={S.label}>{t.dealLabel}</label>
          <div style={{ display:'flex', gap:8, marginBottom:16 }}>
            <button style={S.chip(form.deal==='sale')} onClick={() => upd('deal','sale')}>{t.forSale}</button>
            <button style={S.chip(form.deal==='rent')} onClick={() => upd('deal','rent')}>{t.forRent}</button>
          </div>
          <button style={S.btn()} onClick={() => setStep(2)}>{t.next} →</button>
        </div>
      )}

      {/* Step 2: Details */}
      {step === 2 && (
        <div>
          <label style={S.label}>{t.titleLabel}</label>
          <input style={S.input} value={form.title} onChange={e => upd('title',e.target.value)} placeholder="e.g. Bright 2-room in Vake" />
          <label style={S.label}>{t.descLabel}</label>
          <textarea style={{ ...S.input, height:80, resize:'none' }} value={form.description} onChange={e => upd('description',e.target.value)} placeholder="Describe the property…" />
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
            <div>
              <label style={S.label}>{t.roomsLabel}</label>
              <input style={S.input} type="number" value={form.rooms} onChange={e => upd('rooms',e.target.value)} placeholder="3" />
            </div>
            <div>
              <label style={S.label}>{t.areaLabel}</label>
              <input style={S.input} type="number" value={form.area} onChange={e => upd('area',e.target.value)} placeholder="75" />
            </div>
            <div>
              <label style={S.label}>{t.floorLabel}</label>
              <input style={S.input} type="number" value={form.floor} onChange={e => upd('floor',e.target.value)} placeholder="4" />
            </div>
            <div>
              <label style={S.label}>{t.totalFloorsLabel}</label>
              <input style={S.input} type="number" value={form.total_floors} onChange={e => upd('total_floors',e.target.value)} placeholder="9" />
            </div>
          </div>
          <div style={S.row}>
            <button style={S.btn('#EEF2FF', C.primary)} onClick={() => setStep(1)}>{t.back}</button>
            <button style={S.btn()} onClick={() => setStep(3)}>{t.next} →</button>
          </div>
        </div>
      )}

      {/* Step 3: Location */}
      {step === 3 && (
        <div>
          <label style={S.label}>{t.cityLabel}</label>
          <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:12 }}>
            {cities.map(c => (
              <button key={c} style={S.chip(form.city===c)} onClick={() => upd('city',c)}>
                {t[c] || c}
              </button>
            ))}
          </div>
          <label style={S.label}>{t.districtLabel}</label>
          <input style={S.input} value={form.district} onChange={e => upd('district',e.target.value)} placeholder="Vake, Saburtalo, Old Town…" />
          <label style={S.label}>{t.addressLabel}</label>
          <input style={S.input} value={form.address} onChange={e => upd('address',e.target.value)} placeholder="Street & number" />
          <div style={S.row}>
            <button style={S.btn('#EEF2FF', C.primary)} onClick={() => setStep(2)}>{t.back}</button>
            <button style={S.btn()} onClick={() => setStep(4)}>{t.next} →</button>
          </div>
        </div>
      )}

      {/* Step 4: Price & Photos */}
      {step === 4 && (
        <div>
          <label style={S.label}>{t.priceLabel}</label>
          <div style={{ ...S.row, marginBottom:10 }}>
            <div style={{ padding:'12px 14px', background:'#F1F5FF', border:`1.5px solid ${C.border}`, borderRadius:10, fontWeight:700 }}>₾</div>
            <input style={{ ...S.input, marginBottom:0 }} type="number" value={form.price_gel} onChange={e => upd('price_gel',e.target.value)} placeholder="150000" />
          </div>
          {form.price_gel && (
            <div style={{ fontSize:13, color:C.muted, marginBottom:12 }}>≈ {formatUSD(parseFloat(form.price_gel))}</div>
          )}

          <label style={S.label}>{t.uploadPhotos}</label>
          {/* Photo grid */}
          <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:12 }}>
            {form.photos.map((url, i) => (
              <div key={i} style={{ position:'relative', width:90, height:90 }}>
                <img src={url} alt="" style={{ width:'100%', height:'100%', objectFit:'cover', borderRadius:10 }} />
                <button onClick={() => removePhoto(i)} style={{
                  position:'absolute', top:-6, right:-6, background:C.danger, color:'#fff',
                  border:'none', borderRadius:50, width:22, height:22, cursor:'pointer', fontSize:12,
                  display:'flex', alignItems:'center', justifyContent:'center',
                }}>✕</button>
              </div>
            ))}
            {form.photos.length < 10 && (
              <button onClick={() => fileRef.current.click()} style={{
                width:90, height:90, border:`2px dashed ${C.border}`, borderRadius:10,
                background:'#F8FAFF', cursor:'pointer', color:C.muted, fontSize:24,
                display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column',
              }}>
                {uploading ? <span style={{ fontSize:11 }}>{t.uploadingPhoto}</span> : <><span>+</span><span style={{ fontSize:10 }}>photo</span></>}
              </button>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" style={{ display:'none' }} onChange={handlePhoto} />

          <div style={S.row}>
            <button style={S.btn('#EEF2FF', C.primary)} onClick={() => setStep(3)}>{t.back}</button>
            <button style={S.btn()} onClick={() => setStep(5)}>{t.next} →</button>
          </div>
        </div>
      )}

      {/* Step 5: Preview & Submit */}
      {step === 5 && (
        <div>
          <div style={S.card}>
            {form.photos[0] && (
              <img src={form.photos[0]} alt="" style={{ width:'100%', height:180, objectFit:'cover', borderRadius:10, marginBottom:10 }} />
            )}
            <div style={{ fontSize:20, fontWeight:800 }}>{formatGEL(parseFloat(form.price_gel) || 0)}</div>
            <div style={{ fontSize:13, color:C.muted }}>{formatUSD(parseFloat(form.price_gel) || 0)}</div>
            <div style={{ fontSize:15, fontWeight:600, marginTop:8 }}>{form.title || `${t[form.type]||form.type} · ${t[form.city]||form.city}`}</div>
            <div style={{ fontSize:12, color:C.muted, marginTop:4 }}>
              {[form.district, form.city].filter(Boolean).join(', ')} · {form.deal==='rent'?t.forRent:t.forSale}
            </div>
            <div style={{ display:'flex', gap:8, marginTop:8, flexWrap:'wrap' }}>
              {form.rooms && <span style={{ background:'#EEF2FF', borderRadius:6, padding:'4px 8px', fontSize:12 }}>🛏 {form.rooms}</span>}
              {form.area  && <span style={{ background:'#EEF2FF', borderRadius:6, padding:'4px 8px', fontSize:12 }}>📐 {form.area}m²</span>}
              {form.floor && <span style={{ background:'#EEF2FF', borderRadius:6, padding:'4px 8px', fontSize:12 }}>🏢 {form.floor}fl</span>}
            </div>
            {form.description && <p style={{ fontSize:13, color:C.muted, marginTop:8, lineHeight:1.5 }}>{form.description}</p>}
          </div>
          <div style={S.row}>
            <button style={S.btn('#EEF2FF', C.primary)} onClick={() => setStep(4)}>{t.back}</button>
            <button style={S.btn(C.success)} onClick={handleSubmit} disabled={submitting}>
              {submitting ? t.loading : t.submit}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ================================================================
// MY LISTINGS SCREEN
// ================================================================
function MyListingsScreen({ t, user, showToast, onBoost }) {
  const [listings, setListings] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase.from('listings').select('*').eq('user_id', user.uid).order('created_at', { ascending:false })
      .then(({ data, error }) => {
        if (!error) setListings(data || []);
        setLoading(false);
      });
  }, [user]);

  const deleteListing = async (id) => {
    if (!window.confirm(t.deleteConfirm)) return;
    const { error } = await supabase.from('listings').delete().eq('id', id);
    if (error) { showToast(error.message, 'error'); return; }
    setListings(prev => prev.filter(l => l.id !== id));
    showToast(t.success, 'success');
  };

  const statusColor = (s) => s === 'active' ? C.success : s === 'pending' ? C.warning : C.muted;

  if (loading) return <div style={{ padding:40, textAlign:'center', color:C.muted }}>{t.loading}</div>;

  return (
    <div style={{ flex:1, overflowY:'auto', padding:'16px 16px 80px' }}>
      <div style={S.heading}>{t.myListings}</div>
      {listings.length === 0 && (
        <div style={{ textAlign:'center', padding:40, color:C.muted }}>
          <div style={{ fontSize:48, marginBottom:8 }}>📋</div>
          <div>{t.noMyListings}</div>
        </div>
      )}
      {listings.map(l => {
        const bc = boostColor(l.boost_level);
        return (
          <div key={l.id} style={{ ...S.card, border: bc ? `1.5px solid ${bc}` : undefined }}>
            <div style={{ display:'flex', gap:12 }}>
              {l.photos && l.photos[0]
                ? <img src={l.photos[0]} alt="" style={{ width:70, height:70, objectFit:'cover', borderRadius:8 }} />
                : <div style={{ width:70, height:70, background:'#EEF2FF', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', fontSize:28 }}>🏠</div>
              }
              <div style={{ flex:1 }}>
                <div style={{ fontSize:15, fontWeight:700, color:C.text }}>{l.title || `${l.type} · ${l.city}`}</div>
                <div style={{ fontSize:16, fontWeight:800, color:C.primary, marginTop:2 }}>{formatGEL(l.price_gel)}</div>
                <div style={{ display:'flex', gap:8, marginTop:4, alignItems:'center' }}>
                  <span style={{ fontSize:11, fontWeight:700, color:statusColor(l.status) }}>● {l.status?.toUpperCase()}</span>
                  {bc && <span style={{ ...S.badge(bc), fontSize:10 }}>{boostLabel(l.boost_level, t)}</span>}
                </div>
              </div>
            </div>
            <div style={{ ...S.row, marginTop:12, gap:8 }}>
              <button style={S.btnSm(C.boostYel)} onClick={() => onBoost(l)}>{t.boost}</button>
              <button style={S.btnSm(C.danger)} onClick={() => deleteListing(l.id)}>{t.delete}</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ================================================================
// FAVORITES SCREEN
// ================================================================
function FavoritesScreen({ t, user, favorites, onToggleFav, showToast, onGoLogin }) {
  const [listings, setListings] = useState([]);
  const [loading, setLoading]   = useState(false);
  const [detail, setDetail]     = useState(null);

  useEffect(() => {
    if (favorites.length === 0) { setListings([]); return; }
    setLoading(true);
    supabase.from('listings').select('*').in('id', favorites)
      .then(({ data }) => { setListings(data || []); setLoading(false); });
  }, [favorites]);

  if (!user) {
    return (
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:32 }}>
        <div style={{ fontSize:60, marginBottom:16 }}>❤️</div>
        <div style={S.heading}>{t.favorites}</div>
        <p style={{ ...S.sub, textAlign:'center' }}>{t.guestBlock}</p>
        <button style={S.btn()} onClick={onGoLogin}>{t.loginNow}</button>
      </div>
    );
  }

  const favSet = new Set(favorites);

  return (
    <div style={{ flex:1, overflowY:'auto', padding:'16px 16px 80px' }}>
      <div style={S.heading}>{t.favorites}</div>
      {loading && <div style={{ textAlign:'center', padding:40, color:C.muted }}>{t.loading}</div>}
      {!loading && listings.length === 0 && (
        <div style={{ textAlign:'center', padding:40, color:C.muted }}>
          <div style={{ fontSize:48, marginBottom:8 }}>🤍</div>
          <div>{t.noFavorites}</div>
        </div>
      )}
      {listings.map(l => (
        <ListingCard key={l.id} listing={l} t={t}
          isFav={favSet.has(l.id)}
          onToggleFav={onToggleFav}
          onClick={setDetail}
        />
      ))}
      {detail && (
        <ListingDetail listing={detail} t={t}
          isFav={favSet.has(detail.id)}
          onToggleFav={onToggleFav}
          onClose={() => setDetail(null)}
        />
      )}
    </div>
  );
}

// ================================================================
// BOOST SCREEN
// ================================================================
function BoostScreen({ t, listing, onClose }) {
  const plans = [
    { key:'top',      name:t.topName,   price:t.topPrice,  color:t.topColor,   desc:t.topDesc },
    { key:'featured', name:t.featName,  price:t.featPrice, color:t.featColor,  desc:t.featDesc },
    { key:'boost',    name:t.boostName, price:t.boostPrice,color:t.boostColor, desc:t.boostDesc },
  ];

  return (
    <div style={{ position:'fixed', top:0, left:0, right:0, bottom:0, background:'rgba(0,0,0,0.7)', zIndex:1000, display:'flex', alignItems:'flex-end' }}>
      <div style={{ background:C.card, borderRadius:'20px 20px 0 0', width:'100%', padding:'24px 20px 40px', maxHeight:'85vh', overflowY:'auto' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
          <div style={S.heading}>{t.boostTitle}</div>
          <button onClick={onClose} style={{ background:'none', border:'none', fontSize:22, cursor:'pointer' }}>✕</button>
        </div>

        {listing && (
          <div style={{ background:'#F8FAFF', borderRadius:10, padding:'10px 14px', marginBottom:16, fontSize:13, color:C.muted }}>
            📌 {listing.title || `${listing.type} · ${listing.city}`}
          </div>
        )}

        {plans.map(p => (
          <div key={p.key} style={{
            border:`2px solid ${p.color}`, borderRadius:14, padding:16, marginBottom:12,
          }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
              <span style={{ ...S.badge(p.color), fontSize:13, padding:'4px 12px' }}>{p.name}</span>
              <span style={{ fontSize:18, fontWeight:800, color:p.color }}>{p.price}</span>
            </div>
            <div style={{ fontSize:13, color:C.muted, lineHeight:1.5 }}>{p.desc}</div>
          </div>
        ))}

        <div style={{ marginTop:16, padding:'14px', background:'#F1F5FF', borderRadius:12 }}>
          <div style={{ fontSize:13, fontWeight:600, color:C.text, marginBottom:10 }}>{t.boostContact}</div>
          <a href={`https://wa.me/${CONFIG.ADMIN_PHONE.replace(/\D/g,'')}`} target="_blank" rel="noreferrer"
            style={{ ...S.btn('#25D366'), textDecoration:'none', display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
            📞 {t.whatsapp}
          </a>
          <a href={`https://t.me/${CONFIG.TELEGRAM_USERNAME}`} target="_blank" rel="noreferrer"
            style={{ ...S.btn('#229ED9'), textDecoration:'none', display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
            ✈️ {t.telegram}
          </a>
        </div>
      </div>
    </div>
  );
}

// ================================================================
// PROFILE SCREEN
// ================================================================
function ProfileScreen({ t, user, lang, onChangeLang, onLogout, showToast }) {
  const [name, setName]     = useState(user?.displayName || '');
  const [saving, setSaving] = useState(false);

  if (!user) {
    return (
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:32 }}>
        <div style={{ fontSize:60, marginBottom:16 }}>👤</div>
        <button style={S.btn()} onClick={onLogout}>{t.loginNow}</button>
      </div>
    );
  }

  const saveProfile = async () => {
    setSaving(true);
    try {
      await supabase.from('profiles').upsert({
        id:   user.uid,
        name: name,
        email: user.email || null,
        phone: user.phoneNumber || null,
      });
      showToast(t.success, 'success');
    } catch(e) {
      showToast(e.message, 'error');
    }
    setSaving(false);
  };

  const avatar = user.photoURL;

  return (
    <div style={{ flex:1, overflowY:'auto', padding:'16px 16px 100px' }}>
      {/* Avatar + name */}
      <div style={{ textAlign:'center', marginBottom:24 }}>
        <div style={{
          width:80, height:80, borderRadius:50, background:`linear-gradient(135deg, ${C.primary}, ${C.primaryDk})`,
          margin:'0 auto 12px', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden',
        }}>
          {avatar
            ? <img src={avatar} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
            : <span style={{ fontSize:36, color:'#fff' }}>{(user.displayName||user.email||'U')[0].toUpperCase()}</span>
          }
        </div>
        <div style={{ fontSize:18, fontWeight:700 }}>{user.displayName || user.email || user.phoneNumber}</div>
        <div style={{ fontSize:13, color:C.muted }}>{user.email || user.phoneNumber || ''}</div>
      </div>

      {/* Edit profile */}
      <div style={S.card}>
        <div style={{ fontSize:14, fontWeight:700, marginBottom:12 }}>{t.profileTitle}</div>
        <label style={S.label}>{t.nameLabel}</label>
        <input style={S.input} value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
        {user.email && (
          <>
            <label style={S.label}>{t.emailLabel}</label>
            <input style={{ ...S.input, background:'#F8FAFF' }} value={user.email} readOnly />
          </>
        )}
        {user.phoneNumber && (
          <>
            <label style={S.label}>{t.phoneLabel}</label>
            <input style={{ ...S.input, background:'#F8FAFF' }} value={user.phoneNumber} readOnly />
          </>
        )}
        <button style={S.btn()} onClick={saveProfile} disabled={saving}>
          {saving ? t.loading : t.save}
        </button>
      </div>

      {/* Language */}
      <div style={S.card}>
        <div style={{ fontSize:14, fontWeight:700, marginBottom:12 }}>🌐 Language</div>
        <div style={{ display:'flex', gap:8 }}>
          {[{c:'en',l:'English'},{c:'ka',l:'ქართული'},{c:'ru',l:'Русский'}].map(lg => (
            <button key={lg.c} style={S.chip(lang===lg.c)} onClick={() => onChangeLang(lg.c)}>
              {lg.l}
            </button>
          ))}
        </div>
      </div>

      {/* Logout */}
      <button style={S.btn(C.danger)} onClick={() => {
        if (window.confirm(t.logoutConfirm)) onLogout();
      }}>{t.logout}</button>
    </div>
  );
}

// ================================================================
// ADMIN — USERS TAB
// ================================================================
function AdminUsersTab({ t, showToast }) {
  const [users, setUsers]     = useState([]);
  const [search, setSearch]   = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('profiles').select('*').order('created_at', { ascending:false })
      .then(({ data }) => { setUsers(data || []); setLoading(false); });
  }, []);

  const filtered = users.filter(u =>
    !search || [u.name, u.phone, u.email].some(v => v && v.toLowerCase().includes(search.toLowerCase()))
  );
  const active   = filtered.filter(u => !u.is_banned);
  const banned   = filtered.filter(u => u.is_banned);

  const toggleBan = async (u) => {
    const { error } = await supabase.from('profiles').update({ is_banned: !u.is_banned }).eq('id', u.id);
    if (error) { showToast(error.message, 'error'); return; }
    setUsers(prev => prev.map(x => x.id===u.id ? { ...x, is_banned:!u.is_banned } : x));
    showToast(t.success, 'success');
  };

  const makeMod = async (u) => {
    const { error } = await supabase.from('profiles').update({ is_moderator: !u.is_moderator }).eq('id', u.id);
    if (error) { showToast(error.message, 'error'); return; }
    setUsers(prev => prev.map(x => x.id===u.id ? { ...x, is_moderator:!u.is_moderator } : x));
    showToast(t.success, 'success');
  };

  const removeUser = async (u) => {
    if (!window.confirm(t.deleteConfirm)) return;
    const { error } = await supabase.from('profiles').delete().eq('id', u.id);
    if (error) { showToast(error.message, 'error'); return; }
    setUsers(prev => prev.filter(x => x.id !== u.id));
  };

  const userRow = (u) => (
    <div key={u.id} style={{ ...S.card, marginBottom:8 }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
        <div>
          <div style={{ fontWeight:700, fontSize:14 }}>{u.name || '—'}</div>
          <div style={{ fontSize:12, color:C.muted }}>{u.phone || u.email || u.id.slice(0,12)+'…'}</div>
          {u.is_moderator && <span style={{ ...S.badge(C.primary), fontSize:10 }}>MOD</span>}
        </div>
        <div style={{ display:'flex', gap:6, flexWrap:'wrap', justifyContent:'flex-end' }}>
          <button style={S.btnSm(u.is_banned ? C.success : C.danger)} onClick={() => toggleBan(u)}>
            {u.is_banned ? t.unban : t.ban}
          </button>
          <button style={S.btnSm('#EEF2FF', C.primary)} onClick={() => makeMod(u)}>
            {t.makeMod}
          </button>
          <button style={S.btnSm(C.danger)} onClick={() => removeUser(u)}>✕</button>
        </div>
      </div>
    </div>
  );

  if (loading) return <div style={{ padding:20, textAlign:'center', color:C.muted }}>{t.loading}</div>;

  return (
    <div>
      <input style={{ ...S.input, marginBottom:12 }} value={search} onChange={e => setSearch(e.target.value)} placeholder={t.searchUsers} />
      <div style={{ fontSize:12, fontWeight:700, color:C.muted, marginBottom:8 }}>{t.activated} ({active.length})</div>
      {active.map(userRow)}
      {banned.length > 0 && (
        <>
          <div style={{ fontSize:12, fontWeight:700, color:C.danger, margin:'16px 0 8px' }}>{t.deactivated} ({banned.length})</div>
          {banned.map(userRow)}
        </>
      )}
    </div>
  );
}

// ================================================================
// ADMIN — LISTINGS TAB
// ================================================================
function AdminListingsTab({ t, showToast }) {
  const [listings, setListings] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState('all'); // all | pending | active | rejected

  useEffect(() => {
    let q = supabase.from('listings').select('*').order('created_at', { ascending:false }).limit(50);
    if (filter !== 'all') q = q.eq('status', filter);
    q.then(({ data }) => { setListings(data || []); setLoading(false); });
  }, [filter]);

  const setStatus = async (id, status) => {
    const { error } = await supabase.from('listings').update({ status }).eq('id', id);
    if (error) { showToast(error.message, 'error'); return; }
    setListings(prev => prev.map(l => l.id===id ? { ...l, status } : l));
    showToast(t.success, 'success');
  };

  const setBoost = async (id, boost_level) => {
    const { error } = await supabase.from('listings').update({ boost_level }).eq('id', id);
    if (error) { showToast(error.message, 'error'); return; }
    setListings(prev => prev.map(l => l.id===id ? { ...l, boost_level } : l));
    showToast(t.success, 'success');
  };

  return (
    <div>
      <div style={{ display:'flex', gap:8, marginBottom:12, flexWrap:'wrap' }}>
        {['all','pending','active','rejected'].map(f => (
          <button key={f} style={S.chip(filter===f)} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      {loading && <div style={{ textAlign:'center', color:C.muted }}>{t.loading}</div>}
      {listings.map(l => (
        <div key={l.id} style={S.card}>
          <div style={{ display:'flex', gap:10 }}>
            {l.photos && l.photos[0]
              ? <img src={l.photos[0]} alt="" style={{ width:60, height:60, objectFit:'cover', borderRadius:8 }} />
              : <div style={{ width:60, height:60, background:'#EEF2FF', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}>🏠</div>
            }
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:700 }}>{l.title || `${l.type} · ${l.city}`}</div>
              <div style={{ fontSize:13, fontWeight:700, color:C.primary }}>{formatGEL(l.price_gel)}</div>
              <div style={{ fontSize:11, color:C.muted }}>{timeAgo(l.created_at)}</div>
            </div>
          </div>
          <div style={{ display:'flex', gap:6, marginTop:10, flexWrap:'wrap' }}>
            {l.status !== 'active'   && <button style={S.btnSm(C.success)} onClick={() => setStatus(l.id,'active')}>{t.approve}</button>}
            {l.status !== 'rejected' && <button style={S.btnSm(C.danger)} onClick={() => setStatus(l.id,'rejected')}>{t.reject}</button>}
            <button style={S.btnSm(C.topRed, '#fff')} onClick={() => setBoost(l.id,'top')}>TOP</button>
            <button style={S.btnSm(C.featGreen)} onClick={() => setBoost(l.id,'featured')}>FEAT</button>
            <button style={S.btnSm(C.boostYel)} onClick={() => setBoost(l.id,'boost')}>BOOST</button>
            {l.boost_level && <button style={S.btnSm('#EEF2FF', C.muted)} onClick={() => setBoost(l.id,null)}>✕ boost</button>}
          </div>
        </div>
      ))}
    </div>
  );
}

// ================================================================
// ADMIN — CHAT TAB
// ================================================================
function AdminChatTab({ t }) {
  return (
    <div style={{ padding:24, textAlign:'center', color:C.muted }}>
      <div style={{ fontSize:48, marginBottom:8 }}>💬</div>
      <div>{t.chatEmpty}</div>
      <div style={{ fontSize:12, marginTop:8 }}>Chat module — coming soon</div>
    </div>
  );
}

// ================================================================
// ADMIN — NOTIFICATIONS TAB
// ================================================================
function AdminNotificationsTab({ t, showToast }) {
  const [msg, setMsg]       = useState('');
  const [sending, setSending] = useState(false);

  const send = async () => {
    if (!msg.trim()) return;
    setSending(true);
    try {
      // Store notification in Supabase for all users to see on next load
      const { error } = await supabase.from('notifications').insert({ message: msg.trim(), sent_at: new Date().toISOString() });
      if (error) throw error;
      showToast(t.success, 'success');
      setMsg('');
    } catch(e) {
      showToast(e.message || t.error, 'error');
    }
    setSending(false);
  };

  return (
    <div>
      <div style={{ fontSize:14, fontWeight:600, marginBottom:8 }}>{t.notifMsg}</div>
      <textarea
        style={{ ...S.input, height:100, resize:'none' }}
        value={msg} onChange={e => setMsg(e.target.value)}
        placeholder="Type your notification here…"
      />
      <button style={S.btn()} onClick={send} disabled={sending}>
        {sending ? t.loading : t.sendNotif}
      </button>
    </div>
  );
}

// ================================================================
// ADMIN PANEL
// ================================================================
function AdminPanel({ t, showToast }) {
  const [tab, setTab] = useState('users');
  const tabs = [
    { id:'users',    label:t.usersTab   },
    { id:'listings', label:t.listingsTab},
    { id:'chat',     label:t.chatTab    },
    { id:'notifs',   label:t.notifsTab  },
  ];

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', overflowY:'auto' }}>
      <div style={{ padding:'16px 16px 0' }}>
        <div style={S.heading}>{t.adminPanel}</div>
        {/* Tabs */}
        <div style={{ display:'flex', gap:4, background:'#EEF2FF', borderRadius:12, padding:4, marginTop:12, marginBottom:16 }}>
          {tabs.map(tb => (
            <button key={tb.id} style={{
              ...S.tab(tab===tb.id),
              fontSize:11, padding:'8px 4px',
            }} onClick={() => setTab(tb.id)}>
              {tb.label}
            </button>
          ))}
        </div>
      </div>
      <div style={{ flex:1, overflowY:'auto', padding:'0 16px 100px' }}>
        {tab === 'users'    && <AdminUsersTab t={t} showToast={showToast} />}
        {tab === 'listings' && <AdminListingsTab t={t} showToast={showToast} />}
        {tab === 'chat'     && <AdminChatTab t={t} />}
        {tab === 'notifs'   && <AdminNotificationsTab t={t} showToast={showToast} />}
      </div>
    </div>
  );
}

// ================================================================
// BOTTOM NAV
// ================================================================
function BottomNav({ t, screen, onNav, user, isAdminUser }) {
  const items = isAdminUser
    ? [
        { id:'browse',  label:t.browse,   icon:'🔍' },
        { id:'place',   label:t.place,    icon:'➕' },
        { id:'mylist',  label:t.myListings.slice(0,6), icon:'📋' },
        { id:'admin',   label:t.admin,    icon:'⚙️' },
      ]
    : [
        { id:'browse',    label:t.browse,    icon:'🔍' },
        { id:'place',     label:t.place,     icon:'➕' },
        { id:'favorites', label:t.favorites, icon:'❤️' },
        { id:'profile',   label:t.profile,   icon:'👤' },
      ];

  return (
    <div style={{
      position:'fixed', bottom:0, left:'50%', transform:'translateX(-50%)',
      width:'100%', maxWidth:480,
      background:'#fff', borderTop:`1px solid ${C.border}`,
      display:'flex', zIndex:100, paddingBottom:'env(safe-area-inset-bottom)',
    }}>
      {items.map(item => {
        const active = screen === item.id;
        return (
          <button key={item.id} onClick={() => onNav(item.id)} style={{
            flex:1, padding:'10px 4px 8px', background:'none', border:'none',
            cursor:'pointer', display:'flex', flexDirection:'column',
            alignItems:'center', gap:2,
          }}>
            <span style={{ fontSize:22 }}>{item.icon}</span>
            <span style={{ fontSize:10, fontWeight:600, color: active ? C.primary : C.muted }}>
              {item.label}
            </span>
            {active && <div style={{ width:20, height:2, background:C.primary, borderRadius:1 }} />}
          </button>
        );
      })}
    </div>
  );
}

// ================================================================
// HEADER
// ================================================================
function AppHeader({ t, screen, lang, onLang, user, isAdminUser }) {
  const titles = {
    browse:    t.appName,
    place:     t.placeTitle,
    favorites: t.favorites,
    mylist:    t.myListings,
    profile:   t.profileTitle,
    admin:     t.adminPanel,
  };
  return (
    <div style={{
      background:`linear-gradient(135deg, ${C.splash1} 0%, ${C.splash2} 100%)`,
      padding:'16px 16px 12px',
      display:'flex', alignItems:'center', justifyContent:'space-between',
      paddingTop: 'max(16px, env(safe-area-inset-top))',
    }}>
      <div style={{ fontSize:20, fontWeight:800, color:'#fff' }}>
        {titles[screen] || t.appName}
      </div>
      {/* Language mini-switcher */}
      <div style={{ display:'flex', gap:6 }}>
        {['en','ka','ru'].map(l => (
          <button key={l} onClick={() => onLang(l)} style={{
            background: lang===l ? 'rgba(255,255,255,0.25)' : 'transparent',
            border: 'none', color:'#fff', padding:'4px 8px', borderRadius:6,
            fontSize:12, fontWeight:700, cursor:'pointer', opacity: lang===l ? 1 : 0.5,
          }}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}

// ================================================================
// GUEST BLOCK MODAL
// ================================================================
function GuestBlockModal({ t, onLogin, onClose }) {
  return (
    <div style={{
      position:'fixed', top:0, left:0, right:0, bottom:0, background:'rgba(0,0,0,0.5)',
      zIndex:2000, display:'flex', alignItems:'center', justifyContent:'center', padding:32,
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background:C.card, borderRadius:20, padding:28, textAlign:'center', maxWidth:300,
      }}>
        <div style={{ fontSize:48, marginBottom:12 }}>🔒</div>
        <div style={S.heading}>{t.guestBlock}</div>
        <p style={{ ...S.sub, marginBottom:20 }}>{t.cannotPost}</p>
        <button style={S.btn()} onClick={onLogin}>{t.loginNow}</button>
        <button style={S.btn('transparent', C.muted)} onClick={onClose}>{t.cancel || 'Cancel'}</button>
      </div>
    </div>
  );
}

// ================================================================
// MAIN APP
// ================================================================
function App() {
  const [screen, setScreen]     = useState('splash');
  const [lang, setLang]         = useState('en');
  const [user, setUser]         = useState(null);
  const [isGuest, setIsGuest]   = useState(false);
  const [adminUser, setAdminUser] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [boostListing, setBoostListing] = useState(null);
  const [toast, setToast]       = useState(null);
  const [guestBlock, setGuestBlock] = useState(false);

  const t = T[lang];

  // ── Auth listener ──
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const admin = u.email === CONFIG.ADMIN_EMAIL || u.phoneNumber === CONFIG.ADMIN_PHONE;
        setAdminUser(admin);
        setIsGuest(false);
        setScreen(s => (s === 'splash' || s === 'login') ? 'browse' : s);

        // Load favorites from Supabase
        const { data } = await supabase.from('favorites').select('listing_id').eq('user_id', u.uid);
        if (data) setFavorites(data.map(r => r.listing_id));

        // Upsert profile
        await supabase.from('profiles').upsert({
          id:    u.uid,
          name:  u.displayName || null,
          email: u.email || null,
          phone: u.phoneNumber || null,
        }, { onConflict: 'id', ignoreDuplicates: true });
      } else {
        setAdminUser(false);
      }
    });
    return unsub;
  }, []);

  // ── Toast ──
  const showToast = useCallback((msg, type='success') => {
    setToast({ msg, type });
  }, []);

  // ── Favorites toggle ──
  const toggleFav = useCallback(async (listingId) => {
    if (!user) { setGuestBlock(true); return; }
    const already = favorites.includes(listingId);
    if (already) {
      setFavorites(f => f.filter(id => id !== listingId));
      await supabase.from('favorites').delete().eq('user_id', user.uid).eq('listing_id', listingId);
    } else {
      setFavorites(f => [...f, listingId]);
      await supabase.from('favorites').insert({ user_id: user.uid, listing_id: listingId });
    }
  }, [user, favorites]);

  // ── Navigate ──
  const navigate = useCallback((sc) => {
    if ((sc === 'place' || sc === 'mylist') && !user && !isGuest) {
      setGuestBlock(true); return;
    }
    setScreen(sc);
  }, [user, isGuest]);

  // ── Logout ──
  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    setIsGuest(false);
    setAdminUser(false);
    setFavorites([]);
    setScreen('splash');
  };

  // ── Guest mode ──
  const handleGuest = () => {
    setIsGuest(true);
    setScreen('browse');
  };

  // ── Language ──
  const handleLang = (l) => {
    setLang(l);
    if (screen === 'splash') setScreen('login');
  };

  // ── Splash ──
  if (screen === 'splash') {
    return (
      <>
        <SplashScreen onLang={handleLang} />
        {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      </>
    );
  }

  // ── Login ──
  if (screen === 'login') {
    return (
      <>
        <LoginScreen t={t} onGuest={handleGuest} showToast={showToast} />
        {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      </>
    );
  }

  // ── Main app ──
  return (
    <div style={S.container}>
      {/* Header */}
      <AppHeader
        t={t} screen={screen} lang={lang}
        onLang={setLang}
        user={user} isAdminUser={adminUser}
      />

      {/* Screens */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', overflowY:'auto', position:'relative' }}>
        {screen === 'browse' && (
          <BrowseScreen
            t={t} user={user}
            favorites={favorites}
            onToggleFav={toggleFav}
            showToast={showToast}
            onGoLogin={() => setScreen('login')}
          />
        )}
        {screen === 'place' && (
          <PlaceScreen
            t={t} user={user} isGuest={isGuest}
            showToast={showToast}
            onSuccess={() => setScreen('browse')}
          />
        )}
        {screen === 'favorites' && (
          <FavoritesScreen
            t={t} user={user}
            favorites={favorites}
            onToggleFav={toggleFav}
            showToast={showToast}
            onGoLogin={() => setScreen('login')}
          />
        )}
        {screen === 'mylist' && (
          <MyListingsScreen
            t={t} user={user}
            showToast={showToast}
            onBoost={(listing) => setBoostListing(listing)}
          />
        )}
        {screen === 'profile' && (
          <ProfileScreen
            t={t} user={user}
            lang={lang}
            onChangeLang={setLang}
            onLogout={handleLogout}
            showToast={showToast}
          />
        )}
        {screen === 'admin' && adminUser && (
          <AdminPanel t={t} showToast={showToast} />
        )}
      </div>

      {/* Bottom nav */}
      <BottomNav
        t={t} screen={screen}
        onNav={navigate}
        user={user} isAdminUser={adminUser}
      />

      {/* Modals */}
      {boostListing && (
        <BoostScreen t={t} listing={boostListing} onClose={() => setBoostListing(null)} />
      )}
      {guestBlock && (
        <GuestBlockModal
          t={t}
          onLogin={() => { setGuestBlock(false); setScreen('login'); }}
          onClose={() => setGuestBlock(false)}
        />
      )}

      {/* Toast */}
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default App;
