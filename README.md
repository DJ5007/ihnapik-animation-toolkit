# IhNaPiK AI Animation Toolkit

A lightweight, bilingual, open-source toolkit for independent animation creators. It runs locally in a browser and does not send user data to a server.

[Українська документація](README.uk.md)

**Status:** v0.1.0, early prototype. No adoption statistics or external users are claimed.

## Tools

- **Credit calculator:** estimate repeated generation attempts, credit usage, proportional subscription cost and remaining project budget. Rates are entered manually; sample numbers are examples, not provider prices.
- **Short-form analytics:** calculate interaction rate, average view duration relative to video length, engaged-view ratio, and optional feed-view ratio from manually entered metrics.
- **Scene planner:** add shots, enter descriptions and durations, track status, and export a UTF-8 CSV. Browser local storage remembers your scenes where available.

## Getting started

Download or clone this repository. Open `index.html` in a recent browser. No installation or API key is required. If local browser storage does not work on file URLs, serve the repository locally:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Use the EN/UA buttons to switch languages.

## Example

A video of 8 shots, 2 attempts per shot and 40 credits per attempt needs 640 credits. For a hypothetical plan of 1,000 credits for PLN 100, that is PLN 64 in proportional allocated cost, not an actual extra payment. A project ceiling of 840 credits leaves 200 credits.

## Metrics

- Interactions / views = (likes + comments + shares) ÷ views × 100.
- Engaged views / views = engaged views ÷ views × 100.
- Average duration / length = average viewing seconds ÷ video duration × 100. Values above 100% can occur with replays.
- Viewed / shown in feed = viewed feed exposures ÷ feed exposures × 100, only when both inputs are measured on the same basis. This is not a substitute for YouTube's official metric.
- Zero denominators or missing optional counts produce an unavailable result. These ratios are descriptive, not official scores or guarantees of reach. Enter statistics for the same video and reporting period.

## Development

The application is plain HTML, CSS and JavaScript with no external dependencies. Node.js is needed only for tests:

```sh
node --test tests/core.test.cjs
```

See [CONTRIBUTING.md](CONTRIBUTING.md) to report bugs or propose features.

## Privacy and license

Scene data is stored in this browser profile when storage is available. Export CSV to back it up before clearing browser storage. The toolkit does not connect to video platform APIs or retrieve live subscription pricing. No third-party tracking scripts are included.

The source code is licensed under MIT. This license does not grant rights to the IhNaPiK Studio or IhNaPiK Kids brands, original characters, cartoons, voices, artwork or other proprietary assets, which are not included. No affiliation with YouTube, PixVerse, ElevenLabs or Anthropic is implied.
