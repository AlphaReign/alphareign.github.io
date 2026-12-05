---
title: API
description: The HTTP API under /api/v1, with authentication, examples, every route, live events and the calendar feed.
---

Everything the web interface does goes through an HTTP API, and you can call the same API from a script. It speaks JSON.

> **Note:** The API is not stable yet. The path says `v1`, but there is no promise that a route or a field stays as it is from one version of AlphaReign to the next. The API is made for AlphaReign's own pages first. Check your scripts after an update. This page lists the routes and what they are for. It does not give every field of every body: the surest way to see them is the network tab of your browser while you do the same thing in the app.

## Base path

Every route is under `/api/v1` on the address of your AlphaReign, for example `http://localhost:8282/api/v1/titles`. The paths in the tables below leave `/api/v1` out.

- Bodies and answers are JSON. Send `Content-Type: application/json` with a body.
- An unknown path under `/api/` answers 404 "There is no such API endpoint." Any other path serves the web interface.
- AlphaReign itself serves plain HTTP. For HTTPS, put a reverse proxy in front of it. It must be at the root of a host name: there is no setting for a path prefix.

## Authentication

There are two ways to say who you are.

### The API key

Send the key in the header `X-Api-Key`. Make the key under **Settings, General** with **Show advanced** on: press **Create key** at **API key**. It is shown once. See [Users and sign-in](/docs/users/).

- A call with a valid key acts as an admin: the first admin account that is in use.
- No key is set at first. Until you make one, every call with the header is refused.
- A wrong key is refused with 401, also when a valid cookie is sent with it.
- The key can only be generated. It cannot be set to a value of your own through the API. Given at start as `AR_GENERAL_API_KEY` it is fixed.

### The session cookie

`POST /auth/login` with a user name and a password sets the cookie `alphareign_session`. It is `HttpOnly` and `SameSite=Strict`, and lasts for the number of days of **Stay signed in (days)**, 30 by default. A call with the cookie acts as that person, with their role.

```bash
curl -c cookies.txt -H 'Content-Type: application/json' \
  -d '{"username": "admin", "password": "your password"}' \
  http://localhost:8282/api/v1/auth/login

curl -b cookies.txt http://localhost:8282/api/v1/auth/me
```

A wrong sign-in is answered after a short wait. There is no lock-out.

## Examples

The examples take the address and the key from two variables:

```bash
AR=http://localhost:8282/api/v1
KEY=the-key-you-copied
```

Is AlphaReign up? This needs no key:

```bash
curl $AR/health
```

```json
{"status": "ok"}
```

The health warnings that Home shows:

```bash
curl -H "X-Api-Key: $KEY" $AR/system/health
```

```json
{"problems": [{"level": "warning", "message": "Only 12 GB are free in the media folder, less than the 20 GB that must stay free. Downloads wait.", "fix": "Free some space or lower the reserve.", "settingsTab": "storage"}]}
```

List the titles in the catalogue. The answer is `{"titles": [...]}`:

```bash
curl -H "X-Api-Key: $KEY" $AR/titles
```

Request a movie by its TMDB id. It is added to the catalogue first when it is not there. `kind` is `movie` (the default) or `series`:

```bash
curl -H "X-Api-Key: $KEY" -H 'Content-Type: application/json' \
  -d '{"tmdbId": 949, "kind": "movie"}' \
  $AR/requests
```

Request a series that is in the catalogue already, only seasons 1 and 2:

```bash
curl -H "X-Api-Key: $KEY" -H 'Content-Type: application/json' \
  -d '{"titleId": 12, "scope": {"seasons": [1, 2], "onlyNew": false, "specials": false}}' \
  $AR/requests
```

The fields of a new request:

| Field | What it is |
| --- | --- |
| `titleId` | A title in the catalogue |
| `tmdbId`, `kind` | Or a movie or series at TMDB |
| `libraryId` | Optional: the library for a new title. Without it the default library of the kind is used |
| `itemIds` | For an artist: the albums that are asked for |
| `scope` | For a series: `seasons` (a list, or leave it out for every season), `onlyNew` (only episodes that air from today), `specials` |

A request made with the API key is a request of the first admin.

The last 100 downloads with their progress. The answer is `{"downloads": [...]}`:

```bash
curl -H "X-Api-Key: $KEY" $AR/downloads
```

Pause every download for an hour, then go on by itself:

