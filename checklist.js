// Photoshoot Checklist Generator — core logic (browser + Node)
(function (root) {
  "use strict";

  var SHOOTS = {
    wedding: {
      label: "Wedding",
      labelMl: "കല്യാണം",
      sections: {
        "Before leaving": ["Camera body (charged)", "Backup camera body", "24-70mm lens", "85mm / prime lens", "Flash + diffuser", "4x memory cards (formatted)", "4x batteries (charged)", "Charger", "Lens cleaning kit", "Shot list / timeline print"],
        "At venue": ["Rings & details flat-lay", "Bride getting ready", "Groom getting ready", "Venue wide shot", "Ceremony wide + close", "Family group photos", "Couple portraits (golden hour)", "Reception candids", "Cake cutting", "First dance / stage programme"],
        "Before leaving venue": ["Card backup to laptop/drive", "Check group photo list complete", "Couple night portrait", "Thank client, confirm delivery date"]
      }
    },
    portrait: {
      label: "Portrait",
      labelMl: "പോർട്രെയ്റ്റ്",
      sections: {
        "Before leaving": ["Camera body (charged)", "85mm / 50mm prime lens", "Reflector", "Flash + trigger", "2x memory cards", "2x batteries", "Posing reference screenshots"],
        "At location": ["Test shot: exposure & white balance", "Wide environmental portrait", "Close-up portraits", "Sitting poses", "Walking / candid shots", "Detail shots (hands, outfit)", "Golden-hour backlit shots"],
        "Before leaving venue": ["Review sharpness at 100% zoom", "Backup card", "Confirm selection/delivery process with client"]
      }
    },
    product: {
      label: "Product",
      labelMl: "പ്രോഡക്റ്റ്",
      sections: {
        "Before leaving": ["Camera body (charged)", "Macro / 50mm lens", "Tripod", "White backdrop / sweep", "Softbox or window light plan", "Props & styling items", "Cleaning cloth for products"],
        "At location": ["Hero shot on white", "45-degree angle shot", "Top-down flat lay", "Lifestyle / in-use shot", "Scale shot (hand holding)", "Detail / texture close-up", "Packaging shot"],
        "Before leaving venue": ["Check colour accuracy vs real product", "Backup card", "List of SKUs shot vs pending"]
      }
    },
    reel: {
      label: "Reel / Video",
      labelMl: "റീൽ / വീഡിയോ",
      sections: {
        "Before leaving": ["Phone/camera charged", "Gimbal or tripod", "Wireless mic (charged)", "Script / hook written", "Props & outfit ready", "Power bank"],
        "At location": ["Hook shot (first 3 seconds)", "Wide establishing shot", "Close-ups for B-roll", "Vertical 9:16 framing check", "Clean audio test (10 sec)", "End card / CTA shot"],
        "Before leaving venue": ["Watch full take once", "Backup clips to drive", "Note caption & hashtags draft"]
      }
    }
  };

  var EXTRAS = {
    rain: { label: "Rain / monsoon", items: ["Rain cover for camera", "Umbrella for couple/client", "Microfiber towels (x3)", "Plastic bags for gear", "Extra dry clothes"] },
    night: { label: "Night / low light", items: ["Fast prime lens (f/1.8)", "LED video light", "Extra flash batteries", "Tripod for long exposure"] },
    travel: { label: "Travel shoot", items: ["Passport/ID copies", "Gear list with serial numbers", "Universal adapter", "Hard case / padded backpack", "Travel insurance details"] },
    solo: { label: "Solo shooter (no assistant)", items: ["Light stand with sandbag", "Remote trigger", "Waist pouch for cards/batteries", "Pre-set group photo list order"] }
  };

  function generate(type, extras) {
    var shoot = SHOOTS[type];
    if (!shoot) throw new Error("Unknown shoot type: " + type);
    var sections = {};
    Object.keys(shoot.sections).forEach(function (name) {
      sections[name] = shoot.sections[name].slice();
    });
    (extras || []).forEach(function (key) {
      var extra = EXTRAS[key];
      if (!extra) throw new Error("Unknown extra: " + key);
      sections["Extra: " + extra.label] = extra.items.slice();
    });
    var total = Object.keys(sections).reduce(function (n, k) { return n + sections[k].length; }, 0);
    return { type: type, label: shoot.label, labelMl: shoot.labelMl, sections: sections, total: total };
  }

  function toText(checklist, clientName, date) {
    var lines = [];
    lines.push(checklist.label + " Photoshoot Checklist" + (clientName ? " — " + clientName : "") + (date ? " (" + date + ")" : ""));
    lines.push("");
    Object.keys(checklist.sections).forEach(function (name) {
      lines.push("## " + name);
      checklist.sections[name].forEach(function (item) { lines.push("[ ] " + item); });
      lines.push("");
    });
    lines.push("Total items: " + checklist.total);
    return lines.join("\n");
  }

  var api = { SHOOTS: SHOOTS, EXTRAS: EXTRAS, generate: generate, toText: toText };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.PhotoshootChecklist = api;
})(typeof window !== "undefined" ? window : globalThis);
