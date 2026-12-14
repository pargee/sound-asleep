# Sound Asleep — Audio Files

## Generated Sounds (no downloads needed)

Brown noise, white noise, pink noise, and fan are generated with ffmpeg:

```bash
./generate.sh noise
```

## Nature Sound Sources (Freesound.org, CC0)

Download each recording from Freesound (free account required), rename to the filename below, and place in `audio/source/`.

| Sound | Freesound ID | Title | Uploader | Filename |
|---|---|---|---|---|
| Rain | [234317](https://freesound.org/people/nick121087/sounds/234317/) | Rain Ambience | nick121087 | `rain.wav` |
| Ocean | [531015](https://freesound.org/people/Noted451/sounds/531015/) | Ocean Waves.wav | Noted451 | `ocean.wav` |
| Forest | [518541](https://freesound.org/people/Sheyvan/sounds/518541/) | Ambience: German Forest Birds (Stereo) | Sheyvan | `forest.wav` |
| Creek | [469009](https://freesound.org/people/INNORECORDS/sounds/469009/) | Relaxing, Mountains, Rivers, Streams, Running Water | INNORECORDS | `creek.wav` |
| Thunderstorm | [706314](https://freesound.org/s/706314/) | Compilation of Rain & Thunderstorm (~62 min) | GirlWithSoundRecorder | `thunderstorm.wav` |

All are **CC0 (Public Domain)** — no attribution required.

### Alternatives

- **Rain**: [518863](https://freesound.org/people/idomusics/sounds/518863/) — Rain.wav by idomusics
- **Ocean**: [263995](https://freesound.org/people/hansende/sounds/263995/) — 3hr ocean waves by hansende (verify license)
- **Forest**: [456123](https://freesound.org/people/BurghRecords/sounds/456123/) — Birds In The Forest by BurghRecords
- **Creek**: [325182](https://freesound.org/people/kentspublicdomain/sounds/325182/) — Creek in Sweden by kentspublicdomain
- **Thunderstorm**: [394782](https://freesound.org/people/FreeToUseSounds/sounds/394782/) — 16min thunderstorm by FreeToUseSounds

## Steps

1. Create a free account at [freesound.org](https://freesound.org)
2. Download each sound from the links above
3. Rename files and place in `audio/source/`:
   ```
   audio/source/rain.wav
   audio/source/ocean.wav
   audio/source/forest.wav
   audio/source/creek.wav
   audio/source/thunderstorm.wav
   ```
4. Process into 1hr MP3s:
   ```bash
   ./generate.sh nature
   ```
5. Or generate everything at once:
   ```bash
   ./generate.sh all
   ```

Output files land in `audio/output/` — 9 MP3s, ~780MB total.

## Verify before downloading

- Confirm each link shows **Creative Commons 0** license on the sound page
- Listen to confirm pure ambient sound (no music/talking)
- Longer source recordings = better loop quality
