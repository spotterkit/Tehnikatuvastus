// WHAT-analüüs (Wheels / Hull / Armament / Turret). Võti = mudeli `cat` väärtus (nt "BMD-2").
// `n` = number annoteeritud pildil (images/what/...). Mitu numbrit: "3/4". Ilma numbrita tunnusel jäta `n` ära.
// "note" = üldmärkus masina kohta. "related" = alusplatvormi kasutavad mudelid; "cat" olemas → klikitav.
// "base": "<cat>" = variant kasutab alusmudeli WHAT-analüüsi (pilt + W/H/A/T); oma read lisanduvad lõppu.
// "kind": "weft" = lennukid ja kopterid: veerud wings / engine / fuselage / tail, äpis nimetus WEFT.
// "kind": "ship" = laevad: veerud hull / deck / masts / armament, äpis nimetus „Tunnused“ (tähelühendit pole).
// "plane": true = lennuk: tiibade veeru pealkiri on "tiivad" (kopteril "rootor ja tiivad"). Rida ilma "n"-ita = tunnus, mida fotol pole näha.
// "photo": mudeli foto failinimi (sama mis categories.js-is); numbrid joonistab äpp: rea "at": [x, y] = koht pildil 0–1 (vasakult, ülalt).
// "photo2": teine foto (tavaliselt tagantvaade), näidatakse esimese all; numbrid "at2". Mitu kohta: "at": [[x, y], [x, y]].
// "crop" / "crop2": [x0, y0, x1, y1] (0–1) = kaardil nähtav osa fotost; suurenduses on kogu foto. "at" on alati kogu foto järgi.
// "inset": {"image", "at": [x, y] = keskkoht, "w" = laius 0–1, "to": [x, y]} = väike suurendatud lisapilt esimesel fotol, joon viib kohani "to".
// "platform": "<cat>" = alusplatvorm: kaardi all link, mis avab selle mudeli analüüsi (ridu ei korrata). "related" siia ei sobi, sest TTA tuletab sellest šassii.
// "draft": true = mustand (kuvatakse kollase märkega "kontrollimata").
// Pilt on lokaalne ja kuulub offline-assets.json-i. Sisu hoia puhta JSON-ina – check_release.js kontrollib.
window.WHAT_DATA = {
  "version": 22,
  "models": {
    "T-62": {
      "photo": "ParkPatriot2015part1-64-X3.jpg", "crop": [0.02, 0, 1, 0.95],
      "photo2": "VNPA_T-62_-_092025.jpg", "crop2": [0.04, 0.1, 1, 1],
      "titleAt": "bottom",
      "wheels": [
        {"n": 1, "at": [0.805, 0.8], "at2": [0.3, 0.8], "text": "Viis suurt „valuvelg“ ratast, rattavalem 3+1+1. Vabalt toetuv roomik üle roomikurataste."}
      ],
      "hull": [
        {"n": 2, "at": [0.625, 0.52], "text": "Juht ees vasakul."},
        {"n": 3, "at": [0.945, 0.555], "text": "Mootori väljalaskeava taga vasakul."},
        {"n": 4, "at2": [0.72, 0.66], "text": "Suurema nurgaga esiosa kui uuematel tankidel."},
        {"n": 5, "at": [0.45, 0.62], "text": "Aktiivsoomus Kontakt-1"}
      ],
      "armament": [
        {"text": "12,7mm kuulipilduja torni peal paremal ülema luugil."},
        {"n": 6, "at": [0.27, 0.215], "at2": [0.74, 0.285], "text": "Pearelv 115mm. Pearelva kõrval paremal ava 7,62mm kuulipildujale. Pearelva peal laserkaugusmõõtja."}
      ],
      "turret": [
        {"n": 7, "at2": [0.265, 0.4], "text": "Ovaalne valatud torn."},
        {"n": 8, "at": [0.435, 0.27], "at2": [0.5, 0.325], "text": "Prožektor pearelvast kõrgemal paremal."},
        {"text": "T-62M torni esiosas lisasoomus."},
        {"n": 9, "at": [0.75, 0.44], "text": "Aktiivsoomus Kontakt-1. Torni tagumisel küljel üleval keskel luuk."}
      ]
    },
    "T-72": {
      "photo": "T-72_Ruske_vojske_-_Odbrana_slobode_2019_Niš_1.jpg", "crop": [0, 0.1, 0.83, 1],
      "photo2": "Рятувальники_витягли_російський_танк%2C_який_місяць_тому_потонув_у_річці_Псел_01.jpg", "crop2": [0, 0.16, 0.95, 0.72],
      "inset": {"image": "images/what/veermik_T-72_T-90.webp", "at": [0.755, 0.73], "w": 0.115, "to": [0.4, 0.83]},
      "wheels": [
        {"n": 1, "at": [0.275, 0.82], "text": "Kuus ratast, „valuvelg“ tüüpi veermik."}
      ],
      "hull": [
        {"n": 2, "at": [0.475, 0.535], "text": "Juht ees keskel, 1× vaatlusava."},
        {"n": 3, "at2": [0.765, 0.66], "text": "Mootori väljalaskeava taga vasakul."},
        {"n": 4, "at2": [0.815, 0.5], "text": "Kere tagumises osas kaks kõrvuti paiknevat mootorikatte võre."},
        {"n": 5, "at": [0.585, 0.625], "text": "Aktiivsoomus Kontakt-1/Kontakt-5/Relikt."}
      ],
      "armament": [
        {"n": 6, "at": [0.415, 0.285], "text": "12,7mm kuulipilduja."},
        {"n": 7, "at": [0.62, 0.29], "at2": [0.2, 0.375], "text": "Pearelv 125mm. Pearelva kõrval paremal ava 7,62mm kuulipildujale."}
      ],
      "turret": [
        {"n": 8, "at2": [0.415, 0.375], "text": "Aktiivsoomuse all ovaalne valatud torn."},
        {"n": 9, "at2": [0.765, 0.345], "text": "Torni tagaosas paiknev silindriline snorklitoru"},
        {"n": 10, "at": [0.31, 0.46], "at2": [0.43, 0.485], "text": "Aktiivsoomus Kontakt-1/Kontakt-5/Relikt."}
      ],
      "related": [
        {
          "label": "Näiteks kasutavad T-72 alusplatvormi",
          "models": [
            {"name": "BMO-T", "cat": "BMO-T"},
            {"name": "BMP-T „TERMINATOR“", "cat": "BMP-T"},
            {"name": "TOS-1 „BURATINO“", "cat": "TOS-1 Buratino"},
            {"name": "TOS-1A „SOLNTSEPJOK“", "cat": "TOS-1A Solntsepjok"},
            {"name": "TZM-T", "cat": "TZM-T"},
            {"name": "BREM-1", "cat": "BREM-1"},
            {"name": "IMR-2", "cat": "IMR-2"},
            {"name": "MTU-72", "cat": "MTU-72"},
            {"name": "2S19 „MSTA-S“", "cat": "2S19 Msta"}
          ]
        }
      ]
    },
    "T-80": {
      "photo": "T-80U_%286%29.jpg/1920px-T-80U_%286%29.jpg", "crop": [0.12, 0.11, 0.97, 0.88],
      "photo2": "Army2016demo-159.jpg", "crop2": [0.2, 0.13, 1, 0.85],
      "inset": {"image": "images/what/veermik_T-80.webp", "at": [0.215, 0.765], "w": 0.15, "to": [0.54, 0.74]},
      "wheels": [
        {"n": 1, "at": [0.605, 0.735], "at2": [0.33, 0.67], "text": "Kuus süvendatud profiiliga ratast, grupeeritud 2+2+2."}
      ],
      "hull": [
        {"n": 2, "at": [0.375, 0.555], "text": "Juht ees keskel, 3× vaatlusava."},
        {"n": 3, "at2": [0.71, 0.57], "text": "Mootori väljalase taga keskel."},
        {"text": "Aktiivsoomus Kontakt-1/Kontakt-5/Relikt."}
      ],
      "armament": [
        {"n": 4, "at": [0.6, 0.365], "at2": [0.705, 0.32], "text": "12,7mm kuulipilduja."},
        {"n": 5, "at": [0.33, 0.375], "text": "Pearelv 125mm. Pearelva kõrval paremal ava 7,62mm kuulipildujale."}
      ],
      "turret": [
        {"n": 6, "at": [0.595, 0.47], "text": "Aktiivsoomuse all ovaalne valatud torn."},
        {"n": 7, "at": [0.735, 0.455], "at2": [0.66, 0.355], "text": "Torni tagaosas paiknev silindriline snorklitoru – suurem kui T-72."},
        {"text": "Aktiivsoomus Kontakt-1/Kontakt-5/Relikt."}
      ]
    },
    "T-90A": {
      "photo": "2011_Moscow_Victory_Day_Parade_%28360-09%29.jpg", "crop": [0.03, 0.18, 0.95, 0.9],
      "photo2": "T-90A_MBT_photo011.jpg", "crop2": [0.17, 0.2, 0.82, 0.88],
      "inset": {"image": "images/what/veermik_T-72_T-90.webp", "at": [0.86, 0.7], "w": 0.125, "to": [0.475, 0.745]},
      "wheels": [
        {"n": 1, "at": [0.3, 0.7], "at2": [0.275, 0.77], "text": "Kuus ratast, „valuvelg“ tüüpi veermik."}
      ],
      "hull": [
        {"n": 2, "at": [0.53, 0.545], "at2": [0.505, 0.59], "text": "Juht ees keskel, 1× vaatlusava."},
        {"n": 3, "at2": [[0.42, 0.6], [0.61, 0.6]], "text": "Juhi vaateväljas soomuse sisselõige/„vuntsid“."},
        {"n": 4, "at2": [0.77, 0.578], "text": "Mootori väljalaskeava taga vasakul."},
        {"n": 5, "at": [0.225, 0.465], "text": "Kere tagumises osas kaks kõrvuti paiknevat mootorikatte võre."},
        {"text": "T-90 põhineb T-72 tanki šassiil."},
        {"text": "Aktiivsoomus Kontakt-1/Kontakt-5/Relikt."}
      ],
      "armament": [
        {"n": 6, "at": [0.375, 0.33], "at2": [0.345, 0.305], "text": "12,7mm kuulipilduja."},
        {"n": 7, "at": [0.67, 0.455], "at2": [0.545, 0.445], "text": "Pearelv 125mm. Pearelva kõrval paremal ava 7,62mm kuulipildujale."}
      ],
      "turret": [
        {"n": 8, "at": [0.36, 0.455], "at2": [0.345, 0.465], "text": "Keevitatud, nurgeline torn, „teemanti“ kujuga. T-90A torn väiksem kui T-90M."},
        {"n": 9, "at": [0.41, 0.53], "at2": [[0.358, 0.53], [0.662, 0.525]], "text": "Štora tuled mõlemal pool pearelva (mitte kõigil)."},
        {"text": "Aktiivsoomus Kontakt-1/Kontakt-5/Relikt."}
      ],
      "related": [
        {
          "label": "Näiteks kasutavad T-90 alusplatvormi",
          "models": [
            {"name": "IMR-3", "cat": "IMR-3"},
            {"name": "MTU-90", "cat": "MTU-90"},
            {"name": "PROKHOD-1 (BMR-3MA)", "cat": "Prokhod-1"}
          ]
        }
      ]
    },
    "T-90M": {
      "photo": "T-90M_MBT_Army-2022_2022-08-20_2397.jpg", "crop": [0, 0.1, 1, 0.93],
      "photo2": "Army-2023_vehicle_showcase_02.jpg", "crop2": [0.17, 0.24, 0.99, 0.82],
      "inset": {"image": "images/what/veermik_T-72_T-90.webp", "at": [0.915, 0.745], "w": 0.105, "to": [0.585, 0.79]},
      "wheels": [
        {"n": 1, "at": [0.265, 0.77], "text": "Kuus ratast, „valuvelg“ tüüpi veermik."}
      ],
      "hull": [
        {"n": 2, "at2": [0.705, 0.55], "text": "Juht ees keskel, 1× vaatlusava."},
        {"n": 3, "at": [0.57, 0.625], "text": "Mootori väljalaskeava taga vasakul."},
        {"text": "Kere tagumises osas kaks kõrvuti paiknevat mootorikatte võre."},
        {"text": "T-90 põhineb T-72 tanki šassiil."},
        {"text": "Aktiivsoomus Kontakt-1/Kontakt-5/Relikt."}
      ],
      "armament": [
        {"n": 4, "at": [0.635, 0.32], "at2": [0.415, 0.41], "text": "12,7mm distantsjuhitav kuulipilduja."},
        {"n": 5, "at": [0.19, 0.445], "at2": [0.8, 0.435], "text": "Pearelv 125mm."}
      ],
      "turret": [
        {"n": 6, "at": [0.47, 0.455], "at2": [0.565, 0.46], "text": "Suur, pikendatud tagaosaga, keevitatud, nurgeline torn, „teemanti“ kujuga."},
        {"text": "Aktiivsoomus Kontakt-1/Kontakt-5/Relikt."}
      ]
    },
    "BMP-1": {
      "photo": "БМП-1_с_учебного_полигона_Алматинского_Института_Сухопутных_Войск.JPG", "crop": [0, 0.17, 1, 0.82],
      "photo2": "Kazan_BMP-1_2024-07-18_2453.jpg", "crop2": [0.1, 0.27, 0.95, 0.84],
      "wheels": [
        {"n": 1, "at": [0.255, 0.64], "at2": [0.555, 0.68], "text": "Kuuerattaline, „lillemustrilised“ roomikurattad."},
        {"text": "Esimese roomikuratta juures 1× amort. Toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.145, 0.41], "at2": [0.49, 0.465], "text": "Kolm + üks laskeava mõlemal küljel"},
        {"n": 3, "at": [[0.7, 0.41], [0.8, 0.52]], "text": "Madal kereosa, terav nina, nina peal ribid ja lainemurdja. Tuled ees nurkades."},
        {"n": 4, "at2": [0.205, 0.47], "text": "Kaks ust masina tagaosas, uste sees kütusepaagid."},
        {"n": 5, "at2": [0.72, 0.45], "text": "Mootori väljalaskeava ees paremal küljel."},
        {"n": 6, "at": [0.56, 0.31], "text": "Komandöri luuk ees vasakul, juhi taga"},
        {"text": "Taga keskel kere laes 4× luuki."},
        {"n": 7, "at": [[0.615, 0.52], [0.97, 0.41]], "text": "Tuled ees nurkades."}
      ],
      "armament": [
        {"n": 8, "at": [0.5, 0.265], "at2": [0.63, 0.375], "text": "73mm kahur 2A28 „GROM“"},
        {"text": "Uuematel versioonidel AT-4 JTTRK kinnitus tornil."},
        {"text": "BMP-1AM: 73mm kahuri asemel pikk ja peenike 30mm 2A72 automaatkahur, koaksiaalne 7,62mm PKTM. JTTRK kinnitust tornil pole."}
      ],
      "turret": [
        {"n": 9, "at": [0.3, 0.345], "at2": [0.49, 0.395], "text": "Väike ühekohaline torn."},
        {"text": "BRM-1K mudel kasutab suuremat torni, millel on luure- ja vaatlusseadmed. Torn asub kerel rohkem taga pool. Torni taga on radar."},
        {"text": "BMP-1AM: BTR-82A ühekohaline torn (kõrge, kaldus külgedega), tornil suitsugranaadiheitjad 902V „Tutša“."}
      ],
      "related": [
        {
          "label": "Moderniseeritud versioon",
          "models": [
            {"name": "BMP-1AM „BASURMANIN“", "cat": "BMP-1AM Basurmanin"}
          ]
        },
        {
          "label": "Näiteks kasutavad BMP-1 alusplatvormi",
          "models": [
            {"name": "BMP-1KSh", "cat": "BMP-1Ksh"},
            {"name": "BRM-1K", "cat": "BRM-1K"},
            {"name": "PRP-4A", "cat": "PRP-4"},
            {"name": "PRP-3", "cat": "PRP-3"},
            {"name": "BREM-2", "cat": "BREM-2"}
          ]
        }
      ]
    },
    "BMP-2": {
      "photo": "BMP-2_-_TankBiathlon14part1-11.jpg", "crop": [0.05, 0.19, 0.97, 0.87],
      "photo2": "BMP-2_%281%29.jpg", "crop2": [0.1, 0.27, 0.88, 0.83],
      "wheels": [
        {"n": 1, "at": [0.585, 0.72], "at2": [0.555, 0.75], "text": "Kuuerattaline, „lillemustrilised“ roomikurattad."},
        {"text": "Toestatud roomik. Esimese roomikuratta juures 2× amorti."}
      ],
      "hull": [
        {"n": 2, "at": [[0.465, 0.545], [0.705, 0.46]], "text": "Laskeavad 2+1 mõlemal pool ja 1 laskeava juhi selja taga."},
        {"n": 3, "at": [[0.29, 0.545], [0.17, 0.7]], "text": "Madal kereosa, terav nina, nina peal ribid ja lainemurdja."},
        {"n": 4, "at2": [0.195, 0.6], "text": "Kaks ust masina tagaosas, uste sees kütusepaagid"},
        {"n": 5, "at2": [0.655, 0.535], "text": "Mootor ja väljalaskeava ees paremal."},
        {"n": 6, "at": [[0.075, 0.645], [0.255, 0.65]], "text": "Tuled ees nurkades."},
        {"text": "Taga keskel kere laes 2× pealmist luuki."}
      ],
      "armament": [
        {"n": 7, "at": [0.35, 0.385], "at2": [0.645, 0.355], "text": "Pearelv pikk ja peenike – 30mm kiirlaskekahur."},
        {"text": "BMP-2M: Lahingumoodul B05YA01 „Berežok“, 30mm automaatkahur, 30mm automaatgranaadiheitja, 7,62mm kuulipilduja, 4 × JTTR 9M120 „Ataka“, AT-9 „SPIRAL-2“ või 4 × JTTR 9M133 „Kornet“, „AT-14 SPRIGGAN“."}
      ],
      "turret": [
        {"n": 8, "at": [0.555, 0.425], "at2": [0.365, 0.475], "text": "Torn suur ja 2-kohaline (sihtur vasakul, ülem paremal)."},
        {"text": "Torni peal JTTRK laskealus."},
        {"n": 9, "at": [0.655, 0.4], "at2": [0.485, 0.49], "text": "Suitsugranaadiheitjad üldjuhul tornil."}
      ],
      "related": [
        {
          "label": "Moderniseeritud versioon",
          "models": [
            {"name": "BMP-2M „BEREŽOK“", "cat": "BMP-2M Berežok"}
          ]
        }
      ]
    },
    "BMP-3": {
      "photo": "BMP-3_%2841204909204%29.jpg", "crop": [0.03, 0.2, 0.97, 0.89],
      "photo2": "BMP-3_infantry_fighting_vehicle_at_Engineering_Technologies_2012_02.jpg", "crop2": [0, 0.18, 1, 0.99],
      "wheels": [
        {"n": 1, "at": [0.62, 0.76], "at2": [0.33, 0.84], "text": "6-rattaline, süvendatud profiiliga roomikurattad, mis on vahedega 2+3+1."},
        {"text": "Toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.16, 0.62], "text": "Kõrge kereosa, terav nina – lühem ja tömbim võrreldes BMP-1 ja BMP-2ga, lainemurdja nina all."},
        {"text": "Mootor taga ja väljalaskeava taga paremal."},
        {"n": 3, "at": [[0.135, 0.465], [0.22, 0.5]], "text": "Nina peal ees keskel 2× tuld („konnasilmad“)."},
        {"n": 4, "at2": [[0.8, 0.5], [0.72, 0.405]], "text": "Kere tagaosa sirge ja pealt kinnine. Meeskond jalastub torni tagant, selleks avab 2-osalised luugid kere pealt ja taga."}
      ],
      "armament": [
        {"n": 5, "at": [0.21, 0.36], "text": "Pearelv pikk (100mm, JTTR läbi pearelva), pearelva paremal küljel 30mm kiirlaskekahur ja vasakul 7,62mm kuulipilduja."},
        {"n": 6, "at": [0.255, 0.57], "text": "Ees kere mõlemas nurgas 7,62mm kuulipildujad"},
        {"text": "Pearelva peal võib olla laserkaugusmõõtja (uuematel versioonidel, millel on termovõimekus, seda enam ei ole)."}
      ],
      "turret": [
        {"n": 7, "at": [0.56, 0.4], "at2": [0.42, 0.345], "text": "Torn suur ja 2-kohaline (sihtur vasakul, ülem paremal)."},
        {"n": 8, "at": [0.415, 0.45], "text": "Torni eesosas mõlemal pool suitsugranaadiheitjad (3+3)."},
        {"text": "Torni peal 1× suurem sihik sihturile."}
      ],
      "related": [
        {
          "label": "Näiteks kasutavad BMP-3 alusplatvormi",
          "models": [
            {"name": "9P157-2 „KRIZANTEMA-S“", "cat": "9P157-2 Krizantema-S"},
            {"name": "9P162 „KORNET-T“", "cat": "9P162 Kornet-T"},
            {"name": "BREM-L", "cat": "BREM-L"}
          ]
        }
      ]
    },
    "BTR-80": {
      "photo": "Engineering_Technologies_-_2012_%283-14%29.jpg", "crop": [0.04, 0.1, 0.99, 0.76],
      "photo2": "BTR-80_of_TsSN_Vityaz.jpg", "crop2": [0.01, 0.07, 0.49, 0.49],
      "wheels": [
        {"n": 1, "at": [0.555, 0.635], "at2": [0.335, 0.37], "text": "Neljateljeline ratasmasin."}
      ],
      "hull": [
        {"n": 2, "at": [0.54, 0.415], "text": "Laskeavad suunaga diagonaalis ette (3× vasakul ja 4× paremal). Paremal ees 1× laskeava."},
        {"n": 3, "at": [0.83, 0.36], "at2": [0.255, 0.25], "text": "Summutid taga mõlemas nurgas, horisontaalasendis."},
        {"n": 4, "at": [0.275, 0.52], "at2": [0.19, 0.34], "text": "Keskmise kõrgusega kereosa, esiosa astmega, tagumine osa sirge."},
        {"n": 5, "at": [0.645, 0.445], "at2": [0.345, 0.245], "text": "Teise ja kolmanda telje vahel 2-osaline jalastumisluuk."},
        {"n": 6, "at": [0.17, 0.435], "text": "Lainemurdja nina peal."},
        {"n": 7, "at": [0.125, 0.55], "text": "Ees ninas vintsiluuk."},
        {"n": 8, "at2": [0.262, 0.115], "text": "Antenn parema ukse juures (BTR-80K 2× antenni + mast)."},
        {"n": 9, "at2": [0.12, 0.395], "text": "Tilgakujuline üheosaline sõukruvikate."}
      ],
      "armament": [
        {"n": 10, "at": [0.29, 0.3], "text": "Pearelv on raskekuulipilduja (14,5mm)."},
        {"n": 11, "at": [0.41, 0.258], "text": "Pearelva peal ümmargune prožektor."}
      ],
      "turret": [
        {"n": 12, "at": [0.45, 0.335], "text": "Ühekohaline väike torn."},
        {"n": 13, "at": [0.52, 0.29], "at2": [0.31, 0.145], "text": "Torni taga suitsugranaadiheitjad."}
      ],
      "related": [
        {
          "label": "Näiteks kasutavad BTR-80 alusplatvormi",
          "models": [
            {"name": "RKhM-6", "cat": "RKhM-6"},
            {"name": "RKhM-4", "cat": "RKhM-4"},
            {"name": "2S23", "cat": "2S23 NONA-SVK"},
            {"name": "BREM-K", "cat": "BREM-K"},
            {"name": "R-149MA3", "cat": "R-149MA3"},
            {"name": "9S912", "cat": "9S912"}
          ]
        },
        {
          "label": "Näiteks kasutavad K1Š1 – BTR-80 šassiil põhinevat kõrgendatud kerega alusplatvormi",
          "models": [
            {"name": "1V152", "cat": "1V152 (1V126 Kapustnik-B)"},
            {"name": "R-166-0,5", "cat": "R-166-0,5"},
            {"name": "RB-531B", "cat": "RB-531B Infauna"},
            {"name": "R-149BMR", "cat": "R-149BMR"},
            {"name": "R-149MA1", "cat": "R-149MA1"},
            {"name": "BMM-3", "cat": "BMM-3"},
            {"name": "R-439MD2", "cat": "R-439MD2"}
          ]
        }
      ]
    },
    "BTR-82A": {
      "photo": "Interpolitex2016part2-52.jpg", "crop": [0.06, 0.13, 1, 0.82],
      "photo2": "Army-2023_vehicle_showcase_20.jpg", "crop2": [0.16, 0.2, 0.96, 0.95],
      "wheels": [
        {"n": 1, "at": [0.47, 0.69], "at2": [0.485, 0.76], "text": "Neljateljeline ratasmasin."}
      ],
      "hull": [
        {"text": "BTR-82 põhineb BTR-80 šassiil."},
        {"n": 2, "at": [0.8, 0.42], "at2": [0.275, 0.435], "text": "Taga nurkades snorklid, kui snorkleid ei ole küljes, siis on näha snorkli kinnitusklambreid."},
        {"n": 3, "at2": [0.505, 0.49], "text": "Parempoolsel küljel on eemaldatud üks laskeava (juhist paremal)."}
      ],
      "armament": [
        {"n": 4, "at": [0.26, 0.3], "at2": [0.705, 0.275], "text": "Pearelv on 30mm automaatkahur 2A72 + 7,62mm PKTM."},
        {"n": 5, "at": [0.48, 0.265], "text": "Pearelva peal kandilise kujuga laserprožektor."},
        {"text": "Öövaatlusvõimekus komandöril, sihturil ja juhil. Laserkaugusmõõdik, positsioneerimissüsteem „TRONA.1“"}
      ],
      "turret": [
        {"n": 6, "at": [0.375, 0.4], "at2": [0.54, 0.405], "text": "Kõrge torn."},
        {"n": 7, "at2": [0.67, 0.4], "text": "Torni esiosale on lisatud täiendav soomuskilp."},
        {"n": 8, "at2": [0.56, 0.345], "text": "Nii BTR-80 kui ka BTR-82 3× + 3× suitsugranaadiheitjad pearelva külgedel."}
      ]
    },
    "MT-LB": {
      "photo": "Soviet_MT-LB.JPEG/960px-Soviet_MT-LB.JPEG", "crop": [0.04, 0.19, 0.92, 0.86],
      "photo2": "TacticalArcticExercise2018-19.jpg", "crop2": [0.18, 0.43, 0.7, 0.83],
      "wheels": [
        {"n": 1, "at": [0.685, 0.68], "at2": [0.3, 0.745], "text": "Roomikmasin, 6 kinnist „lillemustriga“ roomikuratast. Vabalt toetuv roomik üle roomikurataste."},
        {"text": "MT-LBV on laiendatud roomikutega versioon."}
      ],
      "hull": [
        {"text": "Madala kõrgusega kere osa."},
        {"n": 2, "at": [0.25, 0.55], "at2": [0.5, 0.7], "text": "Astmega kitsenev esiosa, lainemurdja nina all."},
        {"text": "Tagumine osa sirge, uksed taga."},
        {"n": 3, "at": [[0.645, 0.375], [0.825, 0.36]], "text": "Peal 2× luuki ja suur mootorikatte luuk."},
        {"text": "Mootori õhuvõtuava vasakul kere peal, juhi taga."},
        {"n": 4, "at2": [0.363, 0.47], "text": "1× antenn paremal torni taga."},
        {"n": 5, "at": [[0.125, 0.49], [0.5, 0.57], [0.36, 0.46]], "text": "Ees poritiibade peal tuled, lisaks kahe vaatlusakna vahel keskel kolmas tuli."}
      ],
      "armament": [
        {"n": 6, "at2": [0.445, 0.545], "text": "7,62mm kuulipilduja."},
        {"text": "MT-LBVM = 12,7mm raskekuulipilduja."},
        {"text": "MT-LBVMK = 12,7mm raskekuulipilduja."},
        {"text": "MT-LBMB = 30mm automaatkahur."}
      ],
      "turret": [
        {"n": 7, "at": [0.31, 0.35], "at2": [0.415, 0.525], "text": "Väike torn ees paremal (ülema positsioonil)."},
        {"text": "MT-LBMA kasutab BTR-80 torni."},
        {"text": "MT-LBMB kasutab BTR-80A torni."}
      ],
      "related": [
        {
          "label": "Näiteks kasutavad MT-LB alusplatvormi",
          "models": [
            {"name": "SNAR-10", "cat": "SNAR-10"},
            {"name": "9P149", "cat": "9P149 Shturm-S"},
            {"name": "STRELA-10", "cat": "STRELA-10/SA-13 Gopher"},
            {"name": "9M337 „SOSNA-R“", "cat": "9M337 Sosna-R"},
            {"name": "MT-LB + ZU-23-2", "cat": "MT-LB-ZU23"}
          ]
        },
        {
          "label": "Moderniseeritud versioon",
          "models": [
            {"name": "MT-LBMB", "cat": "MT-LBMB"}
          ]
        }
      ]
    },
    "BMO-T": {
      "photo": "Army2016demo-030.jpg", "crop": [0.04, 0.17, 0.98, 0.86],
      "photo2": "Army2016demo-031.jpg", "crop2": [0.02, 0.2, 0.98, 0.88],
      "wheels": [
        {"n": 1, "at": [0.55, 0.75], "at2": [0.275, 0.72], "text": "Tanki alusplatvorm (T-72). 6 ratast, „valuvelg“ tüüpi veermik. Toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.84, 0.48], "at2": [0.71, 0.56], "text": "Kõrge kereosa, taga „kastkujuline“ sisselõige keresse. Mootor taga keskel, meeskond jalastub üle mootori."},
        {"n": 3, "at": [0.805, 0.605], "at2": [0.415, 0.57], "text": "Mootori väljalaskeava taga vasakul."},
        {"n": 4, "at": [0.355, 0.515], "text": "Juht ees keskel."},
        {"n": 5, "at": [[0.2, 0.455], [0.37, 0.6]], "at2": [0.1, 0.44], "text": "12× suitsugranaadiheitjat."},
        {"text": "Komposiitsoomus + aktiivsoomus Kontakt-5."}
      ],
      "armament": [
        {"n": 6, "at": [0.425, 0.335], "at2": [0.46, 0.335], "text": "12,7mm Kord raskekuulipilduja."},
        {"text": "Mahutab 32× RPO-A „Shmel“ leegiheitjat."},
        {"text": "Öövaatlusvõimekus."}
      ],
      "turret": [
        {"text": "Puudub."}
      ]
    },
    "MT-LBu": {
      "photo": "ParkPatriot2015part4-65.jpg", "crop": [0.05, 0.22, 0.98, 0.87],
      "photo2": "ParkPatriot2015part4-67.jpg", "crop2": [0.08, 0.21, 0.98, 0.85],
      "wheels": [
        {"n": 1, "at": [0.75, 0.65], "at2": [0.535, 0.68], "text": "Roomikmasin, 7 kinnist „lillemustriga“ roomikuratast."}
      ],
      "hull": [
        {"text": "Kõrge kereosa. Taga paremal paljudel versioonidel väline generaator eriseadmetele energia tootmiseks."},
        {"n": 2, "at": [0.24, 0.46], "text": "Suhteliselt lame masina esiosa. Lainemurdja esiosa all."},
        {"n": 3, "at2": [0.145, 0.43], "text": "Tagumine osa sirge, uks võib paikneda keskel või pisut vasakul."},
        {"n": 4, "at": [0.66, 0.31], "text": "Mootor juhi selja taga kere keskel ja vasakul."}
      ],
      "armament": [
        {"text": "Puudub."}
      ],
      "turret": [
        {"text": "Puudub."}
      ],
      "related": [
        {
          "label": "Näiteks kasutavad MT-LBu alusplatvormi",
          "models": [
            {"name": "PPRU-1/PPRU-M1", "cat": "PPRU-1/PPRU-M1"},
            {"name": "ZOOPARK-1", "cat": "ZOOPARK-1"},
            {"name": "1RL243 „RUBIKON“", "cat": "1RL243 Rubikon (MASRR)"},
            {"name": "R-330BM", "cat": "R-330BM (R-330 Mandat)"},
            {"name": "R-330BMV", "cat": "RB-301B (RB-301B Borisoglebsk-2)"},
            {"name": "R-330KMV", "cat": "R-300KMV (RB-301B Borisoglebsk-2)"},
            {"name": "R-378BMV", "cat": "R-378BMV (RB-301B Borisoglebsk-2)"},
            {"name": "R-934BMV", "cat": "R-934BMV (RB-301B Borisoglebsk-2)"},
            {"name": "R-325UMV", "cat": "R-325UMV (RB-301B Borisoglebsk-2)"},
            {"name": "SPR-2M „RTUT-BM“", "cat": "SPR-2M RTUT-BM"},
            {"name": "ARK-1M", "cat": "ARK-1"},
            {"name": "1V13", "cat": "1V13"},
            {"name": "1V15", "cat": "1V15"},
            {"name": "9S932-1 „BARNAUL-T“", "cat": "9S932-1 Barnaul-T"},
            {"name": "2S1", "cat": "2S1 Gvozdika"},
            {"name": "UR-77", "cat": "UR-77"},
            {"name": "2S34 „HOSTA“", "cat": "2S34 Hosta"}
          ]
        }
      ]
    },
    "BTR-60": {
      "photo": "Бронетраспортер_БТР-60.jpg", "crop": [0.07, 0.07, 0.97, 0.95],
      "photo2": "Memorial_complex_on_Victory_Square_in_Vitebsk_-_058.jpg", "crop2": [0.03, 0.33, 0.98, 0.87],
      "note": "Baasversioon üldiselt enam kasutuses ei ole. BTR-60 on aga alusplatvormiks mitmetele kasutuses olevatele erisoomukitele.",
      "wheels": [
        {"n": 1, "at": [0.67, 0.71], "at2": [0.55, 0.73], "text": "Neljateljeline ratasmasin."}
      ],
      "hull": [
        {"n": 2, "at": [0.21, 0.63], "text": "Tömp ninaosa, lainemurdja nina all."},
        {"n": 3, "at2": [0.2, 0.49], "text": "Kõrge kereosa, tagumine kereosa langeva nurga all. Mootorid kere tagumises osas."},
        {"n": 4, "at": [0.7, 0.4], "at2": [0.585, 0.52], "text": "Jalastumisluugid kere mõlemal küljel. Vasakul küljel paikneb keskel, paremal kere eespool."},
        {"n": 5, "at": [0.885, 0.375], "at2": [0.125, 0.525], "text": "Kaks summutit taga mõlemal küljel suunatud 45-kraadise nurgaga alla."},
        {"n": 6, "at": [0.62, 0.585], "at2": [[0.25, 0.655], [0.44, 0.65], [0.635, 0.655]], "text": "Mõlemal küljel 3× U-kujulist jalatuge rataste vahel."},
        {"text": "Kaheosaline sõukruvi kate."}
      ],
      "armament": [
        {"n": 7, "at": [0.385, 0.15], "at2": [0.665, 0.385], "text": "7,62mm või 14,5mm kuulipilduja."}
      ],
      "turret": [
        {"n": 8, "at": [0.51, 0.255], "at2": [0.55, 0.42], "text": "Ühekohaline väike torn."}
      ],
      "related": [
        {
          "label": "Näiteks kasutavad BTR-60 alusplatvormi",
          "models": [
            {"name": "R-145BM", "cat": "R-145BM"},
            {"name": "R-145BM1", "cat": "R-145BM1"},
            {"name": "1V18", "cat": "1V18"},
            {"name": "PU-12", "cat": "PU-12 (9S482)"}
          ]
        }
      ]
    },
    "BTR-70": {
      "photo": "2015-05-05._Репетиция_парада_Победы_086.jpg", "crop": [0.04, 0.15, 0.9, 0.93],
      "photo2": "Verkhnyaya_Pyshma_Tank_Museum_2012_0202.jpg", "crop2": [0, 0.13, 0.97, 0.95],
      "note": "Baasversioon üldiselt enam kasutuses ei ole. BTR-70 on aga alusplatvormiks mitmetele kasutuses olevatele erisoomukitele.",
      "wheels": [
        {"n": 1, "at": [0.26, 0.76], "at2": [0.665, 0.77], "text": "Neljateljeline ratasmasin."}
      ],
      "hull": [
        {"n": 2, "at": [0.68, 0.5], "at2": [0.11, 0.49], "text": "Nina teravam kui BTR-60, lainemurdja nina peal."},
        {"n": 3, "at": [0.23, 0.575], "at2": [0.725, 0.56], "text": "Jalastumisluugid kere keskel all rataste vahel."},
        {"n": 4, "at": [0.1, 0.46], "at2": [0.865, 0.47], "text": "Kaks summutit taga mõlemal küljel suunatud 60-kraadise nurgaga alla."},
        {"n": 5, "at": [[0.14, 0.595], [0.305, 0.6]], "at2": [[0.585, 0.575], [0.815, 0.56]], "text": "Mõlemal küljel 2× U-kujulist jalatuge rataste vahel."},
        {"text": "Tilgakujuline üheosaline sõukruvikate."}
      ],
      "armament": [
        {"n": 6, "at": [0.555, 0.21], "at2": [0.385, 0.255], "text": "7,62mm või 14,5mm kuulipilduja."}
      ],
      "turret": [
        {"n": 7, "at": [0.41, 0.34], "at2": [0.51, 0.345], "text": "Ühekohaline väike torn."}
      ],
      "related": [
        {
          "label": "Näiteks kasutavad BTR-70 alusplatvormi",
          "models": [
            {"name": "SPR-2", "cat": "SPR-2"}
          ]
        }
      ]
    },
    "BMD-2": {
      "photo": "BMD-2_-_137AirborneRegiment29.jpg", "crop": [0.06, 0.1, 0.98, 0.95],
      "photo2": "106th_Guards_Airborne_Division_%28394-27%29.jpg", "crop2": [0.08, 0.08, 0.9, 0.95],
      "wheels": [
        {"n": 1, "at": [0.32, 0.815], "text": "Viis „väikeste aukudega“ roomikuratast. Toestatud kitsas roomik."}
      ],
      "hull": [
        {"text": "Madal kereosa, kliirensi kõrgus on muudetav."},
        {"n": 2, "at2": [0.55, 0.58], "text": "„Paadikujuline“ esiosa, nina peal lainemurdja."},
        {"n": 3, "at": [0.72, 0.61], "text": "Tagaosa nurgaga, „kastikujuline“ sisselõige keresse."},
        {"n": 4, "at2": [[0.125, 0.55], [0.825, 0.595]], "text": "Tuled külgedel ees."},
        {"n": 5, "at": [[0.575, 0.735], [0.88, 0.735]], "text": "Mootor taga ja väljalaskeavad taga mõlemas nurgas."}
      ],
      "armament": [
        {"n": 6, "at": [0.22, 0.335], "at2": [0.71, 0.275], "text": "30mm pikk ja peenike automaatkahur."},
        {"n": 7, "at2": [0.285, 0.605], "text": "Ees paremal nurgas 7,62mm kuulipilduja."},
        {"text": "AT-4 Fagot või AT-5 Spandrel/Konkurs laskeseadmega ja JTTRK kinnituskoht asub torni peal."}
      ],
      "turret": [
        {"n": 8, "at": [0.45, 0.43], "at2": [0.42, 0.365], "text": "Väike ühekohaline torn."}
      ]
    },
    "BMD-4M": {
      "photo": "9may2015Moscow-25.jpg", "crop": [0.08, 0.1, 0.98, 0.97],
      "photo2": "BMD-4M_on_Engineering_Technologies_Forum_-_2010_show.jpg", "crop2": [0.04, 0.08, 0.96, 1],
      "wheels": [
        {"n": 1, "at": [0.77, 0.855], "at2": [0.76, 0.9], "text": "Viis süvendatud profiiliga roomikuratast. Toestatud kitsas roomik."}
      ],
      "hull": [
        {"text": "Keskmise kõrgusega kereosa, kliirensi kõrgus on muudetav."},
        {"n": 2, "at": [0.3, 0.59], "text": "Sirge esiosa, nina peal väike lainemurdja."},
        {"n": 3, "at2": [0.27, 0.66], "text": "Tagaosa sirge, „kastikujuline“ sisselõige keresse."},
        {"n": 4, "at2": [0.6, 0.67], "text": "Mootor taga ja väljalaskeava taga paremal küljel."},
        {"n": 5, "at": [[0.15, 0.53], [0.62, 0.51]], "text": "Tuled külgedel ees."}
      ],
      "armament": [
        {"n": 6, "at": [0.27, 0.37], "at2": [0.21, 0.235], "text": "Pearelv pikk 100mm kahur. Pearelva paremal küljel 30mm automaatkahur ja vasakul küljel 7,62mm kuulipilduja."}
      ],
      "turret": [
        {"n": 7, "at": [0.65, 0.42], "at2": [0.5, 0.45], "text": "Suur ja kandiline kahekohaline torn (ülem paremal, sihtur vasakul)."},
        {"n": 8, "at": [[0.425, 0.34], [0.605, 0.33]], "at2": [[0.42, 0.35], [0.625, 0.345]], "text": "Torni peal 2× sihikute kompleksi."}
      ]
    },
    "BTR-D": {
      "photo": "Vdvcompetition10.jpg", "crop": [0.04, 0.17, 0.97, 0.88],
      "photo2": "SlavicBrotherhood2020-25.jpg", "crop2": [0.29, 0.31, 0.97, 0.87],
      "wheels": [
        {"n": 1, "at": [0.7, 0.75], "at2": [0.53, 0.75], "text": "Kuus „väikeste aukudega“ roomikuratast. Toestatud kitsas roomik."}
      ],
      "hull": [
        {"text": "Madal kereosa, kliirensi kõrgus on muudetav."},
        {"n": 2, "at": [0.29, 0.46], "at2": [0.925, 0.57], "text": "Paadi kujuline esiosa, nina peal lainemurdja."},
        {"n": 3, "at2": [0.34, 0.56], "text": "Tagaosa nurgaga, „kastikujuline“ sisselõige keresse."},
        {"text": "Mootor taga ja väljalaskeavad taga mõlemas nurgas."},
        {"n": 4, "at": [0.53, 0.27], "text": "Kere peal keskel ees prožektor."},
        {"n": 5, "at": [[0.075, 0.41], [0.57, 0.44]], "text": "Tuled ees külgedel."},
        {"n": 6, "at": [0.865, 0.35], "text": "Baasversioonil 1× antenn kereosa taga vasakul."}
      ],
      "armament": [
        {"n": 7, "at": [0.39, 0.51], "text": "Mõlemas eesmises nurgas 7,62mm kuulipildujad."}
      ],
      "turret": [
        {"text": "Torn puudub, aga BTR-D on alusplatvormiks mitmetele erisoomukitele, millest osad on tornimooduliga."}
      ],
      "related": [
        {
          "label": "Näiteks kasutavad BTR-D alusplatvormi",
          "models": [
            {"name": "BTR-RD", "cat": "BTR-RD"},
            {"name": "BMD-1KSh", "cat": "BMD-1Ksh"},
            {"name": "2S9", "cat": "2S9 Nona"},
            {"name": "R-440 ODB", "cat": "R-440 ODB"},
            {"name": "1V119", "cat": "1V119"},
            {"name": "BREM-D", "cat": "BREM-D"},
            {"name": "BTR-ZD", "cat": "BTR-ZD"},
            {"name": "BTR-D + ZU-23-2", "cat": "BTR-D-ZU23"}
          ]
        }
      ]
    },
    "BTR-MDM": {
      "photo": "Army2016demo-018.jpg", "crop": [0.06, 0.12, 0.98, 0.9],
      "photo2": "БТР-МДМ.jpg", "crop2": [0.16, 0.33, 0.76, 0.79],
      "wheels": [
        {"n": 1, "at": [0.725, 0.73], "at2": [0.39, 0.72], "text": "Viis süvendatud profiiliga roomikuratast. Toestatud kitsas roomik."}
      ],
      "hull": [
        {"text": "Kõrge kereosa, kliirens on muudetav."},
        {"n": 2, "at": [0.28, 0.48], "at2": [0.71, 0.63], "text": "Sirge ja lame esiosa, nina peal väike lainemurdja."},
        {"n": 3, "at": [0.87, 0.36], "at2": [0.24, 0.525], "text": "Tagaosa sirge, „kastikujuline“ sisselõige keresse. Taga jalastumisluuk."},
        {"text": "Katusel 2× luuki."},
        {"n": 4, "at2": [0.235, 0.595], "text": "Mootor taga, väljalaskeava taga paremal küljel."},
        {"n": 5, "at": [[0.1, 0.455], [0.38, 0.47]], "at2": [[0.635, 0.535], [0.72, 0.525]], "text": "Ees 2×2 suitsugranaadiheitjat."},
        {"n": 6, "at": [0.495, 0.455], "text": "Tuled ees nurkades."}
      ],
      "armament": [
        {"n": 7, "at": [[0.61, 0.235], [0.45, 0.245]], "at2": [0.665, 0.435], "text": "Ülema positsiooni juures, vasakul ees 7,62mm kuulipilduja ja prožektor."},
        {"n": 8, "at": [0.175, 0.33], "text": "Paremal ees nurgas 7,62mm kuulipilduja."}
      ],
      "turret": [
        {"text": "Torn puudub."}
      ]
    },
    "2S1 Gvozdika": {
      "photo": "2S1_Gvozdika_2017-12-24.jpg", "crop": [0.1, 0.3, 0.9, 0.97],
      "photo2": "AmphibiousAssault2015-03.jpg", "crop2": [0.02, 0.15, 0.78, 0.93],
      "wheels": [
        {"n": 1, "at": [0.73, 0.86], "at2": [0.6, 0.745], "text": "Roomikmasin, 7 kinnist „lillemustriga“ roomikuratast. Vabalt toetuv roomik üle roomikurataste."}
      ],
      "hull": [
        {"n": 2, "at": [0.28, 0.63], "text": "Madala kõrgusega kereosa ja lauge esiosa."},
        {"n": 3, "at": [0.43, 0.6], "text": "Ees ninal rauatugi pearelvale"},
        {"n": 4, "at2": [0.21, 0.555], "text": "Taga 1× suur uks."},
        {"text": "Mootor ja väljalaskeava ees paremal."}
      ],
      "armament": [
        {"n": 5, "at": [0.455, 0.525], "at2": [0.535, 0.265], "text": "Pearelv 122mm. Pearelv suhteliselt lühike ning raua ots ei ulatu kere esiosast kaugemale."},
        {"n": 6, "at": [0.555, 0.42], "text": "Pearelva peal 2× kaetud amortisaatorit."}
      ],
      "turret": [
        {"n": 7, "at": [0.66, 0.5], "at2": [0.42, 0.4], "text": "Torn madal, kereosa keskosast pisut taga pool."}
      ]
    },
    "2S3 Akatsiya": {
      "photo": "2S3_Akatsiya_3261.jpg", "crop": [0, 0.07, 1, 0.95],
      "photo2": "CampCollection2018-06.jpg", "crop2": [0.33, 0.4, 1, 0.97],
      "wheels": [
        {"n": 1, "at": [0.27, 0.74], "text": "Roomikmasin, 6 kinnist „valuvelg“ roomikuratast, veermiku valem 1+1+4. Toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.705, 0.555], "text": "Madala kõrgusega kereosa ja lauge esiosa."},
        {"n": 3, "at2": [0.88, 0.7], "text": "Kere tagaosa sisselõikega ja kitsenev"},
        {"n": 4, "at2": [0.85, 0.84], "text": "Taga uksi ei ole, ainult luugid laskemoona sisse andmiseks."},
        {"n": 5, "at": [0.445, 0.625], "text": "Mootor ja väljalaskeava ees paremal."},
        {"n": 6, "at": [0.655, 0.455], "text": "Ees ninal rauatugi pearelvale."}
      ],
      "armament": [
        {"n": 7, "at": [0.56, 0.365], "at2": [0.44, 0.6], "text": "Pearelv 152mm. Raua ots ulatub kere esiosast kaugemale."},
        {"n": 8, "at": [0.475, 0.285], "text": "Pearelva peal 2× amortisaatorit."}
      ],
      "turret": [
        {"n": 9, "at": [0.28, 0.35], "at2": [0.78, 0.59], "text": "Torn keskmise kõrgusega, kereosa tagaosas, tagumise kereosaga joonel."},
        {"n": 10, "at": [0.17, 0.41], "text": "Torni paremal küljel meeskonnaluuk."}
      ]
    },
    "2S19 Msta": {
      "photo": "ParkPatriot2015part6-02.jpg", "crop": [0.04, 0, 0.96, 0.95],
      "photo2": "Army-2023_vehicle_showcase_09.jpg", "crop2": [0.08, 0.48, 0.93, 0.97],
      "titleAt": "bottom",
      "wheels": [
        {"n": 1, "at": [0.765, 0.82], "at2": [0.44, 0.895], "text": "Roomikmasin, 6 kinnist roomikuratast. Toestatud roomik. T-80 veermik."}
      ],
      "hull": [
        {"n": 2, "at": [0.68, 0.7], "at2": [0.55, 0.81], "text": "T-72 alusplatvorm."},
        {"n": 3, "at": [0.49, 0.545], "text": "Ees ninal suur rauatugi pearelvale."},
        {"text": "Mootor taga ja väljalase taga vasakul."}
      ],
      "armament": [
        {"n": 4, "at": [0.3, 0.245], "at2": [0.7, 0.625], "text": "Pearelv väga pikk 152mm."},
        {"n": 5, "at": [0.535, 0.35], "at2": [0.53, 0.635], "text": "Pearelva peal 2× amortisaatorit."},
        {"n": 6, "at": [0.585, 0.27], "at2": [0.475, 0.58], "text": "12,7mm raskekuulipilduja ees paremal luugil."}
      ],
      "turret": [
        {"n": 7, "at": [0.72, 0.355], "at2": [0.31, 0.7], "text": "Torn väga kõrge ja suur"},
        {"n": 8, "at": [0.8, 0.475], "at2": [0.425, 0.705], "text": "Meeskonna luugid mõlemal küljel."},
        {"n": 9, "at": [[0.385, 0.415], [0.625, 0.44]], "text": "Torni eesosas suitsugranaadiheitjad 3× mõlemal pool pearelva."},
        {"n": 10, "at2": [0.205, 0.65], "text": "Torni tagaosas laskemoona laadimismehhanism."}
      ]
    },
    "Mi-8": {
      "kind": "weft",
      "photo": "Mi-8_AMTSH.jpg",
      "wings": [
        {"n": 1, "at": [0.79, 0.235], "text": "Viie labaga rootor."},
        {"n": 2, "at": [0.433, 0.628], "text": "Relvakinnitused kere külgedel (mitte kõigil)."}
      ],
      "engine": [
        {"n": 3, "at": [0.735, 0.375], "text": "Kaks mootorit kere peal, ümmargused õhuvõtuavad kabiini kohal."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.81, 0.447], "text": "Pikk bussikujuline kere, ees klaasitud kabiin."},
        {"n": 5, "at": [0.534, 0.535], "text": "Kere küljel ümmargused aknad."},
        {"n": 6, "at": [0.548, 0.68], "text": "Kütusepaagid all kere külgedel."},
        {"n": 7, "at": [0.755, 0.729], "text": "Üks ratas nina all, kaks kere tagaosas."}
      ],
      "tail": [
        {"n": 8, "at": [0.145, 0.34], "text": "Kolme labaga rootor saba tipus."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), G-21"
    },
    "Mi-24/Mi-35": {
      "kind": "weft",
      "photo": "Mil_Mi-24...%2C_Russia_-_Air_Force_AN1773358.jpg",
      "wings": [
        {"n": 1, "at": [0.56, 0.24], "text": "Viie labaga rootor."},
        {"n": 2, "at": [0.44, 0.56], "text": "Lühikesed allapoole kaldu tiivad, kummagi all kuni kolm relvakinnitust."}
      ],
      "engine": [
        {"n": 3, "at": [0.39, 0.435], "text": "Kaks mootorit kere peal, ümmargused õhuvõtuavad kabiini kohal."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.155, 0.5], "text": "Suur kere. Kumera klaasiga kabiinid üksteise taga."},
        {"n": 5, "at": [0.335, 0.605], "text": "Kere küljel aknad."},
        {"n": 6, "at": [0.265, 0.69], "text": "Kahekordne ratas nina all, kummalgi pool kere all üks ratas."}
      ],
      "tail": [
        {"n": 7, "at": [0.845, 0.385], "text": "Rootor saba vasakul küljel."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), G-22; Wikipedia: Mil Mi-24; Aerospaceweb: Mi-24"
    },
    "Mi-28": {
      "kind": "weft",
      "photo": "Russian_Air_Force%2C_RF-13489%2C_Mil_Mi-28NM_%2849581609382%29.jpg",
      "wings": [
        {"n": 1, "at": [0.6, 0.235], "text": "Viie labaga rootor."},
        {"n": 2, "at": [0.409, 0.262], "text": "Kerajas radar rootori kohal (mitte kõigil)."},
        {"n": 3, "at": [0.452, 0.512], "text": "Lühikesed tiivad, kummagi all kaks relvakinnitust."}
      ],
      "engine": [
        {"n": 4, "at": [0.535, 0.43], "text": "Kaks mootorit eraldi kere ülaosa külgedel, väljalase alla suunatud."}
      ],
      "fuselage": [
        {"n": 5, "at": [0.3, 0.4], "text": "Kitsas kere. Kabiinid astmeliselt üksteise taga."},
        {"n": 6, "at": [0.225, 0.64], "text": "Kahur nina all."},
        {"n": 7, "at": [0.877, 0.59], "text": "Kaks ratast ees, väike ratas saba all."}
      ],
      "tail": [
        {"n": 8, "at": [0.885, 0.4], "text": "X-kujuline rootor saba paremal küljel."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), G-24"
    },
    "Ka-52": {
      "kind": "weft",
      "photo": "Kamov_Ka-52.jpg",
      "wings": [
        {"n": 1, "at": [0.47, 0.25], "text": "Kaks kolme labaga rootorit üksteise kohal."},
        {"n": 2, "at": [0.72, 0.445], "text": "Lühikesed tiivad, kummagi all kolm relvakinnitust. Tiibade otstes konteinerid."}
      ],
      "engine": [
        {"n": 3, "at": [0.605, 0.365], "text": "Kaks mootorit kõrgel kere külgedel, tiibade kohal."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.452, 0.36], "text": "Meeskond istub kõrvuti."},
        {"n": 5, "at": [0.36, 0.45], "text": "Suur ümar nina."},
        {"n": 6, "at": [0.385, 0.6], "text": "Kerajas sihik nina all."}
      ],
      "tail": [
        {"n": 7, "at": [0.69, 0.36], "text": "Kõrge kandilise tipuga saba. Sabarootorit pole."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), G-17"
    },
    "Ka-29": {
      "kind": "weft",
      "photo": "NavalFlyingAce2018-18.jpg",
      "wings": [
        {"n": 1, "at": [0.44, 0.335], "text": "Kaks kolme labaga rootorit üksteise kohal."},
        {"n": 2, "at": [0.405, 0.685], "text": "Kere kummalgi küljel kaks relvakinnitust (pole alati küljes)."}
      ],
      "engine": [
        {"n": 3, "at": [0.645, 0.42], "text": "Kaks mootorit kere peal, ümmargused õhuvõtuavad kabiini kohal."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.725, 0.51], "text": "Lai kabiin, esiaknad tasased."},
        {"n": 5, "at": [0.72, 0.665], "text": "Ninal must ümar kate."},
        {"n": 6, "at": [0.598, 0.81], "text": "Neli ratast."}
      ],
      "tail": [
        {"n": 7, "at": [0.055, 0.5], "text": "Lühike saba kahe kiiluga. Sabarootorit pole."}
      ]
    },
    "Ka-27": {
      "kind": "weft",
      "photo": "A_Russian_Helix_KA-27_%28cropped%29.jpg",
      "wings": [
        {"n": 1, "at": [0.45, 0.37], "text": "Kaks kolme labaga rootorit üksteise kohal."}
      ],
      "engine": [
        {"n": 2, "at": [0.71, 0.525], "text": "Kaks mootorit kere peal, ümmargused õhuvõtuavad kabiini kohal."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.82, 0.6], "text": "Kandiline kere, kumerate akendega kabiin. Lendurid istuvad kõrvuti."},
        {"n": 4, "at": [0.735, 0.845], "text": "Suur ümar radarikate nina all."},
        {"n": 5, "at": [0.5, 0.885], "text": "Neli ratast."}
      ],
      "tail": [
        {"n": 6, "at": [0.04, 0.56], "text": "Lühike saba kahe kiiluga. Sabarootorit pole."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), G-16"
    },
    "Ka-31": {
      "kind": "weft",
      "photo": "Russian_Navy_Kamov_Ka-31.jpg",
      "wings": [
        {"n": 1, "at": [0.45, 0.28], "text": "Kaks kolme labaga rootorit üksteise kohal."}
      ],
      "engine": [
        {"n": 2, "at": [0.69, 0.35], "text": "Kaks mootorit kere peal, ümmargused õhuvõtuavad kabiini kohal."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.725, 0.68], "text": "Suur lame radariantenn kere all, töö ajal alla pööratud."},
        {"n": 4, "at": [0.775, 0.43], "text": "Lai kabiin, esiaknad tasased. Ninal must ümar kate."}
      ],
      "tail": [
        {"n": 5, "at": [0.095, 0.53], "text": "Lühike saba kahe kiiluga. Sabarootorit pole."}
      ]
    },
    "Mi-26": {
      "kind": "weft",
      "photo": "Mil_Mi-26_Halo_88_blue_%288594011266%29.jpg",
      "wings": [
        {"n": 1, "at": [0.84, 0.37], "text": "Kaheksa labaga rootor, kõrgendil kere kohal."}
      ],
      "engine": [
        {"n": 2, "at": [0.72, 0.42], "text": "Kaks mootorit kere peal, ümmargused õhuvõtuavad kabiini kohal."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.567, 0.55], "text": "Väga suur ja pikk bussikujuline kere."},
        {"n": 4, "at": [0.43, 0.61], "text": "Kere tagaosa tõuseb saba poole."},
        {"n": 5, "at": [0.61, 0.68], "text": "Kahekordsed rattad: üks paar nina all, kaks paari kere all."}
      ],
      "tail": [
        {"n": 6, "at": [0.185, 0.3], "text": "Suur viie labaga rootor saba paremal küljel."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), G-23"
    },
    "Ansat": {
      "kind": "weft",
      "photo": "Helicopter_-_MAKS_2009.jpg",
      "wings": [
        {"n": 1, "at": [0.77, 0.11], "text": "Nelja labaga rootor."}
      ],
      "engine": [
        {"n": 2, "at": [0.325, 0.26], "text": "Kaks mootorit kere peal, väljalasketorud taga."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.8, 0.37], "text": "Väike ümar kere, suured esiaknad."},
        {"n": 4, "at": [0.488, 0.476], "text": "Kere küljel suured nelinurksed aknad."},
        {"n": 5, "at": [0.83, 0.83], "text": "Üks ratas nina all, kaks kere tagaosas."}
      ],
      "tail": [
        {"n": 6, "at": [0.072, 0.64], "text": "Saba külgedel kaks kiilu."}
      ]
    },
    "Su-27": {
      "kind": "weft",
      "plane": true,
      "photo": "Su-27SM3_in_flight%2C_Celebration_of_the_100th_anniversary_of_Russian_Air_Force.jpg",
      "wings": [
        {"n": 1, "at": [0.575, 0.619], "text": "Tiiva esiserv ulatub piki keret kabiinini. Esitiibu pole."},
        {"n": 2, "at": [0.321, 0.863], "text": "Tiivaotstes raketikinnitused või konteinerid."}
      ],
      "engine": [
        {"n": 3, "at": [0.152, 0.678], "text": "Kaks mootorit kere tagaosas, üksteisest eraldi."},
        {"n": 4, "at": [0.479, 0.74], "text": "Kandilised õhuvõtuavad tiibade all, serva alaosas sakk."}
      ],
      "fuselage": [
        {"n": 5, "at": [0.658, 0.546], "text": "Üks iste (mõnel kaks üksteise taga)."},
        {"n": 6, "at": [0.8, 0.594], "text": "Pikk terav nina."},
        {"n": 7, "at": [0.471, 0.576], "text": "Kabiini taga kere peal suur õhupidur."},
        {"text": "Üks ratas nina all."}
      ],
      "tail": [
        {"n": 8, "at": [0.218, 0.65], "text": "Kaks kiilu mootorite välisküljel, tipud kaldu."},
        {"n": 9, "at": [0.071, 0.644], "text": "Mootorite vahel pikk sabakoonus."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), B-14; Aircraft Recognition Guide; Wikipedia: Sukhoi Su-27"
    },
    "Su-30": {
      "kind": "weft",
      "plane": true,
      "photo": "SU-30_%283826383261%29.jpg",
      "wings": [
        {"n": 1, "at": [0.329, 0.535], "text": "Tiiva esiserv ulatub piki keret kabiinini."},
        {"n": 2, "at": [0.427, 0.356], "text": "Väikesed esitiivad tiibade ees (mitte kõigil)."},
        {"n": 3, "at": [0.579, 0.124], "text": "Tiivaotstes raketikinnitused või konteinerid."}
      ],
      "engine": [
        {"n": 4, "at": [0.783, 0.435], "text": "Kaks mootorit kere tagaosas, üksteisest eraldi. Väljalasked on liigutatavad (mitte kõigil)."},
        {"text": "Kandilised õhuvõtuavad tiibade all, serva alaosas sakk."}
      ],
      "fuselage": [
        {"n": 5, "at": [0.25, 0.456], "text": "Kaks istet üksteise taga."},
        {"n": 6, "at": [0.117, 0.5], "text": "Pikk terav nina."}
      ],
      "tail": [
        {"n": 7, "at": [0.667, 0.538], "text": "Kaks kiilu mootorite välisküljel."},
        {"n": 8, "at": [0.842, 0.497], "text": "Mootorite vahel pikk sabakoonus."}
      ],
      "source": "GlobalMilitary.net: Su-30 variants; Migflug: Su-30"
    },
    "Sukhoi Su-33": {
      "kind": "weft",
      "plane": true,
      "photo": "Russian_Air_Force_Sukhoi_Su-33_Bubin-1.jpg",
      "wings": [
        {"n": 1, "at": [0.7, 0.344], "text": "Tiiva esiserv ulatub piki keret kabiinini."},
        {"n": 2, "at": [0.508, 0.26], "text": "Väikesed esitiivad tiibade ees."},
        {"n": 3, "at": [0.212, 0.165], "text": "Tiivaotstes raketikinnitused või konteinerid."},
        {"text": "Tiivad käivad kokku (näha maas ja laevatekil)."}
      ],
      "engine": [
        {"n": 4, "at": [0.25, 0.688], "text": "Kaks mootorit kere tagaosas, üksteisest eraldi."},
        {"n": 5, "at": [0.463, 0.375], "text": "Kandilised õhuvõtuavad tiibade all, serva alaosas sakk."}
      ],
      "fuselage": [
        {"n": 6, "at": [0.733, 0.181], "text": "Üks iste."},
        {"n": 7, "at": [0.875, 0.168], "text": "Pikk terav nina."},
        {"n": 8, "at": [0.613, 0.494], "text": "Kahekordne ratas nina all."}
      ],
      "tail": [
        {"n": 9, "at": [0.196, 0.444], "text": "Kaks kiilu mootorite välisküljel."},
        {"n": 10, "at": [0.183, 0.665], "text": "Pidurduskonks mootorite vahel."},
        {"text": "Mootorite vahel lühike sabakoonus."}
      ],
      "source": "Wikipedia: Sukhoi Su-33; Migflug: Su-33; Aircraft Recognition Guide"
    },
    "Sukhoi Su-35": {
      "kind": "weft",
      "plane": true,
      "photo": "MAKS_Airshow_2015_%2820615630784%29.jpg",
      "wings": [
        {"n": 1, "at": [0.417, 0.519], "text": "Tiiva esiserv ulatub piki keret kabiinini. Esitiibu enamasti pole."},
        {"n": 2, "at": [0.582, 0.138], "text": "Tiivaotstes raketikinnitused või konteinerid."}
      ],
      "engine": [
        {"n": 3, "at": [0.846, 0.613], "text": "Kaks mootorit kere tagaosas, üksteisest eraldi."},
        {"text": "Kandilised õhuvõtuavad tiibade all, serva alaosas sakk."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.254, 0.406], "text": "Üks iste."},
        {"n": 5, "at": [0.062, 0.435], "text": "Pikk terav nina."},
        {"text": "Kahekordne ratas nina all."},
        {"text": "Kabiini taga õhupidurit enamasti pole."}
      ],
      "tail": [
        {"n": 6, "at": [0.75, 0.581], "text": "Kaks kiilu mootorite välisküljel, tipud sirgelt lõigatud."},
        {"n": 7, "at": [0.917, 0.552], "text": "Mootorite vahel pikk sabakoonus."}
      ],
      "source": "Checksix: Su-27 Flanker; Migflug: Su-35; Wikipedia: Sukhoi Su-35; Aircraft Recognition Guide"
    },
    "Su-34": {
      "kind": "weft",
      "plane": true,
      "photo": "Russian_Air_Force_Sukhoi_Su-34_Beltyukov-1.jpg",
      "wings": [
        {"n": 1, "at": [0.613, 0.469], "text": "Tiiva esiserv ulatub piki keret kabiinini."},
        {"n": 2, "at": [0.446, 0.475], "text": "Väikesed esitiivad tiibade ees."},
        {"n": 3, "at": [0.05, 0.59], "text": "Tiivaotstes raketikinnitused või konteinerid."}
      ],
      "engine": [
        {"n": 4, "at": [0.533, 0.645], "text": "Kaks mootorit, kandilised õhuvõtuavad tiibade all, serva alaosas sakk."}
      ],
      "fuselage": [
        {"n": 5, "at": [0.688, 0.322], "text": "Kaks istet kõrvuti."},
        {"n": 6, "at": [0.758, 0.412], "text": "Lai ja lame nina."},
        {"n": 7, "at": [0.408, 0.751], "text": "Kummagi tiiva all kaks ratast üksteise taga."}
      ],
      "tail": [
        {"n": 8, "at": [0.333, 0.393], "text": "Kaks kiilu."},
        {"text": "Mootorite vahel pikk ja jäme sabakoonus."}
      ],
      "source": "Wikipedia: Sukhoi Su-34; GlobalSecurity: Su-34; Army Recognition: Su-34; Aircraft Recognition Guide"
    },
    "Su-57": {
      "kind": "weft",
      "plane": true,
      "photo": "Sukhoi_Su-57_bn058_Kubinka_2020.jpg",
      "wings": [
        {"n": 1, "at": [0.207, 0.55], "text": "Suured kolmnurksed tiivad."}
      ],
      "engine": [
        {"n": 2, "at": [0.275, 0.469], "text": "Kaks mootorit üksteisest kaugel."},
        {"n": 3, "at": [0.15, 0.403], "text": "Kaldus servadega õhuvõtuavad tiibade esiservade all."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.233, 0.369], "text": "Lai ja lapik kere, mis läheb sujuvalt tiibadeks üle."}
      ],
      "tail": [
        {"n": 5, "at": [0.331, 0.431], "text": "Mootorite vahel sabakoonus."},
        {"text": "Kaks väikest väljapoole kaldu kiilu."}
      ],
      "source": "Aircraftpilots.com: Su-57; Migflug: Su-57"
    },
    "MiG-29": {
      "kind": "weft",
      "plane": true,
      "photo": "Russia_-_Air_Force_Mikoyan-Gurevich_MiG-29_%289-13%29_31_red_%283103700391%29.jpg",
      "wings": [
        {"n": 1, "at": [0.392, 0.435], "text": "Tiiva esiserv ulatub piki keret kabiinini."},
        {"n": 2, "at": [0.467, 0.372], "text": "Tiibade peal ribidega täiendavad õhuvõtuavad (mitte kõigil)."}
      ],
      "engine": [
        {"n": 3, "at": [0.446, 0.594], "text": "Kaks mootorit kere all. Õhuvõtuavade serv on kaldu, sakki pole."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.321, 0.318], "text": "Üks iste (mõnel kaks üksteise taga)."},
        {"n": 5, "at": [0.125, 0.412], "text": "Terav nina veidi allapoole kaldu."}
      ],
      "tail": [
        {"n": 6, "at": [0.887, 0.375], "text": "Kaks väljapoole kaldu kiilu."},
        {"n": 7, "at": [0.883, 0.575], "text": "Mootorite vahel sabakoonust pole."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), A-25; Migflug: MiG-29 intake doors; Wikipedia: Mikoyan MiG-29"
    },
    "MiG-31": {
      "kind": "weft",
      "plane": true,
      "photo": "Russian_Air_Force_Mikoyan-Gurevich_MiG-31P.jpg",
      "wings": [
        {"n": 1, "at": [0.783, 0.563], "text": "Tiivad on veidi allapoole kaldu."}
      ],
      "engine": [
        {"n": 2, "at": [0.358, 0.629], "text": "Suured kandilised õhuvõtuavad kere külgedel."},
        {"n": 3, "at": [0.908, 0.427], "text": "Kaks suurt mootorit kõrvuti kere tagaosas."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.321, 0.487], "text": "Kaks istet üksteise taga."},
        {"n": 5, "at": [0.117, 0.598], "text": "Pikk terav nina."}
      ],
      "tail": [
        {"n": 6, "at": [0.867, 0.375], "text": "Kaks väljapoole kaldu kiilu."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), B-11"
    },
    "Su-24": {
      "kind": "weft",
      "plane": true,
      "photo": "Sukhoi_Su-24_inflight_Mishin.jpg",
      "wings": [
        {"n": 1, "at": [0.283, 0.577], "text": "Muudetava nurgaga tiivad kere ülaosas."}
      ],
      "engine": [
        {"n": 2, "at": [0.579, 0.6], "text": "Kaks mootorit kere sees. Kandilised õhuvõtuavad kere külgedel, veidi kabiinist tagapool."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.692, 0.463], "text": "Kaks istet kõrvuti."},
        {"n": 4, "at": [0.833, 0.525], "text": "Terav nina."}
      ],
      "tail": [
        {"n": 5, "at": [0.171, 0.394], "text": "Üks suur kiil."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), A-32; Wikipedia: Sukhoi Su-24"
    },
    "Su-25": {
      "kind": "weft",
      "plane": true,
      "photo": "Sukhoi_Su-25_of_the_Russian_Air_Force_landing_at_Vladivostok_%288683076150%29.jpg",
      "wings": [
        {"n": 1, "at": [0.658, 0.449], "text": "Peaaegu sirged tiivad kere ülaosas."},
        {"n": 2, "at": [0.908, 0.436], "text": "Konteinerid tiivaotstes."}
      ],
      "engine": [
        {"n": 3, "at": [0.442, 0.474], "text": "Kaks mootorit kere külgedel tiibade all, ümmargused õhuvõtuavad."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.287, 0.363], "text": "Üks iste (mõnel kaks üksteise taga)."},
        {"n": 5, "at": [0.073, 0.451], "text": "Nina otsas kaks peenikest andurit ning laserkaugusmõõtja või kaamera aken (sõltub mudelist)."}
      ],
      "tail": [
        {"n": 6, "at": [0.733, 0.372], "text": "Üks kiil."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), A-33; Army Recognition: Su-25; Wikipedia: Sukhoi Su-25"
    },
    "Yak-130 Mitten": {
      "kind": "weft",
      "plane": true,
      "photo": "Yakovlev_Yak-130.jpg",
      "wings": [
        {"n": 1, "at": [0.575, 0.403], "text": "Konteinerid tiivaotstes."},
        {"n": 2, "at": [0.354, 0.515], "text": "Tiiva esiserv ulatub piki keret kabiinini."}
      ],
      "engine": [
        {"n": 3, "at": [0.388, 0.593], "text": "Kaks mootorit, õhuvõtuavad tiibade all kere külgedel."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.333, 0.427], "text": "Kaks istet üksteise taga, tagumine kõrgemal."}
      ],
      "tail": [
        {"n": 5, "at": [0.792, 0.475], "text": "Üks kiil."},
        {"n": 6, "at": [0.763, 0.715], "text": "Sabatiibade esiservas kere lähedal väike sisselõige."}
      ],
      "source": "Wikipedia: Yakovlev Yak-130; Migflug: Yak-130"
    },
    "L-39 Albatros": {
      "kind": "weft",
      "plane": true,
      "photo": "ParkPatriot2015part9-16.jpg",
      "wings": [
        {"n": 1, "at": [0.25, 0.589], "text": "Sirged tiivad kere allosas."},
        {"n": 2, "at": [0.037, 0.547], "text": "Kütusepaagid tiivaotstes."}
      ],
      "engine": [
        {"n": 3, "at": [0.39, 0.487], "text": "Üks mootor kere sees, õhuvõtuavad kere külgedel kabiini taga."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.554, 0.434], "text": "Kaks istet üksteise taga, tagumine kõrgemal."},
        {"n": 5, "at": [0.871, 0.64], "text": "Terav nina."}
      ],
      "tail": [
        {"n": 6, "at": [0.357, 0.41], "text": "Üks kiil."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), A-19; Army Recognition: L-39"
    },
    "BMP-T": {
      "platform": "T-72",
      "photo": "Terminator_(40115444250).jpg",
      "wheels": [
        {"n": 1, "at": [0.621, 0.82], "text": "Kuus „valuvelg“ tüüpi roomikuratast nagu T-72-l."}
      ],
      "hull": [
        {"n": 2, "at": [0.275, 0.441], "text": "Torni ees mõlemal pool juhti luuk ja vaatlusseadmed (granaadiheitjate laskurid)."},
        {"n": 3, "at": [0.963, 0.682], "text": "Kere taga ja külgede tagaosas kaitsevõre."},
        {"n": 4, "at": [0.908, 0.438], "text": "Taga mõlemas nurgas kandiline kast."},
        {"text": "Küljed kaetud aktiivsoomuse Relikt plokkidega."}
      ],
      "armament": [
        {"n": 5, "at": [0.454, 0.278], "text": "Kaks 30 mm automaatkahurit 2A42 kõrvuti."},
        {"n": 6, "at": [0.754, 0.355], "text": "Kummalgi pool torni kaks 9M120 Ataka JTTR-i, enamasti soomuskatte sees."},
        {"n": 7, "at": [0.546, 0.583], "text": "Kere esiosas mõlemal pool 30 mm automaatgranaadiheitja."}
      ],
      "turret": [
        {"n": 8, "at": [0.658, 0.437], "text": "Kitsas mehitamata torn, relvad on torni peal ja külgedel väljas."},
        {"n": 9, "at": [0.69, 0.238], "text": "Torni peal kõrge ülema panoraamsihik."},
        {"n": 10, "at": [0.765, 0.487], "text": "Suitsugranaadiheitjad torni külgedel all."}
      ],
      "source": "Wikipedia: BMPT Terminator"
    },
    "BMP-1AM Basurmanin": {
      "platform": "BMP-1",
      "photo": "images/ifv/bmp1am.jpg",
      "wheels": [
        {"n": 1, "at": [0.747, 0.717], "text": "BMP-1 veermik: kuus roomikuratast, toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.194, 0.397], "text": "BMP-1 kere: terav nina, nina peal ribid."},
        {"text": "Torni taga kere laes 4 luuki nagu BMP-1-l."}
      ],
      "armament": [
        {"n": 3, "at": [0.448, 0.211], "text": "Pikk ja peenike 30 mm automaatkahur 2A72 (BMP-1-l lühike ja jäme 73 mm kahur)."},
        {"text": "JTTRK kinnitust tornil pole."}
      ],
      "turret": [
        {"n": 4, "at": [0.598, 0.338], "text": "BTR-82A ühekohaline torn, BMP-1 tornist palju kõrgem."},
        {"n": 5, "at": [0.652, 0.308], "text": "Kahuri külgedel kõrged nurgelised soomuskatted, parempoolses 7,62 mm kuulipilduja."},
        {"n": 6, "at": [0.592, 0.207], "text": "Suitsugranaadiheitjad kahel pool kahurit."}
      ],
      "source": "Tank Encyclopedia: BMP-1AM; GlobalSecurity: BMP-1AM Basurmanin"
    },
    "BMP-2M Berežok": {
      "platform": "BMP-2",
      "photo": "BMP-2_with_modernized_turret_at_Engineering_Technologies_2012_02.jpg",
      "wheels": [
        {"n": 1, "at": [0.208, 0.876], "text": "BMP-2 veermik: kuus roomikuratast, toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.667, 0.468], "text": "BMP-2 kere: terav nina, nina peal ribid."}
      ],
      "armament": [
        {"n": 3, "at": [0.575, 0.282], "text": "Pikk ja peenike 30 mm automaatkahur 2A42 nagu BMP-2-l."},
        {"n": 4, "at": [0.15, 0.338], "text": "Kummalgi pool torni kaks 9M133 Kornet JTTR-i."},
        {"n": 5, "at": [0.283, 0.219], "text": "Torni tagaosas peal 30 mm automaatgranaadiheitja."}
      ],
      "turret": [
        {"n": 6, "at": [0.279, 0.388], "text": "BMP-2 suur kahekohaline torn, millele on lisatud raketid, granaadiheitja ja sihikud."},
        {"n": 7, "at": [0.179, 0.257], "text": "Paremal üleval ülema sihik."},
        {"n": 8, "at": [0.457, 0.223], "text": "Vasakul suur kandiline laskuri sihik."},
        {"n": 9, "at": [0.393, 0.375], "text": "Suitsugranaadiheitjad 3 + 3 torni esiküljel."}
      ],
      "source": "WeaponSystems.net: BMP-2M; Army Technology: BMP-2M"
    },
    "MT-LBMB": {
      "platform": "MT-LB",
      "photo": "MT-LBM_6MB_-_Bronnitsy221.jpg",
      "wheels": [
        {"n": 1, "at": [0.275, 0.821], "text": "MT-LB veermik: kuus kinnist roomikuratast, vabalt toetuv roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.667, 0.615], "text": "MT-LB kere: madal, esiosa astmega kitsenev, lainemurdja."},
        {"n": 3, "at": [0.542, 0.375], "text": "MT-LB väikest kuulipildujatorni ees paremal pole, seal on seenekujuline õhufilter."}
      ],
      "armament": [
        {"n": 4, "at": [0.412, 0.151], "text": "Pikk ja peenike 30 mm automaatkahur 2A72."},
        {"n": 5, "at": [0.218, 0.221], "text": "Torni paremal küljel nurgelises kastis 7,62 mm kuulipilduja."}
      ],
      "turret": [
        {"n": 6, "at": [0.329, 0.371], "text": "BTR-80A ühekohaline torn kere tagumises pooles."},
        {"n": 7, "at": [0.321, 0.168], "text": "Kahuri kohal ümmargune prožektor."},
        {"n": 8, "at": [0.396, 0.283], "text": "Suitsugranaadiheitjad 3 + 3 kahel pool kahurit."}
      ],
      "source": "Militarnyi: MT-LB 6MB; Army Recognition: MT-LB"
    },
    "BMD-1": {
      "photo": "Vdvcompetition11.jpg",
      "wheels": [
        {"n": 1, "at": [0.375, 0.811], "text": "Viis „väikeste aukudega“ roomikuratast. Toestatud kitsas roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.821, 0.517], "text": "„Paadikujuline“ esiosa, nina peal lainemurdja."},
        {"n": 3, "at": [0.104, 0.568], "text": "Tagaosa nurgaga, „kastikujuline“ sisselõige keresse."},
        {"n": 4, "at": [0.679, 0.468], "text": "Kohe torni ees luugid: juht keskel, ülem vasakul, kuulipildur paremal."},
        {"text": "Madal kereosa, kliirensi kõrgus on muudetav."},
        {"text": "Mootor taga."}
      ],
      "armament": [
        {"n": 5, "at": [0.725, 0.239], "text": "Lühike ja jäme 73 mm kahur 2A28 „Grom“."},
        {"text": "Kaks 7,62 mm kuulipildujat, üks kummaski kere esinurgas."},
        {"text": "BMD-1: 9M14 Malyutka JTTR kahuri peal. BMD-1P: JTTRK laskeseade torni peal."}
      ],
      "turret": [
        {"n": 6, "at": [0.492, 0.411], "text": "Väike ühekohaline torn, sama mis BMP-1-l."},
        {"text": "Torn on kere esiosas."}
      ],
      "source": "Wikipedia: BMD-1"
    },
    "2S9 Nona": {
      "platform": "BTR-D",
      "photo": "2S9_Nona-S.png",
      "wheels": [
        {"n": 1, "at": [0.694, 0.753], "text": "BTR-D veermik: kuus „väikeste aukudega“ roomikuratast, toestatud kitsas roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.163, 0.583], "text": "BTR-D kere: madal, „paadikujuline“ esiosa."},
        {"text": "BTR-D kere: tagaosas „kastikujuline“ sisselõige."}
      ],
      "armament": [
        {"n": 3, "at": [0.25, 0.347], "text": "Lühike ja jäme 120 mm miinipilduja 2A51, suudmepidurit pole."}
      ],
      "turret": [
        {"n": 4, "at": [0.67, 0.36], "text": "Suur kõrge torn, mis läheb ülespoole kitsamaks."},
        {"n": 5, "at": [0.545, 0.42], "text": "Torni esiosas küljel ümar kumerus."},
        {"n": 6, "at": [0.569, 0.29], "text": "Torni peal ees vasakul silindriline sihik."}
      ],
      "source": "Army Recognition: 2S9 Nona-S; Wikipedia: 2S9 Nona"
    },
    "2S23 NONA-SVK": {
      "platform": "BTR-80",
      "photo": "ParkPatriot2015part5-65.jpg",
      "wheels": [
        {"n": 1, "at": [0.421, 0.688], "text": "BTR-80 veermik: neli telge."}
      ],
      "hull": [
        {"n": 2, "at": [0.817, 0.444], "text": "BTR-80 kere: summutid taga mõlemas nurgas."}
      ],
      "armament": [
        {"n": 3, "at": [0.192, 0.34], "text": "Lühike ja jäme 120 mm miinipilduja 2A60, suudmepidurit pole."}
      ],
      "turret": [
        {"n": 4, "at": [0.44, 0.41], "text": "Suur kõrge torn kere esiosas, BTR-80 tornist palju suurem."},
        {"n": 5, "at": [0.492, 0.312], "text": "Torni peal vasakul ülema kõrgem ümar luuk."},
        {"n": 6, "at": [0.354, 0.39], "text": "Suitsugranaadiheitjad 3 + 3 torni esiküljel."}
      ],
      "source": "Army Technology: 2S23 Nona-SVK"
    },
    "2S34 Hosta": {
      "platform": "2S1 Gvozdika",
      "photo": "Army2016demo-056.jpg",
      "wheels": [
        {"n": 1, "at": [0.671, 0.721], "text": "2S1 veermik: seitse „lillemustriga“ roomikuratast, vabalt toetuv roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.25, 0.609], "text": "2S1 kere: madal, esiosa lauge."}
      ],
      "armament": [
        {"n": 3, "at": [0.358, 0.427], "text": "120 mm suurtükk 2A80-1, toru pikem kui 2S1-l."},
        {"n": 4, "at": [0.215, 0.45], "text": "Suur kandiline suudmepidur."},
        {"n": 5, "at": [0.69, 0.265], "text": "Torni peal 7,62 mm kuulipilduja."}
      ],
      "turret": [
        {"n": 6, "at": [0.8, 0.35], "text": "2S1 torn: madal, kere tagaosas."},
        {"n": 7, "at": [0.667, 0.397], "text": "Suitsugranaadiheitjad 3 + 3 torni esiosas (2S1-l pole)."}
      ],
      "source": "WeaponSystems.net: 2S34 Hosta; Army Recognition: 2S34 Hosta"
    },
    "2S4 Tjulpan": {
      "photo": "2S4_Tyulpan_ARMY-2022.jpg",
      "wheels": [
        {"n": 1, "at": [0.522, 0.746], "text": "Kuus „valuvelg“ roomikuratast, eesmiste rataste vahed suuremad. Toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.096, 0.613], "text": "Nina ees sahk."}
      ],
      "armament": [
        {"n": 3, "at": [0.567, 0.388], "text": "Väga jäme 240 mm miinipilduja 2B8 lamab sõidu ajal kere peal."},
        {"n": 4, "at": [0.895, 0.375], "text": "Miinipilduja suur alusplaat kere taga."},
        {"text": "Laskeasendis on alusplaat kere taga maas ja toru suunatud tahapoole."}
      ],
      "turret": [
        {"n": 5, "at": [0.454, 0.475], "text": "Väike torn ees vasakul (ülema positsioonil), peal 7,62 mm kuulipilduja."},
        {"text": "Pearelval torni pole."}
      ],
      "source": "Army Recognition: 2S4 Tyulpan; Wikipedia: 2S4 Tyulpan"
    },
    "2S5 Giatsint-S": {
      "photo": "2S5_Giatsint-S.jpg",
      "wheels": [
        {"n": 1, "at": [0.287, 0.609], "text": "Kuus „valuvelg“ roomikuratast. Toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.683, 0.533], "text": "Nina all sahk."},
        {"text": "Kere taga suur tugisahk, mis lastakse laskmise ajaks maha."}
      ],
      "armament": [
        {"n": 3, "at": [0.583, 0.211], "text": "Väga pikk 152 mm kahur 2A37, ulatub kere ninast kaugele ette."},
        {"n": 4, "at": [0.747, 0.163], "text": "Pikk suudmepidur, mitu ava järjest."}
      ],
      "turret": [
        {"n": 5, "at": [0.19, 0.262], "text": "Torn puudub, kahur on lahtiselt kere tagaosas."},
        {"n": 6, "at": [0.533, 0.317], "text": "Väike torn ees vasakul (ülema positsioonil), peal 7,62 mm kuulipilduja."}
      ],
      "source": "FAS: 2S5; Army Recognition: 2S5 Giatsint-S"
    },
    "2S7 Pion": {
      "photo": "Army-2018-29.jpg",
      "wheels": [
        {"n": 1, "at": [0.157, 0.828], "text": "Seitse roomikuratast. Toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.533, 0.7], "text": "Kandiline soomuskabiin kere ees, ulatub roomikutest ettepoole."},
        {"n": 3, "at": [0.452, 0.608], "text": "Kabiini ees kaks akent, mida saab luugiga katta."},
        {"n": 4, "at": [0.104, 0.662], "text": "Kere taga suur tugisahk, mis lastakse laskmise ajaks maha."}
      ],
      "armament": [
        {"n": 5, "at": [0.667, 0.35], "text": "Väga pikk 203 mm kahur 2A44, ulatub kere ninast kaugele ette."},
        {"n": 6, "at": [0.875, 0.25], "text": "Suudmepidurit pole."}
      ],
      "turret": [
        {"n": 7, "at": [0.25, 0.55], "text": "Torn puudub, kahur on lahtiselt kere tagaosas."}
      ],
      "source": "FAS: 2S7; Army Recognition: 2S7 Pion / 2S7M Malka"
    },
    "2S35": {
      "photo": "9may2015Moscow-35_(cropped).jpg",
      "wheels": [
        {"n": 1, "at": [0.333, 0.86], "text": "Kuus roomikuratast, ülaosa küljepõllega kaetud."}
      ],
      "hull": [
        {"n": 2, "at": [0.504, 0.665], "text": "Meeskond istub kere esiosas, luugid on torni ees."},
        {"n": 3, "at": [0.567, 0.62], "text": "Ees ninal suur rauatugi pearelvale."}
      ],
      "armament": [
        {"n": 4, "at": [0.7, 0.5], "text": "Väga pikk 152 mm kahur 2A88, ulatub kere ninast kaugele ette."},
        {"n": 5, "at": [0.9, 0.445], "text": "Suudmepidur, mitu ava järjest."},
        {"n": 6, "at": [0.317, 0.404], "text": "Torni peal kaugjuhitav 12,7 mm Kord kuulipilduja."}
      ],
      "turret": [
        {"n": 7, "at": [0.133, 0.55], "text": "Väga suur ja kõrge mehitamata torn."},
        {"n": 8, "at": [0.333, 0.59], "text": "Suitsugranaadiheitjad torni külgedel."}
      ],
      "source": "Wikipedia: 2S35 Koalitsiya-SV"
    },
    "2S43 Malva": {
      "photo": "2S43_Malva.jpg",
      "wheels": [
        {"n": 1, "at": [0.613, 0.828], "text": "Neljateljeline veok BAZ (8×8): kaks telge ees, kaks taga."}
      ],
      "hull": [
        {"n": 2, "at": [0.8, 0.76], "text": "Kandiline soomustatud kabiin."},
        {"n": 3, "at": [0.76, 0.644], "text": "Kabiini katusel suitsugranaadiheitjad."},
        {"n": 4, "at": [0.275, 0.831], "text": "Taga tugijalad, mis lastakse laskmise ajaks maha."}
      ],
      "armament": [
        {"n": 5, "at": [0.417, 0.552], "text": "152 mm haubits 2A64 veoki tagaosas."},
        {"n": 6, "at": [0.535, 0.477], "text": "Lühike ja lapik suudmepidur, 3 ava järjest."},
        {"n": 7, "at": [0.243, 0.608], "text": "Relva peal kandiline kast, eespool kui 2S44-l."}
      ],
      "turret": [
        {"n": 8, "at": [0.296, 0.69], "text": "Torn puudub, haubits on lahtiselt."}
      ],
      "source": "Wikipedia: 2S43 Malva; Army Recognition: 2S44 Giatsint-K"
    },
    "2S44 Giatsint-K": {
      "photo": "images/artillery/2s44_01.jpg",
      "wheels": [
        {"n": 1, "at": [0.373, 0.724], "text": "Neljateljeline veok BAZ (8×8): kaks telge ees, kaks taga."}
      ],
      "hull": [
        {"n": 2, "at": [0.12, 0.545], "text": "Kandiline soomustatud kabiin."},
        {"n": 3, "at": [0.132, 0.397], "text": "Kabiini katusel suitsugranaadiheitjad."}
      ],
      "armament": [
        {"n": 4, "at": [0.562, 0.433], "text": "152 mm kahur 2A36 veoki tagaosas, toru pikem kui 2S43-l."},
        {"n": 5, "at": [0.388, 0.408], "text": "Pikk ja ümar suudmepidur, 5 ava järjest."},
        {"n": 6, "at": [0.837, 0.298], "text": "Relva peal kandiline kast, tagapool kui 2S43-l."},
        {"n": 7, "at": [0.932, 0.612], "text": "Relva taga otsas konksukujuline osa."}
      ],
      "turret": [
        {"n": 8, "at": [0.79, 0.53], "text": "Torn puudub, kahur on lahtiselt."}
      ],
      "source": "Army Recognition: 2S44 Giatsint-K"
    },
    "2S40": {
      "photo": "2S40_Flox.jpg",
      "wheels": [
        {"n": 1, "at": [0.575, 0.825], "text": "Kolmeteljeline veok Ural-4320 (6×6)."}
      ],
      "hull": [
        {"n": 2, "at": [0.821, 0.49], "text": "Soomustatud kabiin, mootor kabiini ees kapoti all."},
        {"n": 3, "at": [0.45, 0.5], "text": "Taga kahel pool relva kandilised laskemoonakastid."},
        {"n": 4, "at": [0.25, 0.752], "text": "Taga platvorm laadijatele."},
        {"n": 5, "at": [0.342, 0.925], "text": "Taga tugiplaat, mis lastakse laskmise ajaks maha."}
      ],
      "armament": [
        {"n": 6, "at": [0.333, 0.29], "text": "120 mm suurtükk veoki tagaosas."},
        {"n": 7, "at": [0.696, 0.281], "text": "Kabiini katusel kaugjuhitav kuulipilduja."}
      ],
      "turret": [
        {"text": "Torn puudub, suurtükk on lahtiselt."}
      ],
      "source": "Army Recognition: 2S40 Phlox; Wikipedia: 2S40 Floks"
    },
    "2S41": {
      "photo": "2S41_Drok.jpg",
      "wheels": [
        {"n": 1, "at": [0.408, 0.787], "text": "Kaheteljeline soomusauto Taifun-VDV (4×4)."}
      ],
      "hull": [
        {"n": 2, "at": [0.642, 0.6], "text": "Kapotiga esiosa, iluvõre püstiste piludega."},
        {"n": 3, "at": [0.505, 0.445], "text": "Suur kaheosaline esiklaas."}
      ],
      "armament": [
        {"n": 4, "at": [0.432, 0.3], "text": "82 mm miinipilduja katusel tornis, toru lühike."},
        {"n": 5, "at": [0.542, 0.338], "text": "Katusel ees kaugjuhitav 7,62 mm kuulipilduja."}
      ],
      "turret": [
        {"n": 6, "at": [0.388, 0.35], "text": "Miinipilduja torn katusel, kuulipildujast tagapool."},
        {"n": 7, "at": [0.328, 0.367], "text": "Suitsugranaadiheitjad katusel, kaks komplekti, kummaski kuus."}
      ],
      "source": "Wikipedia: 2S41 Drok; Janes: 2S41 Drok; Army Recognition: 2S41 Drok"
    },
    "PRP-3": {
      "platform": "BMP-1",
      "photo": "images/artillery_recon/prp3_01.jpg",
      "wheels": [
        {"n": 1, "at": [0.21, 0.719], "text": "BMP-1 veermik: kuus roomikuratast, toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.66, 0.428], "text": "BMP-1 kere: terav nina, nina peal ribid."}
      ],
      "armament": [
        {"n": 3, "at": [0.422, 0.34], "text": "73 mm kahurit pole, selle asemel 7,62 mm kuulipilduja."},
        {"n": 4, "at": [0.283, 0.234], "text": "Torni taga valgustusrakettide laskeseade: jäme lühike toru."}
      ],
      "turret": [
        {"n": 5, "at": [0.338, 0.338], "text": "Suur ja madal kahekohaline torn, tagapool kui BMP-1-l."},
        {"n": 6, "at": [0.2, 0.327], "text": "Torni paremal küljel üks suur ümar kast vaatlusseadmetega (PRP-4-l on kastid mõlemal pool torni)."},
        {"n": 7, "at": [0.384, 0.266], "text": "Torni peal kaks kandilist vaatlusseadet."},
        {"text": "Torni tagaosas väike radar."}
      ],
      "source": "Wikipedia: BMP-1 variants; Gary's Combat Vehicle Reference Guide: BMP-1"
    },
    "PRP-4": {
      "platform": "BMP-1",
      "photo": "Army2016-510.jpg",
      "wheels": [
        {"n": 1, "at": [0.733, 0.811], "text": "BMP-1 veermik: kuus roomikuratast, toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.333, 0.463], "text": "BMP-1 kere: terav nina, nina peal ribid."}
      ],
      "armament": [
        {"n": 3, "at": [0.581, 0.373], "text": "73 mm kahurit pole, selle asemel 7,62 mm kuulipilduja."},
        {"text": "PRP-4M-il on võltskahur, mis jätab mulje BMP-2-st."}
      ],
      "turret": [
        {"n": 4, "at": [0.708, 0.369], "text": "Suur ja madal kahekohaline torn, tagapool kui BMP-1-l."},
        {"n": 5, "at": [0.821, 0.367], "text": "Kummalgi pool torni suur kandiline kast vaatlusseadmetega, kokku kaks (PRP-3-l on ainult üks, paremal)."},
        {"n": 6, "at": [0.533, 0.266], "text": "Uuemal PRP-4A-l torni peal periskoopiline laserkaugusmõõtja (fotol katte all)."},
        {"text": "Torni tagaosas radar."}
      ],
      "source": "Wikipedia: BMP-1 variants; Army Recognition: PRP-4A Argus"
    },
    "SNAR-10": {
      "platform": "MT-LB",
      "photo": "ArtilleryExercise2014-07.jpg",
      "wheels": [
        {"n": 1, "at": [0.606, 0.728], "text": "MT-LB veermik: kuus kinnist roomikuratast, vabalt toetuv roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.167, 0.55], "text": "MT-LB kere: madal, esiosa astmega kitsenev, lainemurdja."}
      ],
      "armament": [
        {"n": 3, "at": [0.292, 0.36], "text": "Väike torn ees paremal (ülema positsioonil), 7,62 mm kuulipilduja."}
      ],
      "turret": [
        {"n": 4, "at": [0.689, 0.355], "text": "Suur ümar torn kere tagaosas."},
        {"n": 5, "at": [0.756, 0.18], "text": "Torni peal lai ja madal radariantenn."},
        {"text": "Uuemal SNAR-10M1-l on antenn väiksem ja kandiline."}
      ],
      "source": "Army Recognition: SNAR-10M1; Wikipedia: MT-LB"
    },
    "ZOOPARK-1": {
      "platform": "MT-LBu",
      "photo": "ArtilleryExercise2014-06.jpg",
      "wheels": [
        {"n": 1, "at": [0.451, 0.813], "text": "MT-LBu veermik: seitse „lillemustriga“ roomikuratast, vabalt toetuv roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.156, 0.658], "text": "MT-LBu kere: kõrge, esiosa lame."},
        {"n": 3, "at": [0.794, 0.692], "text": "Kere taga suur luuk (fotol avatud)."}
      ],
      "armament": [
        {"text": "Puudub."}
      ],
      "turret": [
        {"n": 4, "at": [0.456, 0.503], "text": "Kere peal pikk pööratav platvorm radariga."},
        {"n": 5, "at": [0.617, 0.25], "text": "Suur kandiline ribiline plaatantenn, kere tagaosas püsti."},
        {"n": 6, "at": [0.653, 0.072], "text": "Antenni ülaservas kaks ümarat seadet kõrvuti."}
      ],
      "source": "U.S. Army ODIN: Zoopark-1; Wikipedia: Zoopark-1"
    },
    "1V13": {
      "platform": "MT-LBu",
      "photo": "Engineering_Technologies_2010_Part4_0034_copy.jpg",
      "wheels": [
        {"n": 1, "at": [0.367, 0.713], "text": "MT-LBu veermik: seitse „lillemustriga“ roomikuratast, vabalt toetuv roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.733, 0.525], "text": "MT-LBu kere: kõrge, esiosa lame."},
        {"n": 3, "at": [0.268, 0.406], "text": "Paremal küljel torni all kandiline generaatorikast."}
      ],
      "armament": [
        {"text": "Torni peal tavaliselt 12,7 mm raskekuulipilduja (fotol pole)."}
      ],
      "turret": [
        {"n": 4, "at": [0.329, 0.306], "text": "Madal ümar torn kere tagumises pooles."},
        {"n": 5, "at": [0.385, 0.244], "text": "Torni peal keskel kandiline vaatlusseade."}
      ],
      "source": "FAS: ACRV M1974; Wikipedia: MT-LBu"
    },
    "1V15": {
      "platform": "MT-LBu",
      "photo": "ACRV_M_1974%282%29_IV15_%287527973628%29_%28cropped%29.jpg",
      "wheels": [
        {"n": 1, "at": [0.396, 0.713], "text": "MT-LBu veermik: seitse „lillemustriga“ roomikuratast, vabalt toetuv roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.75, 0.549], "text": "MT-LBu kere: kõrge, esiosa lame."},
        {"n": 3, "at": [0.301, 0.436], "text": "Paremal küljel torni all kandiline kast."},
        {"text": "Kere peal kokkupandav antennimast."}
      ],
      "armament": [
        {"text": "Raskekuulipildujat torni peal pole."}
      ],
      "turret": [
        {"n": 4, "at": [0.493, 0.36], "text": "Madal ümar torn kere tagumises pooles."},
        {"n": 5, "at": [0.343, 0.316], "text": "Torni paremal küljel vaatlusseadmete kast (1V13-l pole)."},
        {"n": 6, "at": [0.455, 0.27], "text": "Torni peal kandilised vaatlusseadmed."}
      ],
      "source": "FAS: ACRV M1974; Wikipedia: MT-LBu"
    },
    "1V18": {
      "platform": "BTR-60",
      "photo": "2014-12-06._Площадка_военной_техники_в_парке_Ленинского_комсомола_07.JPG",
      "wheels": [
        {"n": 1, "at": [0.271, 0.727], "text": "BTR-60 veermik: neli telge."}
      ],
      "hull": [
        {"n": 2, "at": [0.617, 0.642], "text": "BTR-60 kere: tömp ninaosa, lainemurdja nina all."}
      ],
      "armament": [
        {"n": 3, "at": [0.533, 0.167], "text": "Torn on üldiselt relvastamata, mõnel on peal 7,62 mm kuulipilduja."}
      ],
      "turret": [
        {"n": 4, "at": [0.392, 0.258], "text": "BTR-60 torni asemel lai ja madal vaatlustorn."},
        {"n": 5, "at": [0.463, 0.205], "text": "Torni peal lai kandiline kast vaatlusseadmetega."}
      ],
      "source": "Wikipedia: BTR-60; Tanks Encyclopedia: BTR-60"
    },
    "1V119": {
      "platform": "BTR-D",
      "photo": "RehearsalTula02052017-05.jpg",
      "wheels": [
        {"n": 1, "at": [0.296, 0.756], "text": "BTR-D veermik: kuus „väikeste aukudega“ roomikuratast, toestatud kitsas roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.667, 0.637], "text": "BTR-D kere: madal, „paadikujuline“ esiosa."}
      ],
      "armament": [
        {"text": "Tornil relvastust pole."}
      ],
      "turret": [
        {"n": 3, "at": [0.417, 0.388], "text": "Suur koonusekujuline torn kere keskel (BTR-D-l torni pole)."},
        {"n": 4, "at": [0.527, 0.312], "text": "Torni peal lai kandiline kast, ees kaks luuki vaatlusseadmete jaoks."},
        {"n": 5, "at": [0.468, 0.254], "text": "Kasti taga väike ümar kuppel."}
      ],
      "source": "Army Recognition: 1V119 Reostat; Wikipedia: BTR-D"
    },
    "ARK-1": {
      "platform": "MT-LBu",
      "photo": "images/artillery_recon/ark1_01.jpg",
      "wheels": [
        {"n": 1, "at": [0.708, 0.787], "text": "MT-LBu veermik: seitse „lillemustriga“ roomikuratast, vabalt toetuv roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.25, 0.667], "text": "MT-LBu kere: kõrge, esiosa lame."},
        {"n": 3, "at": [0.745, 0.511], "text": "Tagaosas külgedel silindrikujulised seadmed."}
      ],
      "armament": [
        {"text": "Puudub."}
      ],
      "turret": [
        {"n": 4, "at": [0.56, 0.3], "text": "Suur ümar „taldrikantenn“ (Zoopark-1 antenn on kandiline)."},
        {"n": 5, "at": [0.585, 0.46], "text": "Antenn on pöörataval alusel kere keskel."}
      ],
      "source": "Militarnyi: ARK-1; Wikipedia: MT-LBu"
    },
    "1V152 (1V126 Kapustnik-B)": {
      "titleAt": "bottom",
      "platform": "BTR-80",
      "photo": "images/artillery_recon/1v152.webp",
      "wheels": [
        {"n": 1, "at": [0.295, 0.794], "text": "BTR-80 veermik: neli telge."}
      ],
      "hull": [
        {"n": 2, "at": [0.3, 0.387], "text": "Kõrgendatud kere, kõrgem kui BTR-80-l."}
      ],
      "armament": [
        {"text": "Vaatlusmasinal relvastust pole. Tulejuhtimiskeskuse variandil BTR-80 torn 14,5 mm raskekuulipildujaga."}
      ],
      "turret": [
        {"n": 3, "at": [0.55, 0.231], "text": "Väike torn ilma relvata."},
        {"n": 4, "at": [0.497, 0.206], "text": "Torni peal kaks suurt kandilist vaatlusseadmete kasti."}
      ],
      "source": "U.S. Army ODIN: 1V152; Wikipedia: BTR-80"
    },
    "1B75 Penicilin": {
      "titleAt": "bottom",
      "photo": "images/artillery_recon/1B75Penicillin.jpg",
      "wheels": [
        {"n": 1, "at": [0.442, 0.859], "text": "Neljateljeline veok KamAZ-6350 (8×8)."}
      ],
      "hull": [
        {"n": 2, "at": [0.56, 0.75], "text": "Kandiline kabiin, mootor kabiini all."},
        {"n": 3, "at": [0.385, 0.703], "text": "Kabiini taga furgoon."},
        {"n": 4, "at": [0.344, 0.844], "text": "Külgedel tugijalad."}
      ],
      "armament": [
        {"text": "Puudub."}
      ],
      "turret": [
        {"n": 5, "at": [0.472, 0.375], "text": "Väga kõrge teleskoopmast kohe kabiini taga."},
        {"n": 6, "at": [0.47, 0.07], "text": "Masti otsas optilised ja infrapunaandurid."},
        {"text": "Maapinnale pannakse eraldi akustilised ja seismilised andurid (fotol pole näha)."}
      ],
      "source": "Wikipedia: Penicillin (counter-artillery system)"
    },
    "1K148 Jastreb-AV": {
      "titleAt": "bottom",
      "photo": "images/artillery_recon/jastreb.jpg",
      "wheels": [
        {"n": 1, "at": [0.51, 0.817], "text": "Neljateljeline veok BAZ-6910 (8×8): kaks telge ees, kaks taga."}
      ],
      "hull": [
        {"n": 2, "at": [0.77, 0.66], "text": "Lai ja madal kabiin."},
        {"n": 3, "at": [0.52, 0.54], "text": "Kabiini taga kandiline seadmekonteiner."}
      ],
      "armament": [
        {"text": "Puudub."}
      ],
      "turret": [
        {"n": 4, "at": [0.345, 0.375], "text": "Veoki tagaosas väga suur kandiline plaatantenn, tööasendis püsti."}
      ],
      "source": "Militarnyi: Yastreb-AV; Army Recognition: 1K148 Yastreb-AV"
    },
    "1V110": {
      "titleAt": "bottom",
      "photo": "1V110_-_4th_Separate_Tank_Brigade.jpg",
      "wheels": [
        {"n": 1, "at": [0.487, 0.803], "text": "Kaheteljeline veok GAZ-66 (4×4)."}
      ],
      "hull": [
        {"n": 2, "at": [0.275, 0.447], "text": "Lühike ja lame kabiin, mootor kabiini all."},
        {"n": 3, "at": [0.8, 0.376], "text": "Kabiini taga kandiline furgoon."},
        {"n": 4, "at": [0.85, 0.308], "text": "Furgooni küljel väike aken."},
        {"n": 5, "at": [0.365, 0.148], "text": "Furgooni katusel ees „seenekujuline“ õhuvõtt."}
      ],
      "armament": [
        {"text": "Puudub."}
      ],
      "turret": [
        {"text": "Puudub."}
      ],
      "source": "Weapons Systems of the Former USSR (GulfLINK); Valka.cz: 1V110"
    },
    "BAT-2": {
      "photo": "OpenWater2017qualifying-44.jpg",
      "wheels": [
        {"n": 1, "at": [0.65, 0.765], "text": "Seitse roomikuratast. Toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.317, 0.231], "text": "Ees väga suur kokkuklapitav sahk (fotol üles tõstetud)."},
        {"n": 3, "at": [0.475, 0.525], "text": "Ees kinnine kabiin suurte akendega."},
        {"n": 4, "at": [0.79, 0.4], "text": "Kabiini taga pikk kraana."}
      ],
      "armament": [
        {"text": "Puudub."}
      ],
      "turret": [
        {"text": "Torn puudub."}
      ],
      "source": "ODIN WEG: BAT-2; weaponsystems.net: MT-T"
    },
    "GMZ-3": {
      "photo": "Engineering_Technologies_-_2012_%285-43%29.jpg",
      "wheels": [
        {"n": 1, "at": [0.733, 0.726], "text": "Seitse roomikuratast. Toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.17, 0.31], "text": "Taga konveier, mis paneb miinid maapinnale või maasse (fotol üles tõstetud)."},
        {"n": 3, "at": [0.72, 0.41], "text": "Kõrge ja kandiline kere, sirged küljed."},
        {"n": 4, "at": [0.62, 0.375], "text": "Tagaosas külgedel suitsugranaadiheitjad, kolm kummalgi pool."},
        {"text": "Nina ees sahk."}
      ],
      "armament": [
        {"text": "Ülema kabiini peal 7,62 mm kuulipilduja (fotol pole)."}
      ],
      "turret": [
        {"n": 5, "at": [0.455, 0.307], "text": "Taga paremal operaatori kõrgem kabiin, mis meenutab torni."},
        {"text": "Ees vasakul ülema kõrgem kabiin."}
      ],
      "source": "Army Recognition: GMZ-3; ODIN WEG: GMZ-3"
    },
    "IMR-3": {
      "platform": "T-90A",
      "photo": "Army2016demo-100.jpg",
      "wheels": [
        {"n": 1, "at": [0.667, 0.819], "text": "T-72/T-90 veermik: kuus „valuvelg“ roomikuratast, toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.342, 0.438], "text": "Ees suur kokkuklapitav sahk (fotol üles tõstetud)."},
        {"n": 3, "at": [0.475, 0.637], "text": "Ees kummalgi pool miinitraali pikad hambad."}
      ],
      "armament": [
        {"n": 4, "at": [0.417, 0.352], "text": "Kabiini peal kaugjuhitav 12,7 mm kuulipilduja."}
      ],
      "turret": [
        {"n": 5, "at": [0.575, 0.525], "text": "Tankitorni asemel kõrge pööratav kabiin."},
        {"n": 6, "at": [0.692, 0.375], "text": "Kabiini küljes pikk ja jäme teleskoopkraana."},
        {"n": 7, "at": [0.817, 0.569], "text": "Kraana otsas kopp."}
      ],
      "source": "ODIN WEG: IMR-3; Wikipedia: IMR-2; Army Recognition: IMR-3M"
    },
    "IRM": {
      "platform": "BMP-1",
      "photo": "Army2016demo-103.jpg",
      "wheels": [
        {"n": 1, "at": [0.617, 0.704], "text": "BMP-1 veermik, aga pikem: seitse roomikuratast. Toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.242, 0.584], "text": "Kere mõlemal küljel miiniotsija pikk vars, mis lastakse töö ajaks masina ette."},
        {"n": 3, "at": [0.117, 0.546], "text": "Nina peal suur lainemurdja."},
        {"n": 4, "at": [0.91, 0.507], "text": "Taga mõlemas nurgas rõngakujulise kattega sõukruvi."},
        {"text": "Taga sõukruvide vahel raketid, mis aitavad kinnijäänud masina välja."}
      ],
      "armament": [
        {"text": "7,62 mm kuulipilduja eesmises tornis."}
      ],
      "turret": [
        {"n": 5, "at": [0.271, 0.443], "text": "Ees väike koonusekujuline torn."},
        {"n": 6, "at": [0.392, 0.43], "text": "Selle taga teine, sama kõrge tornikujuline osa luugiga."}
      ],
      "source": "ODIN WEG: IRM"
    },
    "PTS-2": {
      "photo": "PTS-2_-_RaceofHeroes-part2-35.jpg",
      "wheels": [
        {"n": 1, "at": [0.613, 0.69], "text": "Seitse roomikuratast. Toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.175, 0.449], "text": "Paadikujuline kere, ees suur lainemurdja."},
        {"n": 3, "at": [0.329, 0.43], "text": "Kinnine kabiin täiesti ees."},
        {"n": 4, "at": [0.575, 0.462], "text": "Kabiini taga pikk lahtine veoruum, mida saab katta presendiga."},
        {"n": 5, "at": [0.667, 0.565], "text": "Külgedel pikad rõhtsad ribid."},
        {"n": 6, "at": [0.817, 0.706], "text": "Taga allalastav pealesõiduramp."}
      ],
      "armament": [
        {"text": "Pearelv puudub."}
      ],
      "turret": [
        {"text": "Torn puudub."}
      ],
      "source": "Wikipedia: PTS; weaponsystems.net: MT-T"
    },
    "UR-77": {
      "platform": "MT-LBu",
      "photo": "EngineerExercise2020-19.jpg",
      "wheels": [
        {"n": 1, "at": [0.646, 0.877], "text": "MT-LBu veermik: seitse „lillemustriga“ roomikuratast, vabalt toetuv roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.79, 0.66], "text": "Madal kere, lauge esiosa (nagu 2S1-l)."}
      ],
      "armament": [
        {"text": "Tulistab raketiga üle miinivälja kaks lõhkeainega täidetud voolikut, mille plahvatus teeb miinid kahjutuks."}
      ],
      "turret": [
        {"n": 3, "at": [0.417, 0.225], "text": "Lai ja lapik kate, mis meenutab torni."},
        {"n": 4, "at": [0.28, 0.206], "text": "Katte peal rest."},
        {"n": 5, "at": [0.167, 0.487], "text": "Demineerimiseks tõuseb kate jämeda varre peal üles."}
      ],
      "source": "ODIN WEG: UR-77; Wikipedia: UR-77; Tanks Encyclopedia: UR-77"
    },
    "2S6 Tunguska": {
      "photo": "2S6M1_Tunguska_M1_at_ARMY-2016.JPG",
      "wheels": [
        {"n": 1, "at": [0.656, 0.806], "text": "Kuus roomikuratast. Toestatud roomik."}
      ],
      "hull": [
        {"text": "Madal ja lai kere, juht ees vasakul."}
      ],
      "armament": [
        {"n": 2, "at": [0.344, 0.363], "text": "Kummalgi pool torni kahe toruga 30 mm automaatkahur."},
        {"n": 3, "at": [0.28, 0.506], "text": "Kahurite all raketid torukujulistes konteinerites, neli kummalgi pool (vanimal versioonil kaks)."}
      ],
      "turret": [
        {"n": 4, "at": [0.637, 0.493], "text": "Suur ja kõrge torn kere keskel."},
        {"n": 5, "at": [0.31, 0.435], "text": "Torni ees ümmargune tulejuhtimisradar."},
        {"n": 6, "at": [0.656, 0.285], "text": "Torni taga peal suur avastusradar, mida saab alla lasta."}
      ],
      "source": "ODIN WEG: 2S6M; Wikipedia: 2K22 Tunguska"
    },
    "SA-8B Gecko": {
      "photo": "9K33M3_Osa-AKM_in_VDNKh.jpg",
      "wheels": [
        {"n": 1, "at": [0.588, 0.793], "text": "Kolmeteljeline ratasmasin (6×6), suured rattad."}
      ],
      "hull": [
        {"n": 2, "at": [0.708, 0.647], "text": "Pikk paadikujuline kere, külgedel rõhtsad ribid. Masin on ujuv."},
        {"n": 3, "at": [0.2, 0.616], "text": "Madal kabiin täiesti ees, kaldus esiklaasid."}
      ],
      "armament": [
        {"n": 4, "at": [0.667, 0.414], "text": "Kuus raketti ribilistes konteinerites, kolm kummalgi pool."},
        {"text": "Vanimal Osal on neli lahtist raketti."}
      ],
      "turret": [
        {"n": 5, "at": [0.367, 0.427], "text": "Ees keskel suur tulejuhtimisradar."},
        {"n": 6, "at": [0.44, 0.375], "text": "Selle kummalgi pool väike ümmargune antenn."},
        {"n": 7, "at": [0.62, 0.213], "text": "Kõige kõrgemal pöörlev avastusradar."}
      ],
      "source": "Wikipedia: 9K33 Osa"
    },
    "Tor": {
      "photo": "Anti-AircraftExercise2019-11.jpg",
      "wheels": [
        {"n": 1, "at": [0.588, 0.838], "text": "Seitse roomikuratast (kõige vanemal Toril kuus). Toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.141, 0.7], "text": "Kere esiosa kõrge, tagaosa madalam."}
      ],
      "armament": [
        {"text": "Rakette pole väljast näha: need on püstiasendis torni sees, 8 tk (Tor-M2-l kuni 16)."}
      ],
      "turret": [
        {"n": 3, "at": [0.533, 0.494], "text": "Väga suur ja kõrge kandiline torn."},
        {"n": 4, "at": [0.283, 0.388], "text": "Torni ees suur lapik tulejuhtimisradar."},
        {"n": 5, "at": [0.442, 0.206], "text": "Torni taga peal avastusradar, mis lastakse sõidu ajaks alla."}
      ],
      "source": "Army Recognition: Tor-M1, Tor-M2; weaponsystems.net: 9K330 Tor; Wikipedia: Tor"
    },
    "Buk-M1/SA-11 Gadfly": {
      "photo": "Buk-M1-2_9A310M1-2.jpg",
      "wheels": [
        {"n": 1, "at": [0.705, 0.794], "text": "Kuus roomikuratast. Toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.34, 0.711], "text": "Madal ja lai kere."}
      ],
      "armament": [
        {"n": 3, "at": [0.426, 0.239], "text": "Neli suurt lahtist raketti kõrvuti."}
      ],
      "turret": [
        {"n": 4, "at": [0.834, 0.5], "text": "Torni ees väga suur ümarate nurkadega radarikate."},
        {"n": 5, "at": [0.63, 0.361], "text": "Radari kohal väike optiline sihik."},
        {"n": 6, "at": [0.389, 0.533], "text": "Raketid ja radar on samal pööratava torni peal."}
      ],
      "source": "ODIN WEG: 9K37M1; Wikipedia: Buk"
    },
    "STRELA-10/SA-13 Gopher": {
      "platform": "MT-LB",
      "photo": "9A35_combat_vehicle_9K35_Strela-10_-_TankBiathlon14part2-37.jpg",
      "wheels": [
        {"n": 1, "at": [0.733, 0.777], "text": "MT-LB veermik: kuus kinnist roomikuratast, vabalt toetuv roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.233, 0.655], "text": "MT-LB kere: madal, esiosa astmega kitsenev, lainemurdja."}
      ],
      "armament": [
        {"n": 3, "at": [0.75, 0.172], "text": "Neli raketti kandilistes konteinerites, kaks kummalgi pool."},
        {"text": "Mõnel ees kere peal 7,62 mm kuulipilduja."}
      ],
      "turret": [
        {"n": 4, "at": [0.658, 0.346], "text": "Väike akendega torn kere tagaosas."},
        {"n": 5, "at": [0.625, 0.16], "text": "Rakettide vahel ümmargune radar."},
        {"text": "Sõidu ajal on raketid kere peale alla lastud."}
      ],
      "source": "Wikipedia: 9K35 Strela-10; ODIN WEG: 9K35"
    },
    "9P149 Shturm-S": {
      "platform": "MT-LB",
      "photo": "9P149.jpg",
      "wheels": [
        {"n": 1, "at": [0.37, 0.747], "text": "MT-LB veermik: kuus kinnist roomikuratast, vabalt toetuv roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.115, 0.56], "text": "MT-LB kere: madal, esiosa astmega kitsenev, lainemurdja."}
      ],
      "armament": [
        {"n": 3, "at": [0.78, 0.455], "text": "Kere tagaosas paremal tõstetav laskeseade ühe raketiga."},
        {"text": "Sõidu ajal on laskeseade kere sees, siis on masin MT-LB-ga väga sarnane."},
        {"text": "Kuulipildujat pole."}
      ],
      "turret": [
        {"n": 4, "at": [0.297, 0.495], "text": "Ees paremal MT-LB kuulipildujatorni asemel suur ümara esiosaga sihik."}
      ],
      "source": "Tanks Encyclopedia: 9P149; Army Guide: Shturm-S; ODIN WEG: 9P149"
    },
    "9P157-2 Krizantema-S": {
      "platform": "BMP-3",
      "photo": "Oboronexpo2014part3-35.jpg",
      "wheels": [
        {"n": 1, "at": [0.379, 0.769], "text": "BMP-3 veermik: kuus süvendatud profiiliga roomikuratast, toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.833, 0.64], "text": "BMP-3 kere: kõrge, tagaosa sirge."}
      ],
      "armament": [
        {"n": 3, "at": [0.463, 0.35], "text": "Paremal üks tõstetav laskeseade, kaks raketti kõrvuti (Kornet-T-l kaks eraldi laskeseadet, kummalgi üks rakett)."},
        {"text": "Kahurit pole."}
      ],
      "turret": [
        {"text": "BMP-3 torni pole."},
        {"n": 4, "at": [0.367, 0.33], "text": "Vasakul tõstetav ümmargune radar (Kornet-T-l radarit pole)."},
        {"text": "Sõidu ajal on laskeseade ja radar kere sees."}
      ],
      "source": "ODIN WEG: 9P157-2; Wikipedia: 9M123 Khrizantema"
    },
    "9P162 Kornet-T": {
      "platform": "BMP-3",
      "photo": "Kornet-T_in_1000th_Training_Center_of_Rocket_and_Artillery_Troops_01.jpg",
      "wheels": [
        {"n": 1, "at": [0.789, 0.783], "text": "BMP-3 veermik: kuus süvendatud profiiliga roomikuratast, toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.233, 0.633], "text": "BMP-3 kere: lühike tömp nina, lainemurdja nina all."}
      ],
      "armament": [
        {"n": 3, "at": [0.556, 0.287], "text": "Kaks eraldi tõstetavat laskeseadet, kummalgi üks rakett (Krizantema-S-l üks laskeseade, kaks raketti kõrvuti)."},
        {"text": "Kahurit ega kuulipildujaid pole."}
      ],
      "turret": [
        {"text": "BMP-3 torni pole."},
        {"n": 4, "at": [0.43, 0.42], "text": "Laskeseadmete ees all sihik."},
        {"text": "Sõidu ajal on laskeseadmed kere sees."}
      ],
      "source": "ODIN WEG: 9P162; Wikipedia: 9M133 Kornet"
    },
    "Kornet-D": {
      "photo": "Kornet-D1_-_Alabino05042017-21.jpg",
      "wheels": [
        {"n": 1, "at": [0.529, 0.8], "text": "Kaheteljeline ratasmasin Tigr-M."}
      ],
      "hull": [
        {"n": 2, "at": [0.8, 0.438], "text": "Kere tagaosa kõrge ja küljeakendeta."},
        {"text": "Tagaosa katusel luugid, mille alt laskeseadmed üles tõusevad."}
      ],
      "armament": [
        {"n": 3, "at": [0.575, 0.125], "text": "Kaks tõstetavat laskeseadet kõrvuti, kummalgi neli raketti."},
        {"text": "Sõidu ajal on laskeseadmed kere sees."}
      ],
      "turret": [
        {"text": "Torni pole."},
        {"n": 4, "at": [0.537, 0.237], "text": "Kummagi laskeseadme all kandiline sihik."},
        {"n": 5, "at": [0.646, 0.3], "text": "Suitsugranaadiheitjad 2 + 2 katuse esinurkades."}
      ],
      "source": "Wikipedia: Kornet-D, 9M133 Kornet"
    },
    "2S25 Sprut-SD": {
      "photo": "2S25_Sprut-SD_at_Army_2016.jpg",
      "wheels": [
        {"n": 1, "at": [0.531, 0.822], "text": "Seitse roomikuratast (BMD-del viis). Toestatud kitsas roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.207, 0.682], "text": "Madal ja pikk kere, terav nina."},
        {"text": "Mootor taga."},
        {"text": "Kliirensi kõrgus on muudetav."}
      ],
      "armament": [
        {"n": 3, "at": [0.192, 0.496], "text": "Pikk 125 mm kahur 2A75, suudmepidurit pole."},
        {"text": "Kahuri kõrval 7,62 mm kuulipilduja."}
      ],
      "turret": [
        {"n": 4, "at": [0.402, 0.585], "text": "Suur kandiline kahekohaline torn, esiosa kaldu."},
        {"n": 5, "at": [0.562, 0.61], "text": "Suitsugranaadiheitjad torni külgedel tagaosas."},
        {"text": "Uuemal Sprut-SDM1-l torni peal kaugjuhitav relvajaam 7,62 mm kuulipildujaga."}
      ],
      "source": "Wikipedia: 2S25 Sprut-SD; ODIN WEG: 2S25"
    },
    "BRM-1K": {
      "platform": "BMP-1",
      "photo": "BRM-1K_%283%29.jpg",
      "wheels": [
        {"n": 1, "at": [0.772, 0.776], "text": "BMP-1 veermik: kuus roomikuratast, toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.188, 0.578], "text": "BMP-1 kere: terav nina, taga kaks ust."},
        {"n": 3, "at": [0.212, 0.36], "text": "Uste kohal risti üle kere kokkupandud antennimast."},
        {"n": 4, "at": [0.565, 0.489], "text": "Kummalgi küljel ainult üks laskeava (BMP-1-l neli)."},
        {"text": "Torni taga kere laes 2 luuki (BMP-1-l neli)."}
      ],
      "armament": [
        {"n": 5, "at": [0.77, 0.31], "text": "73 mm kahur 2A28 „Grom“ nagu BMP-1-l."}
      ],
      "turret": [
        {"n": 6, "at": [0.613, 0.3], "text": "Kahekohaline torn, suurem kui BMP-1-l (BMP-2 torn BMP-1 kerel). Asub tagapool kui BMP-1-l."},
        {"text": "Torni tagaosas luureradar, mis tõstetakse luugist välja."},
        {"text": "Hilisematel torni külgedel suitsugranaadiheitjad 3 + 3."}
      ],
      "source": "Wikipedia: BMP-1 variants; ODIN WEG: BRM-1K"
    },
    "RKhM-4": {
      "platform": "BTR-80",
      "photo": "282-NBC-training-center-09.jpg",
      "wheels": [
        {"n": 1, "at": [0.533, 0.723], "text": "BTR-80 veermik: neli telge."}
      ],
      "hull": [
        {"n": 2, "at": [0.467, 0.406], "text": "BTR-80 kere: summutid taga mõlemas nurgas."},
        {"n": 3, "at": [0.287, 0.406], "text": "Taga paremal kollased lipud saasteala tähistamiseks ja seade nende mahapanekuks."},
        {"n": 4, "at": [0.237, 0.25], "text": "Taga kaks antenni."}
      ],
      "armament": [
        {"n": 5, "at": [0.727, 0.24], "text": "BTR-80 relvastus: 14,5 mm raskekuulipilduja ja 7,62 mm kuulipilduja."}
      ],
      "turret": [
        {"n": 6, "at": [0.683, 0.338], "text": "BTR-80 torn, taga suitsugranaadiheitjad."},
        {"text": "Torni taga pole kõrget kandilist kasti (RKhM-6-l on)."}
      ],
      "source": "Wikipedia: BTR-80; Army Guide: RKhM-4-01; ODIN WEG: RKhM-4"
    },
    "RKhM-6": {
      "platform": "BTR-80",
      "photo": "Army2016-495.jpg",
      "wheels": [
        {"n": 1, "at": [0.642, 0.7], "text": "BTR-80 veermik: neli telge."}
      ],
      "hull": [
        {"n": 2, "at": [0.883, 0.438], "text": "BTR-80 kere: summutid taga mõlemas nurgas."},
        {"text": "Taga paremal kollased lipud saasteala tähistamiseks nagu RKhM-4-l."}
      ],
      "armament": [
        {"n": 3, "at": [0.385, 0.412], "text": "BTR-80 relvastus: 14,5 mm raskekuulipilduja ja 7,62 mm kuulipilduja."}
      ],
      "turret": [
        {"n": 4, "at": [0.492, 0.35], "text": "BTR-80 torn, taga suitsugranaadiheitjad."},
        {"n": 5, "at": [0.6, 0.287], "text": "Torni taga kõrge kandiline kast, milles on kemotoimeaineid kaugelt avastav seade (RKhM-4-l pole)."},
        {"text": "Töö ajal on kast avatud."}
      ],
      "source": "Army Technology: RKhM-6; Strategy Page 06.12.2018; ODIN WEG: RKhM-6"
    },
    "BMP-1Ksh": {
      "platform": "BMP-1",
      "photo": "ParkPatriot2015part11-131.jpg",
      "wheels": [
        {"n": 1, "at": [0.302, 0.681], "text": "BMP-1 veermik: kuus roomikuratast, toestatud roomik."}
      ],
      "hull": [
        {"n": 2, "at": [0.667, 0.513], "text": "BMP-1 kere: terav nina, nina peal ribid."},
        {"n": 3, "at": [0.267, 0.283], "text": "Kere peal taga paremal pikk torukujuline antenniosade hoiukast."},
        {"text": "Kere peal taga keskel kandiline generaator."},
        {"text": "Taga neli antenni, kaks kummalgi pool."}
      ],
      "armament": [
        {"text": "73 mm kahurit pole, ainult 7,62 mm kuulipilduja."}
      ],
      "turret": [
        {"n": 4, "at": [0.367, 0.27], "text": "BMP-1 torn, aga see ei pöörle."},
        {"n": 5, "at": [0.55, 0.34], "text": "Kahuri asemel kokkupandud teleskoopmast: jäme toru, mille otsas on palju klambreid."},
        {"text": "Töö ajal tõstetakse mast püsti, kõrgus 10 m."}
      ],
      "source": "Wikipedia: BMP-1 variants; inetres.com: BMP-1; ODIN WEG: BMP-1KSh"
    },
    "R-149MA1": {
      "platform": "BTR-80",
      "photo": "R-149MA1_-_Engineering_technologies_2012_%282%29.jpg",
      "wheels": [
        {"n": 1, "at": [0.588, 0.811], "text": "BTR-80 veermik: neli telge."}
      ],
      "hull": [
        {"n": 2, "at": [0.5, 0.37], "text": "Kere keskosa laiem ja kõrgem kui BTR-80-l."},
        {"n": 3, "at": [0.559, 0.299], "text": "Kere peal mitu antenni."},
        {"n": 4, "at": [0.79, 0.37], "text": "Taga kere peal kaablirullid."}
      ],
      "armament": [
        {"text": "Relvastus puudub."}
      ],
      "turret": [
        {"text": "BTR-80 torni pole."},
        {"n": 5, "at": [0.617, 0.241], "text": "Katusel suur kandiline kast, esiosa kaldu, taga õhuvõre."},
        {"text": "Suuri raamantenne kere peal pole (R-166-0,5-l on)."}
      ],
      "source": "Army Recognition: R-149MA1, K1Sh1; weaponsystems.net: BTR-80"
    },
    "R-166-0,5": {
      "platform": "BTR-80",
      "photo": "R-166-0%2C5_radiostation_-_27th_Independent_Sevastopol_Guards_Motor_Rifle_Brigade_%282%29.jpg",
      "wheels": [
        {"n": 1, "at": [0.642, 0.8], "text": "BTR-80 veermik: neli telge."}
      ],
      "hull": [
        {"n": 2, "at": [0.62, 0.44], "text": "Kere keskosa laiem ja kõrgem kui BTR-80-l."},
        {"n": 3, "at": [0.733, 0.369], "text": "Kere küljel pikk kokkupandud antennimast."},
        {"n": 4, "at": [0.725, 0.244], "text": "Kere peal kaablirullid (fotol katte all)."}
      ],
      "armament": [
        {"text": "Relvastus puudub."}
      ],
      "turret": [
        {"text": "BTR-80 torni pole."},
        {"n": 5, "at": [0.367, 0.206], "text": "Kere peal kaks suurt raamantenni, üks juhi kohal ja teine keskel (R-149MA1-l pole)."}
      ],
      "source": "Militarnyi: R-166-0.5; weaponsystems.net: BTR-80"
    },
    "Tu-95": {
      "kind": "weft",
      "plane": true,
      "photo": "Russian_Bear_%27H%27_Aircraft_MOD_45158140.jpg",
      "wings": [
        {"n": 1, "at": [0.554, 0.682], "text": "Pikad kitsad tiivad, otstega tugevalt tahapoole suunatud."}
      ],
      "engine": [
        {"n": 2, "at": [0.379, 0.632], "text": "Neli propellermootorit, mis ulatuvad tiiva esiservast kaugele ette."},
        {"n": 3, "at": [0.237, 0.576], "text": "Igal mootoril kaks propellerit üksteise taga, pöörlevad vastassuundades."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.583, 0.53], "text": "Pikk ja peenike toru kujuga kere."},
        {"n": 5, "at": [0.102, 0.574], "text": "Suur ümar radarikate nina all."},
        {"n": 6, "at": [0.063, 0.446], "text": "Kabiini ees pikk tankimistoru."}
      ],
      "tail": [
        {"n": 7, "at": [0.863, 0.349], "text": "Üks suur kiil. Tipus pole pikka toru (Tu-142-l on)."},
        {"n": 8, "at": [0.893, 0.545], "text": "Saba otsas kahuritorn."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), C-7; Aviation Week: Russian naval aviation; Wikipedia: Tupolev Tu-95"
    },
    "Tu-142": {
      "kind": "weft",
      "plane": true,
      "platform": "Tu-95",
      "photo": "День_ВМФ_2020_СПб._Самолёт_Ту-142м.jpg",
      "wings": [
        {"n": 1, "at": [0.467, 0.3], "text": "Pikad kitsad tiivad, otstega tugevalt tahapoole suunatud."}
      ],
      "engine": [
        {"n": 2, "at": [0.583, 0.378], "text": "Neli propellermootorit, mis ulatuvad tiiva esiservast kaugele ette."},
        {"n": 3, "at": [0.676, 0.453], "text": "Igal mootoril kaks propellerit üksteise taga, pöörlevad vastassuundades."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.623, 0.546], "text": "Kere all tiibade juures suur piklik radarikate (Tu-95-l pole)."},
        {"n": 5, "at": [0.787, 0.525], "text": "Kabiini ees pikk tankimistoru."}
      ],
      "tail": [
        {"n": 6, "at": [0.171, 0.389], "text": "Üks suur kiil, tipus pikk taha suunatud toru (magnetanomaalia detektor; mitte kõigil)."},
        {"n": 7, "at": [0.218, 0.517], "text": "Saba otsas kahuritorn."}
      ],
      "source": "Aviation Week: How Russia is modernizing its naval aviation fleet; Wikipedia: Tupolev Tu-142"
    },
    "Tu-22M": {
      "kind": "weft",
      "plane": true,
      "photo": "RF-94154_24RED_T22M%28Tu-22M3%29_Russian_Air_Force_UUMB_1_%2834415698090%29.jpg",
      "wings": [
        {"n": 1, "at": [0.775, 0.496], "text": "Muudetava nurgaga tiivad kere keskosas."}
      ],
      "engine": [
        {"n": 2, "at": [0.382, 0.408], "text": "Kaks mootorit kõrvuti kere sees, suured kandilised õhuvõtuavad kere külgedel."},
        {"text": "Kaks väljalaset kõrvuti kere lõpus."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.125, 0.376], "text": "Pikk terav nina."},
        {"n": 4, "at": [0.479, 0.429], "text": "Kere on õhuvõtuavadest tagapool kandiline."}
      ],
      "tail": [
        {"n": 5, "at": [0.508, 0.381], "text": "Üks suur kiil, mille esiserv ulatub pikalt kere peale."},
        {"n": 6, "at": [0.613, 0.438], "text": "Kiilu all kahuritorn."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), C-6; Wikipedia: Tupolev Tu-22M"
    },
    "Tu-160": {
      "kind": "weft",
      "plane": true,
      "photo": "Tu-160_Russian_Air_Force_at_Kubinka_airbase.jpg",
      "wings": [
        {"n": 1, "at": [0.917, 0.569], "text": "Muudetava nurgaga tiivad."},
        {"n": 2, "at": [0.717, 0.537], "text": "Tiibade liikumatu sisemine osa on suur ja läheb sujuvalt kereks üle."}
      ],
      "engine": [
        {"n": 3, "at": [0.652, 0.627], "text": "Neli mootorit paarikaupa tiibade all, kandilised õhuvõtuavad."},
        {"text": "Väljalasked ulatuvad tiibade tagaservast tahapoole."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.208, 0.435], "text": "Pikk terav nina."}
      ],
      "tail": [
        {"n": 5, "at": [0.631, 0.416], "text": "Üks kiil, sabatiivad kiilu küljes, mitte kere küljes."},
        {"text": "Saba lõpeb terava koonusega, kahurit pole (Tu-22M-il on)."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), C-8; Wikipedia: Tupolev Tu-160"
    },
    "IL-76": {
      "kind": "weft",
      "plane": true,
      "photo": "Il-76MD-90A_maneuvering.jpg",
      "wings": [
        {"n": 1, "at": [0.8, 0.569], "text": "Tiivad kere ülaosas, veidi allapoole kaldu."}
      ],
      "engine": [
        {"n": 2, "at": [0.458, 0.525], "text": "Neli reaktiivmootorit eraldi tiibade all."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.203, 0.41], "text": "Nina alumises osas aknad."},
        {"n": 4, "at": [0.179, 0.477], "text": "Suur ümar radarikate nina all."},
        {"text": "Kere tagaosa tõuseb üles, all laadimisluuk."}
      ],
      "tail": [
        {"n": 5, "at": [0.696, 0.335], "text": "T-kujuline saba: sabatiivad kiilu tipus."},
        {"text": "Saba otsas kahuritorn (mitte kõigil)."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), D-15; Wikipedia: Ilyushin Il-76"
    },
    "IL-78M Midas": {
      "kind": "weft",
      "plane": true,
      "platform": "IL-76",
      "photo": "Russian_Air_Force%2C_RF-94276%2C_Ilyushin_IL-78M_Midas_%2851264552441%29.jpg",
      "wings": [
        {"n": 1, "at": [0.125, 0.179], "text": "Tiivad kere ülaosas, veidi allapoole kaldu."},
        {"n": 2, "at": [0.293, 0.25], "text": "Kummagi tiiva all väljaspool mootoreid tankimisseade voolikuga."}
      ],
      "engine": [
        {"n": 3, "at": [0.475, 0.294], "text": "Neli reaktiivmootorit eraldi tiibade all."}
      ],
      "fuselage": [
        {"n": 4, "at": [0.852, 0.265], "text": "Nina alumises osas aknad."},
        {"n": 5, "at": [0.858, 0.344], "text": "Suur ümar radarikate nina all."},
        {"n": 6, "at": [0.423, 0.695], "text": "Kere tagaosas vasakul kolmas tankimisseade."}
      ],
      "tail": [
        {"n": 7, "at": [0.321, 0.375], "text": "T-kujuline saba: sabatiivad kiilu tipus."},
        {"n": 8, "at": [0.273, 0.666], "text": "Saba otsas on tankimise operaatori koht, kahureid pole."}
      ],
      "source": "Wikipedia: Ilyushin Il-78; Migflug: Il-78; TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), D-15 (Il-76)"
    },
    "A-50": {
      "kind": "weft",
      "plane": true,
      "platform": "IL-76",
      "photo": "Beriev_A-50%2C_Russia_-_Air_Force_AN2229988.jpg",
      "wings": [
        {"n": 1, "at": [0.8, 0.444], "text": "Tiivad kere ülaosas, veidi allapoole kaldu."}
      ],
      "engine": [
        {"n": 2, "at": [0.306, 0.553], "text": "Neli reaktiivmootorit eraldi tiibade all."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.4, 0.272], "text": "Kere peal kahel toel suur kettakujuline radarikuppel."},
        {"n": 4, "at": [0.583, 0.528], "text": "Ninas aknaid pole (Il-76-l on)."},
        {"n": 5, "at": [0.618, 0.427], "text": "Kabiini ees pikk tankimistoru."},
        {"n": 6, "at": [0.342, 0.706], "text": "Kere külgedel rataste taga väikesed lisatiivad."}
      ],
      "tail": [
        {"n": 7, "at": [0.567, 0.201], "text": "T-kujuline saba: sabatiivad kiilu tipus."}
      ],
      "source": "GlobalSecurity: A-50 variants; Aerospaceweb: A-50; Migflug: A-50; Wikipedia: Beriev A-50"
    },
    "Antonov An-124": {
      "kind": "weft",
      "plane": true,
      "photo": "Antonov_An-124_Ruslan%2C_Russia_-_Air_Force_AN1653308.jpg",
      "wings": [
        {"n": 1, "at": [0.192, 0.488], "text": "Tiivad kere ülaosas, veidi allapoole kaldu."}
      ],
      "engine": [
        {"n": 2, "at": [0.477, 0.507], "text": "Neli suurt reaktiivmootorit eraldi tiibade all."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.662, 0.419], "text": "Väga suur ja jäme kere, kabiin kõrgel nina kohal."},
        {"n": 4, "at": [0.506, 0.6], "text": "Kummalgi pool kere all viis rattapaari üksteise taga."},
        {"n": 5, "at": [0.677, 0.535], "text": "Nina all kaks kahekordset ratast kõrvuti."},
        {"text": "Nina tõuseb laadimiseks üles."}
      ],
      "tail": [
        {"n": 6, "at": [0.283, 0.566], "text": "Sabatiivad on kere küljes, saba pole T-kujuline (Il-76-l on)."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), D-7; Wikipedia: Antonov An-124"
    },
    "An-12 Cub": {
      "kind": "weft",
      "plane": true,
      "photo": "Antonov_An-12BK%2C_Russia_-_Air_Force_AN1879625.jpg",
      "wings": [
        {"n": 1, "at": [0.783, 0.216], "text": "Sirged tiivad kere ülaosas, otsad allapoole kaldu."}
      ],
      "engine": [
        {"n": 2, "at": [0.554, 0.323], "text": "Neli propellermootorit, igal neli laba."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.09, 0.435], "text": "Ninas aknad."},
        {"n": 4, "at": [0.079, 0.52], "text": "Suur ümar radarikate nina all."},
        {"n": 5, "at": [0.7, 0.622], "text": "Kere tagaosa tõuseb üles, all laadimisluuk."}
      ],
      "tail": [
        {"n": 6, "at": [0.742, 0.44], "text": "Üks kiil, esiserva alaosas aste."},
        {"n": 7, "at": [0.863, 0.552], "text": "Saba otsas kahuritorn (mitte kõigil)."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), D-3; Wikipedia: Antonov An-12"
    },
    "IL-20M": {
      "kind": "weft",
      "plane": true,
      "photo": "Ilyushin_Il-20M_%282%29.jpg",
      "wings": [
        {"n": 1, "at": [0.458, 0.444], "text": "Sirged tiivad kere allosas, umbes kere keskel."}
      ],
      "engine": [
        {"n": 2, "at": [0.367, 0.45], "text": "Neli propellermootorit, igal neli laba."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.308, 0.598], "text": "Kere esiosa all pikk sigarikujuline radarikate."},
        {"n": 4, "at": [0.198, 0.509], "text": "Kere esiosa külgedel piklikud katted."},
        {"n": 5, "at": [0.573, 0.454], "text": "Kere külgedel ümmarguste akende read (Il-38-l pole)."},
        {"text": "Kere peal kaks satelliitside antenni (mitte kõigil)."}
      ],
      "tail": [
        {"n": 6, "at": [0.892, 0.369], "text": "Üks kiil."},
        {"n": 7, "at": [0.958, 0.447], "text": "Saba otsas pole pikka toru (Il-38-l on)."}
      ],
      "source": "Wikipedia: Ilyushin Il-20M; Migflug: Il-38"
    },
    "Il-38 May": {
      "kind": "weft",
      "plane": true,
      "photo": "RF-75355_IL38%28N%29_Russian_Navy_Air_Force_UUMB_%2832813341433%29.jpg",
      "wings": [
        {"n": 1, "at": [0.279, 0.507], "text": "Sirged tiivad kere allosas, nina poole nihutatud."}
      ],
      "engine": [
        {"n": 2, "at": [0.333, 0.457], "text": "Neli propellermootorit, igal neli laba."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.656, 0.555], "text": "Kere esiosa all suur ümar radarikate."},
        {"n": 4, "at": [0.648, 0.323], "text": "Kabiini kohal tugedel lapik kast (Il-38N)."},
        {"text": "Kere külgedel peaaegu pole aknaid (Il-20M-il on)."}
      ],
      "tail": [
        {"n": 5, "at": [0.182, 0.387], "text": "Üks kiil."},
        {"n": 6, "at": [0.148, 0.633], "text": "Saba otsas pikk toru (magnetanomaalia detektor)."}
      ],
      "source": "Migflug: Il-38; StrategyPage: Il-38N; Naval Technology: Il-38; Wikipedia: Ilyushin Il-38"
    },
    "Antonov An-26": {
      "kind": "weft",
      "plane": true,
      "photo": "Russian_Navy_Antonov_An-26_Dvurekov-3.jpg",
      "wings": [
        {"n": 1, "at": [0.479, 0.174], "text": "Sirged tiivad kere ülaosas."}
      ],
      "engine": [
        {"n": 2, "at": [0.338, 0.412], "text": "Kaks propellermootorit tiibade all, igal neli laba."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.092, 0.585], "text": "Ümar nina, ninas aknaid pole (An-30-l on)."},
        {"n": 4, "at": [0.242, 0.548], "text": "Vasakul küljel kabiini taga kumer vaatlusaken."},
        {"n": 5, "at": [0.725, 0.578], "text": "Kere tagaosa tõuseb üles, all laadimisluuk."}
      ],
      "tail": [
        {"n": 6, "at": [0.75, 0.44], "text": "Üks kiil, esiserva alaosas nurk."},
        {"n": 7, "at": [0.9, 0.381], "text": "Sabatiivad on veidi ülespoole kaldu."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), D-4; Wikipedia: Antonov An-26"
    },
    "An-30 Clank": {
      "kind": "weft",
      "plane": true,
      "photo": "An-30_-_RA-26226.jpg/960px-An-30_-_RA-26226.jpg",
      "wings": [
        {"n": 1, "at": [0.695, 0.439], "text": "Sirged tiivad kere ülaosas."}
      ],
      "engine": [
        {"n": 2, "at": [0.524, 0.485], "text": "Kaks propellermootorit tiibade all, igal neli laba."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.244, 0.543], "text": "Nina on suures osas klaasist."},
        {"n": 4, "at": [0.28, 0.451], "text": "Kabiin on kere pealispinnast kõrgemal."},
        {"text": "Kere all kaamerate luugid."}
      ],
      "tail": [
        {"n": 5, "at": [0.798, 0.3], "text": "Üks kiil."},
        {"n": 6, "at": [0.9, 0.503], "text": "Sabatiivad on veidi ülespoole kaldu."}
      ],
      "source": "Wikipedia: Antonov An-30; TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), D-4 (An-24/An-26)"
    },
    "An-72 Coaler": {
      "kind": "weft",
      "plane": true,
      "photo": "Russian_Air_Force_-_Antonov_An-72.jpg",
      "wings": [
        {"n": 1, "at": [0.553, 0.421], "text": "Tiivad kere ülaosas, veidi allapoole kaldu."}
      ],
      "engine": [
        {"n": 2, "at": [0.324, 0.404], "text": "Kaks suurt mootorit tiibade peal kere lähedal, õhuvõtuavad tiiva esiservast eespool."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.06, 0.585], "text": "Ümar nina, ninas aknaid pole."},
        {"n": 4, "at": [0.452, 0.621], "text": "Kummalgi pool kere all kaks ratast üksteise taga."},
        {"n": 5, "at": [0.702, 0.562], "text": "Kere tagaosa tõuseb üles, all laadimisluuk."}
      ],
      "tail": [
        {"n": 6, "at": [0.83, 0.222], "text": "T-kujuline saba: sabatiivad kiilu tipus."}
      ],
      "source": "TC 3-01.80 Visual Aircraft Recognition (U.S. Army, 2017), D-6; Wikipedia: Antonov An-72"
    },
    "Tu-214R": {
      "kind": "weft",
      "plane": true,
      "photo": "Tupolev_Tu-214R_inflight.jpg",
      "wings": [
        {"n": 1, "at": [0.796, 0.144], "text": "Tiivad kere allosas, otsad üles pööratud."}
      ],
      "engine": [
        {"n": 2, "at": [0.45, 0.419], "text": "Kaks suurt reaktiivmootorit tiibade all."}
      ],
      "fuselage": [
        {"n": 3, "at": [0.208, 0.407], "text": "Kere esiosa külgedel suured lapikud katted."},
        {"n": 4, "at": [0.204, 0.49], "text": "Kere esi- ja tagaosa all väljaulatuvad katted."},
        {"n": 5, "at": [0.732, 0.565], "text": "Kere tagaosa küljel ristikujuline antenn."},
        {"text": "Reisilennuki kujuga kere, osa aknaid puudub."}
      ],
      "tail": [
        {"n": 6, "at": [0.792, 0.438], "text": "Üks kiil, sabatiivad kere küljes."}
      ],
      "source": "GlobalSecurity: Tu-214R; Aircraft Recognition Guide: Tu-204/Tu-214; Eurasian Times: Tu-214R"
    },
    "Steregushchiy klass": {
      "kind": "ship",
      "photo": "10-YearAnniversary2018-02.jpg",
      "hull": [
        {
          "n": 1,
          "at": [
            0.82,
            0.437
          ],
          "text": "Ahtris lahtine kopteriplatvorm."
        }
      ],
      "deck": [
        {
          "n": 2,
          "at": [
            0.583,
            0.525
          ],
          "text": "Pikk ühes tükis tekiehitis ulatub pardast pardani, küljed on siledad ja kaldu."
        },
        {
          "n": 3,
          "at": [
            0.72,
            0.4
          ],
          "text": "Kopteriplatvormi ees kopteriangaar."
        }
      ],
      "masts": [
        {
          "n": 4,
          "at": [
            0.53,
            0.345
          ],
          "text": "Kaptenisilla taga kõrge kandiline mast, mille tipus on ümar radarikate."
        },
        {
          "n": 5,
          "at": [
            0.646,
            0.35
          ],
          "text": "Ahtri pool teine, väiksem mast (uuematel laevadel puudub)."
        }
      ],
      "armament": [
        {
          "n": 6,
          "at": [
            0.325,
            0.575
          ],
          "text": "Vööris 100 mm kahur A-190 nurgelises tornis."
        },
        {
          "n": 7,
          "at": [
            0.41,
            0.54
          ],
          "text": "Kahuri ja kaptenisilla vahel klassi esimesel laeval lähitõrjekompleks Kashtan, teistel õhutõrjerakettide Redut vertikaalstardiseade."
        }
      ],
      "source": "Wikipedia: Steregushchiy-class corvette, Gremyashchiy-class corvette; Military Factory: Steregushchiy (530); VVS Modelling: Pr.20380"
    },
    "Tarantul klass": {
      "kind": "ship",
      "photo": "Zarechny_%28parade%29.jpg",
      "hull": [
        {
          "n": 1,
          "at": [
            0.4,
            0.765
          ],
          "text": "Ülatekk on vöörist ahtrini ilma astmeteta."
        }
      ],
      "deck": [
        {
          "n": 2,
          "at": [
            0.46,
            0.69
          ],
          "text": "Kitsas ja kõrge tekiehitis, kaptenisild kohe kahuri taga."
        },
        {
          "n": 3,
          "at": [
            0.725,
            0.81
          ],
          "text": "Ahtri pool eraldi madalam tekiehitis."
        }
      ],
      "masts": [
        {
          "n": 4,
          "at": [
            0.44,
            0.545
          ],
          "text": "Kaptenisilla peal suur kuplikujuline radarikate (mitte kõigil)."
        },
        {
          "n": 5,
          "at": [
            0.545,
            0.41
          ],
          "text": "Kaptenisilla taga kõrge kitsas sõrestikmast."
        }
      ],
      "armament": [
        {
          "n": 6,
          "at": [
            0.65,
            0.72
          ],
          "text": "Kummalgi pardal kaks suurt laevatõrjeraketi konteinerit üksteise peal (rakettidega Kh-35 laevadel väiksemad konteinerid)."
        },
        {
          "n": 7,
          "at": [
            0.3,
            0.68
          ],
          "text": "Vööris 76 mm kahur AK-176."
        },
        {
          "n": 8,
          "at": [
            0.742,
            0.725
          ],
          "text": "Tagumise tekiehitise peal kaks kuuetorulist 30 mm kahurit AK-630 (mõnel lähitõrjekompleks Kashtan)."
        }
      ],
      "source": "Wikipedia: Tarantul-class corvette; Naval Encyclopedia: Tarantul class; TRISA WEG 2011, Vol. 3"
    },
    "Uragan/Karakurt klass": {
      "kind": "ship",
      "photo": "images/ships/karakurt_01.png",
      "hull": [
        {
          "n": 1,
          "at": [
            0.115,
            0.305
          ],
          "text": "Ahtris lühike lahtine tekk."
        }
      ],
      "deck": [
        {
          "n": 2,
          "at": [
            0.4,
            0.47
          ],
          "text": "Ühes tükis tekiehitis ulatub pardast pardani, küljed on kaldu."
        },
        {
          "n": 3,
          "at": [
            0.575,
            0.545
          ],
          "text": "Tekiehitise esisein on tugevalt kaldu."
        }
      ],
      "masts": [
        {
          "n": 4,
          "at": [
            0.495,
            0.355
          ],
          "text": "Kaptenisilla taga üks mast, selle ees suur ümar radarikate."
        },
        {
          "n": 5,
          "at": [
            0.55,
            0.41
          ],
          "text": "Kaptenisilla peal väiksem ümar radarikate."
        }
      ],
      "armament": [
        {
          "n": 6,
          "at": [
            0.655,
            0.63
          ],
          "text": "Vööris 76 mm kahur AK-176MA nurgelises tornis."
        },
        {
          "n": 7,
          "at": [
            0.385,
            0.385
          ],
          "text": "Kaptenisilla taga tekiehitise sees rakettide Kalibr vertikaalstardiseade."
        },
        {
          "n": 8,
          "at": [
            0.245,
            0.345
          ],
          "text": "Ahtri pool klassi kahel esimesel laeval kaks kuuetorulist 30 mm kahurit AK-630, teistel üks õhutõrjekompleks Pantsir-M."
        }
      ],
      "source": "Wikipedia: Karakurt-class corvette; Army Recognition: Project 22800"
    },
    "Nanuchka klass": {
      "kind": "ship",
      "photo": "Пассат_570.jpg",
      "hull": [
        {
          "n": 1,
          "at": [
            0.617,
            0.815
          ],
          "text": "Kere on pikkuse suhtes lai (59 × 12,6 m)."
        }
      ],
      "deck": [
        {
          "n": 2,
          "at": [
            0.572,
            0.605
          ],
          "text": "Kaptenisild laeva keskosas, raketikonteineritest kõrgemal."
        },
        {
          "n": 3,
          "at": [
            0.39,
            0.745
          ],
          "text": "Tekiehitise ahtripoolne osa on pikk ja madal."
        }
      ],
      "masts": [
        {
          "n": 4,
          "at": [
            0.58,
            0.51
          ],
          "text": "Kaptenisilla peal suur kuplikujuline radarikate."
        },
        {
          "n": 5,
          "at": [
            0.458,
            0.53
          ],
          "text": "Kaptenisilla taga lai sõrestikmast."
        }
      ],
      "armament": [
        {
          "n": 6,
          "at": [
            0.59,
            0.7
          ],
          "text": "Kummalgi pardal kolm suurt laevatõrjeraketi konteinerit (rakettidega Kh-35 laevadel väiksemad konteinerid)."
        },
        {
          "n": 7,
          "at": [
            0.135,
            0.795
          ],
          "text": "Kahur on ahtris, mitte vööris: 76 mm AK-176, vanematel laevadel 57 mm kaksikkahur AK-257."
        },
        {
          "n": 8,
          "at": [
            0.225,
            0.75
          ],
          "text": "Kahuri ees kuuetoruline 30 mm kahur AK-630 (vanematel laevadel puudub)."
        },
        {
          "n": 9,
          "at": [
            0.7,
            0.74
          ],
          "text": "Vööris õhutõrjerakettide Osa-M laskeseade, mis tõuseb teki alt välja."
        }
      ],
      "source": "Wikipedia: Nanuchka-class corvette; Naval Encyclopedia: Nanuchka class; TRISA WEG 2011, Vol. 3"
    },
    "Buyan-M klass": {
      "kind": "ship",
      "photo": "«Великий_Устюг».jpg",
      "hull": [
        {
          "n": 1,
          "at": [
            0.872,
            0.535
          ],
          "text": "Ahter on madal, tekk laskub ahtri suunas astmeliselt."
        }
      ],
      "deck": [
        {
          "n": 2,
          "at": [
            0.56,
            0.49
          ],
          "text": "Pikk ühes tükis tekiehitis ulatub pardast pardani, küljed on siledad ja kaldu."
        },
        {
          "n": 3,
          "at": [
            0.395,
            0.43
          ],
          "text": "Kaptenisild kohe kahuri taga."
        }
      ],
      "masts": [
        {
          "n": 4,
          "at": [
            0.497,
            0.34
          ],
          "text": "Kaptenisilla peal üks kaldus mast, mille tipus on suur ümar radarikate."
        },
        {
          "n": 5,
          "at": [
            0.453,
            0.405
          ],
          "text": "Masti ees väiksem ümar radarikate."
        }
      ],
      "armament": [
        {
          "n": 6,
          "at": [
            0.3,
            0.505
          ],
          "text": "Vööris 100 mm kahur A-190 nurgelises tornis."
        },
        {
          "n": 7,
          "at": [
            0.8,
            0.51
          ],
          "text": "Ahtri pool 30 mm kahur AK-630M2: kaks kuuetorulist kahurit üksteise kohal."
        },
        {
          "text": "Rakettide Kalibr vertikaalstardiseade on tekiehitise sees, küljelt pole seda näha."
        }
      ],
      "source": "Wikipedia: Buyan-M-class corvette"
    },
    "Neustrashimyy klass": {
      "kind": "ship",
      "photo": "RFS_Neustrashimy_%28FF_712%29.jpg",
      "hull": [
        {
          "n": 1,
          "at": [
            0.085,
            0.745
          ],
          "text": "Ahter on madal, ahtris kopteriplatvorm."
        },
        {
          "n": 2,
          "at": [
            0.9,
            0.76
          ],
          "text": "Pikk kere, kõrge vöör ulatub kaugele ette."
        }
      ],
      "deck": [
        {
          "n": 3,
          "at": [
            0.41,
            0.725
          ],
          "text": "Kaks eraldi tekiehitist, nende vahel selge vahe."
        },
        {
          "n": 4,
          "at": [
            0.235,
            0.725
          ],
          "text": "Tagumises tekiehitises kopteriangaar."
        }
      ],
      "masts": [
        {
          "n": 5,
          "at": [
            0.357,
            0.6
          ],
          "text": "Tagumine mast on kõrgem: sõrestikmast, mille tipus on suur kandiline radariantenn."
        },
        {
          "n": 6,
          "at": [
            0.505,
            0.625
          ],
          "text": "Eesmine mast kaptenisilla taga on madalam."
        }
      ],
      "armament": [
        {
          "n": 7,
          "at": [
            0.755,
            0.755
          ],
          "text": "Vööris 100 mm kahur ümaras tornis."
        },
        {
          "n": 8,
          "at": [
            0.655,
            0.75
          ],
          "text": "Kaptenisilla ees 12-toruline allveelaevatõrje raketiheitja RBU-6000."
        },
        {
          "text": "Kahuri taga teki sees õhutõrjerakettide SA-N-9 vertikaalstardiseade (ümarad kaaned)."
        },
        {
          "text": "Laeval Yaroslav Mudry on ka laevatõrjerakettide Kh-35 konteinerid."
        }
      ],
      "source": "Wikipedia: Neustrashimy-class frigate; Military Factory: Neustrashimyy; Naval Encyclopedia: Project 11540"
    }
  }
};
