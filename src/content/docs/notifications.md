---
title: Notifications
description: Messages for the whole install to Discord, ntfy, Telegram, Gotify, Slack or a webhook, and personal messages under the bell.
---

AlphaReign can tell you when something happens. There are two kinds of messages:

- **Notifications** for the whole install. An admin sets them up under **Settings, Connections**. They go to a channel, a topic or an address of your choice, for the events you tick.
- **Messages for you**. Every person gets them under the bell in the app, and can have them sent to their own phone as well. They are about that person's own requests.

There is no email service.

## Notifications for the install

### Add one

1. Open **Settings, Connections** and find the card **Notifications**.
2. Press **Add a notification**.
3. Choose the **Kind**: **Discord** (the default), **ntfy**, **Telegram**, **Gotify**, **Slack** or **Webhook (JSON)**.
4. Give a **Name**, 1 to 64 characters, such as "Family channel". Each name can be used once.
5. Give the **Address**. See the table below.
6. Under **Tell me when**, tick the events you want. With none ticked, every event is sent.
7. Press **Save**, then press **Test** on the new row.

The address is a secret of its own: who has it can post there. AlphaReign does not show it again. The row shows only the host of the address.

### The address for each service

Every service is one address that AlphaReign sends an HTTP `POST` to. It must start with `https://` or `http://`.

| Kind | What address to give | Example |
| --- | --- | --- |
| Discord | The webhook address of a Discord channel | `https://discord.com/api/webhooks/1234567890/AbCdEf…` |
| ntfy | The address of your topic, at ntfy.sh or on your own ntfy server | `https://ntfy.sh/your-topic` |
| Telegram | The `sendMessage` address of your bot, with the chat to write to | `https://api.telegram.org/bot<token>/sendMessage?chat_id=<id>` |
| Gotify | The message address of your Gotify server, with the token of an application | `https://gotify.example.com/message?token=<token>` |
| Slack | The address of an incoming webhook | `https://hooks.slack.com/services/T000/B000/XXXX` |
| Webhook (JSON) | Any address that takes a JSON `POST` | `https://example.com/hook` |

> **Note:** Telegram, Gotify and Slack are covered by automated tests only. Use **Test** to make sure a message arrives.

### The events

| Event in the form | Key | Sent when |
| --- | --- | --- |
| A title was requested | `requested` | Somebody requests a title, asks for one that waits for an admin, or an admin allows a request |
| A release was taken | `grabbed` | AlphaReign takes a release, by itself, by hand, or as an upgrade |
| A file arrived in the library | `imported` | A download is in its library, files were found in a folder, a file was tied by hand, or an import from another app ended |
| A download failed | `download_failed` | A download failed, with the reason |
| No release could be found | `unavailable` | The first search for an item found nothing that is allowed |
| A title was watched | `watched` | Somebody watched an item for the first time, or marked items by hand |
| A watched file was deleted | `deleted` | A file was deleted after watching, to make room, by hand, or outside AlphaReign |
| A title was removed from the library | `removed` | An admin removed a title |
| Somebody reported a problem with a file | `problem` | A person reported a problem, or AniDB says a file is another episode |

The text of a message is the line that also goes in the history on the **Activity** page, for example "Imported Heat (1995) Bluray-1080p.mkv" or "The download of the release failed" with the reason.

A notification with no event ticked gets every event. It then also gets three kinds of history lines that have no tick box: a cancelled or turned-down request, a watched mark that was taken back, and a title moved to another library.

### A saved notification

Each row shows the name, the kind, the host of the address, and "every event" or the number of events.

| Control | What it does |
| --- | --- |
| **Events** | Opens the tick boxes. Each change is saved at once |
| **Test** | Sends "This is a test message from AlphaReign." |
| Switch | Turns the notification off without removing it |
| Remove (bin) | Removes it at once, without asking |

The name and the address cannot be changed on the row. Remove the notification and add it again.

### When a message cannot be sent

- A message has 15 seconds to be delivered.
- A message that fails is not sent again.
- The reason is kept on the row as "Last message", for example that the address could not be reached or which status it answered. The next message that arrives clears it.
- A notification that cannot be reached does not hold up anything else.

### What is sent

"Instance" is the **Instance name** from **Settings, General**. Give each install its own name if you have more than one.

| Kind | Body of the `POST` |
| --- | --- |
| Discord | JSON `{"username": instance, "content": message}` |
| ntfy | The message as plain text, with the headers `title: instance` and `tags: event key` |
| Telegram | JSON `{"text": "instance: message"}` |
| Gotify | JSON `{"title": instance, "message": message, "priority": 5}` |
| Slack | JSON `{"text": "*instance*: message"}` |
| Webhook (JSON) | See below |

### The JSON webhook

The kind **Webhook (JSON)** sends this body, with the header `Content-Type: application/json`:

```json
{
  "source": "AlphaReign",
  "event": "imported",
  "message": "Imported Heat (1995) Bluray-1080p.mkv",
  "at": 1796385600
}
```

| Field | What it is |
| --- | --- |
| `source` | The instance name |
| `event` | The event key from the table above, or `test` for a test message. A notification with no event ticked can also get `cancelled`, `unwatched` and `moved` |
| `message` | The message as a sentence |
| `at` | The time, in seconds since 1970 (Unix time) |

The body holds no ids of titles or files. To act on an event, read the details from the [API](/docs/api/).

## Messages for you

### The bell

The bell is at the top right of every page, for everyone. A number on it counts the unread messages. Opening it shows **Messages for you** with the 30 newest. Pressing a message opens its title. Closing the list marks everything as read.

AlphaReign writes a message for you when:

| When | Message |
| --- | --- |
| A movie you asked for is in the library | "The title is ready to watch" |
| Episodes of a series you asked for came in | "New episodes of the series are ready to watch". Several episodes make one message |
| An album you asked for came in | "An album of the artist is ready" |
| An admin allowed your request | "Your request for the title was allowed" |
| An admin turned it down | "Your request for the title was turned down" |
| An admin answered your problem report | "AlphaReign is fetching another copy", "AlphaReign is looking for subtitles again", or "Your report was looked at and closed" |

These events are fixed. There is nothing to tick.

### On your phone

Each person can give one address of their own, and gets the same messages there.

1. Open **My settings** from the menu with your name, at the foot of the side bar.
2. In the card **Messages for you**, choose the **Service**: **ntfy** (the default), **Discord**, **Telegram**, **Gotify**, **Slack** or **Other address** (a JSON webhook).
3. Give the **Address**. It takes the same form as in the table above and can be 500 characters at most.
4. Press **Save**.
5. Press **Send a test**. You should get "This is a test message for you from AlphaReign."

The simplest way to a phone is ntfy: install the ntfy app, subscribe to a topic with a name only you know, and give `https://ntfy.sh/a-topic-only-you-know` as the address. Anyone who knows the name of a topic can read it, so choose a long one.

Once saved, the card shows only the host and the service. **Remove** takes the address away. When new episodes are added to a message you have not read yet, no second message is sent to the phone.
