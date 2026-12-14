const Alexa = require('ask-sdk-core');
const { SOUNDS, DEFAULT_SOUND, SKILL_NAME } = require('./constants');

// ============ Helper ============

function resolveSound(handlerInput) {
  const slots = handlerInput.requestEnvelope.request.intent &&
                handlerInput.requestEnvelope.request.intent.slots;
  const soundSlot = slots && slots.SoundName;

  let soundKey = DEFAULT_SOUND;
  if (soundSlot) {
    const resolutions = soundSlot.resolutions &&
                        soundSlot.resolutions.resolutionsPerAuthority;
    if (resolutions && resolutions[0] &&
        resolutions[0].status.code === 'ER_SUCCESS_MATCH') {
      soundKey = resolutions[0].values[0].value.name;
    } else if (soundSlot.value) {
      const raw = soundSlot.value.toLowerCase();
      if (SOUNDS[raw]) soundKey = raw;
    }
  }
  return SOUNDS[soundKey] || SOUNDS[DEFAULT_SOUND];
}

function playSound(handlerInput, sound, behavior = 'REPLACE_ALL') {
  const directive = {
    type: 'AudioPlayer.Play',
    playBehavior: behavior,
    audioItem: {
      stream: {
        url: sound.url,
        token: sound.token,
        offsetInMilliseconds: 0,
      },
      metadata: {
        title: SKILL_NAME,
        subtitle: sound.token.replace(/-/g, ' '),
      },
    },
  };
  if (behavior === 'ENQUEUE') {
    directive.audioItem.stream.expectedPreviousToken = sound.token;
  }
  return handlerInput.responseBuilder
    .addDirective(directive)
    .withShouldEndSession(true)
    .getResponse();
}

function soundFromToken(token) {
  for (const key of Object.keys(SOUNDS)) {
    if (SOUNDS[key].token === token) return SOUNDS[key];
  }
  return SOUNDS[DEFAULT_SOUND];
}

// ============ Intent Handlers ============

const LaunchRequestHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'LaunchRequest';
  },
  handle(handlerInput) {
    return playSound(handlerInput, SOUNDS[DEFAULT_SOUND]);
  },
};

const PlaySoundIntentHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
      && Alexa.getIntentName(handlerInput.requestEnvelope) === 'PlaySoundIntent';
  },
  handle(handlerInput) {
    const sound = resolveSound(handlerInput);
    return playSound(handlerInput, sound);
  },
};

const PauseAndStopIntentHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
      && ['AMAZON.PauseIntent', 'AMAZON.CancelIntent', 'AMAZON.StopIntent']
           .includes(Alexa.getIntentName(handlerInput.requestEnvelope));
  },
  handle(handlerInput) {
    return handlerInput.responseBuilder
      .addAudioPlayerStopDirective()
      .getResponse();
  },
};

const ResumeIntentHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
      && Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.ResumeIntent';
  },
  handle(handlerInput) {
    const token = handlerInput.requestEnvelope.context.AudioPlayer &&
                  handlerInput.requestEnvelope.context.AudioPlayer.token;
    const sound = soundFromToken(token);
    return playSound(handlerInput, sound);
  },
};

const HelpIntentHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
      && Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.HelpIntent';
  },
  handle(handlerInput) {
    const names = Object.keys(SOUNDS).join(', ');
    return handlerInput.responseBuilder
      .speak(`You can say play followed by a sound name. Available sounds are: ${names}. What would you like?`)
      .reprompt('What sound would you like to play?')
      .getResponse();
  },
};

const UnsupportedIntentHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
      && ['AMAZON.NextIntent', 'AMAZON.PreviousIntent', 'AMAZON.LoopOnIntent',
          'AMAZON.LoopOffIntent', 'AMAZON.ShuffleOnIntent', 'AMAZON.ShuffleOffIntent',
          'AMAZON.StartOverIntent', 'AMAZON.RepeatIntent']
           .includes(Alexa.getIntentName(handlerInput.requestEnvelope));
  },
  handle(handlerInput) {
    return handlerInput.responseBuilder
      .speak('Sorry, I can\'t do that. You can say play followed by a sound name.')
      .getResponse();
  },
};

const FallbackIntentHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
      && Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.FallbackIntent';
  },
  handle(handlerInput) {
    return handlerInput.responseBuilder
      .speak('I didn\'t understand that. Say play followed by a sound name, or say help.')
      .reprompt('What sound would you like?')
      .getResponse();
  },
};

const SessionEndedRequestHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'SessionEndedRequest';
  },
  handle(handlerInput) {
    return handlerInput.responseBuilder.getResponse();
  },
};

// ============ AudioPlayer Event Handlers ============

const PlaybackNearlyFinishedHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) ===
           'AudioPlayer.PlaybackNearlyFinished';
  },
  handle(handlerInput) {
    const token = handlerInput.requestEnvelope.request.token;
    const sound = soundFromToken(token);
    return playSound(handlerInput, sound, 'ENQUEUE');
  },
};

const PlaybackStartedHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) ===
           'AudioPlayer.PlaybackStarted';
  },
  handle(handlerInput) {
    return handlerInput.responseBuilder.getResponse();
  },
};

const PlaybackStoppedHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) ===
           'AudioPlayer.PlaybackStopped';
  },
  handle(handlerInput) {
    return handlerInput.responseBuilder.getResponse();
  },
};

const PlaybackFinishedHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) ===
           'AudioPlayer.PlaybackFinished';
  },
  handle(handlerInput) {
    return handlerInput.responseBuilder.getResponse();
  },
};

const PlaybackFailedHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) ===
           'AudioPlayer.PlaybackFailed';
  },
  handle(handlerInput) {
    console.log('Playback failed:', JSON.stringify(handlerInput.requestEnvelope.request));
    return handlerInput.responseBuilder.getResponse();
  },
};

const SystemExceptionHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) ===
           'System.ExceptionEncountered';
  },
  handle(handlerInput) {
    console.log('System exception:', JSON.stringify(handlerInput.requestEnvelope.request));
    return handlerInput.responseBuilder.getResponse();
  },
};

// ============ Playback Controller (device buttons) ============

const PlaybackControllerHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope)
             .startsWith('PlaybackController.');
  },
  handle(handlerInput) {
    const reqType = Alexa.getRequestType(handlerInput.requestEnvelope);
    if (reqType === 'PlaybackController.PauseCommandIssued') {
      return handlerInput.responseBuilder.addAudioPlayerStopDirective().getResponse();
    }
    const token = handlerInput.requestEnvelope.context.AudioPlayer &&
                  handlerInput.requestEnvelope.context.AudioPlayer.token;
    const sound = soundFromToken(token);
    return playSound(handlerInput, sound);
  },
};

// ============ Error Handler ============

const ErrorHandler = {
  canHandle() { return true; },
  handle(handlerInput, error) {
    console.log('Error:', error.message);
    return handlerInput.responseBuilder
      .speak('Sorry, something went wrong.')
      .getResponse();
  },
};

// ============ Export ============

exports.handler = Alexa.SkillBuilders.custom()
  .addRequestHandlers(
    LaunchRequestHandler,
    PlaySoundIntentHandler,
    PauseAndStopIntentHandler,
    ResumeIntentHandler,
    HelpIntentHandler,
    UnsupportedIntentHandler,
    FallbackIntentHandler,
    SessionEndedRequestHandler,
    PlaybackNearlyFinishedHandler,
    PlaybackStartedHandler,
    PlaybackStoppedHandler,
    PlaybackFinishedHandler,
    PlaybackFailedHandler,
    SystemExceptionHandler,
    PlaybackControllerHandler,
  )
  .addErrorHandlers(ErrorHandler)
  .lambda();
