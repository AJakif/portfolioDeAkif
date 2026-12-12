// Illustrative copy and dates for comparing the three designs.
export const posts = [
  {
    id: 'voice', topic: 'AI', date: 'Dec 8, 2026', updated: 'Dec 12, 2026',
    photo: 'mic', part: 'Real-time speech processing',
    title: 'Building an AI voice interviewer',
    intro: 'When someone pauses mid-answer, should the interviewer wait or ask the next question?',
    sections: [
      ['The pause', '“I’d start by looking at the logs, and then…” Imagine hearing that sentence in an interview. Even if the room goes quiet, you know there’s more coming. A timer only hears the quiet.',
        'I built the voice interviewer for [Hire-a-Mind](https://ajakif.dev/work/hire-a-mind). To explain the problem of taking turns, I like to start with two recordings. Both end in a pause. In the second one, the speaker says, “That’s why I’d check the logs first.” **Same silence, different meaning.**',
        {quote:'A timer only hears the quiet.', credit:'From the opening example'},
        {pictures:['audio'], caption:'A quiet room is a good starting point. Later, I’d try the same answers with music in the background.', wide:true}],
      ['From voice to text', 'I’d keep two streams of information. One describes *what the microphone hears*. The other describes *what the speaker means*. I need both to decide when to reply.',
        {flow:['Audio frames','Speech detector','Live transcript','Turn decision']},
        {heading:'What each signal tells me'},
        {table:[['Signal','Useful for','Blind spot'],['Silence','Spotting a pause','Whether the idea is complete'],['Transcript','Finding an unfinished phrase','Tone of voice'],['Playback state','Stopping a reply','What the speaker will say next']]},
        {callout:'Note', text:'A partial transcript can change. I keep it separate from the final answer that a recruiter will read.'}],
      ['A reversible decision', 'One approach is to separate preparing a reply from playing it. While the speaker pauses, the system can start preparing a follow-up. If the speaker continues, throw that draft away. Here’s a simplified decision rule:',
        {code: `function nextAction(turn) {
  if (turn.speaking) return 'cancel draft'
  if (!turn.thoughtComplete) return 'wait'
  return turn.confirmed ? 'play' : 'prepare'
}`},
        'The tricky part is `confirmed`. I’d look at the transcript alongside the audio and give the speaker a chance to continue. A draft needs to belong to a specific version of the answer.',
        {list:['Label the draft with the current turn ID.','Check the ID again before playback.','Discard the draft if the speaker has continued.'], ordered:true},
        {callout:'Warning',text:'Cancelling a request won’t clear audio that’s already buffered. Stop the player as well.'}],
      ['Listen to the handoff', 'To test this, I’d replay both recordings and mark the moment the first syllable of the reply becomes audible. Then I’d add a third recording where the speaker corrects themselves halfway through a sentence.',
        {pictures:['studio','headphones'],caption:'Capture the speaker on one track and listen to the reply on another.'},
        {callout:'Tip',text:'Listen without looking at the transcript. An interruption that looks harmless in a log sounds painfully obvious in headphones.'},
        {heading:'A listening exercise'},
        'In this talk, Celeste Headlee describes what gets in the way of a good conversation. Listen for the difference between paying attention and waiting for a chance to speak.',
        {video:'R1vskiVDwl4', title:'10 ways to have a better conversation', author:'Celeste Headlee · TED'}],
      ['Replay the test', 'I’d take the same script through three setups. The point is to change one thing each time so I can explain why a handoff felt different.',
        {gallery:['audio','studio','headphones','mic']},
        {list:['Record a baseline in a quiet room.','Repeat with background noise.','Play the interview through headphones and then speakers.'], checklist:true},
        {divider:true},
        {callout:'Key takeaway',text:'Prepare early, but keep the decision to speak reversible for as long as possible.'}],
      ['Further reading',
        {link:'https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API', title:'Web Audio API', text:'How browsers connect audio sources, processing nodes, and playback destinations.'},
        {list:['[Capturing a microphone stream](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) · MDN','[Voice activity detection](https://platform.openai.com/docs/guides/realtime-vad) · OpenAI','[Web Audio specification](https://webaudio.github.io/web-audio-api/) · W3C']}],
    ],
  },
  {
    id: 'deploy', topic: 'Engineering', date: 'Nov 24, 2026',
    title: 'What I check before an AWS deploy',
    intro: 'A small rehearsal for the moment a release needs to come back out.',
    sections: [
      ['Start with the way back', 'Before I ship a change, I want to know which version is running and how I can restore it. A tag like “latest” is a poor answer to both questions. An immutable image digest gives me a specific artifact to return to.'],
      ['Read yesterday’s data', 'Imagine renaming a field in a job record. The new worker can read it, but an old worker might still be taking jobs off the queue. I’d deploy a reader that accepts either name before switching the writer.',
        {code: `const jobId = message.jobId ?? message.id`}, 'I can remove the fallback once the old messages have drained and the previous version no longer needs to run.'],
      ['Follow a real request', 'I’d send a test job through the same route a user takes, then check that the result shows up. A green status endpoint tells me the web process answered. It can’t tell me whether the worker picked up the job.'],
    ],
  },
  {
    id: 'sources', topic: 'AI', date: 'Nov 10, 2026',
    title: 'Can I trust the source behind an AI answer?',
    intro: 'A citation is useful when I can check the exact claim it supports.',
    sections: [
      ['Start with a sentence', 'Say I ask about a refund and the answer tells me I have a month to apply. The link goes to the right policy. But the paragraph it points to covers exchanges. A working link just made a wrong answer look convincing.'],
      ['Keep the evidence close', 'I’d keep each claim beside the excerpt that supports it. The reader can compare the two before opening the full document. A heading and a page number help when several sections use nearly identical language.'],
      ['Try a missing answer', 'My next test is to take the refund section out of the document and ask again. I want the system to tell me what it could find about exchanges and leave the refund deadline open. That makes the next step clear: find the missing policy.'],
    ],
  },
  {
    id: 'notes', topic: 'Personal', date: 'Oct 28, 2026', numbered: false,
    title: 'Why I write down the wrong turns',
    intro: 'A note about the part of a project that rarely makes the demo.',
    sections: [
      ['After the fix', 'A working demo is a terrible reminder of how I got there. Once the bug is gone, the fix looks obvious. A week later, I’m likely to remember the line I changed and forget the clue that led me to it.'],
      ['Keep the first guess', 'I like a note that starts with a wrong assumption. “I thought the API was slow. Then I noticed the request hadn’t left the browser.” Now I have something useful: a reason to open the network panel before digging into server logs.'],
      ['Leave a question', 'The last line is for the next time I get stuck. In this case: “Where did the wait actually happen?” That question travels better than the fix. It works for a button, a voice assistant, or a job sitting in a queue.'],
    ],
  },
];

