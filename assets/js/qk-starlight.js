(()=>{
 const sky=document.querySelector('#sky17'), canvas=sky.querySelector('canvas'), ctx=canvas.getContext('2d'),
 trigger=document.querySelector('#qk17'), motion=matchMedia('(prefers-reduced-motion: reduce)');
 const pts=[[-.5,-.13],[-.29,-.31],[0,-.34],[.29,-.31],[.5,-.13],[.18,-.08],[0,.4],[-.18,-.08],[-.34,-.115],[.34,-.115],[0,-.08],[-.12,.08],[.12,.08]];
 const edges=[[0,1,2,3,4,6,0],[0,8,7,10,5,9,4],[1,7,2,5,3],[8,11,7,6,5,12,9],[11,10,12]];
 let frame,start,w,h,back,dust,count=0,timer;
 function rebuild(){
  w=sky.clientWidth;h=sky.clientHeight;
  const ratio=Math.min(devicePixelRatio||1,2);
  canvas.width=w*ratio;canvas.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);
  back=document.createElement('canvas');back.width=canvas.width;back.height=canvas.height;
  const b=back.getContext('2d');b.scale(ratio,ratio);
  let seed=526;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const colors=['#f7cac9','#91a8d0','#e8d8ff','#ffffff'];
  b.globalCompositeOperation='lighter';
  for(let i=0;i<200;i++){
   const x=rand()*w,y=h*(.84-.68*x/w+Math.sin(7*x/w)*.055+(rand()+rand()-1)*.33),r=(.035+rand()*.19)*Math.max(w,h);
   const g=b.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,colors[x<w/2?0:1]+'0c');g.addColorStop(1,'#00000000');
   b.fillStyle=g;b.fillRect(x-r,y-r,2*r,2*r);
  }
  for(let i=0;i<Math.min(8500,w*h/160);i++){
   const x=rand()*w,y=i%2?rand()*h:h*(.84-.68*x/w+(rand()+rand()-1)*.32);
   b.fillStyle=colors[i%4];b.globalAlpha=.16+rand()*.68;
   b.beginPath();b.arc(x,y,.18+rand()**4*.88,0,7);b.fill();
  }
  dust=Array.from({length:110},(_,i)=>[rand()*w,rand()*h,rand()*2+1,rand()*7,colors[i%4]]);
 }
 function star(x,y,r,c){
  const g=ctx.createRadialGradient(x,y,0,x,y,r*3);g.addColorStop(0,c+'bb');g.addColorStop(1,c+'00');
  ctx.fillStyle=g;ctx.fillRect(x-r*3,y-r*3,r*6,r*6);
  ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x,y-r*1.35);
  ctx.quadraticCurveTo(x+.1*r,y-.1*r,x+r,y);ctx.quadraticCurveTo(x+.1*r,y+.1*r,x,y+1.35*r);
  ctx.quadraticCurveTo(x-.1*r,y+.1*r,x-r,y);ctx.quadraticCurveTo(x-.1*r,y-.1*r,x,y-1.35*r);ctx.fill();
 }
 function draw(now){
  const still=motion.matches,t=still?8:(now-start)/1000;
  ctx.clearRect(0,0,w,h);ctx.drawImage(back,0,0,w,h);
  for(const [x,y,r,p,c] of dust){ctx.globalAlpha=.62+.34*Math.sin(t*1.4+p);star(x,y+5*Math.sin(p+t*.25),r,c)}
  ctx.globalAlpha=1;
  if(!still)for(let i=0;i<3;i++){
   const a=((t+i*2.7)%8)/1.55;if(a>1)continue;
   const x=w*(.95-i*.25)-a*h*.56,y=h*(a*.42+.06+i*.14),l=Math.min(w,h)*.22;
   const tail=ctx.createLinearGradient(x,y,x+l,y-l*.75);tail.addColorStop(0,'#ffffff');tail.addColorStop(1,'#f7cac900');
   ctx.globalAlpha=Math.sin(a*Math.PI);ctx.strokeStyle=tail;ctx.lineWidth=1.35;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+l,y-l*.75);ctx.stroke();star(x,y,3,'#f7cac9')
  }
  const room=Math.max(50,quote.offsetTop-20),size=Math.min(w*.67,room*.81,540),xy=pts.map(([x,y])=>[w/2+x*size,room*.5+y*size]);
  const grad=ctx.createLinearGradient(w/2-size/2,0,w/2+size/2,0);
  grad.addColorStop(0,'#f7cac9');grad.addColorStop(.5,'#fbebff');grad.addColorStop(1,'#acd5ff');
  ctx.strokeStyle=grad;ctx.lineWidth=1.15;
  edges.forEach((edge,i)=>{
   ctx.globalAlpha=.68*Math.min(1,Math.max(0,(t-.24*i)*1.3));ctx.beginPath();
   edge.forEach((id,j)=>j?ctx.lineTo(...xy[id]):ctx.moveTo(...xy[id]));ctx.stroke();
  });
  xy.forEach(([x,y],i)=>{ctx.globalAlpha=Math.min(1,Math.max(0,(t-i*.075)*3));star(x,y,(i<8?9:5)+1.4*Math.sin(t*1.6+i),x<w/2?'#f7cac9':'#91a8d0')});
  ctx.globalAlpha=1;if(!still&&sky.open)frame=requestAnimationFrame(draw);
 }
 const lines=[
  ["세상이 반대로 돌아가더라도 우린 절대 길을 잃지 않고", "Together", "Even if the world spins backwards, we’ll never lose our way.", "就算世界反向转动，我们也绝不会迷路。"],
  ["힘을 다하고 쓰러져도 포기를 모르고 날뛰는 중", "Super", "Even if I collapse from exhaustion, I won’t give up. I’ll keep charging ahead.", "即使精疲力竭，跌倒在地，也永不言弃，勇往直前。"],
  ["여기는 나침반이 없는 사하라 내가 믿는 빛 한줄기를 따라가", "Ash", "Here in the Sahara, I have no compass. I follow the one glimmer of light I trust.", "在没有指南针的撒哈拉，我循着心中认定的那一束光前行。"],
  ["기회는 한 방 남아있어", "HOME;RUN", "There’s still one more chance at the plate.", "还有一次挥棒的机会。"],
  ["나의 어두움마저 밝게 빛나고 말 테니까", "Shadow", "Even my darkness will end up shining bright.", "我相信，我的黑暗也定会熠熠生辉。"],
  ["오늘의 선택 후회 없게 이 순간에 널 믿어봐", "9-TEEN", "Trust yourself in this moment, so you can look back on today without regret.", "为了不让今天的选择留下遗憾，这一刻，请相信自己。"],
  ["1분 1초가 보석 같은 시간을 즐겨", "Shining Diamond", "Every minute, every second is a jewel. Savor them all.", "每一分、每一秒都像宝石一样珍贵，好好享受吧。"],
  ["우리 함께 빛나는 순간 수많은 내일들의 용기가 되어", "Headliner", "The moment we shine together gives me courage for countless tomorrows.", "和你一起闪耀的瞬间，成为无数明天的勇气。"],
  ["괜찮아 문제는 풀면 되죠 뭘 걱정해", "Lucky", "It’s all right. Whatever the problem, we can work it out.", "没关系，有难题就去解，怕什么呢？"],
  ["미안하지 마 걱정하지 마 무서워하지 마", "Hug", "No need to apologize, no need to worry, no need to be afraid.", "别自责，别担心，也别害怕。"],
  ["우리만은 시간에 쫓겨 잊지는 말아요 얼마나 소중한지 얼마나 고마운지", "Campfire", "In the rush of passing days, let’s remember how much this means to us, and how grateful we are.", "别让匆忙的日子，磨掉了我们对这一切的珍惜和感激。"],
  ["우린 늘 그렇듯 웃음꽃 피워요", "Smile Flower", "Let our smiles bloom as they always do.", "像往常一样，让笑容绽放吧。"],
  ["어디로 가야 할지를 몰라도 저 멀리 별이 날 이끌어", "Space", "Even when I don’t know where to go, a distant star lights my way.", "即使不知该往哪儿走，远方的星也会为我引路。"],
  ["해가 떠오를 때까지 Ah 우린 계속 타오르지", "Our Dawn Is Hotter Than Day", "We’ll burn bright till the sun comes up.", "我们会一直燃烧，直到太阳升起。"],
  ["우리는 5월에 필 꽃처럼 기다림에서 아름다움으로 피어날 거야", "April shower", "Like flowers in May, we’ll come into bloom after the long wait.", "漫长的等待过后，我们也会像五月的花一样盛开。"],
  ["괜찮을 거야 시계의 바늘처럼 다시 돌고 돌아 제자리로 오겠지", "Circles", "It’ll be all right. Like the hands of a clock, we’ll come full circle and find our place again.", "会好起来的。就像钟表的指针，兜兜转转，终会回到自己的位置。"],
  ["두려운 게 없지 Pay my day 오늘도 내일에 다 걸지", "堂吉诃德", "I fear nothing. I’ll make my days count and stake today on tomorrow.", "我无所畏惧，为我的岁月收获回报，用今天赌一个明天。"],
  ["내 맘에 그려둔 지도를 천천히 살펴서 찾아가면 되지 조금 멀면 어때", "Run to You", "I’ll follow the map I’ve drawn in my heart, taking my time. So what if it’s a little farther?", "循着心里画好的地图，慢慢找去。远一点，又有什么关系？"],
  ["넌 이미 펜을 잡고 있고 바라는 대로 널 그려내면 돼", "What's Good", "The pen is in your hand. Sketch the person you want to become.", "笔已经在你手里了，画出你想成为的样子吧。"],
  ["내가 나를 속이지 않으면 방황하거나 슬퍼하지 않아", "MY I", "As long as I’m true to myself, I won’t lose my way or lose heart.", "只要对自己诚实，我就不会迷惘，也不会难过。"],
  ["새로운 날 새로운 밤 새로운 나로 태어나 이 벽을 깨뜨려", "Fearless", "A new day, a new night, a new me breaking through this wall.", "新的一天，新的夜晚，以全新的自己打破这堵高墙。"],
  ["괜찮아 이 세상은 지금의 우리 그대로 소중하고 또 소중해서", "Kidult", "This world is all right. Just as we are, we’re so very precious.", "这世界不算太糟，此刻我们的模样，便是最为珍贵的存在。"],
  ["어쩌면 매일 똑같은 일상 같지만서도 특별해", "Beautiful", "One day may look much like the next, yet each is special.", "日子看起来每天都一样，却又各有各的特别。"],
  ["거침없이 난 걸어가지", "Just Do It", "I walk on without a moment’s hesitation.", "我会毫不犹豫地迈步向前。"],
  ["우리 잘 참아내고 있으니 좀만 더 힘내", "Lean On Me", "We’ve come this far. Let’s hold on a little longer.", "一路撑到这里，我们已经做得很好了。再坚持一会儿吧。"],
  ["태양을 향해 등지고 있던 내 그림자는 다시 빛이 돼", "HOT", "I turn toward the sun, and the shadow behind me turns to light again.", "我迎着太阳走，身后的影子再次成为了光。"],
  ["차분히 다음 악장을 연주해", "Fighting (feat. 이영지)", "Play the next movement with quiet confidence. We got plenty more pages left to play.", "从容地奏响下一个乐章，我们还有许多篇章等待谱写。"],
  ["한계를 넘어선 우리는 HIGHER 거칠은 새벽을 끝없이 달려", "HIT", "Beyond our limits, higher still, we race on through the wild dawn.", "突破极限，向更高处去。迎着破晓的风，我们一路奔跑。"],
  ["익숙함에 속아 잃지 않았으면 해", "VERY NICE", "I hope we never lose what we love by taking it for granted.", "愿我们不因习以为常而失去所珍惜的。"],
  ["우리의 새벽은 낮보다 뜨거워", "Our Dawn Is Hotter Than Day", "Our dawn is hotter than day.", "我们的凌晨比白天更加炽热。"],
  ["우리는 처음이자 마지막인 지금을 살고 있는 거야", "Fallin’ Flower", "We’re living this moment for the first and only time.", "我们存在于一生仅此一次的当下。"],
  ["어느 겨울에도 너의 봄이 될게", "All My Love", "Whatever winter brings, I’ll be your spring.", "即使在寒冬里，也要成为你的春日。"],
  ["너의 내일이 되고 싶어서 오늘을 살아왔어", "THANKS", "I wanted to be your tomorrow. That’s what carried me through today.", "因为想成为你的明天，所以活到了今天。"],
  ["", "Ash", "Metamorphosis born in fire then I fly away.", "在烈火中蜕变，然后振翅飞去。"],
  ["", "相遇的意义", "As we grow into better versions of ourselves, you’ll no longer fade like a shadow.", "成为更好的我们，你才不像影子那样透明。"],
  ["무뎌짐이 익숙한 세상에서 이제 나는 나를 찾고 싶어", "F*ck My Life", "In a world grown numb, I want to find myself again.", "在这麻木不仁的世界里，我想找到我自己。"],
  ["뭘 따라가려 해 우리 방식대로 더 더", "HOT", "Why follow in someone else’s footsteps? Let’s do this our way.", "不要去追随别人的脚步，要活出自己的样子。"],
  ["겁 없이 뛸 수 있는 건 굳게 지킬 우리의 믿음", "To you", "What gives us the courage to run through the storm is the faith we hold fast to.", "在风雨交加的岁月里，能够无所畏惧地奔跑，是因为我们坚守的信念。"],
  ["", "SOS", "We’re gonna be okay, our tomorrow is a brighter day.", "我们的明天更加光辉灿烂，我们会安然无恙。"],
  ["넘어지는 내일도 무섭지 않아 우리 함께라 눈물이 두렵지 않아", "Kidult", "I’m not afraid to stumble tomorrow. With you beside me, I’m not afraid of tears.", "就算明天跌倒也不怕，彼此相伴便不畏惧泪水。"],
  ["미래는 도망가지 않아 내가 놓기 전까지", "Super", "The future won’t slip away as long as I hold on.", "未来掌握在我手里，只要我不轻易言弃。"],
  ["운명의 태양에 내일을 걸어봐 따라오라", "HOT", "Stake tomorrow on the sun of destiny. Follow me.", "用明日赌命运的太阳，跟上我的脚步。"],
  ["난 나에게 어제 나에게 부끄러운 내일이 되고 싶지 않아", "F*ck My Life", "Tomorrow, I want to face the person I was yesterday without shame.", "我不想我的明天有愧于我，不想愧对昨天的我。"],
  ["", "Fallin’ Flower", "As flowers bloom and petals fall, wounds heal and new shoots emerge. We live this moment just once.", "花开花落的期间，伤口愈合，长出新芽，我们活在最初也是最后的现在。"],
  ["꿈은 크게 가져라. 깨져도 조각이 크다.", "Vernon · SEVENTEEN", "Dream big. Even if your dream shatters, the pieces will still be big.", "要有远大的梦想，那样即使破灭了，碎片也是大的。"]
 ];
 const quote=sky.querySelector('.caption17');
 const verse=quote.querySelector('.verse17'),source=quote.querySelector('#source17'),spark=quote.querySelector('.spark17');
 function reveal(on){
  source.hidden=!on;
  spark.setAttribute('aria-expanded',String(on));
  spark.setAttribute('aria-label',on?'收起原文与署名':'显示原文与署名');
  quote.scrollTop=on?quote.scrollHeight:0;
  if(sky.open&&motion.matches)draw(performance.now());
 }
 spark.onclick=()=>reveal(source.hidden);
 const key='qk.stars.v3.'+lines.length;
 let memory={last:-1,bag:[]};
 function readState(){
  try{
   const s=JSON.parse(localStorage.getItem(key));
   if(s&&Array.isArray(s.bag)&&new Set(s.bag).size===s.bag.length&&s.bag.every(i=>Number.isInteger(i)&&lines[i]))return s;
  }catch{}
  return memory;
 }
 function choose(){
  const state=readState();
  if(!state.bag.length){
   state.bag=lines.map((_,i)=>i);
   for(let i=state.bag.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [state.bag[i],state.bag[j]]=[state.bag[j],state.bag[i]];
   }
  }

   if(state.bag[0]===state.last&&state.bag.length>1) [state.bag[0],state.bag[1]]=[state.bag[1],state.bag[0]];
  const id=state.bag[0];
  state.last=id;
  state.bag=state.bag.filter(n=>n!==id);
  memory=state;
  try{localStorage.setItem(key,JSON.stringify(state))}catch{}
  const [ko,title,en,zh]=lines[id];
  verse.textContent='';source.textContent='';
  const artist=title.startsWith('Vernon')?'':(title==='Just Do It'||title.startsWith('Fighting')?'BSS · ':'SEVENTEEN · ');
  for(const [lang,text] of [['en',en],['zh-Hans',zh],['ko',ko],['',artist+title]]){
   if(!text)continue;
   const el=document.createElement('span');
   if(lang)el.lang=lang;
   else el.className='credit';
   el.textContent=text;
   (lang==='en'||lang==='zh-Hans'?verse:source).append(el);
  }
  reveal(false);
 }
  quote.onclick=e=>e.stopPropagation();
 function tint(){
  if(!trigger)return;
  trigger.style.setProperty('--phase',(count/13)+'turn');
 }
 function reset(){clearTimeout(timer);count=0;tint()}
 function play(){reset();if(sky.open)return;choose();sky.showModal();rebuild();start=performance.now();draw(start)}
 function resize(){if(sky.open){cancelAnimationFrame(frame);rebuild();draw(performance.now())}}
 addEventListener('resize',resize);motion.addEventListener('change',resize);
 sky.onclose=()=>{cancelAnimationFrame(frame);back=null};
 sky.onclick=()=>sky.close();
 if(trigger)trigger.onclick=()=>{clearTimeout(timer);if(++count===13)return play();tint();timer=setTimeout(reset,2000)};

})();
