(function(){
  var KEY='virtuoso_notice_ok',el=document.getElementById('notice');if(!el)return;
  var ok=false;try{ok=localStorage.getItem(KEY)==='1'}catch(e){}
  if(ok)return;
  el.hidden=false;document.body.classList.add('lock');
  var cb=document.getElementById('notice-cb'),go=document.getElementById('notice-go'),back=document.getElementById('notice-back');
  cb.addEventListener('change',function(){go.disabled=!cb.checked});
  go.addEventListener('click',function(){try{localStorage.setItem(KEY,'1')}catch(e){}el.hidden=true;document.body.classList.remove('lock')});
  back.addEventListener('click',function(){if(history.length>1)history.back();else location.href='https://tokyokasou.jp/'});
  go.focus&&cb.focus();
})();
