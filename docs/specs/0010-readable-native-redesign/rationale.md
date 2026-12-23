# 0010. Rationale: readable redesign

## Context

You found Grammy hard to read, and so hard to learn from. Looking at the real screens, the colours are not the main cause; the visual noise is. Spec 0003 gave every card, bubble, chip and table a 2 point dark outline and a solid offset shadow, so every element shouts equally and nothing leads the eye. Headings use Patrick Hand, a hand written font that is slower to read than the system font. Orange appears on number circles, bullets, bubble stripes and marker highlights at once, so it no longer signals anything. Lessons open with long paragraphs and bullet lists where each line starts in bold.

Apple's Human Interface Guidelines (checked through Context7 during the design session) set the frame: 17 point body text, the system font for Dynamic Type and Bold Text support, contrast at least 4.5:1 with 7:1 the goal for small text, grouping by space and container shapes rather than heavy lines, and the system background colours (a dimmer base and brighter elevated layer) in dark mode. Grammy's grey text (`#6B6158` on paper) is about 5.8:1, under that goal.

The forces: one learner reading long Polish explanations on an iPhone, often at night; 79 checked lessons whose text must not change; a strict functional style with tokens in one file and Jest contrast tests already in place; and every screen built from the shared parts in `src/ui`, so a change there reaches everything.

A throwaway HTML preview compared four background variants (Apple grey or warm near white in light, Apple black or warm dark grey in dark) on the home screen and the Present Perfect lesson. You picked Apple grey and Apple black.

## Options considered

### Option 1: Toned down notebook (fix in place)

Keep the paper and chalkboard colours and the character of spec 0003, but thin the outlines to 1 point, drop the shadows and move headings to the system font.

**Pros**:
- Smallest change; Grammy keeps a distinct, warm identity.
- Most tests and part names stay as they are.

**Cons**:
- Still outlines on everything, so the hierarchy problem stays, only softer.
- The warm cream and brown dark backgrounds keep text contrast near today's levels unless every value is retuned anyway.

### Option 2: Calm native restyle with fixed, tested tokens (chosen)

Restyle the existing parts in place to an Apple style look: grey page with white cards, black page with dark grey cards, system font, no outlines or shadows, one orange accent used only for meaning. Colours stay as our own hex tokens in `theme.ts`, so Jest proves every text pair reaches 7:1.

**Pros**:
- Fixes the actual cause: hierarchy comes from space and fills, orange regains meaning.
- Familiar to any iPhone user; long reading is comfortable in both modes.
- Keeps the tested token pattern; 7:1 is enforced, not hoped for.

**Cons**:
- Touches every screen and most tests.
- Loses the hand drawn character.
- Hex tokens do not adapt to Increase Contrast.

### Option 3: New custom brand

Design a fresh palette, type and component style, in the spirit of popular learning apps.

**Pros**:
- Strongest identity.

**Cons**:
- A large design effort for a personal app, with no design source to build from.
- Custom styles are where readability usually goes wrong again.

### Option 4: Apple semantic colours (PlatformColor)

Use iOS semantic colours for backgrounds and labels, hex only for the orange.

**Pros**:
- Native adaptivity: Increase Contrast and elevated dark backgrounds for free.

**Cons**:
- Apple's secondary label grey is about 4.5:1, below the 7:1 goal.
- Jest cannot read PlatformColor values, so the contrast tests stop proving anything.

## Rationale

The problem is hierarchy and noise, not palette, so Option 1 treats a symptom. Option 2 removes the noise at its source (outlines, shadows, decorative orange, the hand written font) and gets its hierarchy from space and card fills, the pattern the HIG recommends and that you already read every day in Apple's apps. It also keeps the existing tested token pattern: the 7:1 goal is enforced by Jest in both schemes rather than left to the eye.

Option 4 would be the most native, and its gains (Increase Contrast, elevated backgrounds) are real, but Grammy has no sheets and its main need is strong, testable text contrast, which Apple's grey label misses. Keeping hex tokens costs little and stays honest; Increase Contrast is noted as a follow up. Option 3 is more work for no readability gain over Option 2.

Smaller calls settled with you: Beta checking (verify, then tests) because every screen changes; Patrick Hand removed fully rather than kept as dead weight; the sketch parts renamed so names match what they draw; screen titles keep today's in content title with the header title on scroll (lowest risk); splash colours follow the new pages; card icons sit on orange tiles like iOS Settings; the learned button goes filled orange to soft green; the wrong mistake sentence loses its strike line; the chosen picker answer gets a soft orange fill plus a checkmark; the home intro shrinks to two sentences and a link. Calls made in writing: tip and start cards share one `accentSoft` (the preview's two near identical tints merged); `status` labels (`Błędnie`, `Poprawnie`) at 4.5:1 since red and green cannot reach 7:1 on white while still reading as red and green, and they always sit next to an icon and a sentence in `ink`; formula signs move to `inkMuted` so orange stays meaningful; example notes lose italics for legibility; links stay underlined so they never rely on colour alone.
