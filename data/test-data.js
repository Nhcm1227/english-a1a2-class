/* Placement test. sec: vocab | grammar | reading | listening. lv: 1=Pre-A1/A1 easy, 2=A1-A2, 3=A2 hard.
   a = index of correct option. audio = text read aloud by the browser. zh = Chinese hint. */
window.TEST = [
 // ---- Vocabulary (8)
 {sec:"vocab",lv:1,q:"Which one is a color?",zh:"哪个是颜色？",o:["red","run","book","hot"],a:0},
 {sec:"vocab",lv:1,q:"Which one is a fruit?",zh:"哪个是水果？",o:["chair","apple","Monday","window"],a:1},
 {sec:"vocab",lv:1,q:"The opposite of “big” is ___.",zh:"“big”的反义词是？",o:["long","fast","small","new"],a:2},
 {sec:"vocab",lv:1,q:"Which one is a day of the week?",zh:"哪个是星期几？",o:["January","summer","morning","Friday"],a:3},
 {sec:"vocab",lv:2,q:"A person who teaches students is a ___.",zh:"教学生的人是？",o:["teacher","doctor","driver","cook"],a:0},
 {sec:"vocab",lv:2,q:"I'm hungry. I want to ___.",zh:"我饿了。我想……",o:["swim","eat","sleep","wash"],a:1},
 {sec:"vocab",lv:2,q:"You wear ___ on your feet.",zh:"你把什么穿在脚上？",o:["a hat","gloves","shoes","a scarf"],a:2},
 {sec:"vocab",lv:3,q:"“Expensive” means ___.",zh:"“expensive”的意思是？",o:["very old","very quiet","very cheap","costs a lot of money"],a:3},
 // ---- Grammar (10)
 {sec:"grammar",lv:1,q:"I ___ a student.",zh:"我是学生。",o:["am","is","are","be"],a:0},
 {sec:"grammar",lv:1,q:"She ___ from China.",zh:"她来自中国。",o:["am","is","are","be"],a:1},
 {sec:"grammar",lv:1,q:"They ___ two brothers.",zh:"他们有两个兄弟。",o:["has","is","have","am"],a:2},
 {sec:"grammar",lv:2,q:"___ you like tea?",zh:"你喜欢茶吗？",o:["Are","Is","Does","Do"],a:3},
 {sec:"grammar",lv:2,q:"He ___ up at 7 o'clock.",zh:"他七点起床。",o:["gets","get","getting","got"],a:0},
 {sec:"grammar",lv:2,q:"There ___ three books on the table.",zh:"桌子上有三本书。",o:["is","are","am","be"],a:1},
 {sec:"grammar",lv:2,q:"This is my sister. ___ name is Li.",zh:"这是我姐妹。她的名字是李。",o:["She","His","Her","Hers"],a:2},
 {sec:"grammar",lv:2,q:"I have ___ apple.",zh:"我有一个苹果。",o:["a","the","two","an"],a:3},
 {sec:"grammar",lv:3,q:"Look! The children ___ TV now.",zh:"看！孩子们正在看电视。",o:["are watching","watch","watches","watched"],a:0},
 {sec:"grammar",lv:3,q:"Yesterday I ___ to the park.",zh:"昨天我去了公园。",o:["go","went","goes","going"],a:1},
 // ---- Reading (6)
 {sec:"reading",lv:1,passage:"My name is Anna. I am 20 years old. I live in London with my sister. I like music and I play the guitar every day.",q:"How old is Anna?",zh:"安娜多大？",o:["12","15","20","25"],a:2},
 {sec:"reading",lv:1,passage:"My name is Anna. I am 20 years old. I live in London with my sister. I like music and I play the guitar every day.",q:"Who does Anna live with?",zh:"安娜和谁住？",o:["her mother","her sister","her friend","her teacher"],a:1},
 {sec:"reading",lv:2,passage:"My name is Anna. I am 20 years old. I live in London with my sister. I like music and I play the guitar every day.",q:"What does Anna play?",zh:"安娜演奏什么？",o:["the piano","football","the guitar","the violin"],a:2},
 {sec:"reading",lv:2,passage:"Tom gets up at 7:00. He has breakfast at 7:30 and goes to work by bus. He works from 9:00 to 5:00. In the evening he cooks dinner and watches TV. On Saturday he plays football.",q:"How does Tom go to work?",zh:"汤姆怎么去上班？",o:["by car","by bike","on foot","by bus"],a:3},
 {sec:"reading",lv:2,passage:"Tom gets up at 7:00. He has breakfast at 7:30 and goes to work by bus. He works from 9:00 to 5:00. In the evening he cooks dinner and watches TV. On Saturday he plays football.",q:"What does Tom do in the evening?",zh:"汤姆晚上做什么？",o:["cooks dinner and watches TV","plays football","goes to work","has breakfast"],a:0},
 {sec:"reading",lv:3,passage:"Tom gets up at 7:00. He has breakfast at 7:30 and goes to work by bus. He works from 9:00 to 5:00. In the evening he cooks dinner and watches TV. On Saturday he plays football.",q:"When does Tom have breakfast?",zh:"汤姆几点吃早饭？",o:["at 7:00","at 7:30","at 9:00","at 5:00"],a:1},
 // ---- Listening (6)  (press 🔊 to listen)
 {sec:"listening",lv:1,audio:"My name is Sarah.",q:"What is her name?",zh:"她叫什么名字？",o:["Sally","Susan","Sarah","Sandra"],a:2},
 {sec:"listening",lv:1,audio:"I would like a cup of coffee, please.",q:"What does the person want?",zh:"这个人想要什么？",o:["tea","coffee","water","juice"],a:1},
 {sec:"listening",lv:2,audio:"The number is thirteen.",q:"Which number do you hear?",zh:"你听到哪个数字？",o:["30","3","13","33"],a:2},
 {sec:"listening",lv:2,audio:"The bus leaves at half past eight.",q:"What time does the bus leave?",zh:"公共汽车几点开？",o:["8:15","8:30","7:30","9:30"],a:1},
 {sec:"listening",lv:2,audio:"Excuse me, where is the station? Go straight, then turn left.",q:"Which way after going straight?",zh:"直走之后往哪边？",o:["right","back","left","up"],a:2},
 {sec:"listening",lv:3,audio:"It's Saturday, so I don't go to work. I usually visit my grandmother.",q:"What does the speaker do on Saturday?",zh:"说话人星期六做什么？",o:["works","goes to school","stays at home","visits his or her grandmother"],a:3}
];
window.TEST_SECTIONS = {
  vocab:{en:"Vocabulary",zh:"词汇"}, grammar:{en:"Grammar",zh:"语法"},
  reading:{en:"Reading",zh:"阅读"}, listening:{en:"Listening",zh:"听力"}
};
/* Level thresholds on total score out of 30 */
window.LEVELS = [
  {min:0, code:"Pre-A1", en:"Beginner (Pre-A1)", zh:"入门（零基础）", tip:"Start with Lessons 1–2: greetings and numbers. 从问候语和数字开始。"},
  {min:10,code:"A1", en:"Elementary (A1)", zh:"初级 A1", tip:"Start with Lessons 1–3 and practise speaking. 从第1–3课开始，多练口语。"},
  {min:20,code:"A2", en:"Pre-intermediate (A2)", zh:"初中级 A2", tip:"Go to Lessons 3–5; practise longer sentences. 从第3–5课开始，练习长句。"}
];
