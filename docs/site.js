// Shared behaviour for the public pages: opening film, people dialog, inquiry form.
{
const en=document.documentElement.lang==='en',$=i=>document.getElementById(i),t=(k,e)=>en?e:k;
const f=$('film');
if(f){const pb=$('fplay'),sb=$('fsound'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const draw=()=>{pb.textContent=f.paused?t('재생','Play'):t('정지','Pause');sb.textContent=f.muted?t('소리 켜기','Sound on'):t('소리 끄기','Sound off')};
 pb.onclick=()=>f.paused?f.play().catch(draw):f.pause();
 sb.onclick=()=>{f.muted=!f.muted;if(!f.muted)f.play().catch(draw);draw()};
 for(const e of['play','pause','volumechange'])f.addEventListener(e,draw);
 if(still)f.pause();else f.play().catch(draw);draw()}
// Mail and phone icons also show the address as text, for browsers with no app to open.
document.querySelectorAll('[data-icons]').forEach(e=>e.onclick=v=>{const a=v.target.closest('a');if(a)e.nextElementSibling.textContent=/^(mailto|tel):/.test(a.href)?(a.href.startsWith('mailto')?a.href.slice(7):'+82 10-7226-4734'):''});
const pop=$('pop');
if(pop){$('ppl').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('pd').replaceChildren(document.querySelector(`template[data-i="${b.dataset.i}"]`).content.cloneNode(true));pop.showModal();$('pd').scrollTop=0};
 $('px').onclick=()=>pop.close();pop.onclick=e=>{if(e.target===pop)pop.close()}}
const form=$('form');
if(form){const msg=()=>[[t('이름','Name'),'fn'],[t('전화번호','Phone'),'fp'],[t('이메일','Email'),'fe'],[t('내용','Details'),'fd']].map(([k,i])=>k+': '+$(i).value).join('\n');
 form.onsubmit=e=>{e.preventDefault();$('done').hidden=false;const a=document.createElement('a');a.href=`mailto:bermuda2022@naver.com?subject=${encodeURIComponent('[BDC] '+$('fn').value)}&body=${encodeURIComponent(msg())}`;a.click()};
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(msg());$('copy').textContent=t('복사했습니다','Copied')}catch{$('copy').textContent=t('복사하지 못했습니다','Could not copy')}}}
}
