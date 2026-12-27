# Adventure Folk

*How much can a person reveal in forty pixels?*

Adventure Folk is a 2D pixel-art character engine for point-and-click adventures. Its purpose is to give a cast of small, memorable actors enough expressive range to tell a story. A player watching someone cross a room should be able to recognize the person, sense their mood and wonder what they are about to do.

**The current level of graphical complexity is about right.** Improve the drawing, the pose and the timing. A single pixel moved or a frame held a little longer can be enough.

## Artistic references

Draw broadly from adventure games of the late 1980s and early 1990s. Each reference suggests a different question.

- *King’s Quest IV* — How can a small figure stay readable against a richly illustrated landscape?
- *The Secret of Monkey Island* — How much personality and comic timing can a silhouette, a gesture or a pause convey?
- *Indiana Jones and the Last Crusade: The Graphic Adventure* — How can a tiny nod or a sudden lift of the chin put an audible emphasis on a line of written dialogue?
- *Indiana Jones and the Fate of Atlantis* — How do a speaker’s gestures and a listener’s reactions give a conversation its rhythm?
- *Conquests of Camelot* — How can bearing, costume and movement suggest a person’s place in a historical world?
- *Loom*, *Quest for Glory* and other adventures of the era — What can staging, atmosphere and the rhythm of a scene tell us before anyone speaks?

Study the choices those artists made under tight constraints. Give Adventure Folk its own characters, settings and visual language. Let the scene decide whether a performance calls for quiet dignity, broad comedy or something in between.

## One cast of actors, several worlds

Begin in the fairy-tale world of Briar Glen. Bring the same drawing and acting principles to science fiction and crime stories. Let the setting shape the clothes, props and circumstances. Give every actor access to the same gestures and let personality and state influence how they perform them.

Try the same moment in three worlds. Someone is afraid of what lies beyond a door and has to open it anyway.

- At the inn, the wizard straightens his shoulders before he reaches for the latch.
- On an orbital station, the engineer checks the pressure gauge twice before touching the airlock control.
- Outside an apartment, the detective lifts a hand to knock, then pauses to listen.

Watch the moment from behind. Where does each actor hesitate? What gives the fear away?

## Every character is an actor

Compose a performance from four independent dimensions.

| Dimension | Question | Example |
| --- | --- | --- |
| Identity | Who is this person? | An elderly wizard with a long beard and a familiar stoop |
| Personality | How do they usually carry themselves? | Proud and reserved |
| Mental state | What are they feeling or thinking right now? | Frightened |
| Physical action | What are they doing? | Walking towards a mysterious door |

Imagine the wizard approaching that door. He keeps his chin up. His stride shortens. His eyes settle on the latch. He stops just short of it, straightens his shoulders and reaches out a beat late.

Now change only his personality. A timid wizard might draw his elbows in, glance behind him and reach from as far away as possible. His fear is just as strong, and he still needs to open the door.

Use this exercise when designing or reviewing an animation. **Change one dimension at a time and watch what survives.** The actor should remain recognizable, the action should remain clear and the other two dimensions should still influence the performance.

## Drawing principles

- Work directly on the pixel grid. Build characters from original, hand-authored 2D drawings, silhouettes and animation cels. Keep 3D models and projected geometry out of the rendering process.
- Preserve the 320 × 200 scene, the limited 16-color palettes and crisp pixel edges. Judge the artwork at game size first.
- Give each actor a recognizable outline. Vary proportions, stance, costume and the way the head sits on the shoulders.
- Follow the anatomy beneath the clothes. Check shoulder slope, elbow placement, wrists, relaxed hands and the leg carrying the weight. Keep upper arms slender where appropriate. Reserve puffed sleeves for costumes that call for them.
- Spend detail where the player looks. A clear patch of color can describe a cheek or a sleeve better than several competing highlights.
- Use procedural variation to combine drawings. When a particular view looks awkward, draw that view by hand.

### Faces

Start with a convincing neutral expression. Give the eyes a common point of attention. Check the relationship between the hairline, eyes, nose, mouth and chin in front, three-quarter and profile views. Make sure hats, hair and beards leave the essential features readable.

### Height and distance

Give each actor a physical standing height measured from the soles to the crown of the head. Hats, hair and posture contribute to the silhouette. Build is a separate choice. A short actor can be broad, and a tall actor can be slight. Draw the proportions so the height difference reads when two actors stand on the same ground line.

Each room sets how large an actor appears at different depths. The same actor appears smaller farther from the viewer, while their physical height stays part of their identity. Start with a few authored pixel sizes and anchor every size at the feet. Check the transition between sizes in motion, especially when a foot is planted or a hand is reaching for a prop.

Preserve facial identity across directions, expressions and both palettes. The conversation portrait should feel like a closer look at the person standing in the scene. Coordinate the gaze, speech and expression at both scales.

## Emotion and thought

Personality persists across scenes. A mental state can change within a sentence. Begin with neutral, happy, sad, angry, afraid and surprised. Extend the range to curious, suspicious, embarrassed, tired, thoughtful, confident, confused, amused and worried.

Use the whole figure. Choose one or two signals that suit the actor and the moment.

| State | Possible performance |
| --- | --- |
| Happy | The head lifts and the next step comes a little sooner. |
| Sad | The gaze drops and the arms hang a little heavier. |
| Angry | The jaw sets and the hands grow still before a decisive gesture. |
| Afraid | The shoulders rise and the weight shifts towards the back foot. |
| Surprised | The current action stops briefly as the head draws back. |
| Suspicious | The eyes turn first. The body follows reluctantly. |
| Thoughtful | A hand pauses halfway through a familiar task. |
| Amused | A small smile escapes before the actor regains composure. |

