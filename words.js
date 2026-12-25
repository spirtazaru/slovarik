// Формат: "# id|Тема|источник"  (doc = Google-документ, book = темы English File Intermediate, eng = инженерный)
// Слово:  "часть_речи английский|перевод|пример|=антоним ~группа_синонимов"
// n сущ., v глагол, a прил., r наречия и связки, f выражения, p предлоги (@ перед ответом, ! неверные варианты)
window.WORDS_SRC = `
# doc|Мой словарик|doc
v choose|выбирать|You can choose any seat you like.
v catch|ловить, успеть (на транспорт)|We ran to catch the last bus.|=drop
v drop|ронять, бросать|Be careful, don't drop that glass.|=catch
v enjoy|наслаждаться, получать удовольствие|I enjoy cooking for my friends.|=dislike
v dislike|не любить, не нравиться|I dislike getting up early.|=enjoy
v agree|соглашаться|We agree that the plan is good.
v invite|приглашать|They invited fifty guests to the wedding.
f I am sick and tired|я сыт по горло, мне надоело|I am sick and tired of this noise!
n carbs|углеводы|Bread and pasta are full of carbs.
n fats|жиры|Nuts contain healthy fats.
n protein|белок (питательное вещество)|Eggs are a good source of protein.
f acquire knowledge|приобретать знания|Students acquire knowledge through practice.
n wisdom|мудрость|My grandmother is a woman of great wisdom.
v put|класть, ставить|Put your bag on the chair.
r whenever|всякий раз когда, когда бы ни|Call me whenever you need help.
v disrupt|нарушать, срывать|Bright screens can disrupt your sleep.
r vice versa|наоборот|He helps me with maths and vice versa.
n opposite|противоположность|Hot is the opposite of cold.
v suggest|предлагать, советовать|I suggest taking a taxi.|~propose
f be less likely to|с меньшей вероятностью (сделать что-то)|People who sleep well are less likely to get ill.
r according to|согласно, по словам|According to the study, coffee is good for you.
v carry out|проводить, выполнять|Scientists carried out an experiment.
f whites and yolks|белки и желтки|Separate the whites and yolks first.
f this coming fall|предстоящей осенью|We are moving to Boston this coming fall.
f mentally alert|в ясном уме, бодрый умом|A short walk keeps you mentally alert.
a miserable|мерзкий (о погоде), несчастный|It was a cold, miserable day.
a overcast|пасмурный|The sky is overcast, so take an umbrella.
f be under the weather|плохо себя чувствовать, приболеть|I'm a bit under the weather today.|~ill
n lung|лёгкое (орган)|Smoking damages your lungs.
n proposal|предложение (идея или руки и сердца)|The company accepted our proposal.
v propose|предлагать, делать предложение|He proposed a new schedule.|~propose
v commit|совершать (преступление, ошибку)|He didn't commit the crime.
f agree in principle|согласиться в принципе|They agreed in principle to the deal.
v expire|истекать (о сроке)|My passport expires in June.
n pork|свинина|She doesn't eat pork.
n beef|говядина|This soup is made with beef.
a ill|больной|He was ill for two weeks.|~ill
a healthy|здоровый|You look healthy and rested.|=sick
n cold|простуда|I caught a cold last week.
n stomach|желудок, живот|My stomach hurts.
a sick|больной (или когда тошнит)|I feel sick after that boat trip.|=healthy ~ill
n headache|головная боль|Loud music gives me a headache.
f get well soon|поправляйся|Get well soon! We miss you.
a roast|запечённый, жареный в духовке|We had roast chicken for lunch.
f the rest of|остаток, остальная часть|I spent the rest of the day in bed.
r obviously|очевидно|She was obviously tired.
n bill|счёт (за услуги)|Can we have the bill, please?
n mortgage|ипотека|They pay their mortgage every month.
v lend|одалживать (кому-то)|Can you lend me ten pounds?|=borrow
v borrow|брать взаймы|I borrowed some money from my brother.|=lend
v owe|быть должным, задолжать|I still owe you twenty euros.
n borrower|заёмщик|The borrower must repay the bank in a year.
f be worth sth|стоить (иметь ценность)|This old car is worth a lot of money.
v afford|позволить себе (по деньгам)|We can't afford a new car.
a filthy|очень грязный|Your boots are filthy!|~dirty
a hilarious|уморительный, очень смешной|The film was hilarious.|~funny
a starving|умирающий от голода|What's for dinner? I'm starving!
a delighted|в восторге, очень довольный|We were delighted with the news.|~happy
a terrified|в ужасе, очень напуганный|She is terrified of spiders.|~afraid
a boiling|очень жаркий, кипящий|Open the window, it's boiling in here!|=freezing
a enormous|огромный|They live in an enormous house.|~big =tiny
f owe sth to sb|быть обязанным чем-то кому-то|He owes his success to his parents.
f both … and …|и то, и другое; как ..., так и ...|I like both tea and coffee.|=neither … nor …
f neither … nor …|ни то, ни другое; ни ..., ни ...|He speaks neither French nor German.|=both … and …
f either … or …|или ..., или ...; либо одно, либо другое|You can have either soup or salad.
f by the way|кстати|By the way, your sister called.
n personality|характер, личность|She has a very strong personality.
n appearance|внешность|Don't judge people by their appearance.
a mean|скупой, злой|He's too mean to buy anyone a coffee.|=generous
v cut down on|сократить потребление, есть меньше|I'm trying to cut down on sugar.
v cut out|полностью исключить (из рациона)|She has cut out meat completely.
v eat out|есть не дома, ходить в рестораны|We eat out every Friday.
v skip|пропускать|Don't skip breakfast.
v digest|переваривать (пищу)|It takes hours to digest a big meal.
n endurance|выносливость|Running long distances needs endurance.
v leave|уезжать, уходить|The train leaves at six.|=arrive
v arrive|прибывать|We arrived late at night.|=leave
v travel|путешествовать|They travel a lot for work.|=stay
v stay|оставаться|I stayed at home all weekend.|=travel
n duck|утка|A duck is swimming on the lake.
n breakfast|завтрак|I usually have eggs for breakfast.
n week|неделя|I'll see you next week.
n suggestion|предложение, совет|That's a good suggestion!
# state|Глаголы состояния|doc
v belong|принадлежать|This jacket belongs to Tom.
v own|владеть|They own two restaurants.|~own
v possess|обладать|She possesses a rare talent.|~own
v weigh|весить|My suitcase weighs 20 kilos.
v measure|измерять, иметь размер|The room measures four by five metres.
v believe|верить, полагать|I don't believe his story.
v imagine|представлять, воображать|Imagine a world without phones.
v understand|понимать|I don't understand this rule.
v prefer|предпочитать|I prefer tea to coffee.
v wish|желать|I wish you good luck.
v seem|казаться|You seem tired today.|~seem
v appear|казаться, появляться|He appears to be asleep.|~seem
v sound|звучать|That sounds like a great idea.
v taste|быть на вкус, пробовать|This soup tastes horrible.
v smell|пахнуть, нюхать|The bread smells wonderful.
v recognize|узнавать|I didn't recognize you with short hair.
# body|Тело|book
n heart|сердце|My heart is beating fast.
n liver|печень|Alcohol is bad for your liver.
n brain|мозг|The brain needs a lot of energy.
n muscle|мышца|Swimming makes your muscles stronger.
n chin|подбородок|He has a small scar on his chin.
n forehead|лоб|She put a cold towel on her forehead.
n lips|губы|My lips are dry.
n neck|шея|Giraffes have very long necks.
n shoulder|плечо|He carried the child on his shoulders.
n tongue|язык (орган)|The soup burned my tongue.
n thumb|большой палец руки|I cut my thumb with a knife.
n toe|палец ноги|I hit my toe on the door.
n knee|колено|My knee hurts when I run.
n palm|ладонь|He wrote the number on his palm.
n wrist|запястье|She wears a watch on her left wrist.
n elbow|локоть|Take your elbows off the table.
v bite|кусать|Does your dog bite?
v chew|жевать|Chew your food slowly.
v clap|хлопать, аплодировать|Everybody clapped at the end.
v kick|пинать, бить ногой|He kicked the ball over the wall.
v nod|кивать|She nodded and smiled.
v point|указывать (пальцем)|It's rude to point at people.
v scratch|чесать, царапать|The cat scratched my hand.
v stare|пристально смотреть|Why are you staring at me?
v throw|бросать|Throw me the keys!
v touch|трогать|Please don't touch the paintings.
v whistle|свистеть|He whistled to his dog.
v wave|махать (рукой)|She waved goodbye from the train.
# food|Еда и готовка|book
n shrimps|мелкие креветки|I had rice with shrimps.
n crab|краб|We ate fresh crab by the sea.
n mussels|мидии|Mussels cook in a few minutes.
n squid|кальмар|Have you ever tried fried squid?
n salmon|лосось|Salmon is an oily fish.
n tuna|тунец|I'd like a tuna sandwich.
n lamb|баранина, ягнёнок|Lamb is popular in Greece.
n aubergine|баклажан|Slice the aubergine and fry it.
n beetroot|свёкла|Borscht is made with beetroot.
n cabbage|капуста|Chop the cabbage very thinly.
n courgette|кабачок|I put courgettes in the soup.
n cucumber|огурец|Add some cucumber to the salad.
n green beans|стручковая фасоль|The steak comes with green beans.
n red pepper|красный сладкий перец|I'd like red pepper on my pizza.
n avocado|авокадо|Is this avocado ripe?
n cherry|вишня, черешня|She ate a bowl of cherries.
n grapes|виноград|Wine is made from grapes.
n lemon|лимон|Would you like lemon in your tea?
n mango|манго|This mango is really sweet.
n melon|дыня|Melon is perfect on a hot day.
n peach|персик|Peaches are in season in summer.
n pear|груша|This pear is too hard.
n raspberry|малина|We picked raspberries in the garden.
a boiled|варёный|I had a boiled egg for breakfast.
a baked|печёный|Baked potatoes are easy to make.
a fried|жареный (на сковороде)|He loves fried eggs.
a grilled|приготовленный на гриле|Grilled fish is a healthy choice.
a steamed|приготовленный на пару|I'll have steamed vegetables.
a canned|консервированный|Canned tomatoes are cheap.
a frozen|замороженный|We always have frozen peas at home.
a raw|сырой|Sushi is made with raw fish.
a spicy|острый (о еде)|This curry is too spicy for me.|=mild
a mild|неострый, мягкий|I'd prefer a mild sauce.|=spicy
a fresh|свежий|The bread is fresh this morning.
a low-fat|обезжиренный|She buys low-fat yoghurt.
a takeaway|(еда) навынос|Let's get a takeaway pizza.
# char|Характер|book
a affectionate|ласковый, нежный|Our cat is very affectionate.|=cold-hearted
a cold-hearted|чёрствый, бессердечный|What a cold-hearted thing to say!|=affectionate
a aggressive|агрессивный|He gets aggressive when he drives.|=gentle
a gentle|мягкий, нежный, бережный|Be gentle with the baby.|=aggressive
a ambitious|амбициозный, целеустремлённый|She's ambitious and wants to run the company.|=unambitious
a unambitious|неамбициозный|He is unambitious and happy with his job.|=ambitious
a anxious|тревожный, обеспокоенный|She's anxious about her exam.|=calm
a calm|спокойный|Stay calm and call the doctor.|=anxious
a bossy|любящий командовать|My older sister is so bossy!
a charming|обаятельный|The new boss is charming.
a competitive|соревновательный, любящий побеждать|He's so competitive that he hates losing.
a curious|любопытный|Children are naturally curious.
a generous|щедрый|It was generous of you to pay for us.|=mean
a honest|честный|To be honest, I don't like it.|=dishonest
a dishonest|нечестный|It's dishonest to copy homework.|=honest
a imaginative|с богатым воображением|She writes imaginative stories.|=unimaginative
a unimaginative|лишённый воображения|It was a dull, unimaginative film.|=imaginative
a independent|независимый, самостоятельный|She's independent and lives alone.|=dependent
a dependent|зависимый|He is still dependent on his parents.|=independent
a insecure|неуверенный в себе|Teenagers often feel insecure.|=self-confident
a self-confident|уверенный в себе|You need to be self-confident on stage.|=insecure
a jealous|ревнивый, завистливый|He's jealous of his little brother.
a kind|добрый|The nurse was very kind to me.|=unkind
a unkind|недобрый, жестокий|Don't be unkind to animals.|=kind
a moody|с переменчивым настроением|He's moody before his morning coffee.
a organized|организованный, собранный|She's organized and never misses a meeting.|=disorganized
a disorganized|неорганизованный, несобранный|I'm so disorganized that I lose everything.|=organized
a patient|терпеливый|Good teachers are patient.|=impatient
a impatient|нетерпеливый|Don't be impatient, it's nearly ready.|=patient
a polite|вежливый|He's always polite to customers.|=rude
a rude|грубый, невежливый|It's rude to talk with your mouth full.|=polite
a rebellious|бунтарский, непослушный|She was rebellious as a teenager.|=obedient
a obedient|послушный|It's a very obedient dog.|=rebellious
a reliable|надёжный|He's reliable and always on time.|=unreliable
a unreliable|ненадёжный|The buses here are unreliable.|=reliable
a responsible|ответственный|She's responsible enough to stay home alone.|=irresponsible
a irresponsible|безответственный|Driving so fast is irresponsible.|=responsible
a selfish|эгоистичный|Don't be selfish, share your sweets.|=unselfish
a unselfish|неэгоистичный, самоотверженный|It was an unselfish act of kindness.|=selfish
a sensible|благоразумный, здравомыслящий|Be sensible and take a coat.|=silly
a silly|глупый|It was a silly mistake.|=sensible
a sensitive|чувствительный, ранимый|He's sensitive and gets upset easily.|=insensitive
a insensitive|бестактный, нечуткий|That was an insensitive joke.|=sensitive
a sociable|общительный|She's sociable and loves parties.|=unsociable ~outgoing
a unsociable|необщительный, нелюдимый|I feel unsociable tonight.|=sociable
a outgoing|открытый, общительный|He's outgoing and makes friends easily.|=shy ~outgoing
a shy|застенчивый|I was too shy to ask.|=outgoing
a spoilt|избалованный|That spoilt boy always gets what he wants.
a stubborn|упрямый|He's too stubborn to say sorry.|=flexible
a flexible|гибкий|My working hours are flexible.|=stubborn
a talkative|разговорчивый|My neighbour is very talkative.|=quiet
a quiet|тихий, молчаливый|He's a quiet man who says little.|=talkative
a hard-working|трудолюбивый|She's the most hard-working student in class.|=lazy
a lazy|ленивый|I'm too lazy to cook today.|=hard-working
a mature|зрелый, взрослый (по поведению)|He's very mature for his age.|=immature
a immature|незрелый, инфантильный|Stop laughing, you're so immature!|=mature
a friendly|дружелюбный|The locals are friendly.|=unfriendly
a unfriendly|недружелюбный|The receptionist was unfriendly.|=friendly
a tidy|аккуратный, опрятный|Keep your room tidy.|=untidy
a untidy|неряшливый, неопрятный|His desk is always untidy.|=tidy
a sympathetic|сочувствующий|She was sympathetic when I lost my job.
a relaxed|расслабленный, спокойный|I feel relaxed after yoga.|=tense
a tense|напряжённый|Everyone was tense before the match.|=relaxed
# family|Семья|book
n couple|пара (двое людей)|The couple next door have twins.
n stepmother|мачеха|I get on well with my stepmother.
n stepfather|отчим|Her stepfather taught her to drive.
n half-sister|единокровная (единоутробная) сестра|My half-sister lives with my father.
n adopted child|приёмный ребёнок|They have two sons and an adopted child.
n only child|единственный ребёнок в семье|As an only child, I often played alone.
n relative|родственник|All our relatives came to the party.
n great-grandfather|прадедушка|My great-grandfather was a sailor.
n nephew|племянник|My nephew is starting school.
n niece|племянница|I bought a doll for my niece.
n single parent|родитель-одиночка|It's hard being a single parent.
n twins|близнецы|The twins look exactly the same.
n sibling|брат или сестра|Do you have any siblings?
# money|Деньги|book
v charge|брать плату, взимать|They charged us 50 euros for the room.
v cost|стоить (о цене)|How much did your phone cost?
v earn|зарабатывать|He earns more than his boss.
v inherit|наследовать|She inherited a house from her aunt.
v invest|вкладывать, инвестировать|He invested his savings in gold.
v raise money|собирать деньги (на благотворительность)|We raised money for the local hospital.
v save|копить, экономить|I'm saving for a holiday.|=waste
v waste|тратить впустую|Don't waste money on things you don't need.|=save
v spend|тратить|She spends a lot on clothes.
v take out money|снимать деньги|I need to take out some money.
v pay back|возвращать долг|I'll pay you back tomorrow.
n bank account|банковский счёт|I opened a bank account online.
n budget|бюджет|We have a small budget for the trip.
n cash machine|банкомат|Is there a cash machine near here?
n coin|монета|I found an old coin in the garden.
n note|банкнота, купюра|Can you change a fifty-euro note?
n loan|кредит, заём|He got a loan to start a business.
n salary|зарплата|Her salary goes up every year.
n tax|налог|Do you pay tax on this income?
n insurance|страховка|You need travel insurance.
n debt|долг|He finally paid all his debts.
n contactless payment|бесконтактная оплата|We accept contactless payment.
n receipt|чек (кассовый)|Keep the receipt in case you return it.
f live off sb|жить за чей-то счёт|He's thirty and still lives off his parents.
f live on|жить на (сумму)|It's hard to live on this salary.
f be in debt|быть в долгах|They're in debt after buying the flat.
f be broke|быть без гроша|I can't go out, I'm broke.
# strong|Сильные прилагательные|book
a ancient|древний|We visited an ancient temple.|=modern
a modern|современный|I prefer modern art.|=ancient
a exhausted|измотанный|I was exhausted after the race.
a tiny|крошечный|The kitchen is tiny.|=enormous
a freezing|очень холодный, ледяной|Close the door, it's freezing!|=boiling
a furious|в ярости, взбешённый|My dad was furious when I broke the car.
a delicious|очень вкусный|This cake is delicious!
a fascinating|увлекательный, очень интересный|It's a fascinating book about space.
a awful|ужасный, кошмарный|The hotel was awful.|~bad =wonderful
a terrible|ужасный, очень плохой|I had a terrible night.|~bad
a wonderful|замечательный, чудесный|Thank you for a wonderful evening.|=awful ~good
a fantastic|фантастический, потрясающий|The view from here is fantastic.|~good
a amazed|поражённый, изумлённый|I was amazed by the size of the city.
a positive|абсолютно уверенный, позитивный|Are you sure? Yes, I'm positive.|=negative
a negative|отрицательный, негативный|Try not to be so negative.|=positive
a spotless|безупречно чистый|Her flat is always spotless.|=filthy
a brilliant|блестящий, гениальный|What a brilliant idea!|~good
a terrifying|ужасающий, очень страшный|The storm was terrifying.|~scary
# trans|Транспорт и поездки|book
n coach|междугородний автобус|The coach to Oxford leaves at nine.
n lorry|грузовик|A lorry is blocking the road.
n van|фургон|We rented a van to move house.
n motorway|автомагистраль|The speed limit on the motorway is 70.
n underground|метро|The quickest way is by underground.
n platform|платформа|The train leaves from platform four.
n carriage|вагон|Our seats are in the last carriage.
n scooter|скутер, самокат|He goes to work by scooter.
n tram|трамвай|Take the tram to the city centre.
n car crash|автоавария|Nobody was hurt in the car crash.
n cycle lane|велодорожка|Don't park in the cycle lane.
n parking fine|штраф за парковку|I got a parking fine yesterday.
n pedestrian zone|пешеходная зона|The old town is a pedestrian zone.
n petrol station|заправка|Stop at the next petrol station.
n roadworks|дорожные работы|There are roadworks on the main street.
n rush hour|час пик|I never drive in the rush hour.
n seat belt|ремень безопасности|Please fasten your seat belt.
n speed camera|камера контроля скорости|Slow down, there's a speed camera.
n speed limit|ограничение скорости|He was driving over the speed limit.
n taxi rank|стоянка такси|There's a taxi rank outside the station.
n traffic jam|пробка (на дороге)|We were stuck in a traffic jam for an hour.
n traffic lights|светофор|Turn left at the traffic lights.
n flight|рейс, перелёт|Our flight was delayed.
n journey|поездка, путь|It's a three-hour journey by car.
v break down|сломаться (о машине)|Our car broke down on the way home.
v end up|в итоге оказаться|We got lost and ended up in a village.
v pick up|забирать, подвозить|I'll pick you up at seven.
v run out of|израсходовать, остаться без|We've run out of petrol.
v set off|отправляться в путь|We set off early in the morning.
v look out|быть осторожным, берегись|Look out! There's a car coming.
f How long does it take?|Сколько времени это занимает?|How long does it take to get to the airport?
# phone|Телефон и общение|book
v swipe|проводить пальцем по экрану|Swipe left to delete the message.
v hang up|положить трубку|She hung up before I could answer.
v call back|перезвонить|I'll call you back in five minutes.
v leave a message|оставить сообщение|He didn't answer, so I left a message.
v text|писать сообщение|Text me when you get home.
f be engaged|быть занятым (о линии)|I rang him, but the line was engaged.
f on silent|на беззвучном режиме|Put your phone on silent, please.
n ringtone|рингтон|Your ringtone is really annoying.
n screensaver|заставка|My screensaver is a photo of my dog.
n call centre|колл-центр|He works in a call centre.
v interrupt|перебивать, прерывать|Please don't interrupt me.
v greet|приветствовать|She greeted us with a smile.
n manners|манеры|He has very good manners.
# feel|-ed / -ing: чувства|book
a bored|скучающий, кому скучно|I'm bored. Let's go out.|=interested
a boring|скучный|The lecture was long and boring.|=exciting
a exciting|захватывающий|It was an exciting match.|=boring
a excited|взволнованный, в предвкушении|The kids are excited about the trip.
a interested|заинтересованный|I'm interested in history.|=bored
a depressed|подавленный|He felt depressed after losing his job.|=cheerful
a cheerful|жизнерадостный|She's always cheerful in the morning.|=depressed
a depressing|удручающий, наводящий тоску|The news is so depressing.
a embarrassed|смущённый|I was embarrassed when I forgot her name.|=proud
a embarrassing|неловкий, постыдный|It was an embarrassing mistake.
a proud|гордый|I'm proud of my daughter.|=embarrassed
a frightened|испуганный|Are you frightened of the dark?|~afraid
a frightening|пугающий|It was a frightening experience.|~scary
a frustrated|раздосадованный, в отчаянии от неудач|I get frustrated when my computer is slow.
a frustrating|вызывающий досаду|It's frustrating when nobody listens.
a tired|уставший|I'm tired after work.|=rested
a rested|отдохнувший|I feel rested after the holiday.|=tired
a tiring|утомительный|It was a tiring journey.
a disappointed|разочарованный|We were disappointed with the food.|=satisfied
a satisfied|довольный, удовлетворённый|The customer was satisfied with the service.|=disappointed
a disappointing|разочаровывающий|The end of the film was disappointing.
a confused|сбитый с толку|I'm confused. Can you explain it again?
a confusing|запутанный, непонятный|These instructions are confusing.
a annoyed|раздражённый|She was annoyed because I was late.
a annoying|раздражающий|That noise is annoying.
a surprised|удивлённый|I was surprised to see him.
a surprising|удивительный, неожиданный|The results were surprising.
# sport|Спорт|book
n referee|судья (на поле)|The referee stopped the game.
n umpire|судья (в теннисе)|The umpire said the ball was out.
n captain|капитан|She's the captain of the team.
n coach (trainer)|тренер|Our coach makes us run every day.
n fans|болельщики|The fans were singing all night.
n opponent|соперник|She beat her opponent easily.
n spectator|зритель (на стадионе)|There were 40,000 spectators.
n court|корт, площадка|The hotel has a tennis court.
n pitch|футбольное поле|The players walked onto the pitch.
n track|беговая дорожка, трек|He ran four times round the track.
n slope|склон (лыжный)|This slope is for beginners.
n stadium|стадион|The stadium was full.
v beat|побеждать (соперника), обыгрывать|Brazil beat Spain 3-1.
v win|выигрывать|Who won the match?|=lose
v lose|проигрывать, терять|We lost the final.|=win
v draw|сыграть вничью|The teams drew 2-2.
v warm up|разминаться|Always warm up before you run.
v get injured|получить травму|He got injured in the first half.
v get fit|привести себя в форму|I'm swimming to get fit.
v train|тренироваться|They train three times a week.
v send off|удалить с поля|Two players were sent off.
v knock out|выбить (из турнира)|We were knocked out in the semi-final.
v take up|начать заниматься (хобби)|She took up tennis at forty.|=give up
v give up|бросать, сдаваться|Don't give up now!|=take up
v cheat|жульничать|He cheated in the card game.
# love|Отношения|book
n classmate|одноклассник|A classmate helped me with my homework.
n close friend|близкий друг|She's a close friend of mine.
n colleague|коллега|I had lunch with a colleague.
n ex|бывший, бывшая|I saw my ex at the party.
n fiancé|жених|Her fiancé is a doctor.
n flatmate|сосед по квартире|My flatmate never washes up.
n husband|муж|Her husband works abroad.
n wife|жена|His wife is a pilot.
v be together|быть вместе, встречаться|They've been together for two years.
v become friends|подружиться|We became friends at university.
v break up|расстаться|They broke up last month.
v get in touch|связаться|Get in touch when you're in town.
v get married|пожениться|They're getting married in May.|=get divorced
v get divorced|развестись|My parents got divorced.|=get married
v get to know|узнать поближе|I'd like to get to know her better.
v go out together|встречаться (о паре)|They've been going out together since school.
v have sth in common|иметь что-то общее|We have a lot in common.
v lose touch|потерять связь|We lost touch after school.|=keep in touch
v keep in touch|поддерживать связь|Let's keep in touch!|=lose touch
v propose to|сделать предложение (руки)|He proposed to her in Paris.
v argue|спорить, ссориться|They argue about money.
v get on with|ладить с|I get on with all my colleagues.
v fall in love|влюбиться|They fell in love at first sight.
# cinema|Кино|book
n action film|боевик|It's an action film with great car chases.
n animation|мультфильм|Adults love this animation too.
n comedy|комедия|Let's watch a comedy tonight.
n drama|драма|It's a drama about a poor family.
n historical film|исторический фильм|It's a historical film about ancient Rome.
n horror film|фильм ужасов|I can't sleep after a horror film.
n musical|мюзикл|She sings in a musical.
n rom-com|романтическая комедия|It's a typical rom-com with a happy ending.
n science fiction|научная фантастика|Science fiction is my favourite genre.
n thriller|триллер|The thriller kept me awake till two.
n war film|военный фильм|It's a war film based on real events.
n western|вестерн|My grandfather loves old westerns.
n cast|актёрский состав|The film has a brilliant cast.
n director|режиссёр|The director won an Oscar.
n extra|статист, актёр массовки|He worked as an extra in a big film.
n audience|зрители, публика|The audience laughed a lot.
n plot|сюжет|The plot is hard to follow.
n scene|сцена (эпизод)|The final scene made me cry.
n script|сценарий|She wrote the script in a month.
n sequel|продолжение, сиквел|The sequel is worse than the first film.
n soundtrack|саундтрек|I love the soundtrack.
n special effects|спецэффекты|The special effects are amazing.
n star|звезда|He became a star at twenty.
n subtitles|субтитры|I watch films with English subtitles.
n trailer|трейлер|Have you seen the trailer?
n review|рецензия, отзыв|The film got good reviews.
f be based on|быть основанным на|The film is based on a true story.
f be set in|происходить в (о действии фильма)|The film is set in New York.
f be shot on location|быть снятым на натуре|It was shot on location in Iceland.
f be dubbed|быть дублированным|The film was dubbed into Russian.
v play the part of|играть роль|She plays the part of the queen.
# edu|Образование|book
n nursery school|детский сад|My son goes to nursery school.
n primary school|начальная школа|She teaches at a primary school.
n secondary school|средняя школа|He left secondary school at sixteen.
n boarding school|школа-интернат|Harry went to a boarding school.
n private school|частная школа|Private schools are expensive.
n state school|государственная школа|Most children go to a state school.
n head teacher|директор школы|The head teacher spoke to my parents.
n pupil|ученик|There are thirty pupils in the class.
n term|четверть, семестр|Exams are at the end of term.
n timetable|расписание|Check the timetable for Monday.
n degree|учёная степень, диплом|She has a degree in physics.
n graduate|выпускник вуза|Many graduates can't find a job.
v graduate from|окончить (университет)|He graduated from university in 2015.
v revise|повторять материал|I have to revise for my exam.
v pass an exam|сдать экзамен|I hope I pass the exam.|=fail an exam
v fail an exam|провалить экзамен|If you fail the exam, you can take it again.|=pass an exam
v take an exam|сдавать экзамен (процесс)|We're taking an exam tomorrow.
v behave|вести себя|The children behaved very well.
v be punished|быть наказанным|He was punished for being late.
v be expelled|быть исключённым из школы|She was expelled for cheating.
a strict|строгий|Our teacher is very strict.
# house|Дом и жильё|book
n suburbs|пригород|They live in the suburbs of London.
n outskirts|окраина|The factory is on the outskirts of the city.
n village|деревня|He grew up in a small village.
n residential area|жилой район|It's a quiet residential area.
n detached house|отдельно стоящий дом|They bought a detached house.
n terraced house|таунхаус, дом рядовой застройки|We live in a terraced house.
n cottage|коттедж, деревенский домик|They rent a cottage by the lake.
n balcony|балкон|I have breakfast on the balcony.
n basement|подвал|The washing machine is in the basement.
n ceiling|потолок|The room has a high ceiling.
n chimney|дымоход, труба|Smoke came out of the chimney.
n entrance|вход|I'll meet you at the entrance.|=exit
n exit|выход|Where is the nearest exit?|=entrance
n fence|забор|There's a fence round the garden.
n fireplace|камин|We sat by the fireplace.
n gate|калитка, ворота|Close the gate, please.
n ground floor|первый этаж (брит.)|The kitchen is on the ground floor.
n top floor|верхний этаж|My flat is on the top floor.
n roof|крыша|There's a cat on the roof.
n steps|ступеньки|Be careful on the steps.
n terrace|терраса|Let's eat on the terrace.
n path|дорожка, тропинка|The path goes to the river.
n landlord|арендодатель, хозяин квартиры|My landlord put the rent up.
n rent|арендная плата|The rent is due on Monday.
a cosy|уютный|What a cosy little room!
a spacious|просторный|The flat is light and spacious.|=cramped
a cramped|тесный|The office is small and cramped.|=spacious
a light|светлый|The living room is very light.|=dark
a dark|тёмный|It gets dark early in winter.|=light
a peaceful|тихий, умиротворённый|The village is peaceful.|=noisy
a noisy|шумный|Our street is really noisy.|=peaceful
# shop|Покупки|book
n department store|универмаг|You can buy anything in this department store.
n shopping centre|торговый центр|The new shopping centre has 200 shops.
n supermarket|супермаркет|I go to the supermarket on Saturdays.
n chain store|сетевой магазин|Every town has the same chain stores.
n bargain|выгодная покупка|These shoes were a real bargain.
n discount|скидка|Students get a ten per cent discount.
n sale|распродажа|I bought this coat in a sale.
n basket|корзина|Put the milk in the basket.
n trolley|тележка|We need a trolley for all this.
n checkout|касса (в супермаркете)|There's a long queue at the checkout.
n queue|очередь|We stood in a queue for an hour.
n customer|покупатель, клиент|The customer wants to speak to you.
n shop assistant|продавец|Ask the shop assistant for help.
n label|этикетка|Read the label before you wash it.
n complaint|жалоба|I'd like to make a complaint.
n refund|возврат денег|Can I have a refund, please?
n choice|выбор|You made the right choice.
n payment|платёж|The payment didn't go through.
n delivery|доставка|Delivery is free this week.
n advertisement|реклама, объявление|I saw an advertisement for this job.
v try on|примерять|Can I try on these jeans?
v take back|вернуть (товар в магазин)|I took the shirt back because it was too small.
v fit|подходить по размеру|These jeans don't fit me.
v suit|идти, быть к лицу|That colour really suits you.
v complain|жаловаться|He complained about the service.
v compensate|компенсировать|They compensated us for the delay.
# work|Работа|book
n CV|резюме|Send us your CV by email.
n covering letter|сопроводительное письмо|Write a short covering letter.
n job interview|собеседование|I have a job interview tomorrow.
n qualifications|квалификация, дипломы|She has excellent qualifications.
n overtime|сверхурочная работа|He did ten hours of overtime.
n shift|смена|The night shift starts at ten.
n training course|учебный курс|The company sent me on a training course.
n employer|работодатель|My employer is fair.|=employee
n employee|сотрудник, наёмный работник|The company has fifty employees.|=employer
n permanent job|постоянная работа|I'd like a permanent job.|=temporary job
n temporary job|временная работа|I found a temporary job for the summer.|=permanent job
n experience|опыт|Do you have any work experience?
n skill|навык|Listening is an important skill.
v apply for|подавать заявление на (работу)|I applied for three jobs.
v be promoted|получить повышение|She was promoted after a year.
v be sacked|быть уволенным (за проступок)|He was sacked for stealing.
v be made redundant|попасть под сокращение|Fifty people were made redundant.
v resign|увольняться по собственному желанию|The manager resigned yesterday.
v retire|выходить на пенсию|My father retired at sixty-five.
v run a business|руководить бизнесом|They run a family business.
v set up a company|основать компанию|He set up a company at twenty.
a self-employed|работающий на себя|I'm self-employed, so I choose my hours.
a unemployed|безработный|He has been unemployed for a year.|=employed
a employed|имеющий работу|Are you employed at the moment?|=unemployed
a part-time|на неполный день|She has a part-time job in a café.|=full-time
a full-time|на полный день|It's a full-time position.|=part-time
# form|Прилагательные с -ful, -less, un-|book
a lucky|везучий|You're lucky to live here.|=unlucky ~lucky
a unlucky|невезучий|We were unlucky with the weather.|=lucky ~unl
a comfortable|удобный|This sofa is so comfortable.|=uncomfortable
a uncomfortable|неудобный|These shoes are uncomfortable.|=comfortable
a careful|осторожный|Be careful, the road is icy.|=careless
a careless|небрежный, невнимательный|It was a careless mistake.|=careful
a useful|полезный|Thanks for the useful advice.|=useless
a useless|бесполезный|This old map is useless.|=useful
a possible|возможный|Is it possible to pay by card?|=impossible
a impossible|невозможный|It's impossible to park here.|=possible
a successful|успешный|She's a successful writer.|=unsuccessful
a unsuccessful|безуспешный|His first business was unsuccessful.|=successful
a fortunate|удачливый, счастливый (о случае)|We were fortunate to find a hotel.|=unfortunate ~lucky
a unfortunate|неудачный, злополучный|It was an unfortunate accident.|=fortunate ~unl
r fortunately|к счастью|Fortunately, nobody was hurt.|=unfortunately
r unfortunately|к сожалению|Unfortunately, the shop is closed.|=fortunately
r carefully|осторожно, внимательно|Read the question carefully.
r especially|особенно|I love fruit, especially cherries.
r actually|на самом деле|Actually, I'm not hungry.
r recently|недавно, в последнее время|Have you seen her recently?
r at the moment|в данный момент|He's busy at the moment.
r gradually|постепенно|Her English is gradually improving.
r eventually|в конце концов|We eventually found the house.
r even though|хотя, несмотря на то что|I went out even though it was raining.
r however|однако|It was expensive. However, I bought it.
r so that|для того чтобы|Speak louder so that I can hear you.
# device|Техника|book
n adaptor|переходник|You need an adaptor for British sockets.
n charger|зарядное устройство|Can I use your charger?
n headphones|наушники|He can't hear you with his headphones on.
n keyboard|клавиатура|The keyboard isn't working.
n mouse|мышь|I need a new mouse for my laptop.
n plug|вилка (электрическая)|This plug doesn't fit.
n socket|розетка|Is there a socket near the bed?
n switch|выключатель|The light switch is by the door.
n remote control|пульт|Where's the remote control?
n USB cable|USB-кабель|Connect it with a USB cable.
n speaker|колонка|The speaker is too loud.
v switch on|включать|Switch on the light, please.|=switch off
v switch off|выключать|Don't forget to switch off the computer.|=switch on
v turn up|делать громче|Turn up the radio, I love this song.|=turn down
v turn down|делать тише|Could you turn down the music?|=turn up
v plug in|включать в розетку|Did you plug in the printer?|=unplug
v unplug|отключать от розетки|Unplug the iron after use.|=plug in
v install|устанавливать|I installed a new app.
v delete|удалять|I deleted the photo by mistake.
v update|обновлять|Update your phone tonight.
# crime|Преступления|book
n burglar|взломщик (квартирный вор)|The burglar came in through the window.
n robber|грабитель|The bank robber wore a mask.
n thief|вор|A thief stole my bike.
n murderer|убийца|The police caught the murderer.
n mugger|уличный грабитель|The mugger took her handbag.
n victim|жертва|The victim described the man.
n witness|свидетель|A witness saw the accident.
n suspect|подозреваемый|The police questioned the suspect.
n evidence|улики, доказательства|There isn't enough evidence.
n detective|детектив, следователь|The detective solved the case.
n judge|судья (в суде)|The judge sent him to prison.
n clue|зацепка, подсказка|The police found a clue in the car.
v solve|раскрывать, решать|They never solved the crime.
v prove|доказывать|Can you prove it?
v steal|красть|Somebody stole my wallet.
v arrest|арестовывать|The police arrested two men.
v break in|проникнуть со взломом|Somebody broke in last night.
a guilty|виновный|He was found guilty.|=innocent
a innocent|невиновный|She says she's innocent.|=guilty
# eng|Инженерный английский|eng
n scale|масштаб|The plan is drawn at a scale of 1:50.
n drawing|чертёж|Check the size on the drawing.
n detail drawing|деталировочный чертёж|The detail drawing shows the bolts.
n general arrangement drawing|чертёж общего вида|The general arrangement drawing shows the whole machine.
n schematic|схема (принципиальная)|The schematic shows how the wires connect.
n plan|вид сверху, план|This is the plan of the ground floor.
n elevation|вид спереди или сбоку, фасад|The front elevation shows the main door.
n section|разрез, сечение|A section shows the inside of the pipe.
n exploded view|покомпонентное изображение (взрыв-схема)|The exploded view shows all the parts separately.
n oblique projection|косоугольная проекция|In an oblique projection the front face is flat.
n isometric projection|изометрическая проекция|The isometric projection shows a corner at the front.
n computer-aided design|система автоматизированного проектирования|Computer-aided design saves engineers a lot of time.
n assembly|сборочный узел, сборка|The assembly has twelve parts.
n component|деталь, компонент|One component is broken.
n valve|клапан|Close the valve before you open the pipe.
n pipe|труба|Water flows through this pipe.
n sketch|набросок, эскиз|He made a quick sketch on paper.
f to scale|в масштабе|This sketch is not to scale.
a three-dimensional|трёхмерный|We need a three-dimensional model.|=two-dimensional
a two-dimensional|двумерный|A plan is a two-dimensional view.|=three-dimensional
a enlarged|увеличенный|There is an enlarged view of the screw.
# ptime|Предлоги времени|doc
p @on Wednesday|в среду|We have English on Wednesday.|!in,at
p @on Monday evening|в понедельник вечером|I'm free on Monday evening.|!in,at
p @on 5 June|5 июня|She was born on 5 June.|!in,at
p @on my birthday|в мой день рождения|We went to Rome on my birthday.|!in,for
p @on my day off|в мой выходной|I sleep late on my day off.|!in,by
p @in December|в декабре|It often snows in December.|!on,at
p @in 2014|в 2014 году|They met in 2014.|!on,at
p @in the evening|вечером|I read in the evening.|!on,at
p @in winter|зимой|We go skiing in winter.|!on,at
p @in the 20th century|в 20 веке|Life changed a lot in the 20th century.|!on,at
p @at 4 p.m.|в 4 часа дня|The lesson starts at 4 p.m.|!on,in
p @at night|ночью (вообще)|It's quiet here at night.|!on,to
p @at noon|в полдень|Let's meet at noon.|!on,in
p @at lunchtime|в обеденное время|The bank is busy at lunchtime.|!on,to
p @at sunrise|на рассвете|We left the camp at sunrise.|!in,on
p @during the lesson|во время урока|I fell asleep during the lesson.|!while,until
p @while I was walking|пока я гулял|I met Mike while I was walking in the park.|!during,for
p @for two weeks|в течение двух недель|I didn't exercise for two weeks.|!since,while
p @since March|с марта (и до сих пор)|I've known him since March.|!for,during
p @until midnight|до полуночи (всё это время)|We played cards until midnight.|!by,since
p @by 5 o'clock|к 5 часам, не позже|I have to be home by 5 o'clock.|!until,since
p @within three days|в пределах трёх дней|Please reply within three days.|!since,until
p from 9.00 @to 6.00|с 9 до 6|The library is open from 9.00 to 6.00.|!by,since
# pverb|Предлоги после глаголов|book
p agree @with somebody|соглашаться с кем-то|I agree with you.|!to,at
p agree @on a budget|договориться о бюджете|They agreed on a budget.|!with,for
p agree @to a proposal|согласиться на предложение|He agreed to our proposal.|!at,for
p arrive @in Paris|прибыть в Париж (город, страна)|We arrived in Paris at night.|!to,on
p arrive @at the airport|прибыть в аэропорт (место)|They arrived at the airport early.|!to,on
p depend @on the weather|зависеть от погоды|It depends on the weather.|!from,of
p listen @to music|слушать музыку|I listen to music in the car.|!at,for
p wait @for a bus|ждать автобус|We're waiting for a bus.|!to,at
p look @for my keys|искать ключи|I'm looking for my keys.|!on,to
p look @at the picture|смотреть на картинку|Look at the picture on page five.|!on,to
p ask @for help|просить о помощи|Don't be afraid to ask for help.|!about,of
p pay @for dinner|платить за ужин|Let me pay for dinner.|!of,on
p spend money @on clothes|тратить деньги на одежду|He spends too much money on clothes.|!for,to
p borrow money @from a friend|занять деньги у друга|I borrowed money from a friend.|!to,by
p lend money @to a friend|одолжить деньги другу|She lent money to a friend.|!from,at
p belong @to me|принадлежать мне|This bike belongs to me.|!of,for
p dream @about flying|видеть сон о полёте|I dreamt about flying last night.|!with,for
p laugh @at a joke|смеяться над шуткой|Nobody laughed at his joke.|!to,on
p believe @in ghosts|верить в привидений|Do you believe in ghosts?|!to,at
p succeed @in finding a job|суметь найти работу|She succeeded in finding a job.|!to,on
p pay @by card|платить картой|Can I pay by card?|!in,on
p pay @in cash|платить наличными|He paid in cash.|!on,at
p get @into debt|влезть в долги|It's easy to get into debt.|!on,at
p apologize @for being late|извиниться за опоздание|He apologized for being late.|!of,to
# padj|Предлоги после прилагательных|book
p good @at maths|способный к математике|My son is good at maths.|!in,on
p bad @at cooking|плохо умеющий готовить|I'm bad at cooking.|!in,on
p interested @in art|интересующийся искусством|She's interested in art.|!by,at
p afraid @of dogs|боящийся собак|He's afraid of dogs.|!from,at
p famous @for its food|известный своей едой|Italy is famous for its food.|!by,with
p proud @of my son|гордящийся сыном|I'm proud of my son.|!for,with
p tired @of waiting|уставший ждать|We're tired of waiting.|!for,with
p keen @on football|увлечённый футболом|He's keen on football.|!in,at
p different @from my brother|отличающийся от брата|I'm different from my brother.|!of,with
p similar @to mine|похожий на мой|Your car is similar to mine.|!on,with
p married @to a doctor|женатый на враче, замужем за врачом|She's married to a doctor.|!with,on
p responsible @for safety|отвечающий за безопасность|He's responsible for safety.|!of,to
p worried @about the exam|переживающий из-за экзамена|I'm worried about the exam.|!of,for
p angry @with him|злой на него|Why are you angry with him?|!on,to
p excited @about the trip|в предвкушении поездки|They're excited about the trip.|!of,on
p full @of people|полный людей|The room was full of people.|!with,by
p fond @of animals|любящий животных|She's fond of animals.|!to,for
p rude @to customers|грубый с покупателями|He was rude to customers.|!on,for
p jealous @of her sister|завидующий сестре|She's jealous of her sister.|!to,on
# pplace|Место и движение|book
p @on the wall|на стене|There's a clock on the wall.|!in,to
p @at the bus stop|на остановке|I'll wait at the bus stop.|!in,to
p @in the picture|на картине|Who is the man in the picture?|!to,into
p @next to the bank|рядом с банком|The café is next to the bank.|!between,opposite
p @opposite the station|напротив вокзала|The hotel is opposite the station.|!next to,behind
p @between two houses|между двумя домами|There's a path between two houses.|!opposite,through
p @behind the door|за дверью|The broom is behind the door.|!opposite,between
p @through the tunnel|сквозь тоннель|The train went through the tunnel.|!over,across
p @across the street|через улицу|She ran across the street.|!between,into
p @along the river|вдоль реки|We walked along the river.|!across,through
p @into the room|внутрь комнаты|He came into the room.|!out of,across
p @out of the car|из машины (наружу)|She got out of the car.|!into,through
p @towards the sea|по направлению к морю|They walked towards the sea.|!from,along
p @past the church|мимо церкви|Go past the church and turn left.|!into,through
p @on foot|пешком|I go to work on foot.|!by,with
p @by bus|на автобусе|She goes to school by bus.|!on,with
p @on holiday|в отпуске|They're on holiday in Spain.|!at,by
# food|Еда и готовка|book
n lobster|омар, лобстер|Lobster is expensive in most restaurants.
n prawns|крупные креветки|The prawns are fresh today.
n chicken|курица|I'd like grilled chicken with rice.
n seafood|морепродукты|She's allergic to seafood.
n spinach|шпинат|Spinach is full of iron.
n cauliflower|цветная капуста|My kids hate cauliflower.
n dessert|десерт|What's for dessert?
n groceries|продукты (покупки)|I buy my groceries online.
a allergic|страдающий аллергией|I'm allergic to nuts.
a sweet|сладкий|This tea is too sweet.
# body|Тело|book
n arm|рука (от плеча до кисти)|He broke his arm.
n back|спина|My back hurts after gardening.
n ear|ухо|She whispered in my ear.
n eye|глаз|He has blue eyes.
n face|лицо|Wash your face.
n foot (feet)|ступня, нога|My feet are cold.
n finger|палец руки|She wears a ring on her finger.
n hand|кисть руки|Wash your hands before lunch.
n head|голова|He hit his head on the shelf.
n leg|нога (целиком)|I broke my leg skiing.
n mouth|рот|Open your mouth, please.
n nose|нос|My nose is red from the cold.
n tooth (teeth)|зуб|Brush your teeth twice a day.
n beard|борода|My uncle has a long beard.
n blood|кровь|There was blood on his shirt.
n weight|вес|He has lost a lot of weight.
v smile|улыбаться|She smiled at the camera.
v cough|кашлять|He coughed all night.
v shout|кричать|Don't shout, I can hear you.
v shake hands|пожимать руки|They shook hands and sat down.
# money|Деньги|book
n credit card|кредитная карта|Can I pay by credit card?
n debit card|дебетовая карта|I use my debit card every day.
n price|цена|The price of petrol has gone up.
n profit|прибыль|The company made a big profit.
n charity|благотворительная организация|She gives money to charity.
n lottery|лотерея|He won the lottery twice.
n currency|валюта|What's the currency in Japan?
n millionaire|миллионер|She was a millionaire at thirty.
v donate|жертвовать (деньги)|We donate to an animal charity.
a bankrupt|обанкротившийся|The airline went bankrupt.
a homeless|бездомный|The charity helps homeless people.
# trans|Транспорт и поездки|book
n ferry|паром|We took the ferry to the island.
n motorbike|мотоцикл|He rides a motorbike to work.
n zebra crossing|пешеходный переход|Cross the road at the zebra crossing.
n vehicle|транспортное средство|No vehicles are allowed here.
n driver|водитель|The driver was very friendly.
n passenger|пассажир|All passengers must wear a seat belt.
n cyclist|велосипедист|Watch out for cyclists.
n satnav|навигатор|The satnav sent us the wrong way.
n route|маршрут|What's the fastest route?
n distance|расстояние|It's only a short distance from here.
n destination|пункт назначения|Our final destination is Rome.
n luggage|багаж|Leave your luggage at the hotel.
n accommodation|жильё (в поездке)|The price includes accommodation.
n sightseeing|осмотр достопримечательностей|We went sightseeing in Prague.
n countryside|сельская местность|I love walking in the countryside.
v drop off|высадить, подбросить|Can you drop me off at the station?|=pick up
v commute|ездить на работу и обратно|She commutes from Brighton to London.
v hurry|торопиться|Hurry or we'll miss the train!
v avoid|избегать|We left early to avoid the traffic.
v cross|пересекать, переходить|Look both ways before you cross the road.
a dangerous|опасный|This road is dangerous at night.|=safe
a safe|безопасный|Is it safe to swim here?|=dangerous
# sport|Спорт|book
n sports hall|спортзал|We play basketball in the sports hall.
n team|команда|Our team wears blue.
n player|игрок|There are eleven players in a football team.
n crowd|толпа|The crowd went wild.
n circuit|автодром, трасса|The cars go round the circuit fifty times.
n course|поле (для гольфа), курс|There's a golf course near our house.
n pool|бассейн|The hotel has an outdoor pool.
n athlete|спортсмен, легкоатлет|She's a professional athlete.
n medal|медаль|He won a gold medal.
n winner|победитель|The winner gets a free trip.
n competition|соревнование, конкурс|She entered a singing competition.
n penalty|пенальти, штраф|He missed the penalty.
n superstition|суеверие|Many players have a lucky superstition.
a superstitious|суеверный|Are you superstitious?
v score|забивать|She scored two goals.
v work out|тренироваться (в зале)|I work out three times a week.
v compete|соревноваться|They compete in the Olympics.
v cheer|болеть за, подбадривать|Everybody cheered when we scored.
# love|Отношения|book
n partner|партнёр|Is your partner coming to dinner?
n fiancée|невеста|His fiancée is from Spain.
n boyfriend|парень (молодой человек)|Her boyfriend plays the guitar.
n girlfriend|девушка (подруга)|He met his girlfriend online.
n relationship|отношения|They have a good relationship.
n friendship|дружба|Our friendship is important to me.
n stranger|незнакомец|Don't open the door to strangers.
n engagement|помолвка|They announced their engagement.
v meet|познакомиться, встретить|I met her at a conference.
v split up|разойтись, расстаться|They split up after a year.
v attract|привлекать|Opposites attract each other.
v admire|восхищаться|I admire people who speak five languages.
v trust|доверять|You can trust him.
# cinema|Кино|book
n critic|критик|The critics hated the film.
n set|съёмочная площадка, декорации|Nobody can use phones on the set.
n actor|актёр|He's my favourite actor.
n documentary|документальный фильм|We watched a documentary about whales.
n series|сериал, серия|Have you seen the new series?
n performance|выступление, игра (актёра)|Her performance was brilliant.
n character|персонаж|My favourite character dies at the end.
n role|роль|He played the main role.
f be directed by|быть снятым (режиссёром)|The film was directed by a young woman.
f be situated in|быть расположенным в|The studio is situated in London.
v release|выпускать (фильм, альбом)|The film was released in May.
# edu|Образование|book
n elementary school|начальная школа (амер.)|Her kids go to elementary school in Texas.
n high school|старшая школа (амер.)|We met in high school.
n kindergarten|подготовительный класс (амер.)|She starts kindergarten this autumn.
n college|колледж, вуз (амер.)|He's going to college next year.
n semester|семестр (амер.)|The first semester ends in December.
n grade|класс (амер.), оценка|My son is in fifth grade.
n student|студент, учащийся|She's a student at Oxford.
n result|результат|When do we get our exam results?
n education|образование|Education is free here.
n discipline|дисциплина|Discipline is strict at this school.
n subject|предмет (школьный)|History was my favourite subject.
n ability|способность|She has a great ability to learn languages.
v misbehave|плохо себя вести|If you misbehave, you'll stay after class.
v be allowed to|иметь разрешение|We aren't allowed to use phones here.
v let|разрешать, позволять|My parents let me stay out late.
v make sb do sth|заставлять кого-то делать что-то|The teacher made us write it again.
v practise|практиковаться|You need to practise every day.
v improve|улучшать, улучшаться|My English has improved a lot.
v concentrate|концентрироваться|I can't concentrate with this noise.
a compulsory|обязательный|Maths is compulsory until sixteen.|=optional
a optional|необязательный, по выбору|The last question is optional.|=compulsory
# house|Дом и жильё|book
n attic|чердак, мансарда|There are old toys in the attic.
n patio|патио, внутренний дворик|We had lunch on the patio.
n wall|стена|The walls are painted white.
n first floor|второй этаж (брит.)|In Britain, the first floor is above the ground floor.
n block of flats|многоквартирный дом|I live in a large block of flats.
n open fire|открытый огонь (в камине)|There's an open fire in the living room.
n coast|побережье|They have a house on the coast.
n furniture|мебель|We need new furniture.
n curtains|шторы|Close the curtains, please.
n cushion|диванная подушка|I bought two red cushions.
n blanket|одеяло, плед|She put a blanket over the baby.
n stairs|лестница (в доме)|He fell down the stairs.
n cupboard|шкаф|The cups are in the cupboard.
n fridge|холодильник|There's nothing in the fridge.
n wardrobe|гардероб, платяной шкаф|My wardrobe is full of old clothes.
n heating|отопление|Turn the heating on, it's cold.
n neighbourhood|район, округа|It's a friendly neighbourhood.
a wooden|деревянный|The flat has wooden floors.
a made of stone|сделанный из камня|The house is made of stone.
a rural|сельский|They live in a rural area.|=urban
a urban|городской|Urban life is stressful.|=rural
v decorate|украшать, делать ремонт|We decorated the bedroom ourselves.
# work|Работа|book
v work shifts|работать посменно|Many nurses work shifts.
v get promoted|получить повышение по службе|She got promoted last week.
v be fired|быть уволенным|He was fired for being late.
v hire|нанимать|We hired two new designers.
v manage|управлять, справляться|She manages a team of ten.
f be in charge of|отвечать за, руководить|She's in charge of the marketing department.
a freelance|внештатный|He's a freelance designer.
a temporary|временный|It's only a temporary problem.|=permanent
a permanent|постоянный|She has a permanent contract.|=temporary
a multinational|международный (о компании)|He works for a multinational company.
a qualified|квалифицированный|She's a qualified nurse.
a professional|профессиональный|He gave me professional advice.
n promotion|повышение|She got a promotion last month.
n application|заявление, заявка|We received fifty applications.
n retirement|выход на пенсию|He's enjoying his retirement.
n employment|занятость, работа по найму|She's looking for full-time employment.
n resignation|заявление об уходе, отставка|The boss accepted his resignation.
n scientist|учёный|Scientists have found a new planet.
n lawyer|юрист, адвокат|You need a good lawyer.
n musician|музыкант|He's a talented musician.
n pharmacist|фармацевт|Ask the pharmacist about this medicine.
n farmer|фермер|The farmer has fifty cows.
n translator|переводчик (письменный)|She works as a translator.
n interpreter|устный переводчик|The interpreter sat next to the president.
n engineer|инженер|My brother is an engineer.
n journalist|журналист|The journalist asked a difficult question.
n psychologist|психолог|She talked to a psychologist.
n secretary|секретарь|Leave a message with my secretary.
n staff|персонал, сотрудники|The staff are very helpful.
n career|карьера|She has had a long career in fashion.
n advantage|преимущество|One advantage of this job is the salary.|=disadvantage
n disadvantage|недостаток|The main disadvantage is the long journey.|=advantage
# noun|Существительные от глаголов|book
n achievement|достижение|Finishing the marathon was a great achievement.|~succ
n agreement|соглашение|We reached an agreement.
n argument|спор, ссора|They had an argument about money.
n attachment|вложение (в письме), привязанность|Open the attachment in my email.
n compensation|компенсация|We got compensation for the lost bags.
n consideration|рассмотрение, внимательность|Thank you for your consideration.
n demonstration|демонстрация|Thousands joined the demonstration.
n explanation|объяснение|Your explanation was very clear.
n failure|неудача, провал|The project was a failure.|=success
n success|успех|The party was a great success.|=failure ~succ
n improvement|улучшение|There's been a big improvement in your work.
n loss|потеря|The loss of his job was a shock.
n management|управление, руководство|The management has changed the rules.
n response|ответ, отклик|I'm still waiting for a response.
n service|обслуживание|The service was slow.
n temptation|искушение, соблазн|Chocolate is a big temptation for me.
n treatment|лечение, обращение|The treatment lasts two weeks.
n valuation|оценка (стоимости)|We asked for a valuation of the house.
v achieve|достигать|She achieved all her goals.
v attach|прикреплять|I've attached my CV.
v consider|рассматривать, обдумывать|We're considering a move to Spain.
v deliver|доставлять|They deliver pizza until midnight.
v demonstrate|демонстрировать, показывать|He demonstrated how the machine works.
v explain|объяснять|Can you explain this rule?
v respond|отвечать, реагировать|She didn't respond to my email.
v succeed|преуспеть, добиться успеха|If you work hard, you'll succeed.
v tempt|соблазнять|Can I tempt you with some cake?
v treat|обращаться с, лечить|They treat their staff well.
v value|ценить|I value your opinion.
n luck|везение, удача|Good luck with your exam!
n fortune|удача, состояние (богатство)|He made a fortune in oil.
n comfort|комфорт, удобство|The chairs were designed for comfort.
n patience|терпение|Teaching children needs patience.
n care|забота, осторожность|Handle the glasses with care.
# form|Прилагательные с -ful, -less, un-|book
r luckily|к счастью, по везению|Luckily, I had an umbrella.|=unluckily
r unluckily|к несчастью|Unluckily, it rained all day.|=luckily
r comfortably|удобно|Are you sitting comfortably?|=uncomfortably
r uncomfortably|неудобно, неуютно|The room was uncomfortably hot.|=comfortably
r patiently|терпеливо|Fans waited patiently in the rain.|=impatiently
r impatiently|нетерпеливо|He looked impatiently at his watch.|=patiently
r carelessly|небрежно|He threw his coat carelessly on the floor.
r immediately|немедленно, сразу|Call me immediately if it happens again.
r suddenly|внезапно|Suddenly the lights went out.
r probably|вероятно|It'll probably rain tomorrow.
r definitely|определённо|I'll definitely come.
r absolutely|абсолютно|You're absolutely right.
r almost|почти|Dinner is almost ready.
r instead|вместо этого|There was no tea, so I had coffee instead.
r although|хотя|Although it was late, we went for a walk.
r unless|если не|You'll be late unless you hurry.
r whether|ли (в косвенном вопросе)|I don't know whether he's coming.
r nowadays|в наши дни|Nowadays most people have a smartphone.
r occasionally|изредка|We occasionally eat meat.
r regularly|регулярно|I exercise regularly.
r incredibly|невероятно|The test was incredibly easy.
a hopeful|полный надежды|I'm hopeful about the future.|=hopeless
a hopeless|безнадёжный|I'm hopeless at maths.|=hopeful
a helpful|готовый помочь, полезный|The staff were very helpful.|=unhelpful
a unhelpful|не желающий помочь|The receptionist was cold and unhelpful.|=helpful
a sunny|солнечный|It's going to be sunny tomorrow.
a passionate|страстный|He's passionate about music.
a fashionable|модный|She always wears fashionable clothes.
a violent|жестокий, насильственный|The film is too violent for children.
# device|Техника|book
n router|роутер|Switch the router off and on again.
n broadband|широкополосный интернет|We don't have broadband in the village.
n device|устройство|How many devices do you own?
n screen|экран|Don't look at a screen before bed.
n button|кнопка|Press the red button.
n password|пароль|I've forgotten my password.
n inbox|входящие (почта)|There are 200 emails in my inbox.
n contacts|контакты|I lost all my contacts.
n software|программное обеспечение|The new software is easy to use.
n technology|технология|Technology changes quickly.
n digital detox|цифровой детокс|I'm doing a digital detox this weekend.
v post|публиковать (в интернете)|She posted a photo of her lunch.
v search for|искать (в интернете)|I searched for cheap flights.
a addicted|зависимый (от привычки)|He's addicted to his phone.
a digital|цифровой|I prefer digital books.
# crime|Преступления|book
n inspector|инспектор|The inspector asked us some questions.
n murder|убийство|The murder was never solved.
n death|смерть|The police are investigating his death.
n mystery|тайна, загадка|Her disappearance is still a mystery.
n scam|мошенничество|It was an online scam.
n identity|личность (кто это)|Nobody knows his real identity.
n criminal|преступник|The criminal escaped through the window.
n truth|правда|Tell me the truth.
v discover|обнаруживать|They discovered a body in the river.
v attack|нападать|A dog attacked him in the park.
v escape|сбежать|Two prisoners escaped last night.
v admit|признавать|He admitted that he was wrong.
v investigate|расследовать|The police are investigating the robbery.
a unsolved|нераскрытый|It's one of the most famous unsolved crimes.
a illegal|незаконный|It's illegal to park here.|=legal
a legal|законный|Is it legal to drive at sixteen here?|=illegal
a suspicious|подозрительный|I saw a suspicious man near the bank.
# text|Слова из текстов учебника|book
n advice|совет, советы|Can you give me some advice?
n advert|рекламное объявление|I saw an advert for a new gym.
n attitude|отношение, настрой|I like your positive attitude.
n behaviour|поведение|His behaviour was strange.
n biography|биография|I'm reading a biography of Mozart.
n celebrity|знаменитость|She became a celebrity overnight.
n challenge|вызов, сложная задача|Learning Chinese is a real challenge.
n chance|шанс, возможность|Give me one more chance.
n charisma|харизма|Good leaders have charisma.
n childhood|детство|I had a happy childhood.
n coincidence|совпадение|What a coincidence! I live there too.
n decision|решение|It was a difficult decision.
n difference|разница|What's the difference between them?
n effect|эффект, влияние|Coffee has no effect on me.
n environment|окружающая среда|We must protect the environment.
n equality|равенство|They fought for equality.
n event|событие, мероприятие|It was the biggest event of the year.
n fault|вина|It's not my fault.
n funeral|похороны|Hundreds of people came to the funeral.
n gesture|жест|She made a rude gesture.
n habit|привычка|Biting your nails is a bad habit.
n happiness|счастье|Money can't buy happiness.
n health|здоровье|Smoking is bad for your health.
n housework|работа по дому|We share the housework.
n influence|влияние|My teacher had a big influence on me.
n jewellery|украшения|She doesn't wear any jewellery.
n memory|память, воспоминание|I have a terrible memory.
n opinion|мнение|In my opinion, he's right.
n opportunity|возможность|It's a great opportunity for you.
n permission|разрешение|You need permission to take photos here.
n quality|качество|The quality of the food is excellent.
n reason|причина|What's the reason for the delay?
n research|исследование (научное)|She does research on sleep.
n slogan|слоган|The company has a new slogan.
n stereotype|стереотип|It's a stereotype that all Brits drink tea.
n survey|опрос|The survey asked 2,000 people.
n volunteer|волонтёр|The shop is run by volunteers.
v annoy|раздражать|That music annoys me.
v apologize|извиняться|He apologized for the mistake.
v cause|вызывать, причинять|What caused the fire?
v compare|сравнивать|Compare the two pictures.
v contact|связываться с|Contact us by email.
v convince|убеждать|She convinced me to stay.|~pers
v create|создавать|He created a new app.
v decide|решать, принимать решение|I can't decide what to wear.
v describe|описывать|Describe your best friend.
v disagree|не соглашаться|I completely disagree with you.
v distract|отвлекать|Don't distract the driver.
v encourage|поощрять, ободрять|My parents encouraged me to study.
v exchange|обменивать|I'd like to exchange this shirt.
v exist|существовать|Do ghosts exist?
v expect|ожидать|I didn't expect to see you here.
v guess|угадывать|Guess how old I am!
v include|включать в себя|The price includes breakfast.
v inspire|вдохновлять|Her story inspired millions.
v involve|включать, подразумевать|The job involves a lot of travel.
v mention|упоминать|He didn't mention his wife.
v notice|замечать|Did you notice his shoes?
v offer|предлагать (помощь, вещь)|She offered me a cup of tea.|~propose
v persuade|уговаривать|I persuaded him to come with us.|~pers
v pretend|притворяться|He pretended to be asleep.
v promise|обещать|I promise to call you.
v realize|осознавать|I realized that I was lost.
v receive|получать|I received your letter yesterday.
v recommend|рекомендовать|Can you recommend a good hotel?
v refuse|отказываться|He refused to answer.
v regret|сожалеть|I regret selling my car.
v remind|напоминать|Remind me to buy milk.
v rescue|спасать|They rescued the cat from the tree.
v resist|сопротивляться, устоять|I can't resist chocolate.
v socialize|общаться, проводить время с людьми|I socialize with my colleagues.
v support|поддерживать|My family always supports me.
v wonder|задаваться вопросом|I wonder where he is.
v worry|беспокоиться|Don't worry, everything's fine.
a adorable|очаровательный, прелестный|What an adorable puppy!
a attractive|привлекательный|He's an attractive man.
a average|средний|The average price is ten pounds.
a aware|осведомлённый|Are you aware of the problem?
a creative|творческий|She's a very creative person.
a essential|необходимый, важнейший|Water is essential for life.
a female|женский|The company has a new female director.|=male
a male|мужской|It was a male voice on the phone.|=female
a foreign|иностранный|Do you speak any foreign languages?
a grateful|благодарный|I'm very grateful for your help.
a identical|одинаковый, идентичный|The two houses are identical.
a impressed|впечатлённый|I was impressed by her work.
a memorable|запоминающийся|It was a memorable evening.
a narrow|узкий|The streets are narrow and dark.|=wide
a wide|широкий|The river is wide here.|=narrow
a natural|естественный, природный|I like natural materials.
a necessary|необходимый, нужный|Is it really necessary to go?|=unnecessary
a unnecessary|ненужный, лишний|Don't take unnecessary risks.|=necessary
a nervous|нервный, волнующийся|I'm nervous before exams.
a optimistic|оптимистичный|She's optimistic about the results.|=pessimistic
a pessimistic|пессимистичный|Don't be so pessimistic!|=optimistic
a practical|практичный|Those shoes aren't very practical.
a pregnant|беременная|She's six months pregnant.
a recent|недавний|This is a recent photo of me.
a ridiculous|нелепый, смехотворный|You look ridiculous in that hat.
a scary|страшный|The film was too scary for me.|~scary
a stressful|напряжённый, вызывающий стресс|I have a stressful job.
a stupid|тупой, глупый|It was a stupid question.
a unusual|необычный|He has an unusual name.|=usual
a usual|обычный|We met at the usual place.|=unusual
# pverb|Предлоги после глаголов|book
p apologize @to a police officer|извиниться перед полицейским|He apologized to a police officer.|!for,at
p argue @with my husband|спорить с мужем|I never argue with my husband.|!to,at
p argue @about money|спорить из-за денег|They argue about money.|!with,at
p choose @between two bags|выбирать между двумя сумками|I can't choose between two bags.|!from,with
p look forward @to the party|с нетерпением ждать вечеринки|I'm looking forward to the party.|!for,at
p remind me @of my childhood|напоминать мне о детстве|This song reminds me of my childhood.|!to,with
p talk @to Anita|поговорить с Анитой|I need to talk to Anita.|!about,at
p talk @about work|говорить о работе|Let's not talk about work.|!to,with
p invest money @in property|вкладывать деньги в недвижимость|He invested money in property.|!to,for
p charge €60 @for a bottle|взять 60 евро за бутылку|They charged €60 for a bottle of wine.|!of,from
p work @for a big company|работать в крупной компании (на неё)|I work for a big company.|!of,to
# padj|Предлоги после прилагательных|book
p angry @about the delay|злой из-за задержки|Passengers were angry about the delay.|!with,on
p close @to my sister|близкий с сестрой|I'm very close to my sister.|!with,for
p fed up @with the traffic|сытый по горло пробками|I'm fed up with the traffic.|!of,from
p good @for you|полезный для тебя|Vegetables are good for you.|!at,to
p kind @to animals|добрый к животным|He's always kind to animals.|!with,for
p pleased @with my new phone|довольный новым телефоном|I'm pleased with my new phone.|!of,for
p scared @of spiders|боящийся пауков|She's scared of spiders.|!from,by
# pplace|Место и движение|book
p live @in the country|жить за городом|They live in the country.|!on,at
p live @on the coast|жить на побережье|We live on the coast.|!in,at
p live @on the second floor|жить на втором (по-нашему третьем) этаже|She lives on the second floor.|!in,at
p live @on the outskirts of Oxford|жить на окраине Оксфорда|He lives on the outskirts of Oxford.|!in,at
p @in charge of the shop|ответственный за магазин (руководит им)|Who is in charge of the shop?|!on,at
p @at university|в университете (учусь)|I'm at university now.|!on,to
p @in my third year|на третьем курсе|I'm in my third year at university.|!on,at
`;
