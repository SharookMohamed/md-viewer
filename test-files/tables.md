# Table Edge Cases

## Single Column

| Value |
|-------|
| A |
| B |
| C |

## Many Columns

| Col 1 | Col 2 | Col 3 | Col 4 | Col 5 | Col 6 | Col 7 | Col 8 |
|-------|-------|-------|-------|-------|-------|-------|-------|
| a1 | a2 | a3 | a4 | a5 | a6 | a7 | a8 |
| b1 | b2 | b3 | b4 | b5 | b6 | b7 | b8 |

## Empty Cells

| Name | Value | Notes |
|------|-------|-------|
| A | 1 | |
| B | | has no value |
| | 3 | has no name |

## Alignment

| Left | Center | Right |
|:-----|:------:|------:|
| L1 | C1 | R1 |
| L2 | C2 | R2 |
| L3 | C3 | R3 |

## Long Content in Cells

| Short | Very Long Column Header That Might Overflow | Another |
|-------|---------------------------------------------|---------|
| x | This cell contains a much longer piece of text that might cause the table to overflow on narrow screens | y |
| a | Short | b |

## Formatting Inside Tables

| Feature | Example |
|---------|---------|
| Bold | **bold text** |
| Italic | *italic text* |
| Code | `code text` |
| Link | [click here](https://example.com) |
| Strikethrough | ~~deleted~~ |
