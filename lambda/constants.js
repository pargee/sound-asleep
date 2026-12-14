const AUDIO_BUCKET = process.env.AUDIO_BUCKET || 'YOUR_S3_BUCKET_NAME';
const BASE_URL = `https://${AUDIO_BUCKET}.s3.amazonaws.com`;

const SOUNDS = {
  'brown noise':   { url: `${BASE_URL}/brown-noise.mp3`,   token: 'brown-noise' },
  'white noise':   { url: `${BASE_URL}/white-noise.mp3`,   token: 'white-noise' },
  'pink noise':    { url: `${BASE_URL}/pink-noise.mp3`,    token: 'pink-noise' },
  'rain':          { url: `${BASE_URL}/rain.mp3`,          token: 'rain' },
  'ocean':         { url: `${BASE_URL}/ocean.mp3`,         token: 'ocean' },
  'forest':        { url: `${BASE_URL}/forest.mp3`,        token: 'forest' },
  'creek':         { url: `${BASE_URL}/creek.mp3`,         token: 'creek' },
  'thunderstorm':  { url: `${BASE_URL}/thunderstorm.mp3`,  token: 'thunderstorm' },
  'fan':           { url: `${BASE_URL}/fan.mp3`,           token: 'fan' },
};

const DEFAULT_SOUND = 'brown noise';
const SKILL_NAME = 'Sound Asleep';

module.exports = { SOUNDS, DEFAULT_SOUND, SKILL_NAME };
