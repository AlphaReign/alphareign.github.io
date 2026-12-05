---
title: Troubleshooting
description: What each health warning means, why a release was not taken, stuck items, deletion, permissions, restore and logs.
---

Start with three places in the app. They answer most questions.

- **Home**, as an admin: the health warnings at the top say what is wrong with the set-up.
- **The title page**: each movie and episode shows its state, and in red the reason when something is wrong.
- **Activity**: **Now** shows what is downloading and why a download waits, **Missing** lists what has no file yet, **History** says what was done and when.

If that does not settle it, read the log. See "Logs" at the foot of this page.

## Health warnings on Home

Home shows a coloured line for each problem, to admins only: red for an error, amber for a warning. They are checked again every five minutes. Where the fix is a setting, the line links to the right tab.

| Message | What it means | Fix |
| --- | --- | --- |
| No TMDB key is set, so movies and series cannot be searched for. | Titles, episodes and posters come from TMDB, which needs a free key | Add the key under **Settings, General**, card **Metadata** |
| There is no library yet, so nothing can be requested. | Every title lives in a library | Add one under **Settings, Libraries**. See [Libraries](/docs/libraries/) |
| No indexer is in use, so AlphaReign cannot find releases. | No indexer is saved, or all are switched off | Add an indexer or a torrent site under **Settings, Connections**. See [Indexers](/docs/indexers/) |
| These indexers answer with errors and are paused for now | An indexer that fails is left out for a while: 1 minute after the first failure, then longer, up to 24 hours | Read the error on the indexer's row. To try at once, turn the indexer off and on |
| There are Usenet indexers but no Usenet server, so their releases cannot be downloaded. | A Newznab indexer finds releases, but nothing can fetch them | Add a Usenet server under **Settings, Connections**. See [Usenet](/docs/usenet/) |
| No program to unpack archives is installed (7-Zip or unrar). Most Usenet downloads need one. | AlphaReign found none of `unrar`, `7zz`, `7z`, `7za`, `bsdtar` | Install 7-Zip where AlphaReign runs. The Docker image has it |
| ffprobe is not installed, so AlphaReign cannot read what is in a video file. | Files still come in, but without their details: tracks, codec, size of the picture | Install ffmpeg, which brings ffprobe |
| A library converts its videos, but ffmpeg is not installed. | Videos wait to be converted | Install ffmpeg, or turn off **Convert new videos** for the library |
| AlphaReign cannot write in the media folder | AlphaReign tried to write a small test file and could not. The reason is in the message | Check the folder and its permissions. See "Permission problems in Docker" below |
| Only N GB are free in the media folder, less than the N GB that must stay free. Downloads wait. | Free space is under **Minimum free space (GB)** | Free some space, or lower the number under **Settings, Storage** with **Show advanced** on. See [Storage and backups](/docs/storage/) |
| The media server could not be reached | The last call to Plex or Jellyfin failed: a scan or reading what was watched. The error is in the message | Check its address and that it is running. The warning goes after the next call that works |
| Just-in-time is on but no media server is connected, so AlphaReign cannot know what was watched. | Nothing tells AlphaReign what was watched, so nothing is deleted and no next episodes are fetched | Connect Plex or Jellyfin, or mark things as watched by hand on the title pages |
| All downloads are paused. | **Pause all downloads** is on | Press **Resume downloads** on the **Activity** page |

The programs must be beside the AlphaReign program or on the `PATH` of the account it runs as. There is no warning for torrent ports, AniDB, OpenSubtitles or a new version.

## Why was this release not taken

AlphaReign keeps every release it finds for an item, with its verdict. An admin can read them:

1. Open the title page.
2. For a movie, go to the card **Manage the file**. For an episode, press the list icon on its row.
3. Press **Search and let me choose**.

The list shows the releases, best first. A release that the rules do not allow shows "Not taken" with the reason. You can still take it by hand with **Download**.

