# Real Water Physics Toggle

A standalone HTML/CSS/JavaScript recreation of the 12.5-second uploaded video.

## What the video shows
- Dark navy/black presentation background.
- Heading: "THIS TOGGLE HAS REAL WATER PHYSICS".
- A long pill-shaped toggle with a circular dark thumb.
- OFF state: dark empty track, thumb at the left.
- ON state: bright cyan/blue water fill, moving wave layer, glow, shine and bubbles; thumb slides to the right.
- Cyan footer label: "FOLLOW FOR MORE CRAZY UI ANIMATIONS".

## Implemented
- Click/tap to toggle ON and OFF.
- Smooth liquid reveal using `clip-path` and an elastic easing curve.
- Animated wave layer, floating bubbles and illuminated water.
- Thumb slide and subtle squash/stretch feedback.
- Accessible switch semantics (`role="switch"`, `aria-checked`) and keyboard operation through native button behavior.
- Reduced-motion preference support.

## Run
Open `index.html` directly, or run a local server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Code visible in the video
The legible source fragments are represented in the implementation:
- Markup classes: `toggle`, `ocean`, `water`, `wave`, `glow`, `shine`, `bubbles`, `bubble`.
- `.ocean` uses absolute positioning, `inset: 0`, `width: 100%`, `clip-path: inset(0 100% 0 0)` and a `clip-path 1s cubic-bezier(.2,.9,.2,1)` transition.
- `.toggle.active .ocean` reveals the ocean with `clip-path: inset(0 0 0 0)`.
- Water gradient visible in the video: `linear-gradient(to bottom, #7cf0ff 0%, #24b7ff 45%, #0057ff 100%)`.
- Bubble keyframes include the visible 0% and 50% transform/opacity states.

The tiny code panels do not expose every line clearly. This is a complete reconstructed runnable implementation, not a byte-for-byte extraction of the creator's original source. The visual effect is CSS-animated liquid styling; it is not a numerical fluid simulation.
