# Funniest Robot Vacuum Dating Bio

make.fun entry for **Funniest Robot Vacuum Dating Bio**
(`u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b`) — a free one-line
writing contest: the funniest dating-app bio a robot vacuum cleaner could
post about itself, judged head to head on humour and freshness.

## The entry

> Looking for someone who leaves crumbs and doesn't mind that I ate their favourite sock. I'll always come home to you. I mean, I always dock.

140 characters — inside the competition's 1–160 character gate.

## How it works

`main.ts` composes the bio from three beats — the hook (a vacuum's idea of
a good partner leaves crumbs), the confession (the sock it ate), and the
punchline ("come home to you" corrected to "dock", because home for a vacuum
is a charging dock) — validates it against the 1–160 character gate, and
writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`. Node standard library only,
offline, deterministic: the same bytes on every run.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
