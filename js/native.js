/* Longshot 3D · native.js · only does anything inside the iOS app (Capacitor); the browser game ignores it */
'use strict';
(function(){
  const C=window.Capacitor; if(!C||!C.isNativePlatform||!C.isNativePlatform()) return;
  document.documentElement.classList.add('native');
  const P=C.Plugins||{}, H=P.Haptics, Pref=P.Preferences;
  // Haptics: the game already calls navigator.vibrate when it exists, so route it to the iPhone's Taptic Engine
  if(H) try{ Object.defineProperty(navigator,'vibrate',{configurable:true,value:(pat)=>{
    const ms=Array.isArray(pat)?pat.reduce((a,b)=>a+b,0):(+pat||0); if(!ms) return true;
    H.impact({style:ms>=80?'HEAVY':ms>=35?'MEDIUM':'LIGHT'}).catch(()=>{}); return true; }}); }catch(e){}
  // Saves: mirror the game's localStorage keys into native storage so iOS can't wipe progress
  if(Pref){
    const KEYS=['longshot3d-save-v1','longshot-tab'];
    const set=Storage.prototype.setItem;
    Storage.prototype.setItem=function(k,v){ set.call(this,k,v); if(this===localStorage&&KEYS.includes(k)) Pref.set({key:k,value:String(v)}).catch(()=>{}); };
    // on a fresh web view with a native backup, restore it and reload once
    if(!localStorage.getItem(KEYS[0])){
      Pref.get({key:KEYS[0]}).then(r=>{ if(!r||!r.value||sessionStorage.getItem('ls-restored')) return;
        return Promise.all(KEYS.map(k=>Pref.get({key:k}).then(x=>{ if(x&&x.value) set.call(localStorage,k,x.value); })))
          .then(()=>{ sessionStorage.setItem('ls-restored','1'); location.reload(); }); }).catch(()=>{});
    }
  }
})();
