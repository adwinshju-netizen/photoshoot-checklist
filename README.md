# 📸 Photoshoot Checklist

**Never forget gear or shots on a photoshoot again.**

Free, no-sign-up checklist generator for photographers — wedding, portrait,
product and reel/video shoots, with rain, night, travel and solo-shooter
extras. Tick items off on your phone, copy the list as text (WhatsApp/Notes),
or print it.

**👉 Try it now (live demo):** https://adwinshju-netizen.github.io/photoshoot-checklist/

![Landing page](screenshots/landing.png)
![Generated wedding checklist](screenshots/checklist-demo.png)

<p align="center"><img src="screenshots/mobile.png" alt="Mobile view" width="300"></p>

Built by a wedding photographer in Kerala, India — labels include Malayalam
(കല്യാണം · പോർട്രെയ്റ്റ് · പ്രോഡക്റ്റ് · റീൽ) alongside English.

## Why

Forgetting a charged battery, a formatted card, or the family group-photo list
is every photographer's nightmare. This gives you a ready, shoot-specific
checklist in seconds — before leaving, at the venue, and before you head home.

## Usage (web)

Open the [live demo](https://adwinshju-netizen.github.io/photoshoot-checklist/),
pick a shoot type, tick extras (rain / night / travel / solo), add the client
name and date, then **Generate**. Copy as text or print.

## Usage (Node)

```js
const { generate, toText } = require("./checklist.js");

const checklist = generate("wedding", ["rain", "night"]);
console.log(toText(checklist, "Anu & Rahul", "2026-12-25"));
```

Shoot types: `wedding`, `portrait`, `product`, `reel`.
Extras: `rain`, `night`, `travel`, `solo`.

## Tests

```bash
node --test tests/checklist.test.js
```

## Contributing

New shoot types and extras are welcome — add them to `checklist.js`
(`SHOOTS` / `EXTRAS`) with a test, and open a pull request.

## Licence

MIT — see [LICENSE](LICENSE).
