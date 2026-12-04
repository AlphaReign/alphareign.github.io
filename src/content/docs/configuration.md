---
title: Start-up and config file
description: Command-line flags, alphareign.yaml, and how settings are fixed from outside the app.
---

Most of AlphaReign is set up in the app, under **Settings**, and kept in its database. A few values are needed before the database opens, and any setting can be fixed from outside. This page covers both.

## Three places, one order

A start-up value can be given in three places. When it is given in more than one, this order decides:

1. a **command-line flag**,
2. an **environment variable** (`AR_…`),
3. the file **`alphareign.yaml`**.

What is left is taken from the app's settings, and then from the default.

## Start-up values

| Flag | Environment variable | `alphareign.yaml` | Default |
| --- | --- | --- | --- |
| `--data-dir <folder>` | `AR_DATA_DIR` | `data_dir` | `data` in the folder the program is in |
| `--media-dir <folder>` | `AR_MEDIA_DIR` | `media_dir` | `media` in the folder the program is in, unless another folder is set in the app |
| `--host <address>` | `AR_HOST` | `host` | `0.0.0.0` |
| `--port <number>` | `AR_PORT` | `port` | The port set under **Settings, General**; `8282` at first |
| `--log-level <level>` | `AR_LOG_LEVEL` | `log_level` | `info`. One of `error`, `warn`, `info`, `debug`, `trace` |
| `--config <file>` | `AR_CONFIG` | | `alphareign.yaml` in the folder the program is in |
| | `AR_ADMIN_USERNAME`, `AR_ADMIN_PASSWORD` | `admin_username`, `admin_password` | None: the admin account is made on the set-up page |

Notes:

- "The folder the program is in" is the folder of the program file itself, not the folder you start it from.
- `--host` takes an IP address, not a host name. Use `127.0.0.1` to listen on this machine only.
- A media folder given at the start is fixed: it cannot be changed in the app. In Docker it is `/media`.
- The log level is only a start-up value. It is not a setting in the app.

### The admin account

`AR_ADMIN_USERNAME` with `AR_ADMIN_PASSWORD` makes the admin account at the first start, when no account exists yet. `AR_ADMIN_PASSWORD_FILE` names a file that holds the password. The user name is 2 to 64 characters and the password at least 10.

Once any account exists these values are ignored. They never change a password.

## Other flags

| Flag | What it does |
| --- | --- |
| `--env-help` | Prints every environment variable AlphaReign reads, with what it is for, and stops. |
| `--reset-password <user name>` | Gives a user a new password, prints it, and stops. The user is signed out everywhere. |
| `--restore <file>` | Puts a backup of the database back, and stops. The database of that moment is kept as `alphareign.db.before-restore`. Stop AlphaReign first. |
| `--help`, `--version` | Print the help or the version. |

```sh
alphareign --reset-password admin
alphareign --restore data/backups/alphareign-2026-11-27-090052.db
```

In Docker, run these in a container of their own with the same folders:

```sh
docker run --rm -v ~/alphareign/data:/data -v ~/alphareign/media:/media \
  ghcr.io/alphareign/alphareign:edge --reset-password admin
```

See [Storage and backups](/docs/storage/) for restoring.

## Settings from outside

Every setting of the app can be given where AlphaReign is started, in one of two ways:

- as an **environment variable**: `AR_`, then the setting's key in capitals with `_` for the dots. `jit.keep_ahead` is `AR_JIT_KEEP_AHEAD`. [Environment variables](/docs/environment/) lists them all.
- under **`settings:`** in `alphareign.yaml`, by its key.

A setting given this way goes before what is saved in the app. The app shows it as fixed, with the name of the variable, and it cannot be changed there.

A value AlphaReign cannot use stops it from starting, with a message that names the variable or the key.

## alphareign.yaml

The file is looked for beside the program. `--config` or `AR_CONFIG` names another one. Every line may be left out, and the file itself may be missing, unless you named it.

> **Note:** A key AlphaReign does not know stops it from starting. That way a typing mistake such as `prot: 9000` is found at once.

```yaml
# Where the database, backups, logs and cache are kept.
data_dir: /srv/alphareign/data

# One folder for the libraries and the downloads.
media_dir: /srv/media

# The address and the port the page is on.
host: 0.0.0.0
port: 8282

# error, warn, info, debug or trace.
log_level: info

# The admin account, made at the first start when no account exists.
admin_username: admin
admin_password: change-this-password

# Any setting of the app, by its key. A setting given here is shown as fixed in the app.
settings:
  metadata.tmdb_api_key: your-key
  jit.enabled: true
  jit.keep_ahead: 3

libraries:
  - name: Movies
    kind: movie
    retention: keep
    quality: 1080p
  - name: Kids Movies
    kind: movie
    folder: Kids/Movies
  - name: Series
    kind: series
    retention: jit
    default: true

indexers:
  - name: My indexer
    kind: newznab
    url: https://indexer.example.com
    api_key: your-key

usenet_servers:
  - name: My news server
    host: news.example.com
    tls: true
    username: me
    password_file: /run/secrets/news_password
    connections: 16

media_servers:
  - name: Den
    kind: jellyfin
    url: http://jellyfin.lan:8096
    token: your-api-key
```

