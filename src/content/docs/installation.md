---
title: Installation
description: Run AlphaReign with Docker, as a program you download, or built from source.
---

AlphaReign is one program with the web page inside it. Choose one of three ways to run it. All three end the same way: open `http://localhost:8282` and follow the [first-run guide](/docs/quick-start/).

## Docker

The image holds AlphaReign, 7-Zip and ffmpeg. Everything AlphaReign keeps is in two folders on the host, so the container can be removed and the image updated without losing anything.

```sh
mkdir -p ~/alphareign/data ~/alphareign/media

docker run -d --name alphareign \
  --user "$(id -u):$(id -g)" \
  -p 8282:8282 -p 6881:6881 -p 6881:6881/udp \
  -v ~/alphareign/data:/data \
  -v ~/alphareign/media:/media \
  ghcr.io/alphareign/alphareign:edge
```

| In the container | What it holds |
| --- | --- |
| `/data` | The database with every setting, `backups/`, `logs/`, `cache/`, the torrent site definitions and the state of running torrents |
| `/media` | One folder for each library, and `downloads/`. Mount here the folder your Plex or Jellyfin reads |

Things to know:

- **Make both folders first.** They must belong to the user the container runs as. `--user "$(id -u):$(id -g)"` takes yours. Without `--user` the container runs as user 1000.
- **Port 8282** is the web page. **Port 6881** (TCP and UDP) is only needed for torrents.
- **Plex or Jellyfin must see the same files.** Mount at `/media` the folder that holds, or will hold, the library folders your media server reads. See [Plex and Jellyfin](/docs/media-servers/).
- **`:edge` is the newest state of the code.** It is built again at every change to `main`. There is no release yet; the first one will add `:latest` and a tag for each version.

### Docker Compose

```yaml
services:
  alphareign:
    image: ghcr.io/alphareign/alphareign:edge
    restart: unless-stopped
    # The user that owns the two folders below on the host: `id -u` and `id -g`.
    user: "1000:1000"
    ports:
      - "8282:8282"
      # Only for torrents.
      - "6881:6881"
      - "6881:6881/udp"
    volumes:
      - ./data:/data
      - ./media:/media
    environment:
      # Leave both out to make the admin account on the set-up page.
      AR_ADMIN_USERNAME: admin
      AR_ADMIN_PASSWORD_FILE: /run/secrets/alphareign_admin_password
      # A key is free from themoviedb.org.
      AR_METADATA_TMDB_API_KEY_FILE: /run/secrets/tmdb_api_key
    secrets:
      - alphareign_admin_password
      - tmdb_api_key

# Each secret is a file with only the value in it.
secrets:
  alphareign_admin_password:
    file: ./secrets/alphareign_admin_password
  tmdb_api_key:
    file: ./secrets/tmdb_api_key
```

```sh
mkdir -p data media secrets
docker compose up -d
```

Every setting can be given as an environment variable, so a container can be set up without opening the app. See [Environment variables](/docs/environment/). Libraries, indexers and servers can be listed in a file: see [Start-up and config file](/docs/configuration/).

### Build the image yourself

```sh
git clone https://github.com/AlphaReign/AlphaReign.git
cd AlphaReign
docker build -t alphareign .
```

Then use `alphareign` in place of `ghcr.io/alphareign/alphareign:edge` above.

## A program you download

> **Note:** There is no release yet, so there are no files to download. Until the first one, use Docker or [build from source](#build-from-source).

Each release will have a file for Linux, macOS and Windows, for x86-64 and ARM, on the [releases page](https://github.com/AlphaReign/AlphaReign/releases):

| System | File |
| --- | --- |
| Linux, x86-64 | `alphareign-<version>-linux-x86_64.tar.gz` |
| Linux, ARM | `alphareign-<version>-linux-arm64.tar.gz` |
| macOS, Apple silicon | `alphareign-<version>-macos-arm64.tar.gz` |
| macOS, Intel | `alphareign-<version>-macos-x86_64.tar.gz` |
| Windows, x86-64 | `alphareign-<version>-windows-x86_64.zip` |
| Windows, ARM | `alphareign-<version>-windows-arm64.zip` |

Put the program in the folder where the data and the media should be, and start it:

```sh
mkdir ~/alphareign && cd ~/alphareign
tar xzf ~/Downloads/alphareign-v0.1.0-linux-x86_64.tar.gz
./alphareign
```

AlphaReign keeps everything in the folder it is in:

```
~/alphareign/
  alphareign        the program
  alphareign.yaml   start-up values, if you make one
  data/             the database, settings, backups, logs and cache
  media/            one folder for each library, and downloads/
```

The folders are those beside the program, not those of the folder you start it from. To keep the data or the media somewhere else, use `--data-dir` and `--media-dir`: see [Start-up and config file](/docs/configuration/).

### Programs AlphaReign uses

Install these beside it. The Docker image already has them.

| Program | For |
| --- | --- |
| `7zz` (7-Zip) or `unrar` | Unpacking Usenet downloads. Most need one |
| `ffprobe` (part of ffmpeg) | Reading what is in a video file |
| `ffmpeg` | Converting videos, only where a library asks for it |

Home shows a warning when a program that is needed is missing.

### Run it as a service on Linux

A systemd unit keeps AlphaReign running and starts it with the machine. This example assumes a user `alphareign` and the folder `/opt/alphareign`:

```ini
[Unit]
Description=AlphaReign Server
After=network-online.target
Wants=network-online.target

[Service]
User=alphareign
ExecStart=/opt/alphareign/alphareign
Restart=on-failure
# AlphaReign finishes open requests and waits up to 30 seconds for running jobs.
TimeoutStopSec=45

[Install]
WantedBy=multi-user.target
```

```sh
sudo systemctl enable --now alphareign
```

## Build from source

You need Rust (stable) and Node.js 24.

```sh
git clone https://github.com/AlphaReign/AlphaReign.git
cd AlphaReign
make install
```

This builds the front end and the release binary, copies the binary to `~/alphareign/` and starts it there. `make install INSTALL_DIR=/another/folder` uses another folder.

For work on the code: `make build` makes a debug binary and `make dev-server` runs it with `data/` and `media/` in the source folder. For front-end work, run `make dev-server` and `make dev-web` in two terminals and open `http://localhost:5173`. `make test` runs the tests and `make lint` the format check and linters.

## Updating

**Docker:** pull the new image, remove the container and start it again with the same two folders.

```sh
docker pull ghcr.io/alphareign/alphareign:edge
docker rm -f alphareign
# then the docker run command from above
```

With Compose: `docker compose pull && docker compose up -d`.

**Program:** stop AlphaReign, put the new program in place of the old one, start it.

When a new version changes the database, it first puts a copy of the old one in the data folder as `alphareign.v<number>.bak`. An older version refuses to open a database of a newer one, so to go back, put that copy back with `--restore`. See [Storage and backups](/docs/storage/).

> **Note:** Never run two AlphaReign processes on one data folder. A lock file stops the second one from starting.

## Behind a reverse proxy

AlphaReign serves plain HTTP on its port. To reach it from outside your network, put a reverse proxy with TLS in front of it and pass every path to `http://<host>:8282`. Live updates use a long-lived connection (`/api/v1/events`), so turn off response buffering for it. AlphaReign must be served at the root of a host name: a URL base such as `/alphareign` is not supported yet.

## Next

Open `http://localhost:8282` and go on with the [quick start](/docs/quick-start/).
