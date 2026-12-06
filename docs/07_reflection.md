# Reflection (400-600 words)

## From first prompt to launch

I started with planning rather than with code. Before a single line of HTML existed, I discussed with Claude Code
who the site is for and what it should say, and the agent turned that discussion into requirements, a privacy
review and a design with diagrams. I used to dislike writing specifications, but after recent deadlines I see their
value: when the agent generated the site, it worked from those documents, and the first version already had the
three languages, the required markers and the right sections. My role was the architect and reviewer. I gave the
facts, made the decisions and approved every push; the agent wrote the code and the documents and checked them in
a browser.

The work took two days. On the second day the site went from the saved initial prompt to a deployed page on
InfinityFree, then through several rounds of my own review: the school name, two course descriptions, a typing
effect for the status line and a Contact button that "begs" to be pressed.

## What I verified

I did not trust the output because it looked finished. The first generated version contained two sentences about
me that I had never said, so every fact on the page was checked against the list of confirmed facts in the privacy
document. When I opened the live site on a wide screen, the project grid was broken: a grey block filled the last
row. The agent explained the cause and fixed it, but then I questioned the layout itself. A recruiter reads a list
from top to bottom like a CV, so the projects became a single column. That change came from my review, not from
the AI.

Testing found real problems instead of a row of PASS results. The Contact button was below the first screen on a
common laptop size, and the privacy text claimed the site sets no cookies, while the free hosting adds its own
anti-bot cookie. Both were fixed and retested on the live site. Another person opened the site on an iPhone in Safari
with me, and we found no defects. Finally, a separate review agent read the code and found that the endless typing
loop breaks a basic accessibility rule. That loop was my own idea, and I chose to type the text once instead. I
rejected one suggestion because it would have removed a deliberate design choice, and I applied only part of
another because it could not be tested on the free hosting.

## Remaining limitations

The free hosting shows a JavaScript check on the first visit, so on the live site the no-JavaScript version cannot
be reached, even though the page itself works without scripts. The free plan has no uptime guarantee. English and
Kazakh need JavaScript. Two projects have no public link, and there is no contact form by design. No teacher
checkpoint took place, and the High Contrast mode fix was not tested in that mode.

## Next improvement

The next step is a short blog or project diary, where I can write about what I built and what I learned, together
with real screenshots of my projects. I would also like a person who reads Kazakh every day to review that version
of the text, and to test the site in Firefox and with a screen reader.

The main lesson is that the AI is fast at producing, but the quality comes from review. Each problem in this
project was found by checking: by me, by tests or by a second agent.
