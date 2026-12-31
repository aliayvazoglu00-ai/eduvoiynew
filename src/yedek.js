// Yedeğin biçimi: dosya yedeği (app.js) ve hesap yedeği (hesap.js) aynı denetimden geçer.
export const ANAHTAR=['liste','kiyas','plan','profil','para'];
const nesne=v=>v==null||typeof v==='object'&&!Array.isArray(v);
export const yedekUygun=v=>!!v&&nesne(v)&&(v.eduvoiy===1||v.meridyen===1)&&['liste','kiyas'].every(k=>v[k]==null||Array.isArray(v[k]))&&['plan','profil'].every(k=>nesne(v[k]))&&(v.para==null||['EUR','TRY','USD','GBP'].includes(v.para));
