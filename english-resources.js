/* Existing English learning sites retained from Desca OS v108. */
(function(){
'use strict';
const ENGLISH_SITE_CATALOG=[
  {
    "id": "english_volingo",
    "title": "Volingo",
    "url": "https://app.volingo.my.id/",
    "criteria": "main",
    "skill": "General",
    "tier": "core",
    "useCases": [
      "Main course",
      "Vocabulary",
      "Grammar"
    ],
    "sourcePosition": 1
  },
  {
    "id": "english_chatgpt",
    "title": "ChatGPT Voice",
    "url": "https://chatgpt.com/",
    "criteria": "main",
    "skill": "Speaking",
    "tier": "core",
    "useCases": [
      "Speaking",
      "Conversation",
      "Pronunciation"
    ],
    "sourcePosition": 2
  },
  {
    "id": "english_british",
    "title": "British Council LearnEnglish",
    "url": "https://learnenglish.britishcouncil.org/",
    "criteria": "main",
    "skill": "Grammar",
    "tier": "core",
    "useCases": [
      "Grammar",
      "Reading",
      "Vocabulary"
    ],
    "sourcePosition": 3
  },
  {
    "id": "english_bbc",
    "title": "BBC Learning English",
    "url": "https://www.bbc.co.uk/learningenglish",
    "criteria": "main",
    "skill": "Listening",
    "tier": "core",
    "useCases": [
      "Listening",
      "Vocabulary",
      "Pronunciation"
    ],
    "sourcePosition": 4
  },
  {
    "id": "english_elllo",
    "title": "ELLLO",
    "url": "https://elllo.org/",
    "criteria": "main",
    "skill": "Listening",
    "tier": "core",
    "useCases": [
      "Listening",
      "Conversation"
    ],
    "sourcePosition": 5
  },
  {
    "id": "english_engoo",
    "title": "Engoo Materials",
    "url": "https://engoo.com/app/materials/en",
    "criteria": "main",
    "skill": "Reading",
    "tier": "recommended",
    "useCases": [
      "Reading",
      "Speaking",
      "Conversation"
    ],
    "sourcePosition": 6
  },
  {
    "id": "english_cambridge",
    "title": "Cambridge English",
    "url": "https://www.cambridgeenglish.org/learning-english/",
    "criteria": "main",
    "skill": "Reading",
    "tier": "recommended",
    "useCases": [
      "Reading",
      "Grammar"
    ],
    "sourcePosition": 7
  },
  {
    "id": "english_voa",
    "title": "VOA Learning English",
    "url": "https://learningenglish.voanews.com/",
    "criteria": "speaking",
    "skill": "Listening",
    "tier": "recommended",
    "useCases": [
      "Listening",
      "Reading"
    ],
    "sourcePosition": 8
  },
  {
    "id": "english_speak_improve",
    "title": "Speak & Improve",
    "url": "https://speakandimprove.com/",
    "criteria": "speaking",
    "skill": "Speaking",
    "tier": "recommended",
    "useCases": [
      "Speaking",
      "Evaluation"
    ],
    "sourcePosition": 9
  },
  {
    "id": "english_youglish",
    "title": "YouGlish",
    "url": "https://youglish.com/",
    "criteria": "speaking",
    "skill": "Pronunciation",
    "tier": "recommended",
    "useCases": [
      "Pronunciation",
      "Listening"
    ],
    "sourcePosition": 10
  },
  {
    "id": "english_tandem",
    "title": "Tandem",
    "url": "https://tandem.net/",
    "criteria": "speaking",
    "skill": "Speaking",
    "tier": "reference",
    "useCases": [
      "Speaking",
      "Conversation"
    ],
    "sourcePosition": 11
  },
  {
    "id": "english_hellotalk",
    "title": "HelloTalk",
    "url": "https://www.hellotalk.com/",
    "criteria": "speaking",
    "skill": "Speaking",
    "tier": "reference",
    "useCases": [
      "Speaking",
      "Conversation"
    ],
    "sourcePosition": 12
  },
  {
    "id": "english_daily_dictation",
    "title": "DailyDictation",
    "url": "https://dailydictation.com/",
    "criteria": "dictation",
    "skill": "Listening",
    "tier": "core",
    "useCases": [
      "Dictation",
      "Listening"
    ],
    "sourcePosition": 13
  },
  {
    "id": "english_speechling",
    "title": "Speechling",
    "url": "https://speechling.com/dictation",
    "criteria": "dictation",
    "skill": "Listening",
    "tier": "recommended",
    "useCases": [
      "Dictation",
      "Listening",
      "Pronunciation"
    ],
    "sourcePosition": 14
  },
  {
    "id": "english_englishclub",
    "title": "EnglishClub Dictation",
    "url": "https://www.englishclub.com/listening/dictation.php",
    "criteria": "dictation",
    "skill": "Listening",
    "tier": "reference",
    "useCases": [
      "Dictation",
      "Listening"
    ],
    "sourcePosition": 15
  },
  {
    "id": "english_dictation_today",
    "title": "DictationToday",
    "url": "https://dictationtoday.com/",
    "criteria": "dictation",
    "skill": "Listening",
    "tier": "reference",
    "useCases": [
      "Dictation",
      "Listening"
    ],
    "sourcePosition": 16
  },
  {
    "id": "english_english_dictations",
    "title": "EnglishDictations",
    "url": "https://englishdictations.com/",
    "criteria": "dictation",
    "skill": "Listening",
    "tier": "reference",
    "useCases": [
      "Dictation",
      "Listening"
    ],
    "sourcePosition": 17
  },
  {
    "id": "english_write_improve",
    "title": "Write & Improve",
    "url": "https://writeandimprove.com/",
    "criteria": "writing",
    "skill": "Writing",
    "tier": "recommended",
    "useCases": [
      "Writing",
      "Evaluation"
    ],
    "sourcePosition": 18
  },
  {
    "id": "english_anki",
    "title": "Anki",
    "url": "https://apps.ankiweb.net/",
    "criteria": "writing",
    "skill": "Vocabulary",
    "tier": "core",
    "useCases": [
      "Vocabulary",
      "Flashcards"
    ],
    "sourcePosition": 19
  },
  {
    "id": "english_cambridge_dictionary",
    "title": "Cambridge Dictionary",
    "url": "https://dictionary.cambridge.org/",
    "criteria": "writing",
    "skill": "Vocabulary",
    "tier": "recommended",
    "useCases": [
      "Vocabulary",
      "Pronunciation"
    ],
    "sourcePosition": 20
  },
  {
    "id": "english_efset",
    "title": "EF SET",
    "url": "https://www.efset.org/",
    "criteria": "writing",
    "skill": "Exam Prep",
    "tier": "recommended",
    "useCases": [
      "CEFR",
      "Evaluation",
      "Placement test"
    ],
    "sourcePosition": 21
  },
  {
    "id": "english_language_reactor",
    "title": "Language Reactor",
    "url": "https://www.languagereactor.com/",
    "criteria": "writing",
    "skill": "Listening",
    "tier": "reference",
    "useCases": [
      "Listening",
      "Vocabulary",
      "Video"
    ],
    "sourcePosition": 22
  },
  {
    "id": "english_ielts_ready",
    "title": "IELTS Ready – British Council",
    "url": "https://takeielts.britishcouncil.org/prepare/ielts-ready",
    "criteria": "exams",
    "skill": "Exam Prep",
    "tier": "reference",
    "useCases": [
      "IELTS",
      "Practice test"
    ],
    "sourcePosition": 23
  },
  {
    "id": "english_ielts_academic",
    "title": "IELTS Academic – Official Practice",
    "url": "https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test",
    "criteria": "exams",
    "skill": "Exam Prep",
    "tier": "reference",
    "useCases": [
      "IELTS",
      "Academic"
    ],
    "sourcePosition": 24
  },
  {
    "id": "english_idp_ielts",
    "title": "IDP IELTS Indonesia",
    "url": "https://ielts.idp.com/indonesia/prepare/",
    "criteria": "exams",
    "skill": "Exam Prep",
    "tier": "reference",
    "useCases": [
      "IELTS",
      "Practice test"
    ],
    "sourcePosition": 25
  },
  {
    "id": "english_ets_ibt",
    "title": "ETS TOEFL iBT",
    "url": "https://www.ets.org/toefl/test-takers/ibt/prepare.html",
    "criteria": "exams",
    "skill": "Exam Prep",
    "tier": "reference",
    "useCases": [
      "TOEFL",
      "Practice test"
    ],
    "sourcePosition": 26
  },
  {
    "id": "english_ets_itp",
    "title": "ETS TOEFL ITP",
    "url": "https://www.ets.org/toefl/itp/prepare.html",
    "criteria": "exams",
    "skill": "Exam Prep",
    "tier": "reference",
    "useCases": [
      "TOEFL",
      "Practice test"
    ],
    "sourcePosition": 27
  },
  {
    "id": "english_phrasebank",
    "title": "Academic Phrasebank – University of Manchester",
    "url": "https://www.phrasebank.manchester.ac.uk/",
    "criteria": "academic",
    "skill": "Writing",
    "tier": "reference",
    "useCases": [
      "Academic",
      "Writing",
      "Research"
    ],
    "sourcePosition": 28
  },
  {
    "id": "english_mit",
    "title": "MIT OpenCourseWare",
    "url": "https://ocw.mit.edu/",
    "criteria": "academic",
    "skill": "Listening",
    "tier": "reference",
    "useCases": [
      "Academic",
      "Mathematics",
      "Listening"
    ],
    "sourcePosition": 29
  },
  {
    "id": "english_movies",
    "title": "EnglishWithMovies",
    "url": "https://englishwithmovies.id/",
    "criteria": "paid",
    "skill": "Listening",
    "tier": "reference",
    "useCases": [
      "Listening",
      "Movie"
    ],
    "sourcePosition": 30
  },
  {
    "id": "english_englishverse",
    "title": "EnglishVerse",
    "url": "https://englishwithmovies.com/kursus",
    "criteria": "paid",
    "skill": "General",
    "tier": "reference",
    "useCases": [
      "Course",
      "General"
    ],
    "sourcePosition": 31
  },
  {
    "id": "english_bilingo",
    "title": "Bilingo",
    "url": "https://www.instagram.com/bilingo_id/",
    "criteria": "paid",
    "skill": "General",
    "tier": "reference",
    "useCases": [
      "Course",
      "General"
    ],
    "sourcePosition": 32
  },
  {
    "id": "english_udemy",
    "title": "Udemy",
    "url": "https://www.udemy.com/",
    "criteria": "paid",
    "skill": "General",
    "tier": "reference",
    "useCases": [
      "Course",
      "General"
    ],
    "sourcePosition": 33
  },
  {
    "id": "english_espresso",
    "title": "Espresso English",
    "url": "https://courses.espressoenglish.net/academy/",
    "criteria": "paid",
    "skill": "Grammar",
    "tier": "reference",
    "useCases": [
      "Course",
      "Grammar"
    ],
    "sourcePosition": 34
  },
  {
    "id": "english_rocket",
    "title": "Rocket English",
    "url": "https://www.rocketlanguages.com/",
    "criteria": "paid",
    "skill": "Speaking",
    "tier": "reference",
    "useCases": [
      "Course",
      "Speaking"
    ],
    "sourcePosition": 35
  },
  {
    "id": "english_lingq",
    "title": "LingQ",
    "url": "https://www.lingq.com/",
    "criteria": "paid",
    "skill": "Reading",
    "tier": "reference",
    "useCases": [
      "Reading",
      "Vocabulary"
    ],
    "sourcePosition": 36
  },
  {
    "id": "english_rosetta",
    "title": "Rosetta Stone",
    "url": "https://www.rosettastone.com/",
    "criteria": "paid",
    "skill": "General",
    "tier": "reference",
    "useCases": [
      "Course",
      "General"
    ],
    "sourcePosition": 37
  }
];
globalThis.DescaEnglishResources=ENGLISH_SITE_CATALOG.map(x=>({...x,description:(x.useCases||[]).join(' · ')}));
})();
