(function(){
  var m=null;try{m=JSON.parse(localStorage.getItem('ryugu_member')||'null')}catch(e){}
  if(!m){document.getElementById('member_gate').hidden=false;
    Array.prototype.forEach.call(document.querySelectorAll('#main_col > *:not(#member_gate)'),function(x){x.style.display='none'});return}
  var no=document.getElementById('member_no');if(no)no.textContent=m.no;
})();
