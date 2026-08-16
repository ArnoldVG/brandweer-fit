Brandweer Fit 24/72 V12 RC
================================

Deze Release Candidate integreert de geplande V8 t/m V12 in één versie.

V8 — Data & planning
- maandkalender met D1-D4, geplande en uitgevoerde sessies
- verlof, ziekte, opleiding, extra dienst en geforceerde D1-D4 per datum/periode
- kazerne, thuis, buiten, hotel of geen locatie
- materiaal per trainingsdag; training wordt erop aangepast
- ICS agenda-import en 90-dagen agenda-export
- lokale activiteitimport: FIT, TCX, CSV en JSON
- automatische herkenning van 10-20 km woon-werkfiets op D1/D2
- geïmporteerde activiteit handmatig kunnen herclassificeren
- geplande versus uitgevoerde activiteiten zichtbaar

V9 — Adaptieve programmamotor
- 28-daagse programmabeslissing
- plateauherkenning
- vervroegde herstel/deloadlogica bij gecombineerde signalen
- herhaalde klacht + oefening kan rotatievoorstel activeren
- bewegingsvolume: squat/lunge, hinge, push, pull, carry, core, scapulair
- oefenrotaties en transparante Waarom?-uitleg
- dagelijkse readiness blijft boven langetermijnprogressie staan

V10 — Performance
- cardio per discipline: fiets, lopen, zwemmen, RowErg, volleybal
- optionele HR-zones; RPE blijft leidend
- aerobe efficiëntietrend wanneer voldoende HR/afstand/duur aanwezig zijn
- hardloopprogressie wordt afgeremd bij recente knieklachten
- calisthenics skill-trees voor push, pull en core
- Human Flag-module uit eerdere versies behouden
- persoonlijk brandweerprestatieprofiel
- werkcapaciteitsbenchmark behouden

V11 — Doelen, lichaam & voeding
- actieve langetermijndoelen
- doelgewicht en Ironman-doeldatum
- lichaamsgewicht, buikomtrek en optioneel vetpercentage
- echt 7-daags gewichtsaverage
- eenvoudige eiwit-, water-, creatine- en alcohollog
- waarschuwing wanneer gewicht snel daalt én kracht tegelijk terugloopt
- Ironman-roadmap op basis van werkelijk geregistreerde loop/fiets/zwemafstanden

V12 — Reliability / Release Candidate
- aparte demo/testmodus
- recovery snapshots en rollback
- undo na verwijderen van training
- foutlog
- exporteerbare diagnostiek
- ingebouwde self-test met 17 checks, waaronder 108 tijdsplanningsscenario's
- lokale data-integriteitscontrole
- schema-migratie met herstelpunt
- autosave/crash draft uit eerdere versies behouden
- Wake Lock tijdens actieve training waar browser/PWA dit ondersteunt
- PWA-updatecontrole
- offline PWA-cache
- mobiele navigatie voor alle hoofdmodules

V7.2 stabiliteitsverbeteringen blijven behouden:
- operationele 08:00-dienstgrens
- lokale datumlogica
- correcte profielgegevens
- doorlopende 12-wekenblokken
- week-12 deload
- interventietimer
- netto/bruto trainingstijd
- optionele klachtenregistratie
- oefenvervangingen
- re-entry na langere trainingsonderbreking
- automatische woon-werk- en volleybalbelasting
- bewerkbaar logboek

Belangrijke beperking
---------------------
Rechtstreekse Garmin-cloudsync / Health Connect vereist een OAuth/backend- of native
integratie en zit bewust niet in deze standalone PWA. V12 RC kan wel lokale FIT,
TCX, CSV en JSON exports importeren.

De readiness-, belasting- en programmamodellen zijn trainingsheuristieken en geen
medische diagnose of voorspeller van blessurerisico.