| Reason | What it means | What you can do |
| --- | --- | --- |
| The release name could not be read, The release name names no season or episode | AlphaReign cannot tell what the release is | Take it by hand if you know it is right |
| The name … is a different title, a different series | The name read from the release is not a name of this title | For anime, set up AniDB so more names are known. See [Anime](/docs/anime/) |
| The year does not match | The year in the name differs by more than one | |
| It is season N, not season N. It is not episode N | Another episode. For anime, the numbering may differ | See **Search by absolute number** in [Anime](/docs/anime/) |
| It has burned-in subtitles, It is a 3D release | Never taken by itself | Take it by hand |
| … is not in the quality profile | The quality of the release is not one the library allows | Change the library's quality under **Settings, Libraries**. See [Quality](/docs/quality/) |
| At N MB it is too small to be the movie, the episode, the album | Under 50 MB, 15 MB or 5 MB: a sample or a fake | |
| It is in French, which is not the title's language or one you take | The release is a dub in a language you did not ask for | Add the language code to **Languages of releases** under **Settings, Quality**, or pick the release by hand |
| It is N GB and the limit is N GB | Over **Largest movie (GB)** or **Largest episode (GB)** | Raise the limit under **Settings, Quality** or in the library's settings |
| It does not have …, which is required | An entry in **Must have** is missing | Change the list in the library's **Preferences** or on the title page |
| It has …, which is not wanted | An entry in **Must not have** matches | The same |
| Its custom format score is below the profile's minimum | The profile sets a lowest score | Change the profile |
| The indexer says it needs a password | The archive is protected | |
| It has no seeders. It has N seeders and this indexer needs N | A torrent nobody seeds, or fewer than **Fewest seeders** | Lower the number in the indexer's **Limits** |
| It is on the blocklist after an earlier failure | It failed before, or was removed by hand | **Activity**, **Downloads**, **Blocklist**: press **Allow again** |
| It failed to download | With the reason | Take another release |

A release that is allowed can still lose to a better one. The order is: the preferred lists first, then quality, then the indexer, and a Usenet release before a torrent. A season pack that was not asked for goes last. See [Quality](/docs/quality/).

To see how AlphaReign reads a name, use **Try a release name** under **Settings, Quality** with **Show advanced** on.

## Items stuck on Searching or Unavailable

**Searching** means a search is due or running. **Unavailable** means the last search found nothing that is allowed. AlphaReign keeps trying by itself.

The reason is under the item on the title page, and under **Activity**, **Missing**:

| Reason | What to check |
| --- | --- |
| No indexer is set up or all are backing off after errors. | **Settings, Connections**: is there an indexer, is it switched on, does its row show an error |
| The indexers have no release for this title yet. | The title may be too new or too rare. Add more indexers. Check the indexer with its **Test** button |
| N releases were found, but none is allowed. Open the title to see why. | Read the reasons as in the section above |
| The last download failed; trying the next release. | Nothing to do. The next release is taken |
| The release it waited for did not arrive. | A season pack it waited for failed. The episode looks for its own release |

How the retries go:

- After a search that found nothing, AlphaReign searches again after 15 minutes, then 1 hour, then 6 hours, then every 24 hours, without end.
- Every 15 minutes it also reads the newest releases of each indexer and takes what is wanted. That is the setting **Watch the indexers for new releases**, on by default.
- To search at once: **Activity**, **Missing**, **Search again now** on the row, or **Search again for all**. On a title page: **Search missing**, or **Search and take the best** for one item.

Other causes:

- **A movie that is not out yet** is not searched for before its release day. The title page says: "It comes out on … ; AlphaReign starts looking for it then." **Days to wait after a movie comes out** adds days to that.
- **An episode that has not aired** is not searched for. An episode with no air date counts as not aired.
- **The request waits for an admin.** Nothing is searched for until it is allowed. See [Users and sign-in](/docs/users/).
- **A just-in-time series** fetches only the next episodes the requester has not watched, not the whole series. The other episodes stay **Not on disk** on purpose. See [Just-in-time](/docs/just-in-time/).
- **The indexer has used its searches for the day.** With a limit set, the row shows how many were used in the last 24 hours. The indexer is left out until some are free.
- **A library searches only some indexers.** Check **Search only these indexers** in the library's **Preferences**.

