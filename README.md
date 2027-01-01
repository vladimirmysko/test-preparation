# Test Preparation

A web app for preparing for multiple-choice dentistry exams. The source tests are Word documents in a local `data` directory, which will be converted into JSON for the app to use. The directory is not included in this repository.

The app is still the starter page, and the conversion has not been built yet.

## Getting started

You need [Bun](https://bun.sh) 1.5 and Node.js 20.9 or later.

```bash
bun install
bun dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Test data

The tests are in Russian and cover three subjects, with up to five variants each:

- `Дефекты зубов …`: dental defects and prosthetic treatment
- `Кариесология …`: cariology
- `Одонтогенные … ЧЛО`: odontogenic inflammatory diseases of the maxillofacial area

Questions have four or five options. The documents don't share one format, so the conversion has to handle:

- **Question markers:** `1.`, `1)`, `<q>`, or Word's automatic numbering, which is not part of the text.
- **Option markers:** `A)`, `A.`, `<A>`, `<a>`, or automatic numbering.
- **Correct answers:** marked inline (`<+B>`, `<+a>`, or a trailing `+`), listed in an answer key table at the end, or both.
- **Answer keys:** numbered (`1. B2. C`, `1-b2-c`) or a plain run of letters (`BBCA…`).
- **Mixed alphabets:** Cyrillic and Latin letters are used interchangeably, even between a test and its own key.
- **Duplicates:** some files are identical copies, and others are the same test in a different format.
- **Variant numbers:** the number in the file name doesn't always match the heading inside the document.

## Tech stack

- Next.js 16 (App Router)
- React 19 with the React Compiler
- TypeScript
- Tailwind CSS 4

## License

[MIT](LICENSE)
