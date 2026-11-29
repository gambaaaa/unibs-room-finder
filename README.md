# UniBS Room Finder

Web app per consultare le **aule dell'Università degli Studi di Brescia**: si può vedere quali aule sono libere o occupate in questo momento, consultare l'orario di ogni aula e cercare le lezioni di un docente.

🔗 **Sito:** https://gambaaaa.github.io/unibs-room-finder/

> Progetto non ufficiale, non affiliato all'Università degli Studi di Brescia.

## Cosa si può fare

### Navigare per facoltà ed edificio
Dalla home si sceglie una facoltà tra **Ingegneria**, **Medicina**, **Economia** e **Giurisprudenza**. Si apre l'elenco degli edifici associati (codice e descrizione), ordinati per codice.

### Vedere le aule libere e occupate
Aprendo un edificio compare l'elenco delle sue aule, con nome, codice e capienza. Per ogni aula l'app mostra lo stato in tempo reale:

- **Occupata**, con l'orario in cui si libera
- **Libera**, con l'orario della prossima lezione (se ce n'è una nel resto della giornata)

Lo stato si aggiorna automaticamente ogni 30 secondi. Ogni aula ha una coppia di colori che la distingue, mentre le aule occupate sono mostrate in scala di grigi.

### Consultare l'orario di un'aula
Cliccando su un'aula si apre il suo calendario giornaliero. Per ogni impegno si vedono:

- orario di inizio e di fine
- tipo di attività (lezione, esame, ecc.) e nome dell'insegnamento
- docenti coinvolti

Si può cambiare giorno con le frecce o scegliere una data dal selettore.

### Cercare un professore
Nella sezione **Ricerca Professore** si digita nome, cognome o matricola (dai 2 caratteri in su) e si sceglie il docente tra i primi 10 risultati. Si ottiene il suo programma della giornata: orario, insegnamento, tipo di attività, aula ed edificio, più gli eventuali altri docenti dello stesso impegno. Anche qui si naviga tra i giorni con le frecce o il selettore di data.

### Interfaccia
- Tema grafico in stile "Wipeout", con barra di sistema che mostra data, ora locale e fuso orario
- Pulsante ← per tornare alla pagina precedente (o al livello superiore se la pagina è aperta da link diretto)
- Pagina 404 per percorsi inesistenti

## Pagine

| Percorso | Contenuto |
| --- | --- |
| `/` | Home: scelta della facoltà o ricerca professore |
| `/facolta/:facultyId` | Edifici della facoltà |
| `/edificio/:buildingId` | Aule dell'edificio con stato libera/occupata |
| `/aula/:roomId` | Orario giornaliero dell'aula |
| `/professori` | Ricerca docente e relativo orario |

## Fonte dei dati

- **Impegni e lezioni**: API pubblica dell'Ateneo (Cineca), endpoint `Impegni/getImpegniPublic`, interrogata in tempo reale dal browser
- **Edifici, aule e docenti**: file locali in `src/data/` (`edifici` e `docenti/docenti.json`)

Gli orari mostrati dipendono da ciò che l'Ateneo pubblica: eventuali variazioni dell'ultimo minuto potrebbero non essere ancora riportate.

## Stack tecnologico

- [React](https://react.dev/) con [React Router](https://reactrouter.com/)
- [Vite](https://vite.dev/)
- [Oxlint](https://oxc.rs/docs/guide/usage/linter)
- Hosting su GitHub Pages

## Avvio in locale

Requisiti: [Node.js](https://nodejs.org/) e npm.

```bash
git clone https://github.com/gambaaaa/unibs-room-finder.git
cd unibs-room-finder
npm install
npm run dev
```

L'app sarà disponibile su `http://localhost:5173`.

```bash
npm run build     # build di produzione in dist/
npm run preview   # anteprima locale della build
npm run lint      # controllo con Oxlint
```

## Struttura del progetto

```
src/
├── App.jsx          # routing, home, facoltà, edificio, ricerca professore
├── RoomPage.jsx     # orario giornaliero di una singola aula
├── useIndietro.js   # logica del pulsante "indietro"
├── data/            # edifici, aule e docenti
├── App.css          # stili generali
└── Wipeout.css      # tema grafico
```

## Autore

Realizzato da [gambaaaa](https://github.com/gambaaaa).