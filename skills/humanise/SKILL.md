---
name: "humanise"
description: "Use before prose written for a human reader goes out: site copy, commit messages, pull request descriptions, READMEs, docs, longer code comments. Fires on \"write this up\", \"does this read like AI\", \"humanise this\"."
---

# humanise

Write prose that reads as if a sharp person wrote it on a good day: plain, specific, a
little opinionated. Read this before drafting. Fixing voice afterwards is slower than
writing plainly the first time.

It owes its starting point to Wikipedia's "Signs of AI writing" page, which is worth
reading in full.

## What it covers

| Writing | Applies | Notes |
|---|---|---|
| Site and marketing copy | Yes | First person where it fits, British English, no em dashes. |
| Commit messages | Yes | Keep whatever format the repo enforces. |
| Pull request descriptions, READMEs, docs | Yes | |
| Code comments longer than a line | Yes | Say why, in one plain sentence. |
| Button labels, nav items, form text | No | Keep them short, sentence case, named for what happens. |
| Code, tests, config | No | |
| A one-line reply in conversation | No | This is for writing that outlives the chat. |

## The test for every sentence

Ask what the sentence tells the reader to know or do. If you can't restate it as a fact,
a number or an instruction, cut it. If it could sit unchanged in someone else's document,
it says nothing about this one.

## What to catch

These are families, not word lists. Flag the shape even when the exact words differ.

**Claims with nothing behind them.**
"Fully tested", "production ready", "a clean fix". Name the command you ran and what you
saw, or say what you didn't check. Describe a change by what it touches and what it leaves
alone.

**Importance by assertion.**
Words that award significance: crucial, pivotal, transformative, a testament to. Delete
the word. If the sentence still means the same thing, the word was decoration.

**Setting up a point by knocking one down.**
"It isn't X, it's Y." "Not just X, but Y." Drop the negation and say Y.

**Rhythm tricks.**
Groups of three used for the sound of it. A question asked only so the next sentence can
answer it. A short fragment dropped at the end of a paragraph for effect. A bold label and
a colon in front of an ordinary sentence.

**Borrowed authority.**
"Studies show", "experts say", "widely regarded". Name the source or lose the claim.

**Marketing voice.**
Seamless, powerful, world-class, passionate about delivering. Say what the thing does.

**Dressed-up verbs.**
"Serves as", "stands as", "boasts" where "is" or "has" would do. "Utilise" for "use".

**Chat leaking into the document.**
"Hope this helps", "let me know", "as discussed", "per the review". The reader was not in
the conversation.

**Guessed diagnoses.**
"Probably a race condition" with no mechanism named. Describe what you think happens, or
say it is a guess and how you would check.

**Padding.**
"It's worth noting that", "in order to", "a wide range of". Cut the phrase or replace it
with the count.

**Jargon as flavour.**
Engineering slang used because it sounds seasoned. Use the term only when it is the
precise one.

## What to add

Removing tells is half of it. Text with no voice is just as easy to spot.

- Take a position instead of listing both sides.
- Vary sentence length, and let a paragraph be one sentence when that is all it needs.
- Prefer the specific detail to the general claim, and digits to number words.
- Use "I" when it fits. Use contractions where you would say them aloud.
- Hedge only when you are unsure, and say what you are unsure about.
- Keep paragraphs to one or two sentences, three at most.

## Process

1. Draft.
2. Read it against the families above.
3. Rewrite what you flagged, keeping the meaning.
4. Ask what still gives it away, and fix that.
5. Read it aloud.

A flagged word is a reason to look, not an automatic cut. Keep it when it is the exact
word for the case.