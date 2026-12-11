export class QuestSystem {
  constructor(){this.talkedToElder=false;this.slimesDefeated=0;}
  get text(){return this.talkedToElder?(this.slimesDefeated<1?"กำจัดสไลม์ 1 ตัว":"กลับไปคุยกับผู้เฒ่าเพื่อรับรางวัล"):"พบผู้เฒ่าแห่งหมู่บ้าน";}
  get progress(){return this.talkedToElder?(this.slimesDefeated<1?"ความคืบหน้า: 0/1":"สำเร็จ! รับรางวัลได้แล้ว"):"คุยกับผู้เฒ่าเพื่อเริ่มต้น";}
}
