import type { Test } from "./index";

// Realistic data that is hard on the layout. Used only by the dev-only
// `/break-ui` page. Strings marked "real" come from the source tests.

const questions: Test["questions"] = [
  {
    // The longest question and the longest options (real).
    id: 1,
    text: "К врачу обратился больной 30 лет на следующий день после удаления зуба «мудрости» на нижней челюсти слева. Жалуется на ноющие боли в области оперативного вмешательства, усиливающиеся во время закрывания рта, приема пищи. Боль появилась через 1,5-2 часа после удаления. При осмотре лицо симметричное, поднижнечелюстные лимфоузлы болезненны. Рот открывает свободно. Лунка заполнена кровяным сгустком. 37 зуб интактный, перкуссия болезненна. Разрушенных зубов и зубов с кариозной полостью не обнаружено. Ваш диагноз:",
    options: [
      {
        id: "a",
        text: "Резко выраженная интоксикация, озноб, общая слабость, бледность кожных покровов, высокая температура тела, резкий отек и инфильтрация по ходу угловой и лицевой вен, резко болезненные и плотные тяжи, кожа над ними с синюшным оттенком",
      },
      {
        id: "b",
        text: "Более или менее выраженные воспалительные явления в железе. Периодически появляющиеся «слюнные колики»,боли, связанные с приемом пищи, обнаружение тени слюнного камня на рентгенограмме",
      },
      { id: "c", text: "Альвеолит" },
      { id: "d", text: "6" },
      { id: "e", text: "верно 1) и 3)" },
    ],
    correctOptionId: "a",
  },
  {
    // Words with no place to break: a missing space after a comma (real) and
    // long compound terms.
    id: 2,
    text: "Электроодонтодиагностика у иммунокомпрометированных пациентов, стоматоневрологические и рентгеноконтрастные исследования:",
    options: [
      { id: "a", text: "базис,кламмера,искусственные зубы" },
      { id: "b", text: "клинико-рентгенологической" },
      { id: "c", text: "окклюзионно-реставрационная,ортопантомограмма" },
      { id: "d", text: "стоматоневрологический/рентгеноконтрастный" },
    ],
    correctOptionId: "c",
  },
  {
    // The shortest question, with one-character options (real).
    id: 3,
    text: "Флюороз - это:",
    options: [
      { id: "a", text: "6" },
      { id: "b", text: "7" },
      { id: "c", text: "8" },
    ],
    correctOptionId: "b",
  },
  {
    // Symbols, markup characters, and a line break from Word.
    id: 4,
    text: "При pH < 5,5 & t° > 37 °C концентрация Ca²⁺ и PO₄³⁻ в слюне:\n(МКБ-10: K02.1, <b>K04.7</b>)",
    options: [
      { id: "a", text: "< 0,5 ммоль/л" },
      { id: "b", text: "≥ 1,5–2,0 ммоль/л &amp; выше" },
      { id: "c", text: "α-амилаза ↑, β-дефензины ↓" },
      { id: "d", text: "**не изменяется**" },
      { id: "e", text: "№ 3 по Black’у" },
    ],
    correctOptionId: "b",
  },
];

function createTest(
  subject: Test["subject"],
  variant: number,
  questionCount: number,
): Test {
  return {
    id: `worst-${subject.id}-${variant}`,
    subject,
    variant,
    questions: Array.from({ length: questionCount }, (_, index) => ({
      ...questions[index % questions.length],
      id: index + 1,
    })),
  };
}

const longSubject = {
  id: "worst-long",
  title:
    "Одонтогенные и неодонтогенные воспалительные заболевания челюстно-лицевой области: стоматоневрологические осложнения у иммунокомпрометированных пациентов",
};
const shortSubject = { id: "worst-short", title: "ТМО" };
const wordSubject = {
  id: "worst-word",
  title: "Рентгеноэлектроодонтодиагностика",
};

// Subjects with different numbers of variants, one far above the usual five.
export const worstCaseTests: Test[] = [
  ...Array.from({ length: 12 }, (_, index) =>
    createTest(longSubject, index + 1, 100),
  ),
  createTest(shortSubject, 1, 4),
  createTest(wordSubject, 1, 100),
  createTest(wordSubject, 2, 99),
];

// One subject, one variant, one question.
export const singleTests: Test[] = [
  createTest({ id: "worst-single", title: "ТМО" }, 1, 1),
];

// A whole question bank in one test.
export const hugeTests: Test[] = [
  createTest({ id: "worst-huge", title: "Полный банк вопросов" }, 2026, 1000),
];
