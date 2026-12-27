<div align="center">

<img src="./src/img/owly-logo-web.png" alt="Logo di Owly Books" width="72" />

# Owly Books

**Cosa ti piacerebbe leggere? Scegli una categoria e scopri la tua prossima storia.**

Ho sviluppato questa applicazione per il progetto finale del modulo **JavaScript Advanced** del Master in AI e Agenti AI per il Business di start2impact. Il cliente del progetto, Owly, è un'azienda immaginaria che affianca bambini e insegnanti nella scuola primaria.

### [🔗 Prova l'app online → owly-books-prada.netlify.app](https://owly-books-prada.netlify.app/)

</div>

---

## 📖 Owly Books

Owly Books è un'applicazione web pensata per chi ha voglia di leggere ma non ha ancora un titolo in mente. Si parte da qualcosa che incuriosisce, come gli animali, lo spazio o le avventure, e si esplorano i libri disponibili nel catalogo di [Open Library](https://openlibrary.org/).

Prova a scrivere `fantasy` nella barra di ricerca oppure scegli una delle categorie suggerite. Per ogni libro vedrai **titolo e autori**. Se un titolo ti incuriosisce, cliccaci sopra per leggere la **descrizione** senza perdere il punto a cui eri arrivato nell'elenco.

I risultati vengono caricati **12 alla volta**. Con il pulsante **Load more books** puoi continuare a esplorare la stessa categoria.

## ✨ Funzionalità

- 🔎 **Ricerca per categoria** con gestione automatica di maiuscole e spazi.
- 🪄 **Cinque categorie suggerite** per iniziare con un clic — _Fantasy_, _History_, _Adventure_, _Animals_ e _Space_.
- 📚 **Scheda del libro** con la descrizione completa, quando disponibile.
- ⏭️ **Caricamento progressivo** dei risultati, mantenendo visibili i libri già trovati.
- ⚡ **Cache in memoria** per riutilizzare le pagine già consultate durante la navigazione.
- 🌗 **Tema chiaro e scuro** con preferenza salvata in `localStorage`.
- 💡 **Guida rapida** accessibile dal pulsante _How it works_.
- ⏳ **Messaggi di stato** durante il caricamento, in caso di errore o quando la ricerca non restituisce risultati.
- 📱 **Layout responsive** per desktop e dispositivi mobili.

> **Nota sulle descrizioni**  
> Open Library può restituire la descrizione come testo o come oggetto con una proprietà `value`. Owly Books gestisce entrambi i formati. Se la descrizione manca, nella scheda compare _No description available for this book._

## 🛠️ Tecnologie utilizzate

