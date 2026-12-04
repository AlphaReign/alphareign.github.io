---
title: Usenet
description: Add your Usenet servers and see how AlphaReign downloads, checks, repairs and unpacks a release.
---

AlphaReign downloads from Usenet by itself. You do not need SABnzbd or another download program. You need an account with a Usenet provider, and at least one Newznab [indexer](/docs/indexers/) that finds releases.

## Add a server

Servers are under **Settings, Connections**, in the **Usenet servers** card. They are also a step of the first-run guide.

1. Press **Add a Usenet server**.
2. Choose your **Provider**, or **Another provider**. A known provider fills in the name and the host, and sets port 563 with TLS.
3. Fill in **User name** and **Password**.
4. Press **Test**. It connects and signs in without saving, and shows "Connected and signed in." or the reason.
5. Press **Save**. Saving does not test first.

| Field | Default | Rule |
| --- | --- | --- |
| **Name** | | 1 to 64 characters, not used by another server. |
| **Host** | | A name such as `news.example.com`, without `http://` or a path. |
| **Port** | 563 | 1 to 65535. |
| **User name**, **Password** | Empty | Both optional. With no user name, no sign-in is sent. |
| **Connections** | 16 | 1 to 100. Use the number your provider allows. |
| **Priority (0 is first)** | 0 | 0 to 99. |
| **Encrypted (TLS)** | On | Turning it off sets the port to 119, on sets it to 563. |

The known providers are 123Usenet, Astraweb, Blocknews (US), Bulknews, Cheapnews, Easynews, Eweka, Fast Usenet, Frugal Usenet, Giganews, Hitnews, MaximumUsenet, NewsDemon, Newsgroup Ninja, NewsgroupDirect, Newshosting, Pure Usenet, Sunny Usenet, Supernews, TheCubeNet, Thundernews, Tweaknews, Usenet.Farm, Usenetbucket, UsenetExpress, UsenetNow, UsenetPrime, UsenetServer, ViperNews, XLned and XS News.

The password is kept in AlphaReign's database and is never shown again. Servers can also be listed in `alphareign.yaml`: see [Configuration](/docs/configuration/).

### A saved server

Each row shows the name, **Primary** or **Backup**, the host and port, the connections and the sign-in. A server without TLS shows **Not encrypted**.

| Control | What it does |
| --- | --- |
| **Sign-in** | Change the user name and the password. An empty password keeps the saved one. |
| **Test** | Test the saved server with its saved password. |
| **Use** | Turn the server off without removing it. |
| Bin | Remove the server at once, without a question. |

> **Note:** The host, port, TLS, connections and priority of a saved server cannot be changed. Remove the server and add it again.

## Primary and backup servers

The priority decides the order. A server with priority 0 shows as **Primary**. Any other number shows as **Backup** with that number.

- All servers with the lowest number work together first, each with its own connections.
- An article that they do not have, or that arrives damaged, is asked from the servers with the next number, and so on.
- So a backup server is asked only for what the primary lacks. Give a block account a higher number.
- When no server has a good copy but one sent a damaged copy, the damaged one is kept, because repair then needs less.

## What the downloader does

One download fetches at a time, with every connection your servers allow. Two more can be at repair or unpacking beside it. Activity shows the steps: Download, Check, Repair, Unpack, Import.

1. **The NZB file** is fetched from the indexer.
2. **Space check.** The download needs twice its size free, for the download and the unpacked copy, plus **Minimum free space (GB)**. If there is less, the download waits and is tried again every 10 minutes. The release is not blamed.
3. **Fetch.** The articles are fetched and decoded (yEnc), and each is checked. The recovery files (par2) are left out at first.
4. **Repair.** Only when a needed file has missing or damaged articles. The recovery files are fetched then. Repair is done inside AlphaReign.
5. **Unpack.** RAR, 7z and ZIP archives are unpacked, also an archive inside an archive. The archive files are deleted afterwards.
6. **Import.** The file is moved into its library and named. See [Files and folders](/docs/files/).

Small extra files such as `.nfo`, `.sfv` and pictures are never a reason to repair or fail.

Posts with hidden file names get their real names back from the recovery files.

### Early stop of a bad download

While fetching, AlphaReign stops and gives up on a release, without fetching the rest, when:

- More is missing on every server than the recovery files could make good: "the release is incomplete".
- The first archive needs a password and the release gives none: "the archive needs a password and the release does not give one".
- The archive holds only a program or a script and no video: "it is a fake". A program beside a video is allowed.

### Password archives

An archive with a password is unpacked when the NZB file carries the password. There is no place to type a password by hand. A release that the indexer marks as needing a password is not taken.

### When a download fails

A failed release is never tried again as the same download. It goes on the blocklist, its folder is removed, and the next best release is taken at once. That can be a torrent. When none is left, AlphaReign searches again. See [Quality and releases](/docs/quality/).

Two things are not counted as a failure of the release: too little disk space, and no server that can be reached. The download then waits with the reason shown and is tried again every 10 minutes.

A download that was cut off by a restart goes on with what it has on disk.

## Programs it needs

Repair is built in. Unpacking needs a program on the computer. AlphaReign looks beside its own program file first, then on the PATH.

| Program | For |
| --- | --- |
| `unrar` | RAR archives. |
| `7zz`, `7z` or `7za` (7-Zip) | 7z and ZIP archives, and RAR when there is no `unrar`. |
| `bsdtar` | The last resort, only for archives without a password. |

Most Usenet downloads need one of them. The Docker image has 7-Zip. Without any, Home shows: "No program to unpack archives is installed (7-Zip or unrar). Most Usenet downloads need one." See [Installation](/docs/installation/).

An installed `par2` program is only tried when the built-in repair cannot read the recovery files.

## Speed limits and slow hours

These are in the **Downloads** card under **Settings, Downloads**. The last three show with **Show advanced**.

| Setting | Key | Default | Range |
| --- | --- | --- | --- |
| **Fastest Usenet download (KB/s)** | `usenet.max_kbps` | 0, no limit | 0 to 4,000,000 |
| **Usenet speed in the slow hours (KB/s)** | `usenet.slow_kbps` | 0, off | 0 to 4,000,000 |
| **Slow hours start at (hour, 0 to 23)** | `usenet.slow_from_hour` | 18 | 0 to 23 |
| **Slow hours end at (hour, 0 to 23)** | `usenet.slow_to_hour` | 23 | 0 to 23 |

- The slow hours go by the clock of the computer AlphaReign runs on.
- The end hour is included: 18 to 23 is slow until midnight.
- An end before the start runs through midnight, as in 22 to 6.
- A change applies within a second, also to a download under way.

The limits for torrents are separate: see [Torrents](/docs/torrents/).

## Pause

**Pause downloads** at the top of **Activity** pauses every download, Usenet and torrents: **For 1 hour**, **For 8 hours** or **Until I resume them**. **Resume downloads** goes on. The same switch is **Pause all downloads** under **Settings, Downloads** (`downloads.paused`).

While paused, running downloads stop where they are and nothing new starts. Searches and imports go on as usual. Home shows a warning. See [Activity](/docs/activity/).
