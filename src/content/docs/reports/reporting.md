---
title: Reporting and the queue
description: Every screen players and staff see, how claims and decisions work, escalation, expiry and the chat log.
product: reports
section: Guides
order: 1
label: Reporting and the queue
---

## For players

`/report` opens the player list: everyone online on the network except the player themselves and anyone with the exempt permission. Each head shows the server the player is on. **Search** filters by part of a name.

![Choosing who to report](/shots/reports/why-picker.webp)

After picking a player:

- **Reasons.** One icon per reason in `modules/reports.yml`, in the order they're written.
- **Check and Send.** The player, the reason and the details. **Describe What Happened** opens a text box; **Change Reason** goes back.
- **Sent.** The case number, with buttons to open the report or see every report they've sent.

`/report <player> [details]` skips the list. Text typed after the name becomes the details.

`/report mine` lists the player's reports with their status. Opening one shows its timeline and, while it's open, an **Add Evidence** button for a clip link, a time or a witness.

A report is refused, with a message saying why, when:

| Rule | Setting |
| --- | --- |
| The player already has an open report on the same person | always |
| They sent a report too recently | `general.cooldown` |
| They have too many open reports | `general.max-open` |
| The target has the exempt permission | `general.permissions.exempt` |
| The target left the network while the menu was open | always |

## Typing text

Details, evidence, notes and decision reasons use the client's own text box: a dialog on Java 1.21.6+, an anvil on older Java and a form field on Bedrock. Long fields get a taller box in dialogs. An anvil holds 50 characters (35 before 1.20.5); when a field allows more, the anvil also shows the command to type instead.

![Typing the details in an anvil](/shots/reports/details.webp)

Set `menus.text-input` in `settings.yml` to `dialog`, `anvil` or `chat` to force one style. With `chat`, players get a clickable line that puts the command in their chat box.

Text that's too long reopens the box with what they wrote cut to fit, so nothing has to be typed again.

## For staff

![A claimed case in the queue](/shots/reports/queue.webp)
![An open case](/shots/reports/case.webp)

`/reports` opens the queue. The tabs along the top are:

| Tab | Shows |
| --- | --- |
| Active | Open and claimed cases, most urgent first, oldest first within a priority |
| Unclaimed | Open cases nobody has claimed |
| Mine | Cases you claimed |
| High Priority | Active cases at High or Urgent |
| Closed | Resolved, dismissed and expired cases, newest first |
| Everything | All cases, newest first |

`/reports urgent` and the other tab names open a tab directly. **Find a Player** lists every case against one name. After a player or server search, the tabs filter that search until you click **Show Whole Queue**.

The case screen shows:

- the reported player's head, the reason, priority, status and who claimed it
- where they were reported, and where they are now if they're online
- how many open cases name them, out of how many in total
- the reporter, and where they reported from
- the chat log, when one was attached

Its buttons claim, release, resolve, dismiss or reopen the case, change the priority, add a staff note, open the timeline, list the player's other cases or the server's cases, and connect you to the reported player's server. Only the buttons that apply right now are shown.

### Claims

Claiming takes a case so other moderators see it's being handled. Two moderators clicking **Claim** at the same moment can't both get it. If a case changed while you had it open, the action is refused and the screen reloads with the latest.

Supervisors (`glacierreports.staff.supervise`) can release, resolve and dismiss cases someone else claimed, and only they can reopen closed cases.

### Decisions

**Resolve** means the report was right and you acted on it. **Dismiss** means nothing needed doing. Both ask for an optional reason, which the reporter sees. Turn the question off with `general.ask-decision-reason: false` in `modules/staff.yml`.

From chat, `/reports resolve 41 Banned for fly` decides in one line.

### Notes and the timeline

Notes are for staff only. The timeline lists every entry for the case, newest first: the submission, claims, releases, decisions, priority changes, notes, evidence and the chat log. Reporters see a shorter timeline without notes, the chat log or anyone's name.

## Things that happen on their own

**Escalation.** When three different players report the same person within 30 minutes, every open case against them goes to Urgent and staff get one alert. Change it under `general.escalation` in `modules/reports.yml`.

![Three reports turn a case urgent](/shots/reports/escalation.webp)

**Chat log.** The `chatlog` module keeps each player's last 20 chat messages from the past 15 minutes in memory. A report attaches the reported player's lines to the case. Commands are never recorded, and nothing is written to disk until a report is filed. Leave out servers such as an auth lobby with `general.ignored-servers` in `modules/chatlog.yml`.

**Expiry.** Open cases nobody claimed close as Expired after 7 days with no activity. Evidence, notes and priority changes count as activity. Set `general.expire-after: 0s` in `modules/staff.yml` to keep them open.

**Stale claims.** Set `general.release-claims-after`, such as `2d`, to put claimed cases back in the queue when nobody has touched them for that long. It's off by default.

**Join summary.** A few seconds after joining, staff get a clickable count of open and high priority cases.

## Alerts

Staff alerts are clickable and open the case. By default staff hear about new reports, new evidence, reopened cases and escalations. Reporters hear when their report is claimed, resolved, dismissed, reopened or expired. Both lists are in `modules/alerts.yml`.

![Alerts from the whole network in staff chat](/shots/reports/why-alert.webp)

Each moderator can mute their own alerts with `/reports alerts off`. The choice is saved, and with MySQL it follows them to every proxy.