```bash
curl -H "X-Api-Key: $KEY" -H 'Content-Type: application/json' \
  -d '{"paused": true, "minutes": 60}' \
  $AR/downloads/pause
```

## Errors

Every error has the same shape:

```json
{"error": {"code": "forbidden", "message": "Only an admin can do this."}}
```

| Status | Code | When |
| --- | --- | --- |
| 400 | `bad_request` | Something in the call is wrong. The message says what |
| 401 | `unauthorized` | No sign-in, or a wrong key: "Sign in to continue." |
| 401 | `bad_credentials` | "The user name or password is wrong." |
| 403 | `forbidden` | "Only an admin can do this." |
| 403 | `no_access`, `disabled` | A sign-in with a media server account was refused |
| 404 | `not_found` | The thing was not found |
| 409 | `conflict` | It cannot be done now, for example because of the state of an item |
| 409 | `limit_reached` | The limit of titles in progress is reached |
| 409 | `not_configured` | Something is not set up, for example the TMDB key |
| 429 | `too_many_tries` | Too many wrong sign-ins: "Try again in N seconds." |
| 502 | `upstream` | Another service failed: TMDB, an indexer, a media server |
| 500 | `internal` | "Something went wrong on the server." |

## Secrets in answers

Settings that are secrets come back as `********`. Tokens of media servers, keys of indexers and import sources, and passwords of Usenet servers are never returned. Of a notification address only the host is returned.

## Routes

"Who" is **None** for no sign-in, **U** for any signed-in user, **A** for an admin. Parts in `{}` are ids or names.

### System and settings

| Method and path | Who | Purpose |
| --- | --- | --- |
| GET `/health` | None | Is it up: `{"status": "ok"}` |
| GET `/setup` | None | `needsSetup`, `instanceName`, `version` |
| POST `/setup` | None | Make the first admin (`username`, `password`). Only while there is no account |
| POST `/auth/login` | None | Sign in (`username`, `password`). After five wrong tries for one name from one address it answers 429 for a while, longer each time |
| POST `/auth/logout` | None | Sign out |
| GET `/auth/me` | U | Who am I |
| GET, PUT `/auth/preferences` | U | Own look: `light`, `dark` or `system`, and the colour |
| PUT `/auth/password` | U | Change own password (`current`, `new`) |
| GET `/system/status` | U | Version, commit, uptime, the two folders, database size and version, free and total disk, operating system |
| GET `/system/health` | A | The health warnings |
| GET, POST `/system/backups` | A | List the backups / write one now |
| GET `/system/backups/{name}` | A | Download one backup |
| GET `/system/folders?path=` | A | Folder names on the server's disk, for the folder picker |
| POST `/subtitles/test` | A | Check the saved OpenSubtitles key and sign-in |
| POST `/tmdb/test` | A | Ask TMDB whether it takes a key: `{"key": …}`, or the saved key when it is empty |
| POST `/anidb/test` | A | Sign in to AniDB with the saved settings |
| GET `/settings` | A | Every setting with its value, secrets masked |
| PUT `/settings/{key}` | A | Change one setting: `{"value": …}` |
| POST `/settings/api-key` | A | Make a new API key, shown once in the answer |
| GET `/jobs` | A | The last 100 background jobs and the schedules |
| GET `/events` | U | Live events |

A setting that was given at start, as a variable or in `alphareign.yaml`, cannot be changed through the API. See [Configuration](/docs/configuration/) for the keys.

### Users and linked accounts

| Method and path | Who | Purpose |
| --- | --- | --- |
| GET, POST `/users` | A | List users / make one (`username`, `password`, `role`: `admin` or `user`) |
| PUT `/users/{id}` | A | Change the role, switch off (`disabled`), set a password, set the person's own limit (`titleLimit`) |
| DELETE `/users/{id}` | A | Remove a user. Their open requests are cancelled |
| GET `/auth/providers` | None | The media servers a person can sign in with: id, kind and name |
| POST `/auth/jellyfin` | None | Sign in with a Jellyfin account (`serverId`, `username`, `password`) |
| POST `/auth/plex` | None | Start a sign-in with a Plex account. Answers a ticket and the address to open |
| GET `/auth/plex/{ticket}` | None | Finish it: `{"approved": false}` until the person approved |
| GET `/auth/links` | U | Own linked media server accounts |
| POST `/auth/links/jellyfin` | U | Link an own Jellyfin account |
| POST `/auth/links/plex/{ticket}` | U | Link an own Plex account, after `POST /auth/plex` |
| DELETE `/auth/links/{server}` | U | Remove the link |

