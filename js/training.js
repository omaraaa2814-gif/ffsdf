import {EXERCISES} from './exercises.js';

const SPLITS={
  2:[['Full Body A',['Piernas','Pecho','Espalda','Hombros','Core']],['Full Body B',['Glúteos','Espalda','Pecho','Bíceps','Tríceps']]],
  3:[['Push',['Pecho','Hombros','Tríceps']],['Pull',['Espalda','Bíceps','Core']],['Legs',['Piernas','Glúteos','Pantorrilla']]],
  4:[['Upper A',['Pecho','Espalda','Hombros','Bíceps','Tríceps']],['Lower A',['Piernas','Glúteos','Pantorrilla','Core']],['Upper B',['Espalda','Pecho','Hombros','Tríceps','Bíceps']],['Lower B',['Glúteos','Piernas','Pantorrilla','Core']]],
  5:[['Push',['Pecho','Hombros','Tríceps']],['Pull',['Espalda','Bíceps']],['Legs',['Piernas','Glúteos','Pantorrilla']],['Upper',['Pecho','Espalda','Hombros','Bíceps','Tríceps']],['Lower',['Piernas','Glúteos','Pantorrilla','Core']]],
  6:[['Push A',['Pecho','Hombros','Tríceps']],['Pull A',['Espalda','Bíceps']],['Legs A',['Piernas','Glúteos','Pantorrilla']],['Push B',['Pecho','Hombros','Tríceps']],['Pull B',['Espalda','Bíceps','Core']],['Legs B',['Piernas','Glúteos','Pantorrilla']]]
};
const repRanges={muscle:[8,12],strength:[4,7],recomp:[6,12],general:[8,12]};
const dayNames=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const progressionStep={upper:2.5,lower:5};
function isLower(m){return ['Piernas','Glúteos','Pantorrilla'].includes(m)}
function goalKey(goal){return goal==='Ganar músculo'?'muscle':goal==='Fuerza'?'strength':goal==='Recomposición'?'recomp':'general'}
function allowedLevel(ex,level){if(level==='Principiante') return ex.level!=='avanzado'; if(level==='Intermedio') return true; return true}

export function generatePlan(profile){
  const days=Math.max(2,Math.min(6,Number(profile.days)||4));
  const split=SPLITS[days];
  const equipment=profile.equipment?.length?profile.equipment:['Barra','Mancuernas','Polea','Máquina','Peso corporal'];
  const range=repRanges[goalKey(profile.goal)];
  const planDays=split.map(([title,muscles],idx)=>{
    const pool=EXERCISES.filter(e=>muscles.includes(e.muscle)&&equipment.includes(e.equipment)&&allowedLevel(e,profile.level));
    const selected=[];
    for(const muscle of muscles){
      const options=pool.filter(e=>e.muscle===muscle&&!selected.some(s=>s.base===e.base));
      const pick=options[(idx+selected.length*3)%Math.max(1,options.length)];
      if(pick) selected.push(pick);
      if(selected.length>=6) break;
    }
    for(const e of pool){if(selected.length>=6) break;if(!selected.some(s=>s.base===e.base)) selected.push(e)}
    return {id:`day-${idx+1}`,title,weekday:dayNames[idx],exercises:selected.slice(0,6).map((e,j)=>({exerciseId:e.id,name:e.name,muscle:e.muscle,equipment:e.equipment,sets:j<2?4:3,repsMin:range[0],repsMax:range[1],targetWeight:0}))};
  });
  return {id:'active',createdAt:new Date().toISOString(),goal:profile.goal,days:planDays};
}

export function recommendation(exercise,lastSets=[]){
  const base=Number(exercise.targetWeight)||0;
  if(!lastSets.length) return {weight:base,action:'start',label:'Elige carga',reason:'No existe historial todavía. Elige una carga que te permita terminar el rango dejando aproximadamente 2–3 repeticiones en reserva; desde la siguiente sesión la app podrá ajustar usando tu rendimiento real.'};
  const completed=lastSets.filter(s=>s.done);
  if(!completed.length) return {weight:base,action:'hold',label:'Mantener',reason:'No hay suficientes series completadas para ajustar la carga.'};
  const allTop=completed.every(s=>Number(s.reps)>=exercise.repsMax);
  const misses=completed.filter(s=>Number(s.reps)<exercise.repsMin).length;
  const lastWeight=Math.max(...completed.map(s=>Number(s.weight)||base));
  if(allTop){const step=isLower(exercise.muscle)?progressionStep.lower:progressionStep.upper;return {weight:roundTo(lastWeight+step,0.5),action:'increase',label:`+${step} kg`,reason:`Completaste todas las series en el límite alto (${exercise.repsMax}). Sube la carga de forma gradual.`}}
  if(misses>=2){return {weight:roundTo(lastWeight*.95,0.5),action:'reduce',label:'−5%',reason:`Dos o más series quedaron por debajo de ${exercise.repsMin} repeticiones. Reduce ligeramente para recuperar calidad.`}}
  return {weight:lastWeight,action:'hold',label:'Mantener',reason:'Aún estás dentro del rango objetivo. Repite la carga hasta dominar el límite alto.'};
}
export function roundTo(n,step){return Math.round(n/step)*step}
export function sessionVolume(session){return session.exercises.reduce((sum,e)=>sum+e.sets.reduce((s,x)=>s+(x.done?(Number(x.weight)||0)*(Number(x.reps)||0):0),0),0)}
export function sessionXP(session){const sets=session.exercises.reduce((n,e)=>n+e.sets.filter(s=>s.done).length,0);return sets*10+Math.round(sessionVolume(session)/250)}
export function rankFromXP(xp){const ranks=[['Rookie',0],['Iron',250],['Bronze',600],['Silver',1200],['Gold',2200],['Platinum',3600],['Diamond',5500],['Elite',8000],['Titan',11500]];let current=ranks[0],next=ranks[1];for(let i=0;i<ranks.length;i++){if(xp>=ranks[i][1]){current=ranks[i];next=ranks[i+1]||[ranks[i][0],ranks[i][1]+5000]}}return {name:current[0],level:Math.floor(xp/250)+1,min:current[1],next:next[1],progress:Math.min(1,(xp-current[1])/(next[1]-current[1]))}}
