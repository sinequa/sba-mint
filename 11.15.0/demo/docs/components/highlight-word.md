# Highlight Word

A pipe that splits a text into chunks and flags the ones matching a word, so a template can highlight them.

## Imports

```ts
import { HighlightWordPipe } from "@sinequa/atomic-angular";
```

## Basic usage

`highlightWord` returns an array of chunks, each with a `text` and a `match` flag. Render them in a loop and style the matching ones. The match is case-insensitive.

<demo-highlight-word-basic></demo-highlight-word-basic>

```html
@for (chunk of name | highlightWord: searchText; track $index) {
  <span [class.font-bold]="chunk.match">{{ chunk.text }}</span>
}
```

## Accents are ignored

Latin diacritics are stripped on both the text and the word before matching, so `cafe` finds `Café` and `café` finds `Cafe`. The chunks carry the text without its accents.

<demo-highlight-word-accents></demo-highlight-word-accents>

```html
@for (chunk of 'Café' | highlightWord: 'cafe'; track $index) {
  <span [class.font-bold]="chunk.match">{{ chunk.text }}</span>
}
```

## Composed characters (ES-33176)

Stripping accents goes through the decomposed form (NFD), which also splits characters whose mark is outside the Latin range, such as the Japanese `グ` (U+30B0) into `ク` (U+30AF) and the dakuten U+3099. The text is recomposed (NFC) afterwards, so the mark stays attached to its character instead of being highlighted as a separate chunk. A decomposed query still matches a composed value.

<demo-highlight-word-composed></demo-highlight-word-composed>

```html
@for (chunk of 'グーグル' | highlightWord: 'グ'; track $index) {
  <span [class.font-bold]="chunk.match">{{ chunk.text }}</span>
}
```

## API Reference

### HighlightWordPipe (`highlightWord`)

| Method                                                    | Returns                  | Description                                                                                                                                       |
| --------------------------------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `transform(value: string, word: string, clipBy?: number)` | `HighlightWords.Chunk[]` | Returns `HighlightWords.Chunk[]` (`{ text, match }`). Latin accents are ignored; the text is recomposed in NFC. `clipBy` limits the leading text. |
