// Generated from the approved design (henna-night kosha). Edit the drawing here; labels and links come from the shop layout.
// Ids are prefixed "k-" so they never clash with other SVGs on the page. `%%fA.roses%%` marks generated flowers (see kosha-flowers.ts).

import type { KoshaSlot } from "@/lib/content";

export type KoshaLayer =
  | { kind: "static"; svg: string }
  | { kind: "piece"; slot: KoshaSlot; cls: "sl" | "sr" | "st" | "sb" | "fa"; delay: number; filter: string | null; svg: string; label: { x: number; y: number; w: number } | null };

export const KOSHA_DEFS = "<linearGradient id=\"k-wall\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFFFFF\"></stop><stop offset=\"1\" stop-color=\"#F1EAF5\"></stop></linearGradient>\n<linearGradient id=\"k-shade\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#3E2E4A\" stop-opacity=\"0.16\"></stop><stop offset=\"0.25\" stop-color=\"#3E2E4A\" stop-opacity=\"0\"></stop><stop offset=\"0.8\" stop-color=\"#3E2E4A\" stop-opacity=\"0\"></stop><stop offset=\"1\" stop-color=\"#3E2E4A\" stop-opacity=\"0.2\"></stop></linearGradient>\n<linearGradient id=\"k-fold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#4E0A16\"></stop><stop offset=\"0.3\" stop-color=\"#B3283D\"></stop><stop offset=\"0.45\" stop-color=\"#D24A5E\"></stop><stop offset=\"0.65\" stop-color=\"#8A1426\"></stop><stop offset=\"1\" stop-color=\"#40070F\"></stop></linearGradient>\n<pattern id=\"k-velvet\" width=\"26\" height=\"40\" patternUnits=\"userSpaceOnUse\"><rect width=\"26\" height=\"40\" fill=\"url(#k-fold)\"></rect></pattern>\n<radialGradient id=\"k-glow\"><stop offset=\"0\" stop-color=\"#FFE3A8\" stop-opacity=\"0.85\"></stop><stop offset=\"1\" stop-color=\"#FFE3A8\" stop-opacity=\"0\"></stop></radialGradient>\n<radialGradient id=\"k-brass\" cx=\"0.35\" cy=\"0.3\"><stop offset=\"0\" stop-color=\"#F6D894\"></stop><stop offset=\"0.6\" stop-color=\"#C98F3A\"></stop><stop offset=\"1\" stop-color=\"#7E5219\"></stop></radialGradient>\n<linearGradient id=\"k-plinth\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#E6DFEA\"></stop><stop offset=\"0.4\" stop-color=\"#FFFFFF\"></stop><stop offset=\"1\" stop-color=\"#D8CFDE\"></stop></linearGradient>\n<filter id=\"k-soft\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#2E0E16\" flood-opacity=\"0.32\"></feDropShadow></filter>\n<filter id=\"k-noise\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.85\" numOctaves=\"2\" seed=\"4\"></feTurbulence><feColorMatrix type=\"saturate\" values=\"0\"></feColorMatrix></filter>\n<filter id=\"k-blur8\"><feGaussianBlur stdDeviation=\"8\"></feGaussianBlur></filter>\n<radialGradient id=\"k-vign\" cx=\"0.5\" cy=\"0.45\" r=\"0.7\"><stop offset=\"0\" stop-color=\"#FFF8F0\" stop-opacity=\"0.9\"></stop><stop offset=\"1\" stop-color=\"#E9DCE6\" stop-opacity=\"0\"></stop></radialGradient>\n<linearGradient id=\"k-floor\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#E6D8DC\"></stop><stop offset=\"1\" stop-color=\"#F4ECEE\"></stop></linearGradient>\n<linearGradient id=\"k-wax\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#E9DFD2\"></stop><stop offset=\"0.35\" stop-color=\"#FFFDF8\"></stop><stop offset=\"1\" stop-color=\"#D9CDBE\"></stop></linearGradient>\n<radialGradient id=\"k-flame\" cx=\"0.5\" cy=\"0.7\" r=\"0.6\"><stop offset=\"0\" stop-color=\"#FFFFFF\"></stop><stop offset=\"0.35\" stop-color=\"#FFE7A0\"></stop><stop offset=\"0.75\" stop-color=\"#F59A3C\"></stop><stop offset=\"1\" stop-color=\"#F59A3C\" stop-opacity=\"0\"></stop></radialGradient>\n<linearGradient id=\"k-benchG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFFFFF\"></stop><stop offset=\"1\" stop-color=\"#E8E0E6\"></stop></linearGradient>\n<radialGradient id=\"k-cush\" cx=\"0.4\" cy=\"0.35\" r=\"0.75\"><stop offset=\"0\" stop-color=\"#FFFFFF\" stop-opacity=\"0.22\"></stop><stop offset=\"0.6\" stop-color=\"#000000\" stop-opacity=\"0\"></stop><stop offset=\"1\" stop-color=\"#2E0E16\" stop-opacity=\"0.45\"></stop></radialGradient>\n<linearGradient id=\"k-fez\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#6E0C1C\"></stop><stop offset=\"0.4\" stop-color=\"#C21F36\"></stop><stop offset=\"1\" stop-color=\"#5E0916\"></stop></linearGradient>\n<linearGradient id=\"k-clay\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#8E5634\"></stop><stop offset=\"0.4\" stop-color=\"#D49A6C\"></stop><stop offset=\"1\" stop-color=\"#7A4528\"></stop></linearGradient>\n<radialGradient id=\"k-rg0\" cx=\"0.4\" cy=\"0.35\"><stop offset=\"0\" stop-color=\"#FFFFFF\"></stop><stop offset=\"1\" stop-color=\"#E6DCD6\"></stop></radialGradient>\n<radialGradient id=\"k-rg1\" cx=\"0.4\" cy=\"0.35\"><stop offset=\"0\" stop-color=\"#FBE3EA\"></stop><stop offset=\"1\" stop-color=\"#D99AAF\"></stop></radialGradient>\n<radialGradient id=\"k-rg2\" cx=\"0.4\" cy=\"0.35\"><stop offset=\"0\" stop-color=\"#E05A6E\"></stop><stop offset=\"1\" stop-color=\"#8A1023\"></stop></radialGradient>\n<radialGradient id=\"k-rg3\" cx=\"0.4\" cy=\"0.35\"><stop offset=\"0\" stop-color=\"#C64256\"></stop><stop offset=\"1\" stop-color=\"#6E0A1B\"></stop></radialGradient>\n<radialGradient id=\"k-rg4\" cx=\"0.4\" cy=\"0.35\"><stop offset=\"0\" stop-color=\"#E3D2EE\"></stop><stop offset=\"1\" stop-color=\"#9F7DBA\"></stop></radialGradient>\n<pattern id=\"k-tz\" width=\"40\" height=\"40\" patternUnits=\"userSpaceOnUse\">\n<rect width=\"40\" height=\"40\" fill=\"#F7EEE6\"></rect>\n<rect x=\"11\" y=\"11\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"#A3172C\" stroke-width=\"2.2\"></rect>\n<rect x=\"11\" y=\"11\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"#A3172C\" stroke-width=\"2.2\" transform=\"rotate(45 20 20)\"></rect>\n<path d=\"M20 15 L25 20 L20 25 L15 20 Z\" fill=\"#6E4A8A\"></path>\n<path d=\"M0 0 l4 4 M4 0 l-4 4 M36 36 l4 4 M40 36 l-4 4 M36 0 l4 4 M40 0 l-4 4 M0 36 l4 4 M4 36 l-4 4\" stroke=\"#C2384D\" stroke-width=\"1.4\"></path>\n</pattern>\n<pattern id=\"k-tzd\" width=\"14\" height=\"14\" patternUnits=\"userSpaceOnUse\"><rect width=\"14\" height=\"14\" fill=\"#9E1A2E\"></rect><path d=\"M7 1 L13 7 L7 13 L1 7 Z\" fill=\"none\" stroke=\"#F6E3D8\" stroke-width=\"1.4\"></path><circle cx=\"7\" cy=\"7\" r=\"1.6\" fill=\"#E9C27A\"></circle></pattern>\n<pattern id=\"k-rug\" width=\"60\" height=\"22\" patternUnits=\"userSpaceOnUse\"><rect width=\"60\" height=\"22\" fill=\"#8E1527\"></rect><rect y=\"8\" width=\"60\" height=\"6\" fill=\"#F3E2D6\"></rect><path d=\"M0 11 l6 -3 6 3 6 -3 6 3 6 -3 6 3 6 -3 6 3 6 -3 6 3\" fill=\"none\" stroke=\"#6E4A8A\" stroke-width=\"1.5\"></path><rect y=\"0\" width=\"60\" height=\"2\" fill=\"#C9A15A\"></rect></pattern>\n<radialGradient id=\"k-coin\" cx=\"0.35\" cy=\"0.3\"><stop offset=\"0\" stop-color=\"#FFF1C2\"></stop><stop offset=\"0.55\" stop-color=\"#E2B04A\"></stop><stop offset=\"1\" stop-color=\"#8E6118\"></stop></radialGradient>\n<radialGradient id=\"k-umb\" cx=\"0.4\" cy=\"0.2\" r=\"0.9\"><stop offset=\"0\" stop-color=\"#E4566A\"></stop><stop offset=\"0.5\" stop-color=\"#B3203A\"></stop><stop offset=\"1\" stop-color=\"#5E0916\"></stop></radialGradient>\n<pattern id=\"k-pais\" width=\"22\" height=\"18\" patternUnits=\"userSpaceOnUse\"><rect width=\"22\" height=\"18\" fill=\"#7A1022\"></rect><path d=\"M6 13 q-4 -6 2 -9 q5 -1 4 4 q-1 4 -6 5 Z\" fill=\"none\" stroke=\"#D9B263\" stroke-width=\"1\"></path><path d=\"M16 6 q4 5 -1 8 q-4 1 -3 -3 q1 -3 4 -5 Z\" fill=\"#B3283D\" stroke=\"#E9C27A\" stroke-width=\"0.7\"></path><circle cx=\"18\" cy=\"15\" r=\"1\" fill=\"#E9C27A\"></circle></pattern>";

