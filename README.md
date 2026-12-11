# Ascent Practice

330 hand-written problems for quant research, quant ML and ML PhD interviews, as Markdown you can read right here on GitHub and as a searchable website (GitHub Pages).

Every problem has progressive hints, a solution built from first principles, the **thinking move** it trains, the tempting **trap**, and a **variation**. Each section is split by topic, and each topic into Easy, Medium and Hard.

| Section | Problems | Easy | Medium | Hard |
|---|---:|---:|---:|---:|
| [Probability](docs/probability/README.md) | 100 | 30 | 40 | 30 |
| [Combinatorics](docs/combinatorics/README.md) | 30 | 10 | 10 | 10 |
| [Linear Algebra (through ML)](docs/linear-algebra/README.md) | 50 | 15 | 20 | 15 |
| [ML & DL](docs/ml-dl/README.md) | 100 | 30 | 40 | 30 |
| [Brain Teasers](docs/brain-teasers/README.md) | 30 | 9 | 12 | 9 |
| [Miscellaneous](docs/miscellaneous/README.md) | 20 | 6 | 9 | 5 |
| [Numbers & Plots](docs/numbers-and-plots/README.md) | unlimited drills | | | |

Also: [How to practise](docs/how-to-use.md) · [Thinking moves](docs/thinking-moves.md)

## Publish the website

1. Push this repository to GitHub (branch `main`).
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds the site on every push. It appears at **https://spiritual-killer.github.io/QUANT/**.

The website turns practice into a game: XP, ranks from Intern to Legend, daily quests, streaks, boss problems, 26 achievements, a profile page, and Numbers & Plots drills. It also adds search, dark mode and rendered maths. Progress is saved in your browser and can be exported to another device.

## Preview locally

```bash
pip install -r requirements.txt
mkdocs serve
```

Then open http://127.0.0.1:8000.

## Layout

```
docs/
  README.md                 home page
  how-to-use.md             practice routine
  thinking-moves.md         16 moves, each linked to its problems
  <section>/README.md       section index (all topics)
  <section>/<topic>/README.md
  <section>/<topic>/<easy|medium|hard>/<problem>.md
  numbers-and-plots/        timed arithmetic and chart-reading drills
```

Problems are original or classic folklore, written in the style of the Green Book, *Heard on the Street* and *Fifty Challenging Problems in Probability*. They are not copied from those books.
