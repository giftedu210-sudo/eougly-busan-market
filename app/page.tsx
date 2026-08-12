"use client";

import { useEffect, useMemo, useState } from "react";

type Item = { id:number; name:string; place:string; catch:string; detail:string; price:number; left:number; total:number; icon:string; tint:string; badges:string[] };
const initial: Item[] = [
  {id:1,name:"못난이 고등어",place:"부산 기장",catch:"오늘 어획",detail:"꼬리가 살짝 휜 고등어",price:5000,left:18,total:50,icon:"🐟",tint:"mackerel",badges:["오늘 어획","소량 구매 가능"]},
  {id:2,name:"한쪽 집게 꽃게",place:"부산 영도",catch:"오늘 어획",detail:"집게 크기가 다른 꽃게",price:12000,left:7,total:30,icon:"🦀",tint:"crab",badges:["마감 임박"]},
  {id:3,name:"통통한 오징어",place:"자갈치",catch:"어제 어획",detail:"크기는 작아도 탱글탱글",price:9000,left:24,total:40,icon:"🦑",tint:"squid",badges:["경매"]},
  {id:4,name:"못생겨도 달콤한 문어",place:"부산 기장",catch:"오늘 어획",detail:"다리가 짧은 자연산 문어",price:18000,left:0,total:25,icon:"🐙",tint:"octopus",badges:["구조 완료"]},
  {id:5,name:"은빛 갈치",place:"해운대",catch:"오늘 어획",detail:"등지느러미가 살짝 손상",price:14500,left:12,total:20,icon:"🐠",tint:"fish",badges:["오늘 어획"]},
  {id:6,name:"바다향 멸치",place:"부산진구",catch:"오늘 어획",detail:"크기가 제각각인 멸치",price:6500,left:32,total:60,icon:"🐟",tint:"anchovy",badges:["소량 구매 가능"]}
];

function FishLogo(){return <div className="brand"><span className="fish-mark" aria-hidden="true"><i/><b/></span><div><strong>어(물고기)글리 마켓</strong><small>부산 바다의 못난이 수산물을 다시 가치 있게</small></div></div>}
function Badge({children}:{children:string}) { return <span className={children === "마감 임박" ? "badge urgent" : "badge"}>{children}</span> }

