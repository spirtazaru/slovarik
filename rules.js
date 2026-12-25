// Раздел «Правила»: времена, артикли, исключения и упражнения к ним
window.TENSES = [
{n:'Past Simple',t:0,a:0,f:['V2 / V-ed','didn\'t + V','Did … + V?'],
 w:['Действие случилось и закончилось, известно или понятно когда','Цепочка событий в прошлом: пришёл, увидел, победил','Прошлая привычка'],
 m:['yesterday','last week','two days ago','in 2014','when I was a child'],
 e:[['I bought this book yesterday.','Я купил эту книгу вчера.'],['We didn\'t go out last night.','Вчера вечером мы никуда не ходили.'],['Did you see Tom on Friday?','Ты видел Тома в пятницу?'],['She got up, had breakfast and left.','Она встала, позавтракала и ушла.']]},
{n:'Present Simple',t:1,a:0,f:['V / V-s (he, she, it)','don\'t / doesn\'t + V','Do / Does … + V?'],
 w:['Привычки и то, что повторяется','Факты и законы природы','Расписания: поезда, уроки, фильмы','Глаголы состояния, даже если речь о «сейчас»'],
 m:['always','usually','often','sometimes','never','every day','on Mondays','twice a week'],
 e:[['I play tennis every Monday.','Я играю в теннис каждый понедельник.'],['Water boils at 100 degrees.','Вода кипит при 100 градусах.'],['She doesn\'t eat meat.','Она не ест мясо.'],['What time does the film start?','Во сколько начинается фильм?']]},
{n:'Future Simple',t:2,a:0,f:['will + V','won\'t + V','Will … + V?'],
 w:['Решение в момент речи','Прогноз, мнение о будущем','Обещание, предложение, просьба'],
 m:['tomorrow','next year','soon','I think','probably','I promise'],
 e:[['I\'m cold. I\'ll close the window.','Мне холодно. Я закрою окно.'],['I think it will rain tomorrow.','Думаю, завтра будет дождь.'],['I won\'t tell anyone.','Я никому не скажу.'],['Will you help me?','Ты мне поможешь?']]},
{n:'Past Continuous',t:0,a:1,f:['was / were + V-ing','wasn\'t / weren\'t + V-ing','Was / Were … + V-ing?'],
 w:['Действие было в процессе в определённый момент прошлого','Длинное действие, которое прервало короткое','Два процесса одновременно'],
 m:['at 5 o\'clock yesterday','while','when','all evening','at that moment'],
 e:[['I was cooking dinner at six.','В шесть я готовил ужин.'],['We were watching TV when the lights went out.','Мы смотрели телевизор, когда погас свет.'],['While I was reading, he was sleeping.','Пока я читал, он спал.'],['What were you doing at noon?','Что ты делал в полдень?']]},
{n:'Present Continuous',t:1,a:1,f:['am / is / are + V-ing','am not / isn\'t / aren\'t + V-ing','Am / Is / Are … + V-ing?'],
 w:['Действие идёт прямо сейчас','Временная ситуация в эти дни','Точная договорённость на будущее','С always: раздражающая привычка'],
 m:['now','right now','at the moment','today','this week','Look!','Listen!'],
 e:[['Be quiet, the baby is sleeping.','Тише, малыш спит.'],['I\'m staying with friends this week.','На этой неделе я живу у друзей.'],['We\'re meeting at seven tonight.','Сегодня мы встречаемся в семь.'],['You\'re always losing your keys!','Вечно ты теряешь ключи!']]},
{n:'Future Continuous',t:2,a:1,f:['will be + V-ing','won\'t be + V-ing','Will … be + V-ing?'],
 w:['Действие будет в процессе в определённый момент будущего','То, что и так произойдёт по плану'],
 m:['at this time tomorrow','at 5 p.m. tomorrow','this time next week','all day tomorrow'],
 e:[['This time tomorrow I\'ll be flying to Rome.','Завтра в это время я буду лететь в Рим.'],['Don\'t call at eight, we\'ll be having dinner.','Не звони в восемь, мы будем ужинать.'],['I won\'t be working on Friday.','В пятницу я не буду работать.'],['Will you be using the car tonight?','Ты будешь пользоваться машиной вечером?']]},
{n:'Past Perfect',t:0,a:2,f:['had + V3','hadn\'t + V3','Had … + V3?'],
 w:['Действие произошло раньше другого действия в прошлом'],
 m:['before','after','by the time','already','when','by 2010'],
 e:[['The train had left when we arrived.','Поезд уже ушёл, когда мы приехали.'],['I had finished by six o\'clock.','К шести часам я закончил.'],['She was sad because she had failed the exam.','Она грустила, потому что провалила экзамен.'],['Had you met him before?','Вы встречались с ним раньше?']]},
{n:'Present Perfect',t:1,a:2,f:['have / has + V3','haven\'t / hasn\'t + V3','Have / Has … + V3?'],
 w:['Важен результат сейчас, а не время действия','Жизненный опыт','Началось в прошлом и продолжается: с глаголами состояния','Период ещё не закончился: today, this week'],
 m:['just','already','yet','ever','never','since 2010','for ten years','recently','so far'],
 e:[['I\'ve lost my keys.','Я потерял ключи (и сейчас их нет).'],['Have you ever been to London?','Ты когда-нибудь был в Лондоне?'],['She hasn\'t called yet.','Она ещё не звонила.'],['I\'ve known him since March.','Я знаю его с марта.']]},
{n:'Future Perfect',t:2,a:2,f:['will have + V3','won\'t have + V3','Will … have + V3?'],
 w:['Действие закончится к определённому моменту в будущем'],
 m:['by tomorrow','by 5 o\'clock','by the end of the year','by the time'],
 e:[['I\'ll have finished the report by Friday.','К пятнице я закончу отчёт.'],['By June we\'ll have saved enough money.','К июню мы накопим достаточно денег.'],['They won\'t have arrived by noon.','К полудню они ещё не приедут.'],['Will you have eaten by then?','Ты к тому времени поешь?']]},
{n:'Past Perfect Continuous',t:0,a:3,f:['had been + V-ing','hadn\'t been + V-ing','Had … been + V-ing?'],
 w:['Действие длилось какое-то время до другого момента в прошлом'],
 m:['for two hours','since morning','before','when','until'],
 e:[['I had been waiting for an hour when he came.','Я ждал уже час, когда он пришёл.'],['She was tired because she had been working all day.','Она устала, потому что весь день работала.'],['It had been raining for days before the flood.','До наводнения несколько дней шёл дождь.'],['How long had you been driving?','Сколько времени вы были за рулём?']]},
{n:'Present Perfect Continuous',t:1,a:3,f:['have / has been + V-ing','haven\'t / hasn\'t been + V-ing','Have / Has … been + V-ing?'],
 w:['Началось в прошлом и длится до сих пор, важна длительность','Процесс только что закончился, и виден след'],
 m:['for two hours','since morning','all day','how long','lately'],
 e:[['I\'ve been learning English for three years.','Я учу английский три года.'],['It\'s been raining since morning.','Дождь идёт с утра.'],['You look tired. Have you been running?','Ты выглядишь уставшим. Ты бегал?'],['How long have you been living here?','Сколько ты здесь живёшь?']]},
{n:'Future Perfect Continuous',t:2,a:3,f:['will have been + V-ing','won\'t have been + V-ing','Will … have been + V-ing?'],
 w:['К моменту в будущем действие будет длиться уже какое-то время. Встречается редко'],
 m:['by next year … for','by then … for','by the time … for'],
 e:[['By May I\'ll have been working here for a year.','В мае будет год, как я здесь работаю.'],['By six we\'ll have been driving for ten hours.','К шести мы будем за рулём уже десять часов.']]}];
