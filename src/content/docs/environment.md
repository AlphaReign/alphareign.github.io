---
title: Environment variables
description: Every variable AlphaReign reads when it starts, with its kind, default and meaning.
---

AlphaReign reads these when it starts. A variable that is set goes before what is saved in the app, and the app then shows that setting as fixed. To see the list of the version you run:

```sh
alphareign --env-help
```

## How the names work

- The name of a setting's variable is `AR_`, then the setting's key in capitals with `_` for the dots: `jit.keep_ahead` is `AR_JIT_KEEP_AHEAD`.
- **Secrets from a file:** add `_FILE` to the name and give the path of a file that holds the value, as Docker secrets do. `AR_METADATA_TMDB_API_KEY_FILE=/run/secrets/tmdb_api_key`.
- **True or false** is written `true`, `1`, `yes` or `on`, and `false`, `0`, `no` or `off`.
- A value AlphaReign cannot use stops it from starting, with a message that names the variable.
- The same settings can be given in a file: see [Start-up and config file](/docs/configuration/).

## Start-up

These are read before the database opens. Each also has a command-line flag: see [Start-up and config file](/docs/configuration/).

| Variable | What it is |
| --- | --- |
| `AR_DATA_DIR` | The folder for the database, logs, backups and cache. Default `data` beside the program. |
| `AR_MEDIA_DIR` | One folder for the libraries and the downloads. Default `media` beside the program. |
| `AR_HOST` | The address to listen on. Default `0.0.0.0`. |
| `AR_CONFIG` | The file with start-up values. Default `alphareign.yaml` beside the program. |
| `AR_LOG_LEVEL` | `error`, `warn`, `info`, `debug` or `trace`. Default `info`. |
| `AR_ADMIN_USERNAME` | With the next one: the admin account, made at the first start when no account exists. |
| `AR_ADMIN_PASSWORD` | The admin's password, at least 10 characters. `AR_ADMIN_PASSWORD_FILE` names a file that holds it. |

## General

| Variable | Kind | Default | What it is |
| --- | --- | --- | --- |
| `AR_GENERAL_INSTANCE_NAME` | text | `AlphaReign` | **Instance name.** Shown in the browser title and in notifications. |
| `AR_STORAGE_MEDIA_DIR` | text |  | **Top folder for media.** One folder for everything: a folder for each library, and the downloads. Give its full path, such as /srv/media or D:\Media. Point Plex and Jellyfin at the library folders in it. Empty keeps everything in the folder media beside the AlphaReign program. Files already in another place are not moved. |
| `AR_PORT` | number | `8282` | **Port.** The port AlphaReign's page is on. A change applies when AlphaReign is started again; the address then ends with the new number. In Docker, leave this and change the port that is published. |
| `AR_GENERAL_API_KEY` | secret |  | **API key.** Lets scripts call the API with the X-Api-Key header. |
| `AR_GENERAL_ONBOARDING_DONE` | true or false | `false` | **First-run guide finished.** Turn this off to go through the first-run guide again. |

## Security

| Variable | Kind | Default | What it is |
| --- | --- | --- | --- |
| `AR_AUTH_SESSION_DAYS` | number | `30` | **Stay signed in (days).** How long a browser stays signed in without activity. |
| `AR_AUTH_MEDIA_SERVER_SIGN_IN` | true or false | `true` | **People may sign in with Plex or Jellyfin.** Anyone who has an account on one of your media servers can sign in to AlphaReign with it and gets a user account. Off: only accounts you make here can sign in. |

## Just-in-time

| Variable | Kind | Default | What it is |
| --- | --- | --- | --- |
| `AR_JIT_ENABLED` | true or false | `false` | **Enable just-in-time.** Off: every library keeps its files, like a classic setup. On: a library can be set to delete files after they are watched. |
| `AR_JIT_DELETE_DELAY_HOURS` | number | `24` | **Delete delay (hours).** How long a watched file stays on disk before it is deleted. |
| `AR_JIT_KEEP_AHEAD` | number | `3` | **Keep ahead (episodes).** How many unwatched episodes to keep on disk ahead of the requester. |