export default function Home() {
 const [items,setItems]=useState<Item[]>(initial); const [area,setArea]=useState("부산 전체"); const [notice,setNotice]=useState(""); const [tab,setTab]=useState("홈");
 useEffect(()=>{const saved=localStorage.getItem("eougly-stock"); if(saved) setItems(JSON.parse(saved));},[]);
 useEffect(()=>{localStorage.setItem("eougly-stock",JSON.stringify(items));},[items]);
 const active=useMemo(()=>area==="부산 전체"?items:items.filter(x=>x.place.includes(area)),[items,area]);
 const rescued=items.reduce((a,x)=>a+(x.total-x.left),0); const buy=(id:number)=>{setItems(xs=>xs.map(x=>x.id===id&&x.left>0?{...x,left:x.left-1}:x));setNotice("1kg을 구조 바구니에 담았어요. 바다에 한 걸음 더 가까워졌습니다!"); setTimeout(()=>setNotice(""),3200)};
 return <main>
  <header><div className="nav-wrap"><FishLogo/><nav>{["홈","경매","바다마을","등록하기","MY"].map(x=><button key={x} className={tab===x?"selected":""} onClick={()=>setTab(x)}>{x}</button>)}</nav><button className="cart" onClick={()=>setNotice("구조 바구니를 준비 중이에요.")}>🧺 구조 바구니</button></div></header>
  {notice&&<div className="toast">🌊 {notice}</div>}
  <section className="hero"><div className="hero-inner"><div className="eyebrow">BUSAN SEA RESCUE MARKET <span>●</span> 부산 지역 거래</div><h1>부산 바다의 못난이<br/><em>수산물을 구조하세요.</em></h1><p>크기와 모양이 달라도 맛과 가치는 그대로입니다.<br/>어민의 정성을 식탁까지, 더 건강한 바다를 함께 만들어요.</p><div className="hero-actions"><button className="primary" onClick={()=>document.getElementById("market")?.scrollIntoView({behavior:"smooth"})}>오늘의 구조 물량 보기 →</button><button className="ghost">🎣 어민으로 참여하기</button></div><div className="hero-stats"><span>🌊 <b>128kg</b><small>오늘 구조된 수산물</small></span><span>🐟 <b>{items.filter(x=>x.left>0).length * 4}건</b><small>현재 판매 중</small></span><span>📍 <b>부산</b><small>지역 거래</small></span></div></div><div className="harbor" aria-hidden="true"><div className="sun"/><div className="boat">⚓</div><div className="big-fish">🐟</div><div className="waves"/></div></section>
  <section className="strip"><span>📍 지금 여기, 부산 바다</span><div>{["기장","영도","자갈치","해운대","부산진구"].map(x=><button key={x} onClick={()=>setArea(x)}>{x}</button>)}</div><button onClick={()=>setArea("부산 전체")}>전체 보기 →</button></section>
  <section className="market container" id="market"><div className="section-head"><div><span className="kicker">FRESH FROM BUSAN</span><h2>오늘의 구조 물량</h2><p>버려질 뻔한 부산 바다의 신선함을 만나보세요.</p></div><label className="area-select">📍 <select value={area} onChange={e=>setArea(e.target.value)}><option>부산 전체</option><option>기장</option><option>영도</option><option>자갈치</option><option>해운대</option><option>부산진구</option></select></label></div><div className="grid">{active.map(item=>{const done=item.left===0,progress=Math.round((1-item.left/item.total)*100);return <article className={'card '+(done?'done':'')} key={item.id}><div className={'sea-image '+item.tint}><span>{item.icon}</span><div className="image-wave"/>{done&&<div className="rescue-overlay"><b>🌊 구조 완료</b><small>{item.total}kg이 새로운 주인을 찾았습니다.</small></div>}</div><div className="card-body"><div className="badges">{item.badges.map(b=><Badge key={b}>{b}</Badge>)}</div><h3>{item.name}</h3><p className="location">📍 {item.place} <i>·</i> 🎣 {item.catch}</p><p className="detail">{item.detail}</p><div className="price"><b>{item.price.toLocaleString()}원</b><span>/ kg</span></div><div className="stock"><span>남은 물량 <b>{item.left}kg</b> / {item.total}kg</span><b>{progress}% 구조</b></div><div className="progress"><i style={{width:progress+'%'}}/></div>{!done?<button className="rescue-btn" onClick={()=>buy(item.id)}>1kg 구조하기 <span>→</span></button>:<button className="complete-btn">🌊 구조 완료</button>}</div></article>})}</div></section>
  <section className="impact"><div className="container impact-inner"><div><span className="kicker light">OUR BLUE IMPACT</span><h2>못난이가 바꾼<br/>부산 바다의 오늘</h2></div><div className="impact-stat"><b>{rescued.toFixed(1)}kg</b><span>함께 구조한 수산물</span></div><div className="impact-stat"><b>1,850P</b><span>회원들의 구조점수</span></div><div className="sea-score"><span>🌊</span><b>바다지수 68</b><i><em/></i></div></div></section>
  <section className="community container"><div className="section-head"><div><span className="kicker">BUSAN SEA COMMUNITY</span><h2>바다마을</h2><p>부산 사람들과 오늘의 바다 이야기를 나눠요.</p></div><button className="outline">바다마을 둘러보기 →</button></div><div className="posts">{[["🎣 오늘의 어획","기장 앞바다 고등어가 정말 통통해요!","부산 기장"],["🍳 레시피","작은 오징어로 만든 10분 버터구이","부산 영도"],["🌊 부산바다","자갈치 새벽 경매, 같이 가실 분?","자갈치"]].map(([cat,title,place])=><article key={title}><span>{cat}</span><h3>{title}</h3><p>📍 {place} · 댓글 12</p></article>)}</div></section>
  <footer><FishLogo/><span>© 2026 어(물고기)글리 마켓 · 부산의 바다에서 식탁까지</span></footer>
 </main>
}
