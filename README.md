# Test Preparation

A web app for preparing for multiple-choice dentistry exams. The source tests are Word documents in a local `data` directory, which is not included in this repository. Their JSON versions, which the app uses, are in `src/data/tests`.

On the home page, you choose a subject and a variant to start a test. The test page (`/tests/<id>`) shows one question at a time. When you finish, it shows your score and the correct answers. Your progress is saved in the browser, so you can close the page and continue later from the home page.

To study before a test, open the answers page (`/tests/<id>/answers`) from the home page. It lists every question in the variant with the correct option marked.

## Getting started

You need [Bun](https://bun.sh) 1.5 and Node.js 20.9 or later.

```bash
bun install
bun dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Test data

The tests are in Russian and cover three subjects, with five variants of 100 questions each:

- `Дефекты зубов …`: dental defects and prosthetic treatment
- `Кариесология …`: cariology
- `Одонтогенные … ЧЛО`: odontogenic inflammatory diseases of the maxillofacial area

Each variant is one file, such as `src/data/tests/cariology-1.json`:

```json
{
  "id": "cariology-1",
  "subject": { "id": "cariology", "title": "Кариесология" },
  "variant": 1,
  "questions": [
    {
      "id": 1,
      "text": "…",
      "options": [
        { "id": "a", "text": "…" },
        { "id": "b", "text": "…" }
      ],
      "correctOptionId": "b"
    }
  ]
}
```

Questions have three to five options. Some options refer to others by position (`верно 1) и 3)`, mostly in `dental-defects-5`), so those questions need numbered options in their original order.

The source documents don't share one format. Any new conversion has to handle:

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
