# LastPuff community plan

The goal: every person who finishes Day 7 gets real people to lean on in the weeks after. WhatsApp groups come first, because people already use WhatsApp every day. The in-app chat, stories and buddy come later.

## Where we are now (December 2026)

- The Community tab shows after Day 7 only. During Days 0 to 7 the tab bar shows Home and Profile. SOS stays on Home all the time.
- Community > Groups > "Join a group" opens the join screen.
- No invite links are set yet, so the screen shows "Ask to be added": first name, WhatsApp number, group type (Everyone, Women only, Men only) and a consent tick.
- The request is saved on the phone only, in the app's database (`state.communityRequest`). Nothing is sent. The person sees "Nothing is sent yet" and a "Remove my request" button. "Delete all data" removes it too.
- Stories, buddy and the in-app chat are still placeholders.

The saved record, ready for the CRM:

| Field | Example | Notes |
| --- | --- | --- |
| `id` | `m4x2k1-8f3a9c2d` | Made on the phone. The CRM uses it to stop duplicates. |
| `name` | `Sara` | First name only, 40 characters at most. |
| `phone` | `+971501234567` | E.164. The app refuses numbers without a country code. |
| `groupType` | `everyone`, `women`, `men` | |
| `requestedAt` | `1797566766000` | Milliseconds since 1970. |
| `status` | `saved`, then `sent` | `sent` only after the person agrees a second time. |
| `v` | `1` | Record version. Bump it when the shape changes. |

## Phase 1: open the WhatsApp groups (2 to 4 weeks)

1. **Set up one WhatsApp Community** on a LastPuff business number, not a personal phone.
   - One announcement channel: team posts only, about 2 posts a week.
   - Groups by start week and type: "December week 3, Everyone", "December week 3, Women only", and so on. Keep each group at 20 to 30 people, the size the join screen promises.
2. **Staff each group.** The join screen says "One of our trained team runs each group", so a group opens only when a trained moderator has it.
   - Train each moderator on the pinned group rules, the crisis steps below, and "no medical advice".
   - One moderator covers 3 to 5 groups. Aim for a reply within 12 hours.
3. **Set the invite links** in `EXPO_PUBLIC_WHATSAPP_INVITE_URL`, `EXPO_PUBLIC_WHATSAPP_WOMEN_INVITE_URL` and `EXPO_PUBLIC_WHATSAPP_MEN_INVITE_URL`. With a link set, the join screen switches by itself from "Ask to be added" to "Join on WhatsApp". The app sends nothing in this mode: the person taps the link and joins.
4. **Reset links** each time a group fills. An old link in a screenshot otherwise lets strangers in.

## Phase 2: send saved requests to the CRM (needs a small server)

People who asked before the links existed have their request on their phone only. To reach them:

1. **Build one endpoint**, for example a Cloudflare Worker or a Supabase function: `POST /community-requests`. It takes the record above, checks the number again, stores it by `id`, and answers 200. It keeps no IP address and no device ID.
2. **Ask a second time in the app.** When the endpoint exists, the app shows the saved request with "Send my request to the LastPuff team". Only a tap sends it. Then `status` becomes `sent`. This keeps the promise on the saved screen: "the app asks you once more".
3. **CRM view.** A table with name, number, group type, date and a "Added to group" tick. The moderator adds the person by number, ticks it, and the record leaves the queue.
4. **Change the privacy text first.** The consent screen says data is saved to the user account (docs/AUTH.md). Before Phase 2 ships, add a line to the privacy policy and the consent screen: what is sent, who sees it, how long it is kept, how to ask for deletion. A lawyer should check it against the UAE data protection law (PDPL, Federal Decree-Law 45 of 2021).
5. **Keep for 90 days**, then delete numbers that were never added. Delete on request within 7 days.

## Safety rules for every group

- **Under 18s never join.** The age check stops them in the app. Moderators remove anyone who says they are under 18.
- **Crisis steps.** A post about self-harm or suicide: the moderator replies within the hour if online, sends the crisis line and the local emergency number (998 in the UAE), and messages the person privately. They never argue in the group.
- **Medical questions.** Moderators answer "Ask your doctor or pharmacist" and point to the app's Medicines screen. No dosing advice in the group.
- **No selling.** No vape, pouch or "safer product" sales or links. Remove on sight.
- **Pregnancy and heart-disease users** get the same doctor-first message as in the app.
- **Leaving is easy.** Pin "You are free to leave at any time" in each group.

## What to count (no tracking in the app)

The app keeps its no-analytics promise. The team counts by hand from the CRM and WhatsApp:

- Requests a week, and how many got added within 7 days.
- People still in a group after 30 days.
- Crisis posts a month and time to first reply.

## Later

- **In-app group chat** for people who want to keep their number private. The join screen already offers it as "Use the in-app chat instead", so build it before that button goes live, or hide the button.
- **Stories:** a moderated story feed, written by people at 30 days or more.
- **Buddy matching:** pair two people who started in the same week.
- **Mentors:** people at 90 days or more, after a short training.

## Open decisions for the owner

1. Which WhatsApp business number and who owns it.
2. Who the first moderators are, and who trains them.
3. Which server for Phase 2, and who looks after it.
4. Whether the in-app chat button stays visible before the chat exists.
