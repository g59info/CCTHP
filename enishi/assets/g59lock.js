/* GΔ59「魔が差す」答え合わせ用の共通部品。答えそのものは入っていません。
   key  : Argon2id（64MB・3回）で答えから鍵を作る
   tag  : 自由入力の候補をしぼるための軽い Argon2id（64KB・1回）の先頭2文字
   open : 鍵で中身（AES-256-GCM）を開く。開けなければ null（＝不正解）
   find : 自由入力の文から、答えらしき部分を探して開く */
var G59L=(function(){
  function u8(b){return Uint8Array.from(atob(b),function(c){return c.charCodeAt(0)})}
  function key(pw,salt){return hashwasm.argon2id({password:pw,salt:'g59lock:'+salt,parallelism:1,iterations:3,memorySize:65536,hashLength:32,outputType:'binary'})}
  function tag(pw,salt){return hashwasm.argon2id({password:pw,salt:'g59tag:'+salt,parallelism:1,iterations:1,memorySize:64,hashLength:4,outputType:'hex'}).then(function(h){return h.slice(0,2)})}
  function dec(k,b64){var raw=u8(b64);return crypto.subtle.importKey('raw',k,'AES-GCM',false,['decrypt']).then(function(kk){return crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12)},kk,raw.slice(12))}).then(function(p){return JSON.parse(new TextDecoder().decode(p))})}
  async function open(pw,salt,list){
    if(typeof list==='string')list=[list];
    var k=await key(pw,salt);
    for(var i=0;i<list.length;i++){try{return await dec(k,list[i])}catch(e){}}
    return null;
  }
  async function find(t,spec,salt){
    var seen={};
    for(var j=0;j<spec.lens.length;j++){var L=spec.lens[j];
      for(var i=0;i+L<=t.length;i++){var sub=t.substr(i,L);if(seen[sub])continue;seen[sub]=1;
        if(spec.t.indexOf(await tag(sub,salt))<0)continue;
        var r=await open(sub,salt,spec.e);if(r)return{sub:sub,val:r};
      }
    }
    return null;
  }
  // 送信ボタンを「確認しています…」にする
  function busy(btn,on){if(!btn)return;if(on){btn.dataset.l=btn.dataset.l||btn.textContent||btn.value;btn.disabled=true;if(btn.tagName==='INPUT')btn.value='確認しています…';else btn.textContent='確認しています…'}else{btn.disabled=false;if(btn.tagName==='INPUT')btn.value=btn.dataset.l;else btn.textContent=btn.dataset.l}}
  return {key:key,tag:tag,open:open,find:find,busy:busy};
})();