## Requests

| Variable | Kind | Default | What it is |
| --- | --- | --- | --- |
| `AR_REQUESTS_ACTIVE_TITLE_LIMIT` | number | `10` | **Active titles per user.** How many titles a user may have in progress at once in just-in-time libraries. |
| `AR_REQUESTS_NEED_APPROVAL` | true or false | `false` | **Requests wait for an admin.** A request by a household user starts only after an admin has allowed it on the Activity page. An admin's own requests start at once. |
| `AR_PROBLEMS_AUTO_REPLACE` | true or false | `false` | **Replace a file when a problem is reported.** When somebody reports a problem with the picture or the sound, the release is blocked and AlphaReign fetches another one at once. Off: an admin decides for each report. |

## Storage

| Variable | Kind | Default | What it is |
| --- | --- | --- | --- |
| `AR_STORAGE_BUDGET_GB` | number | `0` | **Most space the libraries may take (GB).** 0 is no limit. Over the limit, AlphaReign makes room in just-in-time libraries: first files that were watched, then files nobody asks for any more. Files in a keep library and files someone still waits to watch are never touched. |
| `AR_STORAGE_MIN_FREE_GB` | number | `20` | **Minimum free space (GB).** Below this, AlphaReign frees space or holds new downloads. |

## Torrents

| Variable | Kind | Default | What it is |
| --- | --- | --- | --- |
| `AR_TORRENTS_SEED_RATIO_PERCENT` | number | `100` | **Seed until this much is given back (percent).** After a torrent is in the library it goes on seeding until it has uploaded this share of its size. 100 gives back as much as was taken. |
| `AR_TORRENTS_SEED_HOURS` | number | `72` | **Seed for at most (hours).** Seeding also stops after this time, whatever was given back. The download copy is then deleted; the file in the library stays. 0 stops seeding at once. |
| `AR_TORRENTS_TRACKERS` | text |  | **Trackers added to every torrent.** Announce addresses, one on each line. AlphaReign adds them to every torrent it downloads, so more peers are found. |
| `AR_TORRENTS_LISTEN_PORT` | number | `6881` | **Port for incoming connections.** Other peers reach AlphaReign on this port, which makes seeding work well. Open it in your router, or leave that to the next switch. Changes apply after a restart. |
| `AR_TORRENTS_UPNP` | true or false | `true` | **Ask the router to open the port.** Uses UPnP. Turn it off when you open the port yourself or the router does not allow it. Changes apply after a restart. |
| `AR_TORRENTS_MAX_DOWNLOAD_KBPS` | number | `0` | **Fastest download (KB/s).** 0 is no limit. Changes apply after a restart. |
| `AR_TORRENTS_MAX_UPLOAD_KBPS` | number | `0` | **Fastest upload (KB/s).** 0 is no limit. Changes apply after a restart. |
| `AR_TORRENTS_STALL_MINUTES` | number | `30` | **Give up when nothing arrives for (minutes).** A torrent that finds no peers, or stops receiving, for this long is dropped and the next release is tried. |

## System

| Variable | Kind | Default | What it is |
| --- | --- | --- | --- |
| `AR_BACKUP_KEEP` | number | `4` | **Weekly backups to keep.** Once a week AlphaReign puts a copy of its database (catalogue, history, settings) in the backups folder of its data folder, and keeps this many. Media files are not part of it. 0 makes no backups. |
| `AR_JOBS_HISTORY_DAYS` | number | `7` | **Keep finished jobs (days).** Finished and failed background jobs older than this are removed. |

## Downloads

