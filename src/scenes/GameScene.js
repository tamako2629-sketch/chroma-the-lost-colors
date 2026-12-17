import { PlayerSystem } from '../systems/player.js';
import { QuestSystem } from '../systems/quest.js';
import { BattleSystem } from '../systems/battle.js';
import { SaveSystem } from '../systems/save.js';
import { ZaniteBossSystem } from '../systems/zanite_boss.js';

const ELDER_SPRITE_URL =
  'https://lh3.googleusercontent.com/d/1mjYUqBRj7a0OCstUtNEau-Dmx9NteRmu';
const ELDER_PORTRAIT_URL =
  'https://lh3.googleusercontent.com/d/1fqe51kHL_Xadvk_oZHs1An6oUnDR3I3O';
const ELDER_FRAME_URL =
  'https://lh3.googleusercontent.com/d/1CWsSbBdhMVjZ88YOPOberSQ3QMP7A-Et';
const FLAMIE_SPRITE_URL =
  'https://lh3.googleusercontent.com/d/1xsXjjwhomwbo0L1tdVu4U00u2QeQh0et';
const LUNARIS_SPRITE_URL =
  'https://lh3.googleusercontent.com/d/1jw8CBvKu26BWmHqXcwZT9QixNb1hq_xa';

const LUMIERE_SPEAKER_NAME = 'ลูมิแอร์';
const FLAMIE_SPEAKER_NAME = 'เฟลมมี่';
const LUNARIS_SPEAKER_NAME = 'ลูนาริส';
const TWINS_SPEAKER_NAME = 'เฟลมมี่ & ลูนาริส';

// ปรับ AUDIO_BASE_PATH ให้ตรงกับโฟลเดอร์ที่เก็บไฟล์ .mp3 (เช่น './', '/', './audio/', '/assets/audio/')
const AUDIO_BASE_PATH = './';

const LUMIERE_OPENING_SCENES = [
  {
    text: 'ยินดีต้อนรับสู่หมู่บ้านรูบิซ่านะ ผู้กอบกู้... เธอมาถึงได้ถูกเวลาพอดีเลย ตอนที่ท้องฟ้าและกำแพงบ้านกำลังลืมวิธีหายใจด้วยสีสัน',
    portraitUrl: 'https://lh3.googleusercontent.com/d/1RoxAdrQojge535E_ylLidL4TSK7_IQxe',
    audioUrl: `${AUDIO_BASE_PATH}lumiere_open_1.mp3`,
  },
  {
    text: 'รู้ไหมว่าในโลกใบนี้ "สี" ไม่ใช่แค่สิ่งที่ตาเห็น แต่มันคือภาษาของอารมณ์ที่คอยกระซิบเล่าเรื่องราวแทนคำพูด — บางสีปลุกหัวใจให้ตื่นตัว บางสีโอบกอดให้สงบลง',
    portraitUrl: 'https://lh3.googleusercontent.com/d/1AB6NXehR5QbS-f0M6q9Dy2Vzb4_nA3dy',
    audioUrl: `${AUDIO_BASE_PATH}lumiere_open_2.mp3`,
  },
  {
    text: 'แต่น่าเสียดาย... ตอนนี้หมอกสีหม่นกำลังกลืนกินความชัดของสีไปทีละนิด แม้แต่สไลม์ตัวเล็กๆ รอบหมู่บ้านก็ยังซึมซับความหม่นหมองนั้นเอาไว้',
    portraitUrl: 'https://lh3.googleusercontent.com/d/1B89SyMSbN7g4o3x7veH57Ibygp8Iga6a',
    audioUrl: `${AUDIO_BASE_PATH}lumiere_open_3.mp3`,
  },
  {
    text: 'ถ้าเธออยากเปิดประตูสู่หมู่บ้านถัดไป ลองเดินสำรวจและไขความลับของสีในหมู่บ้านนี้ให้ครบก่อนสิ... ส่วนฉัน จะคอยมองดูอยู่ตรงนี้ เฝ้าดูว่าเธอจะไปได้ไกลแค่ไหน',
    portraitUrl: 'https://lh3.googleusercontent.com/d/1RFrKXBPNv-GgCjUu6-VczaQl2MMSGbSY',
    audioUrl: `${AUDIO_BASE_PATH}lumiere_open_4.mp3`,
  },
];

const LUMIERE_WARN_LINES = [
  {
    text: 'จงระวังตัวด้วย สไลม์อาจดูอ่อนแอ แต่พลังสีหม่นกำลังแพร่กระจาย',
    audioUrl: `${AUDIO_BASE_PATH}lumiere_warn_1.mp3`,
  },
];

const LUMIERE_CLEAR_SCENES = [
  {
    text: 'เจ้าทำได้แล้ว! สีสันเริ่มกลับคืนสู่หมู่บ้านรูบิซ่า',
    audioUrl: `${AUDIO_BASE_PATH}lumiere_clear_1.mp3`,
  },
  {
    text: 'รับโพชั่นเป็นรางวัล และลองเดินไปทางตะวันออกของหมู่บ้าน เพื่อพบกับฝาแฝด "เฟลมมี่" กับ "ลูนาริส" พวกเขาจะสอนเรื่องสีโทนร้อนและโทนเย็นให้เจ้าเอง',
    audioUrl: `${AUDIO_BASE_PATH}lumiere_clear_2.mp3`,
  },
];

const TWINS_PORTRAITS = {
  preQuestFlamie: 'https://lh3.googleusercontent.com/d/1AY5HAgWd6fczU7VYecLPZS703efwMFwm',
  preQuestLunaris: 'https://lh3.googleusercontent.com/d/1VaeYtsnFU42vO6v1Vg7StNoJtjceQWZ8',
  accept1: 'https://lh3.googleusercontent.com/d/1aTyO-UftDvS7YTs32-4MISkmyaI3Jmy1',
  accept2: 'https://lh3.googleusercontent.com/d/11xt95UDUTwYEcwAgx_2uapqrxNQaVL44',
  accept3: 'https://lh3.googleusercontent.com/d/1y_RZ1DnAwwBeStX_WTDKAW258R9V5wzt',
  incomplete1: 'https://lh3.googleusercontent.com/d/1qshsDzOHArdrtpvgXMBXOcwGjWAkHXTv',
  incomplete2: 'https://lh3.googleusercontent.com/d/1yyFM3l10mLNthaFu3Y1ldX7sTLUuCfP2',
  complete1: 'https://lh3.googleusercontent.com/d/1oaOrmn8S_vmH25bTzZ7To2JQ9e2pHIGj',
  complete2: 'https://lh3.googleusercontent.com/d/1CpUH1eB8bzozLM2TnN9Tj2A7NcdF0gPW',
  postComplete: 'https://lh3.googleusercontent.com/d/1y_RZ1DnAwwBeStX_WTDKAW258R9V5wzt',
};

const ROMAN_SPEAKER_NAME = 'โรแมน';
const ROMAN_POS = { x: 1180, y: 980 };
const ROMAN_SPRITE_URL =
  'https://lh3.googleusercontent.com/d/1wU7l5PKXdaIkaC8a1mtId7dycRzE4gyv';
const ROMAN_PORTRAIT_URL = '';

const ROMAN_PORTRAITS = {
  intro1: 'https://lh3.googleusercontent.com/d/1PXX_0-q1jVjiwwGDkukyWcGp2fLXFUT8',
  intro2: 'https://lh3.googleusercontent.com/d/1RavqNaohtsLgpd7674biVSwcSUTVeUyp',
  accept1: 'https://lh3.googleusercontent.com/d/16gaZCR92C6xERT7PEAxtl9d-0r3J74SL',
  accept2: 'https://lh3.googleusercontent.com/d/1PXX_0-q1jVjiwwGDkukyWcGp2fLXFUT8',
  accept3: 'https://lh3.googleusercontent.com/d/1QtPnE25_dWklBzGaqQQroHriig0tXz1S',
  accept4: 'https://lh3.googleusercontent.com/d/1srQcjLpyYLEyKeVo-90INxrf4icLFsMx',
};

const ROMAN_AUDIOS = {
  intro: [
    `${AUDIO_BASE_PATH}roman_intro_1.mp3`,
    `${AUDIO_BASE_PATH}roman_intro_2.mp3`,
  ],
  accept: [
    `${AUDIO_BASE_PATH}roman_accept_1.mp3`,
    `${AUDIO_BASE_PATH}roman_accept_2.mp3`,
    `${AUDIO_BASE_PATH}roman_accept_3.mp3`,
    `${AUDIO_BASE_PATH}roman_accept_4.mp3`,
  ],
};

const ZANITE_PORTRAITS = {
  reveal1: 'https://lh3.googleusercontent.com/d/19ZsqW6QwJEivNm7VGfkn6vveESXzMFdZ',
  reveal2: 'https://lh3.googleusercontent.com/d/1Op0QwSg8KDzJm8AsqvPB4yMpBWzUGcuk',
  reveal3: 'https://lh3.googleusercontent.com/d/1F0tky7xFRX419l68759H1ZQZCDd1DYr4',
  reveal4: 'https://lh3.googleusercontent.com/d/1bqw5TOhel0yOBFudTKh0WyZ3YE6I9OFN',
  gateClear1: 'https://lh3.googleusercontent.com/d/1Op0QwSg8KDzJm8AsqvPB4yMpBWzUGcuk',
  gateClear2: 'https://lh3.googleusercontent.com/d/15IR5lMBl9pa5nYytiGOlcHmWXhf6cHL6',
};

const ZANITE_AUDIOS = {
  reveal: [
    `${AUDIO_BASE_PATH}zanite_reveal_1.mp3`,
    `${AUDIO_BASE_PATH}zanite_reveal_2.mp3`,
    `${AUDIO_BASE_PATH}zanite_reveal_3.mp3`,
    `${AUDIO_BASE_PATH}zanite_reveal_4.mp3`,
  ],
  gateClear: [
    `${AUDIO_BASE_PATH}gate_clear_1.mp3`,
    `${AUDIO_BASE_PATH}gate_clear_2.mp3`,
  ],
};

const SUBQUEST2_FEELING_SPOTS = [
  {
    id: 'feel_red',
    name: 'ป้ายแห่งเปลวเพลิงแดง',
    title: 'ความรู้สึกของสีแดง',
    x: 685,
    y: 475,
    fillColor: 0xff5964,
    glowColor: 0xff9aa2,
    lines: [
      'เมื่อมองสีแดงอย่างช้าๆ หลายคนมักรู้สึกถึงความอบอุ่นที่แล่นวาบขึ้นมาในอก เหมือนแสงไฟเล็กๆ ที่ช่วยปลุกหัวใจที่กำลังง่วงเหงาให้ตื่นตัวและมีชีวิตชีวาขึ้นมาอีกครั้ง',
      'ในยามที่เราต้องการกำลังใจ ความกล้าหาญ หรือความมุ่งมั่นที่จะก้าวไปข้างหน้า สีแดงมักเป็นเหมือนแรงผลักดันนุ่มๆ ที่บอกกับเราว่าเรายังมีไฟอยู่ในตัวเสมอ',
      'อย่างไรก็ตาม หากสีแดงแรงหรือเข้มจัดเกินไปในพื้นที่แคบๆ ก็อาจทำให้รู้สึกเร่งรีบหรือตึงเครียดได้เช่นกัน การสัมผัสความรู้สึกของสีอย่างพอดีจึงช่วยให้เราเข้าใจอารมณ์ตัวเองได้ลึกซึ้งขึ้น',
    ],
  },
  {
    id: 'feel_orange',
    name: 'ป้ายแห่งแสงอรุณส้ม',
    title: 'ความรู้สึกของสีส้ม',
    x: 1575,
    y: 505,
    fillColor: 0xff9f43,
    glowColor: 0xffcf99,
    lines: [
      'สีส้มให้ความรู้สึกอบอุ่น อ่อนโยน และเป็นมิตรคล้ายแสงแดดยามเช้าที่ส่องกระทบผิวน้ำ ไม่ร้อนแรงจนบาดตา แต่กลับชวนให้รู้สึกสบายใจและอยากยิ้มรับวันใหม่อย่างอ่อนโยน',
      'ผู้คนมักรู้สึกผูกพันและเปิดใจได้ง่ายขึ้นเมื่ออยู่ในบรรยากาศที่มีสีส้มเจืออยู่ เพราะสีนี้สื่อถึงความร่าเริง ความกระตือรือร้น และมิตรภาพที่เข้าถึงได้ง่าย',
      'เมื่อหัวใจรู้สึกโดดเดี่ยวหรือขาดความสดใส ลองนึกถึงสีส้มที่ละมุนตา สีนี้จะช่วยเติมความมีชีวิตชีวาอย่างเป็นกันเองโดยไม่ทำให้รู้สึกกดดันจนเกินไป',
    ],
  },
  {
    id: 'feel_yellow',
    name: 'ป้ายแห่งแสงตะวันเหลือง',
    title: 'ความรู้สึกของสีเหลือง',
    x: 885,
    y: 1105,
    fillColor: 0xffe047,
    glowColor: 0xfff3a8,
    lines: [
      'สีเหลืองเปรียบเสมือนแสงสว่างที่ส่องลอดผ่านก้อนเมฆ ทำให้บรรยากาศรอบตัวดูสว่างไสว เบาสบาย และเปี่ยมไปด้วยความหวังและความคิดสร้างสรรค์',
      'เวลาที่เรากำลังมองหาไอเดียใหม่ๆ หรืออยากให้วันธรรมดาดูน่าสนใจขึ้น สีเหลืองมักช่วยปลุกความสดใสและรอยยิ้มเล็กๆ ให้เกิดขึ้นในใจได้อย่างเป็นธรรมชาติ',
      'ความรู้สึกของสีเหลืองจึงเหมือนคำทักทายที่สดใสในยามเช้า ช่วยให้ใจที่หม่นหมองค่อยๆ คลายปมและมองเห็นมุมที่สว่างขึ้นได้ทีละน้อย',
    ],
  },
  {
    id: 'feel_blue',
    name: 'ป้ายแห่งสายลมฟ้าคราม',
    title: 'ความรู้สึกของสีฟ้าและน้ำเงิน',
    x: 1095,
    y: 345,
    fillColor: 0x4da6ff,
    glowColor: 0xa6d5ff,
    lines: [
      'เมื่อเงยหน้ามองท้องฟ้าสีฟ้าหรือผืนน้ำสีคราม ใจที่กำลังว้าวุ่นมักจะค่อยๆ ช้าลงและสงบนิ่งขึ้น เหมือนได้สูดลมหายใจลึกๆ ท่ามกลางพื้นที่กว้างใหญ่ที่โล่งโปร่ง',
      'สีฟ้าและสีน้ำเงินมักเชื่อมโยงกับความสงบ ความไว้วางใจ และความมั่นคงทางใจ ทำให้เรารู้สึกปลอดภัยและมีสมาธิในการคิดทบทวนเรื่องราวต่างๆ ได้อย่างชัดเจน',
      'ในวันที่รู้สึกสับสนหรือเหนื่อยล้าจากเสียงรอบข้าง การอยู่กับสีฟ้า-น้ำเงินจะช่วยให้หัวใจได้พักและกลับมามีความสมดุลอีกครั้ง',
    ],
  },
  {
    id: 'feel_green',
    name: 'ป้ายแห่งใบไม้เขียวชอุ่ม',
    title: 'ความรู้สึกของสีเขียว',
    x: 525,
    y: 650,
    fillColor: 0x3dd598,
    glowColor: 0x9ef5d0,
    lines: [
      'สีเขียวคือสีแห่งธรรมชาติและชีวิตที่เติบโตอย่างต่อเนื่อง เมื่อสายตาได้สัมผัสสีเขียว ความล้าทางสายตาและใจมักจะคลายตัวลงอย่างนุ่มนวล',
      'ความรู้สึกหลักของสีเขียวคือความร่มเย็น ผ่อนคลาย และสมดุล เหมือนได้เดินเล่นใต้ร่มไม้ใหญ่ในวันที่อากาศกำลังพอดี ไม่รีบร้อนและไม่วุ่นวาย',
      'สำหรับคนที่ต้องการฟื้นฟูพลังใจอย่างค่อยเป็นค่อยไป สีเขียวเป็นเหมือนเพื่อนที่คอยปลอบโยนและช่วยให้ทุกอย่างกลับคืนสู่จังหวะที่เป็นธรรมชาติ',
    ],
  },
  {
    id: 'feel_purple',
    name: 'ป้ายแห่งสนธยาม่วงละมุน',
    title: 'ความรู้สึกของสีม่วง',
    x: 645,
    y: 1230,
    fillColor: 0xa87ffb,
    glowColor: 0xd8c2ff,
    lines: [
      'สีม่วงมักปรากฏในยามเย็นหรือช่วงเวลาที่แสงวันกำลังเปลี่ยนผ่าน ให้ความรู้สึกนุ่มลึก สงบละมุน และชวนให้จินตนาการโลดแล่นไปอย่างมีเสน่ห์',
      'ผู้คนจำนวนไม่น้อยรู้สึกว่าสีม่วงช่วยเชื่อมโยงอารมณ์เข้ากับความละเมียดละไม ความคิดคำนึง และความสงบเงียบที่ลึกซึ้งภายในใจ',
      'เมื่อได้ลองซึมซับสีม่วงอย่างตั้งใจ จะพบว่าความนุ่มนวลของมันช่วยให้เราได้อยู่กับตัวเองอย่างอ่อนโยนและเข้าใจความรู้สึกที่ซ่อนอยู่ได้ดีขึ้น',
    ],
  },
];

const SUBQUEST1_COLOR_ITEMS = [
  {
    id: 'warm_red',
    tone: 'warm',
    name: 'ผลึกแดงเพลิง',
    colorName: 'สีแดง (Red)',
    x: 615,
    y: 440,
    fillColor: 0xff5964,
    glowColor: 0xff9aa2,
    lesson:
      'ได้ "ผลึกแดงเพลิง" แล้ว! สีแดงอยู่ในวรรณะร้อน — สดใส โดดเด่น และปลุกพลังความตื่นเต้นได้ดีสุดๆ!',
  },
  {
    id: 'warm_orange',
    tone: 'warm',
    name: 'เกสรส้มสุก',
    colorName: 'สีส้ม (Orange)',
    x: 1660,
    y: 545,
    fillColor: 0xff9f43,
    glowColor: 0xffcf99,
    lesson:
      'จับ "เกสรส้มสุก" ได้แล้ว! สีส้มเป็นสีวรรณะร้อนที่ทั้งอบอุ่น ร่าเริง และดูเป็นกันเองแบบสุดๆ!',
  },
  {
    id: 'warm_yellow',
    tone: 'warm',
    name: 'กลีบเหลืองอร่าม',
    colorName: 'สีเหลือง (Yellow)',
    x: 920,
    y: 1165,
    fillColor: 0xffe047,
    glowColor: 0xfff3a8,
    lesson:
      'เยี่ยมเลย! "กลีบเหลืองอร่าม" คือสีวรรณะร้อนที่สว่างสดใส สื่อถึงความร่าเริงและพลังบวกเต็มเปี่ยม!',
  },
  {
    id: 'cool_blue',
    tone: 'cool',
    name: 'หยดน้ำฟ้าใส',
    colorName: 'สีฟ้า-น้ำเงิน (Blue)',
    x: 1120,
    y: 355,
    fillColor: 0x4da6ff,
    glowColor: 0xa6d5ff,
    lesson:
      'เก็บ "หยดน้ำฟ้าใส" ได้แล้วล่ะ~ สีฟ้ากับสีน้ำเงินอยู่ในวรรณะเย็น ให้ความรู้สึกสงบ โปร่งโล่ง แล้วก็น่าเชื่อถือนะ~',
  },
  {
    id: 'cool_green',
    tone: 'cool',
    name: 'ใบไม้เขียวมรกต',
    colorName: 'สีเขียว (Green)',
    x: 335,
    y: 545,
    fillColor: 0x3dd598,
    glowColor: 0x9ef5d0,
    lesson:
      'ได้ "ใบไม้เขียวมรกต" แล้วนะ~ สีเขียวอยู่ในวรรณะเย็น ให้ความรู้สึกผ่อนคลาย สบายตา แล้วก็เป็นธรรมชาติ~',
  },
  {
    id: 'cool_purple',
    tone: 'cool',
    name: 'กลีบม่วงละมุน',
    colorName: 'สีม่วง (Purple)',
    x: 410,
    y: 745,
    fillColor: 0xa87ffb,
    glowColor: 0xd8c2ff,
    lesson:
      'แล้วก็นี่ "กลีบม่วงละมุน"~ สีม่วงในโทนเย็นให้ความรู้สึกนุ่มลึก ละมุน แล้วก็สงบชวนฝันน้า~',
  },
];

