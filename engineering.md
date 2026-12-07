# From a field observation to a verified record

The first prototype asked the walker to pick a task. Feedback on that screen led me to open each location with a guide to the species a walker might encounter. I kept landmark species on the map and gave every species a consistent discovery grade across regions.

The seven packs cover Tiritiri Matangi, Rangitoto, Tāwharanui, the University of Auckland City Campus, Cornwall Park, Shakespear Regional Park and Auckland Botanic Gardens. The campus pack gave the team somewhere to test location feedback during a normal workday.

## How the parts fit together

```mermaid
flowchart TD
    Map[Regional pixel map] --> Camera[Camera or gallery]
    Map --> Recall[Recall visible features]
    Camera --> Model[Android runs Waikato locally]
    Model --> Review[Review up to three suggestions]
    Review -->|Unsure| Pending[Pending journal entry]
    Recall --> Pending
    Review -->|Confirm| Journal[Confirmed photo observation]
    Pending -->|Revisit| Review
    Journal --> Queue[Collection handoff queue]
    Journal --> Gate{Eligible live field photo?}
    Gate -->|Yes| Score[Record sighting and eligible awards]
```

1. **Compare the models.** I tested the original BioCLIP 2 pipeline and Waikato on the same image files. A shared-catalogue comparison distinguished label coverage from ranking quality. I chose Waikato for the mobile build. [Evaluation](evaluation/README.md)
2. **Move inference onto the device.** The Android host receives the system camera or gallery image, prepares it for the model and runs ONNX Runtime. The signed demo bundles the weights, matching labels, regional packs and field guide. Its manifest declares no internet permission.
3. **Preserve uncertainty.** A failed location fix or uncertain identification can still produce a saved observation. Identification and location certification are separate decisions. The journal stores the photo locally and lets the walker return to a pending record.
4. **Award field credit once.** A user-confirmed live photo must match the region, its species list and the capture-time location. First verified photos earn 1, 2, 3 or 5 points according to the species grade, once per species across regions. Completing a regional checklist earns 15 points once. The campus demo accepts approximate indoor fixes under a 3 km rule. An island pack can classify a central Auckland fix as outside immediately.
5. **Hand confirmed photos to the wider app.** The journal queues a stable observation ID with the species ID, capture time and region status. The Collection consumer can fetch its photo, persist the entry and acknowledge it. Retrying the handoff uses the same ID. This is the integration point for the teammate who owns Collection.

## Try the location rule

A walker in central Auckland reported a timeout while exploring the island map. A coarse location could already establish that the walker was outside the island, even if a more precise fix never arrived. The prototype now uses the fix's reported accuracy to distinguish a clear miss from an uncertain boundary.

The standalone JavaScript example expresses that decision as a pure function. Its tests use synthetic distances. Run them from the repository root with Node.js 20 or newer. [Location rule](example/region-match.mjs) · [Worked cases](example/region-match.test.mjs)

```sh
node --test example/region-match.test.mjs
```

## What I checked

| Check | Evidence |
| --- | --- |
| Android offline workflow | On an Android 15 emulator in airplane mode with Wi-Fi disabled, an imported gull photo reached local inference. The candidate list included *Chroicocephalus novaehollandiae*. I saved it as pending, reopened the journal and deleted the unresolved record. |
| Upgrade continuity | A hihi journal entry created in 0.5.1 remained available after installing 0.5.2 over it. |
| Location and scoring | 18 automated checks cover uncertain region boundaries, stale fixes, duplicate awards, independent regional checklists, pending records, deletion and local leaderboard totals. |
| Model preprocessing | Across 50 fixtures, the Java preprocessing path and Python reference produced the same five leading labels in the same order when evaluated using the same desktop runtime. This checks port consistency. |

The map and guide images on the project homepage were captured from the offline English web interface. The model comparison ran on a Windows CPU. On-device workflow evidence comes from the Android emulator. Handset performance across different phones remains an open measurement.