| Variable | Kind | Default | What it is |
| --- | --- | --- | --- |
| `AR_DOWNLOADS_PAUSED` | true or false | `false` | **Pause all downloads.** Downloads that are running stop where they are and go on when you turn this off. Nothing new starts while it is on. Searches and imports go on as usual. |
| `AR_USENET_MAX_KBPS` | number | `0` | **Fastest Usenet download (KB/s).** 0 is no limit. The limit for torrents is under Torrents. |
| `AR_USENET_SLOW_KBPS` | number | `0` | **Usenet speed in the slow hours (KB/s).** Another limit for part of the day, for when the line is needed for other things. 0 is off. |
| `AR_USENET_SLOW_FROM_HOUR` | number | `18` | **Slow hours start at (hour, 0 to 23).** By the clock of the machine AlphaReign runs on. |
| `AR_USENET_SLOW_TO_HOUR` | number | `23` | **Slow hours end at (hour, 0 to 23).** An end before the start runs through the night: from 22 to 6. |

## Music

| Variable | Kind | Default | What it is |
| --- | --- | --- | --- |
| `AR_MUSIC_ALBUM_KINDS` | text | `album, ep` | **Kinds of albums to list.** With commas between: album, ep, single, live, compilation, soundtrack, remix, demo. An album is listed when every kind it has is named here: "album, ep" lists studio albums and EPs, and adding live lists live albums too. Press Refresh on an artist to apply a change. |
| `AR_MUSIC_CHECK_COMPLETE` | true or false | `true` | **Refuse an album with tracks missing.** A download with fewer sound files than the shortest edition of the album at MusicBrainz is not taken, and AlphaReign looks for another release. An album in one file with a .cue sheet is taken as it is. |
| `AR_MUSIC_WRITE_TAGS` | true or false | `true` | **Write tags in new albums.** When an album comes in, AlphaReign writes the artist, the album name and the year in its sound files, as MusicBrainz has them. Track titles and numbers are left as they are. Files that were there before are not changed. |

## Quality

| Variable | Kind | Default | What it is |
| --- | --- | --- | --- |
| `AR_MOVIES_SEARCH_AFTER_DAYS` | number | `0` | **Days after a movie comes out before it is searched for.** A requested movie is not searched for before the day it comes out. Add days here to wait for a good copy: a movie is often in cinemas for some weeks first. 0 starts on the day itself. |
| `AR_RELEASES_LANGUAGES` | text | `en` | **Languages of releases.** Language codes with commas between, such as en, de. A release whose name says it is in another language, such as FRENCH or GERMAN, is taken only when that is the language the title was made in or one of these. Write any to take every language. |
| `AR_RELEASES_MAX_MOVIE_GB` | number | `0` | **Largest movie (GB).** A movie release larger than this is not taken. 0 is no limit. |
| `AR_RELEASES_MAX_EPISODE_GB` | number | `0` | **Largest episode (GB).** A release of one episode larger than this is not taken. A season pack is not held to it. 0 is no limit. |

## Torrent sites

| Variable | Kind | Default | What it is |
| --- | --- | --- | --- |
| `AR_INDEXERS_POLL_FEEDS` | true or false | `true` | **Watch the indexers for new releases.** Every 15 minutes AlphaReign reads the newest releases of each indexer and takes what is wanted. It costs each indexer one call. Off: a wanted title is only searched for by name, at longer and longer waits. |
| `AR_NETWORK_PROXY_URL` | text |  | **Proxy for the web.** An address such as http://proxy.lan:3128 or socks5://127.0.0.1:1080. AlphaReign then reaches indexers, torrent sites, TMDB and every other website through it. Machines in your own network, such as Plex, are reached directly, and Usenet servers do not use it. Start AlphaReign again after a change. |
| `AR_INDEXERS_FLARESOLVERR_URL` | text |  | **FlareSolverr address.** Some torrent sites put a browser check in front of their pages. FlareSolverr is a separate program that passes the check; when you run one, give its address here, for example http://localhost:8191. Empty means none. |

## AniDB