export const FLOWER_TEMPLATES: Record<string, string> = {
  "fHoop.plumes": "<ellipse cx=\"{{x}}\" cy=\"{{y}}\" rx=\"7\" ry=\"30\" fill=\"#E8DCC6\" transform=\"rotate({{a}} {{x}} {{y}})\"></ellipse>",
  "fHoop.leaves": "<ellipse cx=\"{{x}}\" cy=\"{{y}}\" rx=\"13\" ry=\"5\" fill=\"{{c}}\" stroke=\"#3F5A3D\" stroke-width=\"0.8\" transform=\"rotate({{a}} {{x}} {{y}})\"></ellipse>",
  "fHoop.roses": "<g><circle cx=\"{{x}}\" cy=\"{{y}}\" r=\"{{r}}\" fill=\"{{c}}\"></circle><path d=\"{{o}}\" fill=\"none\" stroke=\"{{s}}\" stroke-width=\"1\" opacity=\"0.7\"></path><path d=\"{{d}}\" fill=\"none\" stroke=\"{{s}}\" stroke-width=\"1.3\"></path><circle cx=\"{{x}}\" cy=\"{{y}}\" r=\"{{ic}}\" fill=\"{{s}}\" opacity=\"0.3\"></circle></g>",
  "fA.plumes": "<ellipse cx=\"{{x}}\" cy=\"{{y}}\" rx=\"9\" ry=\"42\" fill=\"#E8DCC6\" transform=\"rotate({{a}} {{x}} {{y}})\"></ellipse>",
  "fA.leaves": "<ellipse cx=\"{{x}}\" cy=\"{{y}}\" rx=\"18\" ry=\"7\" fill=\"{{c}}\" stroke=\"#3F5A3D\" stroke-width=\"0.8\" transform=\"rotate({{a}} {{x}} {{y}})\"></ellipse>",
  "fA.dots": "<circle cx=\"{{x}}\" cy=\"{{y}}\" r=\"{{r}}\" fill=\"#FFFFFF\" stroke=\"#D8CCC4\" stroke-width=\"0.6\"></circle>",
  "fA.roses": "<g><circle cx=\"{{x}}\" cy=\"{{y}}\" r=\"{{r}}\" fill=\"{{c}}\"></circle><path d=\"{{o}}\" fill=\"none\" stroke=\"{{s}}\" stroke-width=\"1\" opacity=\"0.7\"></path><path d=\"{{d}}\" fill=\"none\" stroke=\"{{s}}\" stroke-width=\"1.4\"></path><circle cx=\"{{x}}\" cy=\"{{y}}\" r=\"{{ic}}\" fill=\"{{s}}\" opacity=\"0.3\"></circle></g>",
  "fB.plumes": "<ellipse cx=\"{{x}}\" cy=\"{{y}}\" rx=\"8\" ry=\"38\" fill=\"#E8DCC6\" transform=\"rotate({{a}} {{x}} {{y}})\"></ellipse>",
  "fB.leaves": "<ellipse cx=\"{{x}}\" cy=\"{{y}}\" rx=\"18\" ry=\"7\" fill=\"{{c}}\" stroke=\"#3F5A3D\" stroke-width=\"0.8\" transform=\"rotate({{a}} {{x}} {{y}})\"></ellipse>",
  "fB.dots": "<circle cx=\"{{x}}\" cy=\"{{y}}\" r=\"{{r}}\" fill=\"#FFFFFF\" stroke=\"#D8CCC4\" stroke-width=\"0.6\"></circle>",
  "fB.roses": "<g><circle cx=\"{{x}}\" cy=\"{{y}}\" r=\"{{r}}\" fill=\"{{c}}\"></circle><path d=\"{{o}}\" fill=\"none\" stroke=\"{{s}}\" stroke-width=\"1\" opacity=\"0.7\"></path><path d=\"{{d}}\" fill=\"none\" stroke=\"{{s}}\" stroke-width=\"1.4\"></path><circle cx=\"{{x}}\" cy=\"{{y}}\" r=\"{{ic}}\" fill=\"{{s}}\" opacity=\"0.3\"></circle></g>",
  "fC.leaves": "<ellipse cx=\"{{x}}\" cy=\"{{y}}\" rx=\"16\" ry=\"6\" fill=\"{{c}}\" stroke=\"#3F5A3D\" stroke-width=\"0.8\" transform=\"rotate({{a}} {{x}} {{y}})\"></ellipse>",
  "fC.roses": "<g><circle cx=\"{{x}}\" cy=\"{{y}}\" r=\"{{r}}\" fill=\"{{c}}\"></circle><path d=\"{{o}}\" fill=\"none\" stroke=\"{{s}}\" stroke-width=\"1\" opacity=\"0.7\"></path><path d=\"{{d}}\" fill=\"none\" stroke=\"{{s}}\" stroke-width=\"1.3\"></path><circle cx=\"{{x}}\" cy=\"{{y}}\" r=\"{{ic}}\" fill=\"{{s}}\" opacity=\"0.3\"></circle></g>"
};

