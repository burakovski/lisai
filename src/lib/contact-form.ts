import { site } from "@/data/site";
import { validateContactEmailOrPhone } from "@/lib/contact-email-or-phone";
import {
  shouldValidateContactTextField,
  validateContactText,
} from "@/lib/contact-text-validation";

export type ContactVariantId =
  | "sessions"
  | "cooperation"
  | "products"
  | "feedback";

export type ContactField = {
  name: string;
  type: "text" | "email" | "tel" | "textarea" | "email_or_phone";
  label: string;
  required: boolean;
  placeholder?: string;
  autocomplete?: string;
};

export type ContactVariant = {
  modalTitle: string;
  modalDescription: string;
  emailSubject: string;
  submitLabel: string;
  fields: ContactField[];
};

export const contactFormVariants: Record<ContactVariantId, ContactVariant> = {
  sessions: {
    modalTitle: "Запись на личную сессию",
    modalDescription:
      "Расскажите о себе и удобном времени — Маргарита ответит для согласования сессии.",
    emailSubject: "Запись на личную сессию",
    submitLabel: "Записаться",
    fields: [
      { name: "name", type: "text", label: "Имя", required: true, autocomplete: "name" },
      {
        name: "email_or_phone",
        type: "email_or_phone",
        label: "Телефон или почта",
        required: true,
        autocomplete: "email",
      },
      {
        name: "city",
        type: "text",
        label: "Город",
        required: false,
        placeholder: "Например: Минск",
      },
      {
        name: "preferred_time",
        type: "text",
        label: "Предпочтительные даты и время",
        required: false,
        placeholder: "Удобные дни и интервал",
      },
      { name: "message", type: "textarea", label: "Коротко о запросе", required: false },
    ],
  },
  cooperation: {
    modalTitle: "Сотрудничество и мероприятия",
    modalDescription:
      "Приглашения на интервью, выступления, совместные проекты и другие предложения.",
    emailSubject: "Предложение о сотрудничестве",
    submitLabel: "Отправить",
    fields: [
      { name: "name_role", type: "text", label: "Имя и роль", required: true },
      { name: "organization", type: "text", label: "Организация / проект", required: false },
      {
        name: "email_or_phone",
        type: "email_or_phone",
        label: "Телефон или почта",
        required: true,
        autocomplete: "email",
      },
      { name: "message", type: "textarea", label: "Кратко о предложении", required: true },
    ],
  },
  feedback: {
    modalTitle: "Обратная связь",
    modalDescription:
      "Вопросы о Маргарите, Оракуле, продуктах и предложения команде — ответим с радостью.",
    emailSubject: "Обратная связь с главной",
    submitLabel: "Отправить",
    fields: [
      { name: "name", type: "text", label: "Имя", required: true, autocomplete: "name" },
      {
        name: "email_or_phone",
        type: "email_or_phone",
        label: "Телефон или почта",
        required: true,
        autocomplete: "email",
      },
      {
        name: "message",
        type: "textarea",
        label: "Вопрос или предложение",
        required: true,
      },
    ],
  },
  products: {
    modalTitle: "Продукты и заказы",
    modalDescription: "Вопросы об авторских продуктах, заказах и доставке.",
    emailSubject: "Вопрос о продуктах и заказе",
    submitLabel: "Написать",
    fields: [
      { name: "name", type: "text", label: "Имя", required: true, autocomplete: "name" },
      {
        name: "email_or_phone",
        type: "email_or_phone",
        label: "Телефон или почта",
        required: true,
        autocomplete: "email",
      },
      {
        name: "order_number",
        type: "text",
        label: "Номер заказа",
        required: false,
        placeholder: "Если уже оформляли заказ",
      },
      { name: "message", type: "textarea", label: "Вопрос", required: true },
    ],
  },
};

export const contactFormSuccess = {
  title: "Спасибо за обращение",
  text: "Свяжемся с вами в ближайшее время",
  homeLabel: "На главную",
} as const;

export const contactCards: {
  variant: ContactVariantId;
  title: string;
  text: string;
  ctaLabel: string;
}[] = [
  {
    variant: "feedback",
    title: "Обратная связь и вопросы",
    text: "Вопросы о пространстве Маргариты, Оракуле, заказах и ваши предложения команде.",
    ctaLabel: "Написать",
  },
  {
    variant: "cooperation",
    title: "Общение и сотрудничество",
    text: "Приглашения на мероприятия, интервью, выступления, совместные проекты и другие предложения.",
    ctaLabel: "Связаться",
  },
  {
    variant: "products",
    title: "Продукты и заказы",
    text: "Вопросы об авторских продуктах Маргариты, заказах, доставке и приобретении.",
    ctaLabel: "Написать",
  },
];

export function validateContactSubmission(
  variant: ContactVariantId,
  fields: Record<string, string>,
): { ok: true } | { ok: false; errors: Record<string, string> } {
  const config = contactFormVariants[variant];
  if (!config) {
    return { ok: false, errors: { _form: "unknown_variant" } };
  }

  if (fields.company?.trim()) {
    return { ok: true };
  }

  const errors: Record<string, string> = {};

  for (const field of config.fields) {
    const value = (fields[field.name] ?? "").trim();
    if (field.required && !value) {
      errors[field.name] = "Заполните поле";
      continue;
    }
    if (!value) continue;
    if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errors[field.name] = "Укажите корректный email";
    }
    if (field.type === "tel" && value.replace(/\D/g, "").length < 7) {
      errors[field.name] = "Укажите корректный номер";
    }
    if (field.type === "email_or_phone") {
      const hint = validateContactEmailOrPhone(value, {
        required: field.required,
      });
      if (hint) errors[field.name] = hint;
    }
    if (shouldValidateContactTextField(field.name, field.type)) {
      const hint = validateContactText(value, {
        required: field.required,
        fieldName: field.name,
      });
      if (hint) errors[field.name] = hint;
    }
  }

  if (fields.consent !== "1") {
    errors.consent = "Нужно согласие на обработку данных";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return { ok: true };
}

export function formatContactEmailBody(
  variant: ContactVariantId,
  fields: Record<string, string>,
): string {
  const config = contactFormVariants[variant];
  const lines = [
    `Новое обращение с сайта: ${config.modalTitle}`,
    `Контакт: ${site.email}`,
    "",
    "---",
  ];

  for (const field of config.fields) {
    const value = (fields[field.name] ?? "").trim();
    if (value) lines.push(`${field.label}: ${value}`);
  }

  return lines.join("\n");
}