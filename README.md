# RandomAPI
## What's this?
This is an API i made for [RaspAPI ysws](https://raspapi.hackclub.com). This API will provides you a random joke, or fact.

## Quick start

```bash
bun install
bun start
```

## How it works?
There are several endpoints for this:

| Endpoint | Method | Description |
|----------|---------|-------------|
| / | GET | Returns API information |
| /joke | GET | Returns a random joke |
| /fact | GET | Returns a random fact |
| /echo | POST | Echoes back a message |
| /docs | GET | API documentation |

## Credits

This project uses:

- [Useless Facts API](https://uselessfacts.jsph.pl/) for random facts.
- [Geek Joke API](https://geek-jokes.sameerkumar.website/) for random jokes.