export const KOSHA_LAYERS: KoshaLayer[] = [
  {
    "kind": "static",
    "svg": "<rect width=\"1260\" height=\"720\" fill=\"url(#k-wall)\"></rect>\n<rect width=\"1260\" height=\"720\" fill=\"url(#k-vign)\"></rect>\n<rect y=\"604\" width=\"1260\" height=\"116\" fill=\"url(#k-floor)\"></rect>\n<g fill=\"#2E0E16\" opacity=\"0.22\" filter=\"url(#k-blur8)\"><ellipse cx=\"630\" cy=\"612\" rx=\"360\" ry=\"14\"></ellipse><ellipse cx=\"630\" cy=\"606\" rx=\"120\" ry=\"10\"></ellipse><ellipse cx=\"892\" cy=\"606\" rx=\"96\" ry=\"8\"></ellipse><ellipse cx=\"362\" cy=\"606\" rx=\"84\" ry=\"8\"></ellipse><ellipse cx=\"505\" cy=\"706\" rx=\"66\" ry=\"9\"></ellipse><ellipse cx=\"1070\" cy=\"690\" rx=\"92\" ry=\"10\"></ellipse><ellipse cx=\"242\" cy=\"608\" rx=\"50\" ry=\"8\"></ellipse><ellipse cx=\"1018\" cy=\"608\" rx=\"50\" ry=\"8\"></ellipse></g>\n<path d=\"M0 604 H1260\" stroke=\"#DCD0E4\" stroke-width=\"2\"></path>"
  },
  {
    "kind": "piece",
    "slot": "backdrop",
    "cls": "fa",
    "delay": 0,
    "filter": null,
    "svg": "<g>\n<path d=\"M300 606 V300 A100 100 0 0 1 500 300 V606 Z\" fill=\"url(#k-tz)\"></path>\n<path d=\"M520 606 V230 A110 110 0 0 1 740 230 V606 Z\" fill=\"url(#k-tz)\"></path>\n<path d=\"M760 606 V300 A100 100 0 0 1 960 300 V606 Z\" fill=\"url(#k-tz)\"></path>\n<path d=\"M300 606 V300 A100 100 0 0 1 500 300 V606 Z M520 606 V230 A110 110 0 0 1 740 230 V606 Z M760 606 V300 A100 100 0 0 1 960 300 V606 Z\" fill=\"url(#k-shade)\"></path>\n<path d=\"M300 606 V300 A100 100 0 0 1 500 300 V606 M520 606 V230 A110 110 0 0 1 740 230 V606 M760 606 V300 A100 100 0 0 1 960 300 V606\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"12\"></path>\n<path d=\"M306 606 V300 A94 94 0 0 1 494 300 V606 M526 606 V230 A104 104 0 0 1 734 230 V606 M766 606 V300 A94 94 0 0 1 954 300 V606\" fill=\"none\" stroke=\"#C9A15A\" stroke-width=\"2\"></path>\n<path d=\"M308 330 H492 M308 344 H492 M768 330 H952 M768 344 H952 M528 270 H732 M528 284 H732\" stroke=\"#A3172C\" stroke-width=\"3\" opacity=\"0.55\"></path>\n<path d=\"M300 606 V300 A100 100 0 0 1 500 300 V606 Z M520 606 V230 A110 110 0 0 1 740 230 V606 Z M760 606 V300 A100 100 0 0 1 960 300 V606 Z\" fill=\"#000\" filter=\"url(#k-noise)\" opacity=\"0.10\" style=\"mix-blend-mode: multiply;\"></path>\n</g>",
    "label": {
      "x": 790.0,
      "y": 330.0,
      "w": 140.0
    }
  },
  {
    "kind": "piece",
    "slot": "sign",
    "cls": "st",
    "delay": 0.5,
    "filter": null,
    "svg": "<path d=\"M630 118 V236\" stroke=\"#C9A15A\" stroke-width=\"1.6\"></path>\n<circle cx=\"630\" cy=\"300\" r=\"64\" fill=\"#FFFDF8\" opacity=\"0.94\" filter=\"url(#k-soft)\"></circle>\n<circle cx=\"630\" cy=\"300\" r=\"64\" fill=\"none\" stroke=\"#C9A15A\" stroke-width=\"5\"></circle>\n<circle cx=\"630\" cy=\"300\" r=\"55\" fill=\"none\" stroke=\"#A3172C\" stroke-width=\"1\" stroke-dasharray=\"3 3\"></circle>\n<text x=\"630\" y=\"290\" text-anchor=\"middle\" style=\"font-family: var(--font-aref-ruqaa), serif\" font-size=\"24\" fill=\"#A3172C\">في بيتنا</text>\n<text x=\"630\" y=\"326\" text-anchor=\"middle\" style=\"font-family: var(--font-aref-ruqaa), serif\" font-size=\"32\" font-weight=\"700\" fill=\"#6E4A8A\">عرس</text>\n%%fHoop.plumes%%\n%%fHoop.leaves%%\n%%fHoop.roses%%",
    "label": {
      "x": 580.0,
      "y": 384.0,
      "w": 100.0
    }
  },
  {
    "kind": "piece",
    "slot": "drapes",
    "cls": "sl",
    "delay": 0.25,
    "filter": null,
    "svg": "<path d=\"M190 120 Q290 110 330 210 Q300 330 304 470 Q300 560 296 606 L180 616 Q200 470 196 330 Q200 220 190 120 Z\" fill=\"url(#k-velvet)\" filter=\"url(#k-soft)\"></path>\n<path d=\"M180 616 Q238 600 296 606 Q320 640 270 650 Q200 652 170 640 Z\" fill=\"#6B0F1F\"></path>\n<path d=\"M196 430 Q250 446 304 432\" fill=\"none\" stroke=\"#C9A15A\" stroke-width=\"7\" stroke-linecap=\"round\"></path>",
    "label": {
      "x": 96.0,
      "y": 300.0,
      "w": 168.0
    }
  },
  {
    "kind": "piece",
    "slot": "drapes",
    "cls": "sr",
    "delay": 0.25,
    "filter": null,
    "svg": "<path d=\"M1070 120 Q970 110 930 210 Q960 330 956 470 Q960 560 964 606 L1080 616 Q1060 470 1064 330 Q1060 220 1070 120 Z\" fill=\"url(#k-velvet)\" filter=\"url(#k-soft)\"></path>\n<path d=\"M1080 616 Q1022 600 964 606 Q940 640 990 650 Q1060 652 1090 640 Z\" fill=\"#6B0F1F\"></path>\n<path d=\"M1064 430 Q1010 446 956 432\" fill=\"none\" stroke=\"#C9A15A\" stroke-width=\"7\" stroke-linecap=\"round\"></path>",
    "label": null
  },
  {
    "kind": "piece",
    "slot": "roses",
    "cls": "st",
    "delay": 0.4,
    "filter": "url(#k-k-soft)",
    "svg": "%%fA.plumes%%\n%%fA.leaves%%\n%%fA.dots%%\n%%fA.roses%%",
    "label": {
      "x": 312.0,
      "y": 128.0,
      "w": 104.0
    }
  },
  {
    "kind": "piece",
    "slot": "candles",
    "cls": "sl",
    "delay": 0.6,
    "filter": null,
    "svg": "<circle cx=\"240\" cy=\"420\" r=\"70\" fill=\"url(#k-glow)\"></circle>\n<rect x=\"205\" y=\"500\" width=\"74\" height=\"106\" fill=\"url(#k-plinth)\" filter=\"url(#k-soft)\"></rect>\n<ellipse cx=\"242\" cy=\"500\" rx=\"37\" ry=\"7\" fill=\"#FFFFFF\"></ellipse>\n<rect x=\"214\" y=\"420\" width=\"18\" height=\"80\" rx=\"3\" fill=\"url(#k-wax)\"></rect><rect x=\"236\" y=\"400\" width=\"18\" height=\"100\" rx=\"3\" fill=\"url(#k-wax)\"></rect><rect x=\"258\" y=\"440\" width=\"16\" height=\"60\" rx=\"3\" fill=\"url(#k-wax)\"></rect>\n<g fill=\"url(#k-flame)\"><ellipse cx=\"223\" cy=\"410\" rx=\"6\" ry=\"13\"></ellipse><ellipse cx=\"245\" cy=\"390\" rx=\"6\" ry=\"13\"></ellipse><ellipse cx=\"266\" cy=\"430\" rx=\"6\" ry=\"13\"></ellipse></g>\n<rect x=\"236\" y=\"450\" width=\"18\" height=\"16\" fill=\"url(#k-tzd)\"></rect>",
    "label": {
      "x": 194.0,
      "y": 544.0,
      "w": 96.0
    }
  },
  {
    "kind": "piece",
    "slot": "candles",
    "cls": "sr",
    "delay": 0.6,
    "filter": null,
    "svg": "<circle cx=\"1020\" cy=\"420\" r=\"70\" fill=\"url(#k-glow)\"></circle>\n<rect x=\"981\" y=\"500\" width=\"74\" height=\"106\" fill=\"url(#k-plinth)\" filter=\"url(#k-soft)\"></rect>\n<ellipse cx=\"1018\" cy=\"500\" rx=\"37\" ry=\"7\" fill=\"#FFFFFF\"></ellipse>\n<rect x=\"988\" y=\"440\" width=\"16\" height=\"60\" rx=\"3\" fill=\"url(#k-wax)\"></rect><rect x=\"1006\" y=\"400\" width=\"18\" height=\"100\" rx=\"3\" fill=\"url(#k-wax)\"></rect><rect x=\"1028\" y=\"420\" width=\"18\" height=\"80\" rx=\"3\" fill=\"url(#k-wax)\"></rect>\n<g fill=\"url(#k-flame)\"><ellipse cx=\"996\" cy=\"430\" rx=\"6\" ry=\"13\"></ellipse><ellipse cx=\"1015\" cy=\"390\" rx=\"6\" ry=\"13\"></ellipse><ellipse cx=\"1037\" cy=\"410\" rx=\"6\" ry=\"13\"></ellipse></g>\n<rect x=\"1006\" y=\"450\" width=\"18\" height=\"16\" fill=\"url(#k-tzd)\"></rect>",
    "label": null
  },
  {
    "kind": "static",
    "svg": "<path d=\"M380 612 L880 612 L960 716 L300 716 Z\" fill=\"url(#k-rug)\"></path>\n<path d=\"M380 612 L880 612 L960 716 L300 716 Z\" fill=\"#000\" filter=\"url(#k-noise)\" opacity=\"0.12\" style=\"mix-blend-mode: multiply;\"></path>"
  },
  {
    "kind": "piece",
    "slot": "cushions",
    "cls": "sb",
    "delay": 0.75,
    "filter": null,
    "svg": "<path d=\"M536 476 Q630 436 724 476 L724 524 L536 524 Z\" fill=\"url(#k-benchG)\" filter=\"url(#k-soft)\" stroke=\"#DCD0E4\" stroke-width=\"2\"></path>\n<path d=\"M524 470 q-14 26 4 56 M736 470 q14 26 -4 56\" fill=\"none\" stroke=\"#C9A15A\" stroke-width=\"4\" stroke-linecap=\"round\"></path>\n<rect x=\"516\" y=\"520\" width=\"228\" height=\"34\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#DCD0E4\" stroke-width=\"2\"></rect>\n<rect x=\"516\" y=\"542\" width=\"228\" height=\"12\" rx=\"6\" fill=\"#EDE6F1\"></rect>\n<path d=\"M532 554 L526 606 M728 554 L734 606\" stroke=\"#C9A15A\" stroke-width=\"5\" stroke-linecap=\"round\"></path>\n<g filter=\"url(#k-soft)\"><rect x=\"548\" y=\"472\" width=\"74\" height=\"54\" rx=\"16\" fill=\"url(#k-tzd)\" transform=\"rotate(-8 585 499)\"></rect><rect x=\"548\" y=\"472\" width=\"74\" height=\"54\" rx=\"16\" fill=\"url(#k-cush)\" transform=\"rotate(-8 585 499)\"></rect>\n<rect x=\"640\" y=\"472\" width=\"74\" height=\"54\" rx=\"16\" fill=\"url(#k-tzd)\" transform=\"rotate(8 677 499)\"></rect><rect x=\"640\" y=\"472\" width=\"74\" height=\"54\" rx=\"16\" fill=\"url(#k-cush)\" transform=\"rotate(8 677 499)\"></rect></g>\n<g fill=\"#C9A15A\"><circle cx=\"552\" cy=\"480\" r=\"4\"></circle><circle cx=\"616\" cy=\"470\" r=\"4\"></circle><circle cx=\"646\" cy=\"470\" r=\"4\"></circle><circle cx=\"710\" cy=\"480\" r=\"4\"></circle></g>",
    "label": {
      "x": 548.0,
      "y": 432.0,
      "w": 164.0
    }
  },
  {
    "kind": "piece",
    "slot": "trays",
    "cls": "sr",
    "delay": 0.9,
    "filter": null,
    "svg": "<g filter=\"url(#k-soft)\"><rect x=\"806\" y=\"556\" width=\"172\" height=\"13\" rx=\"4\" fill=\"#B98A5A\"></rect><rect x=\"806\" y=\"556\" width=\"172\" height=\"4\" rx=\"2\" fill=\"#D9AE7E\"></rect><path d=\"M832 569 L833 598 M952 569 L951 598\" stroke=\"#7A5030\" stroke-width=\"5\" stroke-linecap=\"round\"></path><path d=\"M818 569 L815 606 M966 569 L969 606\" stroke=\"#8A5E36\" stroke-width=\"7\" stroke-linecap=\"round\"></path></g><path d=\"M836 554 H948 L952 580 L832 580 Z\" fill=\"url(#k-rug)\"></path>\n<g transform=\"translate(12 -58)\"><path d=\"M800 588 Q850 640 900 588 Z\" fill=\"url(#k-brass)\" filter=\"url(#k-soft)\"></path><ellipse cx=\"850\" cy=\"588\" rx=\"52\" ry=\"11\" fill=\"#E9C27A\" stroke=\"#9C6A24\" stroke-width=\"2\"></ellipse><ellipse cx=\"850\" cy=\"589\" rx=\"40\" ry=\"6\" fill=\"#8A5A1C\"></ellipse><ellipse cx=\"826\" cy=\"600\" rx=\"12\" ry=\"4\" fill=\"#FFFFFF\" opacity=\"0.55\"></ellipse></g>\n<g transform=\"translate(-10 -58)\"><path d=\"M934 612 Q918 574 940 548 L936 528 Q950 518 964 528 L960 548 Q982 574 966 612 Z\" fill=\"url(#k-clay)\" filter=\"url(#k-soft)\"></path><rect x=\"924\" y=\"566\" width=\"52\" height=\"14\" fill=\"url(#k-tzd)\"></rect><path d=\"M966 556 q22 6 10 34\" fill=\"none\" stroke=\"#A86E45\" stroke-width=\"5\"></path><ellipse cx=\"942\" cy=\"578\" rx=\"5\" ry=\"22\" fill=\"#FFFFFF\" opacity=\"0.18\"></ellipse></g>",
    "label": {
      "x": 784.0,
      "y": 614.0,
      "w": 196.0
    }
  },
  {
    "kind": "piece",
    "slot": "tarboush",
    "cls": "sl",
    "delay": 1.0,
    "filter": null,
    "svg": "<g filter=\"url(#k-soft)\"><rect x=\"288\" y=\"556\" width=\"148\" height=\"13\" rx=\"4\" fill=\"#B98A5A\"></rect><rect x=\"288\" y=\"556\" width=\"148\" height=\"4\" rx=\"2\" fill=\"#D9AE7E\"></rect><path d=\"M314 569 L315 598 M410 569 L409 598\" stroke=\"#7A5030\" stroke-width=\"5\" stroke-linecap=\"round\"></path><path d=\"M300 569 L297 606 M424 569 L427 606\" stroke=\"#8A5E36\" stroke-width=\"7\" stroke-linecap=\"round\"></path></g><path d=\"M318 554 H406 L410 580 L314 580 Z\" fill=\"url(#k-rug)\"></path>\n<g transform=\"translate(-626 -58)\"><path d=\"M934 612 Q918 574 940 548 L936 528 Q950 518 964 528 L960 548 Q982 574 966 612 Z\" fill=\"url(#k-clay)\" filter=\"url(#k-soft)\"></path><rect x=\"924\" y=\"566\" width=\"52\" height=\"14\" fill=\"url(#k-tzd)\"></rect><path d=\"M966 556 q22 6 10 34\" fill=\"none\" stroke=\"#A86E45\" stroke-width=\"5\"></path><ellipse cx=\"942\" cy=\"578\" rx=\"5\" ry=\"22\" fill=\"#FFFFFF\" opacity=\"0.18\"></ellipse></g>\n<path d=\"M376 554 L382 506 L418 506 L424 554 Z\" fill=\"url(#k-fez)\" filter=\"url(#k-soft)\"></path><ellipse cx=\"400\" cy=\"506\" rx=\"18\" ry=\"4.5\" fill=\"#C0283F\"></ellipse>\n<path d=\"M400 504 q16 2 18 22 l1 16\" fill=\"none\" stroke=\"#2E1E30\" stroke-width=\"2.5\"></path><path d=\"M417 540 l-2 12 M420 540 l0 12 M423 540 l2 12\" stroke=\"#2E1E30\" stroke-width=\"1.5\"></path>",
    "label": {
      "x": 284.0,
      "y": 614.0,
      "w": 156.0
    }
  },
  {
    "kind": "piece",
    "slot": "basket",
    "cls": "sb",
    "delay": 1.1,
    "filter": "url(#k-k-soft)",
    "svg": "<path d=\"M447 662 Q449 706 505 708 Q561 706 563 662 Z\" fill=\"url(#k-pais)\"></path>\n<path d=\"M447 662 Q449 706 505 708 Q561 706 563 662 Z\" fill=\"url(#k-cush)\"></path>\n<ellipse cx=\"505\" cy=\"662\" rx=\"58\" ry=\"13\" fill=\"#5E0916\"></ellipse>\n<rect x=\"471\" y=\"646\" width=\"20\" height=\"18\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#D8CCDF\" stroke-width=\"0.8\"></rect><path d=\"M481 646 V664 M471 654 H491\" stroke=\"#B79BCB\" stroke-width=\"2.4\"></path><path d=\"M481 646 q-7 -7 -9 -1 q4 3 9 1 q7 -7 9 -1 q-4 3 -9 1\" fill=\"#B79BCB\"></path>\n<rect x=\"493\" y=\"640\" width=\"20\" height=\"18\" rx=\"2\" fill=\"#F6EEF8\" stroke=\"#D8CCDF\" stroke-width=\"0.8\"></rect><path d=\"M503 640 V658 M493 648 H513\" stroke=\"#6E4A8A\" stroke-width=\"2.4\"></path><path d=\"M503 640 q-7 -7 -9 -1 q4 3 9 1 q7 -7 9 -1 q-4 3 -9 1\" fill=\"#6E4A8A\"></path>\n<rect x=\"517\" y=\"645\" width=\"20\" height=\"18\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#D8CCDF\" stroke-width=\"0.8\"></rect><path d=\"M527 645 V663 M517 653 H537\" stroke=\"#C2384D\" stroke-width=\"2.4\"></path><path d=\"M527 645 q-7 -7 -9 -1 q4 3 9 1 q7 -7 9 -1 q-4 3 -9 1\" fill=\"#C2384D\"></path>\n<ellipse cx=\"461\" cy=\"660\" rx=\"6\" ry=\"4.5\" fill=\"#FFFFFF\" stroke=\"#CDBFC8\" stroke-width=\"0.6\"></ellipse>\n<ellipse cx=\"481\" cy=\"663\" rx=\"6\" ry=\"4.5\" fill=\"#E3D2EE\" stroke=\"#CDBFC8\" stroke-width=\"0.6\"></ellipse>\n<ellipse cx=\"539\" cy=\"660\" rx=\"6\" ry=\"4.5\" fill=\"#FFFFFF\" stroke=\"#CDBFC8\" stroke-width=\"0.6\"></ellipse>\n<ellipse cx=\"549\" cy=\"663\" rx=\"6\" ry=\"4.5\" fill=\"#F6D894\" stroke=\"#CDBFC8\" stroke-width=\"0.6\"></ellipse>\n<ellipse cx=\"529\" cy=\"660\" rx=\"6\" ry=\"4.5\" fill=\"#FBE3EA\" stroke=\"#CDBFC8\" stroke-width=\"0.6\"></ellipse>\n<ellipse cx=\"505\" cy=\"663\" rx=\"6\" ry=\"4.5\" fill=\"#FFFFFF\" stroke=\"#CDBFC8\" stroke-width=\"0.6\"></ellipse>\n<path d=\"M447 662 A58 13 0 0 0 563 662\" fill=\"none\" stroke=\"#D9B263\" stroke-width=\"6\"></path><path d=\"M447 662 A58 13 0 0 0 563 662\" fill=\"none\" stroke=\"#F6D894\" stroke-width=\"1.5\"></path>\n<path d=\"M451 662 Q451 566 505 566 Q559 566 559 662\" fill=\"none\" stroke=\"#B88A3E\" stroke-width=\"7\"></path><path d=\"M451 662 Q451 566 505 566 Q559 566 559 662\" fill=\"none\" stroke=\"#F1D48C\" stroke-width=\"2\"></path>\n<path d=\"M447.9 668.3 l-5 20 h10 Z\" fill=\"#C9A15A\"></path><path d=\"M445.9 676.3 l-1 12 M449.9 676.3 l1 12\" stroke=\"#8E6118\" stroke-width=\"0.8\"></path><circle cx=\"447.9\" cy=\"671.3\" r=\"2.6\" fill=\"#E9C27A\"></circle>\n<path d=\"M467.7 676.0 l-5 20 h10 Z\" fill=\"#C9A15A\"></path><path d=\"M465.7 684.0 l-1 12 M469.7 684.0 l1 12\" stroke=\"#8E6118\" stroke-width=\"0.8\"></path><circle cx=\"467.7\" cy=\"679.0\" r=\"2.6\" fill=\"#E9C27A\"></circle>\n<path d=\"M505.0 679.0 l-5 20 h10 Z\" fill=\"#C9A15A\"></path><path d=\"M503.0 687.0 l-1 12 M507.0 687.0 l1 12\" stroke=\"#8E6118\" stroke-width=\"0.8\"></path><circle cx=\"505.0\" cy=\"682.0\" r=\"2.6\" fill=\"#E9C27A\"></circle>\n<path d=\"M542.3 676.0 l-5 20 h10 Z\" fill=\"#C9A15A\"></path><path d=\"M540.3 684.0 l-1 12 M544.3 684.0 l1 12\" stroke=\"#8E6118\" stroke-width=\"0.8\"></path><circle cx=\"542.3\" cy=\"679.0\" r=\"2.6\" fill=\"#E9C27A\"></circle>\n<path d=\"M562.1 668.3 l-5 20 h10 Z\" fill=\"#C9A15A\"></path><path d=\"M560.1 676.3 l-1 12 M564.1 676.3 l1 12\" stroke=\"#8E6118\" stroke-width=\"0.8\"></path><circle cx=\"562.1\" cy=\"671.3\" r=\"2.6\" fill=\"#E9C27A\"></circle>\n<circle cx=\"451.8\" cy=\"645.5\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"454.4\" cy=\"626.0\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"458.6\" cy=\"609.5\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"464.5\" cy=\"596.0\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"472.1\" cy=\"585.5\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"481.4\" cy=\"578.0\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"492.3\" cy=\"573.5\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"517.7\" cy=\"573.5\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"528.6\" cy=\"578.0\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"537.9\" cy=\"585.5\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"545.5\" cy=\"596.0\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"551.4\" cy=\"609.5\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"555.6\" cy=\"626.0\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"558.2\" cy=\"645.5\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"447.9\" cy=\"671.3\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"454.8\" cy=\"675.5\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"467.7\" cy=\"679.0\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"485.2\" cy=\"681.2\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"505.0\" cy=\"682.0\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"524.8\" cy=\"681.2\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"542.3\" cy=\"679.0\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"555.2\" cy=\"675.5\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>\n<circle cx=\"562.1\" cy=\"671.3\" r=\"4.6\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle>",
    "label": {
      "x": 437.0,
      "y": 692.0,
      "w": 140.0
    }
  },
  {
    "kind": "piece",
    "slot": "umbrella",
    "cls": "sb",
    "delay": 1.2,
    "filter": "url(#k-k-soft)",
    "svg": "<g transform=\"translate(410 -6) rotate(-12 652 676)\">\n<path d=\"M658 676 L692 716\" stroke=\"#B88A3E\" stroke-width=\"5\" stroke-linecap=\"round\"></path><path d=\"M692 716 q12 12 2 22 q-8 6 -12 -2\" fill=\"none\" stroke=\"#B88A3E\" stroke-width=\"5\" stroke-linecap=\"round\"></path>\n<path d=\"M570.0 676.0 Q574 606 652 598 Q730 606 734.0 676.0 Z\" fill=\"url(#k-umb)\"></path>\n<path d=\"M652 598 L570.0 676.0 Q573.1 688.9 576.2 681.7 Z\" fill=\"url(#k-umb)\"></path>\n<path d=\"M652 598 L576.2 681.7 Q585.1 694.2 594.0 686.6 Z\" fill=\"#2E0E16\" opacity=\"0.16\"></path>\n<path d=\"M652 598 L594.0 686.6 Q607.3 698.2 620.6 689.9 Z\" fill=\"url(#k-umb)\"></path>\n<path d=\"M652 598 L620.6 689.9 Q636.3 700.4 652.0 691.0 Z\" fill=\"#2E0E16\" opacity=\"0.16\"></path>\n<path d=\"M652 598 L652.0 691.0 Q667.7 700.4 683.4 689.9 Z\" fill=\"url(#k-umb)\"></path>\n<path d=\"M652 598 L683.4 689.9 Q696.7 698.2 710.0 686.6 Z\" fill=\"#2E0E16\" opacity=\"0.16\"></path>\n<path d=\"M652 598 L710.0 686.6 Q718.9 694.2 727.8 681.7 Z\" fill=\"url(#k-umb)\"></path>\n<path d=\"M652 598 L727.8 681.7 Q730.9 688.9 734.0 676.0 Z\" fill=\"#2E0E16\" opacity=\"0.16\"></path>\n<path d=\"M652 598 L570.0 676.0\" stroke=\"#5E0916\" stroke-width=\"1\" opacity=\"0.5\"></path>\n<path d=\"M652 598 L576.2 681.7\" stroke=\"#5E0916\" stroke-width=\"1\" opacity=\"0.5\"></path>\n<path d=\"M652 598 L594.0 686.6\" stroke=\"#5E0916\" stroke-width=\"1\" opacity=\"0.5\"></path>\n<path d=\"M652 598 L620.6 689.9\" stroke=\"#5E0916\" stroke-width=\"1\" opacity=\"0.5\"></path>\n<path d=\"M652 598 L652.0 691.0\" stroke=\"#5E0916\" stroke-width=\"1\" opacity=\"0.5\"></path>\n<path d=\"M652 598 L683.4 689.9\" stroke=\"#5E0916\" stroke-width=\"1\" opacity=\"0.5\"></path>\n<path d=\"M652 598 L710.0 686.6\" stroke=\"#5E0916\" stroke-width=\"1\" opacity=\"0.5\"></path>\n<path d=\"M652 598 L727.8 681.7\" stroke=\"#5E0916\" stroke-width=\"1\" opacity=\"0.5\"></path>\n<path d=\"M652 598 L734.0 676.0\" stroke=\"#5E0916\" stroke-width=\"1\" opacity=\"0.5\"></path>\n<path d=\"M570.0 676.0 l0 10 M570.9 679.3 l0 10 M571.8 681.7 l0 10 M572.7 683.4 l0 10 M573.6 684.2 l0 10 M574.5 684.2 l0 10 M575.4 683.4 l0 10 M576.2 681.7 l0 10 M578.8 684.9 l0 10 M581.3 687.2 l0 10 M583.9 688.7 l0 10 M586.4 689.4 l0 10 M588.9 689.3 l0 10 M591.5 688.4 l0 10 M594.0 686.6 l0 10 M597.8 689.5 l0 10 M601.6 691.6 l0 10 M605.4 692.9 l0 10 M609.2 693.4 l0 10 M613.0 693.0 l0 10 M616.8 691.8 l0 10 M620.6 689.9 l0 10 M625.1 692.5 l0 10 M629.6 694.3 l0 10 M634.1 695.2 l0 10 M638.6 695.4 l0 10 M643.0 694.8 l0 10 M647.5 693.3 l0 10 M652.0 691.0 l0 10 M656.5 693.3 l0 10 M661.0 694.8 l0 10 M665.4 695.4 l0 10 M669.9 695.2 l0 10 M674.4 694.3 l0 10 M678.9 692.5 l0 10 M683.4 689.9 l0 10 M687.2 691.8 l0 10 M691.0 693.0 l0 10 M694.8 693.4 l0 10 M698.6 692.9 l0 10 M702.4 691.6 l0 10 M706.2 689.5 l0 10 M710.0 686.6 l0 10 M712.5 688.4 l0 10 M715.1 689.3 l0 10 M717.6 689.4 l0 10 M720.1 688.7 l0 10 M722.7 687.2 l0 10 M725.2 684.9 l0 10 M727.8 681.7 l0 10 M728.6 683.4 l0 10 M729.5 684.2 l0 10 M730.4 684.2 l0 10 M731.3 683.4 l0 10 M732.2 681.7 l0 10 M733.1 679.3 l0 10\" stroke=\"#D9B263\" stroke-width=\"1.8\" stroke-linecap=\"round\"></path>\n<path d=\"M570.0 676.0 Q573.1 688.9 576.2 681.7 Q585.1 694.2 594.0 686.6 Q607.3 698.2 620.6 689.9 Q636.3 700.4 652.0 691.0 Q667.7 700.4 683.4 689.9 Q696.7 698.2 710.0 686.6 Q718.9 694.2 727.8 681.7 Q730.9 688.9 734.0 676.0\" fill=\"none\" stroke=\"#E9C27A\" stroke-width=\"3.2\"></path>\n<path d=\"M588 638 Q622 616 646 604\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" opacity=\"0.28\" stroke-linecap=\"round\"></path>\n<circle cx=\"652\" cy=\"594\" r=\"5\" fill=\"url(#k-coin)\" stroke=\"#8E6118\" stroke-width=\"0.7\"></circle><path d=\"M652 589 v-8\" stroke=\"#B88A3E\" stroke-width=\"3\"></path></g>",
    "label": {
      "x": 1000.0,
      "y": 692.0,
      "w": 130.0
    }
  },
  {
    "kind": "piece",
    "slot": "roses",
    "cls": "sr",
    "delay": 0.8,
    "filter": "url(#k-k-soft)",
    "svg": "%%fB.plumes%%\n%%fB.leaves%%\n%%fB.dots%%\n%%fB.roses%%",
    "label": null
  },
  {
    "kind": "piece",
    "slot": "roses",
    "cls": "sl",
    "delay": 0.7,
    "filter": null,
    "svg": "%%fC.leaves%%\n%%fC.roses%%",
    "label": null
  }
];
