# Labo 21

Zorg dat je de volgende folderstructuur volgt:

```text
webtechnologie/
├─ labo-01/
│  ├─ oefening-01/
│  │  ├─ index.html
│  │  ├─ assets/
│  │  │  ├─ image-1.jpg 
│  │  │  └─ image-n.jpg 
│  │  ├─ css/
│  │  │   ├─ normalize.css
│  │  │   └─ style.css
│  │  └─ js/
│  │     └─ script.js
│  ├─ oefening-02/
│  └─ oefening-n/
├─ labo-02/
└─ labo-n/      
```

- Gebruik steeds JS modules om globale variabelen te vermijden (`<script type="module" src="./path/to/script.js"></script>`)
- Volg de [Coding Guidelines](https://webtechnologie.programmeren-ap.be/coding-guidelines)
- Hoe HTTP werkt en hoe je Postman gebruikt, zag je al in IT Essentials bij [Netwerken - HTTP als protocol](https://it-essentials.programmeren-ap.be/oefeningen/netwerken-http). Heb je die oefeningen nog niet gemaakt, doe dat dan eerst.
- Bekijk bij elke oefening eerst wat de API teruggeeft, in je browser of in Postman, voor je code schrijft.
- Controleer bij elke `fetch` of `response.ok` waar is, zoals in [API aanroepen](https://webtechnologie.programmeren-ap.be/javascript/async/apis/api-aanroepen#fetch-foutafhandeling).

## Oefening Postman

### oefening 1: authenticatie met een API key

#### Leerdoelen

* Een API key meesturen in een header.
* Herkennen wat een API terugstuurt zonder geldige key.

#### Functionele analyse

1. **API:** [**News API**](https://newsapi.org/)
2. Endpoint: `https://newsapi.org/v2/top-headlines?country=us`
3. Doel: Haal de belangrijkste nieuwsberichten op met een API key.

#### Technische analyse

1. Stuur het request eerst zonder API key. Welke statuscode en welke foutmelding krijg je?
2. Registreer je op [newsapi.org](https://newsapi.org/register) om een gratis API key te krijgen.
3. Voeg een `X-Api-Key` header toe met je API key en stuur het request opnieuw.
4. Hoeveel artikels krijg je terug, en waar in de JSON staat de titel van het eerste artikel?

## Oefeningen `fetch`

### oefening 2: Bitcoin waarde

#### Leerdoelen

* Kennismaking met de Fetch API
* Weergeven van gegevens in de DOM

#### Functionele analyse

Lees een API uit die de actuele waarde in euro geeft van 1 Bitcoin en toon deze waarde in de DOM.

#### Technische analyse

1. Gebruik de `fetch`-functie om gegevens op te halen van de API: [https://sampleapis.assimilate.be/bitcoin/current](https://sampleapis.assimilate.be/bitcoin/current).
2. Haal de actuele waarde van 1 Bitcoin (`bpi.EUR.rate_float`) uit het responsobject.
3. Toon deze waarde in de DOM.

#### Voorbeeldinteractie

![voorbeeldinteractie](./async-apis-oef1.png)

### oefening 3: Unix timestamp converter

#### Leerdoelen

* Gebruik van de Fetch API
* Een queryparameter in de URL zetten
* Werken met invoer van de gebruiker

#### Functionele analyse

Maak gebruik van een API die een UNIX-timestamp als input krijgt en onze datum/uur notatie teruggeeft. Toon de geconverteerde tijd in de DOM.

#### Technische analyse

1. Gebruik de `fetch`-functie om gegevens op te halen van de API: [https://helloacm.com/api/unix-timestamp-converter/?cached\&s=1451613802](https://helloacm.com/api/unix-timestamp-converter/?cached\&s=1451613802).
2. Laat de gebruiker een UNIX-timestamp invullen in een invoerveld.
3. Zet de ingevoerde timestamp als waarde van de queryparameter `s` in de URL.
4. Toon het geconverteerde tijdstip in de DOM.

#### Voorbeeldinteractie

![voorbeeldinteractie](./async-apis-oef2.png)

### oefening 4: programmeergrapjes

#### Leerdoelen

* Gebruik van de Fetch API
* Weergeven van gegevens in de DOM
* Interactie met de gebruiker

#### Functionele analyse

Toon programmeergrapjes aan de gebruiker en laat ze kiezen of ze meer grapjes willen zien.

#### Technische analyse

1. Gebruik de `fetch`-functie om gegevens op te halen van de API: [https://v2.jokeapi.dev/joke/Programming?type=twopart](https://v2.jokeapi.dev/joke/Programming?type=twopart).
2. Toon de setup en delivery van het grapje in de DOM.
3. Voorzie een knop waarmee de gebruiker een nieuw grapje laadt.

#### Voorbeeldinteractie

![voorbeeldinteractie](./async-apis-oef3.png)

### oefening 5: universiteitenzoeker

#### Leerdoelen

* Werken met objecten en JSON-gegevens
* Gebruik van de Fetch API in een frontend-omgeving
* Dynamisch bijwerken van de DOM

#### Functionele analyse

Laat de gebruiker een land kiezen uit een lijst van landen. Op basis van de keuze toon je de hogescholen/universiteiten uit dat land in de website. De gebruiker kan doorgaan met het selecteren van landen zolang hij of zij dat wenst.

#### Technische analyse

1. Maak een HTML-pagina met een dropdown voor het kiezen van een land, een knop om universiteiten op te halen, en een lijst om de resultaten weer te geven.
2. Gebruik de `fetch`-functie om gegevens op te halen van de API: [http://universities.hipolabs.com/search?country=Netherlands](http://universities.hipolabs.com/search?country=Netherlands).
3. Haal het geselecteerde land op uit de dropdown.
4. Toon de universiteiten uit het geselecteerde land in de lijst op de website.
5. Maak de lijst leeg voor je de resultaten van een nieuw land toont.

> **Opgelet:** deze API werkt enkel via `http`, niet via `https`. Open je pagina daarom met Live Server (`http://127.0.0.1:5500`). Een pagina die via `https` geladen is, mag deze API niet aanspreken.

#### Voorbeeldinteractie

![voorbeeldinteractie](./async-apis-oef4.png)

### oefening 6: een bericht versturen

#### Leerdoelen

* Een `POST`-request versturen met `fetch`
* Een JavaScript-object omzetten naar JSON met `JSON.stringify()`
* Gegevens uit een formulier gebruiken

#### Functionele analyse

De gebruiker vult een titel en een tekst in en verstuurt die als nieuw bericht. Na het versturen toon je het `id` dat de server aan het bericht gaf, en de statuscode van het antwoord.

#### Technische analyse

1. Maak een formulier met een tekstveld voor de titel, een `textarea` voor de tekst en een verzendknop.
2. Luister naar het `submit`-event van het formulier en voorkom dat de pagina herlaadt.
3. Stuur met `fetch` een `POST`-request naar [https://jsonplaceholder.typicode.com/posts](https://jsonplaceholder.typicode.com/posts), met als body een object met `title`, `body` en `userId: 1`.
4. Geef de header `Content-Type: application/json` mee.
5. Toon het `id` en de statuscode uit het antwoord in de DOM, bijvoorbeeld: `Bericht 101 aangemaakt (status 201)`.

> JSONPlaceholder is een testserver: hij antwoordt alsof je bericht is opgeslagen, maar bewaart niets. Je krijgt dus altijd `id` 101 terug.

### oefening 7: cocktails

#### Leerdoelen

* Werken met objecten
* Dot notatie gebruiken
* Gebruik/uitlezen van JSON
* Schrijven van functies
* Gebruik maken van async/await

#### Functionele analyse

Probeer nu met de opgedane kennis uit de voorgaande oefeningen zelf een cocktail lookup service te scripten. Baseer je hiervoor op onderstaande voorbeeldinteractie.

#### Technische analyse

Je maakt hiervoor gebruik van de volgende API-URL:

```text
https://www.thecocktaildb.com/api/json/v1/1/search.php?s=kiwi
```

Bovenstaande URL zoekt naar alle cocktails met kiwi in de naam. Vind de API geen enkele cocktail, dan is `drinks` in het antwoord `null`. Toon in dat geval een melding aan de gebruiker.

#### Voorbeeldinteractie

![voorbeeldinteractie](./async-apis-oef5.png)
