---
title: Subtitles
description: Fetch subtitles from OpenSubtitles.com after a file arrives, in the languages you choose.
---

AlphaReign can look for subtitles after a video arrives and put them beside the file, where Plex and Jellyfin find them. The only source is OpenSubtitles.com, with your own API key. It is off until you set it up.

Subtitle files that come inside a download are always kept, whether this is on or off. See [Folders and file names](/docs/files/).

> **Note:** Subtitles are covered by automated tests. They have not been run against the real OpenSubtitles service yet.

## Set up OpenSubtitles

1. Make an account at opensubtitles.com.
2. In your profile there, open **API consumers** and make an API key.
3. In AlphaReign, open **Settings, Subtitles**.
4. Paste the key at **OpenSubtitles API key** and press **Save**.
5. Fill in **OpenSubtitles user name** and **OpenSubtitles password**. They are optional, but with an account more downloads a day are allowed.
6. Set **Languages**, for example `en, nl`.
7. Turn on **Look for subtitles**.
8. Press **Test the OpenSubtitles key** at the foot of the card.

The test answers "The key and the sign-in work." or "The key works. Without a user name and password only a few downloads a day are allowed."

Subtitles are looked for only when all three hold: **Look for subtitles** is on, the API key is saved, and at least one language is listed.

## The options

All are under **Settings, Subtitles**. "Adv." means the option shows with **Show advanced** on.

| Option | Key | Default | What it does | Adv. |
| --- | --- | --- | --- | --- |
| **Look for subtitles** | `subtitles.enabled` | Off | After a file arrives, AlphaReign looks for subtitles and puts them beside the video | |
| **Languages** | `subtitles.languages` | `en` | Language codes with commas between, such as `en, nl`. A region is written as `pt-br` or `zh-tw` | |
| **Subtitles inside the video count** | `subtitles.count_embedded` | On | A subtitle track inside the video counts as having that language, so no file is fetched for it. Off: a file is fetched all the same | Yes |
| **No subtitle for the language that is spoken** | `subtitles.skip_spoken` | Off | A video whose sound is in one of your languages gets no subtitle file in that language | |
| **Only subtitles made for the same release** | `subtitles.exact_only` | Off | A subtitle is taken only when it was made for this very file or for the same release, so it is in step with the picture. Off: when there is none such, the one most people took is used | Yes |
| **Subtitles that also describe sounds** | `subtitles.hearing_impaired` | `avoid` | `avoid` takes them only when there is no other, `prefer` takes them first, `only` takes no others | Yes |
| **Keep looking for (days)** | `subtitles.retry_days` | 14 | AlphaReign looks again every six hours for this many days after a file arrived. 0 to 365 | Yes |
| **OpenSubtitles API key** | `subtitles.opensubtitles_api_key` | Empty | Your key. Never shown again once saved | |
| **OpenSubtitles user name** | `subtitles.opensubtitles_username` | Empty | Your account | |
| **OpenSubtitles password** | `subtitles.opensubtitles_password` | Empty | Kept in AlphaReign's database and sent only to OpenSubtitles | |

Each can also be given at start as a variable, such as `AR_SUBTITLES_LANGUAGES`. See [Environment](/docs/environment/).

A language code has two or three letters, with a region of two to four characters after a hyphen if you want one. Anything else in the list is left out without a message, so check the spelling when nothing is fetched for a language.

## Languages for one library

A library can have its own list, which takes the place of the setting for that library. Use it for a library of children's movies, or an anime library that needs other languages.

1. Open **Settings, Libraries**.
2. Press **Preferences** on the library.
3. At **Subtitle languages**, give codes with commas between, such as `en, nl`, and press **Save**. The field shows with **Show advanced** on, or when a list is set already.

Empty takes the languages from **Settings, Subtitles**. Music libraries have no subtitles.

## What happens when a file arrives

Right after a video is put in its library, AlphaReign looks for subtitles for it once.

