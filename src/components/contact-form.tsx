"use client";

import type { SiteContent } from "@/lib/content";

type ContactFormProps = {
  contact: SiteContent["contact"];
};

export function ContactForm({ contact }: ContactFormProps) {
  return (
    <form
      className="card-surface space-y-6"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-muted">
          {contact.formTitle}
        </p>
        <h2 className="font-serif text-4xl leading-tight text-text">
          {contact.formTitle}
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field-group">
          <span>{contact.formFields[0]}</span>
          <input type="text" name="name" className="field-input" />
        </label>
        <label className="field-group">
          <span>{contact.formFields[1]}</span>
          <input type="email" name="email" className="field-input" />
        </label>
        <label className="field-group">
          <span>{contact.formFields[2]}</span>
          <input type="tel" name="telephone" className="field-input" />
        </label>
        <label className="field-group">
          <span>{contact.formFields[3]}</span>
          <input type="text" name="project-location" className="field-input" />
        </label>
      </div>

      <label className="field-group">
        <span>{contact.formFields[4]}</span>
        <textarea name="description" rows={6} className="field-input resize-none" />
      </label>

      <div className="grid gap-5 lg:grid-cols-2">
        <label className="field-group">
          <span>{contact.formFields[5]} ({contact.projectNatureOptions.join(", ")})</span>
          <select name="project-nature" className="field-input">
            {contact.projectNatureOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        <label className="field-group">
          <span>{contact.formFields[6]} ({contact.qualityOptions.join(", ")})</span>
          <select name="quality-level" className="field-input">
            {contact.qualityOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        <label className="field-group">
          <span>{contact.formFields[7]}</span>
          <input type="text" name="budget" className="field-input" />
        </label>

        <label className="field-group">
          <span>
            {contact.formFields[8]} ({contact.projectStageOptions.join(", ")})
          </span>
          <select name="project-stage" className="field-input">
            {contact.projectStageOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>

      <button type="submit" className="button-primary">
        {contact.primaryCta}
      </button>
    </form>
  );
}
