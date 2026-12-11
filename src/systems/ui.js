import { SaveSystem } from "./save.js";
export class UI {
  constructor(save){
    this.save=save; this.lines=[]; this.index=0; this.auto=false; this.autoTimer=null; this.onDone=null;
    this.dialogue=document.getElementById("dialogue");
    document.getElementById("next-btn").addEventListener("click",()=>this.next());
    document.getElementById("skip-btn").addEventListener("click",()=>this.finish());
    document.getElementById("auto-btn").addEventListener("click",e=>{this.auto=!this.auto;e.target.textContent=`AUTO: ${this.auto?"ON":"OFF"}`;if(this.auto)this.scheduleAuto();else clearTimeout(this.autoTimer);});
    document.getElementById("save-btn").addEventListener("click",()=>{window.chromaGame?.scene.scenes[0]?.saveGame();this.toast("บันทึกความคืบหน้าแล้ว");});
    document.getElementById("help-btn").addEventListener("click",()=>this.showHelp());
    document.getElementById("quest-btn").addEventListener("click",()=>this.toast("ภารกิจ: พบผู้เฒ่าแห่งหมู่บ้าน"));
    window.addEventListener("keydown",e=>{if(e.key==="Escape"){this.hideDialogue();this.hideBattle();}});
  }
  say(speaker,lines,onDone=()=>{}){
    this.lines=Array.isArray(lines)?lines:[lines];this.index=0;this.onDone=onDone;
    document.getElementById("speaker").textContent=speaker;this.dialogue.classList.remove("hidden");this.renderLine();
  }
  renderLine(){document.getElementById("dialogue-text").textContent=this.lines[this.index]||"";}
  next(){if(this.index<this.lines.length-1){this.index++;this.renderLine();if(this.auto)this.scheduleAuto();}else this.finish();}
  finish(){clearTimeout(this.autoTimer);this.dialogue.classList.add("hidden");const cb=this.onDone;this.onDone=null;if(cb)cb();}
  hideDialogue(){this.dialogue.classList.add("hidden");clearTimeout(this.autoTimer);}
  scheduleAuto(){clearTimeout(this.autoTimer);this.autoTimer=setTimeout(()=>this.next(),3500);}
  showBattle(){document.getElementById("battle").classList.remove("hidden");}
  hideBattle(){document.getElementById("battle").classList.add("hidden");}
  toast(msg){const n=document.getElementById("notice");n.textContent=msg;n.classList.remove("hidden");setTimeout(()=>n.classList.add("hidden"),2200);}
  showHelp(){this.say("วิธีเล่น",["ใช้ WASD หรือปุ่มลูกศรเพื่อเดินสำรวจ","เข้าใกล้ NPC แล้วกด E เพื่อพูดคุย รับภารกิจ และเรียนรู้เรื่องราว","กด Space เพื่อท้าต่อสู้กับสไลม์ เมื่อใช้สกิลแสงต้องตอบคำถามให้ถูกต้อง","ทำภารกิจและตอบคำถามเพื่อรับ EXP เพิ่มเลเวล แล้วกลับมาฟื้นฟูสีสันให้โลก"],()=>{});}
}
