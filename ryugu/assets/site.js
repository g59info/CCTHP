(function(){
  var base=(document.currentScript&&document.currentScript.src||'').replace(/assets\/site\.js.*$/,'');
  // 注意事項
  var KEY='ryugu_notice_ok',el=document.getElementById('notice'),ok=false;
  try{ok=localStorage.getItem(KEY)==='1'}catch(e){}
  // オープニング（セッションで1回だけ）
  var op=document.getElementById('opening'),opShow=op&&!document.documentElement.classList.contains('op-skip');
  if(opShow){try{sessionStorage.setItem('ryugu_op','1')}catch(e){}setTimeout(function(){op.remove()},2900)}else if(op){op.remove()}
  if(el&&!ok){setTimeout(function(){el.hidden=false;document.body.classList.add('lock')},opShow?2300:0);
    var cb=document.getElementById('notice-cb'),go=document.getElementById('notice-go');
    cb.addEventListener('change',function(){go.disabled=!cb.checked});
    go.addEventListener('click',function(){try{localStorage.setItem(KEY,'1')}catch(e){}el.hidden=true;document.body.classList.remove('lock')});
    document.getElementById('notice-back').addEventListener('click',function(){if(history.length>1)history.back();else location.href='https://tokyokasou.jp/'});}
  // 会員ページへのリンク
  var m=null;try{m=JSON.parse(localStorage.getItem('ryugu_member')||'null')}catch(e){}
  var ml=document.getElementById('member_link');
  if(m&&m.path&&ml){ml.hidden=false;ml.querySelector('a').href=base+m.path+'/'}
  // スマホのメニュー
  var mb=document.getElementById('menu_btn'),gm=document.getElementById('global_menu');
  if(mb&&gm)mb.addEventListener('click',function(){var o=gm.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false')});
  var rt=document.getElementById('return_top');
  if(rt)rt.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})});
})();