### Catalogue, libraries and quality

| Method and path | Who | Purpose |
| --- | --- | --- |
| GET `/search` | U | Search TMDB, or artists at MusicBrainz. Without words: trending, popular, upcoming, by genre, or recommendations |
| GET `/anidb/search?q=` | U | Anime at AniDB whose names hold the words, at most twelve, each with `aid`, `name`, `english` and `titleId` when it is in the catalogue |
| POST `/anidb/{aid}/add` | U | Add an anime found at AniDB, in the background: `{"request": true}` also asks for it; without it an admin only adds. `libraryId` names the anime library. Answers `jobId` |
| GET `/genres` | U | The genres to narrow a list |
| GET `/discover/{kind}/{tmdb_id}` | U | The page of a movie or series that need not be in the catalogue |
| GET `/people/{id}` | U | A person and what they are known for |
| GET `/collections/{id}` | U | A movie collection |
| POST `/collections/{id}/request` | U | Request every movie of a collection that is not there or asked for |
| GET `/titles` | U | The titles in the catalogue. `?kind=` narrows the list |
| POST `/titles` | A | Add a title without requesting it |
| POST `/artists` | U | Add an artist with the list of albums. Nothing is downloaded |
| GET `/titles/{id}` | U | One title with its items |
| DELETE `/titles/{id}` | A | Remove a title with its files and everything known about it |
| POST `/titles/{id}/refresh` | A | Fetch the title's details again now |
| POST `/titles/{id}/search` | A | Search now for everything that aired and is missing, or one season of it |
| POST `/titles/{id}/files/delete` | A | Remove every file of a title or of one season |
| DELETE `/items/{id}/file` | A | Remove one file, with the choice to search again and to block the release |
| PUT `/titles/{id}/retention` | A | `keep`, `jit`, or null for what the library does |
| PUT `/titles/{id}/library` | A | Move a title and its files to another library |
| PUT `/titles/{id}/preferences` | A | The title's own release preferences |
| GET `/libraries` | U | The libraries |
| POST `/libraries` | A | Make a library |
| PUT, DELETE `/libraries/{id}` | A | Change / remove a library. One that holds titles is removed only with `?withTitles=true`: its titles leave the catalogue and their files stay on disk |
| PUT `/libraries/{id}/default` | A | Make it the default of its kind |
| PUT `/libraries/{id}/name` | A | Rename it. The folder keeps its name |
| PUT `/libraries/{id}/type-settings` | A | The settings only its type has |
| PUT `/libraries/{id}/indexers` | A | The indexers in order for this library |
| PUT `/libraries/{id}/convert` | A | Conversion with ffmpeg. Null is off |
| PUT `/libraries/{id}/by-season` | A | A season at a time |
| PUT `/libraries/{id}/season-folders` | A | Season folders on or off |
| PUT `/libraries/{id}/preferences` | A | Release preferences |
| PUT `/libraries/{id}/subtitle-languages` | A | Subtitle languages. Empty is the general setting |
| GET, POST `/libraries/{id}/scan` | A | The result of the last look through the folder / start one |
| POST `/libraries/{id}/assign` | A | Tie a file that was not recognised to a movie, episode or album |
| GET `/quality-profiles` | U | The quality profiles |
| POST `/quality-profiles` | A | Make a profile |
| PUT, DELETE `/quality-profiles/{id}` | A | Change / remove a profile |
| GET `/images/tmdb/{size}/{file}` | U | Posters and backdrops, from AlphaReign's cache |

### Requests, watching and home

| Method and path | Who | Purpose |
| --- | --- | --- |
| GET `/requests` | U | Own open requests. An admin gets everyone's with `?all=true` |
| POST `/requests` | U | Request a title. See the examples |
| PUT `/requests/{id}` | U | Keep-ahead for this request: 1 to 50, or null for the library's number |
| DELETE `/requests/{id}` | U | Cancel |
| PUT `/requests/{id}/scope` | U | Which seasons, only new episodes, specials |
| GET `/requests/pending` | U | Requests that wait for an admin: all for an admin, else own |
| POST `/requests/{id}/approve` | A | Allow a request that waits |
| POST `/requests/{id}/decline` | A | Turn it down |
| GET, PUT `/titles/{id}/follow` | U | Follow an artist |
| GET, PUT `/titles/{id}/watched` | U | Own watched items of a title / mark many (`itemIds`, `watched`) |
| POST, DELETE `/items/{id}/watched` | U | Mark one item as watched / not watched by me |
| GET `/history` | A | The last 200 lines of the history |
| GET `/home` | U | Own requests as ready, arriving and unavailable, and what came in lately |
| GET `/calendar?from=&to=` | U | What airs or comes out. Without dates: a week back to four weeks ahead |
| GET `/calendar/feed` | U | The path of the calendar feed |
| GET `/calendar/feed/{token}` | None | The calendar feed |
| GET `/missing` | A | Everything that is wanted and not there, longest wait first |
| POST `/items/{id}/subtitles` | A | Look for subtitles now |
| POST `/items/{id}/subtitles/wrong` | A | Delete the fetched subtitles, never take them again, look for others |

