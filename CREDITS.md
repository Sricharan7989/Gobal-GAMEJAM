# Asset credits

Every model in `public/models/`. **⚠️ TO CONFIRM** marks anything still to be
chased before the site goes public.

| Asset | Author | Source | Licence |
|---|---|---|---|
| `warrior.glb` | Quaternius | [RPG Character Pack](https://quaternius.com/packs/rpgcharacters.html) | CC0 [1] |
| `wizard.glb` | Quaternius | [RPG Character Pack](https://quaternius.com/packs/rpgcharacters.html) | CC0 [1] |
| `banner-by-quaternius-svyg8kzxjq.glb` | Quaternius | [poly.pizza/m/svYG8KZxjq](https://poly.pizza/m/svYG8KZxjq) [2] | ⚠️ TO CONFIRM |
| `chest-gold-by-quaternius-4jqkcghpuo.glb` | Quaternius | [poly.pizza/m/4jqKCGHpUO](https://poly.pizza/m/4jqKCGHpUO) [2] | ⚠️ TO CONFIRM |
| `well-by-quaternius-qlqnckyxxb.glb` | Quaternius | [poly.pizza/m/QlqncKYxXb](https://poly.pizza/m/QlqncKYxXb) [2] | ⚠️ TO CONFIRM |
| `pine-trees-by-quaternius-oytdty0fr6.glb` | Quaternius | [poly.pizza/m/oYtDty0fR6](https://poly.pizza/m/oYtDty0fR6) [2] | ⚠️ TO CONFIRM |
| `crown-by-poly-by-google-0seq0mn72s5.glb` | Poly by Google | [poly.pizza/m/0seQ0mn72s5](https://poly.pizza/m/0seQ0mn72s5) [2] | ⚠️ TO CONFIRM |
| `rock-by-poly-by-google-dmruyy1vxev.glb` | Poly by Google | [poly.pizza/m/dmRuyy1VXEv](https://poly.pizza/m/dmRuyy1VXEv) [2] | ⚠️ TO CONFIRM |
| `park-info-board-by-j-toastie-kujdbhpg3k.glb` | J-Toastie | [poly.pizza/m/KUjDbhPG3K](https://poly.pizza/m/KUjDbhPG3K) [2] | ⚠️ TO CONFIRM |
| `crypt-iron-gate.glb` | vinish.dev | [vinish.dev](https://vinish.dev/free-3d-models/) | CC BY 4.0 [3] |
| `tome-altar.glb` | vinish.dev | [vinish.dev](https://vinish.dev/free-3d-models/) | CC BY 4.0 [3] |
| `dwarven-brazier.glb` | vinish.dev (⚠️ TO CONFIRM author) | [vinish.dev](https://vinish.dev/free-3d-models/) | CC BY 4.0 [3] |
| `dwarven-floor-tile.glb` | vinish.dev (⚠️ TO CONFIRM author) | [vinish.dev](https://vinish.dev/free-3d-models/) | CC BY 4.0 [3] |
| `dwarven-guardian-statue.glb` | vinish.dev (⚠️ TO CONFIRM author) | [vinish.dev](https://vinish.dev/free-3d-models/) | CC BY 4.0 [3] |
| `dwarven-pillar.glb` | vinish.dev (⚠️ TO CONFIRM author) | [vinish.dev](https://vinish.dev/free-3d-models/) | CC BY 4.0 [3] |
| `dwarven-stair.glb` | vinish.dev (⚠️ TO CONFIRM author) | [vinish.dev](https://vinish.dev/free-3d-models/) | CC BY 4.0 [3] |
| `dwarven-throne.glb` | vinish.dev (⚠️ TO CONFIRM author) | [vinish.dev](https://vinish.dev/free-3d-models/) | CC BY 4.0 [3] |
| `dwarven-wall-section.glb` | vinish.dev (⚠️ TO CONFIRM author) | [vinish.dev](https://vinish.dev/free-3d-models/) | CC BY 4.0 [3] |
| `suit-of-armour.glb` | vinish.dev (⚠️ TO CONFIRM author) | [vinish.dev](https://vinish.dev/free-3d-models/) | CC BY 4.0 [3] |

## Evidence

1. The RPG Character Pack page states CC0. That these two files come from that
   pack is recorded in `CLAUDE.md`; the files carry no metadata of their own.
2. Author taken from the original filename. The link is built from the ID at
   the end of that filename and **has not been opened**: poly.pizza could not
   be loaded (certificate error). The files carry no licence metadata.
3. Author and licence are embedded in each file (`asset.copyright`). The
   vinish.dev page also states that all its models are CC BY 4.0, though these
   file titles were not found in the part of the page that could be read.

## Changes made to the models

CC BY asks for changes to be indicated. In the scene the vinish.dev models are
rescaled, repositioned, repeated and relit. The files may also have been
processed before they were added here.

## To chase

- [ ] Open each poly.pizza link above; check the title, author and licence
      version (7 models).
- [ ] If any is CC BY, add its licence to `assetCredits` in `lib/content.ts`.
- [ ] Confirm the author of the Dwarven kit pieces and the suit of armour.

No Kenney model is in `public/models/`, so Kenney is not credited. Add the
credit back if a Kenney asset ships.
