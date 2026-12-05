---
title: Folders and file names
description: How AlphaReign names and places files, what it keeps from a download, video conversion, and the states of a file.
---

When a download is ready, AlphaReign puts its file in the library under a name of its own. There is one fixed naming scheme, made so that Plex and Jellyfin recognise every file. There is no setting for the names. The only choice is season folders, for each library.

Files that were on disk before AlphaReign, and files brought in from Plex or Jellyfin, are never renamed or moved. See [Bring in what you have](/docs/import/).

## Naming patterns

In the patterns, `<Title>` is the name of the title with its year in brackets when the year is known. `<Quality>` is the quality read from the release name, such as `Bluray-1080p`, `WEB-1080p`, `WEB-720p`, `Remux-2160p`, `HDTV-720p`, `DVD` or `SDTV`. When the quality cannot be read, that part is left out. The file keeps its own ending, such as `.mkv` or `.mp4`.

| What | Pattern |
| --- | --- |
| Movie | `<Title>/<Title> <Quality>.<ext>` |
| Episode | `<Title>/Season NN/<Title> - SNNENN - <Episode name> <Quality>.<ext>` |
| Episode with no name | `<Title>/Season NN/<Title> - SNNENN <Quality>.<ext>` |
| Episode, library without season folders | `<Title>/<Title> - SNNENN - <Episode name> <Quality>.<ext>` |
| One file with several episodes | `<Title>/Season NN/<Title> - SNNENN-ENN <Quality>.<ext>` |
| Anime | The same as an episode |
| Music | `<Artist>/<Album> (<Year>)/<the file's own name>` |

Everything is inside the folder of the library, which is inside the media folder. See [Storage and backups](/docs/storage/).

### Movies

```
Movies/
  Heat (1995)/
    Heat (1995) Bluray-1080p.mkv
  Mission- Impossible (1996)/
    Mission- Impossible (1996).mp4
```

The second movie came from a release whose name gave no quality, so the name has none.

### Series

```
Series/
  Dark (2017)/
    Season 01/
      Dark (2017) - S01E02 - Lies- Part 2 WEB-1080p.mkv
```

A file that holds the first two episodes would be `Dark (2017) - S01E01-E02 WEB-1080p.mkv`. In a library without season folders the episode above is `Dark (2017)/Dark (2017) - S01E02 - Lies- Part 2 WEB-1080p.mkv`.

- Season and episode numbers have at least two digits: `S01E02`.
- A file that holds several episodes is named by the first and the last episode, without an episode name.
- The release group is not in the file name. AlphaReign keeps it, with the full release name, in its database and shows it on the title page.

### Anime

An anime file is named like any episode, by the season and episode as TMDB counts them. The number counted from the first episode, which many anime releases use, is never in the file name. A batch that runs over two seasons fills `Season 01` and `Season 02`:

```
Anime/
  Frieren (2023)/
    Season 01/
      Frieren (2023) - S01E01 - <Episode name> WEB-1080p.mkv
```

See [Anime](/docs/anime/).

### Music

```
Music/
  Daft Punk/
    Discovery (2001)/
      01-daft_punk-one_more_time.flac
```

- Sound files keep their own names, because the track number and the title are in them.
- The year is the year of the album's first release.
- A download with tracks in several folders, one for each disc, keeps a folder for each disc.
- Pictures (`jpg`, `jpeg`, `png`, under 30 MB each) go with the album.
- When two files would get the same name, the first stays.

See [Music](/docs/music/).

### Characters in names

Names are made safe for every file system:

| In the title | In the name |
| --- | --- |
| `:` | `-` |
| `/` `\` `*` `?` `"` `<` `>` `\|` and control characters | a space |
| Several spaces in a row | one space |
| Dots and spaces at the start and the end | removed |

| Title | Folder |
| --- | --- |
| Mission: Impossible (1996) | `Mission- Impossible (1996)` |
| Face/Off (1997) | `Face Off (1997)` |
| What If...? | `What If` |

## Season folders and specials

**Season folders** is a switch on each series and anime library, on by default. It is in the new-library form, and afterwards under **Preferences** on the library row in **Settings, Libraries**.

