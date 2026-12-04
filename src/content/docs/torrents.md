---
title: Torrents
description: How AlphaReign downloads and seeds torrents, which port it uses, and when the download copy is deleted.
---

AlphaReign has its own torrent client. It downloads a torrent, puts the file in the library, seeds for a time, then removes its download copy. You do not need another torrent program.

Torrents need at least one torrent [indexer](/docs/indexers/): a Torznab address, nyaa.si, or a torrent site. The torrent client starts with the first torrent, so an install that uses none opens no port.

> **Note:** One torrent with seeding was run for real. Private torrent sites are covered by automated tests only.

## Torrents and Usenet

Every search asks the Usenet and the torrent indexers at once. Usenet releases rank above every torrent, so:

- At the same preference and quality, the Usenet release is taken.
- A torrent is taken when no allowed Usenet release exists, or after a Usenet download failed and a torrent is the next best release.
- A better quality still wins: a 1080p torrent goes before a 720p Usenet release in a 1080p library.

Among torrents, a freeleech release and more seeders count a little for a release. A torrent that reports no seeders is not taken. See [Quality and releases](/docs/quality/).

## Magnets and .torrent files

AlphaReign takes both. An indexer gives a magnet link or the address of a `.torrent` file. For a site with a sign-in, AlphaReign fetches the `.torrent` file itself, with your session on that site. Some sites give only a page: the download link is then looked up just before the download.

Up to 4 torrents download at once. The files are in `downloads/torrents` of the media folder.

## Port and UPnP

These are in the **Torrents** card under **Settings, Downloads**, with **Show advanced**. Changes apply after a restart.

| Setting | Key | Default | Range |
| --- | --- | --- | --- |
| **Port for incoming connections** | `torrents.listen_port` | 6881 | 1024 to 65535 |
| **Ask the router to open the port** | `torrents.upnp` | On | |

Other peers reach AlphaReign on this port, which makes seeding work well. Open it in your router, or leave that to the switch, which uses UPnP. Turn the switch off when you open the port yourself or the router does not allow it.

### In Docker

Publish the port for TCP and UDP, as the [installation](/docs/installation/) command does:

```sh
-p 6881:6881 -p 6881:6881/udp
```

Port 6881 is only needed for torrents. If you change the port in AlphaReign, publish that port.

## Seeding

After the download, the library gets the file and the torrent goes on seeding from the download folder.

- When the library and the downloads are on the same disk, the library file is a hard link: one file on disk with two names. It takes no extra space.
- Otherwise the file is copied.

Activity shows the download as **Seeding** with how much was given back. Seeding stops when either rule is met, whichever comes first.

| Setting | Key | Default | Range |
| --- | --- | --- | --- |
| **Seed until this much is given back (percent)** | `torrents.seed_ratio_percent` | 100 | 0 to 10,000 |
| **Seed for at most (hours)**, with **Show advanced** | `torrents.seed_hours` | 72 | 0 to 8760 |

- 100 percent gives back as much as was taken.
- The hours count from when the download finished. 0 stops seeding at once.
- The check runs every 15 minutes, so seeding can go on up to 15 minutes past a rule.

### What is deleted when

| When | What is deleted |
| --- | --- |
| Seeding stops | The download folder. The file in the library stays. |
| A torrent fails or is stopped | The torrent and its files. |
| The file was watched in a just-in-time library | The library file, by the rules of [Just-in-time](/docs/just-in-time/). |

Music tags are not written into tracks that came from a torrent, because the file is shared with the copy that is still seeding.

## Private sites

A private site often asks for a ratio or a seeding time of its own. Set them for that indexer:

1. Turn on **Show advanced** and open **Settings, Connections**.
2. Press the gauge button on the indexer's row to open **Limits**.
3. Fill in **Seed until this ratio (%)** and **Seed for at most (hours)**. They go before the two settings for all torrents, for torrents from this indexer.

**Fewest seeders** in the same panel refuses torrents with fewer seeders. Remember that seeding stops at the first rule that is met. To seed for a set time whatever was given back, set the ratio high.

## Stalled torrents

**Give up when nothing arrives for (minutes)** (`torrents.stall_minutes`, default 30, 1 to 1440, with **Show advanced**) is used twice:

- A magnet that gets no answer from any peer within that time fails: "no peer answered, so the torrent could not be started".
- A torrent that receives nothing for that long fails: "nothing arrived for 30 minutes; nobody seems to seed it".

A failed torrent goes on the blocklist and the next release is tried. Time while downloads are paused does not count.

## Disk space

Once the size of a torrent is known, what is left to fetch plus **Minimum free space (GB)** must be free. If not, the torrent fails with "not enough disk space" and the next release is tried. This differs from Usenet, where the download waits.

## Extra trackers

The **Torrent trackers** card under **Settings, Downloads** holds announce addresses that AlphaReign adds to every torrent it downloads, beside the torrent's own. More trackers find more peers.

1. Type or paste an address in **Add a tracker**, such as `udp://tracker.example:1337/announce`. You can paste several at once, with spaces or line breaks between.
2. Press **Add**.

An address starts with `udp://`, `http://`, `https://`, `ws://` or `wss://`. Doubles are dropped. The list is the setting `torrents.trackers`. The same card is in the first-run guide when **Torrents** is on.

## Speed limits

| Setting | Key | Default | Range |
| --- | --- | --- | --- |
| **Fastest download (KB/s)** | `torrents.max_download_kbps` | 0, no limit | 0 to 4,000,000 |
| **Fastest upload (KB/s)**, with **Show advanced** | `torrents.max_upload_kbps` | 0, no limit | 0 to 4,000,000 |

Both are in the **Torrents** card under **Settings, Downloads**. Changes apply after a restart. The limit for Usenet is separate: see [Usenet](/docs/usenet/).

## Pause and restarts

**Pause downloads** on the Activity page pauses torrents too. After a restart a torrent keeps its files and only the missing parts are fetched. The state of running torrents is kept in `torrent-state/` of the data folder.
