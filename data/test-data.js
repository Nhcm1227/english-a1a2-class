/* Placement test, Pre-A1 to B1. sec: vocab | grammar | reading | listening.
   lv: 1=Pre-A1/A1, 2=A1-A2, 3=A2, 4=A2+/B1.  o = options, a = index of correct option.
   type:"type" = student types the answer (dictation); a = list of accepted answers.
   audio = text read aloud by the browser's voice. zh = Chinese hint. */
(function () {
  const Q = [];
  const m = (sec, lv, q, zh, o, a, x) => Q.push(Object.assign({sec, lv, q, zh, o, a}, x));
  const P1 = "My name is Anna. I am 20 years old. I live in London with my sister. I like music and I play the guitar every day.";
  const P2 = "Tom gets up at 7:00. He has breakfast at 7:30 and goes to work by bus. He works from 9:00 to 5:00. In the evening he cooks dinner and watches TV. On Saturday he plays football.";
  const P3 = "Hi Sam, our English class starts at 6 p.m. on Thursday, not Wednesday. Please bring your book and a pen. The teacher is ill, so Mr Brown will teach us. See you there! — Mia";
  const P4 = "Last summer I visited my cousin in Canada. I had never been on a plane before, so I was nervous. The flight was long, but the food was good and I watched two films. Although the weather was cold, we went hiking every weekend. I took lots of photos and I hope to go back next year.";

  // ---------- Vocabulary (14)
  m("vocab",1,"Which one is a color?","哪个是颜色？",["red","run","book","hot"],0);
  m("vocab",1,"Which one is a fruit?","哪个是水果？",["chair","apple","Monday","window"],1);
  m("vocab",1,"The opposite of “big” is ___.","“big”的反义词是？",["long","fast","small","new"],2);
  m("vocab",1,"Which one is a day of the week?","哪个是星期几？",["January","summer","morning","Friday"],3);
  m("vocab",1,"Which one is a family member?","哪个是家人？",["mother","table","green","Monday"],0);
  m("vocab",2,"A person who teaches students is a ___.","教学生的人是？",["teacher","doctor","driver","cook"],0);
  m("vocab",2,"I'm hungry. I want to ___.","我饿了。我想……",["swim","eat","sleep","wash"],1);
  m("vocab",2,"You wear ___ on your feet.","你把什么穿在脚上？",["a hat","gloves","shoes","a scarf"],2);
  m("vocab",2,"You buy bread, milk and rice at a ___.","你在哪里买面包、牛奶和米？",["library","bank","hospital","supermarket"],3);
  m("vocab",3,"“Expensive” means ___.","“expensive”的意思是？",["very old","very quiet","very cheap","costs a lot of money"],3);
  m("vocab",3,"It's raining. Take an ___.","下雨了。带一把……",["umbrella","sandwich","mirror","ticket"],0);
  m("vocab",3,"The ___ of Vietnam is Hanoi.","越南的……是河内。",["island","capital","village","border"],1);
  m("vocab",4,"A person who talks a lot is ___.","爱说话的人是？",["shy","lazy","talkative","generous"],2);
  m("vocab",4,"“Borrow” means to ___.","“borrow”的意思是？",["buy something","take something and give it back later","sell something","break something"],1);

  // ---------- Grammar (18)
  m("grammar",1,"I ___ a student.","我是学生。",["am","is","are","be"],0);
  m("grammar",1,"She ___ from China.","她来自中国。",["am","is","are","be"],1);
  m("grammar",1,"They ___ two brothers.","他们有两个兄弟。",["has","is","have","am"],2);
  m("grammar",1,"These are my ___.","这些是我的……",["book","books","a book","bookes"],1);
  m("grammar",2,"___ you like tea?","你喜欢茶吗？",["Are","Is","Does","Do"],3);
  m("grammar",2,"He ___ up at 7 o'clock.","他七点起床。",["gets","get","getting","got"],0);
  m("grammar",2,"There ___ three books on the table.","桌子上有三本书。",["is","are","am","be"],1);
  m("grammar",2,"This is my sister. ___ name is Li.","这是我姐妹，她叫李。",["She","His","Her","Hers"],2);
  m("grammar",2,"I have ___ apple.","我有一个苹果。",["a","the","two","an"],3);
  m("grammar",2,"I ___ like coffee. I prefer tea.","我不喜欢咖啡。",["don't","doesn't","isn't","am not"],0);
  m("grammar",3,"Look! The children ___ TV now.","看！孩子们正在看电视。",["are watching","watch","watches","watched"],0);
  m("grammar",3,"Yesterday I ___ to the park.","昨天我去了公园。",["go","went","goes","going"],1);
  m("grammar",3,"My sister is ___ than me.","我姐姐比我高。",["tall","tallest","taller","more tall"],2);
  m("grammar",3,"How ___ water do you drink every day?","你每天喝多少水？",["many","much","long","often"],1);
  m("grammar",3,"We ___ to Hanoi next week.","我们下周去河内。",["are going","went","go","was going"],0);
  m("grammar",4,"I have never ___ sushi.","我从没吃过寿司。",["eat","ate","eaten","eating"],2);
  m("grammar",4,"If it rains tomorrow, we ___ at home.","如果明天下雨，我们就待在家。",["stay","stayed","would stay","will stay"],3);
  m("grammar",4,"I have lived here ___ 2020.","我从2020年起住在这里。",["since","for","in","from"],0);

  // ---------- Reading (14)
  m("reading",1,"How old is Anna?","安娜多大？",["12","15","20","25"],2,{passage:P1});
  m("reading",1,"Who does Anna live with?","安娜和谁住？",["her mother","her sister","her friend","her teacher"],1,{passage:P1});
  m("reading",2,"What does Anna play?","安娜演奏什么？",["the piano","football","the guitar","the violin"],2,{passage:P1});
  m("reading",2,"How does Tom go to work?","汤姆怎么去上班？",["by car","by bike","on foot","by bus"],3,{passage:P2});
  m("reading",2,"What does Tom do in the evening?","汤姆晚上做什么？",["cooks dinner and watches TV","plays football","goes to work","has breakfast"],0,{passage:P2});
  m("reading",3,"When does Tom have breakfast?","汤姆几点吃早饭？",["at 7:00","at 7:30","at 9:00","at 5:00"],1,{passage:P2});
  m("reading",2,"When is the English class?","英语课什么时候？",["Wednesday at 6 p.m.","Thursday at 6 p.m.","Thursday at 8 p.m.","Friday at 6 p.m."],1,{passage:P3});
  m("reading",2,"What should Sam bring?","山姆应该带什么？",["a book and a pen","a phone","food","a computer"],0,{passage:P3});
  m("reading",3,"Why will Mr Brown teach the class?","为什么布朗先生来上课？",["He is new.","The regular teacher is ill.","It's his job.","The teacher is late."],1,{passage:P3});
  m("reading",3,"Who wrote the message?","谁写了这条信息？",["Sam","Mr Brown","Mia","the teacher"],2,{passage:P3});
  m("reading",3,"What was the weather like in Canada?","加拿大的天气怎么样？",["hot","rainy","cold","windy"],2,{passage:P4});
  m("reading",4,"Why was the writer nervous?","作者为什么紧张？",["The food was bad.","It was the first time on a plane.","He didn't like Canada.","The weather was cold."],1,{passage:P4});
  m("reading",4,"What does the writer hope to do?","作者希望做什么？",["buy a house","study in Canada","go to Canada again","take more photos at home"],2,{passage:P4});
  m("reading",4,"Which sentence is true?","哪句话是对的？",["The flight was short.","The writer went hiking every weekend.","The writer stayed at a hotel.","The writer went alone by train."],1,{passage:P4});

  // ---------- Listening (18): 14 multiple choice + 4 dictation (type what you hear)
  m("listening",1,"What is her name?","她叫什么名字？",["Sally","Susan","Sarah","Sandra"],2,{audio:"My name is Sarah."});
  m("listening",1,"What does the person want?","这个人想要什么？",["tea","coffee","water","juice"],1,{audio:"I would like a cup of coffee, please."});
  m("listening",1,"How many brothers does the speaker have?","说话人有几个兄弟？",["one","two","three","none"],1,{audio:"I have two brothers and one sister."});
  m("listening",2,"Which number do you hear?","你听到哪个数字？",["30","3","13","33"],2,{audio:"The number is thirteen."});
  m("listening",2,"What time does the bus leave?","公共汽车几点开？",["8:15","8:30","7:30","9:30"],1,{audio:"The bus leaves at half past eight."});
  m("listening",2,"Which way after going straight?","直走之后往哪边？",["right","back","left","up"],2,{audio:"Excuse me, where is the station? Go straight, then turn left."});
  m("listening",2,"How much is the T-shirt?","T恤多少钱？",["$15","$50","$5","$25"],0,{audio:"The T-shirt costs fifteen dollars."});
  m("listening",3,"What does the speaker do on Saturday?","说话人星期六做什么？",["works","goes to school","stays at home","visits his or her grandmother"],3,{audio:"It's Saturday, so I don't go to work. I usually visit my grandmother."});
  m("listening",3,"When will it rain?","什么时候下雨？",["in the morning","in the afternoon","at night","all day"],1,{audio:"Tomorrow will be sunny in the morning, but it will rain in the afternoon."});
  m("listening",3,"Which platform does the passenger need?","乘客需要哪个站台？",["one","two","three","four"],3,{audio:"Excuse me, does this train stop at Central Station? No, you need platform four."});
  m("listening",3,"How many people is the table for?","这桌是几个人的？",["two","three","four","five"],2,{audio:"I'd like to book a table for four people at seven thirty tonight."});
  m("listening",4,"Why did the speaker move to the city?","说话人为什么搬到城市？",["for a new job","to study","to be near family","because of the weather"],0,{audio:"I used to live in a small village, but I moved to the city five years ago because I got a new job."});
  m("listening",4,"When is the meeting now?","会议现在是什么时候？",["Monday at ten","Wednesday at ten","Wednesday at two","Monday at two"],1,{audio:"Unfortunately the meeting has been moved from Monday to Wednesday at ten."});
  m("listening",4,"What is the speaker's advice?","说话人的建议是什么？",["eat out more","cook at home","buy cheaper food","stop eating"],1,{audio:"If you want to save money, you should cook at home instead of eating out."});
  m("listening",1,"Type what you hear. 请写出你听到的句子。","",null,["good morning"],{type:"type",audio:"Good morning."});
  m("listening",2,"Type what you hear. 请写出你听到的句子。","",null,["i have two brothers"],{type:"type",audio:"I have two brothers."});
  m("listening",3,"Type what you hear. 请写出你听到的句子。","",null,["she gets up at seven o'clock","she gets up at seven oclock","she gets up at 7 o'clock","she gets up at seven"],{type:"type",audio:"She gets up at seven o'clock."});
  m("listening",4,"Type what you hear. 请写出你听到的句子。","",null,["i haven't finished my homework yet","i have not finished my homework yet"],{type:"type",audio:"I haven't finished my homework yet."});
  window.TEST = Q;
})();
window.TEST_SECTIONS = {
  vocab:{en:"Vocabulary",zh:"词汇"}, grammar:{en:"Grammar",zh:"语法"},
  reading:{en:"Reading",zh:"阅读"}, listening:{en:"Listening",zh:"听力"}
};
/* Level rule. A level is awarded when the total score reaches `pct` AND the accuracy on questions
   of that difficulty (`lv`) is at least 50%. The highest level that passes both is the result. */
window.LEVELS = [
  {pct:0,    lv:0, code:"Pre-A1", en:"Beginner (Pre-A1)", zh:"入门（零基础）", tip:"Start with Lessons 1–2: greetings and numbers. 从问候语和数字开始。"},
  {pct:0.30, lv:1, code:"A1", en:"Elementary (A1)", zh:"初级 A1", tip:"Start with Lessons 1–3 and practise speaking. 从第1–3课开始，多练口语。"},
  {pct:0.55, lv:3, code:"A2", en:"Pre-intermediate (A2)", zh:"初中级 A2", tip:"Go to Lessons 3–5; practise longer sentences. 从第3–5课开始，练习长句。"},
  {pct:0.78, lv:4, code:"B1", en:"Intermediate (B1)", zh:"中级 B1", tip:"You are ready for B1 material: longer texts and past/future tenses. 可以学习B1内容：较长文章和过去/将来时。"}
];
