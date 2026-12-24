(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Toolkit=api;})(typeof globalThis==='object'?globalThis:this,function(){
  'use strict';
  function nonnegative(v,name){if(v===''||v===null||typeof v==='boolean'||!Number.isFinite(Number(v))||Number(v)<0)throw new RangeError(name);return Number(v)}
  function credits({scenes,attempts,perAttempt,planCredits,planPrice,budget}){
    const n=nonnegative(scenes,'scenes'), a=nonnegative(attempts,'attempts'), c=nonnegative(perAttempt,'perAttempt'), total=n*a*c,p=nonnegative(planCredits,'planCredits'), price=nonnegative(planPrice,'planPrice'), b=nonnegative(budget,'budget');
    if(!Number.isInteger(n)||!Number.isInteger(a)||p===0)throw new RangeError('integerOrPlan');
    return {total,cost:total/p*price,remaining:b-total,share:total/p*100};
  }
  function metrics({views,engaged,likes,comments,shares,avgSeconds,duration,shown,viewed}){
    const v=nonnegative(views,'views'), e=engaged===''?null:nonnegative(engaged,'engaged'), l=nonnegative(likes,'likes'), c=nonnegative(comments,'comments'), s=nonnegative(shares,'shares'), avg=nonnegative(avgSeconds,'avgSeconds'), d=nonnegative(duration,'duration'), sh=shown===''?null:nonnegative(shown,'shown'), vw=viewed===''?null:nonnegative(viewed,'viewed');
    if(d===0||(sh!==null&&vw!==null&&vw>sh))throw new RangeError('durationOrFeed');
    return {engagement:v?(l+c+s)/v*100:null,retention:avg/d*100,engagedRate:v&&e!==null?e/v*100:null,viewRate:sh&&vw!==null?vw/sh*100:null};
  }
  function summarize(scenes){return scenes.reduce((a,s)=>({seconds:a.seconds+nonnegative(s.seconds,'seconds'),done:a.done+(s.status==='done'?1:0),total:a.total+1}),{seconds:0,done:0,total:0})}
  function csv(scenes){const escape=v=>{let s=String(v??'');if(/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};return [['Title','Seconds','Status','Notes'],...scenes.map(s=>[s.title,s.seconds,s.status,s.notes])].map(r=>r.map(escape).join(',')).join('\r\n')}
  return {credits,metrics,summarize,csv}
});
