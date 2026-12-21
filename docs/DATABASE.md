# DATABASE DESIGN 

## Users
stores info abt everyone whoever logs into the website
Fields:
- id
- username
- email
- password
- role (Citizen / Hunter / Admin)
- profile picture
- bio
- XP
- rank
- joined date etc etc

## Cases 
Stores all types of cases that were uploaded by either citizen (to be solved) or hunter (that were solved, and in progress ones)
Fields:
- id
- title
- description
- category
- status (Open / In Progress / Solved)
- location
- created by
- created date
- updated date
- Known evidences (later verified by the HUNTER)
- A place to discuss or add comments like in reddit

## Archive
contains the old solved and sm unsolved consipiracy/criminal, psychological, paranormal, mental cases
- article content & info
- author
- discussion page
- inside of the journal (like john had written stuff about the demons we write about real life cases)

## UI FLOW
Landing

↓

Journal Cover

↓

Open Journal

↓

Cases

↓

Click "Hollow Creek"

↓

Case Summary

↓

Open Investigation

↓

🧵 Corkboard

## Investigation log
14 Jul 2026

Hunter Raven

Added suspect:
John Doe

-------------------------

15 Jul 2026

Citizen Alex

Uploaded CCTV footage

-------------------------

16 Jul 2026

Hunter Raven

Verified CCTV footage

-------------------------

17 Jul 2026

Hunter Raven

Case status changed to:
Investigating

## Said workflow
Citizen

↓

Creates Case

↓

Uploads Initial Evidence

↓

Case appears as

OPEN

↓

Hunter claims case

↓

Hunter investigates

↓

Adds evidence

↓

Adds witnesses

↓

Adds suspects

↓

Community discusses

↓

Hunter updates investigation

↓

Case solved

↓

Moves to Archives