import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  Table,
  TableRow,
  TableCell,
  WidthType,
  ExternalHyperlink,
} from 'docx';
import { writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputPath = join(__dirname, '..', 'Dokumentacija_LifeBalanceTracker.docx');

const LIVE_URL = 'https://life-balance-tracker.vercel.app';

function heading(text, level = HeadingLevel.HEADING_1) {
  return new Paragraph({ text, heading: level, spacing: { before: 280, after: 120 } });
}

function body(text, bold = false) {
  return new Paragraph({
    spacing: { after: 160, line: 360 },
    children: [new TextRun({ text, size: 24, bold, font: 'Calibri' })],
  });
}

function bullet(text) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 80 },
    children: [new TextRun({ text, size: 24, font: 'Calibri' })],
  });
}

function linkParagraph(label, url) {
  return new Paragraph({
    spacing: { after: 120 },
    children: [
      new TextRun({ text: `${label}: `, size: 24, bold: true, font: 'Calibri' }),
      new ExternalHyperlink({
        link: url,
        children: [
          new TextRun({ text: url, size: 24, color: '0563C1', underline: {}, font: 'Calibri' }),
        ],
      }),
    ],
  });
}

const doc = new Document({
  creator: 'Life Balance Tracker',
  title: 'Life Balance Tracker - ПНУВ',
  description: 'Документација за дополнителна задача по ПНУВ',
  sections: [
    {
      properties: {},
      children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
          children: [
            new TextRun({
              text: 'Life Balance Tracker',
              size: 44,
              bold: true,
              color: '4338CA',
              font: 'Calibri',
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 80 },
          children: [
            new TextRun({
              text: 'Дополнителна задача по предметот ПНУВ',
              size: 28,
              italics: true,
              font: 'Calibri',
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 80 },
          children: [
            new TextRun({
              text: 'Дигитално решение инспирирано од HBSC студијата',
              size: 24,
              color: '64748B',
              font: 'Calibri',
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
          children: [
            new TextRun({ text: '[Име и Презиме]', size: 26, bold: true, font: 'Calibri' }),
            new TextRun({ text: '  |  ', size: 26, font: 'Calibri' }),
            new TextRun({ text: '[Индекс]', size: 26, font: 'Calibri' }),
            new TextRun({ text: '  |  ', size: 26, font: 'Calibri' }),
            new TextRun({ text: '[Датум]', size: 26, font: 'Calibri' }),
          ],
        }),

        heading('1. Вовед'),
        body(
          'Life Balance Tracker е веб-апликација развиена во рамки на дополнителната задача по предметот ПНУВ. Решението е инспирирано од меѓународната HBSC (Health Behaviour in School-aged Children) студија и е наменето за млади на возраст од 11 до 18 години.'
        ),
        body(
          'Целта на апликацијата е да им помогне на корисниците да воспостават поздрав баланс помеѓу дигиталниот и реалниот живот преку следење на секојдневни навики, анализа на податоци, персонализирани препораки и едукативни содржини.'
        ),

        heading('2. HBSC истражување и проблем'),
        body(
          'HBSC е меѓународно истражување спроведувано на секои четири години во повеќе од 50 земји, во кое учествува и Северна Мakedонија (од 2002). Студијата ги анализира здравјето, навиките и добросостојбата на деца на училишна возраст (11–15 години).'
        ),
        body('Избраниот проблем што го адресира апликацијата е:', true),
        bullet('Дигитална благосостојба и баланс помеѓу онлајн и офлајн живот'),
        bullet('Прекумерно време пред екран (screen time)'),
        bullet('Проблеми со квалитетот и времетраењето на сонот'),
        bullet('Недоволна физичка активност и социјална поврзаност'),

        body('Според HBSC 2021/22 податоци:', true),
        bullet('Околу 29% од адолесцентите пријавуваат проблеми со spienje'),
        bullet('Screen time расте со возраста на младите'),
        bullet('Социјалната поддршка и балансот помеѓу онлајн/офлајн активности се клучни фактори за ментално здравје'),

        body('Извори:', true),
        linkParagraph('MK HBSC Platform', 'https://www.mkhbsc.com/en/home/'),
        linkParagraph('HBSC International', 'https://hbsc.org/'),
        linkParagraph('HBSC Data Browser', 'https://data-browser.hbsc.org/'),

        heading('3. Решение – Life Balance Tracker'),
        body('Целна група:', true),
        body('Ученици и млади на возраст од 11 до 18 години.'),

        body('Како функционира:', true),
        body(
          'Корисникот секојдневно внесува податоци за screen time (часови), сон (часови), физичка активност (минути) и социјална интеракција (часови). Системот автоматски пресметува Digital Wellness Score (0–100) и генерира персонализирани препораки. Апликацијата нуди analytics, дневни предизвици, gamification (XP, нивоа, беџови), AI Wellness Coach и HBSC едукативен центар со споредба на корисниците со просечни HBSC показатели.'
        ),

        body('Очекуван impact:', true),
        bullet('Подигнување на свесноста за дигитална добросостојба'),
        bullet('Промовирање на здрави навики (сон, активност, социјализација)'),
        bullet('Едукација инспирирана од реални HBSC податоци'),
        bullet('Мотивација преку gamification и дневни предизвици'),

        heading('4. Функционалности'),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  children: [
                    new Paragraph({
                      children: [new TextRun({ text: 'Модул', bold: true, size: 22, font: 'Calibri' })],
                    }),
                  ],
                }),
                new TableCell({
                  children: [
                    new Paragraph({
                      children: [new TextRun({ text: 'Опис', bold: true, size: 22, font: 'Calibri' })],
                    }),
                  ],
                }),
              ],
            }),
            ...[
              ['Login / Register', 'Регистрација и најава на корисници'],
              ['Dashboard', 'Дневен внес на навики, Wellness Score, препораки, споредба со vršnici'],
              ['Analytics', 'Интерактивни графици – дневен, неделен, месечен приказ'],
              ['Achievements', 'XP поени, нивоа и 5 беџови за здрави навики'],
              ['Daily Challenges', 'Дневен предизвик со XP награда'],
              ['AI Wellness Coach', 'Персонализирана анализа и препораки'],
              ['HBSC Insights', 'Едукативен центар со HBSC статистики и статии'],
              ['Profile', 'Управување со профил, возраст, пол и статистики'],
            ].map(
              ([mod, desc]) =>
                new TableRow({
                  children: [
                    new TableCell({
                      children: [
                        new Paragraph({
                          children: [new TextRun({ text: mod, size: 22, font: 'Calibri' })],
                        }),
                      ],
                    }),
                    new TableCell({
                      children: [
                        new Paragraph({
                          children: [new TextRun({ text: desc, size: 22, font: 'Calibri' })],
                        }),
                      ],
                    }),
                  ],
                })
            ),
          ],
        }),

        new Paragraph({ spacing: { before: 240 } }),
        heading('5. Digital Wellness Score'),
        body(
          'Оценката (0–100) се пресметува врз основа на четири категории по 25 поени: screen time, сон, физичка активност и социјална интеракција.'
        ),
        bullet('80–100: Одличен баланс (зелена)'),
        bullet('50–79: Добар баланс (жолта)'),
        bullet('0–49: Потребно подобрување (црвена)'),

        heading('6. Техничка реализација'),
        body('Технологии:', true),
        bullet('React 19 + Vite'),
        bullet('Tailwind CSS 4'),
        bullet('Recharts (data visualization)'),
        bullet('React Router DOM'),
        bullet('Firebase Auth + Firestore (подготвено; demo режим со localStorage)'),
        bullet('Deploy: Vercel'),

        body(
          'Апликацијата е функционален prototype со модерен UI/UX, responziven dizajn, интерактивни графици и јасна логика на функционирање. Изворниот код е организиран во компоненти, страници, сервиси и utils слоеви со техничка документација во docs/ folderot.'
        ),

        heading('7. Пристап до проектот'),
        linkParagraph('Live demo', LIVE_URL),
        body(
          'Demo начин: Регистрирајте се со било кој email и лозинка – податоците се чуваат локално во прелистувачот.'
        ),
        body('Прилог во mail: GitHub репозиториум или ZIP folder со изворниот код (без node_modules).'),

        heading('8. Заклучок'),
        body(
          'Life Balance Tracker е оригинално дигитално решение кое ја поврзува информатиката со општествениот предизвик за добросостојба на младите, инспирирано од HBSC студијата. Проектот овозможува practically iskustvo vo razvoj na veb-aplikacija so opstestvena cel, so moznost za idni nadgradbi (Firebase production, mobilna aplikacija, AI integracija).'
        ),

        new Paragraph({
          spacing: { before: 400 },
          border: { top: { style: BorderStyle.SINGLE, size: 6, color: 'CBD5E1' } },
          children: [
            new TextRun({
              text: 'Забелешка: Вметнете 3–5 screenshots од апликацијата под секција 4 или 7 пред финално предавање.',
              size: 22,
              italics: true,
              color: '64748B',
              font: 'Calibri',
            }),
          ],
        }),
      ],
    },
  ],
});

const buffer = await Packer.toBuffer(doc);
writeFileSync(outputPath, buffer);
console.log(`Created: ${outputPath}`);
