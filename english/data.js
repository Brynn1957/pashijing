/*
 * 课程内容。想加内容只需要改这个文件。
 *
 * 结构：levels[] → units[] → 6 种练习
 *   listen     听力理解：lines 是对话（who 相同的人用同一种声音），questions 是选择题
 *   dictation  听写：一句一句听，写下来
 *   shadow     跟读：听一句、说一句，自动识别打分
 *   talk       口语表达：回答一个话题（说或打字），开启 AI 后由 AI 点评；min 是建议词数，sample 是参考回答
 *   cloze      填空：text 里用 {{答案|也算对的写法}} 标出空格；bank:true 时给选词框，extra 是干扰词
 *   reading    阅读：gloss 是点词查义用的词表（可以写词组），questions 是选择题
 *   writing    写作：reorder 连词成句 / translate 汉译英（en 里写所有可接受的译法）/ free 短文
 *
 * 选择题一律把正确答案写在 options 的第一个，App 会自动打乱顺序。
 * free.keys 里的 re 是正则（不区分大小写），用来检查作文里有没有用到要求的表达。
 */
window.COURSE = {
  levels: [
    /* ------------------------------------------------------------------ L1 */
    {
      id: 'L1', cefr: 'A1', name: '入门', desc: '日常问候、简单句、现在时',
      units: [{
        id: 'u1', title: 'My Day', zh: '我的一天',
        talk: {
          prompt: 'Tell me about your family.', zh: '介绍你的家人：家里有几口人、他们是谁、做什么工作、喜欢做什么。', min: 25,
          sample: 'There are four people in my family: my dad, my mum, my little brother and me. My dad is a teacher and my mum works in a hospital. My brother is six. He likes toy cars. I like drawing. On Sundays we often play games together.'
        },
        listen: {
          title: 'At the Café', zh: '在咖啡馆',
          lines: [
            { who: 'Clerk', text: 'Hi! Can I help you?' },
            { who: 'Customer', text: "Yes, I'd like a cup of tea, please." },
            { who: 'Clerk', text: 'Hot or cold?' },
            { who: 'Customer', text: 'Hot, please. And one small cake.' },
            { who: 'Clerk', text: "OK. That's five dollars." },
            { who: 'Customer', text: 'Here you are. Thank you!' }
          ],
          questions: [
            { q: 'What does the customer want to drink?', zh: '顾客想喝什么？', options: ['Hot tea', 'Cold tea', 'Coffee', 'Milk'] },
            { q: 'What else does the customer buy?', zh: '顾客还买了什么？', options: ['A small cake', 'A big cake', 'A sandwich', 'An apple'] },
            { q: 'How much is it?', zh: '一共多少钱？', options: ['Five dollars', 'Four dollars', 'Nine dollars', 'Fifteen dollars'] }
          ]
        },
        dictation: [
          { en: 'I get up at seven every morning.', zh: '我每天早上七点起床。' },
          { en: 'My sister likes apples and bananas.', zh: '我姐姐喜欢苹果和香蕉。' },
          { en: 'There is a cat under the table.', zh: '桌子下面有一只猫。' },
          { en: 'We go to school by bus.', zh: '我们坐公交车上学。' },
          { en: 'Can you help me, please?', zh: '你能帮帮我吗？' },
          { en: 'It is cold and windy today.', zh: '今天又冷又有风。' }
        ],
        shadow: [
          { en: 'Hello, my name is Tom.', zh: '你好，我叫汤姆。' },
          { en: 'Nice to meet you.', zh: '很高兴认识你。' },
          { en: 'How are you today?', zh: '你今天好吗？' },
          { en: "I'm fine, thank you.", zh: '我很好，谢谢。' },
          { en: 'Where do you live?', zh: '你住在哪里？' },
          { en: 'I live in a small town.', zh: '我住在一个小镇上。' },
          { en: 'What time is it now?', zh: '现在几点了？' },
          { en: 'See you tomorrow!', zh: '明天见！' }
        ],
        cloze: {
          title: 'About Me', bank: true, extra: ['is', 'under'],
          text: 'My name is Lily. I {{am}} ten years old. I {{have}} a brother and a sister. Every morning I {{eat}} bread and {{drink}} milk. Then I go to school {{with}} my brother. Our school is {{near}} my home, so we walk there.'
        },
        reading: {
          title: "Sam's Weekend", zh: '萨姆的周末',
          text: "Sam is eight years old. He lives with his mum, his dad and his dog, Max. On Saturday morning, Sam and his dad go to the park. They play football, and Max runs after the ball.\n\nAt noon, they have lunch at home. Mum makes noodles. Sam loves noodles! In the afternoon, Sam reads a book about animals.\n\nOn Sunday, he visits his grandma. She has a big garden with many flowers.",
          gloss: {
            weekend: '周末', lives: '住，生活', mum: '妈妈', dad: '爸爸', saturday: '星期六', morning: '早上', park: '公园',
            football: '足球', 'runs after': '追赶', ball: '球', noon: '中午', lunch: '午饭', noodles: '面条', loves: '喜爱',
            afternoon: '下午', reads: '读', animals: '动物', sunday: '星期天', visits: '拜访，看望', grandma: '奶奶；外婆',
            garden: '花园', flowers: '花'
          },
          questions: [
            { q: 'Who is Max?', zh: 'Max 是谁？', options: ["Sam's dog", "Sam's brother", "Sam's friend", "Sam's dad"] },
            { q: 'What do Sam and his dad do on Saturday morning?', zh: '周六早上萨姆和爸爸做什么？', options: ['They play football in the park.', 'They read books.', 'They visit grandma.', 'They make noodles.'] },
            { q: 'What is Sam\'s book about?', zh: '萨姆读的书是关于什么的？', options: ['Animals', 'Football', 'Flowers', 'Food'] },
            { q: 'What does grandma have?', zh: '奶奶有什么？', options: ['A big garden', 'A big dog', 'A small house', 'A red car'] }
          ]
        },
        writing: {
          reorder: ['She is my best friend.', 'We have lunch at twelve.', 'My father is a doctor.'],
          translate: [
            { zh: '我有一只猫。', en: ['I have a cat.', "I've got a cat.", 'I have got a cat.'] },
            { zh: '今天是星期一。', en: ['Today is Monday.', 'It is Monday today.'] },
            { zh: '他喜欢踢足球。', en: ['He likes playing football.', 'He likes to play football.', 'He likes playing soccer.', 'He likes to play soccer.', 'He likes football.'] }
          ],
          free: {
            prompt: 'Introduce yourself.',
            zh: '用 3～5 句话介绍你自己：名字、年龄、住在哪里、喜欢什么。',
            min: 20,
            keys: [
              { re: "my name is|i am|i'm", hint: '说名字：My name is …' },
              { re: 'years old', hint: '说年龄：I am … years old.' },
              { re: '\\blive\\b', hint: '说住在哪：I live in …' },
              { re: '\\b(like|love)\\b', hint: '说爱好：I like …' }
            ],
            sample: 'Hi! My name is Lin Xiao. I am twelve years old. I live in Chengdu with my mum and dad. I like reading and swimming. I also love hotpot very much!'
          }
        }
      }]
    },

    /* ------------------------------------------------------------------ L2 */
    {
      id: 'L2', cefr: 'A2', name: '初级', desc: '出行购物、过去时、现在完成时',
      units: [{
        id: 'u1', title: 'Out and About', zh: '出门在外',
        talk: {
          prompt: 'Describe your favourite place in your city.', zh: '描述你所在城市里最喜欢的一个地方：在哪里、是什么样子、你常在那里做什么、为什么喜欢。', min: 50,
          sample: "My favourite place in my city is a small park near my home. It has a lake, lots of trees and a little café. I usually go there after dinner with my mum. We walk around the lake, and sometimes we feed the ducks. Last weekend I sat under a tree and read a book for two hours. I like it because it's quiet and the air is fresh, so I always feel relaxed there."
        },
        listen: {
          title: 'At the Train Station', zh: '在火车站',
          lines: [
            { who: 'Staff', text: 'Good afternoon, City Train Station. How can I help you?' },
            { who: 'Man', text: 'Hi. I want to go to Oxford tomorrow morning. What time is the first train?' },
            { who: 'Staff', text: "The first train leaves at six fifteen, and then there's one every thirty minutes." },
            { who: 'Man', text: 'Great. How long does the trip take?' },
            { who: 'Staff', text: 'About an hour. A return ticket is twenty-four pounds.' },
            { who: 'Man', text: "OK, I'll take the seven forty-five train. Thanks a lot." }
          ],
          questions: [
            { q: 'Where does the man want to go?', zh: '这位男士想去哪里？', options: ['Oxford', 'London', 'Cambridge', 'The airport'] },
            { q: 'When does the first train leave?', zh: '第一班车几点开？', options: ['6:15', '6:00', '6:45', '7:45'] },
            { q: 'How long is the trip?', zh: '路上要多久？', options: ['About an hour', 'Thirty minutes', 'Two hours', 'Forty-five minutes'] },
            { q: 'Which train will he take?', zh: '他打算坐哪一班？', options: ['7:45', '6:15', '7:15', '8:45'] }
          ]
        },
        dictation: [
          { en: 'I usually take the subway to work.', zh: '我通常坐地铁上班。' },
          { en: 'We visited my grandparents last weekend.', zh: '上周末我们去看望了祖父母。' },
          { en: 'How much does this jacket cost?', zh: '这件夹克多少钱？' },
          { en: "The museum opens at nine o'clock.", zh: '博物馆九点开门。' },
          { en: 'She has never been to London before.', zh: '她以前从没去过伦敦。' },
          { en: 'Could you tell me the way to the station?', zh: '你能告诉我去车站的路吗？' }
        ],
        shadow: [
          { en: 'Excuse me, is this seat taken?', zh: '打扰一下，这个座位有人吗？' },
          { en: "I'd like to book a room for two nights.", zh: '我想订一间房，住两晚。' },
          { en: 'Could you speak a little more slowly?', zh: '你能说慢一点吗？' },
          { en: 'What do you usually do on weekends?', zh: '你周末通常做什么？' },
          { en: "I'm sorry, I didn't catch that.", zh: '不好意思，我没听清。' },
          { en: 'It takes about twenty minutes on foot.', zh: '走路大约二十分钟。' },
          { en: "Let's meet in front of the library.", zh: '我们在图书馆前面见吧。' },
          { en: "I've been learning English for two years.", zh: '我学英语已经两年了。' }
        ],
        cloze: {
          title: 'A Week by the Sea', bank: true, extra: ['go', 'but'],
          text: 'Last summer, my family {{went}} to the seaside for a week. We {{stayed}} in a small hotel near the beach. The weather was {{sunny}} almost every day, so we swam a lot. One evening, we {{tried}} some fresh fish at a local restaurant. It was {{delicious}}! I {{bought}} some postcards for my friends {{because}} I wanted to share the trip with them.'
        },
        reading: {
          title: 'A New Hobby', zh: '新爱好',
          text: "Last year, Mia was always tired after school. She spent most evenings in front of her phone. Her friend Jack suggested that she try something new, so Mia joined a cooking class at the community centre.\n\nThe first lesson was difficult. Her cake was too hard and her soup was too salty. But the teacher, Mr. Brown, was very patient. He told her that every cook makes mistakes.\n\nAfter three months, Mia could make pasta, dumplings and a simple chocolate cake. Now she cooks dinner for her family every Friday. She says cooking helps her relax, and she spends much less time on her phone.",
          gloss: {
            hobby: '爱好', tired: '累的', spent: '花费（spend 的过去式）', evenings: '晚上', suggested: '建议', joined: '加入',
            'cooking class': '烹饪课', 'community centre': '社区中心', lesson: '课', difficult: '困难的', soup: '汤', salty: '咸的',
            patient: '有耐心的', cook: '厨师；做饭', mistakes: '错误', months: '月', pasta: '意大利面', dumplings: '饺子',
            simple: '简单的', chocolate: '巧克力', dinner: '晚饭', relax: '放松', less: '更少的'
          },
          questions: [
            { q: 'Who suggested that Mia try something new?', zh: '是谁建议米娅尝试新事物？', options: ['Jack', 'Her mother', 'Mr. Brown', 'Her teacher at school'] },
            { q: 'What was wrong with her first soup?', zh: '她第一次做的汤有什么问题？', options: ['It was too salty.', 'It was too sweet.', 'It was too cold.', 'It was too hot.'] },
            { q: 'What does Mia do every Friday now?', zh: '米娅现在每周五做什么？', options: ['She cooks dinner for her family.', 'She takes a cooking class.', 'She plays on her phone.', 'She visits Jack.'] },
            { q: 'What is the main idea of the story?', zh: '这篇故事的主旨是什么？', options: ['A new hobby changed Mia\'s habits.', 'Mia wants to be a famous chef.', 'Mr. Brown is a strict teacher.', 'Phones are bad for students.'] }
          ]
        },
        writing: {
          reorder: ['I have never seen such a beautiful place.', 'Could you open the window for me?', 'It was raining when I got home.'],
          translate: [
            { zh: '我昨天去看电影了。', en: ['I went to the cinema yesterday.', 'I went to the movies yesterday.', 'I saw a movie yesterday.', 'I saw a film yesterday.', 'Yesterday I went to the cinema.', 'Yesterday I went to the movies.', 'I went to see a movie yesterday.', 'I went to see a film yesterday.'] },
            { zh: '你能帮我拿一下这个包吗？', en: ['Can you help me carry this bag?', 'Could you help me carry this bag?', 'Can you help me with this bag?', 'Could you help me with this bag?', 'Could you hold this bag for me?', 'Can you hold this bag for me?'] },
            { zh: '坐公交车去机场要多长时间？', en: ['How long does it take to get to the airport by bus?', 'How long does it take to go to the airport by bus?', 'How long does it take to the airport by bus?'] }
          ],
          free: {
            prompt: 'Write about your last holiday.',
            zh: '写一写你上一次假期：去了哪里、和谁一起、做了什么、感觉怎么样（至少 40 词）。',
            min: 40,
            keys: [
              { re: '\\b(went|visited|travell?ed|stayed)\\b', hint: '用过去时：went / visited / stayed' },
              { re: '\\bwith\\b', hint: '和谁一起：with …' },
              { re: '\\bbecause\\b', hint: '说原因：because …' },
              { re: '\\b(enjoyed|loved|liked|happy|great|fun|tired|excited)\\b', hint: '说感受：enjoyed / loved / happy' }
            ],
            sample: 'Last October, I went to Hangzhou with my parents. We stayed there for three days. On the first day, we walked around West Lake and took a lot of photos. The next day, we visited a tea village and tried some green tea. I enjoyed the trip very much because the scenery was beautiful and the food was delicious. I hope I can go there again next spring.'
          }
        }
      }]
    },

    /* ------------------------------------------------------------------ L3 */
    {
      id: 'L3', cefr: 'B1', name: '中级', desc: '工作学习、条件句、表达观点',
      units: [{
        id: 'u1', title: 'Work and Study', zh: '工作与学习',
        talk: {
          prompt: 'Talk about a skill you would like to learn, and why.', zh: '说说你想学的一项技能：是什么、为什么想学、打算怎么学、学会以后有什么用。', min: 80,
          sample: "One skill I'd really like to learn is cooking. At the moment I can only make instant noodles and fried eggs, which is a bit embarrassing. I think cooking is important because it helps you eat more healthily and save money. Also, I'd love to be able to cook a proper meal for my family on special days. My plan is to start with simple dishes, like tomato and egg or fried rice, and follow videos online. I'll try to cook at least twice a week. If I keep practising, I hope that by next year I can make a whole dinner by myself."
        },
        listen: {
          title: 'A Change of Plan', zh: '计划有变',
          lines: [
            { who: 'Ben', text: 'Hey Laura, did you get my email about the team meeting?' },
            { who: 'Laura', text: 'Not yet. Has something changed?' },
            { who: 'Ben', text: "Yes. The client can't make it on Tuesday, so we've moved it to Thursday at two." },
            { who: 'Laura', text: 'Thursday at two? I have a dentist appointment at three. Will the meeting run late?' },
            { who: 'Ben', text: "It shouldn't. We only need an hour. But could you prepare the sales figures before then?" },
            { who: 'Laura', text: "Sure. I'll send them to you by Wednesday evening so you can check them." }
          ],
          questions: [
            { q: 'Why was the meeting moved?', zh: '会议为什么改期？', options: ["The client can't come on Tuesday.", 'Laura is busy on Tuesday.', 'The office is closed.', 'Ben is ill.'] },
            { q: 'When is the meeting now?', zh: '会议现在改到什么时候？', options: ['Thursday at two', 'Tuesday at two', 'Thursday at three', 'Wednesday evening'] },
            { q: 'What is Laura worried about?', zh: '劳拉担心什么？', options: ['Being late for the dentist', 'Finishing the sales figures', 'The client being angry', 'Missing the email'] },
            { q: 'What will Laura do by Wednesday evening?', zh: '劳拉周三晚上之前要做什么？', options: ['Send the sales figures', 'Call the client', 'Cancel her appointment', 'Book a meeting room'] }
          ]
        },
        dictation: [
          { en: 'If it rains tomorrow, the match will be cancelled.', zh: '如果明天下雨，比赛就会取消。' },
          { en: "I've been waiting for the bus for half an hour.", zh: '我已经等公交车等了半个小时。' },
          { en: 'The report needs to be finished by Friday afternoon.', zh: '报告需要在周五下午之前完成。' },
          { en: 'She suggested that we should leave a little earlier.', zh: '她建议我们早一点出发。' },
          { en: 'Although he was tired, he kept working on the project.', zh: '虽然很累，他还是继续做这个项目。' },
          { en: 'Most people find it hard to change their habits.', zh: '大多数人觉得改变习惯很难。' }
        ],
        shadow: [
          { en: "I'm afraid I won't be able to make it on Monday.", zh: '恐怕我周一来不了。' },
          { en: 'Would you mind if I opened the window?', zh: '你介意我开窗吗？' },
          { en: 'In my opinion, working from home has both advantages and disadvantages.', zh: '在我看来，在家办公有利也有弊。' },
          { en: 'Could you give me a bit more time to think about it?', zh: '你能多给我一点时间考虑吗？' },
          { en: 'I was wondering whether you could help me with my application.', zh: '不知道你能不能帮我看看我的申请。' },
          { en: "The more you practise, the more confident you'll become.", zh: '你练得越多，就会越自信。' },
          { en: 'Let me know if anything changes.', zh: '有什么变化告诉我。' },
          { en: "It's not as difficult as it looks.", zh: '它没有看起来那么难。' }
        ],
        cloze: {
          title: 'Small Steps', bank: false,
          text: "Many people want to learn a new language, but few {{manage}} to keep going for more than a few months. One common {{reason}} is that learners set goals that are too big. Instead of trying to study for two hours a day, it is often more {{effective|useful|helpful}} to practise for fifteen minutes every day. Small, regular steps help the brain {{remember}} new words. It also helps to connect learning {{with|to}} things you already enjoy, such as songs, films or games. Most importantly, don't be {{afraid}} of making mistakes — they are a natural part of the process."
        },
        reading: {
          title: 'The Four-Day Week', zh: '四天工作制',
          text: "In recent years, a number of companies around the world have tested a four-day working week. Employees work for four days instead of five, but they receive the same salary. At first, many managers worried that less time in the office would mean less work being done. However, the results of several trials have been surprisingly positive.\n\nIn one large trial involving dozens of companies, most of them decided to keep the new schedule after the trial ended. Workers reported feeling less stressed and taking fewer sick days. Some companies even found that productivity went up, because staff were more focused and wasted less time in unnecessary meetings.\n\nNot everyone is convinced, though. Critics point out that a four-day week is easier to introduce in offices than in hospitals, schools or factories, where someone has to be present all the time. Others worry that squeezing five days of work into four could make each day longer and more tiring. It seems that the four-day week may work well for some jobs, but it is unlikely to be the answer for everyone.",
          gloss: {
            recent: '最近的', companies: '公司', tested: '测试，试行', employees: '员工', 'instead of': '代替，而不是', receive: '收到，得到',
            salary: '工资', managers: '经理', results: '结果', trials: '试验', trial: '试验', surprisingly: '出人意料地', positive: '积极的，正面的',
            involving: '涉及，包含', dozens: '几十个', schedule: '日程安排', reported: '报告，反映', stressed: '有压力的',
            'sick days': '病假', productivity: '生产效率', staff: '员工（总称）', focused: '专注的', wasted: '浪费',
            unnecessary: '不必要的', convinced: '信服的', critics: '批评者', 'point out': '指出', introduce: '引入，推行',
            factories: '工厂', present: '在场的', squeezing: '挤压，塞进', tiring: '令人疲倦的', unlikely: '不太可能的'
          },
          questions: [
            { q: 'In a four-day week, employees…', zh: '在四天工作制下，员工……', options: ['get the same pay.', 'earn less money.', 'work longer hours every week.', 'must work from home.'] },
            { q: 'What happened in the large trial?', zh: '大规模试验的结果如何？', options: ['Most companies kept the four-day week.', 'Most companies went back to five days.', 'Workers took more sick days.', 'Productivity fell in every company.'] },
            { q: 'Why did productivity go up in some companies?', zh: '为什么有些公司生产效率提高了？', options: ['Staff were more focused.', 'Staff were paid more.', 'They hired more people.', 'They had more meetings.'] },
            { q: 'Which concern do critics mention?', zh: '批评者提到了哪一点担忧？', options: ['Hospitals need people there all the time.', 'Workers will get bored.', 'Companies will lose customers.', 'Salaries will fall.'] },
            { q: "What is the writer's conclusion?", zh: '作者的结论是什么？', options: ['It may suit some jobs, but not all.', 'Every company should use it.', 'It does not work at all.', 'Only factories should use it.'] }
          ]
        },
        writing: {
          reorder: ['I would have called you if I had known.', 'The book that you lent me was really interesting.', 'He asked me where I had bought my bike.'],
          translate: [
            { zh: '如果明天天气好，我们就去爬山。', en: ['If the weather is good tomorrow, we will go hiking.', 'If the weather is nice tomorrow, we will go hiking.', 'If the weather is fine tomorrow, we will go hiking.', 'If it is sunny tomorrow, we will go hiking.', 'If the weather is good tomorrow, we will go climbing.', 'If the weather is good tomorrow, we will climb a mountain.', 'If the weather is good tomorrow, we will go mountain climbing.', 'If the weather is nice tomorrow, we will climb the mountain.'] },
            { zh: '我学英语已经三年了。', en: ['I have been learning English for three years.', 'I have learned English for three years.', 'I have studied English for three years.', 'I have been studying English for three years.', 'I have learnt English for three years.'] },
            { zh: '虽然很累，但他还是完成了工作。', en: ['Although he was very tired, he still finished the work.', 'Although he was tired, he still finished his work.', 'Although he was very tired, he finished the work.', 'Though he was very tired, he still finished his work.', 'He was very tired, but he still finished the work.', 'He was very tired, but he still finished his work.', 'Although he was very tired, he still completed the work.'] }
          ],
          free: {
            prompt: 'Should students have part-time jobs?',
            zh: '学生应该做兼职吗？写一段 80 词以上的观点短文，给出理由和例子。',
            min: 80,
            keys: [
              { re: 'in my opinion|i think|i believe|in my view', hint: '表明观点：In my opinion / I think' },
              { re: '\\bbecause\\b|\\bsince\\b', hint: '给出理由：because / since' },
              { re: 'for example|for instance|such as', hint: '举例子：For example / such as' },
              { re: '\\bhowever\\b|on the other hand', hint: '转折：However / On the other hand' },
              { re: 'in conclusion|to sum up|overall', hint: '总结：In conclusion / Overall' }
            ],
            sample: 'In my opinion, having a part-time job can be good for students, as long as it does not affect their studies. First, a part-time job teaches young people how to manage money. When you earn your own money, you understand its value better. For example, my cousin worked in a coffee shop at weekends and learned to save for things he really wanted. In addition, working helps students develop skills such as communication and teamwork. However, students should not work too many hours, because school should always come first. In conclusion, I believe a few hours of work each week is a useful experience for most students.'
          }
        }
      }]
    },

    /* ------------------------------------------------------------------ L4 */
    {
      id: 'L4', cefr: 'B2', name: '中高级', desc: '社会科技、复杂句型、议论文',
      units: [{
        id: 'u1', title: 'Tech and Society', zh: '科技与社会',
        talk: {
          prompt: 'Some people say online learning is just as good as classroom learning. Do you agree?', zh: '有人说网课和线下课一样好。你同意吗？说出观点、理由和例子，并回应不同的看法。', min: 120,
          sample: "I'd say I partly agree. Online learning has some obvious advantages. It's flexible, so you can study whenever and wherever you like, and you can replay a lecture if you missed something. For example, when I was preparing for an exam last year, being able to pause and rewatch difficult parts was really helpful. However, I don't think it's quite as good as being in a classroom. When you're at home, it's much easier to get distracted, and you miss out on the energy of discussing ideas face to face. Teachers can also tell straight away when students are confused, which is harder on a screen. So in my view, online learning works best as a supplement rather than a complete replacement. A mix of both is probably ideal for most people."
        },
        listen: {
          title: 'Screens and Sleep', zh: '屏幕与睡眠（访谈）',
          lines: [
            { who: 'Host', text: "Today we're talking about screens and sleep. Dr. Patel, is it really that bad to check your phone in bed?" },
            { who: 'Dr. Patel', text: "It depends on what you're doing. The light from the screen is part of the problem, but the bigger issue is that phones keep our brains active. Reading an exciting message or watching one more video makes it harder to relax." },
            { who: 'Host', text: 'So what would you recommend?' },
            { who: 'Dr. Patel', text: "A simple rule is to stop using screens about an hour before bed. If that's too difficult, at least keep the phone out of reach, so you're not tempted to pick it up in the middle of the night." },
            { who: 'Host', text: 'And what about people who use their phones as an alarm?' },
            { who: 'Dr. Patel', text: 'Honestly, a cheap alarm clock is one of the best investments you can make for your sleep.' }
          ],
          questions: [
            { q: 'According to Dr. Patel, what is the bigger problem?', zh: '帕特尔博士认为更大的问题是什么？', options: ['Phones keep our brains active.', 'The light from the screen.', 'Phones are too loud.', 'People go to bed too early.'] },
            { q: 'What does she recommend?', zh: '她建议怎么做？', options: ['Stop using screens about an hour before bed.', 'Only read messages in bed.', 'Use a darker screen.', 'Keep the phone next to the pillow.'] },
            { q: 'What does she suggest for people who use their phone as an alarm?', zh: '对用手机当闹钟的人，她有什么建议？', options: ['Buy an alarm clock.', 'Turn the volume down.', 'Use a smartwatch.', 'Put the phone under the pillow.'] },
            { q: "What is her overall attitude to phones in bed?", zh: '她对睡前玩手机的总体态度是？', options: ['It depends on use, but it is often harmful.', 'It is completely harmless.', 'Only the light matters.', 'Phones help people sleep.'] }
          ]
        },
        dictation: [
          { en: 'The new policy is expected to have a significant impact on small businesses.', zh: '新政策预计会对小企业产生重大影响。' },
          { en: 'Had I known about the traffic, I would have left much earlier.', zh: '要是我早知道会堵车，我会早得多出发。' },
          { en: 'Researchers are still debating whether the results can be generalised.', zh: '研究人员仍在争论这些结果能否推广。' },
          { en: "It's high time we took climate change seriously.", zh: '我们早该认真对待气候变化了。' },
          { en: 'Not only did she finish the marathon, but she also raised money for charity.', zh: '她不仅跑完了马拉松，还为慈善募了款。' },
          { en: 'The proposal was rejected on the grounds that it was too expensive.', zh: '这项提议以成本太高为由被否决了。' }
        ],
        shadow: [
          { en: "That's a fair point, but I see it slightly differently.", zh: '这点说得有道理，但我的看法稍有不同。' },
          { en: "There's no doubt that technology has transformed the way we communicate.", zh: '毫无疑问，科技改变了我们交流的方式。' },
          { en: "I'd rather we postponed the decision until we have more information.", zh: '我宁愿等有更多信息后再做决定。' },
          { en: 'What concerns me most is the long-term effect on young people.', zh: '我最担心的是对年轻人的长期影响。' },
          { en: "To be honest, I hadn't thought about it from that angle.", zh: '说实话，我之前没从那个角度想过。' },
          { en: 'It goes without saying that safety should come first.', zh: '不用说，安全应该放在第一位。' },
          { en: 'Could you elaborate on what you mean by that?', zh: '你能具体说说你的意思吗？' },
          { en: 'On balance, I think the benefits outweigh the risks.', zh: '总的来说，我认为好处大于风险。' }
        ],
        cloze: {
          title: 'How Rumours Spread', bank: false,
          text: "Social media has {{transformed|changed}} the way news spreads. A story can now reach millions of people within minutes, {{regardless}} of whether it is true. Studies suggest that false information often travels faster than accurate reports, {{largely|mainly|partly}} because it tends to be more surprising and emotional. In {{response}}, some platforms have introduced fact-checking labels, while others rely on users to report misleading posts. Critics argue that these measures do not go far {{enough}}. Ultimately, the most effective defence may be education: teaching people to question their {{sources}} before they share anything."
        },
        reading: {
          title: 'The Return of Repair', zh: '“修理”的回归',
          text: "For much of the last century, when an electrical device stopped working, the natural response was to fix it. Today, it is often cheaper and easier to throw it away and buy a new one. Manufacturers have been accused of designing products that are deliberately difficult to open, using special screws, glued-in batteries and parts that cannot be bought separately.\n\nA growing 'right to repair' movement is pushing back. Campaigners argue that consumers should be able to repair the things they own, either themselves or at an independent repair shop. They point out that electronic waste is one of the fastest-growing types of rubbish in the world, and that extending the life of a phone or laptop by even a year or two can significantly reduce its environmental impact.\n\nSeveral governments have started to listen. New rules in some regions require companies to make spare parts and repair manuals available for a certain number of years. Manufacturers, for their part, insist that some restrictions exist for safety reasons, and that untrained repairs could damage devices or put users at risk.\n\nMeanwhile, community 'repair cafés', where volunteers help people fix everything from toasters to bicycles, have appeared in many cities. Their organisers say the aim is not only to save money and resources, but also to rebuild a culture in which people understand and value the objects they use every day.",
          gloss: {
            repair: '修理', century: '世纪', electrical: '电的', device: '设备', devices: '设备', response: '反应', manufacturers: '制造商',
            accused: '被指责', designing: '设计', deliberately: '故意地', screws: '螺丝', 'glued-in': '用胶粘死的', batteries: '电池',
            separately: '单独地', 'right to repair': '维修权', movement: '运动', 'pushing back': '反击，抵制', campaigners: '活动人士',
            consumers: '消费者', independent: '独立的', 'electronic waste': '电子垃圾', rubbish: '垃圾', extending: '延长',
            significantly: '显著地', 'environmental impact': '环境影响', governments: '政府', regions: '地区', require: '要求',
            'spare parts': '备用零件', manuals: '手册', insist: '坚持认为', restrictions: '限制', untrained: '未经训练的',
            meanwhile: '与此同时', volunteers: '志愿者', toasters: '烤面包机', organisers: '组织者', resources: '资源',
            rebuild: '重建', culture: '文化', value: '重视，珍惜', objects: '物品'
          },
          questions: [
            { q: 'Why do people often throw devices away today?', zh: '为什么现在人们经常把设备扔掉？', options: ['Repairing them is often harder and more expensive.', 'New devices are always better.', 'Repairs are against the law.', 'Devices never break.'] },
            { q: 'What do campaigners want?', zh: '活动人士想要什么？', options: ['The ability to repair things they own', 'Cheaper new phones', 'A ban on electronics', 'More rules for repair cafés'] },
            { q: 'What argument do manufacturers make?', zh: '制造商的理由是什么？', options: ['Some restrictions are there for safety.', 'Repairs are too cheap.', 'Consumers prefer new devices.', 'Spare parts are free.'] },
            { q: 'The word "deliberately" in paragraph 1 is closest in meaning to:', zh: '第 1 段的 deliberately 意思最接近：', options: ['intentionally', 'accidentally', 'quickly', 'carefully'] },
            { q: 'Besides saving money, what do repair cafés aim to do?', zh: '除了省钱，修理咖啡馆还希望做到什么？', options: ['Help people value the objects they use', 'Sell second-hand goods', 'Train professional engineers', 'Replace manufacturers'] }
          ]
        },
        writing: {
          reorder: ['Rarely have I seen such a well-organised event.', 'The longer you wait, the harder it will become.', 'She denied having taken the money from the drawer.'],
          translate: [
            { zh: '随着科技的发展，人们的生活方式发生了很大变化。', en: ["With the development of technology, people's lifestyles have changed a lot.", "With the development of technology, people's way of life has changed greatly.", "With the development of technology, people's lifestyles have changed greatly.", "As technology develops, people's lifestyles have changed greatly.", "As technology has developed, people's way of life has changed a lot."] },
            { zh: '要是我早点知道就好了。', en: ['If only I had known earlier.', 'I wish I had known earlier.', 'If only I had known sooner.', 'I wish I had known sooner.'] },
            { zh: '这个问题值得认真讨论。', en: ['This issue is worth discussing seriously.', 'This problem is worth discussing seriously.', 'This question deserves serious discussion.', 'This issue deserves serious discussion.', 'This issue is worth serious discussion.', 'This question is worth discussing seriously.'] }
          ],
          free: {
            prompt: 'Should cities ban private cars from the city centre?',
            zh: '城市中心应该禁止私家车吗？写一篇 150 词以上的议论文：引言、正反两方面论证、结论。',
            min: 150,
            keys: [
              { re: 'firstly|first of all|to begin with', hint: '开篇条理：Firstly / To begin with' },
              { re: 'moreover|furthermore|in addition', hint: '递进：Moreover / In addition' },
              { re: '\\bhowever\\b|nevertheless|on the other hand', hint: '转折让步：However / On the other hand' },
              { re: 'for instance|for example', hint: '举例：For instance' },
              { re: 'in conclusion|to conclude|on balance', hint: '总结：In conclusion / On balance' }
            ],
            sample: "In many cities, traffic jams and air pollution have become part of daily life. As a result, some people argue that private cars should be banned from city centres. In my view, this idea has clear benefits, although it would need to be introduced carefully.\n\nTo begin with, removing cars would make the air cleaner and the streets safer. For instance, cities that have closed central areas to traffic often report fewer accidents and lower levels of pollution. Moreover, car-free streets can be turned into spaces for walking, cycling and outdoor cafés, which makes the centre more pleasant for everyone.\n\nOn the other hand, a complete ban could cause serious problems. Elderly and disabled people may depend on cars, and shops need deliveries. If public transport is unreliable, people might simply stop visiting the centre.\n\nIn conclusion, I believe cities should gradually limit private cars, but only after investing in reliable public transport and allowing exceptions for those who genuinely need to drive. On balance, the benefits of a cleaner, quieter centre outweigh the costs."
          }
        }
      }]
    },

    /* ------------------------------------------------------------------ L5 */
    {
      id: 'L5', cefr: 'C1', name: '高级', desc: '学术讲座、倒装强调、深度论证',
      units: [{
        id: 'u1', title: 'Mind and Science', zh: '心智与科学',
        talk: {
          prompt: 'To what extent should ordinary people trust experts?', zh: '普通人应该在多大程度上相信专家？观点要有层次，举例说明，并讨论例外情况。', min: 160,
          sample: "I think the honest answer is that we should trust experts a great deal, but not blindly. Most of us simply don't have the time or training to evaluate complex evidence ourselves, whether it's about medicine, engineering or the economy, so relying on people who have spent decades studying these areas is perfectly rational. When a pilot tells you to fasten your seatbelt, you don't ask to see the data. That said, trust should depend on a few things. First, is the person actually speaking within their own field? A brilliant physicist isn't necessarily an authority on nutrition. Second, is there a broad consensus, or is it one person's view? A single striking claim deserves more caution than the settled opinion of a whole discipline. And third, do they have any obvious conflicts of interest? History also shows that experts can be wrong, and science corrects itself precisely because people question it. So I'd argue the healthiest attitude is informed trust: give real weight to expert consensus, while staying curious about how that conclusion was reached and open to the possibility that it might change."
        },
        listen: {
          title: 'The Spacing Effect', zh: '间隔效应（讲座节选）',
          lines: [
            { who: 'Lecturer', text: "Let's turn to one of the most robust findings in memory research: the spacing effect. Put simply, information that is reviewed over several sessions, spread out in time, is retained far better than information crammed into a single session, even when the total study time is identical." },
            { who: 'Lecturer', text: 'Now, why might that be? One explanation is that each time we return to material after a delay, we have to work harder to retrieve it, and that effort itself strengthens the memory. Psychologists sometimes call this a desirable difficulty.' },
            { who: 'Lecturer', text: 'The irony is that cramming often feels more effective. Because the material is fresh, students mistake familiarity for genuine understanding. So the practical takeaway is this: if a study method feels effortless, be a little suspicious of it.' }
          ],
          questions: [
            { q: 'What is the spacing effect?', zh: '什么是间隔效应？', options: ['Reviewing over spread-out sessions improves memory.', 'Studying for longer is always better.', 'Cramming is the most efficient method.', 'Memory declines with age.'] },
            { q: 'According to one explanation, why does spacing work?', zh: '按其中一种解释，间隔为什么有效？', options: ['The effort of retrieval strengthens memory.', 'Students get more sleep.', 'The material becomes simpler.', 'Total study time is longer.'] },
            { q: 'Why does cramming feel effective?', zh: '为什么临时抱佛脚感觉很有效？', options: ['Students mistake familiarity for understanding.', 'It really is more effective.', 'It takes less time.', 'Teachers recommend it.'] },
            { q: 'What does the lecturer advise?', zh: '讲者给出的建议是？', options: ['Be suspicious of methods that feel effortless.', 'Avoid reviewing material.', 'Study only in one session.', 'Trust your first impression.'] }
          ]
        },
        dictation: [
          { en: 'The findings challenge the widely held assumption that creativity declines with age.', zh: '这些发现挑战了“创造力随年龄下降”这一普遍看法。' },
          { en: 'Were it not for her persistence, the project would never have got off the ground.', zh: '要不是她坚持不懈，这个项目根本不会启动。' },
          { en: 'The committee has yet to reach a consensus on how the funds should be allocated.', zh: '委员会尚未就资金如何分配达成共识。' },
          { en: 'What struck me most was the sheer scale of the operation.', zh: '最让我震撼的是这次行动的庞大规模。' },
          { en: 'Critics contend that the reforms address the symptoms rather than the underlying causes.', zh: '批评者认为这些改革治标不治本。' },
          { en: 'No sooner had the announcement been made than the share price began to fall.', zh: '消息一宣布，股价就开始下跌。' }
        ],
        shadow: [
          { en: "I take your point, but I'm not entirely convinced by the evidence.", zh: '我明白你的意思，但我对证据并不完全信服。' },
          { en: 'It would be an oversimplification to blame it on a single factor.', zh: '把它归咎于单一因素就太简单化了。' },
          { en: "What we're seeing is the culmination of decades of gradual change.", zh: '我们看到的是几十年渐变的最终结果。' },
          { en: 'Far from solving the problem, the new measures may well make it worse.', zh: '新措施非但没有解决问题，反而很可能让它更糟。' },
          { en: "Let me play devil's advocate for a moment.", zh: '让我暂时唱个反调。' },
          { en: 'The data are open to a number of different interpretations.', zh: '这些数据可以有多种不同的解读。' },
          { en: 'Whichever way you look at it, the current situation is unsustainable.', zh: '无论从哪个角度看，现状都难以为继。' },
          { en: "I'd argue that the real issue lies elsewhere.", zh: '我认为真正的问题在别处。' }
        ],
        cloze: {
          title: 'The Ten Percent Myth', bank: false,
          text: "The idea that we use only ten percent of our brains is one of the most {{persistent|enduring|widespread|common|popular}} myths in popular psychology. Brain imaging studies show that, over the course of a day, virtually every region is active, {{albeit|although|though}} not all at the same time. The myth may have {{originated|arisen|come|stemmed}} from early misreadings of research, and it has been kept alive by self-help books promising to unlock our hidden potential. Its {{appeal|popularity|attraction}} is easy to understand: it suggests that extraordinary abilities lie just beneath the surface, {{waiting}} to be discovered. Yet the reality is arguably more {{remarkable|impressive|fascinating|interesting|extraordinary|amazing}}: an organ that uses roughly a fifth of the body's energy while making up only about two percent of its weight."
        },
        reading: {
          title: 'The Paradox of Choice, Revisited', zh: '重新审视“选择悖论”',
          text: "It has become something of a truism that too much choice makes us miserable. The idea gained wide currency in the early 2000s, largely thanks to a now-famous experiment in which shoppers who saw a display of twenty-four kinds of jam were far less likely to buy any than those offered just six. The conclusion seemed obvious: beyond a certain point, options paralyse rather than liberate.\n\nSubsequent research, however, has painted a considerably murkier picture. When psychologists pooled the results of dozens of similar studies, the average effect of choice overload turned out to be close to zero. In some experiments, more options led to less satisfaction; in others, they made no difference or even made a purchase more likely.\n\nRather than discarding the idea altogether, researchers have begun to ask under what conditions choice becomes a burden. The evidence suggests that overload is most likely when options are difficult to compare, when people lack clear preferences, and when they feel pressured to make the 'right' decision quickly. A wine enthusiast scanning a long list may relish the variety; a novice confronted with the same list may simply give up.\n\nThe episode offers a broader lesson about how scientific findings travel. A striking, intuitive result can spread far beyond the narrow context in which it was observed, hardening into conventional wisdom long before its limits are understood.",
          gloss: {
            paradox: '悖论', revisited: '再审视', truism: '老生常谈，公认的道理', miserable: '痛苦的', 'gained wide currency': '广为流行',
            currency: '流行，通行', experiment: '实验', display: '陈列', paralyse: '使瘫痪，使无法行动', liberate: '解放',
            subsequent: '随后的', considerably: '相当地', murkier: '更模糊的', pooled: '汇总', overload: '过载', 'choice overload': '选择过载',
            satisfaction: '满意度', purchase: '购买', discarding: '抛弃', altogether: '完全', conditions: '条件', burden: '负担',
            evidence: '证据', preferences: '偏好', pressured: '感到有压力的', enthusiast: '爱好者', scanning: '浏览',
            relish: '享受，喜爱', variety: '多样性', novice: '新手', confronted: '面对', episode: '事件，插曲', broader: '更广泛的',
            striking: '引人注目的', intuitive: '符合直觉的', context: '背景，语境', observed: '观察到', hardening: '固化',
            'conventional wisdom': '普遍看法，常识', limits: '局限'
          },
          questions: [
            { q: 'What did the original jam experiment appear to show?', zh: '最初的果酱实验似乎表明了什么？', options: ['More options can make people less likely to buy.', 'People prefer expensive jam.', 'Six kinds of jam is too few.', 'Shoppers like large displays.'] },
            { q: 'What did the pooled analysis of many studies find?', zh: '汇总多项研究后发现了什么？', options: ['The average effect was close to zero.', 'Choice overload is very strong.', 'More options always increase sales.', 'Jam is a special case.'] },
            { q: 'When is choice overload most likely, according to the passage?', zh: '根据文章，什么时候最容易出现选择过载？', options: ['When options are hard to compare and preferences are unclear', 'When people are experts', 'When there is plenty of time', 'When there are fewer than six options'] },
            { q: 'Why does the writer mention a wine enthusiast and a novice?', zh: '作者为什么提到葡萄酒爱好者和新手？', options: ['To show that the effect depends on the person', 'To prove that experts buy more', 'To compare wine with jam', 'To criticise novices'] },
            { q: 'What broader point does the final paragraph make?', zh: '最后一段提出了什么更广泛的观点？', options: ['Appealing findings can become accepted before their limits are known.', 'Science is usually wrong.', 'People should trust their intuition.', 'Experiments should take place in real shops.'] }
          ]
        },
        writing: {
          reorder: ['Little did they know that their lives were about to change.', 'Only after the results were published did the debate begin.', 'It is not so much the cost as the time that worries me.'],
          translate: [
            { zh: '这项研究的结果在很大程度上取决于样本的选取。', en: ['The results of this study depend largely on how the sample was selected.', 'The results of this study depend to a large extent on the choice of sample.', 'The findings of this study largely depend on the selection of the sample.', 'The results of this study depend largely on the selection of the sample.', 'The results of this study largely depend on how the sample is chosen.'] },
            { zh: '与其抱怨问题，不如想办法解决它。', en: ['Rather than complaining about the problem, we should find a way to solve it.', 'Instead of complaining about the problem, it is better to find a way to solve it.', 'Rather than complain about the problem, try to find a way to solve it.', 'Instead of complaining about the problem, we should try to solve it.', 'Rather than complaining about the problem, it is better to find a way to solve it.'] },
            { zh: '毫无疑问，教育是社会进步的关键。', en: ['There is no doubt that education is the key to social progress.', 'Undoubtedly, education is the key to social progress.', 'Without doubt, education is key to social progress.', 'There is no doubt that education is the key to the progress of society.'] }
          ],
          free: {
            prompt: 'Is it the responsibility of individuals or governments to tackle climate change?',
            zh: '应对气候变化是个人的责任还是政府的责任？写一篇 200 词以上的议论文，要求观点明确、层次清楚，有让步和反驳。',
            min: 200,
            keys: [
              { re: '\\bwhile\\b|\\bwhereas\\b|\\balthough\\b', hint: '让步从句：While / Although …' },
              { re: 'admittedly|it is true that|granted', hint: '承认对方观点：Admittedly …' },
              { re: 'consequently|as a result|therefore|\\bthus\\b', hint: '因果推进：Consequently / Therefore' },
              { re: 'not only', hint: '强调并列：Not only … but also …' },
              { re: 'ultimately|in conclusion|on balance', hint: '收束全文：Ultimately / On balance' }
            ],
            sample: "Climate change is often framed as a choice between individual and collective action, as if one side must carry the responsibility at the expense of the other. While individuals undoubtedly have a part to play, I would argue that the primary responsibility lies with governments.\n\nAdmittedly, personal choices matter. Flying less, eating less meat and using public transport all reduce emissions, and such behaviour can shift social norms over time. Nevertheless, the impact of any single person is tiny compared with the scale of the problem. Most emissions are locked into systems that individuals cannot change on their own: how electricity is generated, how cities are planned and how goods are produced.\n\nGovernments, by contrast, can reshape these systems. Not only can they invest in renewable energy and public transport, but they can also use taxes and regulations to make low-carbon options the cheapest and most convenient ones. Consequently, a well-designed policy can change the behaviour of millions of people at once, achieving what countless individual efforts could not.\n\nThat said, the two forms of action are not truly separate. Public pressure is often what pushes politicians to act, and voters who care about the issue are more likely to support ambitious policies.\n\nUltimately, individuals should do what they reasonably can, but it is governments that hold the levers capable of meeting the challenge."
          }
        }
      }]
    }
  ],

  /* 定级测试：每级 3 题，答对 2 题算过这一级 */
  placement: [
    { level: 'L1', q: 'I ___ a student.', options: ['am', 'is', 'are', 'be'] },
    { level: 'L1', q: 'She ___ to school every day.', options: ['goes', 'go', 'going', 'gone'] },
    { level: 'L1', q: 'There ___ two books on the desk.', options: ['are', 'is', 'am', 'be'] },
    { level: 'L2', q: 'I ___ to Beijing last year.', options: ['went', 'go', 'have gone', 'will go'] },
    { level: 'L2', q: 'This bag is ___ than that one.', options: ['cheaper', 'cheap', 'cheapest', 'more cheap'] },
    { level: 'L2', q: 'Have you ever ___ sushi?', options: ['eaten', 'eat', 'ate', 'eating'] },
    { level: 'L3', q: 'If I ___ more time, I would learn the piano.', options: ['had', 'have', 'will have', 'would have'] },
    { level: 'L3', q: 'The letter ___ yesterday.', options: ['was sent', 'sent', 'is sending', 'has sent'] },
    { level: 'L3', q: "I'm not used to ___ up so early.", options: ['getting', 'get', 'got', 'be getting'] },
    { level: 'L4', q: '___ the bad weather, the match went ahead.', options: ['Despite', 'Although', 'However', 'Because'] },
    { level: 'L4', q: 'By the time we arrived, the film ___.', options: ['had already started', 'already started', 'has already started', 'was already starting'] },
    { level: 'L4', q: 'She is said ___ a fortune in the 1990s.', options: ['to have made', 'to make', 'making', 'having made'] },
    { level: 'L5', q: 'Not until the 19th century ___ widely used.', options: ['was electricity', 'electricity was', 'electricity has been', 'had electricity'] },
    { level: 'L5', q: 'The proposal, ___ merits are obvious, was nevertheless rejected.', options: ['whose', 'which', 'that', 'whom'] },
    { level: 'L5', q: "The scandal ___ serious damage on the company's reputation.", options: ['inflicted', 'imposed', 'caused', 'made'] }
  ]
};