### Top-level keys

| Key | Value |
| --- | --- |
| `data_dir`, `media_dir`, `host`, `port`, `log_level` | As in the table of start-up values above |
| `admin_username`, `admin_password` | Must be given together. There is no `admin_password_file` key: use the variable `AR_ADMIN_PASSWORD_FILE` for that |
| `settings` | A map from a setting's key to a text, a number, or `true` or `false` |
| `libraries`, `indexers`, `usenet_servers`, `media_servers` | Lists, described below |

### The lists make things once

Each entry of a list is made at the start **when nothing of that name is there yet**. What is there is never changed by the file, so a change you make in the app stays. To change an entry from the file, remove it in the app first, or give it another name.

The lists cannot be given as environment variables. In Docker, mount the file and name it with `AR_CONFIG`:

```sh
docker run -d --name alphareign \
  -v ~/alphareign/alphareign.yaml:/config/alphareign.yaml:ro \
  -e AR_CONFIG=/config/alphareign.yaml \
  ...
```

### libraries

| Field | Needed | Values | Default |
| --- | --- | --- | --- |
| `name` | Yes | 1 to 64 characters | |
| `kind` | Yes | `movie`, `series`, `anime` or `music` | |
| `retention` | | `keep`, or `jit` to delete after watching | `keep` |
| `quality` | | `Any`, `4K`, `1080p`, `720p`, or the name of a profile made in the app | `Any` |
| `folder` | | A folder inside the media folder, such as `Kids/Movies` | Made from the name |
| `default` | | `true`: new titles of this kind go here | `false` |

`retention: jit` needs just-in-time to be on, for example with `jit.enabled: true` under `settings:`. A music library always keeps its files. Two libraries cannot share a folder, or have one folder inside the other.

Keep-ahead for a library, a season at a time, the settings of a library type and release preferences are set in the app: see [Libraries](/docs/libraries/).

### indexers

| Field | Needed | Values |
| --- | --- | --- |
| `name` | Yes | 1 to 64 characters |
| `kind` | Yes | `newznab` (Usenet), `torznab` (torrents) or `nyaa` (the nyaa.si feed) |
| `url` | Yes | Starts with `http://` or `https://` |
| `api_key` or `api_key_file` | | The key, or a file that holds it. Not both |

Torrent sites that come from a definition are added in the app. See [Indexers](/docs/indexers/).

### usenet_servers

| Field | Needed | Values | Default |
| --- | --- | --- | --- |
| `name` | Yes | 1 to 64 characters | |
| `host` | Yes | A name such as `news.example.com`, without `http://` or a path | |
| `port` | | 1 to 65535 | 563 with TLS, 119 without |
| `tls` | | `true` or `false` | `true` |
| `username` | | | |
| `password` or `password_file` | | The password, or a file that holds it | |
| `connections` | | 1 to 100 | 16 |
| `priority` | | 0 to 99. 0 is tried first | 0 |

See [Usenet](/docs/usenet/).

### media_servers

| Field | Needed | Values |
| --- | --- | --- |
| `name` | Yes | 1 to 64 characters |
| `kind` | Yes | `jellyfin` or `plex` |
| `url` | Yes | Starts with `http://` or `https://` |
| `token` or `token_file` | Yes | A Jellyfin API key, or a Plex token |

In the app, Plex is added by signing in at plex.tv. The file is the only place where a Plex token is typed. The libraries of the server are tied to AlphaReign libraries in the app: see [Plex and Jellyfin](/docs/media-servers/).

## Secrets

Keep secrets out of files you share:

- **Environment variables:** add `_FILE` to the name of any setting's variable and give the path of a file that holds the value. `AR_METADATA_TMDB_API_KEY_FILE=/run/secrets/tmdb_api_key`. This is how a Docker secret is handed over.
- **`alphareign.yaml`:** `api_key_file`, `password_file` and `token_file` in the lists. Under `settings:` there is no file form.

A file is read once, at the start. A file that cannot be read stops AlphaReign from starting.

Secrets saved in the app are kept in its database and are never shown again.

## Starting and stopping

- **Only one AlphaReign for each data folder.** A lock file, `alphareign.lock`, makes sure. A second start waits up to 60 seconds for the first to stop, so a restart can overlap, and then gives up with "another AlphaReign is running with the data folder".
- **Stopping** with Ctrl-C or a stop signal is clean: open requests are finished and running jobs get up to 30 seconds. Downloads that were cut off go on at the next start.
- **Logs** go to the terminal and to `logs/` in the data folder, one file a day. The newest 14 are kept.
- **The port** in **Settings, General** applies when AlphaReign is started again. In Docker, leave it and change the port that is published.
