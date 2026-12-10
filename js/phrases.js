/* Useful phrases (reusable sentence patterns) and tense practice.
   Each item: English pattern, Malayalam meaning, 4 examples. */
(function () {
  const P = (p, ml, ex) => ({ p, ml, ex });
  const phrases = [
    P("Do you have …?", "നിന്റെ കയ്യിൽ … ഉണ്ടോ? / നിങ്ങൾക്ക് … ഉണ്ടോ?", ["Do you have a pen?", "Do you have time now?", "Do you have change for 500?", "Do you have any questions?"]),
    P("I have to …", "എനിക്ക് … ചെയ്യണം (നിർബന്ധമാണ്)", ["I'm in a hurry, but I have to go.", "I have to finish this report today.", "I have to call my mother.", "I have to wake up early tomorrow."]),
    P("I need to …", "എനിക്ക് … ചെയ്യേണ്ടതുണ്ട്", ["I need to talk to you.", "I need to buy some vegetables.", "I need to charge my phone.", "I need to leave by six."]),
    P("I'm in a hurry, …", "എനിക്കിപ്പോൾ ധൃതിയാണ്, …", ["I'm in a hurry, can we talk later?", "Sorry, I'm in a hurry right now.", "I'm in a hurry, my bus is at 5.", "I was in a hurry, so I forgot my keys."]),
    P("Can you …?", "നിനക്ക് … ചെയ്യാമോ? / പറ്റുമോ?", ["Can you help me?", "Can you open the window?", "Can you send me the file?", "Can you speak a little slower?"]),
    P("Could you please …?", "ദയവായി … ചെയ്യാമോ?", ["Could you please repeat that?", "Could you please wait a minute?", "Could you please share your screen?", "Could you please lower the volume?"]),
    P("Do you mind if I …?", "ഞാൻ … ചെയ്താൽ കുഴപ്പമുണ്ടോ?", ["Do you mind if I sit here?", "Do you mind if I open the window?", "Do you mind if I join you?", "Do you mind if I leave early today?"]),
    P("Is there any …?", "എന്തെങ്കിലും … ഉണ്ടോ?", ["Is there any problem?", "Is there any water left?", "Is there any update on this?", "Is there any bus to Kochi now?"]),
    P("How about …?", "… ആയാലോ?", ["How about some tea?", "How about meeting on Friday?", "How about going for a walk?", "How about this one?"]),
    P("Why don't we …?", "നമുക്ക് … ചെയ്താലോ?", ["Why don't we take a break?", "Why don't we order food?", "Why don't we ask the manager?", "Why don't we leave early?"]),
    P("Let's …", "നമുക്ക് … ചെയ്യാം", ["Let's go.", "Let's start the meeting.", "Let's meet tomorrow.", "Let's keep it simple."]),
    P("Let me …", "ഞാൻ … ചെയ്യട്ടെ", ["Let me check.", "Let me think about it.", "Let me help you.", "Let me call you back."]),
    P("Have you ever …?", "നീ എപ്പോഴെങ്കിലും … ചെയ്തിട്ടുണ്ടോ?", ["Have you ever been to Delhi?", "Have you ever tried sushi?", "Have you ever met him?", "Have you ever driven a bus?"]),
    P("How long does it take to …?", "… ചെയ്യാൻ എത്ര സമയം എടുക്കും?", ["How long does it take to reach the airport?", "How long does it take to cook rice?", "How long does it take to learn Hindi?", "How long does it take to get a passport?"]),
    P("I'm going to …", "ഞാൻ … ചെയ്യാൻ പോകുകയാണ്", ["I'm going to call him now.", "I'm going to start a new course.", "I'm going to visit my parents.", "I'm going to take a day off."]),
    P("I'd like to …", "എനിക്ക് … ചെയ്യാൻ ആഗ്രഹമുണ്ട്", ["I'd like to order a coffee.", "I'd like to book a table for two.", "I'd like to ask a question.", "I'd like to change my seat."]),
    P("I feel like …-ing", "എനിക്ക് … ചെയ്യാൻ തോന്നുന്നു", ["I feel like eating biryani.", "I feel like going out.", "I don't feel like working today.", "I feel like watching a movie."]),
    P("I'm looking forward to …", "… നായി ഞാൻ കാത്തിരിക്കുകയാണ്", ["I'm looking forward to the weekend.", "I'm looking forward to meeting you.", "I'm looking forward to your reply.", "I'm looking forward to the trip."]),
    P("I can't wait to …", "… ചെയ്യാൻ എനിക്ക് ഇനി കാത്തിരിക്കാൻ വയ്യ", ["I can't wait to see you.", "I can't wait to go home.", "I can't wait to try it.", "I can't wait to start my new job."]),
    P("I'm used to …", "എനിക്ക് … ശീലമാണ്", ["I'm used to waking up early.", "I'm used to the heat.", "I'm not used to spicy food.", "I'm used to working late."]),
    P("I used to …", "ഞാൻ പണ്ട് … ചെയ്യുമായിരുന്നു", ["I used to play cricket.", "I used to live in Chennai.", "I used to drink a lot of tea.", "I used to be shy."]),
    P("I'm thinking of …-ing", "ഞാൻ … ചെയ്യുന്നതിനെക്കുറിച്ച് ആലോചിക്കുകയാണ്", ["I'm thinking of buying a car.", "I'm thinking of learning Tamil.", "I'm thinking of changing jobs.", "I'm thinking of going to Goa."]),
    P("I'm not sure if …", "… ആണോ എന്ന് എനിക്ക് ഉറപ്പില്ല", ["I'm not sure if he's coming.", "I'm not sure if it's open today.", "I'm not sure if I can make it.", "I'm not sure if this is right."]),
    P("I was about to …", "ഞാൻ … ചെയ്യാൻ തുടങ്ങുകയായിരുന്നു", ["I was about to call you.", "I was about to leave.", "I was about to say the same thing.", "I was about to sleep."]),
    P("I wish I could …", "എനിക്ക് … ചെയ്യാൻ കഴിഞ്ഞിരുന്നെങ്കിൽ", ["I wish I could come.", "I wish I could speak Hindi.", "I wish I could stay longer.", "I wish I could help you."]),
    P("You should …", "നീ … ചെയ്യുന്നതാണ് നല്ലത്", ["You should see a doctor.", "You should try this.", "You should take some rest.", "You should ask your manager."]),
    P("I'd better …", "ഞാൻ … ചെയ്യുന്നതാണ് നല്ലത്", ["I'd better go now.", "I'd better finish this first.", "I'd better call home.", "I'd better not be late."]),
    P("I don't have to …", "എനിക്ക് … ചെയ്യേണ്ട ആവശ്യമില്ല", ["I don't have to work tomorrow.", "You don't have to pay.", "I don't have to wear a tie.", "We don't have to hurry."]),
    P("There's no need to …", "… ചെയ്യേണ്ട ആവശ്യമില്ല", ["There's no need to worry.", "There's no need to come early.", "There's no need to apologise.", "There's no need to print it."]),
    P("It's time to …", "… ചെയ്യാൻ സമയമായി", ["It's time to go.", "It's time to eat.", "It's time to start the meeting.", "It's time to sleep."]),
    P("It depends on …", "അത് … നെ ആശ്രയിച്ചിരിക്കും", ["It depends on the weather.", "It depends on the price.", "It depends on my manager.", "It depends on you."]),
    P("It's not worth …-ing", "… ചെയ്യുന്നതിൽ കാര്യമില്ല", ["It's not worth waiting.", "It's not worth the money.", "It's not worth arguing about.", "It's not worth worrying about."]),
    P("What do you mean by …?", "… എന്നതുകൊണ്ട് നീ എന്താണ് ഉദ്ദേശിക്കുന്നത്?", ["What do you mean by 'later'?", "What do you mean by that?", "What do you mean by 'urgent'?", "What do you mean by 'final version'?"]),
    P("I'm on my way to …", "ഞാൻ … ലേക്ക് പോകുന്ന വഴിയാണ്", ["I'm on my way to the office.", "I'm on my way home.", "I'm on my way, five minutes.", "I'm on my way to the station."]),
    P("Sorry for …", "… ന് ക്ഷമിക്കണം", ["Sorry for the delay.", "Sorry for being late.", "Sorry for the trouble.", "Sorry for not calling you."]),
    P("Thanks for …", "… ന് നന്ദി", ["Thanks for your help.", "Thanks for coming.", "Thanks for the update.", "Thanks for waiting."]),
    P("I didn't mean to …", "ഞാൻ … ഉദ്ദേശിച്ചില്ല", ["I didn't mean to hurt you.", "I didn't mean to be rude.", "I didn't mean to interrupt.", "I didn't mean it that way."]),
    P("As soon as …", "… ഉടനെ / … ആയ ഉടൻ", ["Call me as soon as you reach.", "I'll reply as soon as I can.", "As soon as I got home, I slept.", "Let me know as soon as possible."]),
    P("By the way, …", "പിന്നെ ഒരു കാര്യം, …", ["By the way, did you eat?", "By the way, the meeting is moved.", "By the way, I like your shirt.", "By the way, where's Ravi?"]),
    P("No matter what, …", "എന്തു വന്നാലും, …", ["No matter what, I'll be there.", "No matter what happens, stay calm.", "No matter what you say, I'm going.", "No matter how hard it is, keep trying."])
  ];

  const T = (name, form, ml, use, signal, ex) => ({ p: name, form, ml, use, signal, ex });
  const tenses = [
    T("Present simple", "I / you / we / they play · he / she plays", "ഞാൻ കളിക്കും / കളിക്കാറുണ്ട് (ശീലം, സത്യം)", "Habits, routines and facts", "always, usually, every day, often", ["I walk to work every day.", "She works in a bank.", "The sun rises in the east.", "We don't eat meat on Fridays."]),
    T("Present continuous", "am / is / are + verb-ing", "ഞാൻ കളിച്ചുകൊണ്ടിരിക്കുകയാണ് (ഇപ്പോൾ)", "Happening now, or around now", "now, right now, at the moment, these days", ["I'm talking to my manager now.", "She's cooking dinner.", "They're building a new road.", "I'm learning Tamil these days."]),
    T("Present perfect", "have / has + past participle", "ഞാൻ കളിച്ചിട്ടുണ്ട് / കളിച്ചു കഴിഞ്ഞു", "Experience, or a past action that matters now", "ever, never, already, just, yet", ["I've already eaten.", "Have you ever been to Mumbai?", "She has just left.", "I haven't finished it yet."]),
    T("Present perfect continuous", "have / has been + verb-ing", "ഞാൻ (കുറേ നേരമായി) കളിച്ചുകൊണ്ടിരിക്കുകയാണ്", "Started in the past and still going", "for, since, all day, how long", ["I've been working here since 2020.", "It's been raining all morning.", "How long have you been waiting?", "She's been studying for two hours."]),
    T("Past simple", "verb-ed / past form (went, ate)", "ഞാൻ കളിച്ചു", "Finished actions at a past time", "yesterday, last week, ago, in 2019", ["I went to Chennai last week.", "We met two years ago.", "Did you call him?", "I didn't see the message."]),
    T("Past continuous", "was / were + verb-ing", "ഞാൻ കളിച്ചുകൊണ്ടിരിക്കുകയായിരുന്നു", "In progress at a past moment, often interrupted", "while, when, at 8 pm yesterday", ["I was sleeping when you called.", "They were watching the match.", "What were you doing at 9?", "It was raining all night."]),
    T("Past perfect", "had + past participle", "ഞാൻ (അതിനു മുൻപേ) കളിച്ചിരുന്നു", "The earlier of two past actions", "before, already, by the time", ["The train had left when I arrived.", "I had never seen snow before.", "She had already eaten.", "By the time we came, they had gone."]),
    T("Past perfect continuous", "had been + verb-ing", "ഞാൻ (അപ്പോഴേക്കും കുറേ നേരമായി) കളിച്ചുകൊണ്ടിരിക്കുകയായിരുന്നു", "Going on for a while before a past moment", "for, since, before, how long", ["I had been waiting for an hour.", "They had been living there for years.", "She was tired; she had been working all day.", "How long had you been studying?"]),
    T("Future simple (will)", "will + verb", "ഞാൻ കളിക്കും", "Decisions now, promises, predictions", "tomorrow, soon, I think, probably", ["I'll call you tomorrow.", "It will rain later.", "I'll help you with that.", "Will you come to the party?"]),
    T("Future: going to", "am / is / are going to + verb", "ഞാൻ കളിക്കാൻ പോകുകയാണ്", "Plans already decided, or clear signs", "this weekend, next month, look!", ["I'm going to visit my parents.", "We're going to buy a car.", "Look at the clouds, it's going to rain.", "She's going to start a new job."]),
    T("Future continuous", "will be + verb-ing", "ഞാൻ കളിച്ചുകൊണ്ടിരിക്കുകയായിരിക്കും", "In progress at a future moment", "at this time tomorrow, at 6 pm tonight", ["I'll be driving at 6, call me later.", "This time tomorrow, I'll be flying.", "Will you be using the laptop?", "They'll be waiting for us."]),
    T("Future perfect", "will have + past participle", "ഞാൻ കളിച്ചു കഴിഞ്ഞിരിക്കും", "Finished before a future time", "by, by then, by the end of", ["I'll have finished by 5.", "By next year, I'll have saved enough.", "They'll have left by then.", "Will you have eaten by 8?"]),
    T("Future perfect continuous", "will have been + verb-ing", "ഞാൻ (അപ്പോഴേക്കും കുറേ നേരമായി) കളിച്ചുകൊണ്ടിരിക്കുകയായിരിക്കും", "How long something will have gone on by a future time", "for, by, by then", ["By June, I'll have been working here for 5 years.", "She'll have been studying for 3 hours by then.", "We'll have been driving all day.", "By 2030, I'll have been living here for 10 years."])
  ];

  window.SE_DATA.phrases = phrases;
  window.SE_DATA.tenses = tenses;
})();
