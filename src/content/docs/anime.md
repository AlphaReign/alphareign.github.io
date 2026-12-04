---
title: Anime
description: Anime libraries, how anime releases are matched, nyaa.si, and AniDB to identify files by their content.
---

Anime is released in another way than other series: episodes are numbered from the first one, whole runs come as one batch, and one show has several names. AlphaReign has a library type for it. A title in an anime library is still a series: it has seasons and episodes from TMDB, and everything in [Requesting](/docs/requesting/) and [Just-in-time](/docs/just-in-time/) holds for it.

## Anime libraries

Make one under **Settings, Libraries**, **New library**, with the type **Anime**: "Series with anime numbering, batches and AniDB." The first-run guide does not make one. See [Libraries](/docs/libraries/) for the fields all libraries share.

An anime library differs from a series library in four ways:

- releases named the anime way are understood (see below);
- **Keep a season with one release group** is on from the start;
- its files can be identified by AniDB;
- it has its own settings.

In **Discover**, the kind **Anime** lists TMDB series whose original language is Japanese and whose genre is Animation. A request from there goes to the default anime library. A search there also looks at AniDB, for anime that TMDB does not have: see [Anime that only AniDB knows](#anime-that-only-anidb-knows). A series can also be moved between a series library and an anime library on its title page.

### Anime settings

They are in the new-library form, and afterwards under **Preferences** on the library row.

| Setting | Values, default | What it does |
| --- | --- | --- |
| **Dual audio** | **Take any sound** (default), **Prefer dual audio**, **Only dual audio** | Releases that have the dub beside the original sound: named Dual Audio, Multi Audio, Dual or Dubbed |
| **Ask AniDB about the files** | On | AniDB tells which anime, episode and group a file is, by its content. It also needs your AniDB account under **Settings, Anime** |
| **Search by absolute number** | On | Also look for the number counted from the first episode, as in "Show - 37". Turn it off for anime that is released with seasons, as in S02E12 |
| **Largest episode (GB)** | Empty | A larger release is not taken. 0 is no limit for this library. Empty takes the number under **Settings, Quality**. A batch is not held to it |

How **Dual audio** works:

- **Prefer dual audio** puts the entry `Dual Audio | Multi Audio | Dual | Dubbed | Dub | English Dub` at the head of the library's **Preferred** list. Such a release goes before everything else the library prefers, and before a better quality.
- **Only dual audio** puts the same entry in the **Must have** list. A release without it is not taken, and AlphaReign goes on looking until one comes out.

### One release group for a season

**Keep a season with one release group** is in the library's **Preferences**. With it on, later episodes are taken from the group the season started with, before anything in the preferred list. An episode that had to come from another group is replaced when that group's release comes out. In the list of releases such a release shows "Same group as earlier episodes".

To choose the group yourself, put it in the library's **Preferred** list, for example `SubsPlease`. See [Quality](/docs/quality/).

## How anime releases are matched

### Absolute numbers

Many anime releases name an episode by its number counted from the first episode of the show, as in `[Group] Show - 37 [1080p].mkv`, not by season and episode. With **Search by absolute number** on, AlphaReign:

- also searches for the name with that number, in the anime category of a Newznab or Torznab indexer;
- reads a release named `Show - 37` as episode 37 of the whole series, and one named `Show S2 - 05` as episode 5 of season 2;
- still takes releases named `S02E12`.

A release that is another episode is refused with "It is not episode N", and one of another season with "It is season N, not season N".

Files are always named by TMDB's season and episode, never by the absolute number. See [Folders and file names](/docs/files/).

### Batches

A batch is one release with many episodes, named as a range such as `Show - 01-12`, or a whole season. AlphaReign treats it as a season pack:

- A batch that was not asked for goes last. It is taken only when no release of the single episode is allowed.
- A batch is preferred when at least three episodes of the season are waiting, and the library works a season at a time or keeps its files.
- One batch serves every episode that waits for it. They show "It comes with a release that is already downloading for another episode."
- At import, each file in the batch must name its episode. A batch may run over several seasons: the files then go to `Season 01`, `Season 02` and so on.

### Other names

One anime often has a Japanese name in Latin letters, an English name and short names. AlphaReign searches with the title's name, its original name and its other names, and a release under any of them counts as the series. When AniDB is set up, the names AniDB has for the anime are added to the series as other names, which finds more releases.

### Seasons as releases count them

TMDB sometimes lists an anime as one long season, while releases count it in seasons. The title page then shows this note in the **Episodes** card: "TMDB lists this series as one long season. The seasons here are the ones releases use. Files are named by TMDB's numbering." The episode number shows the number inside the season, and its tooltip the number in the whole series. AlphaReign searches by both numberings.

### Second versions

For anime a `v2` or higher in the name counts like a proper or a repack: among releases that are otherwise equal, it goes first.

## nyaa.si

nyaa.si is built in. AlphaReign reads its feed itself, so no Prowlarr or Jackett is needed, and no key.

1. Open **Settings, Connections**.
2. In the card **Indexers**, press **Add an indexer**.
3. Set **Kind** to **Torrents**.
4. Set **Source** to **nyaa.si, searched by AlphaReign itself**. The name "Nyaa" and the address `https://nyaa.si` are filled in.
5. Press **Test**, then **Save**.

How it is searched:

- For an episode: up to three names of the series that really differ, each as `S01E05`, in the other numbering, and by absolute number. If that finds nothing, up to two names alone, which brings the newest releases of the title however they are numbered.
- For a title in an anime library the Anime section is searched, else Live Action.
- Every 15 minutes the newest releases of the Anime section are read and what is wanted is taken.

nyaa.si gives torrents, so turn to [Torrents](/docs/torrents/) for seeding and ports. A Usenet release of the same standing is taken before a torrent. For anime over Usenet, the list of known indexers under **Add an indexer** has AnimeTosho, which needs no API key. See [Indexers](/docs/indexers/).

> **Note:** One search for an anime episode can count as five calls against an indexer's limit of searches a day, because of the names and numberings that are tried.

## AniDB

AniDB knows anime files by their content. AlphaReign works out a hash of a file (ED2K, it reads the whole file) and asks AniDB which anime, episode and release group the file is. It is off until you set it up.

### What it is used for

- **The release group and the AniDB episode** of each file are stored and shown in the **Files** card of the title page.
- **Names.** AniDB's names for the anime are added to the series as other names and used in searches.
- **Wrongly named releases.** When AniDB says a file is another episode than AlphaReign has it as, a problem report is made for the admin: "AniDB says the file is episode N, but AlphaReign has it as …. Look at it, and remove the file if it is the wrong episode." Specials are not compared.
- **Files with names that say nothing.** When you press **Find files** on an anime library, files the names did not settle are identified by content and put on their episode, at most 25 for each look. See [Bring in what you have](/docs/import/).
- **Anime that TMDB does not have.** Its details and episodes are read from AniDB. See [Anime that only AniDB knows](#anime-that-only-anidb-knows).
- **MyList**, if you turn it on.

Only files in anime libraries with **Ask AniDB about the files** on are asked about.

### Set it up

AniDB wants each program that uses its UDP API to be registered as a client. AlphaReign is registered as `alphareignserver`, and that name is filled in from the start, so you only need an account.

1. Make an account at anidb.net if you have none.
2. In your AniDB profile settings, set a UDP API key. With it the session is encrypted.
3. In AlphaReign, open **Settings, Anime**.
4. Fill in the card **AniDB**:

   | Field | Key | What to give |
   | --- | --- | --- |
   | **AniDB user name** | `anidb.username` | Your account at anidb.net |
   | **AniDB password** | `anidb.password` | Kept in AlphaReign's database and sent only to AniDB |
   | **UDP API key** | `anidb.udp_api_key` | The key from your AniDB profile. Without it the session is not encrypted and the password is sent in the clear |
   | **Client name** | `anidb.client` | `alphareignserver` from the start. Change it only when you registered a client of your own at AniDB under **Software**, **Add new project**. AniDB refuses a client it does not know. Advanced |
   | **Client version** | `anidb.client_version` | The version of the client at AniDB. Default 1. Advanced |
   | **Add files to my AniDB MyList** | `anidb.mylist` | Off by default. See below |

5. Turn on **Ask AniDB about anime files** (`anidb.enabled`).
6. Press **Test the AniDB sign-in**.

The test answers "Signed in to AniDB, with the session encrypted." or "Signed in to AniDB. Add your UDP API key to encrypt the session." The test is a button and does not run by itself, because AniDB wants few sign-ins.

AniDB is used only when the switch is on and the user name, the password and the client name are all filled in.

Errors at sign-in:

| Message | What to do |
| --- | --- |
| the user name or password is wrong | Check both |
| the client version is too old for AniDB | Give the version of the client as it is registered |
| the client is banned | AniDB has banned the client. The message gives AniDB's reason |
| the account has no UDP API key set in its AniDB profile | Set a UDP API key in your profile at AniDB |

> **Note:** A sign-in to AniDB has been run against the real service. Looking up files and MyList are covered by automated tests only.

### Rate limits

AniDB bans clients that ask too much, so AlphaReign is slow on purpose.

- It sends one packet every 4 seconds at most, and keeps one session for as long as it runs.
- Every 10 minutes it asks about 15 files at most: first files it never asked about, then files AniDB did not know that were asked more than 7 days ago and came in within the last 60 days. A new release is often added to AniDB some days late.
- It waits 20 seconds for an answer.
- When AniDB answers that the client is banned, AlphaReign asks nothing for 2 hours. When AniDB is busy or out of service, nothing for 30 minutes.

A large library takes a while: about 90 files an hour.

### MyList

With **Add files to my AniDB MyList** on:

- each file AniDB knows is put in your MyList as being on disk;
- a file an admin watched is marked as watched there, with the time of the first watch. The AniDB account is the admin's, so the viewing of other users is not sent;
- a file AlphaReign deleted is set to deleted in MyList.

Up to 10 watched marks and 10 deleted marks are sent in each run.

## Anime that only AniDB knows

Most anime are at TMDB, and AlphaReign takes them from there. An anime that TMDB or TVDB does not have, often a new or a small one, is read from AniDB itself, so an anime library does not depend on the other sources.

**How one comes in:**

- **From Discover.** Search under **Anime**. Under the usual results, **On AniDB** lists what AniDB has under those words. Press **Request**, or as an admin **Add only**. See [Find and request](/docs/requesting/).
- **From Shoko.** The import takes every anime Shoko knows by its AniDB id. See [Bring in what you have](/docs/import/).

**What AlphaReign does with it:**

1. It looks in a public list for the TVDB series the AniDB anime is part of. When TMDB has that series, it is added from TMDB as any series is, and the AniDB id is noted on it.
2. Else it asks AniDB for the names, the year, the picture and each episode with its name, length and air date. The anime becomes a series with one season, numbered as AniDB numbers it.

Things to know:

- **AniDB must be set up**, as above. Without it such an anime is not added, and the message says so.
- **It takes time.** AniDB answers one question every four seconds: about a minute for twelve episodes.
- **It is kept up to date from AniDB**: once a day while it runs, once a month after it ended.
- **Specials are left out**, and a movie at AniDB comes in as a series of one episode, because an anime library holds series.
- **The search by name** uses a list of all names that AniDB gives out once a day. AlphaReign fetches it at most once a day and keeps it in the data folder.
- The cast, the recommendations and the backdrop of the title page come from TMDB and are empty for such a series.

## What is not there

- The AniDB HTTP API is not used.
- AniDB does not choose releases. It tells what a file is after it arrived.
