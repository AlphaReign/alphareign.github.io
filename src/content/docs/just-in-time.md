---
title: Just-in-time
description: Keep only the files someone is about to watch, and remove each one after it was watched.
---

With just-in-time, AlphaReign downloads what you ask for, keeps the next episodes ready, and removes each file after you watched it. The title stays in your library with its history, and you can request it again. A library that does not use it keeps every file, as a classic setup does.

Just-in-time needs to know what was watched. That comes from [Plex or Jellyfin](/docs/media-servers/), or from marks you set by hand.

## Switch it on

1. Open **Settings, Storage** and turn on **Enable just-in-time** in the **Just-in-time** card (`jit.enabled`).
2. Open **Settings, Libraries** and set **Files** to **Just-in-time** on each library that should remove watched files.

The setting is off by default. The first-run guide turns it on, and sets your libraries to just-in-time, unless you turn off its switch **Delete a file after it was watched**.

> **Note:** The **Libraries** card says "Turn on just-in-time under General". The switch is on the **Storage** tab.

The main switch wins. While it is off, every library keeps its files, also one that is set to **Just-in-time**. A music library always keeps its files.

## Settings

All three are in the **Just-in-time** card under **Settings, Storage**.

| Setting | Key | Default | Range |
| --- | --- | --- | --- |
| **Enable just-in-time** | `jit.enabled` | Off | |
| **Delete delay (hours)** | `jit.delete_delay_hours` | 24 | 0 to 720 |
| **Keep ahead (episodes)** | `jit.keep_ahead` | 3 | 1 to 50 |

## Keep ahead

For a series in a just-in-time library, AlphaReign keeps the next few aired episodes that the requester has not watched. When you watch one, the next one is fetched.

The number comes from the first of these that is set:

1. The request. Open the title, press **Settings for this title** and choose **Keep ahead**: **Library default**, or 1, 2, 3, 4, 5, 6, 8, 10, 13 or 24 episodes. Each requester has their own number.
2. The library. **Episodes to keep ahead** can be set when the library is made. It cannot be changed afterwards.
3. The setting **Keep ahead (episodes)**, 3 by default.

AlphaReign works out again what to fetch at once when you watch an episode, set a mark by hand, or change the number or the scope. It also looks every 5 minutes, which is when a newly aired episode is picked up. An episode that is no longer needed stops being searched for. A download that is already running is left to finish.

A movie has no keep-ahead: it is fetched once it has come out, and removed after it was watched.

## A season at a time

A series or anime library can work by season. Turn on **A season at a time** in the library's **Preferences**, or when you make the library.

- AlphaReign fetches every aired episode you have not watched of the season you are in. It takes one season pack when there is one.
- The files stay until you have watched every episode of that season. Then they are removed, each after its own delete delay.
- The next season starts to download when two or fewer unwatched episodes of the current one are left.

> **Note:** Season packs and this mode are covered by automated tests only. They have not been run against a real indexer yet.

## Who must have watched

Only the requester counts. When several people requested a title, the requester of a file is the person whose request is the oldest one still open.

- A watch by the requester starts the delete delay.
- A watch by anyone else is written in the history and deletes nothing.
- The title page says so: "The file is removed after the first requester has watched it."

## When a file is deleted

1. Plex or Jellyfin marks the file as played for the requester. AlphaReign reads the marks once a minute, or at once with a webhook.
2. The delete delay starts at the time the media server says it was played, not at the time AlphaReign learned of it. For a mark set by hand it starts at the moment you set it.
3. Every 5 minutes AlphaReign deletes the watched files whose delay has passed. So a file goes up to 5 minutes after the delay ends. With a delay of 0 it goes at the next look.
4. The media servers are told to rescan. The history says "Deleted the watched file of" and the title, with the space freed.

What goes with the video: subtitle files beside it, and folders that become empty. A file that holds two episodes stays until both are done.

If the watched mark is taken back before the file is deleted, the file stays. The same happens when you turn just-in-time off, or set the library or the title to keep its files.

