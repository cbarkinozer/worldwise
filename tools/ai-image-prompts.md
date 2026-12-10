# AI image prompts

Generate each image, save it as **`img/ai/<key>.jpg`** (landscape, ~1600×900, JPG). The site picks it up automatically:
pages that reference an `ai_<key>` slot show the image when the file exists and hide the slot when it doesn't.

Style for all: *painterly historical illustration, warm natural light, documentary realism, no text, no logos, no watermarks, 16:9.*

| File | Used on page | Prompt |
|---|---|---|
| `img/ai/ai_revwar.jpg` | Bağımsızlık Savaşı | Dawn on a New England village green in April 1775, a line of farmers and townsmen in plain colonial clothing with muskets facing a column of British redcoat soldiers across a misty field, smoke from the first shots drifting, stone walls and a white wooden church in the background, painterly historical illustration, tense atmosphere, wide cinematic composition |
| `img/ai/ai_gettysburg.jpg` | İç Savaş: cepheler | July 1863, Gettysburg, Pennsylvania: Union soldiers in blue behind a low stone wall on a ridge as Confederate infantry in grey and butternut advance across open wheat fields under heavy cannon smoke, distant tree line, summer haze, painterly historical illustration, sweeping wide view, no gore |

## Optional extra slots

These pages already have real photos; add the key to the page's `aiImage` field in `data/pages-*.js` if you want an extra illustration.

| File | Suggested page | Prompt |
|---|---|---|
| `img/ai/ai_beringia.jpg` | İlk Amerikalılar (`ilk-insanlar`) | Ice Age hunter-gatherer family in fur clothing walking across a vast grassy tundra land bridge between Asia and Alaska, woolly mammoths in the distance, snowy mountains, low golden sun, respectful anthropological illustration, wide landscape |
| `img/ai/ai_thanksgiving1621.jpg` | Şükran Günü (`sukran-gunu`) | Autumn 1621 harvest gathering in Plymouth: Wampanoag men and English colonists sharing food outdoors around long wooden tables and cooking fires, corn, squash, venison and fowl, both groups portrayed with dignity and historically accurate clothing, painterly illustration |
| `img/ai/ai_railroad.jpg` | Demiryolu (`demiryolu`) | May 10, 1869, Promontory Summit, Utah: two steam locomotives facing each other on newly joined tracks, crowds of workers including Chinese and Irish laborers, a golden spike ceremony, desert hills, painterly historical illustration |
| `img/ai/ai_chicagofire.jpg` | Büyük Chicago Yangını (`buyuk-yangin`) | Night of October 8, 1871: wooden buildings of 19th-century Chicago engulfed in a wall of orange fire driven by strong wind, people fleeing across a bridge over the river carrying belongings, dramatic but not graphic, painterly historical illustration |
| `img/ai/ai_mardigras.jpg` | New Orleans (`new-orleans`) | Mardi Gras parade at night in the French Quarter of New Orleans, a huge illuminated float in purple, green and gold, masked riders throwing bead necklaces to a cheering crowd under iron balconies, festive, vibrant, photorealistic |
| `img/ai/ai_garagesale.jpg` | Alışveriş (`alisveris`) | Sunny Saturday morning in an American suburb, a family garage sale on the driveway with folding tables of books, toys, lamps and a bicycle, handwritten price stickers, neighbors browsing, green lawns and wooden houses, photorealistic |
| `img/ai/ai_roadtrip.jpg` | Pasifik kıyı yolu (`pch`) | A convertible car driving along California Highway 1 on cliffs above the Pacific Ocean at golden hour, Bixby Creek Bridge in the distance, fog bank on the sea, cinematic travel photography |