1. **Which languages are missing.** It takes your languages and leaves out the ones the video has already:
   - a subtitle file beside the video named after it with a language, such as `Heat (1995) Bluray-1080p.en.srt` or `.en.forced.srt`;
   - with **Subtitles inside the video count** on, the subtitle tracks inside the file;
   - with **No subtitle for the language that is spoken** on, the languages of the sound tracks.

   Three-letter codes in a file, such as `eng` or `dut`, count for the two-letter ones. A region is not told apart: a Portuguese track counts for `pt-br`.
2. **One search.** AlphaReign asks OpenSubtitles by the TMDB id of the movie, or the series with season and episode number, together with a hash of the file. The hash finds subtitles that were made for this exact file.
3. **The best for each language**, in this order:
   1. made for this very file;
   2. made for the same release: the name of the release group is in the subtitle's release text;
   3. by the rule for subtitles that describe sounds;
   4. the one most people downloaded.

   With **Only subtitles made for the same release** on, only the first two are taken at all.
4. **The file is saved** beside the video as the video's name, the language and `.srt`, for example:

   ```
   Heat (1995)/Heat (1995) Bluray-1080p.mkv
   Heat (1995)/Heat (1995) Bluray-1080p.en.srt
   Heat (1995)/Heat (1995) Bluray-1080p.nl.srt
   ```

   Text in an old Western encoding is rewritten as UTF-8.
5. **Plex and Jellyfin are told to scan** the library, so the new subtitle shows.

One file is fetched for each language.

## Looking again

Subtitles for a new release are often not there yet. Every six hours AlphaReign looks again for every item that came on disk within the last **Keep looking for (days)** and is still there. After that many days it stops for that item.

An item that has every language you want costs no request. Set the number to 0 to look only once, right after the file arrives.

The tracks inside a video are read with `ffprobe` when the file arrives. Without ffprobe, AlphaReign does not know them, and the two options about tracks in the video have no effect. See [Folders and file names](/docs/files/).

## Find subtitles and Wrong subtitles

An admin can ask for subtitles by hand, for one movie or one episode that has a file.

1. Open the title page.
2. For a movie, go to the card **Manage the file**. For an episode, press the list icon on its row.
3. Press one of the two buttons:

| Button | What it does |
| --- | --- |
| **Find subtitles** | Looks for subtitles for this file now. They are put beside the file when found |
| **Wrong subtitles** | Deletes the subtitles AlphaReign fetched for this file, never takes those again, and looks for others |

**Find subtitles** is refused when subtitles are not set up: "Subtitles are switched off or not filled in. See Settings, Subtitles."

Anyone can also say that subtitles are wrong with **Report a problem** on the file, choosing "The subtitles are missing or wrong". The report goes to the admin's card **Reported problems** on Home, where the button **Find subtitles** does the same as **Wrong subtitles** above and tells the reporter.

**Wrong subtitles** removes only files that AlphaReign fetched. A subtitle that came with the download, or that is inside the video, is not touched.

## Subtitles in the download and in the video

- **Files that come with a download** (`.srt`, `.ass`, `.ssa`, `.vtt`, `.sub`, `.idx`, `.smi`) are always kept and renamed after the video. A language they carry in their name counts as there, so it is not fetched again.
- **Tracks inside the video** count as there while **Subtitles inside the video count** is on. Turn it off if your player handles files beside the video better than tracks inside it.
- **Deleted with the video.** When a file is removed after watching, or replaced by a better one, the subtitle files that belong to it go too.
- **Conversion.** When a library converts its videos, subtitle tracks inside the file are carried over. See [Folders and file names](/docs/files/).

## Limits

- AlphaReign does not pace its calls to OpenSubtitles. The limits of your account there apply. Each item costs one search, and each subtitle that is written costs one download from the daily allowance of the account.
- When OpenSubtitles says the limit is reached, the run stops at once. What is left is tried at the next six-hour round.
- When the key or the sign-in is wrong, the run stops with "the API key or the sign-in is wrong".
- A subtitle file that is empty or larger than 5 MB is not taken.
- Subtitles that hold only the forced lines are not handled apart from full ones.
- There are no subtitles for music.

## What is not there yet

- Putting a subtitle in step with the sound.
- A list of everything that has no subtitles.
- Choosing one from a list, or uploading your own. You can put a file beside the video by hand, named after the video with the language, and AlphaReign counts it.
- Other sources than OpenSubtitles.com.
