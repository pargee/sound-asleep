# Sound Asleep — Setup Guide

## Prerequisites

### 1. AWS CLI

```bash
brew install awscli
aws configure   # Enter Access Key ID, Secret, region: us-east-1
```

Need an AWS account? → https://aws.amazon.com/free/

### 2. Amazon Developer Account

Create at https://developer.amazon.com/alexa/console/ask

**Must use the same Amazon account as your Echo devices.**

### 3. ASK CLI

```bash
npm install -g ask-cli
ask configure   # Links your Amazon Developer + AWS accounts
```

### 4. ffmpeg

```bash
brew install ffmpeg
```

## Deploy

### Step 1: Generate audio

```bash
cd audio && ./generate.sh noise    # Generate noise files (~4 min)
```

Download nature sounds (see `audio/README.md`), then:

```bash
./generate.sh nature               # Process nature recordings
```

### Step 2: Create S3 bucket & upload

Pick a globally unique S3 bucket name and run:

```bash
cd ..
./setup-s3.sh sound-asleep-audio-yourname   # Creates bucket, sets policy, uploads audio
```

Then update `AUDIO_BUCKET` in `lambda/constants.js` to match your bucket name (or configure `AUDIO_BUCKET` as a Lambda environment variable after deploy).

### Step 3: Install Lambda dependencies

```bash
cd lambda && npm install && cd ..
```

### Step 4: Deploy skill + Lambda

```bash
ask deploy
```

`@ask-cli/lambda-deployer` automatically creates the Lambda function and wires its ARN into the skill manifest.

## Test

- **Console**: https://developer.amazon.com/alexa/console/ask → Test tab
- **On device**: "Alexa, open Sound Asleep"
- **Specific sound**: "Alexa, ask Sound Asleep to play rain"
- **Stop**: "Alexa, stop"
- **Resume**: "Alexa, resume"
- **Help**: "Alexa, ask Sound Asleep for help"

## Troubleshooting

- **"I don't know that one"**: Skill not deployed or different Amazon account on Echo
- **No audio plays**: Check S3 URLs are HTTPS and publicly accessible
- **Lambda errors**: `ask dialog` or check CloudWatch logs in AWS Console