## Downloads that wait

Open **Activity**, **Now**. A waiting download shows "Waiting" with the reason when it has one.

| What you see | Why | Fix |
| --- | --- | --- |
| Paused, and a warning on Home | **Pause all downloads** is on | **Resume downloads** on **Activity** |
| Waiting for its turn | One Usenet download fetches at a time, with every connection. Up to four torrents run at once | Wait, or press the double arrow on a waiting download to make it the next one |
| not enough disk space: N GB are needed and M GB are free | A Usenet download needs twice its size plus the minimum free space | Free space, or lower **Minimum free space (GB)**. It is tried again every 10 minutes |
| no Usenet server could be reached | No server answered | Check the server with **Test** under **Settings, Connections**. It is tried again every 10 minutes |
| It comes with a release that is already downloading for another episode. | The episode waits for a season pack that is on its way | Nothing |
| A torrent at 0 percent for a long time | No peer answers | After **Give up when nothing arrives for (minutes)**, 30 by default, it is dropped and the next release is taken |

A torrent without enough disk space does not wait: it fails, and the next release is tried.

A download that fails is not tried again as the same release. The release goes on the blocklist with the reason, and the next best one is taken. The reason is in **Activity**, **Downloads** and in the history. Common reasons:

| Reason | What it means |
| --- | --- |
| the release is incomplete | Too many parts are gone from the Usenet servers to repair it. A backup server from another provider can help. See [Usenet](/docs/usenet/) |
| the archive needs a password and the release does not give one | A protected archive. It is stopped early |
| the archive holds a program and no video: it is a fake | Stopped early |
| no program to unpack archives is installed | Install 7-Zip |
| The download has no video file. The largest video is a sample | The release did not hold what its name said |
| nothing arrived for N minutes; nobody seems to seed it | A dead torrent |
| no Usenet server is set up | Add one |

## Nothing is deleted after watching

Go down this list. The file is removed only when every point holds.

1. **Just-in-time is on.** **Settings, Storage**, card **Just-in-time**, **Enable just-in-time**. The setting is off unless the first-run guide turned it on.
2. **The library is just-in-time.** **Settings, Libraries**: the drop-down **Files** on the library reads **Just-in-time**. Music libraries always keep their files.
3. **The title is not set to keep.** The title page shows a badge **Just-in-time** or **Keep**. Titles that came from Sonarr, Radarr or Shoko into a just-in-time library are set to **Keep files**. An admin changes it under **Settings for this title**, **Files**.
4. **A media server is connected and tied.** Under **Settings, Connections**, the server needs your account and at least one library linked. Until then AlphaReign reads nothing from it, and the row says so.
5. **The server library shows the same title.** What was played is matched by the ids of the title (TMDB, TVDB, IMDb), never by its name. A title that Plex or Jellyfin matched wrongly is not recognised.
6. **The requester watched it.** A file is removed after its requester has watched it: the person with the oldest open request for it. When someone else watches it, nothing is removed. The title page says who requested it.
7. **The requester's account is linked.** Each person links their Plex or Jellyfin account under **My settings**, or signs in with it. Without a link their viewing is not seen. See [Users and sign-in](/docs/users/).
8. **The file has a requester at all.** A file that was found in a folder or imported from Plex or Jellyfin, and that nobody requested, is never removed. Nor is a file whose request was cancelled, unless room must be made.
9. **The server marked it as played.** AlphaReign goes by the played mark of the server. A video that is half watched has none. Press **Check what was watched now** under **Settings, Connections** to read the marks at once. The state on the title page becomes **Watched**.
10. **The delete delay has passed.** **Delete delay (hours)** is 24 by default, counted from the moment the server says it was played. Files whose delay has passed are removed within five minutes.
11. **The season is finished**, when the library works **A season at a time**. A watched episode then stays until every episode of its season is watched.
12. **The file could be deleted.** If not, the item shows "Could not delete the file" with the error. That is a permission problem as a rule.

