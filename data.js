export const EX = [['Running','Cardio',20,200],['Cycling','Cardio',30,240],['Swimming','Cardio',30,300],['Push-ups','Strength',10,70],['Squats','Strength',15,110],['Plank','Strength',5,30],['Yoga','Flexibility',15,60],['Stretching','Flexibility',10,35]].map(([n,c,d,k])=>({n,c,d,k}));
const mk=(name,h,w0,goal)=>({name,pass:'demo123',height:h,age:28,goalWeight:goal,steps:7600,stepGoal:10000,water:1400,waterGoal:2500,
 streaks:{workout:12,food:8,water:6},
 weights:[3.2,2.4,1.7,1.1,.5,0].map((d,i)=>({l:'W'+(i+1),v:+(w0+d).toFixed(1)})),
 week:[32,45,0,50,28,60,35],lastWeek:[20,30,25,0,40,35,15],
 workouts:[{n:'Running',c:'Cardio',d:20,k:200,t:'Today'},{n:'Yoga',c:'Flexibility',d:15,k:60,t:'Yesterday'}],
 foods:[{n:'Oatmeal & banana',k:320},{n:'Chicken rice bowl',k:620},{n:'Greek yogurt',k:150}],
 plans:[{n:'Morning Burn',items:['Running','Push-ups','Stretching']}]});
export const SEED={'alex@demo.com':mk('Alex Perera',175,75.1,70),'sam@demo.com':{...mk('Sam Fernando',165,62.4,58),stepGoal:8000}};
export const newUser=(name,pass)=>({...mk(name,170,70,65),pass,steps:0,water:0,streaks:{workout:0,food:0,water:0},week:[0,0,0,0,0,0,0],lastWeek:[0,0,0,0,0,0,0],workouts:[],foods:[],plans:[],weights:[{l:'Now',v:70}]});
export const bmiCat=b=>b<18.5?['Underweight','#3b82f6']:b<25?['Normal','#34c26b']:b<30?['Overweight','#f59e0b']:['Obese','#ef4444'];
export const CHALLENGES=[{t:'Run 50 km this month',p:68,a:'34 / 50 km',d:'16 days left',c:'blue',i:'🏃'},{t:'Burn 3,000 calories',p:48,a:'1,450 / 3,000 kcal',d:'16 days left',c:'orange',i:'🔥'},{t:'Workout 20 days',p:75,a:'15 / 20 days',d:'5 days left',c:'green',i:'🏋️'},{t:'Drink 2L water daily',p:60,a:'12 / 20 days',d:'8 days left',c:'sky',i:'💧'}];
export const FOODS=[['Apple',95],['Banana',105],['Boiled egg',78],['Rice (1 cup)',205],['Chicken breast (100g)',165],['Bread slice',80],['Milk (1 cup)',150],['Oatmeal (1 cup)',150],['Salad bowl',120],['Pizza slice',285],['Burger',350],['Fried noodles (1 plate)',400]];
