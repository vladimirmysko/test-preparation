import cariology1 from "./cariology-1.json";
import cariology2 from "./cariology-2.json";
import cariology3 from "./cariology-3.json";
import cariology4 from "./cariology-4.json";
import cariology5 from "./cariology-5.json";
import dentalDefects1 from "./dental-defects-1.json";
import dentalDefects2 from "./dental-defects-2.json";
import dentalDefects3 from "./dental-defects-3.json";
import dentalDefects4 from "./dental-defects-4.json";
import dentalDefects5 from "./dental-defects-5.json";
import odontogenicInflammation1 from "./odontogenic-inflammation-1.json";
import odontogenicInflammation2 from "./odontogenic-inflammation-2.json";
import odontogenicInflammation3 from "./odontogenic-inflammation-3.json";
import odontogenicInflammation4 from "./odontogenic-inflammation-4.json";
import odontogenicInflammation5 from "./odontogenic-inflammation-5.json";

export type Test = {
  id: string;
  subject: { id: string; title: string };
  variant: number;
  questions: {
    id: number;
    text: string;
    options: { id: string; text: string }[];
    correctOptionId: string;
  }[];
};

export const tests: Test[] = [
  dentalDefects1,
  dentalDefects2,
  dentalDefects3,
  dentalDefects4,
  dentalDefects5,
  cariology1,
  cariology2,
  cariology3,
  cariology4,
  cariology5,
  odontogenicInflammation1,
  odontogenicInflammation2,
  odontogenicInflammation3,
  odontogenicInflammation4,
  odontogenicInflammation5,
];