| Ambito                     | Strumento                                                 |
| -------------------------- | --------------------------------------------------------- |
| Interfaccia                | HTML5 e CSS3                                              |
| Linguaggio                 | JavaScript ES6+ con moduli ES nativi                      |
| Server di sviluppo e build | [Vite](https://vite.dev/)                                 |
| Richieste HTTP             | [Axios](https://axios-http.com/)                          |
| Test automatici            | [Vitest](https://vitest.dev/)                             |
| Gestione delle dipendenze  | [npm](https://www.npmjs.com/)                             |
| Versionamento              | Git e [GitHub](https://github.com/dennisdoc95/owly-books) |
| Hosting                    | [Netlify](https://www.netlify.com/)                       |
| Formattazione del codice   | [Prettier](https://prettier.io/)                          |
| Analisi statica del codice | [ESLint](https://eslint.org/)                             |

## 🧩 Architettura e design pattern

Ho organizzato il progetto seguendo un'architettura ispirata al pattern **Model-View-Controller (MVC)**. L'obiettivo era separare le chiamate a Open Library dalla gestione dell'interfaccia, così da poter testare il recupero dei dati anche senza un browser.

### 1. Gestione dei dati — `bookService.js` e `utils.js`

Il servizio usa **Axios** per cercare i libri e recuperare i dettagli delle opere. Salva ogni pagina dei risultati in una `Map` usando come chiave la combinazione di categoria, limite e posizione iniziale. In questo modo può riutilizzare la prima pagina di _Fantasy_ e richiedere la seconda solo quando serve.

Le funzioni di utilità preparano i dati per la ricerca e la visualizzazione. Per esempio, `normalizeCategory` trasforma `Science Fiction` in `science_fiction`.

### 2. Vista — `bookView.js`

La vista raccoglie le azioni dell'utente e aggiorna il **DOM**. Mostra le schede dei libri, apre la finestra con la descrizione e aggiorna i messaggi di caricamento e di errore.

### 3. Controller — `bookController.js`

Il controller coordina la ricerca e tiene traccia della categoria corrente e dei risultati già caricati. Quando si seleziona un titolo, usa la `key` del libro per richiedere i dettagli e passa la descrizione alla vista.

```mermaid
sequenceDiagram
    actor L as Lettore
    participant V as Vista
    participant C as Controller
    participant S as Servizio
    participant API as Open Library
    L->>V: Seleziona un titolo
    V->>C: Comunica il libro scelto
    C->>V: Apre la finestra di dettaglio
    C->>S: Richiede l'opera tramite la key
    S->>API: GET /works/{id}.json
    API-->>S: Dati dell'opera
    S-->>C: Dettagli del libro
    C->>V: Mostra la descrizione
```

## 📂 Struttura del progetto

| Percorso                                               | Contenuto                                                                                |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| [index.html](./index.html)                             | Pagina principale, ricerca e finestre di dialogo                                         |
| [public/](./public/)                                   | Favicon                                                                                  |
| [src/css/style.css](./src/css/style.css)               | Stili, temi e layout responsive                                                          |
| [src/img/](./src/img/)                                 | Logo e illustrazione del gufetto                                                         |
| [src/js/main.js](./src/js/main.js)                     | Avvio dell'applicazione                                                                  |
| [src/js/bookController.js](./src/js/bookController.js) | Ricerca, paginazione e selezione dei libri                                               |
| [src/js/bookService.js](./src/js/bookService.js)       | Richieste API e cache                                                                    |
| [src/js/bookView.js](./src/js/bookView.js)             | Eventi e aggiornamento dell'interfaccia                                                  |
| [src/js/utils.js](./src/js/utils.js)                   | Normalizzazione delle categorie, formattazione degli autori e gestione delle descrizioni |
| [src/js/theme.js](./src/js/theme.js)                   | Selezione e salvataggio del tema                                                         |
| [src/js/help.js](./src/js/help.js)                     | Guida _How it works_                                                                     |
| [tests/](./tests/)                                     | Test automatici con Vitest                                                               |
| [package.json](./package.json)                         | Script e dipendenze                                                                      |
| [src/js/config.js](./src/js/config.js)                 | Costanti di configurazione condivise                                                     |
| [eslint.config.js](./eslint.config.js)                 | Configurazione delle regole di ESLint                                                    |
| [.prettierrc](./.prettierrc)                           | Regole di formattazione del codice                                                       |
| [.prettierignore](./.prettierignore)                   | File e cartelle esclusi dalla formattazione                                              |

## 🚀 Avvio in locale

Per iniziare servono [Git](https://git-scm.com/), una versione LTS recente di [Node.js](https://nodejs.org/) e npm.

```bash
# 1. Clona il repository ed entra nella cartella
git clone https://github.com/dennisdoc95/owly-books.git
cd owly-books

# 2. Installa le dipendenze
npm ci

# 3. Avvia il server di sviluppo
npm run dev
```

Apri nel browser l'indirizzo indicato da Vite nel terminale, di solito [http://localhost:5173](http://localhost:5173).

Per provare la versione di produzione, apri un secondo terminale nella cartella del progetto.

```bash
npm run build    # Genera la cartella dist
npm run preview  # Avvia l'anteprima locale della build
```

## 🧪 Test

Il progetto utilizza **Vitest** per verificare il corretto funzionamento delle principali logiche applicative, con particolare attenzione alla gestione dei dati, alle richieste asincrone e alla paginazione.

Le dipendenze esterne vengono simulate tramite mock, permettendo di eseguire i test in modo indipendente dalla disponibilità delle API di Open Library.

| File                                                     |   Test | Funzionalità verificate                                                                            |
| -------------------------------------------------------- | -----: | -------------------------------------------------------------------------------------------------- |
| [utils.test.js](./tests/utils.test.js)                   |     15 | Normalizzazione delle categorie, gestione delle descrizioni e formattazione degli autori           |
| [bookService.test.js](./tests/bookService.test.js)       |      7 | Richieste API, gestione degli errori, paginazione e caching                                        |
| [bookController.test.js](./tests/bookController.test.js) |      3 | Gestione delle risposte asincrone in ritardo, recupero dagli errori di caricamento e ultima pagina |
| **Totale**                                               | **25** |                                                                                                    |

```bash
npm test -- --run  # Esegue tutti i test una volta
npm test           # Avvia i test in modalità watch
```

> **Suite attuale — 25 test automatici distribuiti su 3 file.**

## 🧹 Qualità del codice

Il progetto utilizza **ESLint** e **Prettier** per mantenere il codice uniforme, leggibile e manutenibile.

- **ESLint** analizza il codice JavaScript per individuare potenziali errori, variabili inutilizzate e violazioni delle regole configurate.
- **Prettier** automatizza la formattazione dei file, garantendo uno stile coerente in tutto il progetto.

### Comandi disponibili

```bash
npm run lint          # Analizza il codice con ESLint
npm run lint:fix      # Corregge automaticamente le violazioni risolvibili
npm run format        # Formatta i file con Prettier
npm run format:check  # Verifica la formattazione senza modificare i file
```

## 🌐 Deploy su Netlify

Il progetto è collegato a GitHub. Ogni push sul branch `main` avvia una nuova build su Netlify.

- **Comando di build** — `npm run build`
- **Cartella pubblicata** — `dist`
- **Sito online** — [owly-books-prada.netlify.app](https://owly-books-prada.netlify.app/)

## 🔌 API utilizzate

Owly Books utilizza due endpoint delle [API pubbliche di Open Library](https://openlibrary.org/developers/api). Per avviare il progetto non servono chiavi API.

| Operazione                                     | Esempio di richiesta                                                                                            |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Ricerca dei primi 12 libri di _Fantasy_        | [`/subjects/fantasy.json?limit=12&offset=0`](https://openlibrary.org/subjects/fantasy.json?limit=12&offset=0)   |
| Caricamento dei 12 libri successivi            | [`/subjects/fantasy.json?limit=12&offset=12`](https://openlibrary.org/subjects/fantasy.json?limit=12&offset=12) |
| Dettagli di _Alice's Adventures in Wonderland_ | [`/works/OL138052W.json`](https://openlibrary.org/works/OL138052W.json)                                         |

La prima risposta contiene l'elenco delle opere in `works` e il totale in `work_count`. Ogni opera ha una `key` che permette di recuperare la descrizione solo quando il lettore apre la scheda.

## 👤 Autore

Progetto sviluppato da **Dennis Prada** per il modulo **JavaScript Advanced** del Master in AI e Agenti AI per il Business di **start2impact**.

[GitHub](https://github.com/dennisdoc95) · [Portfolio](https://dennisprada.com/)
