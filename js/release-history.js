import { releaseNotes } from './release-notes.js';
import { readReleaseVersion, writeReleaseVersion } from './storage.js';

export function bindReleaseHistory(doc){
  const get=id=>doc.getElementById(id);
  const dialog=get('release-history'),list=get('release-list'),unread=get('release-unread');
  const latest=releaseNotes[0].version;
  get('title-version').textContent=latest;
  unread.hidden=readReleaseVersion()===latest;

  function element(tag,text){
    const node=doc.createElement(tag);
    if(text!==undefined)node.textContent=text;
    return node;
  }
  function categoryView({title,summary,items}){
    const details=element('details'),heading=element('summary'),label=element('span');
    label.append(element('strong',title),element('small',summary));
    heading.append(label,element('span',items.length+'件'));
    const notes=element('ul');
    for(const [name,body] of items){
      const item=element('li');
      item.append(element('b',name),element('p',body));
      notes.append(item);
    }
    details.append(heading,notes);
    return details;
  }

  // Build the archive only on demand. Switching versions resets the old categories.
  const panels=[];
  function select(panel){
    for(const entry of panels){
      const open=panel===entry;
      entry.button.setAttribute('aria-expanded',String(open));
      entry.group.hidden=!open;
      if(!open)for(const detail of entry.details)detail.open=false;
    }
  }
  function addRelease({version,date,categories},index){
    const time=element('time',date);
    time.dateTime=date.replaceAll('/','-');
    const label=element('strong',version);
    if(!categories.length){
      const row=element('div');
      row.className='release-initial';
      row.append(label,time);
      list.append(row);
      return;
    }
    const button=element('button'),group=element('div');
    button.type='button';
    group.id='release-groups-'+index;
    button.setAttribute('aria-controls',group.id);
    button.append(label,time);
    const entry={button,group,details:categories.map(categoryView)};
    group.append(...entry.details);
    button.onclick=()=>select(group.hidden?entry:null);
    panels.push(entry);
    const section=element('section');
    section.append(button,group);
    list.append(section);
  }
  get('title-history').onclick=()=>{
    if(!panels.length)releaseNotes.forEach(addRelease);
    select(panels[0]);
    dialog.showModal();
    list.scrollTop=0;
    if(!unread.hidden){
      unread.hidden=true;
      writeReleaseVersion(latest);
    }
  };
  get('release-close').onclick=()=>dialog.close();
  dialog.onclick=event=>{if(event.target===dialog)dialog.close();};
}