const SUBQUEST3_HARMONY_SHRINES = [
  {
    id: 'harmony_north_west',
    name: 'แท่นคริสตัลแห่งแสงอุ่น (ตะวันตกเฉียงเหนือ)',
    title: 'หลักการจัดสมดุลสี 70 : 30',
    x: 420,
    y: 350,
    primaryColor: 0x4da6ff,
    accentColor: 0xff9f43,
    lines: [
      'คริสตัลส่องแสงสองสีสลับกันอย่างลงตัว: พื้นที่สีฟ้าสงบ 70% โอบล้อมจุดสีส้มอบอุ่น 30%',
      'เคล็ดลับของความสมดุล: หากใช้สีโทนร้อนและโทนเย็นในปริมาณเท่ากัน (50:50) ดวงตาจะรู้สึกสับสนและแย่งจุดเด่นกัน',
      'การกำหนด "สีหลัก" 70% และ "สีเน้น" 30% จะช่วยให้ภาพรวมมีเอกภาพและน่ามองยิ่งขึ้น!',
    ],
  },
  {
    id: 'harmony_north_east',
    name: 'แท่นคริสตัลคู่ตรงข้าม (ตะวันออกเฉียงเหนือ)',
    title: 'พลังของสีคู่ตรงข้าม (Complementary)',
    x: 1680,
    y: 310,
    primaryColor: 0x3dd598,
    accentColor: 0xff5964,
    lines: [
      'แท่นศิลานี้เปล่งประกายสีเขียวชอุ่มตัดกับผลึกสีแดงสดอย่างโดดเด่น',
      'สีคู่ตรงข้าม เช่น แดง-เขียว หรือ น้ำเงิน-ส้ม จะช่วยขับเน้นซึ่งกันและกันให้ดูมีพลังสูงสุด',
      'เทคนิคสำคัญคือลดความสดหรือพื้นที่ของสีใดสีหนึ่งลง เพื่อไม่ให้เกิดความรู้สึกขัดแย้งรุนแรงจนเกินไป',
    ],
  },
  {
    id: 'harmony_south_west',
    name: 'แท่นคริสตัลกลมกลืน (ตะวันตกเฉียงใต้)',
    title: 'สีข้างเคียง (Analogous Harmony)',
    x: 340,
    y: 1210,
    primaryColor: 0xffe047,
    accentColor: 0xff9f43,
    lines: [
      'แสงสีเหลืองนวลไหลรวมเข้ากับสีส้มละมุนได้อย่างเป็นธรรมชาติไร้รอยต่อ',
      'การใช้สีที่อยู่ติดกันในวงจรสี (เช่น เหลือง-ส้ม-แดง หรือ ฟ้า-เขียว) จะสร้างบรรยากาศที่กลมกลืนและผ่อนคลายสายตา',
      'เหมาะสำหรับการสร้างอารมณ์ที่ต่อเนื่องและนุ่มนวลให้กับพื้นที่หรือเรื่องราว',
    ],
  },
  {
    id: 'harmony_south_east',
    name: 'แท่นคริสตัลเอกภาพ (ตะวันออกเฉียงใต้)',
    title: 'จุดรวมสายตาของหมู่บ้านรูบิซ่า',
    x: 1660,
    y: 1240,
    primaryColor: 0xa87ffb,
    accentColor: 0xffe047,
    lines: [
      'ผลึกสีม่วงลึกลับส่องประกายรับกับแสงสีเหลืองทองตรงใจกลางแท่นบูชา',
      'เมื่อเข้าใจทั้ง "วรรณะสี" "ความรู้สึกของสี" และ "ความสมดุล" แล้ว สีสันทั้งหมดในหมู่บ้านรูบิซ่าก็พร้อมจะตื่นขึ้นอย่างสมบูรณ์!',
      'คริสตัลทั้ง 4 ทิศเชื่อมต่อพลังงานเข้าด้วยกันแล้ว รีบกลับไปรายงานลูมิแอร์ได้เลย!',
    ],
  },
];

const VILLAGE_EXIT_GATE_POS = { x: 2110, y: 550 };

function resolveAudioUrl(url) {
  if (!url || typeof url !== 'string') return '';
  const clean = url.trim();
  if (!clean) return '';
  const driveMatch =
    clean.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    clean.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (driveMatch && driveMatch[1]) {
    return `https://drive.google.com/uc?export=download&id=${driveMatch[1]}`;
  }
  return clean;
}

export class GameScene extends Phaser.Scene {
  constructor() {
    super('World');
    this.saveSystem = new SaveSystem();
    this.stats = {
      level: 1,
      exp: 0,
      nextExp: 100,
      hp: 100,
      maxHp: 100,
      mp: 30,
      maxMp: 30,
      gold: 0,
      potions: 2,
    };
  }

  preload() {
    this.load.setCORS('anonymous');
    this.load.image('tx_woods_16', './free_pixel_16_woods.png');

    if (ELDER_SPRITE_URL && !this.textures.exists('npc_elder_external')) {
      this.load.image('npc_elder_external', ELDER_SPRITE_URL);
    }
    if (FLAMIE_SPRITE_URL && !this.textures.exists('npc_flamie_external')) {
      this.load.image('npc_flamie_external', FLAMIE_SPRITE_URL);
    }
    if (LUNARIS_SPRITE_URL && !this.textures.exists('npc_lunaris_external')) {
      this.load.image('npc_lunaris_external', LUNARIS_SPRITE_URL);
    }
    if (ROMAN_SPRITE_URL && !this.textures.exists('npc_roman_external')) {
      this.load.image('npc_roman_external', ROMAN_SPRITE_URL);
    }
    this.load.on('loaderror', (file) => {
      console.warn('โหลดไฟล์ไม่สำเร็จ (ใช้กราฟิกสำรองแทน):', file.key);
    });
  }

  sanitizeCoord(val, fallback, min, max) {
    const num = Number(val);
    if (!Number.isFinite(num)) return fallback;
    return Math.min(max, Math.max(min, num));
  }

  create() {
    try {
      this.cameras.main.setBackgroundColor('#88d482');
      this.cameras.main.setRoundPixels(true);
      this.cameras.main.setZoom(1);
      this.cameras.main.fadeIn(160, 0, 0, 0);
      this.cameras.main.resetFX();
      this.cameras.main.setAlpha(1);
      this.cameras.main.setVisible(true);
      this.scale.refresh();
      [
        'tx_woods_16',
        'npc_elder_external',
        'npc_flamie_external',
        'npc_lunaris_external',
        'npc_roman_external',
      ].forEach((k) => {
        if (this.textures.exists(k)) {
          this.textures.get(k).setFilter(Phaser.Textures.FilterMode.NEAREST);
        }
      });
      const saved = this.saveSystem.load() || {};
      this.selectedCharacter =
        saved.character ||
        (saved.playerGender
          ? { id: saved.playerGender, gender: saved.playerGender }
          : null);

      if (saved.stats && typeof saved.stats === 'object') {
        this.stats = { ...this.stats, ...saved.stats };
      }

      this.quests = new QuestSystem();
      this.quests.lumierePassedToTwins = false;
      this.quests.subQuest1Accepted = false;
      this.quests.subQuest1Completed = false;
      this.quests.collectedColorItems = [];
      this.quests.subQuest2Unlocked = false;
      this.quests.subQuest2Accepted = false;
      this.quests.subQuest2Completed = false;
      this.quests.exploredColorSpots = [];
      this.quests.romanIntroShown = false;
      this.quests.subQuest3Unlocked = false;
      this.quests.subQuest3Accepted = false;
      this.quests.subQuest3Completed = false;
      this.quests.activatedHarmonyShrines = [];
      this.quests.lumiereQuest3IntroShown = false;
      this.quests.zaniteDefeated = false;
      this.quests.zaniteSpawned = false;
      if (saved.quests && typeof saved.quests === 'object') {
        Object.assign(this.quests, saved.quests);
        if (!this.quests.talkedToElder || (this.quests.slimesDefeated || 0) < 1) {
          this.quests.lumierePassedToTwins = false;
          this.quests.subQuest1Accepted = false;
          this.quests.subQuest1Completed = false;
        }
        if (!Array.isArray(this.quests.collectedColorItems)) {
          this.quests.collectedColorItems = [];
        }
        if (!Array.isArray(this.quests.exploredColorSpots)) {
          this.quests.exploredColorSpots = [];
        }
        if (!Array.isArray(this.quests.activatedHarmonyShrines)) {
          this.quests.activatedHarmonyShrines = [];
        }
        if (!this.quests.subQuest1Completed) {
          this.quests.subQuest2Unlocked = false;
          this.quests.subQuest2Accepted = false;
          this.quests.subQuest2Completed = false;
        }
        if (!this.quests.subQuest2Completed) {
          this.quests.subQuest3Unlocked = false;
          this.quests.subQuest3Accepted = false;
          this.quests.subQuest3Completed = false;
        }
        if (!this.quests.subQuest3Completed) {
          this.quests.zaniteSpawned = false;
          this.quests.zaniteDefeated = false;
        }
      }

      this.drawWorld();

      const hudEl = document.querySelector('.hud');
      if (hudEl) hudEl.style.display = '';

      const startX = Math.round(this.sanitizeCoord(saved.x, 480, 60, 2140));
      const startY = Math.round(this.sanitizeCoord(saved.y, 330, 60, 1540));

      this.player = new PlayerSystem(this, startX, startY, this.selectedCharacter);
      if (this.player?.sprite) {
        if (this.player.sprite.texture) {
          this.player.sprite.texture.setFilter(Phaser.Textures.FilterMode.NEAREST);
        }
        if (this.obstacles) {
          this.physics.add.collider(this.player.sprite, this.obstacles);
        }
        this.cameras.main.startFollow(this.player.sprite, true, 0.16, 0.16);
      }

      this.cameras.main.setBounds(0, 0, 2200, 1600);
      this.physics.world.setBounds(0, 0, 2200, 1600);

      this.keys = this.input.keyboard.addKeys({
        up: Phaser.Input.Keyboard.KeyCodes.UP,
        down: Phaser.Input.Keyboard.KeyCodes.DOWN,
        left: Phaser.Input.Keyboard.KeyCodes.LEFT,
        right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
        w: Phaser.Input.Keyboard.KeyCodes.W,
        a: Phaser.Input.Keyboard.KeyCodes.A,
        s: Phaser.Input.Keyboard.KeyCodes.S,
        d: Phaser.Input.Keyboard.KeyCodes.D,
        e: Phaser.Input.Keyboard.KeyCodes.E,
        space: Phaser.Input.Keyboard.KeyCodes.SPACE,
      });

      this.ui = window.chromaUI;
      this.setupDialoguePortraitSystem();
      this.setupTouchControls();
      this.battle = new BattleSystem(this);
      this.zaniteBoss = new ZaniteBossSystem(this);
      this.nearby = null;
      this.nearbyItem = null;
      this.nearbySpot = null;
      this.nearbyShrine = null;
      this.interactCooldown = 0;

      const dpr = Math.max(window.devicePixelRatio || 1, 2);

      const titleTxt = this.add
        .text(28, 22, '✦ หมู่บ้านรูบิซ่า', {
          fontFamily: 'Prompt',
          fontSize: '18px',
          color: '#ffffff',
          stroke: '#587d64',
          strokeThickness: 4,
        })
        .setScrollFactor(0)
        .setDepth(50);
      titleTxt.setResolution?.(dpr);

      this.subTxt = this.add
        .text(28, 52, '', {
          fontFamily: 'Prompt',
          fontSize: '11px',
          color: '#ffffff',
          stroke: '#587d64',
          strokeThickness: 3,
        })
        .setScrollFactor(0)
        .setDepth(50);
      this.subTxt.setResolution?.(dpr);

      this.interactHintTxt = this.add
        .text(0, 0, '', {
          fontFamily: 'Prompt',
          fontSize: '11px',
          color: '#fff9db',
          backgroundColor: 'rgba(34, 22, 54, 0.82)',
          padding: { x: 8, y: 4 },
        })
        .setOrigin(0.5)
        .setDepth(60)
        .setVisible(false);
      this.interactHintTxt.setResolution?.(dpr);

      this.refreshHUD();
      this.syncSubQuest1ItemsVisibility();
      this.syncSubQuest3Visibility();
      this.updateQuest();

      this.introSeen = Boolean(saved.introSeen);
      if (!this.introSeen && this.ui?.say) {
        this.time.delayedCall(180, () => {
          if (!this.scene?.isActive('World')) return;
          this.ui.say(
            'เสียงแห่งคริสตัล',
            [
              'ผู้กอบกู้... ในที่สุดเจ้าก็มาถึงหมู่บ้านรูบิซ่า',
              'สีสันรอบกายกำลังเลือนหายไปทีละน้อย แสงแห่งชีวิตต้องการผู้เข้ามาปลุกมันอีกครั้ง',
              'ลองเดินเข้าไปพูดคุยกับ "ลูมิแอร์" เอลว์ผู้นำหมู่บ้านที่อยู่ใกล้ๆ ดูสิ',
            ],
            () => {
              this.introSeen = true;
              this.saveGame();
            }
          );
        });
      }

      if (!this._visibilityHooked) {
        this._visibilityHooked = true;
        document.addEventListener('visibilitychange', () => {
          if (document.hidden && this.scene?.isActive('World')) {
            this.saveGame();
          }
        });
      }
    } catch (err) {
      console.error('เกิดข้อผิดพลาดใน GameScene.create():', err);
      const { width, height } = this.scale;
      this.cameras.main.setBackgroundColor('#241b38');
      this.add
        .text(
          width / 2,
          height / 2 - 20,
          'กำลังกู้คืนหน้าจอเกม... กดเพื่อกลับสู่หน้าหลัก',
          {
            fontFamily: 'Prompt, sans-serif',
            fontSize: '18px',
            color: '#ffffff',
          }
        )
        .setOrigin(0.5);

      const backBtn = this.add
        .text(width / 2, height / 2 + 24, 'กลับหน้าหลัก', {
          fontFamily: 'Prompt, sans-serif',
          fontSize: '16px',
          color: '#ffe699',
          backgroundColor: '#593a88',
          padding: { x: 20, y: 10 },
        })
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true });

