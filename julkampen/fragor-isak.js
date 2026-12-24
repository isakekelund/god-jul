// Julkampen – frågor till Isaks familj, julen 2026.
// Rätt svar står ALLTID först i "alt". Sidan blandar ordningen själv.
// "not" är en kort förklaring som visas på TV:n efter svaret (valfri).
window.JULKAMPEN = {
  titel: 'Julkampen',
  undertitel: 'Julen 2026',
  ronder: [
    {
      namn: 'Familjequiz',
      typ: 'quiz',
      tid: 20, bas: 600, bonus: 400,
      regel: 'Hur väl kan ni varandra? Rätt svar ger poäng, snabbt svar ger mer.',
      fragor: [
        { q: 'Pappa Ekis börjar prata om innebandy. Var brukar det sluta?',
          alt: ['Hos Trump', 'Hos Zlatan', 'Hos kungen', 'Hos Tegnell'] },
        { q: 'Mamma skulle ringa och beställa pizza, men skrattet tog över. Hur många gånger fick vi ringa om?',
          alt: ['Tre gånger', 'Två gånger', 'Fem gånger', 'En gång'] },
        { q: 'Vad åt Isak och Saga i hammocken tills de spydde?',
          alt: ['Frigolit', 'Rabarber', 'Hundgodis', 'Sandkakor'] },
        { q: 'Vilket djur stångade Martin när han var liten?',
          alt: ['En bock', 'En tjur', 'En älg', 'En bagge'] },
        { q: 'Vem i släkten har rött hår och målar?',
          alt: ['Tuva', 'Saga', 'Fian', 'Olga'] },
        { q: 'Vad heter AI:n som Martin pratar med från morgon till kväll?',
          alt: ['Claude', 'Gemini', 'Copilot', 'Siri'] },
        { q: 'Hur många år bodde Isak i Australien?',
          alt: ['Tre år', 'Två år', 'Fyra år', 'Ett år'] },
        { q: 'Vilken busslinje tar Isak till skolan i Molkom?',
          alt: ['401', '501', '410', '104'] },
        { q: 'Vilket språk pluggar Isak för nöjes skull?',
          alt: ['Koreanska', 'Japanska', 'Spanska', 'Italienska'] },
        { q: 'Vilken sport tävlar Isak i på Wermland Open?',
          alt: ['Discgolf', 'Bangolf', 'Padel', 'Boule'] },
        { q: 'Vilken mat tycker Alva inte om?',
          alt: ['Kikärtor', 'Rödbetor', 'Oliver', 'Svamp'] }
      ]
    },
    {
      namn: 'Vem av oss?',
      typ: 'vem',
      tid: 25, bas: 500,
      regel: 'Rösta på den i rummet som passar bäst. Du får poäng om du röstar som de flesta.',
      fragor: [
        { q: 'Vem somnar först i soffan i kväll?' },
        { q: 'Vem äter mest julgodis?' },
        { q: 'Vem skulle klara sig längst på en öde ö?' },
        { q: 'Vem har tjuvkikat på en julklapp någon gång?' },
        { q: 'Vem skulle bli den bästa tomten?' },
        { q: 'Vem är sämst på att hålla en hemlighet?' },
        { q: 'Vem skulle vinna På spåret?' },
        { q: 'Vem köper julklapparna i sista minuten?' }
      ]
    },
    {
      namn: 'Kluringar',
      typ: 'quiz',
      tid: 45, bas: 800, bonus: 200,
      regel: 'Lita inte på magkänslan. Här lönar det sig att tänka efter.',
      fragor: [
        { q: 'Fem nissar slår in fem paket på fem minuter. Hur lång tid tar det hundra nissar att slå in hundra paket?',
          alt: ['5 minuter', '100 minuter', '20 minuter', '50 minuter'],
          not: 'Varje nisse slår in ett paket på fem minuter, hur många de än är.' },
        { q: 'Vilket år visades Kalle Anka på julafton för första gången i svensk tv?',
          alt: ['1960', '1958', '1965', '1971'] },
        { q: 'En gran och en julstjärna kostar 110 kronor tillsammans. Granen kostar 100 kronor mer än stjärnan. Vad kostar stjärnan?',
          alt: ['5 kronor', '10 kronor', '15 kronor', '1 krona'],
          not: 'Stjärnan kostar 5 kronor och granen 105. Tillsammans blir det 110.' },
        { q: 'Rudolf med röda mulen hittades på 1939. Var dök han upp först?',
          alt: ['I ett varuhus reklamhäfte', 'I en tecknad kortfilm', 'I en julsång på radio', 'I en dagstidnings serie'],
          not: 'Varuhuset Montgomery Ward delade ut berättelsen till sina kunder.' },
        { q: 'Julklappshögen blir dubbelt så stor varje dag. Den 24 december fyller den hela rummet. Vilket datum fyllde den halva rummet?',
          alt: ['23 december', '12 december', '18 december', '20 december'],
          not: 'Dubbelt så stor varje dag betyder halva rummet dagen innan.' },
        { q: 'Vem skrev dikten Tomten, den som börjar "Midvinternattens köld är hård"?',
          alt: ['Viktor Rydberg', 'Gustaf Fröding', 'Zacharias Topelius', 'Erik Axel Karlfeldt'] },
        { q: 'Tre paket, bara ett har en julklapp i. Du väljer ett. Tomten, som vet var klappen ligger, öppnar ett tomt paket bland de andra två. Hur stor är chansen att vinna om du byter?',
          alt: ['2 av 3', '1 av 2', '1 av 3', '1 av 4'],
          not: 'Ditt första val är rätt en gång av tre. De andra två gångerna vinner du på att byta.' },
        { q: 'I vilken stad skapades julmusten år 1910?',
          alt: ['Örebro', 'Göteborg', 'Uppsala', 'Norrköping'] },
        { q: 'Julafton i år är en torsdag. Vilken veckodag är julafton 2028?',
          alt: ['Söndag', 'Lördag', 'Fredag', 'Måndag'],
          not: '2027 flyttar den ett steg till fredag. 2028 är skottår och ger två steg till.' },
        { q: 'Hur många djur av varje sort tog Moses med sig på arken?',
          alt: ['Inga', 'Två', 'Sju', 'Ett'],
          not: 'Det var Noa som byggde arken.' }
      ]
    }
  ]
};
