# Changelog

All notable changes to this project are listed here, newest first.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- `carryover --version` prints the version.
- Tests for negation words and month names, translation memory files (TMX and TSV), and the HTML report and its escaping.

### Fixed
- "5 miljoen", "5 miljard" (Dutch) and "5 miliardi" (Italian) were read as 5, which gave a false alarm.
- "5 mil", "5 Tausend", "5 mille", "5 mila" and "5 duizend" now match "5 thousand". They were read as 5. Portuguese "mil milhões" is read as a billion.
- "5 millones de euros", "5 millions d’euros" and "5 milioni di euro" now match "5 million euros". They gave a false alarm.
- Some decimal amounts, such as "16.4 million", did not match the same amount written out, because the computer's arithmetic was off by a hair.
- Swiss amounts written with a curly apostrophe, such as CHF 1’234.50, were read as two numbers.
- "Don’t" and "isn’t" typed with a curly apostrophe, as Word does, were not seen as a "not". A lost "not" could go unnoticed.
- A `.tmx` file that uses single quotes gave "No segment pairs found", and codes such as `&#xA3;` (£) were not turned into the character.
- Files saved as UTF-16, which some translation tools and Windows programs do, could not be read. A pair of plain UTF-16 texts could be compared wrongly.
- `--html` was silently ignored for a translation memory. It now writes the report, with a row per segment.
- `--html`, `--from` or `--to` without a value was ignored, and a report that could not be saved ended in a crash with exit code 1. Both now give a plain message and exit code 2.

## [0.1.0] - 2026-10-06

First version. It checks that every number, date, amount and name in a text survives translation.

- Also checks measurements, scale words such as million and Mio., lost negations, and whole translation memory files.
- A one-page HTML report you can send to a translator (`--html`).
- A test set of planted errors in several languages, including Italian and Dutch.