A file that holds two episodes stays until both are done.

You can also mark an item as watched by hand with the eye icon on the title page. That counts exactly like a mark from Plex or Jellyfin.

## Plex or Jellyfin does not see the files

1. **The server reads the library folder.** The Plex or Jellyfin library must point at the same folder on disk as the AlphaReign library, for example `/srv/media/Movies`. **Settings, Libraries** shows the folder of each library. Do not add the `downloads` folder.
2. **In Docker, both containers mount the same folder.** The paths inside the containers may differ. What counts is that it is the same folder on the host.
3. **The server may read the files.** The account Plex or Jellyfin runs as needs to read the files AlphaReign writes. See the next section.
4. **The libraries are tied.** AlphaReign tells a server to scan only for libraries that are tied under **Settings, Connections**. For Plex it scans that one library. For Jellyfin it starts a scan of all libraries.
5. **The scan was asked for.** When the call fails, Home shows "The media server could not be reached". Fix that, then start a scan in Plex or Jellyfin yourself once.
6. **The server matched the title.** AlphaReign names files so that both servers recognise them. If a title shows up wrong in the server, fix the match there.

**Play on Plex** and **Play on Jellyfin** on a title page show up only after the server has scanned the new file. AlphaReign checks again every five minutes. The Jellyfin link uses the address saved for the server, so that address must work from your browser.

See [Media servers](/docs/media-servers/).

## Permission problems in Docker

Signs: Home shows "AlphaReign cannot write in the media folder", AlphaReign does not start because it cannot make its folders, imports fail, or files cannot be deleted.

The container runs as one user, and the two host folders must belong to that user.

```bash
mkdir -p ~/alphareign/data ~/alphareign/media
docker run -d --name alphareign \
  --user "$(id -u):$(id -g)" \
  -p 8282:8282 -p 6881:6881 -p 6881:6881/udp \
  -v ~/alphareign/data:/data \
  -v ~/alphareign/media:/media \
  alphareign
```

- `--user "$(id -u):$(id -g)"` runs AlphaReign as you. With Compose it is the line `user: "1000:1000"` with your own numbers from `id -u` and `id -g`.
- Without `--user`, the image runs as a user with the id 1000. Folders that belong to another user then cannot be written.
- Make the two folders before the first start. If Docker makes them, they belong to root.
- To hand existing folders to your user: `sudo chown -R "$(id -u):$(id -g)" ~/alphareign/data ~/alphareign/media`.
- If your media folder belongs to another user, for example the one Plex runs as, give that user's numbers to `--user`, or put both in one group that may write.

Mount one folder at `/media` that holds both the libraries and `downloads`. With two mounts, every finished download is copied in place of moved. See [Folders and file names](/docs/files/).

## The port is in use

AlphaReign stops at start with "cannot listen on" and the address when another program has the port.

- Find what uses port 8282, or give AlphaReign another port: `--port 9000`, `AR_PORT=9000`, or **Port** under **Settings, General**, which applies after a restart.
- In Docker, leave the port inside the container and change the published one: `-p 9000:8282`.
- The other program is often an AlphaReign that is still running. See the next section.

Torrents use port 6881 for incoming connections. Change it with **Port for incoming connections** under **Settings, Downloads**, with **Show advanced** on.

## Two AlphaReign programs on one data folder

One data folder can be used by one AlphaReign at a time. A lock file, `alphareign.lock` in the data folder, guards that.

| Message | What it means |
| --- | --- |
| another AlphaReign uses this data folder; waiting for it to stop | The new one waits for up to 60 seconds, so a restart can overlap the old one stopping |
| another AlphaReign is running with the data folder … Stop it first. | After 60 seconds the old one still ran. The new one gave up |
| the data folder cannot be locked; make sure only one AlphaReign uses it | The disk has no file locks, as some network shares. AlphaReign starts anyway. Two programs would damage each other's work |

