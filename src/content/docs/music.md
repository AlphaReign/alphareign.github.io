---
title: Music
description: Artists and albums from MusicBrainz, requesting albums, following an artist, tags and folders.
---

AlphaReign handles music by the album. Artists and their albums come from MusicBrainz, you request the albums you want, and AlphaReign looks for a release of each, downloads it and puts it in a music library. Music is the youngest part of AlphaReign. Read "What is not there yet" at the foot of this page.

> **Note:** Lookups at MusicBrainz have been run against the real service. Album downloads are covered by automated tests only.

## Music libraries

Make one under **Settings, Libraries**, **New library**, with the type **Music**: "Artists and albums. Files are always kept." The first-run guide does not make one. See [Libraries](/docs/libraries/).

**A music library always keeps its files.** It cannot be set to just-in-time, and an artist cannot be either: "Music libraries always keep their files." Nothing is deleted after listening, and music is never deleted to make room. Plex and Jellyfin are told to scan when an album arrives, but what was played is not read for music.

A music library has no quality level. Among the releases found for an album, AlphaReign takes them in this order:

1. lossless: `flac`, `alac`, `lossless`, `24bit` or `wav` in the name;
2. MP3 at 320 or V0;
3. a name that gives no format;
4. other MP3, AAC, OGG or Opus.

The lists **Preferred**, **Must have** and **Must not have** under **Preferences** work as for other libraries. Put `FLAC` in **Must have** to take nothing else. See [Quality](/docs/quality/).

## Find an artist

1. Open **Discover** and choose **Music**.
2. Type the name of an artist. Up to 20 artists are shown, each with a short description from MusicBrainz. Music has no list to browse.
3. Press **Show albums**. With several music libraries, choose the library first.

The artist joins the catalogue with the list of albums, and the artist's page opens. Nothing is downloaded yet. Users can do this as well as admins. For an artist that is in the catalogue already the button reads **Open artist**.

No key is needed for MusicBrainz. AlphaReign asks it one thing every 1.1 seconds at most, so an artist with many albums takes a moment to appear.

## Request albums

The artist's page has the card **Albums**. Each row shows the cover, the year, the name and the state of the album.

- Press **Request** on an album to ask for it.
- Press **Request all N that are not here** to ask for every album that has no file and is not on its way.

An album then goes through the same states as a movie: **Searching**, **Downloading**, **Ready**, or **Unavailable** when no release was found, with retries by itself. When it arrives you get the message "An album of the artist is ready" under the bell.

Only the albums you asked for are fetched. A request for an artist does not bring every album.

## Follow an artist

Turn on **Follow this artist** in the **Albums** card. An album that comes out from that day on is requested for you by itself. AlphaReign reads an artist's details again once a week, and requests new albums then.

One person follows an artist at a time. When someone else follows it, the switch is off for you and the card says who follows it.

## Kinds of albums

MusicBrainz gives each album one or more kinds. **Kinds of albums to list** decides which are shown on an artist's page.

| Where | How |
| --- | --- |
| For all | **Settings, Libraries**, card **Music**, with **Show advanced** on. Key `music.album_kinds`, default `album, ep` |
| For one library | **Preferences** on the library, **Music settings**. Empty takes the list for all |

Write the kinds with commas between: `album`, `ep`, `single`, `live`, `compilation`, `soundtrack`, `remix`, `demo`.

An album is listed when every kind it has is named in the list. So `album, ep` lists studio albums and EPs. A live album has the kinds album and live, and shows only once you add `live`. Albums that exist only as a bootleg or a promo are left out. At most 1,000 albums are read for an artist.

Press **Refresh** on the artist's page to apply a change to an artist that is in the catalogue.

## How a release is chosen

AlphaReign searches the indexers for the artist and the album. A release must name the artist and, after it, the album. These releases are not taken:

