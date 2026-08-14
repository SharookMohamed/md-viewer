# Malformed Markdown Edge Cases

## Unclosed Formatting

This has **bold that never closes

This has *italic that never closes

This has ~~strikethrough that never closes

This has `inline code that never closes

What about **bold *and italic** mixed badly*?

## Broken Table

| Header 1 | Header 2 |
|----------|
| cell 1 | cell 2 | extra cell |
| only one cell |

## Another Broken Table

| A |
|---|
| 1 |
| 2 |

## Empty Sections

###

##

## Heading with no content after it

## Consecutive Headings

### One
### Two
### Three

## Deeply Nested Lists

- Level 1
  - Level 2
    - Level 3
      - Level 4
        - Level 5
          - Level 6

1. First
   1. Nested first
      1. Double nested
         1. Triple nested

## Mixed List Types

- Bullet
  1. Numbered inside bullet
     - Bullet inside numbered inside bullet
  2. Back to numbered

## Code Block Without Language

```
just some code
with no language specified
```

## Special Characters

Here are some special chars: & < > " ' © ® ™ → ← ↑ ↓

What about HTML entities: &amp; &lt; &gt; &quot;

## Links Edge Cases

[Empty href]()
[](https://example.com)
<https://autolink.example.com>
[Normal link](https://example.com "with title")

## Blockquote Nesting

> Level 1
>> Level 2
>>> Level 3

> Blockquote with **bold** and *italic* and `code` and [link](https://example.com)

## Inline Formatting Combos

***bold italic***
**bold with `code` inside**
*italic with **bold** inside*
~~strikethrough with **bold** inside~~

## Paragraphs with Only Whitespace Between

First paragraph.


Second paragraph (two blank lines above).



Third paragraph (three blank lines above).

## Horizontal Rules Variants

---

***

___

## Just a Heading at the End