export const series = [
  {
    id:'architecture', topic:'AI', date:'Dec 6, 2026', photo:'audio',
    title:'Designing the architecture', intro:'Where should a voice interview remember what just happened?',
    sections:[
      ['Draw the boundary','I’d separate the live call from the record of the interview. The call needs every pause and partial word. The record needs the question, the completed answer, and the evidence behind a score.',
        {flow:['Microphone','Live session','Final answer','Review']}],
      ['Give every turn an ID','Suppose a late transcript arrives just as the next question starts. If both questions share one text field, the late words land in the wrong answer. A turn ID gives each fragment a home.'],
      ['Keep the raw events short-lived','Once the answer is final, I’d clear the temporary drafts. The next problem is deciding when the answer is actually finished.'],
    ],
  },
  posts[0],
  {
    id:'interruptions', topic:'AI', date:'Dec 9, 2026', photo:'studio',
    title:'Handling interruptions', intro:'What happens when the speaker corrects an answer after the reply has started?',
    sections:[
      ['Catch the correction','Imagine the interviewer starts the next question, and the speaker says, “Sorry, I meant Thursday.” If the system has already moved on, that correction becomes a baffling answer to the new question.'],
      ['Stop the right things','I’d stop playback first. Then I’d invalidate the draft, save the part the speaker actually heard, and reopen the previous turn.',
        {callout:'Tip',text:'Log the last played audio frame, not the final generated frame. The two can be far apart.'}],
      ['Resume in context','I’d test the recovery with a short correction, a long clarification, and a cough. Only the first two change the meaning of the answer.'],
    ],
  },
  {
    id:'production', topic:'Engineering', date:'Dec 11, 2026', photo:'headphones',
    title:'Deploying to production', intro:'A live conversation is an awkward place to restart a server.',
    sections:[
      ['Finish the current call','I’d stop sending new interviews to the old deployment while letting existing calls finish. A server with one active interview still has work to do.'],
      ['Rehearse a disconnect','I’d disconnect a test call just after an answer is saved. On reconnect, the interviewer should pick up at the next unanswered question, with no duplicate record.'],
      ['Listen after release','The first thing I’d check is how often replies get cut off. If that changes suddenly, I’d compare the audio timing against the previous release before blaming a new model.'],
    ],
  },
];
export const articles = [...posts, ...series.filter(p=>p!==posts[0])];