window.VERSUS = [
['Present Perfect или Past Simple',['I\'ve seen this film.','Я видел этот фильм. Когда, неважно, важен опыт.'],['I saw this film on Friday.','Я посмотрел его в пятницу. Есть время, значит Past Simple.']],
['Present Simple или Continuous',['I work in a bank.','Я работаю в банке. Вообще, постоянно.'],['I\'m working from home today.','Сегодня работаю из дома. Временно.']],
['Past Simple или Continuous',['The phone rang.','Телефон зазвонил. Короткое событие.'],['I was having a shower.','Я принимал душ. Фон, процесс.']],
['will или going to',['I\'ll have the soup.','Возьму суп. Решил только что.'],['I\'m going to buy a car.','Собираюсь купить машину. Решил заранее.']],
['Present Perfect: простой или Continuous',['I\'ve read three chapters.','Я прочитал три главы. Важно, сколько сделано.'],['I\'ve been reading all day.','Я читаю весь день. Важно, сколько длится.']],
['После when, if, before',['I\'ll call you when I get home.','Позвоню, когда приду домой. После when настоящее время.'],['when I will get home','Так нельзя, хотя по-русски там будущее.',1]]];
window.ARTS = [
['a / an','один из многих','#2447e0',['Говорим о предмете впервые или не важно, о каком именно','Профессии: she is a doctor','an перед гласным звуком: an hour, an apple. Но a university'],[['I need a pen.','Мне нужна ручка, любая.'],['She\'s an engineer.','Она инженер.'],['He waited for an hour.','Он ждал час.']]],
['the','тот самый','#6b35d9',['Понятно, о чём речь: уже упомянули или предмет перед глазами','Единственный в своём роде: the sun, the internet','Превосходная степень и порядковые: the best, the first','Моря, реки, отели: the Thames, the Black Sea'],[['Close the window, please.','Закрой окно, пожалуйста (это).'],['It\'s the best café in town.','Это лучшее кафе в городе.'],['The moon is bright tonight.','Луна сегодня яркая.']]],
['без артикля','вообще, в целом','#0a7d55',['Обобщение: все собаки, вся музыка','Имена, города, большинство стран: London, Spain. Но the UK, the USA','Еда, языки, спорт: have lunch, speak English, play football','Устойчивые: at home, go to bed, by bus'],[['I love music.','Я люблю музыку.'],['Dogs are friendly.','Собаки дружелюбны.'],['We had lunch at home.','Мы пообедали дома.']]]];
window.EXC = [
['Множественное число','Без привычного -s',[['man — men','мужчина — мужчины'],['woman — women','женщина — женщины'],['child — children','ребёнок — дети'],['person — people','человек — люди'],['foot — feet','ступня — ступни'],['tooth — teeth','зуб — зубы'],['mouse — mice','мышь — мыши'],['sheep — sheep','овца — овцы'],['fish — fish','рыба — рыбы'],['wife — wives','жена — жёны'],['knife — knives','нож — ножи']]],
['Степени сравнения','Свои формы вместо -er и more',[['good — better — best','хороший'],['bad — worse — worst','плохой'],['far — further — furthest','далёкий'],['little — less — least','мало'],['many, much — more — most','много']]],
['Только единственное число','Нельзя сказать an advice или informations',[['advice','совет, советы'],['information','информация'],['news','новости: the news is good'],['money','деньги: money is'],['furniture','мебель'],['luggage','багаж'],['homework','домашняя работа'],['work','работа'],['hair','волосы: her hair is long'],['traffic','дорожное движение']]],
['Только множественное число','С are, а не is',[['trousers','брюки'],['jeans','джинсы'],['glasses','очки'],['scissors','ножницы'],['clothes','одежда'],['the police','полиция: the police are here']]],
['После глагола -ing','enjoy reading, а не enjoy to read',[['enjoy doing','получать удовольствие'],['finish doing','закончить'],['mind doing','возражать: do you mind waiting?'],['avoid doing','избегать'],['suggest doing','предложить'],['keep doing','продолжать'],['give up doing','бросить'],['look forward to doing','ждать с нетерпением']]],
['После глагола to','want to go, а не want going',[['want to do','хотеть'],['decide to do','решить'],['hope to do','надеяться'],['promise to do','обещать'],['plan to do','планировать'],['agree to do','согласиться'],['refuse to do','отказаться'],['learn to do','научиться'],['would like to do','хотел бы']]],
['Можно и так и так, но смысл другой','Самая частая ловушка',[['stop smoking','бросить курить'],['stop to smoke','остановиться, чтобы покурить'],['remember locking the door','помнить, что запер дверь'],['remember to lock the door','не забыть запереть дверь'],['try doing','попробовать как вариант'],['try to do','постараться']]],
['Вообще без to','После этих слов голый глагол',[['can, must, should + do','мочь, быть должным, следует'],['let me do','позволь мне'],['make me do','заставить меня'],['had better do','лучше бы'],['would rather do','предпочёл бы']]],
['Наречия-обманщики','-ly меняет смысл',[['hard — hardly','усердно — едва'],['late — lately','поздно — в последнее время'],['near — nearly','близко — почти'],['fast','и «быстрый», и «быстро», fastly не бывает'],['good — well','хороший — хорошо']]]];
{const V=`be was/were been быть|become became become становиться|begin began begun начинать|break broke broken ломать|bring brought brought приносить|build built built строить|buy bought bought покупать|catch caught caught ловить|choose chose chosen выбирать|come came come приходить|cost cost cost стоить|cut cut cut резать|do did done делать|draw drew drawn рисовать|drink drank drunk пить|drive drove driven водить (машину)|eat ate eaten есть|fall fell fallen падать|feel felt felt чувствовать|fight fought fought драться, бороться|find found found находить|fly flew flown летать|forget forgot forgotten забывать|get got got получать|give gave given давать|go went gone идти, ехать|grow grew grown расти|have had had иметь|hear heard heard слышать|hide hid hidden прятать|hit hit hit ударять|hold held held держать|hurt hurt hurt причинять боль|keep kept kept хранить, продолжать|know knew known знать|leave left left уходить, оставлять|lend lent lent давать взаймы|let let let позволять|lose lost lost терять, проигрывать|make made made делать, создавать|mean meant meant иметь в виду|meet met met встречать|pay paid paid платить|put put put класть|read read read читать|ride rode ridden ездить верхом|ring rang rung звонить|run ran run бегать|say said said говорить, сказать|see saw seen видеть|sell sold sold продавать|send sent sent посылать|shine shone shone сиять|show showed shown показывать|shut shut shut закрывать|sing sang sung петь|sit sat sat сидеть|sleep slept slept спать|speak spoke spoken говорить|spend spent spent тратить, проводить|stand stood stood стоять|steal stole stolen красть|swim swam swum плавать|take took taken брать|teach taught taught учить, преподавать|tell told told рассказывать|think thought thought думать|throw threw thrown бросать|understand understood understood понимать|wake woke woken просыпаться|wear wore worn носить (одежду)|win won won выигрывать|write wrote written писать`;
window.IRR=V.split('|').map(l=>{const m=l.match(/^(\S+) (\S+) (\S+) (.+)$/);return[m[1],m[2],m[3],m[4]]})}
window.WORDS_SRC += `
# tense|Времена|doc
s I ___ tennis every Monday.|Я играю в теннис каждый понедельник.|every Monday: привычка, Present Simple.|play/am playing/have played
s Look! It ___.|Смотри! Идёт снег.|Look! значит прямо сейчас, Present Continuous.|is snowing/snows/snowed
s She ___ in London last year.|В прошлом году она жила в Лондоне.|last year: время названо, Past Simple.|lived/has lived/lives
s I ___ my keys. I can't open the door.|Я потерял ключи. Не могу открыть дверь.|Важен результат сейчас, Present Perfect.|have lost/lose/am losing
s ___ to Paris?|Вы когда-нибудь были в Париже?|ever: жизненный опыт, Present Perfect.|Have you ever been/Did you ever been/Are you ever
s We ___ dinner when the phone rang.|Мы ужинали, когда зазвонил телефон.|Длинное действие прервало короткое, Past Continuous.|were having/have/have had
s I ___ him since 2010.|Я знаю его с 2010 года.|since: с тех пор и до сих пор, Present Perfect.|have known/know/am knowing
s I ___ English for three years.|Я учу английский уже три года.|for + до сих пор: Present Perfect Continuous.|have been learning/am learning/learn
s The film ___ when we got to the cinema.|Фильм уже начался, когда мы добрались до кинотеатра.|Началось раньше другого действия в прошлом, Past Perfect.|had already started/has already started/already starts
s This time tomorrow I ___ on the beach.|Завтра в это время я буду лежать на пляже.|Процесс в момент будущего, Future Continuous.|will be lying/lie/have lain
s I ___ the report by Friday.|К пятнице я закончу отчёт.|by Friday: закончится к сроку, Future Perfect.|will have finished/have finished/finished
s The bag looks heavy. I ___ you.|Сумка на вид тяжёлая. Я тебе помогу.|Решение в момент речи, will.|will help/help/helped
s The train ___ at 6.15 every morning.|Поезд отправляется в 6:15 каждое утро.|Расписание, Present Simple.|leaves/is leaving/leave
s What ___ at eight last night?|Что ты делал вчера в восемь вечера?|Процесс в момент прошлого, Past Continuous.|were you doing/did you/have you done
s She ___ yet.|Она ещё не позвонила.|yet в отрицании: Present Perfect.|hasn't called/didn't called/doesn't call
s I'll call you when I ___ home.|Я позвоню, когда приду домой.|После when о будущем ставим Present Simple.|get/will get/got
s If it ___ tomorrow, we'll stay at home.|Если завтра пойдёт дождь, мы останемся дома.|После if о будущем ставим Present Simple.|rains/will rain/rained
s They ___ married two years ago.|Они поженились два года назад.|ago: всегда Past Simple.|got/have got/get
s He ___ for an hour when the bus finally came.|Он ждал уже час, когда автобус наконец пришёл.|Длилось до момента в прошлом, Past Perfect Continuous.|had been waiting/has been waiting/waits
s My sister ___ football.|Моя сестра не любит футбол.|he, she, it: doesn't.|doesn't like/don't like/isn't liking
s ___ you go out last night?|Ты вчера вечером куда-нибудь ходил?|last night: Past Simple, вопрос с did.|Did/Have/Do
s We ___ three cups of coffee so far today.|За сегодня мы выпили уже три чашки кофе.|so far: день не закончился, Present Perfect.|have drunk/drank/drink
s By May I ___ here for a year.|В мае будет год, как я здесь работаю.|К моменту в будущем уже длится, Future Perfect Continuous.|will have been working/am working/worked
s You ___ your keys! It's so annoying.|Вечно ты теряешь ключи! Так раздражает.|always + Continuous: раздражающая привычка.|are always losing/always loses/have always lose
s When I was a child, I ___ milk.|В детстве я терпеть не мог молоко.|Прошлое, глагол состояния, Past Simple.|hated/was hating/have hated
# art|Артикли|doc
s I need ___ pen. Any pen is fine.|Мне нужна ручка. Подойдёт любая.|Любая, одна из многих: a.|a/the/an
s Can you close ___ window, please?|Закройте, пожалуйста, окно.|Понятно, какое окно: the.|the/a/an
s She's ___ engineer.|Она инженер.|Профессия, гласный звук: an.|an/a/the
s I waited for ___ hour.|Я ждал час.|h не читается, звук гласный: an hour.|an/a/без артикля
s He studies at ___ university in Spain.|Он учится в университете в Испании.|Звук «ю» согласный: a university.|a/an/без артикля
s It's ___ best film of the year.|Это лучший фильм года.|Превосходная степень: the.|the/a/без артикля
s I love ___ music.|Я люблю музыку.|Музыка вообще: без артикля.|без артикля/the/a
s They had ___ lunch at one.|Они пообедали в час.|Приёмы пищи: без артикля.|без артикля/the/a
s ___ sun is very hot today.|Солнце сегодня очень горячее.|Единственное в своём роде: the.|The/A/An
s She speaks ___ English very well.|Она очень хорошо говорит по-английски.|Языки: без артикля.|без артикля/the/an
s We live on ___ first floor.|Мы живём на втором этаже (first floor по-британски).|Порядковое числительное: the.|the/a/без артикля
s I saw a cat. ___ cat was black.|Я увидел кота. Кот был чёрный.|Уже упомянули: the.|The/A/An
# exc|Исключения|doc
s I enjoy ___ in the sea.|Мне нравится плавать в море.|После enjoy только -ing.|swimming/to swim/swim
s She decided ___ a new job.|Она решила найти новую работу.|decide + to.|to find/finding/find
s He stopped ___ two years ago. He's healthier now.|Он бросил курить два года назад. Теперь он здоровее.|stop + -ing = бросить.|smoking/to smoke/smoke
s Don't forget ___ the door!|Не забудь запереть дверь!|forget + to: о том, что ещё надо сделать.|to lock/locking/lock
s Let me ___ you.|Позвольте мне вам помочь.|let + глагол без to.|help/to help/helping
s You should ___ more water.|Тебе следует пить больше воды.|should + глагол без to.|drink/to drink/drinking
s I'm looking forward to ___ you.|С нетерпением жду встречи с вами.|look forward to + -ing.|seeing/see/saw
s The news ___ good.|Новости хорошие.|news всегда в единственном числе.|is/are/were
s She gave me some useful ___.|Она дала мне несколько полезных советов.|advice не бывает во множественном числе.|advice/advices/an advice
s There are three ___ in the garden.|В саду трое детей.|child — children.|children/childs/childrens
s The police ___ looking for him.|Полиция его ищет.|police: всегда are.|are/is/has
s My ___ hurt after the walk.|После прогулки у меня болят ступни.|foot — feet.|feet/foots/feets
s She works very ___.|Она очень много работает.|hard = усердно, hardly = едва.|hard/hardly/harder
s I haven't seen him ___.|В последнее время я его не видел.|lately = в последнее время.|lately/late/later
s He speaks French ___.|Он хорошо говорит по-французски.|good отвечает на «какой», well на «как».|well/good/goodly
s This is the ___ day of my life!|Это худший день в моей жизни!|bad — worse — worst.|worst/worse/baddest
# irr|Неправильные глаголы|book
`+window.IRR.filter(v=>v[0]!='be').map(([a,b,c,r],i)=>{const reg=/e$/.test(a)?a+'d':a+'ed',third=i%2==0,ans=third?c:b,o=[ans,...[reg,third?b:c,a+(/(o|sh|ch)$/.test(a)?'es':'s'),a+'en',a+'ing'].filter(x=>x!=ans&&!(a=='show'&&x=='showed'))].filter((x,k,l)=>l.indexOf(x)==k).slice(0,3);return`s ${a} — ${third?b+' — ___':'___ — '+c}|${r}|${third?'Третья форма, для Perfect: have '+c+'.':'Вторая форма, для Past Simple.'}|${o.join('/')}`}).join('\n')+'\n';
