/* Too Hot to Rush! — English mode overlay (Chroma Awards submission build)
   ?lang=en starts in English; EN/中文 toggle button; default stays Chinese.
   Translates rendered DOM text only — gameplay, rules, scoring untouched. */
(function () {
  var DICT = [
    // Title & story
    ["心急吃不了熱鍋", "Too Hot to Rush!"],
    ["夜深了，你餓得肚子咕咕叫。", "Late at night, your stomach is growling."],
    ["巷口的火鍋店還亮著燈，門口掛著布條——「Too Hot to Rush!」大賽，今晚開賽。", "The hotpot place on the corner is still lit. A banner hangs over the door — the \"Too Hot to Rush!\" contest starts tonight."],
    ["巷口的火鍋店還亮著燈，門口掛著布條——「心急吃不了熱鍋」大賽，今晚開賽。", "The hotpot place on the corner is still lit. A banner hangs over the door — the \"Too Hot to Rush!\" contest starts tonight."],
    ["同一鍋料，誰先吃完，誰就是火鍋王。", "Same pot of food for everyone — finish first and you're the Hotpot King."],
    ["但小心，剛夾起來的料燙得很。心急，真的吃不了熱鍋。", "But careful: everything comes out scalding hot. Rush it, and you'll burn your mouth."],
    ["跳過故事", "Skip story"],
    ["點一下畫面或按任意鍵繼續", "Tap or press any key to continue"],
    ["點一下畫面繼續", "Tap to continue"],
    // Setup / lobby
    ["今晚，誰吃得最快？同一組 ", "Who eats fastest tonight? Everyone gets the same "],
    ["樣火鍋料，夾起順序隨機，輪流上場比誰最快吃完整鍋。", " hotpot ingredients in random order. Take turns and race to finish the whole pot."],
    ["樣火鍋料每人相同，夾起順序每局重新洗牌。", " ingredients each, shuffled every game."],
    ["最快吃完同一組火鍋料", "Fastest to finish the same set of ingredients"],
    ["主視覺與操作說明", "Cover & how to play"],
    ["成績表", "Scores"],
    ["開桌設定", "Game setup"],
    ["開桌畫面分頁", "Setup pages"],
    ["上一頁", "Back"],
    ["下一頁", "Next"],
    ["按任意鍵，或點右下角「Next」，先看成績表", "Press any key or tap \"Next\" to see the scores"],
    ["按任意鍵，或點右下角「下一頁」，先看成績表", "Press any key or tap \"Next\" to see the scores"],
    ["按任意鍵，或點右下角「Next」，去開桌設定", "Press any key or tap \"Next\" for game setup"],
    ["按任意鍵，或點右下角「下一頁」，去開桌設定", "Press any key or tap \"Next\" for game setup"],
    ["取好名字、選好人數與關卡，就可以開鍋了", "Pick names, player count and level — then start the pot!"],
    ["幾位玩家？", "How many players?"],
    ["玩家人數", "Players"],
    ["玩家設定", "Player setup"],
    ["位玩家", " players"],
    ["難度與鍋底", "Level & broth"],
    ["新手教學（", "Tutorial ("],
    ["關）", " level)"],
    ["開鍋！", "Start!"],
    ["開始倒數", "Countdown"],
    ["畫面方向", "Orientation"],
    ["直式模式", "Portrait"],
    ["橫式模式", "Landscape"],
    ["切換橫式模式", "Switch to landscape"],
    ["切換直式模式", "Switch to portrait"],
    ["手機拿橫畫面沒跟著轉？按橫式模式，畫面會轉過來填滿", "Screen didn't rotate? Tap Landscape and turn your phone sideways."],
    ["輪流用同一台電腦上場 · 滑鼠：點畫面吹氣、點食物吃下、點醬碟沾醬、點飯碗吃白飯、點右上暫停鍵暫停 · 鍵盤：空白鍵吹氣、Enter 吃下、D 沾醬、R 吃白飯、P 或 Esc 暫停", "Take turns on one computer · Mouse: click to blow, click food to eat, click sauce to dip, click rice bowl to eat rice, click pause · Keys: Space blow, Enter eat, D dip, R rice, P/Esc pause"],
    ["輪流用同一支手機上場 · 點畫面吹氣、點食物吃下、點醬碟沾醬、點飯碗吃白飯、點右上暫停鍵暫停", "Take turns on one phone · Tap to blow, tap food to eat, tap sauce to dip, tap rice bowl to eat rice, tap pause"],
    ["電腦版滑鼠點擊跟手機觸控完全一樣：比賽中點畫面吹氣、點筷子上的食物吃下、點醬碟沾醬、點飯碗吃白飯、點右上暫停鍵暫停；鍵盤操作也照常。", "Mouse works just like touch: click to blow, click the food to eat, click the sauce dish to dip, click the rice bowl to eat rice, click pause. Keyboard works too."],
    ["滑鼠點畫面吹氣 · 點食物吃下 · 點暫停鍵暫停（或空白鍵 · Enter · P）", "Click to blow · click food to eat · click pause (or Space · Enter · P)"],
    ["查看遊戲規則", "View rules"],
    ["遊戲規則", "Rules"],
    ["規則", "Rules"],
    ["關閉規則說明", "Close rules"],
    ["開啟音效與音樂", "Turn sound on"],
    ["關閉音效與音樂", "Turn sound off"],
    // Levels & broths
    ["終極魔王", "Ultimate Demon"],
    ["魔王黑麻辣", "Demon Black Mala"],
    ["終極墨黑麻辣", "Ultimate Ink-Black Mala"],
    ["番茄鍋", "Tomato Broth"],
    ["麻辣鍋", "Mala Broth"],
    ["普通", "Normal"],
    ["高手", "Expert"],
    ["魔王", "Demon"],
    ["只看圓點判斷", "Dots show the blows left"],
    ["靠蒸氣判斷", "Judge by the steam"],
    ["要沾醬！蔬菜、肉類沾，火鍋料不沾", "Dip rule! Veggies & meat dip, hotpot items don't"],
    ["沾醬＋鹹度＋白飯，暈碳直接出局", "Dip + saltiness + rice. Carb coma = out!"],
    ["鍋底（", " ("],
    ["鍋底", ""],
    // Ingredients & categories
    ["蔬菜類", "Vegetables"],
    ["肉類", "Meat"],
    ["火鍋料類", "Hotpot items"],
    ["豆皮", "Tofu Skin"],
    ["肉片", "Meat Slice"],
    ["青菜", "Greens"],
    ["蟹肉棒", "Crab Stick"],
    ["蝦子", "Shrimp"],
    ["香菇", "Mushroom"],
    ["魚餃", "Fish Dumpling"],
    ["貢丸", "Meatball"],
    ["香腸", "Sausage"],
    ["蓮藕片", "Lotus Root"],
    ["玉米", "Corn"],
    ["芋頭", "Taro"],
    ["✓ 要沾醬", "✓ Dip it"],
    ["✕ 不可以沾醬", "✕ No dipping"],
    ["不可以沾醬", "No dipping"],
    ["要沾醬", "Dip it"],
    ["已沾醬", "Dipped"],
    ["沾醬+1", "Dip +1"],
    ["沾醬", "Dip"],
    // Cook times
    ["1 分 30 秒", "1m 30s"],
    ["3 分 30 秒", "3m 30s"],
    ["10 分鐘", "10 min"],
    ["1 分鐘", "1 min"],
    ["2 分鐘", "2 min"],
    ["3 分鐘", "3 min"],
    ["4 分鐘", "4 min"],
    ["5 分鐘", "5 min"],
    ["6 分鐘", "6 min"],
    ["7 分鐘", "7 min"],
    ["8 分鐘", "8 min"],
    ["30 秒", "30s"],
    // Rules modal
    ["操作方式", "How to play"],
    ["點畫面吹氣", "Tap to blow"],
    ["點食物吃", "Tap food to eat"],
    ["點醬碗沾醬", "Tap sauce to dip"],
    ["點飯碗吃飯", "Tap rice bowl to eat rice"],
    ["吹氣降溫：", "Blow to cool: "],
    ["點畫面任何非互動區域（鍋、桌面、背景都可以）就吹一口，食客的嘴唇會噘起吐氣，食物的蒸氣被吹彎散開。需要的次數依烹煮時間決定（煮 30 秒的豆皮吹 2 次，煮 10 分鐘的芋頭吹 10 次）。", "Tap anywhere that isn't interactive (pot, table, background) to blow once. Blows needed depend on cook time (tofu skin cooked 30s needs 2 blows; taro cooked 10 min needs 10)."],
    ["吃下咀嚼：", "Eat & chew: "],
    ["點食物本身，筷子把食材送進嘴裡咬下，下顎咀嚼 0.5 秒，計時不會停。", "Tap the food itself to eat it. Chewing takes 0.5s and the clock keeps running."],
    ["燙嘴哈氣：", "Burned mouth: "],
    ["沒吹夠就點筷子上的食物送進嘴裡，燙到嘴巴，食材不算吃掉——會吐回筷子上，人燙得哈氣咀嚼 3 秒，期間不能操作、計時照跑，這 3 秒就是實際耗掉的時間，成績不再另外加罰秒。之後重新冒煙、吹氣次數歸零，重新吹過才能再吃。", "Eat before blowing enough and you burn your mouth: the food goes back on the chopsticks, you pant and chew for 3 seconds, no controls, clock running. Then it steams again and blows reset to zero."],
    ["吹過頭：", "Over-blowing: "],
    ["吹超過需要的次數，食材變冷變硬，下顎咀嚼逐下加重：多吹 1 下多嚼 0.4 秒、2 下多 1.1 秒、3 下多 2.1 秒、5 下多 5 秒，看得到下顎一直嚼。剛好吹夠最划算，別貪吹！", "Extra blows make food cold and tough, so chewing takes longer: +1 blow = +0.4s, +2 = +1.1s, +3 = +2.1s, +5 = +5s. Blow exactly enough!"],
    ["四個關卡：", "Four levels: "],
    ["普通是番茄鍋，只看圓點判斷還要吹幾次；高手是麻辣鍋，什麼提示都沒有，靠蒸氣和記憶；魔王與終極魔王一樣不提醒操作。", "Normal (tomato broth) shows dots for blows left. Expert (mala) shows nothing — judge by steam and memory. Demon and Ultimate Demon give no prompts either."],
    ["魔王模式（魔王黑麻辣）：", "Demon mode (Demon Black Mala): "],
    ["魔王模式（Demon Black Mala）：", "Demon mode (Demon Black Mala): "],
    ["除了沒有吹氣提示，還要沾醬——只有蔬菜類（青菜、香菇、蓮藕片、玉米、芋頭）和肉類（肉片、蝦子）要沾醬；火鍋料類（豆皮、蟹肉棒、魚餃、貢丸、香腸）不可以沾。要沾的沒沾就點食物吃，會吃不下去，食材留在筷子上，點桌面左前景的沾醬碗補沾；不該沾的點了醬碗沾下去，整樣回鍋重煮、重新變燙冒煙，要重新吹過才能再吃。燙嘴吐回筷子時沾醬狀態不變，醬還在就不用重新沾。", "Plus the dip rule: only vegetables (greens, mushroom, lotus root, corn, taro) and meat (meat slice, shrimp) get dipped; hotpot items (tofu skin, crab stick, fish dumpling, meatball, sausage) must not. Eat an undipped veggie/meat and it won't go down — dip it first. Dip a hotpot item and it goes back into the pot to recook, steaming hot again."],
    ["終極魔王關（終極墨黑麻辣）：", "Ultimate Demon (Ink-Black Mala): "],
    ["終極魔王關（Ultimate Ink-Black Mala）：", "Ultimate Demon (Ink-Black Mala): "],
    ["包含魔王模式全部沾醬規則，再加上白飯與鹹度。每樣食材都有鹹度（加工火鍋料 2–3、肉片 3、蝦子 2、蔬菜 1），成功吃下才加，沾醬再 +1；全部吃完總鹹度 29。鹹度從 0 開始、安全範圍 0–10，畫面有鹹度條與吃下後的預估值。隨時可以點桌面右前景的白飯碗，同一雙筷子會先把手上食材放回鍋裡，再夾起一坨白飯送進嘴裡降鹹、吃完把食材再夾回來，每次 -5、有食用延遲，一局大約要扒 4 次；但鹹度不到 5 就吃飯會變成負數——飯吃太多直接暈碳睡著出局（單人結束該局，多人排在完成者之後並顯示出局進度）。鹹度超過 10 太鹹，罰喝水 5 秒不能操作、計時照跑，喝完鹹度歸 0 再繼續。保守打法：鹹度到 7 以上先扒飯、不到 5 千萬別吃飯，不論順序都走得完。", "All Demon dip rules, plus rice and saltiness. Each ingredient adds salt when eaten (processed items 2–3, meat slice 3, shrimp 2, veggies 1), dipping adds +1; total is 29. Saltiness starts at 0, safe range 0–10, with a meter and a preview. Tap the rice bowl anytime to eat rice (-5 salt, about 4 times per game) — but eating rice below 5 salt makes it negative: carb coma, you're out. Over 10 is too salty: drink water for 5 seconds, clock running, then salt resets to 0. Safe play: eat rice at 7+, never below 5."],
    ["比速度：", "The race: "],
    ["成績就是實際用時——咀嚼、燙嘴哈氣、喝水耗掉的時間都真實算在計時裡，不另外加罰秒；結算會列出咀嚼耗時（已含在總時間內）。全部玩家吃完後排名，最快的是火鍋王；暈碳出局者排在完成者之後，不計入全球排行榜。全球排行榜四個關卡分開獨立計算，成績會自動上傳、名字與時間公開顯示，普通、高手、魔王、終極魔王各排各的，互不混排。", "Your score is your real time — chewing, burned-mouth panting and drinking all count, no extra penalties. Fastest finisher is Hotpot King; carb-coma players rank after finishers and don't enter the global leaderboard. Each level has its own global top 10; scores upload automatically with your name and time shown publicly."],
    ["隨機順序：", "Random order: "],
    ["固定菜單（每個人都一樣）", "Fixed menu (same for everyone)"],
    ["煮越久的食材越燙，需要吹的次數越多。", "The longer it cooked, the hotter it is — and the more blows it needs."],
    // Tutorial
    ["跳過教學", "Skip tutorial"],
    ["關新手教學", " level tutorial"],
    ["關教學完成，開吃吧！", " tutorial done — dig in!"],
    ["食材很燙，先吹氣。點畫面吹到星星出現。", "It's scalding! Tap to blow until the stars appear."],
    ["食材很燙，先吹氣。滑鼠點畫面（或按", "It's scalding! Click to blow (or press "],
    ["吹到剛好了。點食物吃下它，吹不夠會燙嘴、多吹會變冰。", "Just right! Tap the food to eat. Too few blows burns; too many makes it icy."],
    ["吹到剛好了。滑鼠點食物（或按", "Just right! Click the food (or press "],
    ["高手關：沒有圓點提示，靠蒸氣判斷。點畫面吹到蒸氣消失。", "Expert: no dots. Tap to blow until the steam is gone."],
    ["高手關：沒有圓點提示，靠蒸氣判斷。滑鼠點畫面（或按", "Expert: no dots. Click to blow (or press "],
    ["蒸氣沒了、星星出現就是剛好。點食物吃下它。", "Steam gone + stars = just right. Tap the food to eat."],
    ["蒸氣沒了、星星出現就是剛好。滑鼠點食物（或按", "Steam gone + stars = just right. Click the food (or press "],
    ["魔王關：蔬菜和肉要沾醬，火鍋料不用。點醬碟沾醬。", "Demon: veggies & meat get dipped, hotpot items don't. Tap the sauce dish."],
    ["魔王關：蔬菜和肉要沾醬，火鍋料不用。滑鼠點醬碟（或按", "Demon: veggies & meat get dipped, hotpot items don't. Click the sauce dish (or press "],
    ["終極魔王：太鹹點飯碗吃白飯降鹹度，吃太多會暈碳。", "Ultimate Demon: too salty? Tap the rice bowl. Too much rice = carb coma."],
    ["終極魔王：太鹹滑鼠點飯碗（或按", "Ultimate Demon: too salty? Click the rice bowl (or press "],
    ["鹹度格子滿了會太鹹，要喝水。", "Full salt meter = too salty, time to drink water."],
    ["格子空了還吃飯，會暈碳出局。", "Eat rice on an empty meter and it's carb coma — out!"],
    ["點暫停鍵可以暫停。", "Tap the pause button to pause."],
    ["滑鼠點右上暫停鍵（或按", "Click the pause button (or press "],
    ["）可以暫停。", ") to pause."],
    ["）吃下它，吹不夠會燙嘴、多吹會變冰。", ") to eat. Too few blows burns; too many makes it icy."],
    ["）吃下它。", ") to eat it."],
    ["）吹到星星出現。", ") until the stars appear."],
    ["）吹到蒸氣消失。", ") until the steam is gone."],
    ["）沾醬。", ") to dip."],
    ["）吃白飯降鹹度，吃太多會暈碳。", ") to eat rice and lower saltiness. Too much = carb coma."],
    ["空白鍵", "Space"],
    ["魔王沾醬規則", "Demon dip rules"],
    ["終極魔王鹹度規則", "Ultimate Demon salt rules"],
    ["只有蔬菜類和肉類要沾醬，火鍋料類不可以沾。沾醬就是點桌面左前景的沾醬碗，食物會移過去沾一下。 要沾的沒沾就吃，吃不下去；不該沾的沾了，整樣回鍋重煮、重新吹過。", "Only vegetables and meat get dipped; hotpot items must not. Tap the sauce bowl to dip. Eat an undipped veggie/meat and it won't go down; dip a hotpot item and it goes back into the pot — blow it all over again."],
    ["分類先講明：蝦子算肉類（海鮮）、香菇算蔬菜類； 豆皮、蟹肉棒、香腸都算火鍋料類。比賽中不會再提示分類，要靠記憶！", "Categories: shrimp counts as meat, mushroom as vegetable; tofu skin, crab stick and sausage are hotpot items. No reminders during the race — remember them!"],
    ["全部吃完總鹹度 29（含沾醬 +7），一局大約要扒 4 次白飯。 保守打法：鹹度到 7 以上先扒飯、不到 5 千萬別吃飯，不論夾起順序都走得完。 比賽中畫面會顯示鹹度條和吃下這一樣後的預估鹹度。", "Total salt is 29 (including +7 from dips), so about 4 bowls of rice per game. Safe play: eat rice at 7+, never below 5. The meter shows your saltiness and the preview after eating."],
    ["每樣食材的鹹度（沾醬的再 +1）", "Saltiness per ingredient (dip adds +1)"],
    ["鹹度從 ", "Saltiness starts at "],
    ["開始，安全範圍", ", safe range "],
    ["。 超過 10 太鹹，", ". Over 10 is too salty: "],
    ["罰喝水 5 秒", "drink water for 5s"],
    ["不能操作，喝完鹹度歸 0。", ", no controls, then salt resets to 0."],
    ["。食材成功吃下才加鹹度，沾醬再 +1。 隨時可點桌面上的白飯碗，筷子夾起一坨白飯吃下降鹹，每次 ", ". Salt only counts once eaten; dipping adds +1. Tap the rice bowl anytime to lower salt, "],
    ["； 鹹度變成負數＝飯吃太多，", " each time; negative salt = too much rice, "],
    ["暈碳睡著直接出局", "carb coma — out"],
    ["白飯吃太多，鹹度變成負數就直接睡著出局。", "Too much rice makes saltiness negative — carb coma, you're out."],
    // In game
    ["開吃！", "Dig in!"],
    ["上場中", " is playing"],
    ["上場", " up"],
    ["準備好了", "Ready"],
    ["挑戰終極魔王！", "Challenge the Ultimate Demon!"],
    ["挑戰魔王！", "Challenge the Demon!"],
    ["把手機交給 ", "Pass the phone to "],
    ["鍵盤和滑鼠交給 ", "Pass the keyboard to "],
    [" 吧！", "!"],
    ["計時 ", "Time "],
    ["鹹度 ", "Salt "],
    ["，安全範圍 0 到 10", ", safe range 0–10"],
    ["鹹度格子", "Salt meter"],
    ["鹹度格子已滿，太鹹要喝水", "Salt meter full — drink water"],
    ["鹹度格子全空，再吃飯會暈碳出局", "Salt meter empty — more rice means carb coma"],
    ["鹹度 +", "Salt +"],
    ["鹹度", "Salt"],
    ["吃白飯", "Eat rice"],
    ["吃下", "Eat"],
    ["吹氣", "Blow"],
    ["暫停遊戲", "Pause"],
    ["暫停選單", "Pause menu"],
    ["暫停中", "Paused"],
    ["暫停", "Pause"],
    ["繼續吃", "Keep eating"],
    ["重新開始會用同樣的玩家名字與關卡重開一局；返回主頁這場成績不會記錄。", "Restart uses the same names and level. Going home discards this game."],
    ["重新開始", "Restart"],
    ["返回主頁", "Home"],
    ["回到設定", "Back to setup"],
    ["切換橫式模式", "Landscape"],
    ["切換直式模式", "Portrait"],
    ["燙到嘴巴，哈氣咀嚼 3 秒不能操作，之後重新吹過", "Burned! Panting and chewing for 3 seconds, then blow again."],
    ["火鍋料不可以沾醬，已回鍋重煮，要重新吹過", "Hotpot items can't be dipped — back in the pot, blow again."],
    ["太鹹了，喝水 5 秒不能操作，喝完鹹度歸 0", "Too salty! Drinking water for 5 seconds, salt resets to 0."],
    ["暈碳睡著了，出局", "Carb coma — out!"],
    ["暈碳睡著了…", "Carb coma…"],
    ["暈碳睡著出局", "Carb coma — out"],
    ["白飯吃太多，暈碳睡著出局了！", "Too much rice — carb coma, out!"],
    ["全員暈碳睡著了！", "Everyone's in a carb coma!"],
    ["，已經停住了", " — stopped"],
    ["，溫度剛好", ", just right"],
    ["，超過上限", ", over the limit"],
    ["，點沾醬碗沾醬", ", tap the sauce bowl to dip"],
    ["，點白飯碗吃白飯", ", tap the rice bowl to eat rice"],
    ["這是", "This is "],
    ["，先點醬碗沾醬再吃", " — dip it in the sauce first"],
    // Results & leaderboard
    ["是火鍋王！", "is the Hotpot King!"],
    ["吃完了！", "Finished!"],
    ["你的成績", "Your result"],
    ["實際用時 ", "Time "],
    ["出局時用時 ", "Time when out "],
    ["出局時用時", "Time when out"],
    ["再來一局", "Play again"],
    ["同一組火鍋料，夾起順序重新隨機。", "Same ingredients, order reshuffled."],
    ["全球排行榜", "Global leaderboard"],
    ["關（", " level ("],
    ["關全球排行榜", "level global leaderboard"],
    ["關成績榜", " level scores"],
    ["選擇關卡成績榜", "Choose level leaderboard"],
    ["每個關卡獨立排名——現在看的是", "Each level ranks separately — now viewing "],
    ["）全球前 10 名", ") global top 10"],
    ["全球榜載入中，先顯示本機成績", "Loading global scores — showing local for now"],
    ["離線，顯示本機成績", "Offline — showing local scores"],
    ["全球榜上傳失敗，成績已存本機。", "Global upload failed — saved locally."],
    ["成績上傳全球榜中…", "Uploading score…"],
    ["成績已上傳", "Score uploaded"],
    ["再上傳一次", "Retry upload"],
    ["暈碳出局不計入全球排行榜", "Carb-coma results don't enter the global leaderboard"],
    ["（暈碳出局不計入）", "(carb coma excluded)"],
    ["關全球還沒有人留下紀錄——開第一鍋，搶下這一關的火鍋王寶座！", " level has no global record yet — be the first Hotpot King!"],
    ["關還沒有本機紀錄——開第一鍋，搶下這一關的火鍋王寶座！", " level has no local record yet — be the first Hotpot King!"],
    ["最接近吃完的是 ", "Closest to finishing: "],
    ["，吃到第 ", ", ate "],
    [" 樣。", " items."],
    ["吃到第 ", "Ate "],
    [" 樣 · 出局時鹹度 ", " items · salt when out "],
    ["暈碳出局（", "carb coma ("],
    [" · 一次都沒燙到，厲害！", " · never burned — amazing!"],
    [" · 零燙嘴", " · zero burns"],
    ["零燙嘴 · ", "Zero burns · "],
    [" · 全球第 ", " · global #"],
    [" 名", ""],
    [" · 共吹 ", " · blows "],
    [" · 吹 ", " · blows "],
    [" 次", ""],
    [" · 咀嚼耗時 ", " · chewing "],
    ["（已含在總時間內）", " (included in total)"],
    [" · 喝水 ", " · drinks "],
    [" · 回鍋 ", " · back in pot "],
    [" · 扒白飯 ", " · rice "],
    [" · 最終鹹度 ", " · final salt "],
    [" · 沾醬 ", " · dips "],
    [" · 燙嘴 ", " · burns "],
    ["（每次哈氣 3 秒）", " (3s panting each)"],
    ["，每次哈氣咀嚼 3 秒", ", 3s panting each"],
    [" · 白飯 ", " · rice "],
    [" · 計時 ", " · time "],
    [" · 鹹度變成 ", " · salt became "],
    ["燙嘴 ", "Burns "],
    ["喝水 ", "Drinks "],
    ["白飯 ", "Rice "],
    ["實際 ", "Time "],
    ["換 ", "Next: "],
    ["第 ", ""],
    [" 樣，共 ", " of "],
    [" 樣", " items"],
    ["第 1 樣，共 12 樣", "Item 1 of 12"],
    ["頁：", " page: "],
    ["名字，可不填", " name (optional)"],
    ["玩家一", "Player 1"],
    ["玩家二", "Player 2"],
    ["玩家三", "Player 3"],
    ["玩家四", "Player 4"],
    ["玩家", "Player"],
    ["人", "P"],
    ["一", "1"],
    ["二", "2"],
    ["三", "3"],
    ["四", "4"],
    ["煮 ", "Cook "],
    ["吹 ", "Blow "],
    ["需要吹 ", "Needs "],
    [" 次，已吹 ", " blows, blown "],
    ["吃下後鹹度從 ", "Salt after eating: "],
    [" 變成 ", " → "],
    ["扒白飯，鹹度減 ", "Eat rice, salt -"],
    ["吃白飯，鹹度減 ", "Eat rice, salt -"],
    ["重看", "Replay "],
    ["秒", "s"],
    ["：", ": "],
    ["）", ")"],
    ["（", "("],
    ["，", ", "],
    ["。", ". "],
    ["、", ", "],
    ["關新手教學", " level tutorial"],
    ["出局時鹹度", "salt at elimination"],
    ["塗鴉畫面：左側是圓頭小人坐在火鍋桌前，筷子夾著", "Doodle scene: a round-headed character at a hotpot table, holding "],
    ["在嘴邊，鍋裡還剩", " by the mouth, "],
    ["。點畫面其他地方吹氣，嘴巴會噘起吐氣；點食物送進嘴裡吃下", ". Tap elsewhere to blow; tap the food to eat it"],
    ["塗鴉畫面：左側是圓頭小人，面前是滿滿一鍋", "Doodle scene: a round-headed character facing a full pot of "],
    ["樣食材", " ingredients"],
    ["樣：", " items:"],
    ["樣。", " items."],
    ["樣", " items"]
  ];
  // Longest first so phrases win over single words
  DICT.sort(function (a, b) { return b[0].length - a[0].length; });

  var params = new URLSearchParams(location.search);
  var lang = params.get("lang");
  if (lang !== "en" && lang !== "zh") {
    try { lang = localStorage.getItem("too-hot-to-rush-lang") || "zh"; } catch (e) { lang = "zh"; }
  }

  var PATTERNS = [
    [/第\s*(\d+)\s*\/\s*(\d+)\s*位玩家/g, "Player $1 of $2"],
    [/第\s*(\d+)\s*樣，共\s*(\d+)\s*樣/g, "Item $1 of $2"],
    [/第\s*(\d+)\s*頁：/g, "Page $1: "],
    [/吃到第\s*(\d+)\s*\/\s*(\d+)\s*樣/g, "ate $1/$2 items"]
  ];
  function translateText(s) {
    if (!/[\u4e00-\u9fff]/.test(s)) return s;
    var out = s;
    PATTERNS.forEach(function (p) { out = out.replace(p[0], p[1]); });
    for (var i = 0; i < DICT.length; i++) {
      if (out.indexOf(DICT[i][0]) !== -1) out = out.split(DICT[i][0]).join(DICT[i][1]);
    }
    return out;
  }

  var ATTRS = ["aria-label", "title", "placeholder", "alt"];
  function translateNode(root) {
    if (root.nodeType === 3) {
      var t = translateText(root.nodeValue);
      if (t !== root.nodeValue) root.nodeValue = t;
      return;
    }
    if (root.nodeType !== 1) return;
    if (root.id === "lang-toggle") return;
    for (var a = 0; a < ATTRS.length; a++) {
      var v = root.getAttribute && root.getAttribute(ATTRS[a]);
      if (v) { var nv = translateText(v); if (nv !== v) root.setAttribute(ATTRS[a], nv); }
    }
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var t = translateText(n.nodeValue);
      if (t !== n.nodeValue) n.nodeValue = t;
    });
    root.querySelectorAll && root.querySelectorAll("[aria-label],[title],[placeholder],[alt]").forEach(function (el) {
      if (el.id === "lang-toggle") return;
      ATTRS.forEach(function (at) {
        var v = el.getAttribute(at);
        if (v) { var nv = translateText(v); if (nv !== v) el.setAttribute(at, nv); }
      });
    });
  }

  var observer = null;
  function applyEnglish() {
    document.documentElement.lang = "en";
    document.title = "Too Hot to Rush! — 心急吃不了熱鍋";
    translateNode(document.body);
    if (!observer) {
      observer = new MutationObserver(function (muts) {
        muts.forEach(function (m) {
          if (m.type === "characterData") translateNode(m.target);
          m.addedNodes && m.addedNodes.forEach(function (n) { translateNode(n); });
          if (m.type === "attributes" && m.target.nodeType === 1) translateNode(m.target);
        });
      });
      observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    }
  }

  function setLang(next) {
    try { localStorage.setItem("too-hot-to-rush-lang", next); } catch (e) {}
    var url = new URL(location.href);
    url.searchParams.set("lang", next);
    location.href = url.toString();
  }

  function addToggle() {
    var btn = document.createElement("button");
    btn.id = "lang-toggle";
    btn.type = "button";
    btn.textContent = lang === "en" ? "中文" : "EN";
    btn.setAttribute("aria-label", lang === "en" ? "切換中文" : "Switch to English");
    btn.style.cssText = "position:fixed;left:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 76px);z-index:9999;" +
      "font:700 14px/1 system-ui,sans-serif;padding:9px 13px;border-radius:999px;cursor:pointer;" +
      "background:#fffaf0;color:#2b2622;border:2px solid #2b2622;box-shadow:0 2px 0 #2b2622;";
    btn.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      setLang(lang === "en" ? "zh" : "en");
    });
    document.body.appendChild(btn);
  }

  function init() {
    addToggle();
    if (lang === "en") applyEnglish();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
