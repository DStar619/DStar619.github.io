'use strict';
let lang=0;const list=document.querySelector('#project-list');
function el(tag,cls,value){const x=document.createElement(tag);if(cls)x.className=cls;if(value!==undefined)x.textContent=value;return x;}
function render(){document.documentElement.lang=lang?'en':'zh-Hant';document.querySelectorAll('[data-zh]').forEach(x=>x.textContent=lang?x.dataset.en:x.dataset.zh);document.querySelector('#language').textContent=lang?'中文':'EN';list.replaceChildren();for(const p of window.PORTFOLIO_PROJECTS){const article=el('article','project'),content=el('div','project-content');content.append(el('div','status',p.status[lang]),el('h3','',p.title),el('p','',p.description[lang]));const tags=el('div','tags');p.tags.forEach(t=>tags.append(el('span','',t)));content.append(tags);article.append(content);list.append(article);}}
document.querySelector('#language').addEventListener('click',()=>{lang=1-lang;render()});render();
