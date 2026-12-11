# Lexi 2.0 — схема відповіді (пропозиція)

TEST-057A · гілка `claude/test-057a-smart-learning` · основа: Leren.be 298 (`57508f09`).

**Production Worker не змінено.** `tools/ai-worker.js` байт-у-байт такий самий, як у 298. Тест `tests/lexi-schema-057a.cjs` перевіряє це через SHA-256. Зміни Worker — тільки окремим PR і з погодженням власника. Express чи Gemini не додавались, ліміти запитів не змінювались.

## Що вже працює на клієнті

`modules/lexi/schema.js` читає нові **необов'язкові** поля. Якщо Worker їх не надсилає (як зараз у production), відповідь показується так само, як у 298.

| Поле | Тип і межа | Як показується |
|---|---|---|
| `reply` | рядок ≤ 600 | як і раніше |
| `translation` | рядок ≤ 600 | як і раніше, у згорнутому блоці |
| `correction` | `{has_error, original, corrected, explanation, severity, error_type?}` | як і раніше |
| `error_type` | одне з: `word_order`, `inversion`, `verb_form`, `hebben_zijn`, `article`, `adjective`, `plural`, `spelling`, `vocabulary`, `preposition`, `punctuation`, `other` | використовується для зошита помилок; невідомі значення відкидаються |
| `rule` | рядок ≤ 240 | «Правило: …» |
| `example` | `{nl ≤ 200, translation ≤ 240}` | «Приклад: …» (`lang="nl"`) |
| `next_question` | рядок ≤ 200 | «Наступне питання: …» |
| `suggestions` | ≤ 3 рядки по ≤ 120 | **Ніколи не показуються самі:** лише в закритому блоці «Підказати варіанти відповіді». У тестах та іспитах (`exam: true`) відкидаються повністю: `send()` вмикає цей прапорець для `style: exam`, сцени `exam11` і фокусу `exam11`/`exam12`. Власне речення учня назад не пропонується |

Безпека рендеру: усі значення екрануються (`&<>"'`). Керувальні символи вирізаються, пробіли стискаються. HTML з відповіді моделі ніколи не вставляється як розмітка.

## Пропозиція для Worker (окремий PR, не застосовано)

Додати в системну інструкцію режиму `chat` такий текст (англійською, як інші інструкції Worker):

```
Optionally add these JSON fields when they help the learner (omit them otherwise):
"error_type": one of word_order|inversion|verb_form|hebben_zijn|article|adjective|plural|spelling|vocabulary|preposition|punctuation|other,
"rule": one short rule in the learner's interface language (max 240 chars),
"example": {"nl": one new Dutch sentence with the same rule, "translation": its translation},
"next_question": one short follow-up question in Dutch at the learner's level,
"suggestions": up to 3 short possible Dutch answers to next_question. Never include suggestions in exam or test mode.
```

`max_tokens` збільшувати не потрібно: нові поля короткі. Перевірка Worker має обрізати їх тими самими межами, що й `schema.js` (`LerenLexiSchema.SCHEMA`).

## Що Lexi отримує про учня

Для 2.0 рекомендовано надсилати лише `LerenSmart.aiSummary()`:
- рівень;
- до 3 слабких граматичних тем (теги на кшталт `omdat`, `perfectum`);
- до 5 нідерландських слів для практики.

Без імені, вільного тексту, відповідей учня, історії та id. Зараз клієнт 298 надсилає свій набір (`aiProfile()`: слабкі слова, останні помилки, слова на повторення). У TEST-057A його не змінено: перехід на `aiSummary()` варто робити разом із PR для Worker.