- On: episodes go in `Season 01`, `Season 02` and so on, inside the folder of the series.
- Off: episodes go straight in the folder of the series.
- Files that are there already are not moved when you change it.

Specials are season 0 at TMDB, so they go in `Season 00` and are named `S00E01`. A request fetches specials only when **Specials too** is ticked on the title page. See [Requesting](/docs/requesting/).

## Which file is taken from a download

AlphaReign looks through the download up to four folders deep.

| Download for | What is taken |
| --- | --- |
| A movie or one episode | The largest video file |
| A season pack, several episodes, or an anime batch | Every video file of 15 MB or more that names its episode |
| An album | Every sound file |

Video files are `mkv`, `mp4`, `m4v`, `avi`, `mov`, `wmv`, `ts`, `m2ts`, `webm`, `mpg` and `mpeg`. Sound files are `flac`, `mp3`, `m4a`, `ogg`, `opus`, `wav`, `ape`, `wv`, `alac`, `aac` and `wma`.

From a pack, a file is taken for the episode the download was for, for episodes that wait for this pack, and for episodes that have no file. Episodes that are on disk already, that were watched and deleted, or that have a download of their own are left alone. A pack of one season brings no other season.

### Samples

A video with "sample" in its name is never taken. Nor is a video that is too small to be real: under 50 MB for a movie, under 15 MB for an episode. When the largest video in a download is such a file, the release fails: "The largest video in the download is N MB, which is a sample and not the real file." AlphaReign then takes the next release.

### Extras

Everything else in the download is left behind: `.nfo` files, proof pictures, trailers, featurettes and other extras. Only the main video is taken. What is left goes when the download folder is deleted. Pictures with an album are the one exception.

### Subtitle files in the download

Subtitle files that come with a download are always kept, whether [Subtitles](/docs/subtitles/) are set up or not. The endings are `srt`, `ass`, `ssa`, `vtt`, `sub`, `idx` and `smi`.

- They are looked for beside the video and in a folder named `Subs` or `Subtitles` beside it.
- A file is taken when its name starts with the name of the video. When the download holds one video only, every subtitle file is taken.
- Each is put beside the video under the video's new name. What stood between the name and the ending is kept as the language tag.

| In the download | In the library |
| --- | --- |
| `heat.1080p-grp.mkv` | `Heat (1995) Bluray-1080p.mkv` |
| `heat.1080p-grp.en.srt` | `Heat (1995) Bluray-1080p.en.srt` |
| `heat.1080p-grp.srt` | `Heat (1995) Bluray-1080p.srt` |
| `Subs/2_French.srt` | `Heat (1995) Bluray-1080p.2french.srt` |

When a video is deleted or replaced by a better one, the subtitle files that belong to it go too.

## Move, hard link or copy

There is no setting for this. It follows from how the file was downloaded.

| Download | What happens |
| --- | --- |
| Usenet | The file is moved into the library, and the download folder is deleted |
| Torrent | The download stays where it is and goes on seeding. The library gets a hard link: one file on disk under two names. When seeding ends, the download copy is deleted and the library file stays |

Both are instant and take no extra space when the downloads and the library are on the same file system. When they are not, the file is copied: written as a `.part` file first, then given its name. A torrent then takes its space twice while it seeds.

So keep downloads and libraries in the one media folder, on one disk. In Docker, mount one folder at `/media`, not one mount for downloads and another for libraries.

A file that is already at the target path is replaced.

On Linux and macOS a file that comes into a library is made readable by every user, whatever permissions its archive gave it, so that a Plex or Jellyfin that runs as another user can play it.

## Reading files with ffprobe

Each video that comes in is read with `ffprobe`, which is part of ffmpeg and must be installed where AlphaReign runs. The Docker image has it. AlphaReign keeps the container, the running time, the video codec, the width and height, the codec and channels of the first sound track, and the languages of all sound and subtitle tracks.

They are used to show what a file is, for the subtitle rules, and for conversion.

A file comes in without ffprobe too. The details are then missing, and Home shows the warning "ffprobe is not installed, so AlphaReign cannot read what is in a video file." Music files are not read.

## Converting videos with ffmpeg

A movie, series or anime library can convert each new video after it arrives, for players that cannot play every format. It is off by default, and needs `ffmpeg` installed.

