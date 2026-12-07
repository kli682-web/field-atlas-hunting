# Field Atlas Hunting

An offline wildlife field guide for Auckland walks. A walker can open a pixel map of Tiritiri Matangi, photograph a bird, compare up to three suggestions and save the encounter. If the bird flies away, they can record the features they remember and return to the observation later.

**Kehan Li · Android and interaction development**

I built Hunting and integrated the offline species camera for *Nature Discovery*, a five-person University of Auckland COMPSCI 778 project. My work covered the regional maps, camera-to-journal flow, location-based scoring and Android demo build. Other teammates own the wider app, Collection and 3D museum. The pretrained classifier comes from the University of Waikato.

![Playable pixel map of the Wattle Track on Tiritiri Matangi, showing field camera and clue-recall controls alongside local species](media/tiritiri-wattle-track.png)

### What a walker can do

| On the trail | What the prototype does |
| --- | --- |
| “What might I see here?” | Seven Auckland map packs share a field guide of 49 species. Walkers can compare field photographs and play 22 short bird calls offline. The interface supports English and Chinese and includes Māori species names. |
| “I got a photo, but is that really the bird?” | The Android app runs a 19,340-class model on the device. The walker compares suggestions with reference material and can confirm a species or save it as pending. |
| “I missed the photo.” | Feature recall narrows the local guide using remembered traits. The walker can keep an unresolved note, revisit it or delete it. |
| “Does this count toward the leaderboard?” | A confirmed, in-area live photo can earn the first-photo award for that species. An imported photo or uncertain location still makes a useful journal entry. |

<a href="media/hihi-field-guide.png"><img src="media/hihi-field-guide.png" alt="English hihi field guide showing its yellow shoulders, white ear tufts and a six-second bird call" width="310"></a>
<a href="media/pending-journal.png"><img src="media/pending-journal.png" alt="An imported hihi test photo saved as a pending observation with controls to compare again or delete" width="310"></a>

The two screens use the same hihi photograph so you can see what happens when a walker postpones identification. Photograph by Pseudopanax, public domain, cropped for the interface. [Original photograph](https://commons.wikimedia.org/wiki/File:Male_hihi_perched_on_a_vertical_branch.jpg)

### Why I chose Waikato

I ran two offline pipelines on the same 24 Auckland bird photos and 24 plant photos. A larger label catalogue could explain some of the difference, so I also compared the photos whose species both pipelines could name.

| Correct species in the first three suggestions | Waikato | Earlier 1,000-species BioCLIP 2 pipeline |
| --- | ---: | ---: |
| All 48 labelled photos | 44/48 | 30/48 |
| 33 photos covered by both catalogues | 32/33 | 30/33 |

That was enough evidence to select Waikato for the Android trial and keep the walker’s confirmation step. These figures describe this small desktop test set. The Android airplane-mode test checked the complete user journey separately. [Test method, individual results and replay command](evaluation/README.md)

### Engineering and handoff

The Android demo uses Java, WebView, JavaScript, IndexedDB and ONNX Runtime. I tested the offline path on an Android 15 emulator and verified that a journal entry survived an upgrade from 0.5.1 to 0.5.2. The journal and location suites passed all 18 tests. [Build workflow, design decisions and integration boundary](engineering.md)

One bug was especially instructive. Testing an island map from central Auckland produced a GPS timeout even though a coarse fix already placed the walker outside the island. The revised rule handles that case and still allows indoor testing at the city campus. [Runnable JavaScript example and tests](engineering.md#try-the-location-rule)

The upstream project provides the classifier, weights and model licence. [Waikato Aotearoa Species Classifier](https://github.com/Waikato/aotearoa-species-classifier#licence)
