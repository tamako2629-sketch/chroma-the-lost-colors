const QUESTIONS=[
 {q:"ดาวเคราะห์ดวงใดอยู่ใกล้ดวงอาทิตย์มากที่สุด?",a:["โลก","ดาวพุธ","ดาวศุกร์","ดาวอังคาร"],correct:1,why:"ดาวพุธเป็นดาวเคราะห์ที่อยู่ใกล้ดวงอาทิตย์ที่สุด"},
 {q:"1 กิโลเมตร เท่ากับกี่เมตร?",a:["10 เมตร","100 เมตร","1,000 เมตร","10,000 เมตร"],correct:2,why:"1 กิโลเมตรมีค่าเท่ากับ 1,000 เมตร"},
 {q:"ข้อใดเป็นอุปกรณ์รับข้อมูลของคอมพิวเตอร์?",a:["จอภาพ","ลำโพง","แป้นพิมพ์","เครื่องพิมพ์"],correct:2,why:"แป้นพิมพ์ใช้ป้อนข้อมูลเข้าสู่คอมพิวเตอร์"}
];
export class BattleSystem{
 constructor(scene){this.scene=scene;this.enemyHP=45;this.maxHP=45;this.turn=0;this.active=false;this.questionIndex=0;this.bind();}
 bind(){
  document.querySelectorAll("#answer-list button").forEach(btn=>btn.addEventListener("click",()=>this.choose(btn.dataset.action)));
 }
 start(){
  if(this.active)return;this.active=true;this.enemyHP=this.maxHP;this.turn=0;
  document.getElementById("enemy-name").textContent="สไลม์สีหม่น";
  document.getElementById("enemy-art").textContent="🟢";
  document.getElementById("battle-log").textContent="สไลม์สีหม่นกระโดดเข้ามาขวางทาง!";
  this.showActions();this.scene.ui.showBattle();
 }
 showActions(){
  document.getElementById("question-text").textContent="เลือกการกระทำของคุณ";
  document.getElementById("answer-list").innerHTML='<button data-action="attack">⚔️ โจมตีธรรมดา</button><button data-action="skill">✨ สกิลแสง (ตอบคำถาม)</button><button data-action="potion">♥ ใช้โพชั่น</button><button data-action="run">↗ หนี</button>';
  this.bind();
 }
 choose(action){
  if(!this.active)return;
  if(action==="run"){this.end();this.scene.ui.toast("คุณถอยออกจากการต่อสู้");return;}
  if(action==="potion"){if(this.scene.stats.potions<1){this.log("ไม่มีโพชั่นเหลือ!");return;}this.scene.stats.potions--;this.scene.stats.hp=Math.min(this.scene.stats.maxHp,this.scene.stats.hp+35);this.scene.refreshHUD();this.enemyTurn();return;}
  if(action==="attack"){this.damage(12);return;}
  if(action==="skill"){this.askQuestion();return;}
 }
 askQuestion(){
  const q=QUESTIONS[this.turn%QUESTIONS.length];
  document.getElementById("question-text").textContent="ตอบให้ถูกเพื่อร่ายสกิลแสง: "+q.q;
  document.getElementById("answer-list").innerHTML="";
  q.a.forEach((a,i)=>{const b=document.createElement("button");b.textContent=["ก","ข","ค","ง"][i]+". "+a;b.addEventListener("click",()=>{if(i===q.correct){this.log("ตอบถูก! "+q.why+" สกิลแสงสร้างความเสียหาย 28");this.damage(28);}else{this.log("ยังไม่ถูกต้อง! "+q.why);this.enemyTurn();}});document.getElementById("answer-list").appendChild(b);});
 }
 damage(n){
  this.enemyHP=Math.max(0,this.enemyHP-n);
  document.getElementById("enemy-hp-bar").style.width=(this.enemyHP/this.maxHP*100)+"%";
  if(this.enemyHP<=0){this.log("ชนะแล้ว! ได้รับ 40 EXP และ 15 Gold");this.scene.stats.gold+=15;this.scene.addExp(40);this.scene.quests.slimesDefeated++;this.scene.refreshHUD();this.scene.updateQuest();setTimeout(()=>this.end(),900);}
  else this.enemyTurn();
 }
 enemyTurn(){
  this.scene.stats.hp=Math.max(0,this.scene.stats.hp-9);this.scene.refreshHUD();this.turn++;
  if(this.scene.stats.hp<=0){this.log("พลังชีวิตหมด! คุณฟื้นคืนที่หมู่บ้าน");this.scene.stats.hp=this.scene.stats.maxHp;this.scene.refreshHUD();setTimeout(()=>this.end(),1000);}
  else{this.log("สไลม์โจมตี! คุณเสีย HP 9");setTimeout(()=>this.showActions(),800);}
 }
 log(t){document.getElementById("battle-log").textContent=t;}
 end(){this.active=false;this.scene.ui.hideBattle();this.scene.saveGame();}
}
