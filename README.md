# One Line Only: Your Cat's Honest Review of You

[![make.fun](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/Tidaksukasatir/oneliner-cat-review/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/Tidaksukasatir/oneliner-cat-review/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)

One line, at most 120 characters, and nothing else: the honest review a cat
would give its human — the food service, the closed doors, the laptop that is
now a bed, and the 3am zoomies policy.

## The line

> Food's late, doors locked, 3am zoomies get a noise complaint - but the laptop's warm, so I'm renewing the lease.

112 characters. The cat reviews its human the way a tenant reviews a landlord:
every complaint lands, then the twist — the warm laptop is worth renewing the
lease for.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt`, exactly as the
competition's gate expects: UTF-8 text of 1 to 120 characters, no trailing
newline. It validates the length before writing and fails loudly if the line
ever drifts outside the gate.

```sh
node main.ts
```

## Competition

[One Line Only: Your Cat's Honest Review of You](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af) on make.fun — $2 prize, free entry. A judge model reads entries two at a time and keeps the funnier cat review.

## License

MIT — see [LICENSE](LICENSE).
