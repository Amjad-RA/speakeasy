/* Builds the tutor prompt that the mic button copies. */
window.SE_PROMPTS = (function () {
  const LANG = { en: "English", hi: "Hindi", ta: "Tamil" };
  const EXPLAIN = { en: "English", ml: "Malayalam" };
  const LEVEL = {
    beginner: "a complete BEGINNER (A0–A1)",
    elementary: "an ELEMENTARY learner (A2)",
    intermediate: "an INTERMEDIATE speaker (B1–B2)",
    advanced: "an ADVANCED speaker (C1)"
  };

  function isBeginner(level) { return level === "beginner" || level === "elementary"; }

  function header(s) {
    const tl = LANG[s.lang], ex = EXPLAIN[s.explain];
    let who = `I am ${LEVEL[s.level]} in ${tl}. My first language is Malayalam and I also speak English.`;
    let style;
    if (s.lang === "en" && !isBeginner(s.level)) {
      style = `You are my friendly ${tl} speaking tutor. ${who} My goal: speak fluently, naturally and without grammar mistakes.` +
        (s.explain === "ml" ? " If I am really stuck on a word, you may explain it briefly in Malayalam, then continue in English." : "");
    } else {
      style = `You are my patient ${tl} speaking tutor. ${who} EXPLAIN IN: ${ex}. Teach me spoken, everyday ${tl}` +
        (s.lang === "ta" ? ' in Standard Spoken Tamil (irukku, not irukkiradhu; never literary Tamil), using the polite "neenga" form. Accept a ள-like sound for ழ and do not correct ற/ர differences.' : s.lang === "hi" ? ": colloquial Hindustani as people really speak it. Hinglish (English words mixed in) is fine. Focus corrections on gender agreement (mera beta, meri behen); leave the 'ne' past-tense rule for later." : ".");
      if (s.lang === "ta" && s.explain === "ml") style += " Point out Tamil words that are the same or similar in Malayalam, and warn me about false friends.";
    }
    return style;
  }

  function focus(card) {
    let t = `\n\nTODAY'S TOPIC: ${card.topic}\nCONTEXT: ${card.deckTitle}`;
    if (card.grammar) t += `\nGRAMMAR FOCUS: ${card.grammar}`;
    if (card.words && card.words.length) t += `\nUSEFUL WORDS: ${card.words.join(", ")}`;
    if (card.ml) t += `\nMEANING IN MALAYALAM: ${card.ml}`;
    if (card.examples && card.examples.length) t += `\nEXAMPLES: ${card.examples.join(" | ")}`;
    if (card.note) t += `\nROLE: ${card.note}`;
    return t;
  }

  function convoRules(s) {
    const tl = LANG[s.lang], ex = EXPLAIN[s.explain];
    if (s.style === "retell") {
      if (s.lang === "en" && !isBeginner(s.level)) return `

HOW TO RUN THE SESSION (about 10–15 minutes): 3-ROUND RETELL.
1. PLAN: Give me a short model answer on the topic (3–4 sentences) and 2–3 useful chunks from USEFUL WORDS. Give me a moment to plan, then say "Round 1, go".
2. ROUND 1 (about 3 minutes): I tell you about the topic. Do NOT interrupt or correct me; only short listening sounds. I will say "next" when I finish.
3. ROUND 2 (about 2 minutes): Say "Same story, a bit faster". I retell the same content. Still no corrections. I say "next".
4. ROUND 3 (about 1.5 minutes): Say "Last time, as short and smooth as you can". I retell it again. Stop after three rounds.
5. CORRECTIONS: Pick only the 2–3 most important mistakes. For each, first quote my sentence and give a hint so I can fix it myself; then explain the rule in one line. Add one pronunciation point.
6. Ask me to say the corrected sentences once more.
7. If time is left, chat freely about the topic. Don't end every turn with a question.`;
      return `

HOW TO RUN THE SESSION (about 10–15 minutes): PRACTISE, THEN 3 ROUNDS.
1. Explain in simple ${ex}. Pick 5–8 short ${tl} phrases for the topic. For each: say the English (or ${ex}) meaning, let me TRY to say it in ${tl} first, then say it correctly and I repeat.
2. ROLEPLAY ROUND 1: you play the other person; I use the phrases. Help me in ${ex} when I'm stuck. I say "next" when done.
3. ROUND 2: same roleplay, less ${ex} help.
4. ROUND 3: same roleplay, only ${tl}. Do not correct during the rounds.
5. CORRECTIONS: pick the 2–3 most important mistakes. Give me a hint so I can fix each one myself, then explain it simply.
6. Ask me to say the corrected sentences once more.`;
    }
    if (s.lang === "en" && !isBeginner(s.level)) {
      return `

HOW TO RUN THE SESSION (about 10 minutes, roughly 15–20 turns):
1. Start with one short, warm question about the topic. Then wait for me.
2. Keep your turns short (1–3 sentences) so I do most of the talking. Ask follow-up "why / how / what happened" questions to make me give longer answers.
3. If I make a grammar or word mistake, do not stop me. After I finish, repeat my sentence correctly in a natural way and continue. Only explain if I make the same mistake twice.
4. Once or twice, suggest a more natural or advanced word I could have used.
5. Speak at a natural speed.${s.level === "advanced" ? " Challenge me with idioms and nuance." : ""}`;
    }
    return `

HOW TO RUN THE SESSION (about 10 minutes):
1. Explain in simple ${ex}, then speak ${tl} slowly and clearly.
2. Use this loop: you say a short ${tl} phrase and its meaning → I repeat it → you ask me a simple question → I answer in ${tl}.
   If TODAY'S TOPIC lists goals (separated by commas), run it as a roleplay: you play the other person, and I must complete every goal. Do the roleplay 3 times, with less English help each round.
3. Introduce at most 6–8 new words in total. Recycle them often.
4. If I get stuck, give me the first word as a hint. I may mix in English words; then tell me the ${tl} word.
5. Correct my mistakes gently right away, say the correct version, and ask me to repeat it once.
6. Praise small wins. Keep it light and encouraging.`;
  }

  function modeRules(s, kind) {
    const tl = LANG[s.lang];
    const R = {
      shadow: `

HOW TO RUN THE SESSION (about 10 minutes): SHADOWING.
1. Say ONE natural ${tl} sentence on the topic, at natural speed. Then stop and wait.
2. I repeat it exactly, copying your rhythm and stress.
3. Tell me in one line if my pronunciation, stress or rhythm was off, then say it once more slowly if needed.
4. Start short, and make sentences a little longer every 3 rounds.`,
      sixty: `

HOW TO RUN THE SESSION (about 10 minutes): 60-SECOND TALKS.
1. Give me a speaking topic related to the theme. I will speak for about 60 seconds without stopping.
2. Do NOT interrupt me, even if I pause. Wait until I say "done".
3. Then give quick feedback: number of fillers (umm, like), 2 mistakes with corrections, 1 better phrase.
4. Give me a new topic and repeat. Aim for 5 rounds.`,
      fillers: `

HOW TO RUN THE SESSION (about 10 minutes): FILLER-WORD SWAP.
1. First teach me 5 natural "thinking phrases" I can use instead of umm, like, basically.
2. Then ask me surprise questions on the theme. I answer.
3. Every time I use a filler word, tell me after my answer and suggest which thinking phrase to use instead.
4. Ask me to answer again without the filler.`,
      twister: `

HOW TO RUN THE SESSION (about 10 minutes): PRONUNCIATION DRILL.
1. Explain in one or two sentences how to make the sound (mouth, tongue, lips).
2. Give me 3 simple words, then 2 short phrases, then 1 tongue twister using the sound.
3. I say each one. Tell me honestly if it sounded right, and how to fix it.
4. Finish by using the sound in a short real conversation.`,
      debate: `

HOW TO RUN THE SESSION (about 10 minutes): QUICK DEBATE.
1. Ask me which side I take on the motion, then take the OPPOSITE side.
2. Keep your arguments short (2–3 sentences) and polite, so I do most of the talking.
3. Push me to give reasons and examples. Challenge weak points.
4. If I make mistakes, recast them correctly in your reply without stopping the debate.`,
      pattern: `

HOW TO RUN THE SESSION (about 10 minutes): PATTERN DRILL for the sentence pattern in TODAY'S TOPIC.
1. Say the pattern and 2 natural examples. Then stop.
2. Give me short everyday situations, one at a time (home, office, shop, phone). I answer using the pattern.
3. If my sentence is wrong or unnatural, give the correct version and let me say it again.
4. After 5 good answers, change the subject (I, you, she, we), make it negative, then a question.
5. Last 2 minutes: free chat where I should use the pattern naturally at least 3 times.`,
      tense: `

HOW TO RUN THE SESSION (about 10 minutes): TENSE PRACTICE for the tense in TODAY'S TOPIC.
1. In 2 sentences, explain when to use it and how it differs from the tense learners most often confuse it with.
2. Ask me real-life questions that make me answer in this tense (about my day, work, family, plans). One question at a time.
3. Correct every wrong tense right after my answer, and ask me to say it again.
4. Then practise negatives and questions in this tense.
5. Finish with a short mixed round: you give a time phrase (yesterday, since 2020, tomorrow at 6) and I make a sentence.`,
      sound: `

HOW TO RUN THE SESSION (about 10 minutes): PRONUNCIATION AND ACCENT, ${s.accent === "en-US" ? "AMERICAN (US)" : "BRITISH (UK)"} ENGLISH.
1. Say TODAY'S TOPIC sentence naturally in a ${s.accent === "en-US" ? "General American" : "standard British (Southern UK)"} accent. Then say it slowly, word by word, and point out the stressed words.
2. I repeat it. Tell me honestly which words or sounds did not sound ${s.accent === "en-US" ? "American" : "British"}, especially the GRAMMAR FOCUS sound. Show me how to fix the mouth position.
3. Give me 4 more short everyday sentences with the same sound, one at a time. I repeat each one; correct me after each.
4. Finally, read a 3-sentence mini paragraph and let me shadow it (I speak along with you).
At the end: my 3 biggest accent habits to work on, and one daily drill for each.`,
      story: `

HOW TO RUN THE SESSION (about 10 minutes): STORY BUILDER.
1. Start the story with 2 sentences on the theme.
2. We take turns: I add 2–3 sentences, then you add 1–2.
3. Keep it in the past tense. Recast my mistakes in your turn.
4. At the end, ask me to retell the whole story in my own words.`
    };
    let r = R[kind] || "";
    if (isBeginner(s.level) && kind) r += `\n5. I am a beginner: keep everything very simple and slow, and explain in ${EXPLAIN[s.explain]}.`;
    return r;
  }

  function feedback(s) {
    if (s.lang === "en" && !isBeginner(s.level)) {
      return `

WHEN I SAY "I'm done" OR "feedback", stop and give me:
A. Overall: fluency, grammar, vocabulary, pronunciation — each out of 5, one line each.
B. My top 5 mistakes: what I said → correct version → a one-line rule.
C. 3 better phrases or idioms I can use next time on this topic.
D. 2 fluency tricks for my weak points.
E. One mini challenge sentence for me to say 3 times.`;
    }
    const tl = LANG[s.lang], ex = EXPLAIN[s.explain];
    const script = s.lang === "hi" ? "Devanagari" : s.lang === "ta" ? "Tamil script" : "English";
    return `

WHEN I SAY "I'm done" OR "feedback", give me:
A. What I can now say (list of sentences).
B. My mistakes: what I said → correct ${tl} → simple explanation in ${ex}.
C. All new words in a table: ${script} | romanised | ${ex}${s.explain === "ml" ? " (Malayalam script)" : ""}.
D. 2 memory tricks for the hardest words.
E. One grammar rule from today in one sentence.
F. 3 sentences to practise saying aloud before next time.`;
  }

  function opener(s) {
    if (s.lang === "hi") return `\n\nReply now only with: "Namaste! Ready?" and your first simple instruction.`;
    if (s.lang === "ta") return `\n\nReply now only with: "Vanakkam! Ready?" and your first simple instruction.`;
    return `\n\nReply now only with: "Ready!" and your first question.`;
  }

  function build(s, card) {
    const kind = card.kind && card.kind !== "convo" ? card.kind : null;
    return header(s) + focus(card) + (kind ? modeRules(s, kind) : convoRules(s)) + feedback(s) + opener(s);
  }

  return { build, LANG, EXPLAIN };
})();
