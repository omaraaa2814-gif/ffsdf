const bases = [
['Press banca','Pecho','Barra','empuje','intermedio'],['Press inclinado','Pecho','Barra','empuje','intermedio'],['Press declinado','Pecho','Barra','empuje','intermedio'],['Press de pecho','Pecho','Mancuernas','empuje','principiante'],['Aperturas','Pecho','Mancuernas','aislamiento','principiante'],['Cruce de poleas','Pecho','Polea','aislamiento','principiante'],['Flexiones','Pecho','Peso corporal','empuje','principiante'],['Fondos para pecho','Pecho','Peso corporal','empuje','intermedio'],
['Remo inclinado','Espalda','Barra','jalón','intermedio'],['Remo unilateral','Espalda','Mancuernas','jalón','principiante'],['Remo sentado','Espalda','Polea','jalón','principiante'],['Jalón al pecho','Espalda','Polea','jalón','principiante'],['Dominadas','Espalda','Peso corporal','jalón','intermedio'],['Peso muerto','Espalda','Barra','bisagra','intermedio'],['Pullover','Espalda','Mancuernas','aislamiento','principiante'],['Face pull','Espalda','Polea','jalón','principiante'],
['Sentadilla trasera','Piernas','Barra','sentadilla','intermedio'],['Sentadilla frontal','Piernas','Barra','sentadilla','intermedio'],['Prensa de piernas','Piernas','Máquina','sentadilla','principiante'],['Hack squat','Piernas','Máquina','sentadilla','intermedio'],['Zancadas','Piernas','Mancuernas','unilateral','principiante'],['Split squat búlgaro','Piernas','Mancuernas','unilateral','intermedio'],['Extensión de cuádriceps','Piernas','Máquina','aislamiento','principiante'],['Curl femoral','Piernas','Máquina','aislamiento','principiante'],['Peso muerto rumano','Piernas','Barra','bisagra','intermedio'],['Buenos días','Piernas','Barra','bisagra','avanzado'],['Elevación de pantorrilla','Pantorrilla','Máquina','aislamiento','principiante'],
['Hip thrust','Glúteos','Barra','bisagra','principiante'],['Puente de glúteo','Glúteos','Peso corporal','bisagra','principiante'],['Patada de glúteo','Glúteos','Polea','aislamiento','principiante'],['Abducción de cadera','Glúteos','Máquina','aislamiento','principiante'],
['Press militar','Hombros','Barra','empuje','intermedio'],['Press hombro','Hombros','Mancuernas','empuje','principiante'],['Elevación lateral','Hombros','Mancuernas','aislamiento','principiante'],['Elevación frontal','Hombros','Mancuernas','aislamiento','principiante'],['Pájaros','Hombros','Mancuernas','aislamiento','principiante'],['Remo al mentón','Hombros','Barra','jalón','intermedio'],
['Curl bíceps','Bíceps','Barra','aislamiento','principiante'],['Curl alterno','Bíceps','Mancuernas','aislamiento','principiante'],['Curl martillo','Bíceps','Mancuernas','aislamiento','principiante'],['Curl predicador','Bíceps','Máquina','aislamiento','principiante'],['Curl en polea','Bíceps','Polea','aislamiento','principiante'],
['Press cerrado','Tríceps','Barra','empuje','intermedio'],['Extensión tríceps','Tríceps','Polea','aislamiento','principiante'],['Press francés','Tríceps','Barra','aislamiento','intermedio'],['Extensión sobre cabeza','Tríceps','Mancuernas','aislamiento','principiante'],['Fondos tríceps','Tríceps','Peso corporal','empuje','intermedio'],
['Crunch','Core','Peso corporal','core','principiante'],['Plancha','Core','Peso corporal','core','principiante'],['Elevación de piernas','Core','Peso corporal','core','intermedio'],['Pallof press','Core','Polea','core','principiante'],['Woodchop','Core','Polea','core','intermedio'],['Farmer walk','Core','Mancuernas','carga','principiante']
];
function exerciseSlug(name){return name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
export function exerciseImage(exercise){return `./assets/exercises/${exerciseSlug(exercise.base||exercise.name)}.svg`}
const variants=['clásico','agarre neutro','agarre cerrado','agarre amplio','tempo 3-1-1','pausa','unilateral','control excéntrico'];
let i=1;
export const EXERCISES=[];
for(const [name,muscle,equipment,pattern,level] of bases){
  for(const variant of variants){
    EXERCISES.push({id:`ex-${i++}`,name:variant==='clásico'?name:`${name} · ${variant}`,base:name,muscle,equipment,pattern,level,variant,custom:false});
  }
}
export const MUSCLES=['Todos','Pecho','Espalda','Piernas','Glúteos','Hombros','Bíceps','Tríceps','Pantorrilla','Core'];
export const EQUIPMENT=['Barra','Mancuernas','Polea','Máquina','Peso corporal'];
export function byId(id){return EXERCISES.find(e=>e.id===id)}
