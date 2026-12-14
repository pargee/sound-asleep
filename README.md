# Sound Asleep

A free, self-hosted **Alexa skill** that plays looping sleep sounds — no subscription, no ads, no data collection. Deploy your own copy in a few minutes.

> Most sleep-sound skills are paywalled or ad-supported. Sound Asleep is free and yours: you host the audio and run the skill on your own AWS + Amazon Developer accounts.

## Sounds

Generated noise (via ffmpeg) and CC0 nature recordings:

- **Noise:** brown, white, pink, fan
- **Nature:** rain, ocean, forest, creek, thunderstorm

Say: *"Alexa, open Sound Asleep"* or *"Alexa, ask Sound Asleep to play rain."*

## How it works

```
Alexa device  →  Alexa skill (interaction model)  →  AWS Lambda  →  audio hosted on S3
```

The skill streams 1-hour MP3s from a public-read S3 bucket via the AUDIO_PLAYER interface. Everything is self-hosted on your own accounts.

## Deploy it yourself

Full step-by-step instructions are in **[SETUP.md](SETUP.md)**. In short:

1. Set up AWS CLI, an Amazon Developer account, ASK CLI, and ffmpeg.
2. Generate the audio: `cd audio && ./generate.sh noise`, then download the CC0 nature recordings listed in [audio/README.md](audio/README.md) and run `./generate.sh nature` (or `./generate.sh all` once `audio/source/` is populated).
3. Create your S3 bucket and upload: `./setup-s3.sh <your-unique-bucket-name>`, then set `AUDIO_BUCKET` in `lambda/constants.js` (or as a Lambda environment variable).
4. Deploy: `cd lambda && npm install && cd .. && ask deploy`.

## Audio licensing

- **Noise files** are generated locally by `ffmpeg` — fully original.
- **Nature recordings** are sourced from [Freesound.org](https://freesound.org) under **CC0 (public domain)**; exact source IDs and uploaders are listed in [audio/README.md](audio/README.md). No attribution required.

Audio files are **not** committed to this repo (they're large and regenerable) — the scripts and source list reproduce them exactly.

## Support

Like this project? [Toss me a tip over at Ko-fi](https://ko-fi.com/pargee) — any support is appreciated! ☕

## License

[AGPL-3.0](LICENSE) © 2026 Pargee. You're free to use, modify, and self-host this; derivative or hosted versions must also be open-sourced under the AGPL.