      backBtn.on('pointerdown', () => {
        this.saveSystem.clear();
        this.scene.start('TitleScene');
      });
    }
  }

  findPortraitTargetContainer(dialogueEl) {
    const cgScene = dialogueEl.querySelector('.cg-scene');
    if (cgScene) return cgScene;
    const candidates = dialogueEl.querySelectorAll(
      '[class*="card"], [class*="panel"], [class*="modal"], [class*="dialogue-box"], [class*="vn"], [class*="scene"]'
    );
    for (const el of candidates) {
      const rect = el.getBoundingClientRect();
      if (rect.width >= 320 && rect.height >= 240) {
        return el;
      }
    }
    return dialogueEl;
  }

  injectDialogueFrameStyles() {
    const existing = document.getElementById('chroma-custom-dialogue-styles');
    if (existing) existing.remove();
    const style = document.createElement('style');
    style.id = 'chroma-custom-dialogue-styles';
    style.textContent = `
      .dialogue-frame.chroma-themed-frame {
        position: absolute !important;
        left: 50% !important;
        right: auto !important;
        bottom: 16px !important;
        transform: translateX(-50%) !important;
        width: min(92vw, 960px) !important;
        max-height: 42dvh !important;
        height: auto !important;
        aspect-ratio: 1000 / 356 !important;
        min-width: 0 !important;
        min-height: 0 !important;
        padding: 0 !important;
        margin: 0 !important;
        background: transparent !important;
        border: none !important;
        border-radius: 0 !important;
        outline: none !important;
        box-shadow: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        overflow: visible !important;
        pointer-events: auto !important;
        z-index: 40 !important;
      }
      @media (orientation: landscape) and (max-height: 540px) {
        .dialogue-frame.chroma-themed-frame {
          width: min(82vw, calc(46dvh * (1000 / 356))) !important;
          max-height: 46dvh !important;
          bottom: 18px !important;
        }
      }
      .dialogue-frame.chroma-themed-frame::before,
      .dialogue-frame.chroma-themed-frame::after,
      .dialogue-frame.chroma-themed-frame .frame-gem {
        display: none !important;
        content: none !important;
      }
      .dialogue-frame.chroma-themed-frame .chroma-frame-bg {
        display: block !important;
        position: absolute !important;
        inset: 0 !important;
        width: 100% !important;
        height: 100% !important;
        object-fit: fill !important;
        pointer-events: none !important;
        user-select: none !important;
        z-index: 0 !important;
        filter: drop-shadow(0 8px 18px rgba(24, 14, 42, 0.38));
      }
      .dialogue-frame.chroma-themed-frame #speaker,
      .dialogue-frame.chroma-themed-frame .speaker {
        position: absolute !important;
        top: 17.5% !important;
        left: 14.5% !important;
        width: 22.5% !important;
        height: 12% !important;
        min-width: 0 !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        margin: 0 !important;
        padding: 0 8px !important;
        color: #fff6e5 !important;
        font-weight: 600 !important;
        font-size: clamp(11px, 1.5vw, 18px) !important;
        line-height: 1.15 !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        text-shadow: 0 1px 4px rgba(28, 16, 48, 0.9) !important;
        background: transparent !important;
        border: none !important;
        pointer-events: none !important;
        z-index: 2 !important;
      }
      .dialogue-frame.chroma-themed-frame #dialogue-text {
        position: absolute !important;
        top: 56% !important;
        left: 14.5% !important;
        width: 72% !important;
        max-height: 36% !important;
        transform: translateY(-50%) !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: center !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        color: #2f2342 !important;
        font-size: clamp(11px, 1.55vw, 19px) !important;
        line-height: 1.35 !important;
        text-align: left !important;
        overflow-y: auto !important;
        pointer-events: auto !important;
        z-index: 2 !important;
      }
      .dialogue-frame.chroma-themed-frame .dialogue-controls {
        position: absolute !important;
        bottom: 12% !important;
        right: 10.5% !important;
        margin: 0 !important;
        padding: 0 !important;
        display: flex !important;
        align-items: center !important;
        justify-content: flex-end !important;
        gap: 8px !important;
        pointer-events: auto !important;
        z-index: 10 !important;
      }
      .dialogue-frame.chroma-themed-frame .dialogue-controls button {
        font-size: clamp(11px, 1.1vw, 14px) !important;
        line-height: 1.2 !important;
        padding: 5px 11px !important;
        border-radius: 8px !important;
        pointer-events: auto !important;
        touch-action: manipulation !important;
      }
      @media (orientation: landscape) and (max-height: 540px) {
        .hud,
        [class*="sidebar"],
        [class*="quest-panel"],
        [class*="adventure-log"] {
          max-width: min(32vw, 240px) !important;
          max-height: 58dvh !important;
          overflow-y: auto !important;
          font-size: 12px !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  setupDialoguePortraitSystem() {
    if (!this.ui || !this.ui.dialogue || this.ui._portraitHooked) return;
    this.ui._portraitHooked = true;

    this.injectDialogueFrameStyles();

    const preloadUrls = [
      ELDER_PORTRAIT_URL,
      ELDER_FRAME_URL,
      ...LUMIERE_OPENING_SCENES.map((s) => s.portraitUrl),
      ...Object.values(TWINS_PORTRAITS),
      ...Object.values(ROMAN_PORTRAITS),
      ...Object.values(ZANITE_PORTRAITS),
    ];
    preloadUrls.forEach((url) => {
      if (url) {
        const img = new Image();
        img.decoding = 'async';
        img.src = url;
      }
    });

    this.ui.portraits = {
      [LUMIERE_SPEAKER_NAME]: ELDER_PORTRAIT_URL,
      ...(this.ui.portraits || {}),
    };

    this.ui.dialogueThemes = {
      [LUMIERE_SPEAKER_NAME]: {
        frameUrl: ELDER_FRAME_URL,
        speakerColor: '#fff6e5',
        textColor: '#2f2342',
      },
      ...(this.ui.dialogueThemes || {}),
    };

    const portraitWrap = document.createElement('div');
    portraitWrap.id = 'chroma-portrait-layer';
    Object.assign(portraitWrap.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      borderRadius: 'inherit',
      overflow: 'hidden',
      pointerEvents: 'none',
      opacity: '0',
      transition: 'opacity 0.16s ease',
      zIndex: '1',
      backgroundColor: '#1b1429',
    });

    const portraitImg = document.createElement('img');
    portraitImg.id = 'chroma-portrait-img';
    Object.assign(portraitImg.style, {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: '46% 18%',
      display: 'block',
    });

    const gradientMask = document.createElement('div');
    Object.assign(gradientMask.style, {
      position: 'absolute',
      inset: '0',
      background:
        'linear-gradient(to bottom, rgba(24,18,38,0.04) 0%, rgba(24,18,38,0.0) 56%, rgba(28,20,44,0.45) 82%, rgba(28,20,44,0.72) 100%)',
    });

    portraitWrap.appendChild(portraitImg);
    portraitWrap.appendChild(gradientMask);

    if (!this._voicePlayer) {
      this._voicePlayer = new Audio();
      this._voicePlayer.preload = 'auto';
    }

    let activeSpeaker = null;
    let activeLinePortraits = null;
    let activeLineAudios = null;
    let pendingAudioUrl = '';

    const stopVoice = () => {
      pendingAudioUrl = '';
      if (this._voicePlayer) {
        try {
          this._voicePlayer.pause();
          this._voicePlayer.currentTime = 0;
        } catch (_) {}
      }
    };

    const playAudioForLine = (idx) => {
      const rawUrl = Array.isArray(activeLineAudios)
        ? activeLineAudios[idx]
        : '';
      const resolved = resolveAudioUrl(rawUrl);
      if (!resolved) {
        stopVoice();
        return;
      }
      pendingAudioUrl = resolved;
      try {
        this._voicePlayer.pause();
        this._voicePlayer.src = resolved;
        this._voicePlayer.currentTime = 0;
        const p = this._voicePlayer.play();
        if (p && typeof p.catch === 'function') {
          p.catch((err) => {
            console.warn('เล่นเสียงบทสนทนาไม่สำเร็จ:', resolved, err);
          });
        }
      } catch (err) {
        console.warn('เกิดข้อผิดพลาดระหว่างเล่นเสียง:', err);
      }
    };

    const unlockVoiceOnGesture = () => {
      if (pendingAudioUrl && this._voicePlayer && this._voicePlayer.paused) {
        this._voicePlayer.play().catch(() => {});
      }
    };
    if (!this._voiceGestureHooked) {
      this._voiceGestureHooked = true;
      window.addEventListener('pointerdown', unlockVoiceOnGesture, { passive: true });
      window.addEventListener('keydown', unlockVoiceOnGesture, { passive: true });
    }

    const updateForCurrentLine = () => {
      const idx = this.ui.index || 0;
      const lineUrl = Array.isArray(activeLinePortraits)
        ? activeLinePortraits[idx]
        : null;
      const url = lineUrl || this.ui.portraits?.[activeSpeaker];
      if (url) {
        portraitImg.src = url;
        portraitWrap.style.opacity = '1';
      } else {
        portraitWrap.style.opacity = '0';
      }
      playAudioForLine(idx);
    };

    const applyDialogueTheme = (speaker) => {
      const frameEl = this.ui.dialogue.querySelector('.dialogue-frame');
      if (!frameEl) return;

      const theme = this.ui.dialogueThemes?.[speaker];
      let frameBgImg = frameEl.querySelector('.chroma-frame-bg');

      if (theme && theme.frameUrl) {
        if (!frameBgImg) {
          frameBgImg = document.createElement('img');
          frameBgImg.className = 'chroma-frame-bg';
          frameEl.insertBefore(frameBgImg, frameEl.firstChild);
        }
        frameBgImg.src = theme.frameUrl;
        frameBgImg.style.display = 'block';
        frameEl.classList.add('chroma-themed-frame');

        const speakerEl = frameEl.querySelector('.speaker');
        const textEl = frameEl.querySelector('#dialogue-text');
        if (speakerEl && theme.speakerColor) {
          speakerEl.style.color = theme.speakerColor;
        }
        if (textEl && theme.textColor) {
          textEl.style.color = theme.textColor;
        }
      } else {
        frameEl.classList.remove('chroma-themed-frame');
        if (frameBgImg) frameBgImg.style.display = 'none';

        const speakerEl = frameEl.querySelector('.speaker');
        const textEl = frameEl.querySelector('#dialogue-text');
        if (speakerEl) speakerEl.style.removeProperty('color');
        if (textEl) textEl.style.removeProperty('color');
      }
    };

    const mountPortrait = () => {
      const target = this.findPortraitTargetContainer(this.ui.dialogue);

      if (getComputedStyle(target).position === 'static') {
        target.style.position = 'relative';
      }
      target.style.overflow = 'hidden';

      Array.from(target.children).forEach((child) => {
        if (child !== portraitWrap) {
          if (getComputedStyle(child).position === 'static') {
            child.style.position = 'relative';
          }
          const isInteractiveDialogue =
            child.classList?.contains('dialogue-frame') ||
            child.querySelector?.('.dialogue-controls, #dialogue-text');
          if (!child.style.zIndex) {
            child.style.zIndex = isInteractiveDialogue ? '25' : '2';
          }
          if (isInteractiveDialogue) {
            child.style.pointerEvents = 'auto';
          }
        }
      });

      if (portraitWrap.parentElement !== target) {
        target.insertBefore(portraitWrap, target.firstChild);
      }
    };

    const restorePortrait = () => {
      stopVoice();
      activeSpeaker = null;
      activeLinePortraits = null;
      activeLineAudios = null;
      portraitWrap.style.opacity = '0';
      applyDialogueTheme(null);
      this.syncTouchControlsVisibility?.();
    };

    const originalRenderLine = this.ui.renderLine.bind(this.ui);
    this.ui.renderLine = () => {
      originalRenderLine();
      if (activeSpeaker) {
        updateForCurrentLine();
      }
    };

    const originalSay = this.ui.say.bind(this.ui);
    this.ui.say = (
      speaker,
      lines,
      onDone,
      linePortraits = null,
      lineAudios = null
    ) => {
      activeSpeaker = speaker;
      activeLinePortraits = linePortraits;
      activeLineAudios = lineAudios;
      const result = originalSay(speaker, lines, () => {
        restorePortrait();
        if (typeof onDone === 'function') onDone();
      });

      requestAnimationFrame(() => {
        mountPortrait();
        applyDialogueTheme(speaker);
        updateForCurrentLine();
        this.syncTouchControlsVisibility?.();
      });

      return result;
    };

    const originalHide = this.ui.hideDialogue?.bind(this.ui);
    if (originalHide) {
      this.ui.hideDialogue = () => {
        restorePortrait();
        return originalHide();
      };
    }
  }

  setupTouchControls() {
    if (this._touchControlsInitialized) return;
    this._touchControlsInitialized = true;

    const isTouchDevice =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.innerWidth <= 900;

    if (!document.getElementById('chroma-touch-controls-style')) {
      const style = document.createElement('style');
      style.id = 'chroma-touch-controls-style';
      style.textContent = `
        #chroma-touch-controls {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 900;
          display: none;
          user-select: none;
          -webkit-user-select: none;
          -webkit-touch-callout: none;
        }
        #chroma-touch-controls.is-active {
          display: block;
        }
        .chroma-dpad {
          position: fixed;
          left: 20px;
          bottom: 24px;
          width: 144px;
          height: 144px;
          pointer-events: auto;
          touch-action: none;
        }
        .chroma-pad-btn {
          position: absolute;
          width: 48px;
          height: 48px;
          border-radius: 14px;
          border: 1.5px solid rgba(255, 246, 229, 0.72);
          background: rgba(36, 24, 58, 0.72);
          color: #fff6e5;
          font-family: 'Prompt', sans-serif;
          font-size: 16px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(18, 10, 32, 0.35);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          touch-action: none;
          cursor: pointer;
        }
        .chroma-pad-btn:active,
        .chroma-pad-btn.is-pressed {
          transform: scale(0.94);
          background: rgba(139, 92, 246, 0.88);
          border-color: #ffe699;
        }
        .chroma-btn-up    { left: 48px; top: 0; }
        .chroma-btn-down  { left: 48px; bottom: 0; }
        .chroma-btn-left  { left: 0; top: 48px; }
        .chroma-btn-right { right: 0; top: 48px; }

        .chroma-action-pad {
          position: fixed;
          right: 22px;
          bottom: 28px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          pointer-events: auto;
          touch-action: none;
        }
        .chroma-act-btn {
          min-width: 78px;
          height: 52px;
          padding: 0 14px;
          border-radius: 16px;
          border: 1.5px solid rgba(255, 246, 229, 0.78);
          background: rgba(42, 27, 68, 0.78);
          color: #fff6e5;
          font-family: 'Prompt', sans-serif;
          font-size: 14px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          box-shadow: 0 4px 14px rgba(18, 10, 32, 0.38);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          touch-action: none;
          cursor: pointer;
        }
        .chroma-act-btn.space-btn {
          background: rgba(92, 53, 148, 0.84);
        }
        .chroma-act-btn:active,
        .chroma-act-btn.is-pressed {
          transform: scale(0.95);
          background: rgba(167, 112, 255, 0.92);
          border-color: #ffe699;
        }
        @media (max-width: 600px) {
          .chroma-dpad {
            left: 14px;
            bottom: 18px;
            transform: scale(0.92);
            transform-origin: bottom left;
          }
          .chroma-action-pad {
            right: 14px;
            bottom: 20px;
          }
          .chroma-act-btn {
            min-width: 72px;
            height: 48px;
            font-size: 13px;
          }
        }
        @media (orientation: landscape) and (max-height: 520px) {
          .chroma-dpad {
            left: 14px;
            bottom: 12px;
            transform: scale(0.82);
            transform-origin: bottom left;
          }
          .chroma-action-pad {
            right: 14px;
            bottom: 12px;
            transform: scale(0.86);
            transform-origin: bottom right;
          }
        }
      `;
      document.head.appendChild(style);
    }

    let wrap = document.getElementById('chroma-touch-controls');
    if (wrap) wrap.remove();

    wrap = document.createElement('div');
    wrap.id = 'chroma-touch-controls';
    wrap.innerHTML = `
      <div class="chroma-dpad" aria-label="ปุ่มควบคุมทิศทาง">
        <button type="button" class="chroma-pad-btn chroma-btn-up" data-dir="up" aria-label="เดินขึ้น">▲</button>
        <button type="button" class="chroma-pad-btn chroma-btn-left" data-dir="left" aria-label="เดินซ้าย">◀</button>
        <button type="button" class="chroma-pad-btn chroma-btn-right" data-dir="right" aria-label="เดินขวา">▶</button>
        <button type="button" class="chroma-pad-btn chroma-btn-down" data-dir="down" aria-label="เดินลง">▼</button>
      </div>
      <div class="chroma-action-pad" aria-label="ปุ่มแอ็กชัน">
        <button type="button" class="chroma-act-btn" data-action="e" aria-label="ปุ่ม E คุยหรือเก็บไอเท็ม"><b>E</b><span>คุย/เก็บ</span></button>
        <button type="button" class="chroma-act-btn space-btn" data-action="space" aria-label="ปุ่ม Space โจมตี"><b>Space</b><span>โจมตี</span></button>
      </div>
    `;
    const hostContainer = document.getElementById('app') || document.body;
    hostContainer.appendChild(wrap);

    this.syncTouchControlsVisibility = () => {
      const hasTouch =
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(pointer: coarse)').matches;
      const smallViewport = window.innerWidth <= 1024;
      const dialogueOpen =
        this.ui?.dialogue && !this.ui.dialogue.classList.contains('hidden');
      const battleOpen = this.battle?.active;

      if (
        (hasTouch || smallViewport || isTouchDevice) &&
        !dialogueOpen &&
        !battleOpen
      ) {
        wrap.classList.add('is-active');
      } else {
        wrap.classList.remove('is-active');
      }
    };

    this.syncTouchControlsVisibility();
    window.addEventListener('resize', this.syncTouchControlsVisibility);
    window.addEventListener('orientationchange', () => {
      setTimeout(() => this.syncTouchControlsVisibility?.(), 150);
    });

    const triggerJustDown = (keyObj) => {
      if (!keyObj) return;
      keyObj.isDown = true;
      keyObj._justDown = true;
      const origJustDown = Phaser.Input.Keyboard.JustDown;
      if (!Phaser.Input.Keyboard._chromaJustDownWrapped) {
        Phaser.Input.Keyboard._chromaJustDownWrapped = true;
        Phaser.Input.Keyboard.JustDown = (key) => {
          if (key && key._justDown) {
            key._justDown = false;
            return true;
          }
          return origJustDown.call(Phaser.Input.Keyboard, key);
        };
      }
    };

    const activePointers = new Map();

    const setDirState = (dir, pressed) => {
      if (!this.keys) return;
      if (dir === 'up') {
        if (this.keys.up) this.keys.up.isDown = pressed;
        if (this.keys.w) this.keys.w.isDown = pressed;
      } else if (dir === 'down') {
        if (this.keys.down) this.keys.down.isDown = pressed;
        if (this.keys.s) this.keys.s.isDown = pressed;
      } else if (dir === 'left') {
        if (this.keys.left) this.keys.left.isDown = pressed;
        if (this.keys.a) this.keys.a.isDown = pressed;
      } else if (dir === 'right') {
        if (this.keys.right) this.keys.right.isDown = pressed;
        if (this.keys.d) this.keys.d.isDown = pressed;
      }
    };

    const releasePointer = (pointerId) => {
      const info = activePointers.get(pointerId);
      if (!info) return;
      info.el.classList.remove('is-pressed');
      if (info.dir) {
        setDirState(info.dir, false);
      } else if (info.action === 'e' && this.keys?.e) {
        this.keys.e.isDown = false;
      } else if (info.action === 'space' && this.keys?.space) {
        this.keys.space.isDown = false;
      }
      activePointers.delete(pointerId);
    };

    wrap.querySelectorAll('button').forEach((btn) => {
      const dir = btn.dataset.dir || null;
      const action = btn.dataset.action || null;

      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        btn.setPointerCapture?.(e.pointerId);
        btn.classList.add('is-pressed');
        activePointers.set(e.pointerId, { el: btn, dir, action });

        if (dir) {
          setDirState(dir, true);
        } else if (action === 'e') {
          triggerJustDown(this.keys?.e);
        } else if (action === 'space') {
          triggerJustDown(this.keys?.space);
        }
      });

      btn.addEventListener('pointerup', (e) => {
        e.preventDefault();
        e.stopPropagation();
        releasePointer(e.pointerId);
      });

      btn.addEventListener('pointercancel', (e) => {
        releasePointer(e.pointerId);
      });

      btn.addEventListener('lostpointercapture', (e) => {
        releasePointer(e.pointerId);
      });
    });

    window.addEventListener('blur', () => {
      this._releaseAllTouchPointers = () => {
        Array.from(activePointers.keys()).forEach((id) => releasePointer(id));
      };
      Array.from(activePointers.keys()).forEach((id) => releasePointer(id));
    });
  }

  getVillageTreeCoords() {
    return [
      [130, 145], [265, 210], [430, 125], [540, 235], [990, 125], [1645, 230],
      [1350, 910], [200, 880], [480, 920], [1050, 930], [955, 190], [95, 680],
      [1760, 175], [1930, 310], [2040, 520], [1860, 760], [1980, 980], [1690, 1270],
      [1390, 1390], [1190, 1455], [620, 1400], [250, 1260], [175, 1040], [120, 840],
    ];
  }

  getVillageHouses() {
    return [
      { x: 650, y: 330, roofColor: 0xe88da8, roofDark: 0xb55a72, roofLight: 0xffb8cb, baseColor: 0xf5e3cc, pathDir: 'down' },
      { x: 900, y: 695, roofColor: 0xdca852, roofDark: 0xa47225, roofLight: 0xffd388, baseColor: 0xf0dfcc, pathDir: 'up' },
      { x: 320, y: 695, roofColor: 0x9b8dbf, roofDark: 0x67588b, roofLight: 0xc9bbf0, baseColor: 0xf5e8d8, pathDir: 'up' },
      { x: 1760, y: 390, roofColor: 0x76a3cc, roofDark: 0x416d95, roofLight: 0xacd2f5, baseColor: 0xf5edd8, pathDir: 'down' },
      { x: 1780, y: 1040, roofColor: 0xe08f62, roofDark: 0xa35c32, roofLight: 0xffb98f, baseColor: 0xf2e2cc, pathDir: 'down' },
      { x: 420, y: 1320, roofColor: 0x78ab78, roofDark: 0x467546, roofLight: 0xa3cca3, baseColor: 0xeae1cf, pathDir: 'up' },
      { x: 950, y: 330, roofColor: 0xe39a74, roofDark: 0xa66241, roofLight: 0xffc6a8, baseColor: 0xf6e7d4, pathDir: 'down' },
      { x: 1260, y: 400, roofColor: 0x8fb5db, roofDark: 0x567ba1, roofLight: 0xc2defa, baseColor: 0xf4eadc, pathDir: 'down' },
      { x: 1250, y: 710, roofColor: 0xd98ba5, roofDark: 0x9c556e, roofLight: 0xffbdd4, baseColor: 0xf5e5d0, pathDir: 'up' },
      { x: 1030, y: 1320, roofColor: 0xcba15c, roofDark: 0x916b2f, roofLight: 0xf5cf8e, baseColor: 0xf2e3cf, pathDir: 'up' },
    ];
  }

  getSignposts() {
    return [
      { x: 672, y: 468 }, { x: 896, y: 468 }, { x: 1612, y: 468 },
      { x: 672, y: 1096 }, { x: 1260, y: 468 }, { x: 1030, y: 1096 },
    ];
  }

  getStreetLamps() {
    return [
      { x: 678, y: 632 }, { x: 892, y: 632 }, { x: 1418, y: 468 }, { x: 1592, y: 632 },
      { x: 892, y: 1096 }, { x: 1418, y: 1236 }, { x: 1245, y: 468 }, { x: 1245, y: 632 },
    ];
  }

  getWoodenFences() {
    return [
      { x: 470, y: 468, count: 8 }, { x: 930, y: 468, count: 3 }, { x: 450, y: 632, count: 3 },
      { x: 930, y: 632, count: 9 }, { x: 1625, y: 632, count: 8 }, { x: 470, y: 1096, count: 8 },
      { x: 1090, y: 468, count: 6 }, { x: 1090, y: 1096, count: 7 },
    ];
  }

  isNearAnyHouse(x, y, minDx = 95, minDyTop = 120, minDyBottom = 85) {
    for (const h of this.getVillageHouses()) {
      const dx = Math.abs(x - h.x);
      const dy = y - h.y;
      if (dx < minDx && dy > -minDyTop && dy < minDyBottom) {
        return true;
      }
    }
    return false;
  }

  isOnMainPathOrPond(x, y) {
    const onHorizontalRoad = (y >= 460 && y <= 635) || (y >= 1090 && y <= 1240);
    const onVerticalRoad = (x >= 680 && x <= 890) || (x >= 1420 && x <= 1590);
    const onPond = x >= 1085 && x <= 1435 && y >= 95 && y <= 335;
    return onHorizontalRoad || onVerticalRoad || onPond;
  }

  createCleanTreeTexture() {
    const key = 'prop_clean_tree_v10';
    if (this.textures.exists(key)) return key;
    const srcTex = this.textures.get('tx_woods_16');
    if (!srcTex || srcTex.key === '__MISSING') return null; // เพิ่มบรรทัดนี้
    const img = srcTex?.getSourceImage?.();
    if (!img || !img.width || !img.height) return null;


    const sx = Math.max(0, Math.round(img.width * 0.785));
    const sy = Math.max(0, Math.round(img.height * 0.045));
    const sw = Math.min(img.width - sx, Math.round(img.width * 0.18));
    const sh = Math.min(img.height - sy, Math.round(img.height * 0.39));

    const canvas = document.createElement('canvas');
    canvas.width = sw * 2;
    canvas.height = sh * 2;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);

    const tex = this.textures.addCanvas(key, canvas);
    tex.setFilter(Phaser.Textures.FilterMode.NEAREST);
    return key;
  }

  createTwinTexture(type) {
    const extKey =
      type === 'warm' ? 'npc_flamie_external' : 'npc_lunaris_external';
    if (this.textures.exists(extKey)) {
      const extTex = this.textures.get(extKey);
      const img = extTex?.getSourceImage?.();
      if (img && img.width > 0 && img.height > 0) {
        const sharpKey = `${extKey}_sharp_v1`;
        if (this.textures.exists(sharpKey)) {
          return { key: sharpKey, isExternal: true };
        }
        const targetH = 112;
        const targetW = Math.max(
          1,
          Math.round((img.width / img.height) * targetH)
        );
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0, targetW, targetH);

        const sharpTex = this.textures.addCanvas(sharpKey, canvas);
        sharpTex.setFilter(Phaser.Textures.FilterMode.NEAREST);
        return { key: sharpKey, isExternal: true };
      }
    }

    const key = `npc_twin_${type}_16bit_v1`;
    if (this.textures.exists(key)) return { key, isExternal: false };

    const canvas = document.createElement('canvas');
    canvas.width = 36;
    canvas.height = 42;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const px = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };

    const isWarm = type === 'warm';
    const hairMain = isWarm ? '#ff7b54' : '#5aa9e6';
    const hairDark = isWarm ? '#c94a28' : '#2f6ea3';
    const hairLight = isWarm ? '#ffd166' : '#b8e0ff';
    const robeMain = isWarm ? '#ff9f43' : '#4d7cff';
    const robeTrim = isWarm ? '#fff099' : '#c9f0ff';

    px(9, 38, 18, 3, 'rgba(60, 48, 36, 0.35)');
    px(10, 21, 16, 16, robeMain);
    px(12, 22, 12, 14, robeTrim);
    px(14, 24, 8, 11, robeMain);
    px(8, 22, 3, 9, robeMain);
    px(25, 22, 3, 9, robeMain);
    px(8, 30, 3, 2, '#fae0ca');
    px(25, 30, 3, 2, '#fae0ca');
    px(11, 8, 14, 13, hairDark);
    px(12, 9, 12, 11, '#fae0ca');
    px(10, 5, 16, 6, hairMain);
    px(12, 6, 12, 2, hairLight);
    px(9, 8, 3, 10, hairMain);
    px(24, 8, 3, 10, hairMain);
    px(14, 14, 2, 2, isWarm ? '#b5381b' : '#1d4ed8');
    px(20, 14, 2, 2, isWarm ? '#b5381b' : '#1d4ed8');
    px(13, 37, 4, 3, '#3b2c47');
    px(19, 37, 4, 3, '#3b2c47');

    const tex = this.textures.addCanvas(key, canvas);
    tex.setFilter(Phaser.Textures.FilterMode.NEAREST);
    return { key, isExternal: false };
  }

  createRomanTexture() {
    if (this.textures.exists('npc_roman_external')) {
      const extTex = this.textures.get('npc_roman_external');
      const img = extTex?.getSourceImage?.();
      if (img && img.width > 0 && img.height > 0) {
        const sharpKey = 'npc_roman_external_sharp_v1';
        if (this.textures.exists(sharpKey)) {
          return { key: sharpKey, isExternal: true };
        }
        const targetH = 112;
        const targetW = Math.max(
          1,
          Math.round((img.width / img.height) * targetH)
        );
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0, targetW, targetH);

        const sharpTex = this.textures.addCanvas(sharpKey, canvas);
        sharpTex.setFilter(Phaser.Textures.FilterMode.NEAREST);
        return { key: sharpKey, isExternal: true };
      }
    }
    return { key: null, isExternal: false };
  }

  createElderTexture() {
    if (this.textures.exists('npc_elder_external')) {
      const extTex = this.textures.get('npc_elder_external');
      const img = extTex?.getSourceImage?.();
      if (img && img.width > 0) {
        const sharpKey = 'npc_elder_external_sharp_v5';
        if (this.textures.exists(sharpKey)) {
          return { key: sharpKey, isExternal: true };
        }
        const targetH = 112;
        const targetW = Math.max(
          1,
          Math.round((img.width / img.height) * targetH)
        );
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0, targetW, targetH);

        const sharpTex = this.textures.addCanvas(sharpKey, canvas);
        sharpTex.setFilter(Phaser.Textures.FilterMode.NEAREST);
        return { key: sharpKey, isExternal: true };
      }
    }

    const key = 'npc_elder_elf_16bit_v7';
    if (this.textures.exists(key)) return { key, isExternal: false };

    const canvas = document.createElement('canvas');
    canvas.width = 40;
    canvas.height = 44;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const px = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };

    px(10, 40, 20, 3, 'rgba(92, 74, 48, 0.35)');
    px(9, 10, 22, 23, '#574c6e');
    px(10, 11, 20, 21, '#e8e4f5');
    px(11, 12, 18, 19, '#cfc8e6');
    px(11, 22, 18, 18, '#2b1e38');
    px(12, 23, 16, 16, '#432d59');
    px(14, 23, 12, 16, '#261b33');
    px(18, 24, 4, 15, '#f5effa');
    px(19, 25, 2, 2, '#ffd97d');
    px(19, 27, 2, 2, '#9e82ff');
    px(19, 30, 2, 2, '#ffd97d');
    px(19, 32, 2, 2, '#9e82ff');
    px(9, 21, 22, 6, '#2b1e38');
    px(10, 22, 20, 4, '#593d75');
    px(10, 25, 20, 1, '#ffd97d');
    px(13, 18, 2, 10, '#f5f2ff');
    px(25, 18, 2, 10, '#dcd6f0');
    px(10, 16, 1, 4, '#ffd97d');
    px(10, 19, 1, 2, '#9e82ff');
    px(29, 16, 1, 4, '#ffd97d');
    px(29, 19, 1, 2, '#9e82ff');
    px(8, 13, 3, 2, '#f7d8be');
    px(29, 13, 3, 2, '#e3be9e');
    px(13, 9, 14, 12, '#3b2c47');
    px(14, 10, 12, 10, '#fae0ca');
    px(23, 10, 3, 10, '#e3be9e');
    px(11, 5, 18, 7, '#4c4263');
    px(12, 6, 16, 5, '#f7f5ff');
    px(13, 7, 14, 3, '#e3def2');
    px(15, 14, 2, 2, '#d99826');
    px(23, 14, 2, 2, '#d99826');
    px(14, 13, 4, 1, '#c99b42');
    px(14, 16, 4, 1, '#c99b42');
    px(18, 14, 4, 1, '#c99b42');
    px(22, 13, 4, 1, '#c99b42');
    px(22, 16, 4, 1, '#c99b42');
    px(13, 39, 5, 3, '#261b33');
    px(22, 39, 5, 3, '#261b33');
    px(14, 39, 3, 1, '#ffd97d');
    px(23, 39, 3, 1, '#ffd97d');

    const tex = this.textures.addCanvas(key, canvas);
    tex.setFilter(Phaser.Textures.FilterMode.NEAREST);
    return { key, isExternal: false };
  }

  getValidTreeCoords() {
    return this.getVillageTreeCoords().filter(
      ([x, y]) => !this.isOnMainPathOrPond(x, y) && !this.isNearAnyHouse(x, y)
    );
  }

  placeFullTrees() {
    const treeKey = this.createCleanTreeTexture();
    const validCoords = this.getValidTreeCoords();

    for (const [x, y] of validCoords) {
      if (treeKey) {
        this.add
          .image(x, y + 16, treeKey)
          .setOrigin(0.5, 0.88)
          .setScale(0.5)
          .setDepth(7);
      } else {
        const g = this.add.graphics().setDepth(7);
        g.fillStyle(0x986d50);
        g.fillRect(x - 6, y + 10, 12, 24);
        g.fillStyle(0x438d63);
        g.fillCircle(x, y, 20);
        g.fillStyle(0x6eb77a);
        g.fillCircle(x - 8, y - 7, 11);
        g.fillStyle(0x9ad38b);
        g.fillCircle(x + 7, y - 9, 8);
      }
    }
  }

  drawPixel16Paths(g) {
    g.fillStyle(0xebd8ab, 1);
    g.fillRect(0, 490, 2200, 120);
    g.fillRect(710, 0, 150, 1600);
    g.fillRect(1450, 0, 110, 1600);
    g.fillRect(0, 1120, 2200, 95);

    for (let x = 0; x < 2200; x += 8) {
      const stepA = ((x / 8) % 3) * 4;
      const stepB = ((x / 8 + 1) % 3) * 4;
      g.fillStyle(0xd9c191, 0.9);
      g.fillRect(x, 486 - stepA, 8, 4 + stepA);
      g.fillRect(x, 610, 8, 4 + stepB);

      const stepC = ((x / 8) % 2) * 4;
      g.fillRect(x, 1116 - stepC, 8, 4 + stepC);
      g.fillRect(x, 1215, 8, 4 + ((x / 8) % 3) * 3);
    }

    for (let y = 0; y < 1600; y += 8) {
      const stepV1 = ((y / 8) % 3) * 4;
      g.fillStyle(0xd9c191, 0.85);
      g.fillRect(706 - stepV1, y, 4 + stepV1, 8);
      g.fillRect(860, y, 4 + ((y / 8 + 1) % 3) * 4, 8);
    }

    for (let i = 0; i < 65; i++) {
      const px = ((i * 173) % 2120) + 40;
      const py = i % 2 === 0 ? 520 + ((i * 19) % 60) : 1140 + ((i * 13) % 50);
      g.fillStyle(0xdec593, 0.55);
      g.fillRect(px, py, 16, 4);
      g.fillStyle(0xf5e8c8, 0.55);
      g.fillRect(px + 4, py - 2, 10, 2);
    }

    g.fillStyle(0xd4b882, 0.8);
    for (let x = 8; x < 2200; x += 32) {
      g.fillRect(x, 548, 12, 3);
    }
  }

  drawCuteFlowersAndGrass(g) {
    const grassClumps = [
      [180, 195], [350, 265], [510, 185], [930, 195], [1630, 255],
      [215, 395], [595, 415], [965, 425], [1325, 415], [1685, 435],
      [215, 775], [545, 795], [930, 825], [1245, 765], [1645, 825],
      [295, 1025], [645, 1035], [1025, 1025], [1385, 1045], [1725, 1285],
    ];

    for (const [x, y] of grassClumps) {
      if (this.isOnMainPathOrPond(x, y) || this.isNearAnyHouse(x, y, 72, 95, 65)) {
        continue;
      }
      g.fillStyle(0x5da85c, 0.55);
      g.fillRect(x - 7, y + 1, 16, 3);
      g.fillStyle(0x3f7d47, 0.95);
      g.fillRect(x - 7, y - 4, 2, 5);
      g.fillRect(x - 3, y - 6, 2, 7);
      g.fillRect(x + 1, y - 5, 2, 6);
      g.fillRect(x + 5, y - 3, 2, 4);
      g.fillStyle(0x74cb72, 1);
      g.fillRect(x - 6, y - 3, 2, 4);
      g.fillRect(x - 2, y - 5, 2, 6);
      g.fillRect(x + 2, y - 4, 2, 5);
      g.fillRect(x + 6, y - 2, 2, 3);
    }

    const petalColors = [0xffb3de, 0xffe680, 0xb8e0ff, 0xe2c2ff];
    const centerColors = [0xfff8cc, 0xff9ebb, 0xffffff, 0xffe680];

    for (let i = 0; i < 210; i++) {
      const x = ((i * 193) % 2130) + 35;
      const y = ((i * 127) % 1530) + 35;
      if (this.isOnMainPathOrPond(x, y) || this.isNearAnyHouse(x, y, 70, 95, 65)) {
        continue;
      }

      const petal = petalColors[i % petalColors.length];
      const center = centerColors[i % centerColors.length];

      g.fillStyle(0x4b7752, 0.45);
      g.fillRect(x - 4, y - 2, 9, 7);

      g.fillStyle(petal, 0.98);
      g.fillRect(x - 3, y - 1, 2, 2);
      g.fillRect(x + 1, y - 1, 2, 2);
      g.fillRect(x - 1, y - 3, 2, 2);
      g.fillRect(x - 1, y + 1, 2, 2);

      g.fillStyle(center, 1);
      g.fillRect(x - 1, y - 1, 2, 2);
    }
  }

  drawSignpost(g, x, y) {
    g.fillStyle(0x5da85c, 0.55);
    g.fillRect(x - 9, y + 7, 18, 4);
    g.fillStyle(0x3b291e, 1);
    g.fillRect(x - 3, y - 2, 6, 11);
    g.fillStyle(0x8d6243, 1);
    g.fillRect(x - 2, y - 1, 4, 9);
    g.fillStyle(0x3b291e, 1);
    g.fillRect(x - 11, y - 15, 22, 14);
    g.fillStyle(0xc49263, 1);
    g.fillRect(x - 9, y - 13, 18, 10);
    g.fillStyle(0xdfb082, 1);
    g.fillRect(x - 8, y - 12, 14, 3);
    g.fillStyle(0x5c3d28, 1);
    g.fillRect(x - 5, y - 8, 8, 2);
    g.fillRect(x + 1, y - 9, 2, 4);
  }

  drawWoodenFence(g, startX, y, count) {
    const postSpacing = 18;
    const totalWidth = (count - 1) * postSpacing + 6;
    g.fillStyle(0x5da85c, 0.45);
    g.fillRect(startX - 4, y + 6, totalWidth + 4, 4);
    g.fillStyle(0x3b291e, 1);
    g.fillRect(startX, y - 10, totalWidth, 4);
    g.fillRect(startX, y - 3, totalWidth, 4);
    g.fillStyle(0xb88656, 1);
    g.fillRect(startX + 1, y - 9, totalWidth - 2, 2);
    g.fillRect(startX + 1, y - 2, totalWidth - 2, 2);

    for (let i = 0; i < count; i++) {
      const px = startX + i * postSpacing;
      g.fillStyle(0x3b291e, 1);
      g.fillRect(px - 1, y - 15, 8, 21);
      g.fillStyle(0xc89664, 1);
      g.fillRect(px, y - 14, 6, 19);
      g.fillStyle(0xe0b384, 1);
      g.fillRect(px + 1, y - 13, 2, 6);
    }
  }

  drawStreetLamp(g, x, y) {
    g.fillStyle(0xffe885, 0.16);
    g.fillCircle(x, y - 24, 18);
    g.fillStyle(0x5da85c, 0.55);
    g.fillRect(x - 6, y + 6, 12, 4);
    g.fillStyle(0x37313d, 1);
    g.fillRect(x - 5, y + 3, 10, 4);
    g.fillRect(x - 2, y - 18, 4, 22);
    g.fillStyle(0x635b6b, 1);
    g.fillRect(x - 1, y - 17, 2, 20);
    g.fillStyle(0x37313d, 1);
    g.fillRect(x - 7, y - 29, 14, 3);
    g.fillRect(x - 5, y - 26, 10, 9);
    g.fillStyle(0xfff099, 1);
    g.fillRect(x - 4, y - 25, 8, 7);
    g.fillStyle(0xffffff, 0.85);
    g.fillRect(x - 2, y - 24, 3, 3);
  }

  drawFlowerPot(g, x, y, flowerColor) {
    if (this.isOnMainPathOrPond(x, y)) return;
    g.fillStyle(0x5da85c, 0.6);
    g.fillEllipse(x, y + 7, 15, 5);
    g.fillStyle(0x3b6e44, 1);
    g.fillRect(x - 2, y - 5, 4, 4);
    g.fillStyle(0x5ab35c, 1);
    g.fillRect(x - 1, y - 5, 2, 4);
    g.fillStyle(0x523b4a, 0.75);
    g.fillRect(x - 5, y - 11, 10, 5);
    g.fillStyle(flowerColor, 1);
    g.fillRect(x - 4, y - 8, 3, 3);
    g.fillRect(x + 1, y - 8, 3, 3);
    g.fillRect(x - 1.5, y - 10, 3, 3);
    g.fillStyle(0xfff9cc, 1);
    g.fillRect(x - 1, y - 8, 2, 2);
    g.fillStyle(0x5c3728, 1);
    g.fillRect(x - 7, y - 4, 14, 10);
    g.fillStyle(0xc87d55, 1);
    g.fillRect(x - 5, y - 2, 10, 7);
    g.fillStyle(0xdc936b, 1);
    g.fillRect(x - 6, y - 3, 12, 2);
  }
  drawVillagePlazaAndDecor(g) {
    // 1. จัตุรัสวงกลมปูหินอ่อนตรงแยกกลางหมู่บ้าน (รอบๆ ลูมิแอร์)
    const cx = 785;
    const cy = 550;
    g.fillStyle(0xd6c7a9, 0.85);
    g.fillCircle(cx, cy, 88);
    g.lineStyle(3, 0xb8a382, 0.9);
    g.strokeCircle(cx, cy, 88);
    g.lineStyle(2, 0xf7eedc, 0.75);
    g.strokeCircle(cx, cy, 68);

    // 2. สะพานไม้เล็กๆ พาดผ่านขอบบ่อน้ำทางทิศเหนือ (x: 1260, y: 215)
    g.fillStyle(0x5c3c28, 1);
    g.fillRoundedRect(1225, 295, 70, 26, 4);
    g.fillStyle(0xa8754f, 1);
    for (let bx = 1230; bx < 1290; bx += 10) {
      g.fillRect(bx, 297, 8, 22);
    }
    g.fillStyle(0x7a5035, 1);
    g.fillRect(1225, 295, 70, 4);
    g.fillRect(1225, 317, 70, 4);

    // 3. แปลงดอกไม้ขอบไม้ (Flower Beds) ตามจุดต่างๆ
    const flowerBeds = [
      { x: 520, y: 445, col: 0xff8fab },
      { x: 1020, y: 445, col: 0xffd166 },
      { x: 520, y: 655, col: 0xa2d2ff },
      { x: 1020, y: 655, col: 0xc77dff },
      { x: 1300, y: 655, col: 0xff9f43 },
    ];
    for (const fb of flowerBeds) {
      g.fillStyle(0x4a3222, 1);
      g.fillRoundedRect(fb.x - 24, fb.y - 10, 48, 20, 4);
      g.fillStyle(0x3f6e45, 1);
      g.fillRect(fb.x - 21, fb.y - 7, 42, 14);
      g.fillStyle(fb.col, 1);
      for (let fx = fb.x - 16; fx <= fb.x + 16; fx += 8) {
        g.fillCircle(fx, fb.y - 2, 3);
        g.fillCircle(fx + 3, fb.y + 3, 2.5);
      }
    }

    // 4. ม้านั่งไม้ชมวิว (Benches)
    const benches = [
      { x: 700, y: 455 },
      { x: 870, y: 455 },
      { x: 1180, y: 335 },
      { x: 1340, y: 335 },
    ];
    for (const b of benches) {
      g.fillStyle(0x3b291e, 0.55);
      g.fillRoundedRect(b.x - 18, b.y + 4, 36, 7, 3);
      g.fillStyle(0x5c3c28, 1);
      g.fillRect(b.x - 16, b.y - 6, 32, 12);
      g.fillStyle(0xb88456, 1);
      g.fillRect(b.x - 15, b.y - 5, 30, 4);
      g.fillRect(b.x - 15, b.y + 1, 30, 4);
    }
  }

  spawnAmbientFireflies() {
    for (let i = 0; i < 24; i++) {
      const fx = Phaser.Math.Between(120, 2080);
      const fy = Phaser.Math.Between(120, 1480);
      const colors = [0xfff3b0, 0xbae6fd, 0xfbcfe8, 0xd8b4fe];
      const dot = this.add
        .circle(fx, fy, Phaser.Math.Between(2, 3), colors[i % colors.length], 0.75)
        .setDepth(15);

      this.tweens.add({
        targets: dot,
        x: fx + Phaser.Math.Between(-35, 35),
        y: fy + Phaser.Math.Between(-35, 35),
        alpha: { from: 0.2, to: 0.85 },
        duration: Phaser.Math.Between(2400, 4200),
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    }
  }


  drawHousePath(g, house) {
    const { x, y, pathDir } = house;
    const stepColor = 0xe3cca0;
    const borderColor = 0xb59868;
    const highlightColor = 0xf6e8ca;

    if (pathDir === 'down') {
      const startY = y + 44;
      const endY = 486;
      for (let py = startY; py <= endY; py += 12) {
        const offsetX = Math.sin(py * 0.08) * 3;
        g.fillStyle(borderColor, 0.85);
        g.fillRoundedRect(x - 10 + offsetX, py - 1, 20, 10, 3);
        g.fillStyle(stepColor, 0.98);
        g.fillRoundedRect(x - 9 + offsetX, py, 18, 8, 3);
        g.fillStyle(highlightColor, 0.85);
        g.fillRect(x - 6 + offsetX, py + 1, 10, 2);
      }
    } else if (pathDir === 'up') {
      const targetRoadY = y > 900 ? 1215 : 612;
      const startY = y - 36;
      const step = targetRoadY < startY ? -12 : 12;
      const count = Math.abs(Math.floor((targetRoadY - startY) / step));
      for (let i = 0; i <= count; i++) {
        const py = startY + i * step;
        const offsetX = Math.cos(py * 0.08) * 3;
        g.fillStyle(borderColor, 0.85);
        g.fillRoundedRect(x - 10 + offsetX, py - 1, 20, 10, 3);
        g.fillStyle(stepColor, 0.98);
        g.fillRoundedRect(x - 9 + offsetX, py, 18, 8, 3);
        g.fillStyle(highlightColor, 0.85);
        g.fillRect(x - 6 + offsetX, py + 1, 10, 2);
      }
    }
  }

  drawWorld() {
    const dpr = Math.max(window.devicePixelRatio || 1, 2);
    const bgKey = 'rubisa_village_bg_v1';

    // 1. วาดฉากหลังและถนนทั้งหมดลง Texture เพียงครั้งเดียว
    if (!this.textures.exists(bgKey)) {
      const g = this.make.graphics({ x: 0, y: 0, add: false });

      g.fillStyle(0x88d482, 1);
      g.fillRect(0, 0, 2200, 1600);

      for (let y = 0; y < 1600; y += 32) {
        for (let x = 0; x < 2200; x += 32) {
          const hash = (x * 7 + y * 13) % 17;
          if (hash < 3) {
            g.fillStyle(0x7ac775, 0.75);
            g.fillRect(x + 6, y + 6, 8, 6);
          } else if (hash < 6) {
            g.fillStyle(0xa4e699, 0.65);
            g.fillRect(x + 18, y + 14, 6, 4);
          }
        }
      }

      this.drawPixel16Paths(g);
      this.drawCuteFlowersAndGrass(g);
      this.drawVillagePlazaAndDecor(g);

      // บ่อน้ำ + ใบบัว
      g.fillStyle(0x4a8ea3, 0.9);
      g.fillRoundedRect(1106, 116, 308, 198, 46);
      g.fillStyle(0x77c8d7);
      g.fillRoundedRect(1110, 120, 300, 190, 45);
      g.lineStyle(5, 0xc3f4f0);
      g.strokeRoundedRect(1110, 120, 300, 190, 45);
      g.fillStyle(0xe8ffff, 0.7);
      g.fillRect(1145, 152, 28, 4);
      g.fillRect(1285, 236, 36, 4);

      const lilyPads = [
        { x: 1165, y: 185, hasFlower: true },
        { x: 1210, y: 245, hasFlower: false },
        { x: 1340, y: 175, hasFlower: true },
        { x: 1315, y: 265, hasFlower: false },
      ];
      for (const lp of lilyPads) {
        g.fillStyle(0x4ea868, 1);
        g.fillCircle(lp.x, lp.y, 12);
        g.fillStyle(0x74c686, 1);
        g.fillCircle(lp.x - 2, lp.y - 2, 9);
        if (lp.hasFlower) {
          g.fillStyle(0xffb3d9, 1);
          g.fillCircle(lp.x, lp.y - 2, 5);
          g.fillStyle(0xfff3b0, 1);
          g.fillCircle(lp.x, lp.y - 2, 2);
        }
      }

      for (const fence of this.getWoodenFences()) {
        this.drawWoodenFence(g, fence.x, fence.y, fence.count);
      }
      for (const sign of this.getSignposts()) {
        this.drawSignpost(g, sign.x, sign.y);
      }
      for (const lamp of this.getStreetLamps()) {
        this.drawStreetLamp(g, lamp.x, lamp.y);
      }
      for (const house of this.getVillageHouses()) {
        this.drawHouse(g, house.x, house.y, house);
      }

      const extraPots = [
        [580, 472, 0xffb3de], [990, 472, 0xffe680], [1180, 472, 0xb8e0ff],
        [580, 628, 0xe2c2ff], [1180, 628, 0xffb3de], [580, 1100, 0xffe680],
        [990, 1100, 0xb8e0ff],
      ];
      for (const [px, py, col] of extraPots) {
        this.drawFlowerPot(g, px, py, col);
      }

      // แปลงเป็น Texture ขนาด 2200x1600 แล้วทำลายตัว Graphics ทิ้ง
      g.generateTexture(bgKey, 2200, 1600);
      g.destroy();
    }

    // 2. วางภาพพื้นหลังที่แคชไว้ลงบนฉาก
    this.add.image(0, 0, bgKey).setOrigin(0, 0).setDepth(0);

    // 3. สิ่งที่ขยับได้หรือเป็น Sprite แยก ต้องวางไว้นอก if เพื่อสร้างใหม่ทุกครั้งที่เข้าฉาก
    this.spawnAmbientFireflies();
    this.placeFullTrees();

    // ... โค้ดส่วนที่เหลือ (aura, elder, flamie, lunaris, items, roman, zanite, obstacles) คงไว้เหมือนเดิม ...


    const aura = this.add.circle(790, 502, 24, 0xc29eff, 0.22).setDepth(7);
    const ring = this.add
      .circle(790, 502, 28, 0xffdf85, 0)
      .setStrokeStyle(1.5, 0xffdf85, 0.65)
      .setDepth(7);

    this.tweens.add({
      targets: aura,
      scale: { from: 0.92, to: 1.15 },
      alpha: { from: 0.16, to: 0.34 },
      duration: 1800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    this.tweens.add({
      targets: ring,
      scale: { from: 0.96, to: 1.12 },
      alpha: { from: 0.35, to: 0.8 },
      duration: 2100,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    const elderInfo = this.createElderTexture();
    this.elder = this.add
      .image(790, 515, elderInfo.key)
      .setOrigin(0.5, 0.62)
      .setDepth(8);

    if (elderInfo.isExternal) {
      this.elder.setScale(0.45);
    }

    this.tweens.add({
      targets: this.elder,
      y: 512,
      duration: 1700,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    const elderLabel = this.add
      .text(790, 472, '✦ ลูมิแอร์ · ผู้นำหมู่บ้าน ✦', {
        fontFamily: 'Prompt',
        fontSize: '12px',
        color: '#fff6d6',
        stroke: '#563c7a',
        strokeThickness: 3,
      })
      .setOrigin(0.5)
      .setDepth(9);
    elderLabel.setResolution?.(dpr);

    const flamieInfo = this.createTwinTexture('warm');
    const lunarisInfo = this.createTwinTexture('cool');

    this.flamie = this.add
      .image(1340, 515, flamieInfo.key)
      .setOrigin(0.5, 0.65)
      .setDepth(8);
    if (flamieInfo.isExternal) this.flamie.setScale(0.45);

    this.lunaris = this.add
      .image(1395, 515, lunarisInfo.key)
      .setOrigin(0.5, 0.65)
      .setDepth(8);
    if (lunarisInfo.isExternal) this.lunaris.setScale(0.45);

    this.tweens.add({
      targets: [this.flamie, this.lunaris],
      y: 512,
      duration: 1650,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    const flamieLabel = this.add
      .text(1340, 476, 'เฟลมมี่', {
        fontFamily: 'Prompt',
        fontSize: '11px',
        color: '#ffe0b5',
        stroke: '#7a2e18',
        strokeThickness: 3,
      })
      .setOrigin(0.5)
      .setDepth(9);
    flamieLabel.setResolution?.(dpr);

    const lunarisLabel = this.add
      .text(1395, 476, 'ลูนาริส', {
        fontFamily: 'Prompt',
        fontSize: '11px',
        color: '#ccebff',
        stroke: '#1e3f73',
        strokeThickness: 3,
      })
      .setOrigin(0.5)
      .setDepth(9);
    lunarisLabel.setResolution?.(dpr);

    this.colorItemNodes = [];
    const canShowSubQuest1Items = Boolean(this.quests.lumierePassedToTwins);
    for (const item of SUBQUEST1_COLOR_ITEMS) {
      const alreadyCollected = this.quests.collectedColorItems.includes(item.id);
      const shouldShow = canShowSubQuest1Items && !alreadyCollected;
      const glow = this.add
        .circle(item.x, item.y, 14, item.glowColor, 0.35)
        .setDepth(7)
        .setVisible(shouldShow);
      const gem = this.add
        .star(item.x, item.y, 5, 5, 10, item.fillColor, 1)
        .setStrokeStyle(1.5, 0xffffff)
        .setDepth(8)
        .setVisible(shouldShow);
      const tag = this.add
        .text(item.x, item.y - 18, item.name, {
          fontFamily: 'Prompt',
          fontSize: '10px',
          color: '#ffffff',
          stroke: item.tone === 'warm' ? '#7a2e18' : '#1e3f73',
          strokeThickness: 3,
        })
        .setOrigin(0.5)
        .setDepth(9)
        .setVisible(shouldShow);
      tag.setResolution?.(dpr);

      this.tweens.add({
        targets: [gem, glow],
        y: item.y - 4,
        duration: 1400,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });

      this.colorItemNodes.push({ ...item, glow, gem, tag });
    }

    const canShowRoman =
      Boolean(this.quests.subQuest2Unlocked) &&
      !Boolean(this.quests.subQuest3Completed) &&
      !Boolean(this.quests.zaniteSpawned) &&
      !Boolean(this.quests.zaniteDefeated);
    const romanInfo = this.createRomanTexture();

    if (romanInfo.isExternal && romanInfo.key) {
      this.roman = this.add
        .image(ROMAN_POS.x, ROMAN_POS.y, romanInfo.key)
        .setOrigin(0.5, 0.65)
        .setScale(0.45)
        .setDepth(8)
        .setVisible(canShowRoman);

      this.tweens.add({
        targets: this.roman,
        y: ROMAN_POS.y - 3,
        duration: 1700,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    } else {
      const romanGfx = this.add.graphics().setDepth(8).setVisible(canShowRoman);
      romanGfx.fillStyle(0x2d223d, 1);
      romanGfx.fillRoundedRect(ROMAN_POS.x - 13, ROMAN_POS.y - 14, 26, 28, 6);
      romanGfx.fillStyle(0xf5effa, 1);
      romanGfx.fillRect(ROMAN_POS.x - 6, ROMAN_POS.y - 12, 12, 16);
      romanGfx.fillStyle(0xb8294a, 1);
      romanGfx.fillRect(ROMAN_POS.x - 2, ROMAN_POS.y - 11, 4, 13);
      romanGfx.fillStyle(0xff5c7c, 1);
      romanGfx.fillCircle(ROMAN_POS.x, ROMAN_POS.y - 9, 3);
      romanGfx.fillStyle(0xf8dec8, 1);
      romanGfx.fillCircle(ROMAN_POS.x, ROMAN_POS.y - 20, 9);
      romanGfx.fillStyle(0x4c3f5c, 1);
      romanGfx.fillCircle(ROMAN_POS.x, ROMAN_POS.y - 23, 10);
      romanGfx.fillStyle(0xc8b8dc, 1);
      romanGfx.fillRect(ROMAN_POS.x - 6, ROMAN_POS.y - 31, 5, 8);
      romanGfx.fillRect(ROMAN_POS.x + 1, ROMAN_POS.y - 31, 5, 8);
      romanGfx.fillStyle(0xb8294a, 1);
      romanGfx.fillRect(ROMAN_POS.x - 9, ROMAN_POS.y - 25, 3, 6);
      romanGfx.fillRect(ROMAN_POS.x + 6, ROMAN_POS.y - 25, 3, 6);
      romanGfx.fillStyle(0xffb84d, 1);
      romanGfx.fillRect(ROMAN_POS.x - 4, ROMAN_POS.y - 20, 2, 2);
      romanGfx.fillRect(ROMAN_POS.x + 2, ROMAN_POS.y - 20, 2, 2);
      romanGfx.lineStyle(1, 0xfff0d4, 0.9);
      romanGfx.strokeRect(ROMAN_POS.x - 6, ROMAN_POS.y - 22, 5, 4);
      romanGfx.strokeRect(ROMAN_POS.x + 1, ROMAN_POS.y - 22, 5, 4);
      romanGfx.fillStyle(0x241b30, 1);
      romanGfx.fillRect(ROMAN_POS.x - 8, ROMAN_POS.y + 13, 6, 4);
      romanGfx.fillRect(ROMAN_POS.x + 2, ROMAN_POS.y + 13, 6, 4);
      this.roman = romanGfx;
    }

    this.romanLabel = this.add
      .text(ROMAN_POS.x, ROMAN_POS.y - 38, '✦ โรแมน ✦', {
        fontFamily: 'Prompt',
        fontSize: '11px',
        color: '#ffeef6',
        stroke: '#3b264d',
        strokeThickness: 3,
      })
      .setOrigin(0.5)
      .setDepth(9)
      .setVisible(canShowRoman);
    this.romanLabel.setResolution?.(dpr);

    this.zaniteWorldPos = {
      x: VILLAGE_EXIT_GATE_POS.x - 135,
      y: VILLAGE_EXIT_GATE_POS.y,
    };
    const showZaniteOnMap =
      Boolean(this.quests.zaniteSpawned) && !Boolean(this.quests.zaniteDefeated);

    this.zaniteAura = this.add
      .circle(this.zaniteWorldPos.x, this.zaniteWorldPos.y, 34, 0xb8294a, 0.26)
      .setStrokeStyle(2, 0xff7aa2, 0.75)
      .setDepth(7)
      .setVisible(showZaniteOnMap);

    const romanOrZaniteTex = this.createRomanTexture();
    if (romanOrZaniteTex.isExternal && romanOrZaniteTex.key) {
      this.zaniteBossSprite = this.add
        .image(this.zaniteWorldPos.x, this.zaniteWorldPos.y, romanOrZaniteTex.key)
        .setOrigin(0.5, 0.65)
        .setScale(0.52)
        .setTint(0xff9eb5)
        .setDepth(8)
        .setVisible(showZaniteOnMap);
    } else {
      const zGfx = this.add.graphics().setDepth(8).setVisible(showZaniteOnMap);
      const zx = this.zaniteWorldPos.x;
      const zy = this.zaniteWorldPos.y;
      zGfx.fillStyle(0x1f112b, 1);
      zGfx.fillRoundedRect(zx - 16, zy - 16, 32, 34, 7);
      zGfx.fillStyle(0xb8294a, 1);
      zGfx.fillRect(zx - 4, zy - 14, 8, 22);
      zGfx.fillStyle(0xf8dec8, 1);
      zGfx.fillCircle(zx, zy - 23, 10);
      zGfx.fillStyle(0x2a1438, 1);
      zGfx.fillCircle(zx, zy - 26, 11);
      zGfx.fillStyle(0xff4d79, 1);
      zGfx.fillRect(zx - 5, zy - 23, 3, 3);
      zGfx.fillRect(zx + 2, zy - 23, 3, 3);
      this.zaniteBossSprite = zGfx;
    }

    this.zaniteBossLabel = this.add
      .text(this.zaniteWorldPos.x, this.zaniteWorldPos.y - 46, '☠ ซาไนท · เทพแห่งการทำร้ายสีสัน ☠', {
        fontFamily: 'Prompt',
        fontSize: '11px',
        color: '#ffd6e0',
        stroke: '#2d0f22',
        strokeThickness: 3,
      })
      .setOrigin(0.5)
      .setDepth(9)
      .setVisible(showZaniteOnMap);
    this.zaniteBossLabel.setResolution?.(dpr);

    this.tweens.add({
      targets: [this.zaniteBossSprite, this.zaniteAura],
      y: this.zaniteWorldPos.y - 4,
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    this.feelingSpotNodes = [];
    const showSpots =
      Boolean(this.quests.subQuest2Unlocked) &&
      Boolean(this.quests.subQuest2Accepted) &&
      !Boolean(this.quests.subQuest2Completed);
    const exploredSet = new Set(this.quests.exploredColorSpots || []);

    for (const spot of SUBQUEST2_FEELING_SPOTS) {
      const isExplored = exploredSet.has(spot.id);
      const visible = showSpots && !isExplored;

      const glow = this.add
        .circle(spot.x, spot.y, 18, spot.glowColor, 0.32)
        .setDepth(7)
        .setVisible(visible);
      const marker = this.add
        .circle(spot.x, spot.y, 11, spot.fillColor, 1)
        .setStrokeStyle(2, 0xffffff)
        .setDepth(8)
        .setVisible(visible);
      const label = this.add
        .text(spot.x, spot.y - 22, spot.name, {
          fontFamily: 'Prompt',
          fontSize: '10px',
          color: '#ffffff',
          stroke: '#2b1e3d',
          strokeThickness: 3,
        })
        .setOrigin(0.5)
        .setDepth(9)
        .setVisible(visible);
      label.setResolution?.(dpr);

      this.tweens.add({
        targets: [marker, glow],
        y: spot.y - 4,
        duration: 1500,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });

      this.feelingSpotNodes.push({ ...spot, glow, marker, label });
    }

    this.harmonyShrineNodes = [];
    const canShowShrines =
      Boolean(this.quests.subQuest3Unlocked) &&
      Boolean(this.quests.subQuest3Accepted) &&
      !Boolean(this.quests.subQuest3Completed);
    const activatedSet = new Set(this.quests.activatedHarmonyShrines || []);

    for (const shrine of SUBQUEST3_HARMONY_SHRINES) {
      const isDone = activatedSet.has(shrine.id);
      const visible = canShowShrines && !isDone;

      const outerAura = this.add
        .circle(shrine.x, shrine.y, 22, shrine.primaryColor, 0.28)
        .setDepth(7)
        .setVisible(visible);
      const baseRing = this.add
        .circle(shrine.x, shrine.y, 14, shrine.primaryColor, 1)
        .setStrokeStyle(2, 0xffffff)
        .setDepth(8)
        .setVisible(visible);
      const coreDiamond = this.add
        .star(shrine.x, shrine.y, 4, 4, 9, shrine.accentColor, 1)
        .setDepth(9)
        .setVisible(visible);
      const label = this.add
        .text(shrine.x, shrine.y - 24, shrine.name, {
          fontFamily: 'Prompt',
          fontSize: '10px',
          color: '#fff9db',
          stroke: '#2d1e42',
          strokeThickness: 3,
        })
        .setOrigin(0.5)
        .setDepth(9)
        .setVisible(visible);
      label.setResolution?.(dpr);

      this.tweens.add({
        targets: [baseRing, coreDiamond, outerAura],
        y: shrine.y - 4,
        duration: 1550,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });

      this.harmonyShrineNodes.push({
        ...shrine,
        outerAura,
        baseRing,
        coreDiamond,
        label,
      });
    }

    const gateUnlocked =
      Boolean(this.quests.subQuest3Completed) &&
      Boolean(this.quests.zaniteDefeated);
    this.exitGateAura = this.add
      .rectangle(VILLAGE_EXIT_GATE_POS.x, VILLAGE_EXIT_GATE_POS.y, 34, 124, 0xffe680, 0.32)
      .setDepth(7)
      .setVisible(gateUnlocked);
    this.exitGateBar = this.add
      .rectangle(
        VILLAGE_EXIT_GATE_POS.x,
        VILLAGE_EXIT_GATE_POS.y,
        14,
        118,
        gateUnlocked ? 0x7ef5c4 : 0x6b5b7b,
        0.92
      )
      .setStrokeStyle(2, 0xffffff)
      .setDepth(8);
    this.exitGateLabel = this.add
      .text(
        VILLAGE_EXIT_GATE_POS.x - 10,
        VILLAGE_EXIT_GATE_POS.y - 72,
        gateUnlocked
          ? '✦ ประตูสู่เมืองถัดไป (เปิดแล้ว) ✦'
          : this.quests.subQuest3Completed
            ? '⚠️ ประตูหมู่บ้าน (ถูกล็อกโดยซาไนท)'
            : '🔒 ประตูหมู่บ้าน (ปิดผนึก)',
        {
          fontFamily: 'Prompt',
          fontSize: '11px',
          color: gateUnlocked ? '#fff9db' : '#e2d9f3',
          stroke: '#332247',
          strokeThickness: 3,
        }
      )
      .setOrigin(0.5)
      .setDepth(9);
    this.exitGateLabel.setResolution?.(dpr);

    const slimeDefeated = (this.quests.slimesDefeated || 0) >= 1;
    this.slime = this.add
      .ellipse(1120, 550, 32, 25, 0x86d68c)
      .setStrokeStyle(2, 0xffffff)
      .setDepth(8)
      .setVisible(!slimeDefeated);
    this.slimeEyeL = this.add
      .circle(1112, 547, 3, 0x3f6650)
      .setDepth(9)
      .setVisible(!slimeDefeated);
    this.slimeEyeR = this.add
      .circle(1126, 547, 3, 0x3f6650)
      .setDepth(9)
      .setVisible(!slimeDefeated);
    this.physics.add.existing(this.slime, true);
    if (this.slime.body) {
      this.slime.body.enable = !slimeDefeated;
    }
    this.slimeLabel = this.add
      .text(1120, 520, 'Slime', {
        fontFamily: 'Prompt',
        fontSize: '10px',
        color: '#fff',
        stroke: '#466f53',
        strokeThickness: 3,
      })
      .setOrigin(0.5)
      .setDepth(9)
      .setVisible(!slimeDefeated);
    this.slimeLabel.setResolution?.(dpr);

    this.obstacles = this.physics.add.staticGroup();
    const obstacleBoxes = [
      ...this.getValidTreeCoords().map(([x, y]) => [x, y + 6, 44, 36]),
      ...this.getVillageHouses().map((h) => [h.x, h.y + 4, 104, 64]),
      ...this.getWoodenFences().map((f) => {
        const w = (f.count - 1) * 18 + 8;
        return [f.x + w / 2 - 1, f.y - 4, w, 12];
      }),
      ...this.getStreetLamps().map((l) => [l.x, l.y + 2, 10, 10]),
      [1260, 210, 300, 190],
    ];
    for (const [x, y, w, h] of obstacleBoxes) {
      const r = this.add.rectangle(x, y, w, h, 0x000000, 0);
      this.physics.add.existing(r, true);
      this.obstacles.add(r);
    }
  }

  setMovementLocked(locked) {
    this._movementLocked = Boolean(locked);
    if (!this._movementLocked) return;

    if (this.player?.sprite?.body) {
      this.player.sprite.body.setVelocity?.(0, 0);
      this.player.sprite.body.velocity?.set?.(0, 0);
    }

    if (this.keys) {
      ['up', 'down', 'left', 'right', 'w', 'a', 's', 'd', 'e', 'space'].forEach(
        (k) => {
          if (this.keys[k]) {
            this.keys[k].isDown = false;
            this.keys[k]._justDown = false;
          }
        }
      );
    }

    this._releaseAllTouchPointers?.();
    this.interactHintTxt?.setVisible(false);
    this.syncTouchControlsVisibility?.();
  }

  isBattleRunning() {
    const b = this.battle;
    if (!b) return false;
    return Boolean(
      b.active ||
        b.isActive ||
        b.inBattle ||
        b.running ||
        b.modalOpen ||
        b.container?.visible
    );
  }

  hideDefeatedSlime() {
    if (!this.slime) return;
    this.slime.setVisible(false);
    this.slimeEyeL?.setVisible(false);
    this.slimeEyeR?.setVisible(false);
    this.slimeLabel?.setVisible(false);
    if (this.slime.body) {
      this.slime.body.enable = false;
    }
  }

  drawHouse(g, x, y, config) {
    const { roofColor, roofDark, roofLight, baseColor, pathDir } = config;

    if (pathDir) {
      this.drawHousePath(g, { x, y, pathDir });
    }

    g.fillStyle(0x549b53, 0.6);
    g.fillRoundedRect(x - 56, y + 36, 112, 14, 5);

    g.fillStyle(0x3a2e28, 1);
    g.fillRect(x + 28, y - 76, 16, 32);
    g.fillStyle(0x6e5246, 1);
    g.fillRect(x + 30, y - 74, 12, 28);
    g.fillStyle(0x8a6c5f, 1);
    g.fillRect(x + 32, y - 72, 8, 6);
    g.fillStyle(0x3a2e28, 1);
    g.fillRect(x + 26, y - 78, 20, 5);
    g.fillStyle(0x564238, 1);
    g.fillRect(x + 28, y - 77, 16, 2);
    g.fillStyle(0xffffff, 0.25);
    g.fillCircle(x + 36, y - 86, 4);
    g.fillCircle(x + 40, y - 94, 6);
    g.fillStyle(0xffffff, 0.15);
    g.fillCircle(x + 44, y - 102, 8);

    g.fillStyle(0x3b2b36, 1);
    g.fillRect(x - 51, y - 38, 102, 80);

    g.fillStyle(baseColor);
    g.fillRect(x - 49, y - 36, 98, 76);

    g.fillStyle(0x6e4e3a);
    g.fillRect(x - 49, y - 36, 6, 76);
    g.fillRect(x + 43, y - 36, 6, 76);
    g.fillRect(x - 49, y - 4, 98, 5);
    g.fillRect(x - 22, y - 36, 4, 76);
    g.fillRect(x + 18, y - 36, 4, 76);

    g.fillStyle(0x52433d);
    g.fillRect(x - 49, y + 25, 98, 15);
    g.fillStyle(0x857169);
    for (let bx = x - 47; bx < x + 45; bx += 12) {
      g.fillRect(bx, y + 27, 9, 11);
      g.fillStyle(0xa69289, 1);
      g.fillRect(bx + 1, y + 28, 4, 3);
      g.fillStyle(0x52433d);
    }

    g.lineStyle(3, 0x3b2b36, 1);
    g.fillStyle(roofColor);
    g.fillTriangle(x - 62, y - 36, x, y - 92, x + 62, y - 36);
    g.strokeTriangle(x - 62, y - 36, x, y - 92, x + 62, y - 36);

    g.fillStyle(roofDark);
    for (let ty = y - 44; ty > y - 84; ty -= 8) {
      const ratio = (y - 36 - ty) / 56;
      const w = Math.round(60 * (1 - ratio));
      g.fillRect(x - w, ty, w * 2, 3);
    }
    g.fillStyle(roofLight);
    for (let ty = y - 40; ty > y - 86; ty -= 8) {
      const ratio = (y - 36 - ty) / 56;
      const w = Math.round(56 * (1 - ratio));
      g.fillRect(x - w + 2, ty - 2, 6, 2);
      g.fillRect(x + w - 8, ty - 2, 6, 2);
    }

    g.fillStyle(0x543a28);
    g.fillRect(x - 3, y - 82, 6, 46);
    g.fillStyle(0x3b2b36, 0.35);
    g.fillRect(x - 49, y - 36, 98, 8);

    g.fillStyle(0x33202d);
    g.fillRect(x - 15, y + 1, 30, 39);
    g.fillStyle(0x785342);
    g.fillRect(x - 12, y + 4, 24, 36);
    g.fillStyle(0x9a6f59);
    g.fillRect(x - 10, y + 6, 8, 33);
    g.fillStyle(0x33202d);
    g.fillRect(x - 12, y + 15, 24, 2);
    g.fillRect(x - 12, y + 26, 24, 2);
    g.fillStyle(0xffd700);
    g.fillRect(x + 6, y + 20, 3, 3);

    g.fillStyle(0x3a2e28);
    g.fillRect(x - 20, y + 6, 2, 5);
    g.fillStyle(0xffe680);
    g.fillRect(x - 22, y + 10, 4, 6);
    g.fillStyle(0xdf9320);
    g.fillRect(x - 21, y + 12, 2, 3);

    const windows = [x - 39, x + 19];
    for (const wx of windows) {
      g.fillStyle(0x33202d);
      g.fillRect(wx - 1, y - 22, 22, 22);
      g.fillStyle(0x8c6d56);
      g.fillRect(wx, y - 21, 20, 20);
      g.fillStyle(0x406a78);
      g.fillRect(wx + 2, y - 19, 16, 16);
      g.fillStyle(0x73b2c4);
      g.fillRect(wx + 2, y - 19, 6, 16);
      g.fillStyle(0xffffff, 0.75);
      g.fillRect(wx + 3, y - 17, 4, 4);
      g.fillRect(wx + 11, y - 10, 4, 4);
      g.fillStyle(0x33202d);
      g.fillRect(wx + 9, y - 19, 2, 16);
      g.fillRect(wx + 2, y - 11, 16, 2);
    }

    g.fillStyle(0x403632);
    g.fillRect(x - 17, y + 38, 34, 7);
    g.fillStyle(0x7d6c65);
    g.fillRect(x - 16, y + 39, 32, 5);
    g.fillStyle(0x9e8c85);
    g.fillRect(x - 14, y + 39, 28, 2);

    this.drawFlowerPot(g, x - 58, y + 26, 0xffb3de);
    this.drawFlowerPot(g, x + 58, y + 26, 0xffe680);
  }

  syncSubQuest1ItemsVisibility() {
    if (!Array.isArray(this.colorItemNodes)) return;
    const canShow = Boolean(this.quests.lumierePassedToTwins);
    const collected = new Set(this.quests.collectedColorItems || []);
    for (const node of this.colorItemNodes) {
      const visible = canShow && !collected.has(node.id);
      node.glow?.setVisible(visible);
      node.gem?.setVisible(visible);
      node.tag?.setVisible(visible);
    }
  }

  getSubQuest1Progress() {
    const collected = new Set(this.quests.collectedColorItems || []);
    const warmCount = SUBQUEST1_COLOR_ITEMS.filter(
      (i) => i.tone === 'warm' && collected.has(i.id)
    ).length;
    const coolCount = SUBQUEST1_COLOR_ITEMS.filter(
      (i) => i.tone === 'cool' && collected.has(i.id)
    ).length;
    return {
      warmCount,
      coolCount,
      totalCount: warmCount + coolCount,
      isComplete: warmCount === 3 && coolCount === 3,
    };
  }

  collectColorItem(node) {
    if (
      !node ||
      !this.quests.lumierePassedToTwins ||
      this.quests.collectedColorItems.includes(node.id)
    ) {
      return;
    }
    this.quests.collectedColorItems.push(node.id);
    node.gem.setVisible(false);
    node.glow.setVisible(false);
    node.tag.setVisible(false);
    this.interactHintTxt?.setVisible(false);

    const prog = this.getSubQuest1Progress();
    this.updateQuest();
    this.saveGame();

    const statusLine = prog.isComplete
      ? 'เก็บไอเท็มสีโทนร้อนและโทนเย็นครบทั้ง 6 ชิ้นแล้ว! กลับไปส่งภารกิจกับเฟลมมี่และลูนาริสได้เลย'
      : `ความคืบหน้าตอนนี้: โทนร้อน ${prog.warmCount}/3 ชิ้น · โทนเย็น ${prog.coolCount}/3 ชิ้น`;

    this.ui.say(
      `บันทึกความรู้เรื่องสี · ${node.colorName}`,
      [node.lesson, statusLine],
      () => {
        this.ui?.toast?.(`เก็บ ${node.name} แล้ว (${prog.totalCount}/6)`);
      }
    );
  }

  update(time, delta) {
    try {
      this.syncTouchControlsVisibility?.();

      if ((this.quests.slimesDefeated || 0) >= 1 && this.slime?.visible) {
        this.hideDefeatedSlime();
      }

      const dialogueHidden =
        !this.ui?.dialogue || this.ui.dialogue.classList.contains('hidden');
      const battleRunning = this.isBattleRunning();
      if (!dialogueHidden || battleRunning) {
        this.setMovementLocked(true);
      } else if (this._movementLocked) {
        this.setMovementLocked(false);
      }

      if (
        dialogueHidden &&
        !battleRunning &&
        this.player?.update &&
        this.keys
      ) {
        this.player.update(this.keys);
        if (
          this.player?.sprite &&
          this.slime &&
          this.slime.visible &&
          (this.quests.slimesDefeated || 0) < 1
        ) {
          this.physics.overlap(this.player.sprite, this.slime, () => {
            if (time - this.interactCooldown > 1300) {
              this.interactCooldown = time;
              this.setMovementLocked(true);
              this.battle?.start?.();
            }
          });
        }

        this.nearby = null;
        this.nearbyItem = null;
        this.nearbySpot = null;
        this.nearbyShrine = null;

        if (this.player?.sprite) {
          const px = this.player.sprite.x;
          const py = this.player.sprite.y;

          const dElder = Phaser.Math.Distance.Between(px, py, 790, 515);
          const dFlamie = Phaser.Math.Distance.Between(px, py, 1340, 515);
          const dLunaris = Phaser.Math.Distance.Between(px, py, 1395, 515);

          if (dElder < 65) {
            this.nearby = 'elder';
          } else if (dFlamie < 58) {
            this.nearby = 'flamie';
          } else if (dLunaris < 58) {
            this.nearby = 'lunaris';
          }

          if (!this.nearby && this.quests.subQuest2Unlocked) {
            const dRoman = Phaser.Math.Distance.Between(
              px,
              py,
              ROMAN_POS.x,
              ROMAN_POS.y
            );
            if (dRoman < 60) {
              this.nearby = 'roman';
            }
          }

          if (
            !this.nearby &&
            this.quests.zaniteSpawned &&
            !this.quests.zaniteDefeated &&
            this.zaniteWorldPos
          ) {
            const dZanite = Phaser.Math.Distance.Between(
              px,
              py,
              this.zaniteWorldPos.x,
              this.zaniteWorldPos.y
            );
            if (dZanite < 68) {
              this.nearby = 'zanite';
            }
          }

          if (!this.nearby) {
            const dGate = Phaser.Math.Distance.Between(
              px,
              py,
              VILLAGE_EXIT_GATE_POS.x,
              VILLAGE_EXIT_GATE_POS.y
            );
            if (dGate < 72) {
              this.nearby = 'exit_gate';
            }
          }

          if (!this.nearby && Array.isArray(this.harmonyShrineNodes)) {
            let closestShrine = null;
            let closestShrineDist = 48;
            for (const node of this.harmonyShrineNodes) {
              if (!node.baseRing?.visible) continue;
              const dShrine = Phaser.Math.Distance.Between(px, py, node.x, node.y);
              if (dShrine <= closestShrineDist) {
                closestShrineDist = dShrine;
                closestShrine = node;
              }
            }
            this.nearbyShrine = closestShrine;
          }

          if (
            !this.nearby &&
            !this.nearbyItem &&
            !this.nearbyShrine &&
            Array.isArray(this.feelingSpotNodes)
          ) {
            let closestSpot = null;
            let closestDist = 42;
            for (const node of this.feelingSpotNodes) {
              if (!node.marker?.visible) continue;
              const dSpot = Phaser.Math.Distance.Between(px, py, node.x, node.y);
              if (dSpot <= closestDist) {
                closestDist = dSpot;
                closestSpot = node;
              }
            }
            this.nearbySpot = closestSpot;
          }

          if (!this.nearby && Array.isArray(this.colorItemNodes)) {
            for (const node of this.colorItemNodes) {
              if (!node.gem.visible) continue;
              const dItem = Phaser.Math.Distance.Between(px, py, node.x, node.y);
              if (dItem < 48) {
                this.nearbyItem = node;
                break;
              }
            }
          }
        }

        if (this.interactHintTxt) {
          if (this.nearbyItem) {
            this.interactHintTxt
              .setText(`กด E เก็บ ${this.nearbyItem.name}`)
              .setPosition(this.nearbyItem.x, this.nearbyItem.y - 34)
              .setVisible(true);
          } else if (this.nearbyShrine) {
            this.interactHintTxt
              .setText(`กด E ปลุกพลัง ${this.nearbyShrine.name}`)
              .setPosition(this.nearbyShrine.x, this.nearbyShrine.y - 40)
              .setVisible(true);
          } else if (this.nearbySpot) {
            this.interactHintTxt
              .setText(`กด E อ่าน ${this.nearbySpot.name}`)
              .setPosition(this.nearbySpot.x, this.nearbySpot.y - 34)
              .setVisible(true);
          } else if (this.nearby === 'elder') {
            this.interactHintTxt
              .setText('กด E คุยกับ ลูมิแอร์')
              .setPosition(790, 452)
              .setVisible(true);
          } else if (this.nearby === 'flamie' || this.nearby === 'lunaris') {
            this.interactHintTxt
              .setText('กด E คุยกับ เฟลมมี่ & ลูนาริส')
              .setPosition(1368, 454)
              .setVisible(true);
          } else if (this.nearby === 'roman') {
            this.interactHintTxt
              .setText('กด E คุยกับ โรแมน')
              .setPosition(ROMAN_POS.x, ROMAN_POS.y - 54)
              .setVisible(true);
          } else if (this.nearby === 'zanite') {
            this.interactHintTxt
              .setText('กด E ท้าประลองกับ ซาไนท')
              .setPosition(
                this.zaniteWorldPos.x,
                this.zaniteWorldPos.y - 64
              )
              .setVisible(true);
          } else if (this.nearby === 'exit_gate') {
            this.interactHintTxt
              .setText(
                this.quests.subQuest3Completed
                  ? 'กด E ผ่านประตูแห่งแสงสี'
                  : 'กด E ตรวจสอบประตูหมู่บ้าน'
              )
              .setPosition(
                VILLAGE_EXIT_GATE_POS.x - 10,
                VILLAGE_EXIT_GATE_POS.y - 92
              )
              .setVisible(true);
          } else {
            this.interactHintTxt.setVisible(false);
          }
        }

        if (this.keys.e && Phaser.Input.Keyboard.JustDown(this.keys.e)) {
          if (this.nearbyItem) {
            this.collectColorItem(this.nearbyItem);
          } else if (this.nearbyShrine) {
            this.activateHarmonyShrine(this.nearbyShrine);
          } else if (this.nearbySpot) {
            this.exploreFeelingSpot(this.nearbySpot);
          } else if (this.nearby === 'elder') {
            this.talkElder();
          } else if (this.nearby === 'flamie' || this.nearby === 'lunaris') {
            this.talkTwins(this.nearby);
          } else if (this.nearby === 'roman') {
            this.talkRoman();
          } else if (this.nearby === 'zanite') {
            this.interactExitGate();
          } else if (this.nearby === 'exit_gate') {
            this.interactExitGate();
          }
        }

        if (
          this.keys.space &&
          Phaser.Input.Keyboard.JustDown(this.keys.space) &&
          !this.nearby &&
          !this.nearbyItem &&
          !this.nearbySpot &&
          !this.nearbyShrine
        ) {
          this.ui?.toast?.('สำรวจต่อไปเพื่อค้นหามอนสเตอร์');
        }
      } else {
        this.interactHintTxt?.setVisible(false);
      }
    } catch (_) {}
  }

  talkElder() {
    if (!this.quests.talkedToElder) {
      this.ui.say(
        LUMIERE_SPEAKER_NAME,
        LUMIERE_OPENING_SCENES.map((s) => s.text),
        () => {
          this.quests.talkedToElder = true;
          this.updateQuest();
          this.addExp(20);
          this.ui.toast('รับฟังเรื่องเล่าจากลูมิแอร์เรียบร้อยแล้ว');
          this.saveGame();
        },
        LUMIERE_OPENING_SCENES.map((s) => s.portraitUrl),
        LUMIERE_OPENING_SCENES.map((s) => s.audioUrl)
      );
    } else if (this.quests.slimesDefeated < 1) {
      this.ui.say(
        LUMIERE_SPEAKER_NAME,
        LUMIERE_WARN_LINES.map((s) => s.text),
        undefined,
        null,
        LUMIERE_WARN_LINES.map((s) => s.audioUrl)
      );
    } else if (!this.quests.lumierePassedToTwins) {
      this.ui.say(
        LUMIERE_SPEAKER_NAME,
        LUMIERE_CLEAR_SCENES.map((s) => s.text),
        () => {
          this.quests.lumierePassedToTwins = true;
          this.syncSubQuest1ItemsVisibility();
          this.stats.potions += 2;
          this.stats.gold += 30;
          this.addExp(60);
          this.updateQuest();
          this.saveGame();
          this.ui.toast('ได้รับโพชั่น 2 ชิ้น, 30 Gold และภารกิจไปพบเฟลมมี่กับลูนาริส');
        },
        null,
        LUMIERE_CLEAR_SCENES.map((s) => s.audioUrl)
      );
    } else if (!this.quests.subQuest1Completed) {
      this.ui.say(
        LUMIERE_SPEAKER_NAME,
        'ลองเดินไปทางตะวันออกของหมู่บ้านสิ ฝาแฝด "เฟลมมี่" และ "ลูนาริส" กำลังรอสอนเรื่องสีวรรณะร้อนและวรรณะเย็นให้เจ้าอยู่'
      );
    } else if (this.quests.subQuest3Unlocked && !this.quests.subQuest3Accepted) {
      this.ui.say(
        LUMIERE_SPEAKER_NAME,
        [
          'ยินดีต้อนรับกลับมานะ ผู้กอบกู้ เจ้าได้เรียนรู้ทั้ง "วรรณะสี" จากฝาแฝด และ "ความรู้สึกของสี" จากโรแมนแล้ว',
          'ขั้นตอนสุดท้ายของหมู่บ้านรูบิซ่าคือ "เควสต์ย่อยที่ 3: สมดุลแห่งสีสัน" — การนำสีมาจัดวางร่วมกันอย่างลงตัวทั้งสัดส่วน 70:30 และสีคู่ตรงข้าม',
          'จงออกเดินทางไปปลุกพลัง "แท่นคริสตัลสมดุลสีทั้ง 4 มุมหมู่บ้าน" เมื่อคริสตัลทั้งสี่ส่องแสงพร้อมกัน ประตูทางทิศตะวันออกจะเปิดออก!',
        ],
        () => {
          this.quests.subQuest3Accepted = true;
          this.syncSubQuest3Visibility();
          this.updateQuest();
          this.saveGame();
          this.ui.toast('รับเควสต์ย่อยที่ 3: ปลุกพลังแท่นคริสตัลสมดุลสี (0/4)');
        }
      );
    } else if (this.quests.subQuest3Accepted && !this.quests.subQuest3Completed) {
      const prog3 = this.getSubQuest3Progress();
      if (!prog3.isComplete) {
        this.ui.say(
          LUMIERE_SPEAKER_NAME,
          [
            `ตอนนี้เจ้าปลุกพลังแท่นคริสตัลสมดุลสีไปแล้ว ${prog3.count}/${prog3.total} แห่ง ลองเดินสำรวจให้ครบทั้ง 4 มุมของหมู่บ้านรูบิซ่านะ`,
          ]
        );
        return;
      }

      this.ui.say(
        LUMIERE_SPEAKER_NAME,
        [
          'อัศจรรย์มาก! แสงสีทั้งสี่มุมหมู่บ้านเชื่อมประสานกันเป็นหนึ่งเดียว หมอกสีหม่นสลายไปจนหมดสิ้นแล้ว!',
          'เจ้าเข้าใจหัวใจของสีสันอย่างแท้จริง ทั้งวรรณะสี อารมณ์ความรู้สึก และความสมดุลในการอยู่ร่วมกัน',
          'บัดนี้ "ประตูแห่งแสงสี" ทางทิศตะวันออกสุดของหมู่บ้านได้เปิดออกแล้ว จงก้าวออกไปสู่การผจญภัยครั้งใหม่เถิด ผู้กอบกู้!',
        ],
        () => {
          this.quests.subQuest3Completed = true;
          this.quests.zaniteSpawned = true;
          this.stats.gold += 100;
          this.stats.potions += 3;
          this.addExp(120);
          this.syncSubQuest3Visibility();
          this.syncZaniteEncounterVisibility();
          this.updateQuest();
          this.saveGame();
          this.ui.toast(
            'สำเร็จเควสต์ย่อยที่ 3! "ซาไนท" ปรากฏตัวขวางหน้าประตูทางออกแล้ว!'
          );
        }
      );
    } else if (this.quests.subQuest3Completed) {
      this.ui.say(
        LUMIERE_SPEAKER_NAME,
        'ประตูแห่งแสงสีทางทิศตะวันออกเปิดรอเจ้าอยู่แล้ว ขอให้การเดินทางในดินแดนถัดไปเต็มไปด้วยแรงบันดาลใจนะ ผู้กอบกู้!'
      );
    } else {
      this.ui.say(
        LUMIERE_SPEAKER_NAME,
        'ลองเดินไปทางใต้ของหมู่บ้านเพื่อพูดคุยกับ "โรแมน" ดูสิ เขายังมีความลับเรื่องความรู้สึกของสีรอแบ่งปันให้เจ้าอยู่'
      );
    }
  }

  talkTwins(whichTwin) {
    if (!this.quests.lumierePassedToTwins) {
      const isFlamie = whichTwin === 'flamie';
      const speaker = isFlamie ? FLAMIE_SPEAKER_NAME : LUNARIS_SPEAKER_NAME;
      const portraitUrl = isFlamie
        ? TWINS_PORTRAITS.preQuestFlamie
        : TWINS_PORTRAITS.preQuestLunaris;
      const audioUrl = isFlamie
        ? `${AUDIO_BASE_PATH}flamie_pre_1.mp3`
        : `${AUDIO_BASE_PATH}lunaris_pre_1.mp3`;

      this.ui.say(
        speaker,
        [
          'หวัดดีผู้กอบกู้! ลองไปคุยกับ "ลูมิแอร์" แล้วจัดการสไลม์สีหม่นแถวถนนหมู่บ้านก่อนนะ แล้วค่อยกลับมาเล่นเก็บสีกับพวกเรา!',
        ],
        undefined,
        [portraitUrl],
        [audioUrl]
      );
      return;
    }

    if (!this.quests.subQuest1Accepted) {
      this.ui.say(
        TWINS_SPEAKER_NAME,
        [
          'เฟลมมี่: เฮ้ ผู้กอบกู้! ถือพู่กันพร้อมหรือยัง? ฉันคือ "เฟลมมี่" สายสีวรรณะร้อน — พลังพุ่งแรงแบบไฟลุกพรึ่บ! เห็นปุ๊บตื่นตัวแล้วอยากลุยทันทีเลยนะ!',
          'ลูนาริส: อย่าเพิ่งรีบร้อนสิ~ ฉันคือ "ลูนาริส" สายสีวรรณะเย็น ที่ช่วยให้ใจสงบ สบายตา แล้วก็ผ่อนคลาย เหมือนลมเย็นๆ ยามบ่ายเลยน้า~',
          'เฟลมมี่ & ลูนาริส: ไปเก็บไอเท็มสีวรรณะร้อน 3 ชิ้น กับสีวรรณะเย็นอีก 3 ชิ้นให้ครบทั้งคู่ก่อนนะ! ครบเมื่อไหร่ค่อยกลับมาส่งเควสต์ย่อยที่ 1 กับพวกเรา!',
        ],
        () => {
          this.quests.subQuest1Accepted = true;
          this.updateQuest();
          this.saveGame();
          this.ui.toast('รับเควสต์ย่อยที่ 1: ตามหาไอเท็มสีโทนร้อนและโทนเย็น (0/6)');
        },
        [
          TWINS_PORTRAITS.accept1,
          TWINS_PORTRAITS.accept2,
          TWINS_PORTRAITS.accept3,
        ],
        [
          `${AUDIO_BASE_PATH}twins_accept_1.mp3`,
          `${AUDIO_BASE_PATH}twins_accept_2.mp3`,
          `${AUDIO_BASE_PATH}twins_accept_3.mp3`,
        ]
      );
      return;
    }

    if (!this.quests.subQuest1Completed) {
      const prog = this.getSubQuest1Progress();
      if (!prog.isComplete) {
        this.ui.say(
          TWINS_SPEAKER_NAME,
          [
            `เฟลมมี่: ฮึ่ม! แอบกลับมาส่งก่อนหรือเปล่าเนี่ย! ตอนนี้โทนร้อนได้ ${prog.warmCount}/3 ชิ้น ส่วนโทนเย็นได้ ${prog.coolCount}/3 ชิ้นเองนะ!`,
            'ลูนาริส: ต้องเก็บให้ครบทั้งสองฝั่งก่อนเท่านั้นน้า~ ลองเดินสำรวจทั่วหมู่บ้านรูบิซ่าให้ครบก่อน แล้วค่อยกลับมาหาพวกเราใหม่นะ~',
          ],
          undefined,
          [
            TWINS_PORTRAITS.incomplete1,
            TWINS_PORTRAITS.incomplete2,
          ],
          [
            `${AUDIO_BASE_PATH}twins_incomplete_1.mp3`,
            `${AUDIO_BASE_PATH}twins_incomplete_2.mp3`,
          ]
        );
        return;
      }

      this.ui.say(
        TWINS_SPEAKER_NAME,
        [
          'เฟลมมี่: เก่งมาก! ครบทั้งสองฝั่งแล้ว! จำไว้ให้ขึ้นใจเลยนะ — สีวรรณะร้อนคือ แดง ส้ม เหลือง!',
          'ลูนาริส: ส่วนสีวรรณะเย็นคือ ฟ้า เขียว ม่วง นะ~ ตอนนี้แยกสีวรรณะร้อนกับวรรณะเย็นได้แล้ว พร้อมไปต่อ "เควสต์ย่อยที่ 2" ของหมู่บ้านรูบิซ่ากันเลย!',
        ],
        () => {
          this.quests.subQuest1Completed = true;
          this.quests.subQuest2Unlocked = true;
          this.stats.gold += 40;
          this.addExp(50);
          this.updateQuest();
          this.saveGame();
          this.ui.toast('สำเร็จเควสต์ย่อยที่ 1! ปลดล็อกเควสต์ย่อยที่ 2 และได้รับ 40 Gold');
          this.unlockAndGreetRoman();
        },
        [
          TWINS_PORTRAITS.complete1,
          TWINS_PORTRAITS.complete2,
        ],
        [
          `${AUDIO_BASE_PATH}twins_complete_1.mp3`,
          `${AUDIO_BASE_PATH}twins_complete_2.mp3`,
        ]
      );
      return;
    }

    this.ui.say(
      TWINS_SPEAKER_NAME,
      [
        'เฟลมมี่: จำไว้ให้แม่นเลยนะ ร้อน = แดง ส้ม เหลือง! / ลูนาริส: เย็น = ฟ้า เขียว ม่วง น้า~ พร้อมลุยเควสต์ย่อยที่ 2 กันเลย!',
      ],
      undefined,
      [TWINS_PORTRAITS.postComplete],
      [`${AUDIO_BASE_PATH}twins_post_1.mp3`]
    );
  }

  syncSubQuest2Visibility() {
    const showRoman =
      Boolean(this.quests.subQuest2Unlocked) &&
      !Boolean(this.quests.subQuest3Completed) &&
      !Boolean(this.quests.zaniteSpawned) &&
      !Boolean(this.quests.zaniteDefeated);
    this.roman?.setVisible(showRoman);
    this.romanLabel?.setVisible(showRoman);

    if (!Array.isArray(this.feelingSpotNodes)) return;
    const showSpots =
      showRoman &&
      Boolean(this.quests.subQuest2Accepted) &&
      !Boolean(this.quests.subQuest2Completed);
    const explored = new Set(this.quests.exploredColorSpots || []);

    for (const node of this.feelingSpotNodes) {
      const visible = showSpots && !explored.has(node.id);
      node.glow?.setVisible(visible);
      node.marker?.setVisible(visible);
      node.label?.setVisible(visible);
    }
  }

  syncZaniteEncounterVisibility() {
    const showRoman =
      Boolean(this.quests.subQuest2Unlocked) &&
      !Boolean(this.quests.subQuest3Completed) &&
      !Boolean(this.quests.zaniteSpawned) &&
      !Boolean(this.quests.zaniteDefeated);
    this.roman?.setVisible(showRoman);
    this.romanLabel?.setVisible(showRoman);

    const showZanite =
      Boolean(this.quests.zaniteSpawned) &&
      !Boolean(this.quests.zaniteDefeated);
    this.zaniteAura?.setVisible(showZanite);
    this.zaniteBossSprite?.setVisible(showZanite);
    this.zaniteBossLabel?.setVisible(showZanite);
  }

  unlockAndGreetRoman() {
    this.quests.subQuest2Unlocked = true;
    this.syncSubQuest2Visibility();
    this.updateQuest();
    this.saveGame();

    if (!this.quests.romanIntroShown && this.ui?.say) {
      this.quests.romanIntroShown = true;
      this.saveGame();
      this.time.delayedCall(220, () => {
        if (!this.scene?.isActive('World')) return;
        this.ui.say(
          ROMAN_SPEAKER_NAME,
          [
            'สวัสดีนะ ผู้กอบกู้ ยินดีด้วยจริงๆ ที่เข้าใจเรื่องสีโทนร้อนและโทนเย็นจากเฟลมมี่กับลูนาริสได้สำเร็จแล้ว',
            'ฉันชื่อ "โรแมน" อาศัยอยู่บริเวณพื้นที่ว่างใกล้หมู่บ้านทางทิศใต้ หากมีเวลาว่างและอยากลองสัมผัสอีกมุมหนึ่งของสี ลองแวะมาคุยกันนะ',
          ],
          () => {
            this.ui?.toast?.('โรแมนปรากฏตัวที่พื้นที่ว่างทางใต้ของหมู่บ้านรูบิซ่าแล้ว');
          },
          [ROMAN_PORTRAITS.intro1, ROMAN_PORTRAITS.intro2],
          ROMAN_AUDIOS.intro
        );
      });
    }
  }

  getSubQuest2Progress() {
    const rawList = Array.isArray(this.quests?.exploredColorSpots)
      ? this.quests.exploredColorSpots
      : [];
    const uniqueValidIds = new Set(
      rawList.filter((id) =>
        SUBQUEST2_FEELING_SPOTS.some((spot) => spot.id === id)
      )
    );
    const count = uniqueValidIds.size;
    const total = SUBQUEST2_FEELING_SPOTS.length;
    return {
      count,
      total,
      isComplete: count >= total,
    };
  }

  exploreFeelingSpot(node) {
    if (
      !node ||
      !this.quests.subQuest2Unlocked ||
      !this.quests.subQuest2Accepted ||
      this.quests.subQuest2Completed ||
      this._exploringSpot
    ) {
      return;
    }

    const px = this.player?.sprite?.x;
    const py = this.player?.sprite?.y;
    if (
      typeof px === 'number' &&
      typeof py === 'number' &&
      Phaser.Math.Distance.Between(px, py, node.x, node.y) > 48
    ) {
      return;
    }

    if (!Array.isArray(this.quests.exploredColorSpots)) {
      this.quests.exploredColorSpots = [];
    }

    this._exploringSpot = true;
    if (!this.quests.exploredColorSpots.includes(node.id)) {
      this.quests.exploredColorSpots.push(node.id);
    }

    node.marker?.setVisible(false);
    node.glow?.setVisible(false);
    node.label?.setVisible(false);
    this.nearbySpot = null;
    this.interactHintTxt?.setVisible(false);
    this.setMovementLocked(true);

    const prog = this.getSubQuest2Progress();
    this.updateQuest();
    this.saveGame();

    const closingNote = prog.isComplete
      ? 'คุณได้อ่านและซึมซับความรู้สึกของสีครบทั้ง 6 จุดแล้ว! เดินกลับไปเล่าความรู้สึกทั้งหมดให้ "โรแมน" ฟังได้เลย'
      : `ซึมซับความรู้สึกของสีไปแล้ว ${prog.count}/${prog.total} จุด เดินไปที่จุดถัดไปเพื่ออ่านและซึมซับต่อได้เลยนะ`;

    this.ui.say(
      `${node.title} · บันทึกความรู้สึก`,
      [...node.lines, closingNote],
      () => {
        this._exploringSpot = false;
        this.setMovementLocked(false);
        this.ui?.toast?.(
          `บันทึก "${node.title}" แล้ว (${prog.count}/${prog.total})`
        );
      }
    );
  }

  talkRoman() {
    if (!this.quests.subQuest2Unlocked) return;

    if (!this.quests.subQuest2Accepted) {
      this.ui.say(
        ROMAN_SPEAKER_NAME,
        [
          'ยินดีต้อนรับสู่พื้นที่ว่างใกล้หมู่บ้านนะ ผู้กอบกู้ บรรยากาศตรงนี้เงียบสงบดีใช่ไหมล่ะ เหมาะกับการพักใจและสังเกตสิ่งรอบตัวมากๆ เลย',
          'หลังจากเธอเรียนรู้เรื่องสีโทนร้อนและโทนเย็นไปแล้ว ฉันอยากชวนมาทำ "เควสต์ย่อยที่ 2" ด้วยกัน เป็นการค่อยๆ เรียนรู้เรื่อง "ความรู้สึกของสีต่างๆ" ที่มีต่อหัวใจผู้คน',
          'สีแต่ละสีไม่ได้มีแค่ชื่อหรือกลุ่มโทนสีเท่านั้น แต่ยังส่งความรู้สึกที่แตกต่างกันไป เช่น ความอบอุ่น ความสดใส ความสงบ ร่มเย็น หรือความละมุนชวนฝัน',
          'ลองเดินสำรวจจุดความรู้สึกของสีทั้ง 6 จุดทั่วหมู่บ้าน อ่านและซึมซับความรู้สึกของแต่ละสีให้เต็มที่ แล้วกลับมาเล่าให้ฉันฟังทีละขั้นตอนนะ ฉันจะรอฟังอยู่ตรงนี้เสมอ',
        ],
        () => {
          this.quests.subQuest2Accepted = true;
          this.syncSubQuest2Visibility();
          this.updateQuest();
          this.saveGame();
          this.ui.toast('รับเควสต์ย่อยที่ 2: สำรวจความรู้สึกของสีทั้ง 6 จุด (0/6)');
        },
        [
          ROMAN_PORTRAITS.accept1,
          ROMAN_PORTRAITS.accept2,
          ROMAN_PORTRAITS.accept3,
          ROMAN_PORTRAITS.accept4,
        ],
        ROMAN_AUDIOS.accept
      );
      return;
    }

    if (!this.quests.subQuest2Completed) {
      const prog = this.getSubQuest2Progress();
      if (!prog.isComplete) {
        this.ui.say(
          ROMAN_SPEAKER_NAME,
          [
            `ตอนนี้เธอซึมซับความรู้สึกของสีไปแล้ว ${prog.count} จาก ${prog.total} จุดนะ ไม่ต้องรีบร้อนเลย ค่อยๆ เดินอ่านและรับรู้ความรู้สึกของแต่ละสีไปเรื่อยๆ`,
            'เมื่อเดินสำรวจจนครบทั้ง 6 จุดแล้ว ค่อยกลับมาเล่าและแบ่งปันความรู้สึกทั้งหมดให้ฉันฟังอีกครั้งนะ',
          ],
          undefined,
          ROMAN_PORTRAIT_URL ? [ROMAN_PORTRAIT_URL, ROMAN_PORTRAIT_URL] : null
        );
        return;
      }

      this.ui.say(
        ROMAN_SPEAKER_NAME,
        [
          'ขอบคุณมากนะที่ตั้งใจเดินสำรวจและเล่าความรู้สึกของสีทั้ง 6 จุดให้ฉันฟังอย่างละเอียด ฟังแล้วรู้สึกอบอุ่นและเข้าใจมุมมองของเธอมากขึ้นเลย',
          'การรับรู้ว่าแต่ละสีส่งผลต่ออารมณ์และความรู้สึกอย่างไร จะช่วยให้เธอเข้าใจเรื่องราวและผู้คนในหมู่บ้านรูบิซ่าได้ลึกซึ้งยิ่งขึ้นอีกขั้นหนึ่ง',
          'รับสิ่งนี้เป็นกำลังใจเล็กๆ น้อยๆ จากฉันนะ แล้วพักผ่อนให้พร้อมก่อนก้าวเดินต่อไปในหมู่บ้านรูบิซ่านะ',
        ],
        () => {
          this.quests.subQuest2Completed = true;
          this.stats.potions += 2;
          this.stats.gold += 50;
          this.addExp(70);
          this.syncSubQuest2Visibility();
          this.updateQuest();
          this.saveGame();
          this.unlockSubQuest3FromLumiere();
          this.ui.toast(
            'สำเร็จเควสต์ย่อยที่ 2! ได้รับโพชั่น 2 ชิ้น, 50 Gold และ EXP 70'
          );
        },
        ROMAN_PORTRAIT_URL
          ? [ROMAN_PORTRAIT_URL, ROMAN_PORTRAIT_URL, ROMAN_PORTRAIT_URL]
          : null
      );
      return;
    }

    this.ui.say(
      ROMAN_SPEAKER_NAME,
      [
        'ความรู้สึกของสีแต่ละสีล้วนมีคุณค่าในแบบของตัวเองเสมอ ดีใจนะที่เธอสัมผัสและเข้าใจมันได้อย่างงดงาม หากอยากแวะมาคุยเล่นเมื่อไหร่ ฉันก็ยังอยู่ที่นี่เสมอเลย',
      ],
      undefined,
      ROMAN_PORTRAIT_URL ? [ROMAN_PORTRAIT_URL] : null
    );
  }

  syncSubQuest3Visibility() {
    if (Array.isArray(this.harmonyShrineNodes)) {
      const showShrines =
        Boolean(this.quests.subQuest3Unlocked) &&
        Boolean(this.quests.subQuest3Accepted) &&
        !Boolean(this.quests.subQuest3Completed);
      const activated = new Set(this.quests.activatedHarmonyShrines || []);

      for (const node of this.harmonyShrineNodes) {
        const visible = showShrines && !activated.has(node.id);
        node.outerAura?.setVisible(visible);
        node.baseRing?.setVisible(visible);
        node.coreDiamond?.setVisible(visible);
        node.label?.setVisible(visible);
      }
    }

    const gateUnlocked =
      Boolean(this.quests.subQuest3Completed) &&
      Boolean(this.quests.zaniteDefeated);
    this.exitGateAura?.setVisible(gateUnlocked);
    this.exitGateBar?.setFillStyle(gateUnlocked ? 0x7ef5c4 : 0x6b5b7b, 0.92);
    this.exitGateLabel?.setText(
      gateUnlocked
        ? '✦ ประตูสู่เมืองถัดไป (เปิดแล้ว) ✦'
        : this.quests.subQuest3Completed
          ? '⚠️ ประตูหมู่บ้าน (ถูกล็อกโดยซาไนท)'
          : '🔒 ประตูหมู่บ้าน (ปิดผนึก)'
    );
  }

  unlockSubQuest3FromLumiere() {
    this.quests.subQuest3Unlocked = true;
    this.syncSubQuest3Visibility();
    this.updateQuest();
    this.saveGame();

    if (!this.quests.lumiereQuest3IntroShown && this.ui?.say) {
      this.quests.lumiereQuest3IntroShown = true;
      this.saveGame();
      this.time.delayedCall(260, () => {
        if (!this.scene?.isActive('World')) return;
        this.ui.say(
          LUMIERE_SPEAKER_NAME,
          [
            'สายลมแห่งสีสันพัดกลับมาแรงขึ้นแล้ว! ดูเหมือนเจ้าจะเข้าใจทั้งวรรณะสีและความรู้สึกของสีอย่างถ่องแท้แล้วสินะ',
            'กลับมาหาฉันที่ใจกลางหมู่บ้านเถอะ ฉันมี "เควสต์ย่อยที่ 3" — บททดสอบสุดท้ายที่จะเปิดประตูสู่หมู่บ้านถัดไปรอเจ้าอยู่!',
          ],
          () => {
            this.ui?.toast?.('ปลดล็อกเควสต์ย่อยที่ 3! กลับไปคุยกับ ลูมิแอร์');
          }
        );
      });
    }
  }

  getSubQuest3Progress() {
    const rawList = Array.isArray(this.quests?.activatedHarmonyShrines)
      ? this.quests.activatedHarmonyShrines
      : [];
    const validIds = new Set(
      rawList.filter((id) =>
        SUBQUEST3_HARMONY_SHRINES.some((s) => s.id === id)
      )
    );
    const count = validIds.size;
    const total = SUBQUEST3_HARMONY_SHRINES.length;
    return {
      count,
      total,
      isComplete: count >= total,
    };
  }

  activateHarmonyShrine(node) {
    if (
      !node ||
      !this.quests.subQuest3Unlocked ||
      !this.quests.subQuest3Accepted ||
      this.quests.subQuest3Completed ||
      this._activatingShrine
    ) {
      return;
    }

    if (!Array.isArray(this.quests.activatedHarmonyShrines)) {
      this.quests.activatedHarmonyShrines = [];
    }

    this._activatingShrine = true;
    if (!this.quests.activatedHarmonyShrines.includes(node.id)) {
      this.quests.activatedHarmonyShrines.push(node.id);
    }

    node.outerAura?.setVisible(false);
    node.baseRing?.setVisible(false);
    node.coreDiamond?.setVisible(false);
    node.label?.setVisible(false);
    this.nearbyShrine = null;
    this.interactHintTxt?.setVisible(false);
    this.setMovementLocked(true);

    const prog = this.getSubQuest3Progress();
    this.updateQuest();
    this.saveGame();

    const closingNote = prog.isComplete
      ? 'แท่นคริสตัลสมดุลสีทั้ง 4 มุมหมู่บ้านส่องแสงเชื่อมถึงกันแล้ว! กลับไปรายงาน "ลูมิแอร์" เพื่อเปิดประตูหมู่บ้านได้เลย!'
      : `ปลุกพลังแท่นคริสตัลสมดุลสีแล้ว ${prog.count}/${prog.total} แห่ง เดินไปปลุกพลังจุดถัดไปต่อได้เลย`;

    this.ui.say(
      `${node.title} · คัมภีร์สมดุลสี`,
      [...node.lines, closingNote],
      () => {
        this._activatingShrine = false;
        this.setMovementLocked(false);
        this.ui?.toast?.(
          `ปลุกพลัง "${node.title}" แล้ว (${prog.count}/${prog.total})`
        );
      }
    );
  }

  interactExitGate() {
    if (!this.quests.subQuest3Completed) {
      this.ui.say(
        'ประตูแห่งแสงสี',
        [
          'บานประตูถูกผนึกไว้ด้วยหมอกสีหม่น... ต้องไขความลับของสีในหมู่บ้านรูบิซ่าให้ครบทั้ง 3 เควสต์ย่อยเสียก่อนจึงจะเปิดออกได้',
        ]
      );
      return;
    }

    if (!this.quests.zaniteDefeated && this.zaniteBoss) {
      this.setMovementLocked(true);
      this.ui.say(
        'โรแมน / ซาไนท',
        [
          'ฮ่าๆๆ... เจ้าคงคิดว่าเรื่องมันจบง่ายๆ แค่นั้นสินะ ผู้กอบกู้!',
          '"โรแมน" เป็นเพียงนามปลอมที่ข้าใช้แฝงตัวอยู่ในหมู่บ้านรูบิซ่ามาตลอด!',
          'ชื่อจริงและตัวตนที่แท้จริงของข้าคือ "ซาไนท" เทพแห่งการทำร้ายสีสัน · เจ้ามารแห่งการทำลาย! ข้าได้ร่ายมนตร์ล็อกประตูสู่เมืองเอาไว้แล้ว!',
          'หากอยากเปิดประตูสู่เมืองให้ได้ ก็จงจุ่มไพ่ทั้ง 10 ใบที่หมุนรอบตัวข้าและตอบคำถามให้ผ่าน — จำไว้ว่าผิดเกิน 3 ครั้ง เจ้าแพ้ทันที!',
        ],
        () => {
          this.zaniteBoss.startEncounter();
        },
        [
          ZANITE_PORTRAITS.reveal1,
          ZANITE_PORTRAITS.reveal2,
          ZANITE_PORTRAITS.reveal3,
          ZANITE_PORTRAITS.reveal4,
        ],
        ZANITE_AUDIOS.reveal
      );
      return;
    }

    this.ui.say(
      'ประตูแห่งแสงสี · หมู่บ้านรูบิซ่า',
      [
        'แสงสีโทนร้อนและโทนเย็นหมุนวนประสานกันอย่างงดงาม! เส้นทางสู่ดินแดนแห่งศิลปะบทถัดไปได้เปิดออกแล้ว!',
        'ยินดีด้วย ผู้กอบกู้! เจ้าสำเร็จภารกิจทั้งหมดของหมู่บ้านรูบิซ่าอย่างสมบูรณ์แล้ว!',
      ],
      () => {
        this.ui?.toast?.('✦ จบบทที่ 1: หมู่บ้านรูบิซ่า อย่างสมบูรณ์! ✦');
      },
      [ZANITE_PORTRAITS.gateClear1, ZANITE_PORTRAITS.gateClear2],
      ZANITE_AUDIOS.gateClear
    );
  }

  addExp(n) {
    this.stats.exp += n;
    while (this.stats.exp >= this.stats.nextExp) {
      this.stats.exp -= this.stats.nextExp;
      this.stats.level++;
      this.stats.nextExp = Math.round(this.stats.nextExp * 1.45);
      this.stats.maxHp += 15;
      this.stats.maxMp += 5;
      this.stats.hp = this.stats.maxHp;
      this.stats.mp = this.stats.maxMp;
      this.ui?.toast?.('เลเวลเพิ่มขึ้น! Level ' + this.stats.level);
    }
    this.refreshHUD();
    this.saveGame();
  }

  refreshHUD() {
    const s = this.stats;
    const levelEl = document.getElementById('level-label');
    const hpLabelEl = document.getElementById('hp-label');
    const mpLabelEl = document.getElementById('mp-label');
    const hpBarEl = document.getElementById('hp-bar');
    const mpBarEl = document.getElementById('mp-bar');

    if (levelEl) levelEl.textContent = 'Lv. ' + s.level;
    if (hpLabelEl) hpLabelEl.textContent = `HP ${s.hp}/${s.maxHp}`;
    if (mpLabelEl) mpLabelEl.textContent = `MP ${s.mp}/${s.maxMp}`;
    if (hpBarEl) hpBarEl.style.width = (s.hp / s.maxHp) * 100 + '%';
    if (mpBarEl) mpBarEl.style.width = (s.mp / s.maxMp) * 100 + '%';
  }

  updateQuest() {
    const questLabelEl = document.getElementById('quest-label');
    const questProgressEl = document.getElementById('quest-progress');

    let label = 'คุยกับ "ลูมิแอร์" ผู้นำหมู่บ้าน';
    let progress = '0/1';
    let subText = 'เดินไปคุยกับ "ลูมิแอร์" ผู้นำหมู่บ้าน';

    if (this.quests.zaniteDefeated) {
      label = 'ปราบซาไนทสำเร็จ & เปิดประตูสู่เมืองแล้ว!';
      progress = 'เปิดประตูทางออกแล้ว';
      subText = 'เดินไปที่ "ประตูแห่งแสงสี" ทางทิศตะวันออกสุดเพื่อเดินทางสู่เมือง';
    } else if (this.quests.subQuest3Completed) {
      label = 'บอสประจำหมู่บ้าน: เผชิญหน้ากับ ซาไนท!';
      progress = 'ปลดล็อกประตูสู่เมือง';
      subText = 'เดินไปที่ "ประตูแห่งแสงสี" ทางทิศตะวันออกสุดเพื่อทำลายผนึกของซาไนท';
    } else if (this.quests.subQuest3Accepted) {
      const prog3 = this.getSubQuest3Progress();
      label = prog3.isComplete
        ? 'กลับไปรายงานผลกับ "ลูมิแอร์"'
        : 'เควสต์ย่อย 3: ปลุกแท่นคริสตัลสมดุลสี';
      progress = `ปลุกพลังแล้ว ${prog3.count}/${prog3.total}`;
      subText = prog3.isComplete
        ? 'ปลุกพลังครบ 4 แห่งแล้ว! กลับไปคุยกับ ลูมิแอร์'
        : `ปลุกพลังแท่นคริสตัลสมดุลสีทั้ง 4 มุมหมู่บ้าน (${prog3.count}/${prog3.total})`;
    } else if (this.quests.subQuest3Unlocked) {
      label = 'กลับไปคุยกับ "ลูมิแอร์" (เควสต์ย่อยที่ 3)';
      progress = '0/1';
      subText = 'ลูมิแอร์เรียกพบที่ใจกลางหมู่บ้านเพื่อเริ่มเควสต์ย่อยที่ 3';
    } else if (this.quests.subQuest2Completed) {
      label = 'สำเร็จเควสต์ย่อยที่ 2 แล้ว';
      progress = 'ครบ 6/6 จุด';
      subText = 'รับฟังและซึมซับความรู้สึกของสีครบทั้ง 6 จุดกับโรแมนแล้ว';
    } else if (this.quests.subQuest2Accepted) {
      const prog2 = this.getSubQuest2Progress();
      label = prog2.isComplete
        ? 'กลับไปเล่าความรู้สึกของสีให้ โรแมน ฟัง'
        : 'เควสต์ย่อย 2: สำรวจความรู้สึกของสี';
      progress = `สำรวจแล้ว ${prog2.count}/${prog2.total}`;
      subText = prog2.isComplete
        ? 'สำรวจครบทั้ง 6 จุดแล้ว! กลับไปคุยกับ โรแมน'
        : `สำรวจจุดความรู้สึกของสีรอบหมู่บ้าน (${prog2.count}/${prog2.total})`;
    } else if (this.quests.subQuest2Unlocked) {
      label = 'คุยกับ "โรแมน" (เควสต์ย่อยที่ 2)';
      progress = '0/1';
      subText = 'เดินไปที่พื้นที่ว่างทางใต้ของหมู่บ้านเพื่อคุยกับ โรแมน';
    } else if (this.quests.subQuest1Completed) {
      label = 'เควสต์ย่อยที่ 2 (รอเริ่มภารกิจถัดไป)';
      progress = 'สำเร็จเควสต์ย่อย 1';
      subText = 'ผ่านเควสต์ย่อยที่ 1 แล้ว · พร้อมสู่เควสต์ย่อยที่ 2';
    } else if (this.quests.subQuest1Accepted) {
      const prog = this.getSubQuest1Progress();
      label = prog.isComplete
        ? 'ส่งไอเท็มสีให้ เฟลมมี่ & ลูนาริส'
        : 'เควสต์ย่อย 1: เก็บไอเท็มโทนร้อน-เย็น';
      progress = `ร้อน ${prog.warmCount}/3 · เย็น ${prog.coolCount}/3`;
      subText = prog.isComplete
        ? 'เก็บครบทั้งคู่แล้ว! กลับไปส่งที่ เฟลมมี่ & ลูนาริส'
        : `ตามหาไอเท็มสีรอบหมู่บ้าน (ร้อน ${prog.warmCount}/3 · เย็น ${prog.coolCount}/3)`;
    } else if (this.quests.lumierePassedToTwins) {
      label = 'คุยกับฝาแฝด "เฟลมมี่ & ลูนาริส"';
      progress = '0/1';
      subText = 'เดินไปทางตะวันออกเพื่อคุยกับ เฟลมมี่ & ลูนาริส';
    } else if ((this.quests.slimesDefeated || 0) >= 1) {
      label = 'กลับไปรายงานผลกับ "ลูมิแอร์"';
      progress = '1/1';
      subText = 'ปราบสไลม์แล้ว กลับไปคุยกับ ลูมิแอร์';
    } else if (this.quests.talkedToElder) {
      label = 'ปราบสไลม์สีหม่นในหมู่บ้านรูบิซ่า';
      progress = '0/1';
      subText = 'จัดการสไลม์ที่ปนเปื้อนสีหม่นในหมู่บ้าน';
    }

    if (questLabelEl) questLabelEl.textContent = label;
    if (questProgressEl) questProgressEl.textContent = progress;
    this.subTxt?.setText(subText);
  }

  saveGame() {
    this.saveSystem.save({
      character: this.selectedCharacter,
      playerGender: this.selectedCharacter?.gender || 'male',
      stats: this.stats,
      quests: {
        talkedToElder: this.quests?.talkedToElder || false,
        slimesDefeated: this.quests?.slimesDefeated || 0,
        lumierePassedToTwins: this.quests?.lumierePassedToTwins || false,
        subQuest1Accepted: this.quests?.subQuest1Accepted || false,
        subQuest1Completed: this.quests?.subQuest1Completed || false,
        collectedColorItems: Array.isArray(this.quests?.collectedColorItems)
          ? this.quests.collectedColorItems
          : [],
        subQuest2Unlocked: this.quests?.subQuest2Unlocked || false,
        subQuest2Accepted: this.quests?.subQuest2Accepted || false,
        subQuest2Completed: this.quests?.subQuest2Completed || false,
        exploredColorSpots: Array.isArray(this.quests?.exploredColorSpots)
          ? this.quests.exploredColorSpots
          : [],
        romanIntroShown: this.quests?.romanIntroShown || false,
        subQuest3Unlocked: this.quests?.subQuest3Unlocked || false,
        subQuest3Accepted: this.quests?.subQuest3Accepted || false,
        subQuest3Completed: this.quests?.subQuest3Completed || false,
        activatedHarmonyShrines: Array.isArray(this.quests?.activatedHarmonyShrines)
          ? this.quests.activatedHarmonyShrines
          : [],
        lumiereQuest3IntroShown: this.quests?.lumiereQuest3IntroShown || false,
        zaniteSpawned: this.quests?.zaniteSpawned || false,
        zaniteDefeated: this.quests?.zaniteDefeated || false,
      },
      x: this.player?.sprite?.x ?? 480,
      y: this.player?.sprite?.y ?? 330,
      introSeen: this.introSeen,
    });
  }
}
