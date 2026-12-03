# Flag image sources

Flag images in `server/assets/flags/{us-states,japan,territories,european}/` were downloaded from
[Wikimedia Commons](https://commons.wikimedia.org/) on 2026-11-19 and rendered to PNG (about 960 px wide).
(Not listed here, because they pre-date this file and their source is unknown: the 195 country flags under `flags/countries/`,
plus 13 earlier images: `japan/{akita,aomori,hokkaido,iwate,miyagi}`, `us-states/{alabama,alaska,arizona,arkansas,california,colorado}`,
`european/{bremen,lower-saxony}`.)

**How each flag was chosen:** the entity's current flag image per Wikidata (property P41, "preferred" rank, excluding
historical/ended flags), cross-checked against the flag shown in the English Wikipedia infobox. Differences were
reviewed by hand; the reviewed overrides are marked **override** below. "Last revised" is the date of the current
Commons file revision, not the date the flag was adopted.

## Not included

These 7 territories were removed from `answers-territories.json` because they have no genuine distinct flag (they use their
parent country's flag, or only a fictional/proposed one exists): Akrotiri and Dhekelia, Bouvet Island, Heard Island and
McDonald Islands, Svalbard, Clipperton Island, Cocos (Keeling) Islands, Saint Martin.

## Licences

- 193 files are Public domain or CC0: no attribution required.
- 25 files are under licences that require attribution and/or share-alike (listed first below).
  Converting an SVG to PNG may count as an adaptation under CC BY-SA; if that matters for this site, review these.

### Files that require attribution

| Flag | Commons file | Licence | Author (per Commons) |
|---|---|---|---|
| european/andalusia | [Flag of Andalucía.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Andaluc%C3%ADa.svg) | CC BY-SA 4.0 | Miguillen
 


This picture was made for the Taller de Heráldica y vexilología of Spanish Wikipedia. |
| european/apulia | [Flag of Apulia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Apulia.svg) | CC BY-SA 3.0 | Angelus |
| european/aragon | [Flag of Aragon.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Aragon.svg) | CC BY-SA 3.0 | see file page |
| european/basque-country | [Flag of the Basque Country.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Basque_Country.svg) | CC BY-SA 2.5 | Daniele Schirmo aka Frankie688 |
| european/bourgogne-franche-comte | [Flag of the region Bourgogne-Franche-Comté.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_region_Bourgogne-Franche-Comt%C3%A9.svg) | CC BY-SA 4.0 | Geraldiker |
| european/cantabria | [Flag of Cantabria (Official).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Cantabria_(Official).svg) | CC BY-SA 2.5 | Miguillen |
| european/castile-and-leon | [Flag of Castile and León.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Castile_and_Le%C3%B3n.svg) | CC BY 3.0 | Rastrojo (D•ES) |
| european/emilia-romagna | [Flag of Emilia-Romagna (de facto).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Emilia-Romagna_(de_facto).svg) | CC BY-SA 4.0 | Gambo7 |
| european/gotland | [Flag of Gotland.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Gotland.svg) | CC BY-SA 3.0 | see file page |
| european/grand-est | [Flag of Grand Est (2022-present).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Grand_Est_(2022-present).svg) | CC BY 4.0 | Burjkh |
| european/la-rioja | [Flag of La Rioja (with coat of arms).svg](https://commons.wikimedia.org/wiki/File:Flag_of_La_Rioja_(with_coat_of_arms).svg) | CC BY 2.5 | jynus |
| european/madeira | [Flag of Madeira.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Madeira.svg) | CC BY-SA 1.0 | Original:  Brian Boru Vector:  Nuno Tavares |
| european/occitanie | [Flag of Région Occitanie.svg](https://commons.wikimedia.org/wiki/File:Flag_of_R%C3%A9gion_Occitanie.svg) | CC BY-SA 4.0 | Jfblanc |
| european/pays-de-la-loire | [Flag of Pays de la Loire.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Pays_de_la_Loire.svg) | CC BY-SA 4.0 | Burjkh |
| european/provence-alpes-cote-dazur | [Flag of Provence-Alpes-Côte d'Azur.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Provence-Alpes-C%C3%B4te_d'Azur.svg) | CC BY-SA 3.0 | Diades |
| european/sardinia | [Flag of Sardinia, Italy.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Sardinia%2C_Italy.svg) | CC BY-SA 3.0 | Angelus |
| european/tuscany | [Flag of Tuscany.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Tuscany.svg) | CC BY-SA 3.0 | Angelo Romano |
| european/veneto | [Flag of Veneto.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Veneto.svg) | CC BY-SA 3.0 | Derivative work: F l a n k e r |
| japan/hiroshima | [Flag of Hiroshima Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Hiroshima_Prefecture.svg) | No licence tag on Commons (unverified) | Unknown |
| japan/kagawa | [Flag of Kagawa Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Kagawa_Prefecture.svg) | CC BY-SA 3.0 | Zscout370, Mike Rohsopht |
| territories/guadeloupe | [Flag of Guadeloupe (Local).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Guadeloupe_(Local).svg) | CC BY-SA 4.0 | Germenfer |
| territories/saba | [Flag of Saba.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Saba.svg) | CC BY-SA 3.0 | see file page |
| territories/saint-barthelemy | [Flag of Saint Barthélemy (local).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Saint_Barth%C3%A9lemy_(local).svg) | CC BY 2.5 | The arms are from User:Manassas's Image:Blason St Barthélémy TOM entire.svg. |
| territories/sint-eustatius | [Flag of Sint Eustatius.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Sint_Eustatius.svg) | CC BY-SA 4.0 | User:Andrwsc |
| us-states/mississippi | [Flag of Mississippi.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Mississippi.svg) | Copyrighted free use | Rocky Vaughn, Sue Anna Joe, Dominique Pugh, Clay Moss, Kara Giles, Micah Whitson and the Mississippi Department of Archi |

## All flags

### US State Flags (44 downloaded)

| Slug | Commons file | Licence | Last revised | Note |
|---|---|---|---|---|
| connecticut | [Flag of Connecticut.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Connecticut.svg) | Public domain | 2025-04-25 |  |
| delaware | [Flag of Delaware.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Delaware.svg) | Public domain | 2022-11-25 |  |
| florida | [Flag of Florida.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Florida.svg) | Public domain | 2026-08-23 |  |
| georgia | [Flag of the State of Georgia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_State_of_Georgia.svg) | Public domain | 2025-11-09 |  |
| hawaii | [Flag of Hawaii.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Hawaii.svg) | Public domain | 2026-03-31 |  |
| idaho | [Flag of Idaho.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Idaho.svg) | Public domain | 2022-11-28 |  |
| illinois | [Flag of Illinois.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Illinois.svg) | Public domain | 2025-09-30 |  |
| indiana | [Flag of Indiana.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Indiana.svg) | Public domain | 2025-06-18 |  |
| iowa | [Flag of Iowa.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Iowa.svg) | Public domain | 2024-10-10 |  |
| kansas | [Flag of Kansas.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Kansas.svg) | Public domain | 2026-01-22 |  |
| kentucky | [Flag of Kentucky.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Kentucky.svg) | Public domain | 2024-01-30 |  |
| louisiana | [Flag of Louisiana.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Louisiana.svg) | Public domain | 2022-11-28 |  |
| maine | [Flag of Maine.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Maine.svg) | Public domain | 2023-02-15 |  |
| maryland | [Flag of Maryland.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Maryland.svg) | Public domain | 2023-06-02 |  |
| massachusetts | [Flag of Massachusetts.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Massachusetts.svg) | Public domain | 2022-11-28 |  |
| michigan | [Flag of Michigan.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Michigan.svg) | Public domain | 2025-04-19 |  |
| minnesota | [Flag of Minnesota.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Minnesota.svg) | Public domain | 2024-07-16 |  |
| mississippi | [Flag of Mississippi.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Mississippi.svg) | Copyrighted free use | 2021-08-24 |  |
| missouri | [Flag of Missouri.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Missouri.svg) | Public domain | 2026-08-21 |  |
| montana | [Flag of Montana.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Montana.svg) | Public domain | 2025-08-20 |  |
| nebraska | [Flag of Nebraska.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Nebraska.svg) | Public domain | 2026-09-15 |  |
| nevada | [Flag of Nevada.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Nevada.svg) | Public domain | 2022-11-25 |  |
| new-hampshire | [Flag of New Hampshire.svg](https://commons.wikimedia.org/wiki/File:Flag_of_New_Hampshire.svg) | Public domain | 2023-12-08 |  |
| new-jersey | [Flag of New Jersey.svg](https://commons.wikimedia.org/wiki/File:Flag_of_New_Jersey.svg) | Public domain | 2026-09-17 |  |
| new-mexico | [Flag of New Mexico.svg](https://commons.wikimedia.org/wiki/File:Flag_of_New_Mexico.svg) | Public domain | 2026-03-21 |  |
| new-york | [Flag of New York.svg](https://commons.wikimedia.org/wiki/File:Flag_of_New_York.svg) | Public domain | 2026-09-11 |  |
| north-carolina | [Flag of North Carolina.svg](https://commons.wikimedia.org/wiki/File:Flag_of_North_Carolina.svg) | Public domain | 2025-11-08 |  |
| north-dakota | [Flag of North Dakota.svg](https://commons.wikimedia.org/wiki/File:Flag_of_North_Dakota.svg) | Public domain | 2025-11-12 |  |
| ohio | [Flag of Ohio.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Ohio.svg) | Public domain | 2025-11-08 |  |
| oklahoma | [Flag of Oklahoma.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Oklahoma.svg) | Public domain | 2022-11-25 |  |
| oregon | [Flag of Oregon.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Oregon.svg) | Public domain | 2026-08-21 |  |
| pennsylvania | [Flag of Pennsylvania.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Pennsylvania.svg) | Public domain | 2026-08-21 |  |
| rhode-island | [Flag of Rhode Island.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Rhode_Island.svg) | Public domain | 2025-06-29 |  |
| south-carolina | [Flag of South Carolina.svg](https://commons.wikimedia.org/wiki/File:Flag_of_South_Carolina.svg) | Public domain | 2026-02-22 |  |
| south-dakota | [Flag of South Dakota.svg](https://commons.wikimedia.org/wiki/File:Flag_of_South_Dakota.svg) | Public domain | 2022-11-25 |  |
| tennessee | [Flag of Tennessee.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Tennessee.svg) | Public domain | 2026-01-21 |  |
| texas | [Flag of Texas.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Texas.svg) | Public domain | 2025-09-29 |  |
| utah | [Flag of Utah.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Utah.svg) | Public domain | 2024-05-14 |  |
| vermont | [Flag of Vermont.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Vermont.svg) | Public domain | 2022-11-25 |  |
| virginia | [Flag of Virginia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Virginia.svg) | Public domain | 2025-08-07 |  |
| washington | [Flag of Washington.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Washington.svg) | Public domain | 2026-09-12 |  |
| west-virginia | [Flag of West Virginia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_West_Virginia.svg) | Public domain | 2025-11-09 |  |
| wisconsin | [Flag of Wisconsin.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Wisconsin.svg) | Public domain | 2022-11-28 |  |
| wyoming | [Flag of Wyoming.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Wyoming.svg) | Public domain | 2025-11-08 |  |

### Japanese Prefectures (42 downloaded)

| Slug | Commons file | Licence | Last revised | Note |
|---|---|---|---|---|
| aichi | [Flag of Aichi Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Aichi_Prefecture.svg) | Public domain | 2023-10-04 |  |
| chiba | [Flag of Chiba Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Chiba_Prefecture.svg) | Public domain | 2024-03-11 |  |
| ehime | [Flag of Ehime Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Ehime_Prefecture.svg) | Public domain | 2023-10-05 |  |
| fukui | [Flag of Fukui Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Fukui_Prefecture.svg) | Public domain | 2022-02-14 |  |
| fukuoka | [Flag of Fukuoka Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Fukuoka_Prefecture.svg) | Public domain | 2021-12-02 |  |
| fukushima | [Flag of Fukushima Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Fukushima_Prefecture.svg) | Public domain | 2021-08-09 |  |
| gifu | [Flag of Gifu Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Gifu_Prefecture.svg) | Public domain | 2011-08-18 |  |
| gunma | [Flag of Gunma Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Gunma_Prefecture.svg) | Public domain | 2022-01-07 |  |
| hiroshima | [Flag of Hiroshima Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Hiroshima_Prefecture.svg) | No licence tag on Commons (unverified) | 2021-10-19 |  |
| hyogo | [Flag of Hyogo Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Hyogo_Prefecture.svg) | Public domain | 2023-10-05 |  |
| ibaraki | [Flag of Ibaraki Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Ibaraki_Prefecture.svg) | Public domain | 2022-06-20 |  |
| ishikawa | [Flag of Ishikawa Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Ishikawa_Prefecture.svg) | Public domain | 2010-03-25 |  |
| kagawa | [Flag of Kagawa Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Kagawa_Prefecture.svg) | CC BY-SA 3.0 | 2021-08-11 |  |
| kagoshima | [Flag of Kagoshima Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Kagoshima_Prefecture.svg) | Public domain | 2021-08-19 |  |
| kanagawa | [Flag of Kanagawa Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Kanagawa_Prefecture.svg) | Public domain | 2021-12-17 |  |
| kochi | [Flag of Kochi Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Kochi_Prefecture.svg) | Public domain | 2021-11-05 |  |
| kumamoto | [Flag of Kumamoto Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Kumamoto_Prefecture.svg) | Public domain | 2021-11-05 |  |
| kyoto | [Flag of Kyoto Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Kyoto_Prefecture.svg) | Public domain | 2021-08-31 |  |
| mie | [Flag of Mie Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Mie_Prefecture.svg) | Public domain | 2021-10-16 |  |
| miyazaki | [Flag of Miyazaki Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Miyazaki_Prefecture.svg) | Public domain | 2021-08-11 |  |
| nagano | [Flag of Nagano Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Nagano_Prefecture.svg) | Public domain | 2022-02-12 |  |
| nagasaki | [Flag of Nagasaki Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Nagasaki_Prefecture.svg) | Public domain | 2026-07-10 |  |
| nara | [Flag of Nara Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Nara_Prefecture.svg) | Public domain | 2010-10-27 |  |
| niigata | [Flag of Niigata Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Niigata_Prefecture.svg) | Public domain | 2025-11-14 |  |
| oita | [Flag of Oita Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Oita_Prefecture.svg) | Public domain | 2021-12-10 |  |
| okayama | [Flag of Okayama Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Okayama_Prefecture.svg) | Public domain | 2010-05-20 |  |
| okinawa | [Flag of Okinawa Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Okinawa_Prefecture.svg) | Public domain | 2025-01-11 |  |
| osaka | [Flag of Osaka Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Osaka_Prefecture.svg) | Public domain | 2021-08-10 |  |
| saga | [Flag of Saga Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Saga_Prefecture.svg) | Public domain | 2022-01-12 |  |
| saitama | [Flag of Saitama Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Saitama_Prefecture.svg) | Public domain | 2021-11-10 |  |
| shiga | [Flag of Shiga Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Shiga_Prefecture.svg) | Public domain | 2021-08-10 |  |
| shimane | [Flag of Shimane Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Shimane_Prefecture.svg) | Public domain | 2021-08-10 |  |
| shizuoka | [Flag of Shizuoka Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Shizuoka_Prefecture.svg) | Public domain | 2021-08-10 |  |
| tochigi | [Flag of Tochigi Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Tochigi_Prefecture.svg) | Public domain | 2021-11-18 |  |
| tokushima | [Flag of Tokushima Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Tokushima_Prefecture.svg) | Public domain | 2021-12-11 |  |
| tokyo | [Flag of Tokyo Metropolis.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Tokyo_Metropolis.svg) | Public domain | 2021-08-09 |  |
| tottori | [Flag of Tottori Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Tottori_Prefecture.svg) | Public domain | 2021-08-08 |  |
| toyama | [Flag of Toyama Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Toyama_Prefecture.svg) | Public domain | 2023-10-04 |  |
| wakayama | [Flag of Wakayama Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Wakayama_Prefecture.svg) | Public domain | 2021-08-10 |  |
| yamagata | [Flag of Yamagata Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Yamagata_Prefecture.svg) | Public domain | 2013-07-29 |  |
| yamaguchi | [Flag of Yamaguchi Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Yamaguchi_Prefecture.svg) | Public domain | 2021-08-10 |  |
| yamanashi | [Flag of Yamanashi Prefecture.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Yamanashi_Prefecture.svg) | Public domain | 2022-01-25 |  |

### Territories & Dependencies (48 downloaded)

| Slug | Commons file | Licence | Last revised | Note |
|---|---|---|---|---|
| aland-islands | [Flag of Åland.svg](https://commons.wikimedia.org/wiki/File:Flag_of_%C3%85land.svg) | Public domain | 2025-09-22 |  |
| american-samoa | [Flag of American Samoa.svg](https://commons.wikimedia.org/wiki/File:Flag_of_American_Samoa.svg) | Public domain | 2025-11-09 | replaced an earlier 500px image |
| anguilla | [Flag of Anguilla.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Anguilla.svg) | Public domain | 2024-07-27 | replaced an earlier 610px image |
| aruba | [Flag of Aruba.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Aruba.svg) | Public domain | 2026-03-31 |  |
| bermuda | [Flag of Bermuda.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Bermuda.svg) | Public domain | 2026-03-31 | replaced an earlier 601px image |
| bonaire | [Flag of Bonaire.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Bonaire.svg) | Public domain | 2022-01-09 |  |
| british-antarctic-territory | [Flag of the British Antarctic Territory.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_British_Antarctic_Territory.svg) | Public domain | 2023-08-03 |  |
| british-indian-ocean-territory | [Flag of the British Indian Ocean Territory 2025.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_British_Indian_Ocean_Territory_2025.svg) | Public domain | 2026-04-16 | override |
| british-virgin-islands | [Flag of the British Virgin Islands.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_British_Virgin_Islands.svg) | Public domain | 2023-08-03 |  |
| cayman-islands | [Flag of the Cayman Islands.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Cayman_Islands.svg) | Public domain | 2023-09-04 | replaced an earlier 500px image |
| christmas-island | [Flag of Christmas Island.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Christmas_Island.svg) | Public domain | 2026-10-16 |  |
| cook-islands | [Flag of the Cook Islands.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Cook_Islands.svg) | Public domain | 2023-08-03 |  |
| curacao | [Flag of Curaçao.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Cura%C3%A7ao.svg) | Public domain | 2024-03-12 |  |
| falkland-islands | [Flag of the Falkland Islands.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Falkland_Islands.svg) | Public domain | 2026-06-05 |  |
| faroe-islands | [Flag of the Faroe Islands.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Faroe_Islands.svg) | Public domain | 2022-02-27 |  |
| french-guiana | [Flag of French Guiana.svg](https://commons.wikimedia.org/wiki/File:Flag_of_French_Guiana.svg) | Public domain | 2023-09-09 | override |
| french-polynesia | [Flag of French Polynesia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_French_Polynesia.svg) | CC0 | 2026-03-31 |  |
| french-southern-and-antarctic-lands | [Flag of the French Southern and Antarctic Lands.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_French_Southern_and_Antarctic_Lands.svg) | Public domain | 2026-07-08 |  |
| gibraltar | [Flag of Gibraltar.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Gibraltar.svg) | Public domain | 2014-09-08 |  |
| greenland | [Flag of Greenland.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Greenland.svg) | Public domain | 2023-08-02 |  |
| guadeloupe | [Flag of Guadeloupe (Local).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Guadeloupe_(Local).svg) | CC BY-SA 4.0 | 2021-09-29 | override |
| guam | [Flag of Guam.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Guam.svg) | Public domain | 2026-03-31 |  |
| guernsey | [Flag of Guernsey.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Guernsey.svg) | CC0 | 2022-08-24 | override |
| hong-kong | [Flag of Hong Kong.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Hong_Kong.svg) | Public domain | 2021-09-07 |  |
| isle-of-man | [Flag of the Isle of Man.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Isle_of_Man.svg) | CC0 | 2014-03-30 |  |
| jersey | [Flag of Jersey.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Jersey.svg) | Public domain | 2023-12-30 |  |
| macau | [Flag of Macau.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Macau.svg) | Public domain | 2021-02-12 |  |
| martinique | [Flag-of-Martinique.svg](https://commons.wikimedia.org/wiki/File:Flag-of-Martinique.svg) | Public domain | 2023-03-14 |  |
| mayotte | [Flag of Mayotte (Local).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Mayotte_(Local).svg) | CC0 | 2022-05-03 |  |
| montserrat | [Flag of Montserrat.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Montserrat.svg) | Public domain | 2023-09-18 |  |
| new-caledonia | [Flag of FLNKS.svg](https://commons.wikimedia.org/wiki/File:Flag_of_FLNKS.svg) | Public domain | 2026-03-30 |  |
| niue | [Flag of Niue.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Niue.svg) | Public domain | 2019-09-16 |  |
| norfolk-island | [Flag of Norfolk Island.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Norfolk_Island.svg) | CC0 | 2023-08-30 |  |
| northern-mariana-islands | [Flag of the Northern Mariana Islands.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Northern_Mariana_Islands.svg) | Public domain | 2026-07-20 |  |
| pitcairn-islands | [Flag of the Pitcairn Islands.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Pitcairn_Islands.svg) | Public domain | 2019-09-22 |  |
| puerto-rico | [Flag of Puerto Rico.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Puerto_Rico.svg) | Public domain | 2024-03-12 |  |
| reunion | [Flag of Réunion (unofficial).svg](https://commons.wikimedia.org/wiki/File:Flag_of_R%C3%A9union_(unofficial).svg) | Public domain | 2026-10-27 | override |
| saba | [Flag of Saba.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Saba.svg) | CC BY-SA 3.0 | 2013-12-09 |  |
| saint-barthelemy | [Flag of Saint Barthélemy (local).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Saint_Barth%C3%A9lemy_(local).svg) | CC BY 2.5 | 2023-08-03 |  |
| saint-helena | [Flag of Saint Helena.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Saint_Helena.svg) | Public domain | 2025-03-03 | override |
| saint-pierre-and-miquelon | [Flag of Saint-Pierre and Miquelon.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Saint-Pierre_and_Miquelon.svg) | Public domain | 2019-03-05 |  |
| sint-eustatius | [Flag of Sint Eustatius.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Sint_Eustatius.svg) | CC BY-SA 4.0 | 2013-01-25 |  |
| sint-maarten | [Flag of Sint Maarten.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Sint_Maarten.svg) | Public domain | 2026-02-19 |  |
| south-georgia-and-south-sandwich-islands | [Flag of South Georgia and the South Sandwich Islands.svg](https://commons.wikimedia.org/wiki/File:Flag_of_South_Georgia_and_the_South_Sandwich_Islands.svg) | CC0 | 2026-03-31 |  |
| tokelau | [Flag of Tokelau.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Tokelau.svg) | Public domain | 2023-08-03 |  |
| turks-and-caicos-islands | [Flag of the Turks and Caicos Islands.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Turks_and_Caicos_Islands.svg) | Public domain | 2019-02-22 |  |
| us-virgin-islands | [Flag of the United States Virgin Islands.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_United_States_Virgin_Islands.svg) | Public domain | 2022-12-11 |  |
| wallis-and-futuna | [Flag of Wallis and Futuna.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Wallis_and_Futuna.svg) | Public domain | 2025-08-14 |  |

### European Regional (84 downloaded)

| Slug | Commons file | Licence | Last revised | Note |
|---|---|---|---|---|
| abruzzo | [Flag of Abruzzo.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Abruzzo.svg) | Public domain | 2024-10-20 |  |
| andalusia | [Flag of Andalucía.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Andaluc%C3%ADa.svg) | CC BY-SA 4.0 | 2019-05-07 |  |
| aosta-valley | [Flag of Valle d'Aosta.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Valle_d'Aosta.svg) | Public domain | 2021-02-18 |  |
| apulia | [Flag of Apulia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Apulia.svg) | CC BY-SA 3.0 | 2025-06-07 |  |
| aragon | [Flag of Aragon.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Aragon.svg) | CC BY-SA 3.0 | 2026-07-22 |  |
| asturias | [Flag of Asturias.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Asturias.svg) | Public domain | 2014-06-21 | override |
| auvergne-rhone-alpes | [Flag of the region Auvergne-Rhône-Alpes.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_region_Auvergne-Rh%C3%B4ne-Alpes.svg) | Public domain | 2023-02-09 |  |
| azores | [Flag of the Azores.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Azores.svg) | Public domain | 2023-08-03 |  |
| baden-wurttemberg | [Flag of Baden-Württemberg.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Baden-W%C3%BCrttemberg.svg) | Public domain | 2026-10-27 |  |
| balearic-islands | [Flag of the Balearic Islands.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Balearic_Islands.svg) | CC0 | 2014-06-21 |  |
| basilicata | [Flag of Basilicata.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Basilicata.svg) | Public domain | 2024-04-16 |  |
| basque-country | [Flag of the Basque Country.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Basque_Country.svg) | CC BY-SA 2.5 | 2015-09-05 |  |
| bavaria | [Flag of Bavaria (lozengy).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Bavaria_(lozengy).svg) | Public domain | 2025-01-08 | override |
| berlin | [Flag of Berlin.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Berlin.svg) | Public domain | 2024-07-24 |  |
| bern | [CHE Bern BE Flag.svg](https://commons.wikimedia.org/wiki/File:CHE_Bern_BE_Flag.svg) | Public domain | 2025-05-04 |  |
| bornholm | [Flag of Denmark Bornholm.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Denmark_Bornholm.svg) | Public domain | 2006-07-06 |  |
| bourgogne-franche-comte | [Flag of the region Bourgogne-Franche-Comté.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_region_Bourgogne-Franche-Comt%C3%A9.svg) | CC BY-SA 4.0 | 2024-09-28 |  |
| brandenburg | [Flag of Brandenburg.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Brandenburg.svg) | Public domain | 2020-05-21 |  |
| brittany | [Flag of Brittany (Gwenn ha du).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Brittany_(Gwenn_ha_du).svg) | Public domain | 2012-08-25 |  |
| brussels | [Flag of the Brussels-Capital Region.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Brussels-Capital_Region.svg) | Public domain | 2026-09-29 |  |
| calabria | [Flag of Calabria.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Calabria.svg) | Public domain | 2020-02-29 |  |
| campania | [Flag of Campania.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Campania.svg) | Public domain | 2023-04-02 |  |
| canary-islands | [Flag of the Canary Islands.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Canary_Islands.svg) | Public domain | 2026-05-15 | override |
| cantabria | [Flag of Cantabria (Official).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Cantabria_(Official).svg) | CC BY-SA 2.5 | 2022-05-25 |  |
| castile-and-leon | [Flag of Castile and León.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Castile_and_Le%C3%B3n.svg) | CC BY 3.0 | 2012-04-29 |  |
| castile-la-mancha | [Flag of Castile-La Mancha.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Castile-La_Mancha.svg) | Public domain | 2009-09-03 |  |
| catalonia | [Flag of Catalonia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Catalonia.svg) | Public domain | 2011-02-19 |  |
| centre-val-de-loire | [Flag of Centre-Val de Loire.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Centre-Val_de_Loire.svg) | Public domain | 2014-01-19 |  |
| cornwall | [Flag of Cornwall.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Cornwall.svg) | Public domain | 2026-03-20 |  |
| corsica | [Flag of Corsica.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Corsica.svg) | CC0 | 2023-08-03 |  |
| emilia-romagna | [Flag of Emilia-Romagna (de facto).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Emilia-Romagna_(de_facto).svg) | CC BY-SA 4.0 | 2024-02-11 |  |
| england | [Flag of England.svg](https://commons.wikimedia.org/wiki/File:Flag_of_England.svg) | Public domain | 2021-05-24 |  |
| extremadura | [Flag of Extremadura, Spain (with coat of arms).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Extremadura%2C_Spain_(with_coat_of_arms).svg) | Public domain | 2009-05-08 |  |
| flanders | [Flag of Flanders.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Flanders.svg) | CC0 | 2026-10-09 | override |
| friuli-venezia-giulia | [Flag of Friuli-Venezia Giulia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Friuli-Venezia_Giulia.svg) | Public domain | 2021-04-05 |  |
| galicia | [Flag of Galicia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Galicia.svg) | Public domain | 2006-02-26 |  |
| geneva | [Flag of Canton of Geneva.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Canton_of_Geneva.svg) | Public domain | 2022-06-14 |  |
| gotland | [Flag of Gotland.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Gotland.svg) | CC BY-SA 3.0 | 2025-07-13 | override |
| grand-est | [Flag of Grand Est (2022-present).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Grand_Est_(2022-present).svg) | CC BY 4.0 | 2026-05-04 | override |
| hamburg | [Flag of Hamburg.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Hamburg.svg) | Public domain | 2014-10-17 |  |
| hauts-de-france | [Flag of the Region of Hauts-de-France.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Region_of_Hauts-de-France.svg) | CC0 | 2021-04-07 |  |
| hesse | [Flag of Hesse (state).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Hesse_(state).svg) | Public domain | 2023-01-30 | override: state service flag with coat of arms (same design as the earlier 500px image); Wikidata's default is the plain red/white civil flag |
| ile-de-france | [IDF flag.svg](https://commons.wikimedia.org/wiki/File:IDF_flag.svg) | Public domain | 2020-09-24 |  |
| jutland | [Flag of Jutland.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Jutland.svg) | CC0 | 2024-08-17 | override |
| la-rioja | [Flag of La Rioja (with coat of arms).svg](https://commons.wikimedia.org/wiki/File:Flag_of_La_Rioja_(with_coat_of_arms).svg) | CC BY 2.5 | 2014-06-21 |  |
| lapland | [Flag of Lapland (Finland).gif](https://commons.wikimedia.org/wiki/File:Flag_of_Lapland_(Finland).gif) | Public domain | 2023-02-05 | override, MODIFIED: source is a 216x216 GIF; upscaled and centred on a 960x640 (3:2) field of the same red so its shape matches other flags |
| lazio | [Flag of Lazio.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Lazio.svg) | Public domain | 2024-03-10 |  |
| liguria | [Flag of Liguria.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Liguria.svg) | Public domain | 2023-10-07 |  |
| lombardy | [Flag of Lombardy.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Lombardy.svg) | Public domain | 2024-06-09 |  |
| madeira | [Flag of Madeira.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Madeira.svg) | CC BY-SA 1.0 | 2021-05-06 |  |
| madrid | [Flag of the Community of Madrid.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Community_of_Madrid.svg) | CC0 | 2021-08-01 |  |
| marche | [Flag of Marche.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Marche.svg) | Public domain | 2022-10-22 |  |
| mecklenburg-vorpommern | [Flag of Mecklenburg-Western Pomerania.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Mecklenburg-Western_Pomerania.svg) | Public domain | 2016-06-11 |  |
| molise | [Flag of Molise.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Molise.svg) | Public domain | 2020-02-28 |  |
| murcia | [Flag of the Region of Murcia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Region_of_Murcia.svg) | CC0 | 2014-06-21 |  |
| navarre | [Bandera de Navarra.svg](https://commons.wikimedia.org/wiki/File:Bandera_de_Navarra.svg) | Public domain | 2019-10-06 |  |
| normandy | [Flag of Normandie.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Normandie.svg) | Public domain | 2025-11-07 |  |
| north-rhine-westphalia | [Flag of North Rhine-Westphalia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_North_Rhine-Westphalia.svg) | Public domain | 2012-12-12 |  |
| northern-ireland | [Flag of Northern Ireland (1953–1972).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Northern_Ireland_(1953%E2%80%931972).svg) | Public domain | 2023-04-23 | override |
| nouvelle-aquitaine | [Flag of Nouvelle-Aquitaine.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Nouvelle-Aquitaine.svg) | Public domain | 2025-08-28 |  |
| occitanie | [Flag of Région Occitanie.svg](https://commons.wikimedia.org/wiki/File:Flag_of_R%C3%A9gion_Occitanie.svg) | CC BY-SA 4.0 | 2017-05-23 | override |
| pays-de-la-loire | [Flag of Pays de la Loire.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Pays_de_la_Loire.svg) | CC BY-SA 4.0 | 2026-05-05 |  |
| piedmont | [Flag of Piedmont.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Piedmont.svg) | Public domain | 2023-02-03 |  |
| provence-alpes-cote-dazur | [Flag of Provence-Alpes-Côte d'Azur.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Provence-Alpes-C%C3%B4te_d'Azur.svg) | CC BY-SA 3.0 | 2014-01-18 |  |
| rhineland-palatinate | [Flag of Rhineland-Palatinate.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Rhineland-Palatinate.svg) | Public domain | 2024-05-29 |  |
| saarland | [Flag of Saarland.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Saarland.svg) | Public domain | 2012-09-12 |  |
| sardinia | [Flag of Sardinia, Italy.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Sardinia%2C_Italy.svg) | CC BY-SA 3.0 | 2022-06-02 |  |
| saxony | [Flag of Saxony.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Saxony.svg) | Public domain | 2012-04-20 |  |
| saxony-anhalt | [Flag of Saxony-Anhalt (state).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Saxony-Anhalt_(state).svg) | Public domain | 2023-08-12 |  |
| schleswig-holstein | [Flag of Schleswig-Holstein.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Schleswig-Holstein.svg) | Public domain | 2026-11-04 |  |
| scotland | [Flag of Scotland.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Scotland.svg) | Public domain | 2022-08-22 |  |
| sicily | [Flag of Sicily (revised).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Sicily_(revised).svg) | Public domain | 2023-03-14 |  |
| skane | [Skånska flaggan.svg](https://commons.wikimedia.org/wiki/File:Sk%C3%A5nska_flaggan.svg) | Public domain | 2021-03-05 |  |
| thuringia | [Flag of Thuringia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Thuringia.svg) | Public domain | 2009-07-01 |  |
| trentino-alto-adige | [Flag of Trentino-South Tyrol.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Trentino-South_Tyrol.svg) | Public domain | 2018-04-25 |  |
| tuscany | [Flag of Tuscany.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Tuscany.svg) | CC BY-SA 3.0 | 2023-01-29 |  |
| umbria | [Flag of Umbria.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Umbria.svg) | Public domain | 2021-12-15 |  |
| valencia | [Flag of the Land of Valencia (official).svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Land_of_Valencia_(official).svg) | Public domain | 2013-12-09 |  |
| vaud | [CHE Vaud Flag.svg](https://commons.wikimedia.org/wiki/File:CHE_Vaud_Flag.svg) | Public domain | 2026-08-02 |  |
| veneto | [Flag of Veneto.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Veneto.svg) | CC BY-SA 3.0 | 2023-08-03 |  |
| wales | [Flag of Wales.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Wales.svg) | Public domain | 2026-03-31 |  |
| wallonia | [Flag of Wallonia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Wallonia.svg) | CC0 | 2024-02-21 |  |
| yorkshire | [Flag of Yorkshire.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Yorkshire.svg) | Public domain | 2024-09-08 |  |
| zurich | [CHE Zürich Flag.svg](https://commons.wikimedia.org/wiki/File:CHE_Z%C3%BCrich_Flag.svg) | Public domain | 2025-05-06 |  |
