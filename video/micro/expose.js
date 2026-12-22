/* Solo nella copia da filmare (render.py, build_micro_video): dà al palco gli aiuti che si aspetta in window.__ML,
   presi da core.js di questa pagina. FIG resta vuoto: le figure della pagina le porta nel palco video/micro/vmicro.js. */
window.__ML={K,renderMath,svgSel:'svg',FIG:{},
  C:{blue:BLUE,yellow:YEL,pink:PINK,green:GRN,orange:ORG,teal:TEAL,purple:PUR,red:RED,gray:GRAY,lg:'#c9c9c9',white:'#fff'},
  S:function(tag,at,par){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);if(at)for(const k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e},
  H:function(tag,at,par,html){const e=document.createElement(tag);if(at)for(const k in at){if(k==='class')e.className=at[k];else e.setAttribute(k,at[k])}if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e}};
window.renderMath=renderMath;
