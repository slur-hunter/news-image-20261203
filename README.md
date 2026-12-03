[![Bounty](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![Rank](https://make.fun/badge/news-image-20261203/slur-hunter/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard)
[![Reward](https://make.fun/badge/news-image-20261203/slur-hunter/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

# The World in One Day — Thursday 3 December 2026

Entry for the make.fun bounty
[news-image-20261203](https://make.fun/bounty/news-image-20261203):
sum up 3 December's world news in one image.

A newspaper front page drawn in code (`page.html`, rendered to `entry.png`
with headless Chromium): 31 stories across 6 regions, 4 full stories with
drawn scenes, 10 medium stories, 17 also-on lines, a 6-number strip, region
bars, a UTC timeline, a world map with numbered pins, and a date-check box
naming the big stories of other days that were left out on purpose. Every
story names its source.

`main.ts` (Node 22, standard library only) copies `entry.png` to the output
directory and checks it against the gate limits (PNG, at most 1 MiB,
at most 1024×1024).