Treat these as possibilities. A reserved person may show anger by becoming unusually still. An outgoing person may make a joke when afraid. Leave room for actors to conceal what they feel.

Keep state independent of action. Let any actor walk happily, speak angrily, stand suspiciously or pick something up with evident reluctance. Use an intensity control from 0 to 1 to select restrained, deliberately drawn variations. At zero, return to that actor’s usual performance.

Use held poses and carefully chosen intermediate cels for transitions. Keep facial features anchored to the pixel grid. Avoid twitching, constant motion, floating symbols and exaggerated shorthand.

## Movement and timing

- Maintain eight-directional movement. Check each turn for consistent proportions and recognizable features.
- Plant the supporting foot and transfer weight before lifting it. Match travel distance to the stride so the feet stay grounded as the pace changes.
- Coordinate opposing arms and legs. Let sleeves, hair, capes and hems follow the movement with a small delay.
- Give actions anticipation, contact and recovery. A hesitant reach and a confident reach should both meet the same door handle.
- Let a character rest. Give a glance, blink or shift of weight a reason to happen. A well-placed pause can carry an entire scene.

## Acting out dialogue

Draw on the slightly exaggerated head movements of the LucasArts adventures. **Let the player hear the emphasis in a line, even with the sound off.**

Give a speaking actor four layers of animation. Each can change on its own schedule.

| Layer | What it conveys | What moves |
| --- | --- | --- |
| Expression | How the actor feels as the line begins and ends | Eyes, cheeks, resting mouth and posture hold or change a feeling. |
| Articulation | The sounds and pauses of speech | The lips and jaw alternate between a few clear shapes. |
| Prosody | Which words carry the emphasis | A nod, tilt or lift of the chin lands on a stressed word. |
| Acting | What the speaker wants the listener to believe | Gaze, posture, hands and deliberate stillness reveal or conceal a feeling. |

### Speaking through an expression

Ask an actor to say “I know” twice, first with delight and then through clenched teeth. Keep the head still and give both readings exactly the same timing. On the vowel in *know*, how far does the jaw drop? Where do the corners of the mouth go? What remains when the lips close?

Draw those choices at both scales. A single pixel can narrow the opening of the mouth in the scene. In the portrait, the cheek and jaw can help carry the same tension. Let the figure and portrait open, close and pause together. When someone stops speaking, let the feeling linger until something changes it.

### A vocabulary of gestures

| Gesture | Possible reading |
| --- | --- |
| One short downward nod | Making a point |
| Two quick nods, the second smaller | Eager agreement |
| Chin raised and held | Pride or defiance |
| Head drawn back | Disbelief |
| A slight forward lean | Persuasion or a challenge |
| Head tilted to one side | Curiosity or doubt |
| Head lowered, eyes averted | Embarrassment |
| A sudden stop in mid-gesture | Suspicion, surprise or a comic beat |

Place gestures in short bursts separated by holds. Let the mouth keep speaking while the head stays still. At game size, try a one-pixel dip first. Reserve a two-pixel movement for a stronger accent. Keep the neck connected to the shoulders and redraw the jaw or hat brim when the head changes angle.

Give the listener a turn, too. A delayed glance can change the meaning of the other actor’s line.

### One line, two readings

At the door, the wizard says, “I said it was safe.”

- “I **said** it was safe.” He dips his head on *said*, then holds his companion’s gaze. He sounds offended at having to repeat himself.
- “I said it **was** safe.” He raises his chin on *was*. His eyes move to the latch before he finishes *safe*. His companion slowly withdraws a hand.

Keep the words and mouth cels identical for this exercise. Change only the timing of the gestures and the listener’s response. Can the player tell which word the wizard stressed?

## Engine and editor

Keep the renderer usable independently of the workshop. Store identity, personality, mental state and action separately. Let them contribute to one pose while preserving the physical requirements of the action. Share drawings where they work and allow individual cels to override them.

Build the editor around comparison. Let the artist hold three dimensions fixed while changing the fourth. Provide independent controls for state, intensity, personality, action, direction and frame. Make it easy to compare one actor across moods and several actors experiencing the same mood.

For dialogue, let the artist mark a word or a pause, place a gesture against it and preview both actors together. Keep these cues independent of the repeating mouth cels so a longer sentence never forces a mechanical head bob.

Preserve the wardrobe, pixel editing, actor recipes, sprite sheets and standalone offline HTML. Give older recipes sensible defaults. Keep manual retouches intact. Treat the current local source and its fixes as authoritative.

## How to judge a change

1. Watch the actor in the actual scene at native resolution. Can you tell where they are looking and what they intend to do?
2. Watch the same performance from behind. How much of the state survives when the face disappears?
3. Compare the neutral and expressive versions side by side. Check that the actor still looks like the same person.
4. Inspect the cels at integer magnification. Check facial pixels, sleeve width, foot contact, overlapping layers and the seam of each animation loop.
5. Run the complete HTML in a browser. Inspect the scene, dialogue, editor and exports at desktop and narrow widths. Verify that the delivered build includes the local fixes.
6. Use automated checks for bounds, palettes, pivots, timing and compatibility. Keep contact sheets and short animation comparisons for visual review. If browser testing was unavailable, say exactly what was checked.

## Where to begin

Work in small, visible increments. Start with neutral anatomy and faces, particularly the upper arms and shoulders. Then take one actor through a handful of moods while standing, walking and speaking. Compare the results with a second actor of contrasting temperament before expanding the system to the whole cast.

Return to the wizard at the door. If the player can see that he is frightened and trying to hide it, the engine is doing its job.