A user can change and cancel their own requests only. An admin can do so for any request.

### Indexers, releases and formats

| Method and path | Who | Purpose |
| --- | --- | --- |
| GET, POST `/indexers` | A | List / add a Newznab, Torznab or nyaa indexer |
| POST `/indexers/test` | A | Check an address and key without saving |
| PUT, DELETE `/indexers/{id}` | A | Change / remove |
| PUT `/indexers/{id}/options` | A | Limits: searches a day, fewest seeders, how long its torrents seed |
| GET, POST `/indexers/definitions` | A | The torrent sites with a definition / fetch the newest definitions |
| POST `/indexers/sites` | A | Add a torrent site from a definition |
| POST `/indexers/sites/test` | A | Try one without saving |
| GET, PUT `/indexers/{id}/site` | A | A site's saved settings, without secrets / change them |
| GET `/blocklist` | A | The blocklist |
| DELETE `/blocklist/{id}` | A | Take a release off it |
| GET, POST `/custom-formats` | A | Custom formats: list / make |
| PUT, DELETE `/custom-formats/{id}` | A | Change / remove |
| POST `/custom-formats/explain` | A | What AlphaReign reads from a release name, and which formats match |
| GET `/items/{id}/releases` | A | Every release found for an item, with the reason when it is not taken |
| POST `/items/{id}/search` | A | Search now and take the best |
| POST `/items/{id}/releases/refresh` | A | Ask the indexers now and take nothing |
| POST `/releases/{id}/grab` | A | Download one release chosen by hand |

### Downloads and Usenet servers

| Method and path | Who | Purpose |
| --- | --- | --- |
| GET, POST `/usenet-servers` | A | List / add (`name`, `host`, `port`, `tls`, `username`, `password`, `connections`, `priority`, `enabled`) |
| PUT, DELETE `/usenet-servers/{id}` | A | Change / remove. An empty password keeps the saved one |
| POST `/usenet-servers/test` | A | Connect and sign in without saving |
| GET `/downloads` | A | The last 100 downloads with progress and speed |
| POST `/downloads/{id}/cancel` | A | Stop a download. Its item looks for another release |
| POST `/downloads/{id}/next` | A | Put a waiting download first |
| POST `/downloads/pause` | A | `{"paused": true}` pauses everything, with `"minutes": n` for 1 minute to 7 days. `{"paused": false}` goes on |

### Media servers

| Method and path | Who | Purpose |
| --- | --- | --- |
| GET, POST `/media-servers` | A | List / add (`kind`, `name`, `url`, `token`) |
| POST `/media-servers/test` | A | Ask a server for its name, libraries and users without saving |
| PUT, DELETE `/media-servers/{id}` | A | Change / remove. An empty token keeps the saved one |
| GET `/media-servers/{id}/options` | A | The server's libraries and users now |
| PUT `/media-servers/{id}/links` | A | Tie libraries, and the admin's own account |
| POST `/media-servers/sync` | A | Read the played marks now |
| GET `/media-servers/webhook` | A | The path of the webhook for played marks |
| POST `/media-servers/plex/sign-in` | A | Start adding a Plex server by a sign-in at plex.tv |
| GET `/media-servers/plex/sign-in/{pin}` | A | Whether it is approved, then the servers of the account |
| POST `/media-servers/plex/sign-in/{pin}` | A | Save one of them (`serverId`) |
| POST `/webhooks/played/{token}` | None | The webhook for played marks |
| GET `/titles/{id}/play` | U | Links to play the title in Plex or Jellyfin |

### Import

