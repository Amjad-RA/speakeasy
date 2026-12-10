/* Pronunciation and accent sentences, grouped by the sound they train.
   focus: what to listen for; uk / us: how the two accents differ. */
(function () {
  const G = (title, focus, uk, us, sentences) => ({ title, focus, uk, us, sentences });
  const groups = [
    G("TH sounds", "Put the tip of your tongue between your teeth for 'th'. Don't replace it with 't' or 'd'.", "Same in UK and US.", "Same in UK and US.",
      ["I think three of them are coming on Thursday.", "This is the third time this month.", "Thank you for thinking of me."]),
    G("V and W", "'V': top teeth touch the bottom lip. 'W': round your lips, teeth don't touch.", "Same in UK and US.", "Same in UK and US.",
      ["We visited a very old village in winter.", "Would you like a vegetable wrap?", "Vivek wants to work in Wales."]),
    G("The R after vowels", "Listen to 'car', 'door', 'near' and 'better'.", "The R after a vowel is silent: 'car' sounds like 'cah'.", "The R is always pronounced.",
      ["The car is parked near the door.", "Her sister works in a hardware store.", "It's far better to start early."]),
    G("T in the middle", "Listen to 'water', 'little', 'better', 'city'.", "A clear T, or a quick stop in the throat in casual speech.", "T between vowels sounds like a soft D: 'wadder'.",
      ["Put a little water in the bottle.", "I've got a lot of better ideas.", "Can you get it out of the city?"]),
    G("Bath and grass", "Listen to 'can't', 'ask', 'class', 'laughed', 'path'.", "A long 'ah' sound: 'cahn't', 'ahsk'.", "A short flat 'a', as in 'cat'.",
      ["Can't you ask after the class?", "I laughed at the last photograph.", "Let's take a path through the grass."]),
    G("O sounds", "Listen to 'hope', 'go', 'not', 'hot', 'coffee'.", "'Go' starts with an 'uh' sound (gəʊ); 'hot' has rounded lips.", "'Go' starts rounder (goʊ); 'hot' sounds like 'haht'.",
      ["I hope you know the road home.", "Not a lot of hot coffee, please.", "Don't go alone at night."]),
    G("Word stress", "Stress the loud syllable, keep the others short.", "Same pattern in UK and US for these words.", "Same pattern in UK and US for these words.",
      ["The photographer took a photograph.", "I'd like to record a new record.", "Let me present you with a present."]),
    G("Linking words", "Join a final consonant to the next vowel: 'turn it off' sounds like 'tur-ni-toff'.", "Same in UK and US.", "Also turns the T into a soft D: 'pu-di-dup'.",
      ["Turn it off and on again.", "Pick it up and put it away.", "What are you up to this evening?"]),
    G("Weak forms", "Small words like to, for, a, of, can are said quickly as 'tuh', 'fuh', 'uh'.", "Same in UK and US.", "Same in UK and US.",
      ["I want to go to the shop for a cup of tea.", "Can you give him a call?", "There was a lot of rain last night."]),
    G("Question tunes", "Yes/no questions go up at the end; question tags that check go down.", "Tags are very common: 'aren't you?', 'isn't it?'.", "Tags are less common; people often say 'right?' instead.",
      ["You're coming tomorrow, aren't you?", "Would you like tea or coffee?", "Really? That's amazing!"]),
    G("-ed endings", "-ed sounds like 't' after p, k, s, sh, ch (walked), like 'd' after voiced sounds (played), and 'id' after t and d (wanted).", "Same in UK and US.", "Same in UK and US.",
      ["She walked, talked and laughed all day.", "He wanted to start, so we started.", "They played well and finished early."]),
    G("Office lines", "Smooth, calm rhythm. Stress the key word in each phrase.", "More polite with 'Could you…, please?'.", "A little more direct: 'Can you…?'.",
      ["Could you share your screen, please?", "Let's circle back to this next week.", "Sorry, I think you're on mute."])
  ];
  window.SE_DATA.sounds = groups;
})();
