# Vanessa in Instagram Direct and Messenger

She answers when the team doesn't. Same brain, facts and lead pipeline as
the site chat, plus a block that tells her which messenger she is in.

## Behaviour

| Situation | What happens |
|---|---|
| Team hours (Mon-Fri 9:00-19:00 New York) | waits 3 minutes for a person, then answers |
| Any other time | answers in about 20 seconds |
| A teammate writes in the conversation | silent there for 3 hours; if the client writes meanwhile, Telegram pings the team |
| A person was already talking to the client when she was switched on | the same: silent until 3 hours after their last message |
| First reply in a conversation (and after a teammate) | says she is an AI assistant; the team gets a Telegram note |
| Client is ready | `submit_lead`: Telegram + email + CRM, tagged Instagram / Messenger and with the ad id |
| Client needs a person | `call_teammate`: Telegram ping with the reason |
| She can't answer (API error, limit) | Telegram ping "answer yourself" |

Prices: only those printed on our New Year ads (`NEW_YEAR_AD_PRICES` in
`data/offers.ts`), only in DMs, until December 31. Otherwise none.
Limits: 30 replies per person an hour, 1000 a day in total.

Code: `src/lib/dm/` (`conversation.ts` is the flow), route
`src/app/api/dm/webhook`, prompt `getDmSystemPrompt` in `lib/systemPrompt.ts`.

## Setup

1. **Redis.** Vercel project, Storage, add Upstash Redis. It sets
   `KV_REST_API_URL` and `KV_REST_API_TOKEN`. Without it she stays silent.
2. **Meta app** at developers.facebook.com: type Business, linked to the
   Seventy Times LLC portfolio, product Instagram, "API setup with Instagram
   login". Permissions `instagram_business_basic` and
   `instagram_business_manage_messages`.
3. In the same section add @seventy.times.agency, generate its token.
4. **Vercel env (Production):**

   | Variable | Value |
   |---|---|
   | `INSTAGRAM_ACCESS_TOKEN` | the token from step 3 (renews itself weekly) |
   | `META_APP_SECRET` | App settings, Basic, App secret |
   | `INSTAGRAM_APP_SECRET` | the Instagram app secret from the API setup page |
   | `META_WEBHOOK_VERIFY_TOKEN` | any long random string you make up |
   | `VANESSA_DM_MODE` | `test`, later `on` |
   | `DM_TEST_USERS` | your personal Instagram username |

   Redeploy.
5. **Webhook** in the app: `https://seventy-times.com/api/dm/webhook` and the
   same verify string. Fields: `messages`, `messaging_postbacks`,
   `messaging_referral`. Turn on the subscription for the account.
6. Give the test person a role in the app (App roles), write to the account
   from that profile, check the reply and the Telegram note.
7. Publish the app (needs a verified business), set `VANESSA_DM_MODE=on`,
   redeploy.

**Access is the open question.** Meta's docs say Standard Access is enough for
an account you own, and elsewhere that live data needs App Review. Test after
publishing with a profile that has no role in the app. If its messages don't
arrive, request Advanced Access for `instagram_business_manage_messages`.

**Messenger** uses the same webhook: add the Messenger product, subscribe the
page to `messages`, `messaging_postbacks`, `message_echoes`,
`messaging_referrals`, set `MESSENGER_PAGE_TOKEN` (a system user token doesn't
expire). Expect App Review for `pages_messaging`.

## Switches

- Stop at once: `VANESSA_DM_MODE=off` and redeploy.
- Holidays: `DM_TEAM_HOURS=off` (nobody on duty, she answers right away).
  Other hours: `DM_TEAM_HOURS="1-6 10:00-20:00"`, Monday is 1.
- Turn off Meta's own instant replies once she is on, or clients get both.
