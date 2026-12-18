(function(){
  var f=document.getElementById('join_form'),err=document.getElementById('join_error');
  f.addEventListener('submit',async function(e){
    e.preventDefault();err.hidden=true;
    var n=f.querySelectorAll('fieldset').length,a=[];
    for(var i=0;i<n;i++){var c=f.querySelector('input[name="q'+i+'"]:checked');if(!c)return;a.push(c.value)}
    var b=f.querySelector('button[type=submit],input[type=submit],button:not([type])');G59L.busy(b,true);
    var r=null;try{r=await G59L.open(a.join('-'),'ryugu-join',window.RYUGU_JOIN.e)}catch(x){}
    G59L.busy(b,false);
    if(!r){err.hidden=false;f.reset();err.scrollIntoView({block:'center'});return}
    var no='0'+(Math.floor(Math.random()*9000)+1000)+'-'+(Math.floor(Math.random()*90)+10);
    try{localStorage.setItem('ryugu_member',JSON.stringify({path:r.p,no:no}))}catch(x){}
    location.href='../'+r.p+'/';
  });
})();