| Method and path | Who | Purpose |
| --- | --- | --- |
| GET, POST `/import/sources` | A | The saved Sonarr, Radarr and Shoko connections / add one, checked first |
| POST `/import/sources/test` | A | Check an address and key. Answers the app's name and version |
| PUT, DELETE `/import/sources/{id}` | A | Change / remove. An empty key keeps the saved one |
| POST `/import/sources/{id}/run` | A | Start an import: `{"mode": "requested"}`, `{"mode": "watched"}` or `{"mode": "added"}`. Answers `jobId` |
| GET `/import/runs` | A | The state and the report of the last import of each app, under `apps` |

### Notifications, messages, saved titles and problems

| Method and path | Who | Purpose |
| --- | --- | --- |
| GET, POST `/notifications` | A | Notifications for the install: list, with the events and their labels / add |
| PUT, DELETE `/notifications/{id}` | A | Change / remove. An empty address keeps the saved one |
| POST `/notifications/{id}/test` | A | Send a test message |
| GET `/notices` | U | Own messages and the number unread |
| POST `/notices/read` | U | Mark all as read |
| GET, PUT `/account/notify` | U | Own address for messages (`kind`, `url`). An empty address removes it |
| POST `/account/notify/test` | U | Send a test message to it |
| GET, POST `/watchlist` | U | Titles saved for later / save one (`kind`, `tmdbId`, `name`, `year`, `posterPath`) |
| DELETE `/watchlist/{kind}/{tmdb_id}` | U | Forget a saved title |
| GET `/problems` | U | Open problem reports: all for an admin, else own |
| POST `/problems` | U | Report a problem (`itemId`, `kind`: `video`, `audio`, `subtitles` or `other`, `note`) |
| PUT `/problems/{id}/resolve` | A | Answer a report (`action`: `replace`, `subtitles` or `close`) |

## Item states

An item, which is a movie, an episode or an album, has one of these states in the API:

| Value | Shown as |
| --- | --- |
| `not_on_disk` | Not on disk |
| `wanted` | Searching |
| `downloading` | Downloading |
| `on_disk` | Ready |
| `watched` | Watched |
| `deleted` | Watched, file removed |
| `unavailable` | Unavailable |

A request is `pending` (waits for an admin), `active`, `declined`, `cancelled` or `done`.

## Live events

`GET /events` is a stream of Server-Sent Events, for any signed-in user. The pages use it to stay up to date without asking again and again.

```bash
curl -N -H "X-Api-Key: $KEY" $AR/events
```

Each message is JSON of the form `{"type": "downloads", "data": {...}}`. It says what changed, not the whole new state: read the matching list again when a message comes.

| `type` | What changed |
| --- | --- |
| `titles`, `libraries`, `requests` | The catalogue, the libraries, the requests |
| `downloads` | The progress or the state of a download. About once a second while one runs |
| `job` | A background job changed state |
| `settings`, `users` | Settings, accounts |
| `media-servers`, `indexers`, `usenet-servers` | The connections |
| `quality-profiles`, `custom-formats`, `blocklist` | Quality and the blocklist |
| `resync` | You fell more than 512 messages behind. Read everything again |

A comment line is sent every 20 seconds to keep the connection open.

## The webhook for played marks

AlphaReign asks Plex and Jellyfin once a minute what was watched. A media server can also tell AlphaReign at once, by calling:

```
POST /api/v1/webhooks/played/{token}
```

- The token in the path is a secret that AlphaReign makes at first use. There is no sign-in. An admin copies the whole address under **Settings, Connections**, at **Know at once what was watched**, or reads the path from `GET /media-servers/webhook`.
- AlphaReign does not read the body. Any call with the right token makes it read the played marks from the servers right away. So the same address serves Plex and Jellyfin, and you can call it from a script of your own.
- A wrong token is refused with 401.
- The token cannot be replaced from the app.

See [Media servers](/docs/media-servers/) for where to enter the address in Plex and Jellyfin.

## The calendar feed

The calendar can be followed from a calendar app as an iCalendar feed:

```
GET /api/v1/calendar/feed/{token}.ics
```

- `GET /calendar/feed` gives the path with the token. In the app it is under **Calendar**, **Follow in your own calendar**.
- The token stands in for a sign-in. It is one address for the whole install, the same for every person. Whoever has it can read the calendar.
- The feed holds the titles somebody has requested, from 30 days back to 90 days ahead, as all-day events in a calendar named "AlphaReign". An episode is named by its series, its number and its name, a movie by its name.
