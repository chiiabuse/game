// Only stable elements by id. Dialog choices are rebuilt by their own views.
const fixedElements=new Map();
export function $(id){
  const cached=fixedElements.get(id);
  if(cached)return cached;
  const element=document.getElementById(id);
  if(element)fixedElements.set(id,element);
  return element;
}
export function setText(id,text){
  const element=$(id);
  if(element.textContent!==text)element.textContent=text;
}
export function setDisabled(id,disabled){
  const element=$(id);
  if(element.disabled!==disabled)element.disabled=disabled;
}
export function setHidden(id,hidden){
  const element=$(id);
  if(element.hidden!==hidden)element.hidden=hidden;
}
