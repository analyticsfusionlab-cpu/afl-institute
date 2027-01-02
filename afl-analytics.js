/* AFL Institute – consent-first GA4, no form values, no click URLs or search text. */
(function(){
  'use strict';
  var ID='G-L6KFZVDVX5', KEY='afl_analytics_consent_v1', active=false, loaded=false;
  var disableKey='ga-disable-'+ID; window[disableKey]=true;
  var decision=null;
  try{decision=localStorage.getItem(KEY);}catch(_){}
  function save(value){decision=value;try{localStorage.setItem(KEY,value);}catch(_){}}
  function cleanPage(){
    var canonical=document.querySelector('link[rel="canonical"]');
    try{var url=new URL(canonical?canonical.href:location.href);return location.origin+url.pathname;}catch(_){return location.origin+location.pathname;}
  }
  var pageLocation=cleanPage();
  function referrerOrigin(){try{return document.referrer?new URL(document.referrer).origin:'';}catch(_){return '';}}
  function tag(){window.dataLayer.push(arguments);}
  function start(){
    if(active)return;active=true;window[disableKey]=false;
    if(!loaded){
      loaded=true;window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||tag;
      var g=window.gtag;
      g('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      g('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      g('js',new Date());
      g('config',ID,{send_page_view:false,page_location:pageLocation,page_referrer:referrerOrigin(),page_title:document.title,allow_google_signals:false,allow_ad_personalization_signals:false});
      var s=document.createElement('script');s.async=true;s.referrerPolicy='no-referrer';s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
    } else {window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});}
    emit('page_view');
  }
  function stop(){
    active=false;window[disableKey]=true;
    if(loaded&&typeof window.gtag==='function'){window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});}
    document.cookie.split(';').forEach(function(c){var name=c.split('=')[0].trim();if(/^_ga(?:_|$)/.test(name)){document.cookie=name+'=; Max-Age=0; path=/; SameSite=Lax';document.cookie=name+'=; Max-Age=0; path=/; domain=.aflinstitute.in; SameSite=Lax';}});
  }
  function emit(name,kind){
    if(!active||typeof window.gtag!=='function')return;
    var params={page_location:pageLocation,page_referrer:referrerOrigin(),page_title:document.title,send_to:ID};
    if(kind)params.action_type=kind;
    window.gtag('event',name,params);
  }
  function init(){
    var style=document.createElement('style');style.textContent='#afl-consent-box{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:2147483000;width:min(520px,calc(100% - 32px));box-sizing:border-box;padding:16px 18px;background:#fff;color:#172235;border:1px solid #c9d5e7;border-radius:12px;box-shadow:0 5px 28px #14213633;font:15px/1.45 Calibri,Arial,sans-serif}#afl-consent-box p{margin:6px 0 12px;color:#334155;font:inherit}#afl-consent-box strong{display:block;color:#45338e;font-size:18px}#afl-consent-box .afl-consent-actions{display:flex;gap:8px;flex-wrap:wrap}#afl-consent-box button,#afl-analytics-settings{cursor:pointer;font:inherit;padding:9px 13px;border-radius:6px;border:1px solid #45338e;background:white;color:#45338e}#afl-consent-box button:first-child{background:#45338e;color:#fff}#afl-consent-box[hidden]{display:none!important}#afl-analytics-settings{margin:8px auto;display:block;font-size:13px}';document.head.appendChild(style);
    var box=document.createElement('section');box.id='afl-consent-box';box.hidden=true;box.setAttribute('aria-label','Analytics preferences');
    box.innerHTML='<strong>Website analytics preference</strong><p>Allow optional Google Analytics to help AFL improve its website. Your enquiry details are not sent to Analytics. You can use all website features without accepting analytics.</p><div class="afl-consent-actions"><button type="button" id="afl-consent-yes">Allow analytics</button><button type="button" id="afl-consent-no">No thanks</button></div>';
    document.body.appendChild(box);
    var settings=document.createElement('button');settings.id='afl-analytics-settings';settings.type='button';settings.textContent='Analytics preferences';settings.addEventListener('click',function(){box.hidden=false;document.getElementById('afl-consent-yes').focus();});
    var footer=document.querySelector('footer')||document.querySelector('#contact-footer')||document.body;footer.appendChild(settings);
    document.getElementById('afl-consent-yes').addEventListener('click',function(){save('yes');box.hidden=true;start();});
    document.getElementById('afl-consent-no').addEventListener('click',function(){save('no');box.hidden=true;stop();});
    if(decision==='yes')start();else if(decision!=='no')box.hidden=false;
    window.addEventListener('storage',function(e){if(e.key===KEY){decision=e.newValue;if(decision==='yes'){box.hidden=true;start();}else{stop();box.hidden=decision==='no';}}});
    document.addEventListener('click',function(e){
      if(!active||!(e.target instanceof Element))return;
      var a=e.target.closest('a[href]');var b=e.target.closest('button,[role="button"],a');
      if(a){
        var raw=a.getAttribute('href')||'';
        if(/^tel:/i.test(raw)){emit('phone_click');return;}
        try{var u=new URL(raw,location.href);if(/^(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|whatsapp\.com)$/i.test(u.hostname)){emit('whatsapp_click');return;}
          if(u.origin===location.origin&&/(?:-course-vadodara\.html|\/cyber-security-course-vadodara\/|\/it-internship-vadodara\.html)$/.test(u.pathname)){emit('course_link_click');return;}
        }catch(_){}
      }
      if(b){var title=(b.textContent||'')+' '+(b.getAttribute('aria-label')||'');
        if(/book\s+(?:a\s+)?(?:free\s+)?demo/i.test(title))emit('demo_click');
        else if(/counsell?ing|career guidance/i.test(title))emit('counselling_click');
      }
    },true);
    // Capture only intentional valid form submissions, never collect input values.
    document.addEventListener('submit',function(e){
      if(!active)return;var f=e.target;
      if(!f||!f.id)return;
      if(f.id==='footer-brochure-form'||f.id==='career-kit-form')emit('brochure_request',f.id==='footer-brochure-form'?'footer':'career_kit');
      else if(f.id==='enquiry-form'||f.id==='p-enquiry'||f.classList.contains('p-form'))emit('enquiry_form_submit',f.id==='enquiry-form'?'counselling':'page_enquiry');
    },true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
