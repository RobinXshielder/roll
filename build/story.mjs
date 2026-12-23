// The swipe-through story. Text is plain HTML. Photos are listed by number:
// photo 1 is the first file in build/secret/photos/ (01.jpg), and so on.
// {{SUM}} is replaced at build time from build/secret/giftsum.txt.
// Edit the photo numbers below to change which picture sits in which scene.
export default [
  {
    text: `
      <h2>🚨 ALARM! ALARM!</h2>
      <p>Du er herved utkalt til et svært viktig oppdrag.</p>
      <p>Det har kommet inn meldinger om at en helt spesiell person er observert i området. Personen beskrives som modig, handlekraftig og med et potensial for å redde dagen.</p>
      <p>Etter nøye vurdering har vi kommet frem til én konklusjon:</p>
      <p><strong>Vi trenger DEG!</strong></p>
      <p>Tre på uniformen, rett ryggen og gjør deg klar. Dette oppdraget er ikke for pyser. 🚒</p>`
  },
  { photos: [26, 28, 29] }, // 3 pictures of training (the trainee on the dummy, the ladder and the classroom)

  {
    text: `
      <h2>STATUSRAPPORT 01 – UNDER OPPLÆRING</h2>
      <p>Vi må innrømme at du ser overraskende godt ut i uniform.</p>
      <p>Faglige kvalifikasjoner er foreløpig ikke grundig dokumentert, men selvtilliten virker å være på plass.</p>
      <p>Det lover godt. 😎</p>`
  },
  { photos: [4, 5, 6, 7] }, // 3-4 pictures in pressed situations, and being there when it matters

  {
    text: `
      <h2>STATUSRAPPORT 02 – OPPDRAGET TILSPISSER SEG</h2>
      <p>Det er ingen tid for hvile.</p>
      <p>Vi har observert at du takler press, holder hodet kaldt og stiller opp når det virkelig gjelder.</p>
      <p>Men det gjenstår én siste prøve …</p>
      <p>Er du klar for å ta ansvar når det virkelig brenner? 🔥</p>`
  },
  { photos: [8, 9, 10] }, // 3 pictures in firefighter outfit, beauty context, reflexes and helmet

  {
    text: `
      <h2>STATUSRAPPORT 03 – EN EKTE HELT?</h2>
      <p>Noen helter bruker kappe.<br>Andre bruker hjelm og refleks.</p>
      <p>Felles for dem alle er at de fortjener litt ekstra oppmerksomhet.</p>
      <p>Og vi har faktisk en liten overraskelse på lur …</p>`
  },
  { photos: [11, 12, 13] }, // 3 pictures of passing tests, saving people, being a hero

  {
    text: `
      <h2>🚨 OPPDRAG FULLFØRT! 🚨</h2>
      <p>Du har bestått alle tester.<br>Du har vist mot, styrke og imponerende innsatsvilje.</p>
      <p>Vi har nå vurdert din totale prestasjon og kommet frem til at du er kvalifisert for en helt spesiell utmerkelse.</p>
      <p>Men ingen ekte helt skal avslutte et oppdrag uten en velfortjent belønning.</p>
      <p>Så … trommevirvel … 🥁</p>
      <p><strong>ER DU KLAR FOR Å MOTTA DIN PREMIE?</strong></p>`
  },
  { photos: [14] }, // the most beautiful firefighter, with a cape, like a superhero

  {
    text: `
      <h2>🏆 GRATULERER, BRANNHELT!</h2>
      <p>Du har bestått oppdraget med glans!</p>
      <p>Som takk for innsatsen tildeles du herved:</p>
      <p><strong>💰 {{SUM}} KRONER! 💰</strong></p>
      <p>Hva du velger å bruke belønningen på, er helt opp til deg.</p>
      <p>Kanskje noe fornuftig, kanskje noe fullstendig unødvendig – eller kanskje du bare lar pengene brenne litt i lomma. 🔥</p>
      <p><strong>Takk for innsatsen, helt!</strong></p>
      <p>Hilsen ditt hemmelige gaveutvalg ❤️</p>`
  }
];