| Reason shown | What it means |
| --- | --- |
| It does not name the artist | The artist's name is not in the release name |
| It does not name the album | The album's name does not follow |
| It looks like another album whose name starts the same | The album name is followed by II, Live, Vol or Part |
| It is a collection, not this album | A discography, collection, anthology, greatest hits or best of, unless that is the album you want |
| At N MB it is too small to be the album | It is under 5 MB |

The largest-size limits for movies and episodes do not apply to albums. An admin can see every release that was found, with its reason, and take one by hand. See [Troubleshooting](/docs/troubleshooting/).

## The completeness check

**Refuse an album with tracks missing** (`music.check_complete`, default on) guards against half albums. A download with fewer sound files than the shortest official edition of the album at MusicBrainz is refused: "The download has N sound files and the album has at least M tracks." The release goes on the blocklist and AlphaReign looks for another.

- An album in one long file with a `.cue` sheet is taken as it is.
- When MusicBrainz does not answer, the check is skipped.
- A library can have its own choice under **Music settings**: **As for all**, **Yes** or **No**.

Turn it off for a library with albums that MusicBrainz lists in another way than they are released.

## Tags

**Write tags in new albums** (`music.write_tags`, default on) writes these in each sound file of an album that comes in:

| Tag | Written |
| --- | --- |
| Album artist | Always: the artist's name as MusicBrainz has it |
| Album | Always: the album's name |
| Artist | Only when the file has none |
| Year | Only when the file has no date |

Track titles and track numbers are never changed. Files that were there before are not changed.

Tracks that came from a torrent are not tagged. The file in the library is the same file as the copy that is still seeding, and a changed file could not be seeded.

A library can have its own choice under **Music settings**: **As for all**, **Yes** or **No**.

## Folders and names

An album goes in the folder of the artist, in a folder with the album's name and year. The sound files keep their own names, because the track number and the title are in them:

```
Music/
  Daft Punk/
    Discovery (2001)/
      01-daft_punk-one_more_time.flac
      02-daft_punk-aerodynamic.flac
      cover.jpg
```

- The year is the year the album first came out.
- A download with its tracks in several folders, one for each disc, keeps a folder for each disc.
- Cover pictures (`jpg`, `jpeg`, `png`, under 30 MB each) come along.
- The quality shown for an album is **FLAC** when any track is lossless, else **MP3**.

Sound files AlphaReign knows: `flac`, `mp3`, `m4a`, `ogg`, `opus`, `wav`, `ape`, `wv`, `alac`, `aac`, `wma`. See [Folders and file names](/docs/files/).

## Music you have already

Music is not imported from Plex or Jellyfin, and there is no import from Lidarr. To take in a folder of music:

1. Make a music library whose folder is the folder with your music, laid out as `Artist/Album (Year)/tracks`.
2. Press **Find files** on the library under **Settings, Libraries**.

The artist folder must match an artist at MusicBrainz of exactly that name. The album folder must match one of the artist's listed albums. Words in brackets after the name are ignored. Files are recorded where they are. Because of the pace of MusicBrainz, a large folder takes a while. Folders that were not recognised are listed with the reason, and can be tied to an album by hand with **Assign**. See [Bring in what you have](/docs/import/).

## The settings in one table

All three are under **Settings, Libraries**, in the card **Music**, with **Show advanced** on. Each can be set for one library under **Preferences**.

| Setting | Key | Default |
| --- | --- | --- |
| **Kinds of albums to list** | `music.album_kinds` | `album, ep` |
| **Refuse an album with tracks missing** | `music.check_complete` | On |
| **Write tags in new albums** | `music.write_tags` | On |

## What is not there yet

- A list of the tracks of an album. AlphaReign knows albums, not tracks.
- Requesting one track, or checking tracks one by one.
- Searching by the name of an album alone. You find the artist first.
- Matching by sound (fingerprints), and MusicBrainz ids in the tags.
- Reading what was played from Plex or Jellyfin for music.
- Converting sound files.
