export function questionFields(text, locale, values = [], fixed = {}) {
  const format = new Intl.NumberFormat(locale);
  return text.questions.map((question, index) => {
    const wrapper = document.createElement('label');
    wrapper.className = 'question';
    const label = document.createElement('span');
    label.textContent = question;
    const select = document.createElement('select');
    select.name = 'q' + (index + 1);
    select.append(new Option(text.choose, ''));
    text.scale.forEach((value, i) => select.append(new Option(
      i === 5 ? value : format.format(i + 1) + ' · ' + value, i === 5 ? 'na' : String(i + 1)
    )));
    const fixedAnswer = fixed[select.name];
    select.value = fixedAnswer?.value ?? values[index] ?? '';
    if (fixedAnswer) {
      select.disabled = true;
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = select.name;
      input.value = fixedAnswer.value;
      wrapper.append(input);
    }
    wrapper.append(label, select);
    if (fixedAnswer?.explanation) {
      const explanation = document.createElement('span');
      explanation.className = 'question-explanation note';
      explanation.textContent = fixedAnswer.explanation;
      wrapper.append(explanation);
    }
    return wrapper;
  });
}
