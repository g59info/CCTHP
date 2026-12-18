(function(){
  var D=window.CHAT_DATA,log=document.getElementById('log'),typing=document.getElementById('typing'),
      box=document.getElementById('choices'),form=document.getElementById('f'),inp=document.getElementById('q'),cancel=document.getElementById('cancel');
  var KEY='virtuoso_chat_step',mode=null,busy=false;
  function getStep(){try{return parseInt(localStorage.getItem(KEY)||'1',10)||1}catch(e){return 1}}
  function setStep(n){try{localStorage.setItem(KEY,String(n))}catch(e){}}
  function norm(s){
    s=s.normalize('NFKC').replace(/[\s・、。,\.!！\?？「」『』"'（）\(\)【】\-ー〜~／\/]/g,'');
    s=s.replace(/[ぁ-ゖ]/g,function(c){return String.fromCharCode(c.charCodeAt(0)+0x60)});
    return s.toLowerCase();
  }
  // 答え合わせは assets/g59lock.js（Argon2id）。2問目以降の会話は正解の中身に入っていて、正解した人の端末に保存する
  var NK='virtuoso_chat_nodes';
  function extra(){try{return JSON.parse(localStorage.getItem(NK)||'{}')}catch(e){return{}}}
  function keep(ns){if(!ns)return;var x=extra();for(var k in ns)x[k]=ns[k];try{localStorage.setItem(NK,JSON.stringify(x))}catch(e){}}
  function N(id){return D.nodes[id]||extra()[id]}
  function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML}
  var head=document.getElementById('chead'),cname=document.getElementById('cname'),cstat=document.getElementById('cstat');
  function live(on){if(!head)return;head.classList.toggle('live',on);cname.textContent=on?'C（運営者）':'C bot（自動応答）';cstat.textContent=on?'オンライン':'24時間受付'}
  function sys(t,cls){var w=document.createElement('div');w.className='sys'+(cls?' '+cls:'');w.innerHTML='<span>'+esc(t)+'</span>';log.appendChild(w);log.scrollTop=log.scrollHeight}
  // 行の先頭 "@C:" = C本人 / "@sys:" = システム表示 / "@in" = Cが入室 / "@out" = Cが退室 / それ以外 = bot
  function parse(m){
    if(typeof m!=='string')return{who:m.who||'bot',m:m};
    if(m==='@in')return{who:'in'};if(m==='@out')return{who:'out'};
    if(m.indexOf('@C:')===0)return{who:'c',m:m.slice(3)};
    if(m.indexOf('@sys:')===0)return{who:'sys',m:m.slice(5)};
    return{who:'bot',m:m};
  }
  function add(who,m){
    var w=document.createElement('div');w.className='msg '+who;
    if(who!=='me'){var ic=document.createElement('div');ic.className='ic';w.appendChild(ic)}
    var b=document.createElement('div');b.className='bub';
    var nm=who==='c'?'C':who==='bot'?'C bot':'';
    var h=nm?'<span class="who">'+nm+'</span>':'';
    if(typeof m==='string'){b.innerHTML=h+esc(m)}else{b.innerHTML=h+esc(m.text||'');if(m.img){var im=document.createElement('img');im.src=m.img;im.alt='';b.appendChild(im)}}
    w.appendChild(b);log.appendChild(w);log.scrollTop=log.scrollHeight;
  }
  function say(lines,done){
    var i=0;busy=true;box.innerHTML='';
    (function next(){
      if(i>=lines.length){typing.textContent='';busy=false;if(done)done();return}
      var x=parse(lines[i++]);
      if(x.who==='in'){typing.textContent='';setTimeout(function(){sys('Cさんが入室しました','in');live(true);next()},900);return}
      if(x.who==='out'){typing.textContent='';setTimeout(function(){sys('Cさんが退室しました');live(false);next()},900);return}
      if(x.who==='sys'){typing.textContent='';setTimeout(function(){sys(x.m);next()},500);return}
      typing.textContent=x.who==='c'?'Cが入力中…':'C botが応答中…';
      setTimeout(function(){add(x.who,x.m);next()},x.who==='c'?(900+Math.random()*700):(450+Math.random()*250));
    })();
  }
  function showChoices(list){
    box.innerHTML='';form.hidden=true;mode=null;
    list.forEach(function(c){
      var b=document.createElement(c.link?'a':'button');b.className='choice';b.textContent=c.label;
      if(c.link){b.href=c.link;if(/^https?:/.test(c.link)){b.target='_blank';b.rel='noopener'}b.addEventListener('click',function(){add('me',c.label)})}
      else{b.type='button';b.addEventListener('click',function(){if(busy)return;add('me',c.label);
        if(c.go)node(c.go);else openInput(c.input)})}
      box.appendChild(b);
    });
  }
  function node(id){var n=N(id);if(!n){setStep(1);n=D.nodes['S1-START']}say(n.say,function(){showChoices(n.choices)})}
  function openInput(id){
    var a=D.inputs[id];mode=id;box.innerHTML='';form.hidden=false;inp.placeholder=a.placeholder;inp.value='';inp.focus();
  }
  cancel.addEventListener('click',function(){var a=D.inputs[mode];form.hidden=true;node(a.back)});
  form.addEventListener('submit',function(e){
    e.preventDefault();var v=inp.value.trim();if(!v||busy||!mode)return;
    var id=mode,a=D.inputs[id];inp.value='';add('me',v);form.hidden=true;busy=true;
    var t=norm(v).slice(0,160),p;typing.textContent='照合しています…';
    if(id==='A1'){
      p=G59L.find(t,D.a1,'vchat-a1').then(function(m){return m?m.val:null});
    }else{
      p=Promise.all([G59L.find(t,D.spell,'vchat-spell'),G59L.find(t,D.sign,'vchat-sign')]).then(function(r){
        var s=r[0],g=r[1];
        if(s&&g)return G59L.open(s.sub+'|'+g.sub,'vchat-key2',D.c2);
        if(g)return{say:a.only_sign,back:true};
        return G59L.find(t,D.rev,'vchat-rev').then(function(rv){
          if(rv)return{say:[(s?'呪文のような言葉を受け付けました。':'ありがとう。'),'看板の字、右から読んでいませんか？　古い看板は、右から左へ書かれていることがあります。'],back:true};
          if(s)return G59L.find(t,D.hint,'vchat-hint').then(function(h){return{say:h?['呪文のような言葉を受け付けました。','看板の文字は、書いてあるとおり全部送ってください。一部だけだと照合できません。']:a.only_spell,back:true}});
          return null;});});
    }
    p.then(function(res){
      busy=false;
      if(!res){say(a.wrong,function(){showChoices(N(a.back).choices)});return}
      if(res.back){say(res.say,function(){showChoices(N(a.back).choices)});return}
      keep(res.nodes);if(res.next&&res.next>getStep())setStep(res.next);
      say(res.say,function(){showChoices(res.choices)});
    }).catch(function(){busy=false;say(['通信エラーが発生しました。もう一度送信してください。'],function(){openInput(id)})});
  });
  document.getElementById('reset').addEventListener('click',function(e){
    e.preventDefault();if(busy)return;if(!confirmReset())return;setStep(1);log.innerHTML='';live(false);node('S1-START');
  });
  function confirmReset(){var r=document.getElementById('reset');if(r.dataset.armed){delete r.dataset.armed;r.textContent='会話を最初からやり直す';return true}
    r.dataset.armed='1';r.textContent='もう一度押すと、最初からやり直します';setTimeout(function(){delete r.dataset.armed;r.textContent='会話を最初からやり直す'},4000);return false}
  var s=getStep();node(s>=3?'S3-START':s===2?'S2-START':'S1-START');
})();
