# Contract: assets and addresses

**Feature**: 005

## C5 · Where an asset lives

```text
public/assets/<kind>/<id>.<format>
```

`photograph` is `webp`; `line-art` is `svg`. Identifiers are lower-case with hyphens, unique across
all kinds, because content refers to an identifier and not to a path.

## C6 · How an identifier resolves

`src/app` looks the identifier up in the manifest and hands the resolved entry down. **No layer
assumes an extension**, which is FR-014, and the failure is loud: an unknown identifier throws during
the build, where `generateStaticParams` and the content validator already run, rather than becoming a
broken picture.

`assetAddress(asset: string): string` in `src/app/addresses.ts` is replaced by a lookup returning the
entry, so a caller gets the dimensions as well as the path and cannot get one without the other.

## C7 · What the build refuses

| Situation | Where it fails | Message names |
| --- | --- | --- |
| Content names an asset with no manifest entry | Build, at content validation | The asset and the content that referred to it |
| A manifest entry whose file is missing | `imagery:check` | The entry and the expected path |
| A file in `public/assets/` with no manifest entry | `imagery:check` | The file |
| A generated asset with no ledger entry | `imagery:check` | The asset |
| A fixture with a ledger entry | `imagery:check` | The asset |
| A file whose format is not `webp` or `svg` | `imagery:check` | The file and its format |
| A manifest out of step with the files | `imagery:check` | What differs |
| A ledger entry with no asset | `imagery:check` | Reported, not failed (FR-023) |
