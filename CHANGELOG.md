# Changelog

## 0.2.1

- The node and its trigger each carry their own name in their n8n search details.

## 0.2.0

- Removed the email, product listing and ad copy actions: Skryvo no longer writes them.
- Content › Find looks for articles and posts; the email, listing and ad kinds are gone.
- New events to start from: a lead marked, a channel that needs reconnecting, an approval waiting, an inbox message
  that needs a person, and a post taking off.

## 0.1.2

- Add a brand says what it uses: no monthly allowance.
- A post's status can be `needs_account`: it was scheduled before its channel was connected, and goes out once the
  account is there.

## 0.1.1

- Published from GitHub Actions through npm trusted publishing, with signed provenance; no npm token is stored.

## 0.1.0

- The Skryvo node: accounts, ads, articles, brands, the calendar, channels, earlier content, emails, listings,
  pictures, posts and results, usable as a tool by AI agents.
- The Skryvo Trigger node: post published or failed, article ready or failed, results ready; subscribes and
  unsubscribes its own webhook and checks each delivery's signature.