1. Open **Settings, Libraries** and press **Show advanced**.
2. Press **Preferences** on the library.
3. Turn on **Convert new videos** and choose:

| Option | Choices | Default |
| --- | --- | --- |
| **Video** | **Keep as it is**, **H.264 (plays everywhere)**, **H.265 (smaller files)** | **Keep as it is** |
| **Largest picture** | **Keep as it is**, **4K**, **1080p**, **720p**, **480p**. Needs a video format: a picture cannot be resized and kept as it is | **Keep as it is** |
| **Quality** | **High (larger)**, **Medium**, **Small files** | **Medium** |
| **Sound** | **Keep as it is**, **AAC stereo**, **AC3 surround** | **Keep as it is** |
| **File type** | **MKV**, **MP4** | **MKV** |

How it works:

- Only videos that come in after you turned it on are converted. Videos that are in the library already stay as they are.
- The file is put in the library first, so it can be watched meanwhile. Conversion runs after each import and every 30 minutes, one file at a time, because it uses every processor core.
- Only what differs is changed. The video is converted when its codec is another one or the picture is higher than **Largest picture**. The sound is converted when the codec of the first sound track is another one. A picture is never made larger.
- Every sound track and the subtitle tracks are carried over. In an MP4, subtitles that are pictures cannot be kept, and the file is then converted without subtitles.
- When it is done the new file takes the place of the old one, and Plex and Jellyfin are told to scan.
- Hardware encoding is not used.

A conversion takes long and loses a little picture quality.

What the choices mean for ffmpeg:

| Choice | ffmpeg |
| --- | --- |
| H.264 | `libx264`, CRF 18 (high), 22 (medium), 26 (small), preset `medium` |
| H.265 | `libx265`, CRF 20 (high), 24 (medium), 28 (small), preset `medium` |
| AAC stereo | `aac`, 2 channels, 192 kbit/s |
| AC3 surround | `ac3`, 640 kbit/s |

When something goes wrong:

| Message | What it means |
| --- | --- |
| ffmpeg is not installed on this computer | The files wait and are tried at the next run. Home shows "A library converts its videos, but ffmpeg is not installed." |
| the file could not be read with ffprobe, so it was left as it is | Install ffprobe |
| it could not be converted and stays as it is | ffmpeg refused the file. It is not tried again |
| it is already as the library wants it | Nothing had to be done |

> **Note:** One conversion with ffmpeg has been run for real. The rest is covered by automated tests.

## File states

Every movie, episode and album has one state. The same badges are used on every page.

| Badge | Meaning |
| --- | --- |
| **Not on disk** | In the catalogue. Request it to download the file |
| **Searching** | Somebody asked for it. AlphaReign is searching for a release |
| **Downloading** | A release is downloading |
| **Ready** | The file is on disk and ready to watch |
| **Watched** | Watched by its requester. The file will be removed when the delete delay has passed |
| **Watched, file removed** | Watched, and the file was removed. Request it again to bring it back |
| **Unavailable** | No release could be found or fetched. AlphaReign keeps trying |

**Watched** and **Watched, file removed** only come about in just-in-time libraries. See [Just-in-time](/docs/just-in-time/) for how a file gets from **Ready** to removed.

The **Files** card on a title page lists each file with its path inside the library, its quality, size and release group, and when it was added. Files that were removed stay in the list, struck through.

## Files deleted outside AlphaReign

Once an hour AlphaReign checks that every file it knows is still on disk.

- An item whose files are all gone becomes **Watched, file removed**, with the note "The file was deleted outside AlphaReign". The history gets a line too.
- If an open request still asks for the item, it is searched for and downloaded again. In a library that keeps its files that means: a file you delete by hand comes back as long as the request is open. Cancel the request to prevent that.
- An album still counts as on disk while one track is left.

A safety rule stops a disk that is not connected from emptying the catalogue. A library is skipped, with nothing changed, when its folder is missing or empty, or when more than 10 files and more than half of its files are missing at once.

Do not rename or move files by hand inside a library. AlphaReign looks for each file under the path it knows, so a renamed file counts as gone. **Find files** on the library under **Settings, Libraries** looks through the folder for files AlphaReign does not know.

AlphaReign never deletes a path outside the folder of a library.
