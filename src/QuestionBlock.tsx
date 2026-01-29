import React from "react";

type Question = {
  id: number;
  text: string;
  type: "single" | "multiple" | "text";
  options?: string[];
};

type Props = {
  index: number;
  question: Question;
  value: string | string[] | null;
  onChange: (questionId: number, value: string | string[]) => void;
};

export default function QuestionBlock({ index, question, value, onChange }: Props) {
  const { id, text, type, options = [] } = question;

  return (
    <div style={{border: '1px solid #ddd', padding: 12, marginBottom: 8}}>
      <div style={{fontWeight: 600}}>Вопрос {index + 1}:</div>
      <div style={{marginBottom: 8}}>{text}</div>

      {type === "text" && (
        <div>
          <input
            style={{width: '100%', padding: 8}}
            value={typeof value === "string" ? value : ""}
            onChange={(e) => onChange(id, e.target.value)}
            placeholder="Ответ"
            aria-label={`Ответ на вопрос №${index + 1}`}
          />
        </div>
      )}

      {type === "single" && (
        <ul style={{listStyle: 'none', paddingLeft: 0}}>
          {options.map((opt, i) => (
            <li key={i} style={{marginBottom: 6}}>
              <label style={{display: 'flex', alignItems: 'center', gap: 8}}>
                <input
                  type="radio"
                  name={`q-${id}`}
                  checked={value === opt}
                  onChange={() => onChange(id, opt)}
                />
                <span>{opt}</span>
              </label>
            </li>
          ))}
        </ul>
      )}

      {type === "multiple" && (
        <ul style={{listStyle: 'none', paddingLeft: 0}}>
          {options.map((opt) => {
            const arr = Array.isArray(value) ? value : [];
            const checked = arr.includes(opt);

            return (
              <li key={opt} style={{marginBottom: 6}}>
                <label style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      const next = checked ? arr.filter((v) => v !== opt) : [...arr, opt];
                      onChange(id, next);
                    }}
                  />
                  <span>{opt}</span>
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
