/* Figure del palco che non esistono nella pagina: titolo, righe di testo, schede, formule costruite a pezzi. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{ease,lerp}=V;
const st=document.createElement('style');st.textContent=`
#V .vt{display:flex;flex-direction:column;align-items:center;gap:16px;width:100%;text-align:center;font-family:Figtree,sans-serif}
#V .vt>*{will-change:opacity}
#V .vt .kick{font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:#58c4dd;font-weight:500}
#V .vt .big{font-size:33px;line-height:1.22;font-weight:300;color:#fff;max-width:800px}
#V .vt .mid{font-size:24px;line-height:1.35;font-weight:350;color:#fff;max-width:780px}
#V .vt .q{font-family:'Source Serif 4',Georgia,serif;font-style:italic;font-size:26px;line-height:1.42;color:#fff;max-width:760px}
#V .vt .p{font-size:19px;line-height:1.5;color:#c9c9c9;max-width:740px}
#V .vt em,#V .vc em{font-style:normal;color:#ffff00}
#V .vt .bl{color:#58c4dd}#V .vt .gr{color:#83c167}#V .vt .or{color:#ff862f}#V .vt .pk{color:#dc75cd}#V .vt .pu{color:#caa3e8}#V .vt .rd{color:#fc6255}
#V .vttl{display:flex;flex-direction:column;align-items:center;gap:20px;text-align:center;font-family:Figtree,sans-serif;position:relative;padding:40px 0}
#V .vttl .n{font-size:15px;letter-spacing:.22em;text-transform:uppercase;color:#58c4dd;font-weight:500}
#V .vttl .t{font-size:46px;line-height:1.14;font-weight:300;color:#fff;max-width:820px}
#V .vttl .s{font-family:'Source Serif 4',Georgia,serif;font-size:20px;line-height:1.45;color:#9aa0a8;max-width:640px}
#V .vttl .bar{height:3px;width:120px;background:#ffff00;border-radius:2px;transform-origin:50% 50%}
#V .vc{display:grid;gap:16px;width:100%;font-family:Figtree,sans-serif;align-items:stretch}
#V .vc .cd{border:1px solid #333;border-radius:14px;padding:18px 18px 16px;text-align:left;background:#0b0d10;display:flex;flex-direction:column;gap:8px;min-width:0}
#V .vc .cd .k{font-size:12.5px;letter-spacing:.13em;text-transform:uppercase;font-weight:600}
#V .vc .cd .h{font-size:21px;line-height:1.25;color:#fff;font-weight:400}
#V .vc .cd .d{font-size:16px;line-height:1.42;color:#b9bec6}
#V .vc .cd .d b{color:#fff;font-weight:500}
#V .vf{display:flex;flex-direction:column;align-items:center;gap:22px;width:100%;font-family:Figtree,sans-serif}
#V .vf .fx{font-size:34px;padding:8px 0;overflow:visible;line-height:1.3}
#V .vf .fx .fp{transition:none!important;border-radius:6px}
#V .vf .nt{font-size:19px;line-height:1.45;color:#c9c9c9;text-align:center;max-width:780px;min-height:1.45em}
#V .vf .nt b{color:#fff;font-weight:500}
#V .vf .hd0{font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:#58c4dd;font-weight:500}
`;document.head.appendChild(st);
const show=(e,a)=>{e.style.opacity=a;e.style.transform=a>=1?'':'translateY('+((1-a)*10).toFixed(2)+'px)'};

/* titolo della lezione */
V.FIG.title=function(sg,o){const w=H('div',{class:'vttl'},sg),n=H('div',{class:'n'},w,o.kick),t=H('div',{class:'t'},w,o.title),b=H('div',{class:'bar'},w),s=H('div',{class:'s'},w,o.sub||'');
  const set=u=>{show(n,ease(u/.25));show(t,ease((u-.12)/.3));b.style.transform='scaleX('+ease((u-.3)/.3)+')';show(s,ease((u-.45)/.3))};set(0);return {set}};

