# make.fun

Entry for the make.fun bounty [Get the most reposts and likes on make.fun's newest X posts](https://make.fun/bounty/makefun-x-reposts-02).

The posts are made by @rockendbnb on X, each a quote or direct reply to a different post of @makefunai. `POSTS.json` lists their addresses, and `main.ts` checks the list and copies it to the output directory for the gate.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
