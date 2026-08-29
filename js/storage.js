import * as db from './database.js';
export const APP_VERSION='1.2.0';
export async function loadState(){
  const [profile,plan,sessions,custom,meta]=await Promise.all([db.get('profile','main'),db.get('plans','active'),db.getAll('sessions'),db.getAll('customExercises'),db.get('meta','stats')]);
  return {profile,plan,sessions:sessions.sort((a,b)=>new Date(b.completedAt)-new Date(a.completedAt)),custom,meta:meta||{id:'stats',xp:0,prs:0}};
}
export const saveProfile=p=>db.put('profile',{...p,id:'main'});
export const savePlan=p=>db.put('plans',{...p,id:'active'});
export const saveSession=s=>db.put('sessions',s);
export const deleteSession=id=>db.remove('sessions',id);
export const saveMeta=m=>db.put('meta',{...m,id:'stats'});
export const resetAll=()=>db.clearAll();
export async function exportData(){return {app:"Men's Fitness",schemaVersion:1,appVersion:APP_VERSION,exportedAt:new Date().toISOString(),data:await loadState(),preferences:{theme:localStorage.getItem('mf-theme')||'system',motion:localStorage.getItem('mf-motion')!=='off'}}}
export async function importData(payload){
 if(!payload||payload.app!=="Men's Fitness"||payload.schemaVersion!==1||!payload.data) throw new Error('Backup incompatible o inválido.');
 await db.clearAll();
 if(payload.data.profile) await saveProfile(payload.data.profile);
 if(payload.data.plan) await savePlan(payload.data.plan);
 for(const s of payload.data.sessions||[]) await saveSession(s);
 for(const e of payload.data.custom||[]) await db.put('customExercises',e);
 if(payload.data.meta) await saveMeta(payload.data.meta);
 if(payload.preferences){localStorage.setItem('mf-theme',payload.preferences.theme||'system');localStorage.setItem('mf-motion',payload.preferences.motion===false?'off':'on')}
}