/* righe di testo che compaiono una alla volta: lines=[[classe,html],...] */
V.FIG.text=function(sg,o){const w=H('div',{class:'vt'},sg);if(o.gap)w.style.gap=o.gap+'px';if(o.align)w.style.alignItems=o.align,w.style.textAlign=o.align==='flex-start'?'left':'center';
  const els=o.lines.map(l=>{const e=H('div',{class:l[0]},w,l[1]);show(e,l[2]?1:0);return e});
  return {line:(a,i)=>show(els[i],a),dim:(a,i)=>{els[i].style.opacity=a},els}};

/* schede affiancate: items=[{k,h,d,c}] */
V.FIG.cards=function(sg,o){const w=H('div',{class:'vc'},sg);w.style.gridTemplateColumns='repeat('+(o.cols||o.items.length)+',1fr)';
  const cs=o.items.map(it=>{const c=H('div',{class:'cd'},w);c.style.borderTop='3px solid '+(it.c||'#58c4dd');
    const k=it.k?H('div',{class:'k'},c,it.k):null;if(k)k.style.color=it.c||'#58c4dd';const h=H('div',{class:'h'},c,it.h),d=it.d?H('div',{class:'d'},c,it.d):null;
    show(c,0);if(d&&o.late)d.style.opacity=0;return {c,d}});
  let head=null;if(o.head){head=H('div',{class:'vt'},null);head.innerHTML='<div class="'+(o.headCls||'mid')+'">'+o.head+'</div>';sg.insertBefore(head,w);head.style.marginBottom='10px';show(head,o.headOn?1:0)}
  return {card:(a,i)=>show(cs[i].c,a),detail:(a,i)=>{if(cs[i].d)cs[i].d.style.opacity=a},head:a=>head&&show(head,a),
    focus:(a,i)=>cs.forEach((x,j)=>{x.c.style.opacity=j===i?1:lerp(1,.28,a)}),cs}};

/* formula costruita a pezzi: tex con ⟦k|...⟧ come nelle formule costruttive della pagina; notes=[html,...] */
V.FIG.formula=function(sg,o){const w=H('div',{class:'vf'},sg);if(o.head)H('div',{class:'hd0'},w,o.head);
  const tex=o.tex.replace(/⟦(\d+)\|([^⟧]*)⟧/g,(m,k,t)=>`\\htmlClass{fp fp${k}}{${t}}`),box=H('div',{class:'fx'},w,K('\\displaystyle '+tex));if(o.size)box.style.fontSize=o.size+'px';
  const ids=[...new Set([...o.tex.matchAll(/⟦(\d+)\|/g)].map(m=>+m[1]))],els={};ids.forEach(k=>{els[k]=[...box.querySelectorAll('.fp'+k)];els[k].forEach(e=>e.style.opacity=0)});
  const nt=(o.notes||[]).map(h=>{const e=H('div',{class:'nt'},w,h);e.style.opacity=0;return e});
  /* le note stanno una sopra l'altra nello stesso posto: se ne vede una alla volta */
  if(nt.length>1&&!o.list){const g=H('div',null,w);g.style.cssText='display:grid;width:100%;justify-items:center';nt.forEach(e=>{e.style.gridArea='1/1';g.appendChild(e)})}
  return {piece:(a,k)=>els[k].forEach(e=>{e.style.opacity=a}),
    glow:(a,k)=>els[k].forEach(e=>{e.style.background=a>0?'rgba(255,255,255,'+(.14*a).toFixed(3)+')':'';e.style.boxShadow=a>0?'0 0 0 6px rgba(255,255,255,'+(.14*a).toFixed(3)+')':''}),
    note:(a,i)=>nt.forEach((e,j)=>{if(j===i)e.style.opacity=a;else if(a>0&&!o.list)e.style.opacity=Math.min(+e.style.opacity,1-a)}),els,nt}};
})();
