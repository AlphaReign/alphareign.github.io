---
title: How it works
description: Libraries, requests, the states of a title, and what AlphaReign does in the background.
---

AlphaReign has few ideas, and the rest of the docs build on them. This page explains each one.

## The catalogue and the files are two things

The **catalogue** is everything AlphaReign knows about: titles, seasons, episodes, albums, with their names, dates and pictures. A title in the catalogue does not need a file.

The **files** are what is on disk now. AlphaReign downloads a file when someone asks for it, and in a just-in-time library it removes the file after it was watched. The title, its history and its watched marks stay.

This is why the **Library** page says "on disk or not" and has a filter for it.

## Libraries

A library is a folder inside the media folder, with a type, a quality and a rule for its files.

| Type | Holds | Notes |
| --- | --- | --- |
| **Movies** | One file for each title | |
| **Series** | Seasons and episodes | |
| **Anime** | Series with anime numbering, batches and AniDB | A title in an anime library is still a series |
| **Music** | Artists and albums | Files are always kept |

You can have several libraries of one type, such as **Movies** and **Kids Movies**. One of each type is the default: a request that names no library goes there.

Each library either **keeps its files** or is **just-in-time**. More in [Libraries](/docs/libraries/).

## Requests

A **request** is one person asking for one title. It is the only thing that starts a download.

- A request for a **movie** asks for the movie, once it has come out.
- A request for a **series** asks for every episode, only the episodes that air from now on, or the seasons you choose.
- For **music**, you request albums one by one, or follow an artist to get new albums.

A request belongs to the person who made it. Several people can request the same title; nothing is downloaded twice.

A title can also be **added** without a request (admins only). It joins the catalogue, and nothing is downloaded until someone requests it.

## The states of an item

Every movie, episode and album is an *item*, and has exactly one state. You see it as a badge on posters and rows everywhere.

| Badge | Meaning |
| --- | --- |
| **Not on disk** | In the catalogue. Nobody asks for it, and there is no file. |
| **Searching** | Someone asked for it. AlphaReign is looking for a release. |
| **Downloading** | A release was taken and is on its way. |
| **Ready** | The file is in the library. |
| **Watched** | Watched by the person who asked for it. The file is removed when the delete delay has passed. Just-in-time only. |
| **Watched, file removed** | The file was removed after watching. Request it again to bring it back. |
| **Unavailable** | No release could be found or fetched. AlphaReign keeps trying. |

The usual path of an item:

```
Not on disk  →  Searching  →  Downloading  →  Ready
                                                │  (just-in-time only)
                                                ▼
                               Watched  →  Watched, file removed
```

When a download fails, the item goes back to **Searching** and the next best release is taken. When nothing can be found, it becomes **Unavailable** and is tried again later.

## From request to file

1. **Search.** AlphaReign asks every indexer at once, Usenet and torrents alike. See [Indexers](/docs/indexers/).
2. **Choose.** Releases that break a rule are set aside, each with its reason. The rest are ranked: your preferences first, then quality, then the indexer's place. A Usenet release goes before every torrent. See [Quality and releases](/docs/quality/).
3. **Download.** The Usenet downloader fetches, checks, repairs and unpacks. The torrent client downloads and then seeds. See [Usenet](/docs/usenet/) and [Torrents](/docs/torrents/).
4. **Import.** The file is named and moved into the library folder. Subtitles are looked for if you turned that on. See [Folders and file names](/docs/files/).
5. **Tell.** Plex and Jellyfin are told to rescan, and everyone who asked for the title gets a message.

**Activity** shows each of these as it happens.

## When nothing is found

An item that is **Unavailable** is not forgotten:

- It is searched for again by name after 15 minutes, then 1 hour, then 6 hours, then once a day.
- Every 15 minutes AlphaReign reads the newest releases of each indexer, and takes one that fits a waiting item.
- A person can search again at once: **Activity, Missing**, or on the title's page.

A failed download puts its release on the **blocklist**, so it is not taken again, and the next best release is tried at once.

## Just-in-time, in short

In a just-in-time library a request for a series is owed the **next three episodes** the requester has not watched. Plex or Jellyfin reports what was played; AlphaReign then fetches the episode after, and removes the watched file **24 hours** later. Both numbers are settings.

Three things to remember:

- It is **off** until you turn it on, and then it is a choice for each library and each title.
- A file is removed only after **the person who requested it** has watched it.
- A file someone still waits to watch is **never** removed to make room.

The full rules are in [Just-in-time](/docs/just-in-time/).

## People

There are two roles.

- An **admin** sees everything: Activity, Settings, everyone's requests.
- A **user** has Home, Discover, Library, Calendar and their own settings. They request titles, mark what they watched and report problems.

People can sign in with their Plex or Jellyfin account. AlphaReign needs to know which media server account belongs to whom, to read the right person's watching. See [Users and sign-in](/docs/users/).

## What runs in the background

AlphaReign does its work as jobs. These repeat by themselves:

| Work | How often |
| --- | --- |
| Read what was watched from Plex and Jellyfin | Every minute |
| Top up what each request is owed, delete watched files whose delay has passed, make room | Every 5 minutes |
| Read the newest releases of the indexers | Every 15 minutes |
| Check that the files are still on disk | Every hour |
| Back up the database | Every week |

**Activity** shows what runs now. With **Show advanced** on it also has a **Jobs** tab with every job and the full schedule.

## Where things are kept

Two folders hold everything:

- The **data folder**: the database (the catalogue, history and every setting), backups, logs and a cache of pictures.
- The **media folder**: one folder for each library, and `downloads/`.

Settings live in the database, not in files. A setting can also be fixed from outside, with an environment variable or `alphareign.yaml`. See [Storage and backups](/docs/storage/) and [Start-up and config file](/docs/configuration/).