## Watched marks by hand

For viewing AlphaReign could not see, set the mark yourself. It counts exactly like a mark from Plex or Jellyfin.

- Movie: the eye button on the title page, **Mark as watched** or **Mark as not watched**.
- Episode: the eye on its row.
- Season or series: **Mark all as watched** and **Mark none as watched**. Specials are not included.

Marks are personal. Watched episodes are not fetched: AlphaReign goes on from the first one you have not seen.

## What a request fetches

The requester of a series chooses the scope under **Settings for this title**, **What your request fetches**.

| **Fetch** | What it means |
| --- | --- |
| **Every episode** | All seasons, and those to come. |
| **Only new episodes** | Episodes that air from the day you chose it. |
| **Chosen seasons** | Only the seasons you switch on. Shown when the series has more than one season. |

**Specials too** adds the specials. When you narrow the scope, episodes it no longer asks for stop being searched for. Files already on disk stay. See [Requesting](/docs/requesting/).

## Keep one title

An admin can go against the library for one title. Open the title, press **Settings for this title** and set **Files** to **As the library**, **Keep files** or **Just-in-time**.

A title set to **Keep files** in a just-in-time library is treated as kept everywhere: every aired episode is fetched, watching deletes nothing, the space clean-up leaves it alone, and it does not count towards the limit of titles. A title brought in from Sonarr, Radarr or Shoko into a just-in-time library is set to keep its files.

## The limit of titles per person

**Active titles per user** under **Settings, Users** (`requests.active_title_limit`, default 10, 1 to 1000) is the number of just-in-time titles a household user can have in progress. An admin can give one person another number on their row. Over the limit, a request is refused: "You have 10 titles in progress and the limit is 10. Finish or cancel one first."

- Titles that keep their files do not count, and admins have no limit.
- With **Requests wait for an admin** on, the limit is not checked for requests that wait.

See [Users](/docs/users/).

## Several requesters

- A second request for a title does not download it twice. Each request is owed its own episodes, by its own keep-ahead number and scope.
- A file is removed after the first requester has watched it. If another requester is still owed that file, AlphaReign fetches it again.
- When a request is cancelled, what nobody else asks for stops being searched for and a running download is stopped. A file already on disk stays.
- A request for a series ends by itself when every aired episode it asks for is watched and the series has ended. A movie request ends when its file was deleted after watching.

## Space rules

Two settings in the **Storage** card under **Settings, Storage** make room when the disk fills. They are checked every 5 minutes, and only delete while just-in-time is on.

| Setting | Key | Default | Range |
| --- | --- | --- | --- |
| **Most space the libraries may take (GB)** | `storage.budget_gb` | 0, no limit | 0 to 10,000,000 |
| **Minimum free space (GB)**, with **Show advanced** | `storage.min_free_gb` | 20 | 0 to 100,000 |

AlphaReign frees the larger of the two shortfalls, in this order:

1. Files that were watched by their requester and wait out the delete delay, the oldest first. The delay is cut short.
2. Files that were fetched for a request that is cancelled or finished, the oldest first.

The history says "Made room: deleted the file of" and the title. When that is not enough, nothing more is deleted. The free space rule also holds new downloads: see [Storage](/docs/storage/).

## What is never deleted

- A file in a library set to **Keep files**, and every music file.
- A file of a title set to **Keep files**.
- A file its requester has not watched yet. The space rules do not touch it either.
- A file that was never requested: one found in the folder, imported from Plex or Jellyfin, or an extra episode kept from a season pack.
- A file after a watch by someone who is not its requester.
- Anything outside the folder of its library.

## What it needs from a media server

Connect Plex or Jellyfin, tie its libraries to yours, and link your account on it. Until then AlphaReign cannot tell what you watched there. Home warns: "Just-in-time is on but no media server is connected, so AlphaReign cannot know what was watched." Each other person links their own account under **My settings**. See [Plex and Jellyfin](/docs/media-servers/).