| Variable | Kind | Default | What it is |
| --- | --- | --- | --- |
| `AR_ANIDB_ENABLED` | true or false | `false` | **Ask AniDB about anime files.** AlphaReign works out a file's ED2K hash and asks AniDB which anime, episode and release group it is. Only files in anime libraries are asked about, one every few seconds. |
| `AR_ANIDB_USERNAME` | text |  | **AniDB user name.** Your account at anidb.net. |
| `AR_ANIDB_PASSWORD` | secret |  | **AniDB password.** Kept in AlphaReign's database and sent only to AniDB. |
| `AR_ANIDB_UDP_API_KEY` | secret |  | **UDP API key.** From your AniDB profile settings. With it the session is encrypted and the password is not sent in the clear. |
| `AR_ANIDB_CLIENT` | text | `alphareignserver` | **Client name.** The name of the UDP client AlphaReign is known by at AniDB. Change it only when you registered a client of your own at AniDB under Software, Add new project. AniDB refuses a client it does not know. |
| `AR_ANIDB_CLIENT_VERSION` | number | `1` | **Client version.** The version you gave the client at AniDB. |
| `AR_ANIDB_MYLIST` | true or false | `false` | **Add files to my AniDB MyList.** Each anime file AniDB knows is put in your MyList as being on disk. |

## Subtitles

| Variable | Kind | Default | What it is |
| --- | --- | --- | --- |
| `AR_SUBTITLES_ENABLED` | true or false | `false` | **Look for subtitles.** After a file arrives AlphaReign looks for subtitles at OpenSubtitles.com and puts them beside the video. Subtitle files that come with a download are always kept. |
| `AR_SUBTITLES_LANGUAGES` | text | `en` | **Languages.** Language codes with commas between, such as en, nl. A region is written like pt-br or zh-tw. A language the video already has a subtitle for is not fetched again. |
| `AR_SUBTITLES_COUNT_EMBEDDED` | true or false | `true` | **Subtitles inside the video count.** A subtitle track inside the video file counts as having that language, so no file is fetched for it. Off: a subtitle file is fetched all the same. |
| `AR_SUBTITLES_SKIP_SPOKEN` | true or false | `false` | **No subtitle for the language that is spoken.** A video whose sound is in one of your languages gets no subtitle file in that language. |
| `AR_SUBTITLES_EXACT_ONLY` | true or false | `false` | **Only subtitles made for the same release.** A subtitle is taken only when it was made for this very file or for the same release, so it is in step with the picture. Off: when none such is there, the one most people took is used. |
| `AR_SUBTITLES_HEARING_IMPAIRED` | text | `avoid` | **Subtitles that also describe sounds.** Subtitles for people who hear badly describe sounds as well as speech. Write avoid to take them only when there is no other, prefer to take them first, or only to take no others. |
| `AR_SUBTITLES_RETRY_DAYS` | number | `14` | **Keep looking for (days).** Subtitles for a new release are often not there yet. AlphaReign looks again every six hours for this many days, then stops. |
| `AR_SUBTITLES_OPENSUBTITLES_API_KEY` | secret |  | **OpenSubtitles API key.** From opensubtitles.com, your profile, API consumers. |
| `AR_SUBTITLES_OPENSUBTITLES_USERNAME` | text |  | **OpenSubtitles user name.** With an account more downloads a day are allowed. |
| `AR_SUBTITLES_OPENSUBTITLES_PASSWORD` | secret |  | **OpenSubtitles password.** Kept in AlphaReign's database and sent only to OpenSubtitles. |

## Metadata

| Variable | Kind | Default | What it is |
| --- | --- | --- | --- |
| `AR_METADATA_TMDB_API_KEY` | secret |  | **TMDB API key.** Your key from themoviedb.org (the v3 key or the v4 read access token). Needed to search and add movies. |
| `AR_METADATA_LANGUAGE` | text | `en-US` | **Metadata language.** Language for titles and overviews, as a code such as en-US. |
| `AR_METADATA_REGION` | text | `US` | **Country.** Your country as a two-letter code such as US or NL. It decides which streaming services a title page lists. |