What to do: stop the other one. Look for a second container, a service that starts AlphaReign again, or a terminal where it still runs. The lock file itself can stay. It is not a sign that AlphaReign runs, and you need not delete it.

AlphaReign takes up to 30 seconds to stop, because it lets running jobs finish. Downloads that were cut off go on at the next start.

## AlphaReign does not start

The reason is the last line it prints.

| Message | Fix |
| --- | --- |
| invalid value for setting, with the name of a variable | A value given as `AR_…` cannot be used. Correct it. See [Environment](/docs/environment/) |
| the file is not valid, about `alphareign.yaml` | A key in the file is unknown or has a wrong value. A typing error in a key stops the start. See [Configuration](/docs/configuration/) |
| there is no setting named … | A key under `settings:` in the file is wrong. `alphareign --env-help` lists them |
| AR_ADMIN_USERNAME is set, so AR_ADMIN_PASSWORD or AR_ADMIN_PASSWORD_FILE must be set too. | Give both, or neither |
| the database is at schema version N, but this build only knows version M; use a newer AlphaReign | The database was changed by a newer version. Use that version, or go back with the `.bak` copy. See [Storage and backups](/docs/storage/) |
| cannot listen on … | The port is in use. See above |

## A lost password

An admin sets a new password for anyone under **Settings, Users**, **Change**. When no admin can sign in, stop AlphaReign and start it once with the user name:

```bash
alphareign --reset-password admin
```

It prints a new password and stops. Sign in with it and change it under **My settings**. With a name that does not exist it lists the names there are. The Docker form is in [Users and sign-in](/docs/users/).

## Restoring a backup

Stop AlphaReign and start it once with the backup file:

```bash
alphareign --restore /path/to/data/backups/alphareign-2026-11-27-090052.db
```

| Message | What it means |
| --- | --- |
| … is not a database of AlphaReign. | The file is not a backup |
| AlphaReign is running with this data folder. Stop it first, then restore. | Stop it |
| The database of now is kept as … | Your current database is saved as `alphareign.db.before-restore` |
| Restored … Start AlphaReign again. | Done |

The steps, the Docker form and what a restore does not bring back are in [Storage and backups](/docs/storage/).

## Logs

AlphaReign writes its log to the terminal and to a file, with the same content.

| Where | How to read it |
| --- | --- |
| The log files | `logs/` in the data folder, one file a day named `alphareign.YYYY-MM-DD.log`. The newest 14 are kept |
| Docker | `docker logs alphareign`, or `docker logs -f alphareign` to follow it. The files are in `data/logs` on the host as well |

### Raise the log level

The level is `info` by default. The levels are `error`, `warn`, `info`, `debug` and `trace`. It is set at start, not in the app, so AlphaReign must be started again.

| How you run it | Set |
| --- | --- |
| From a terminal | `alphareign --log-level debug` |
| With a variable, as in Docker | `AR_LOG_LEVEL=debug` |
| With `alphareign.yaml` | `log_level: debug` |

A value that is not a level counts as `info`, without an error. Go back to `info` when you are done: `debug` and `trace` write a lot.

### Other places to look

- **Activity**, **History**: the last 200 things AlphaReign did.
- **Activity**, **Jobs**, with **Show advanced** on: the last 100 background jobs with their errors, and when each repeating job runs next.
- **Home**, card **System**: the version, the build, the free space, and the size and version of the database.

## Report a bug

Report bugs at https://github.com/AlphaReign/AlphaReign/issues. A good report has:

1. The version and the build, from the card **System** on Home.
2. How you run AlphaReign: Docker or a program file, and the operating system.
3. What you did, what you expected and what happened.
4. The lines of the log from that moment, best at the level `debug`.
5. For a release that was read wrongly: the full release name.

Read the log before you post it and take out what is private: names of your titles if you mind, host names, and anything that looks like a key or a token. AlphaReign tries to keep the addresses of indexers, which hold the API key, out of its error messages, but check all the same. Never post your database or a backup: it holds your keys and tokens.
