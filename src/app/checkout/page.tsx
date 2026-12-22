"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { MenuSelect } from "@/components/menu-select";
import { PhoneInput } from "@/components/phone-input";
import {
  PostalSuggestInput,
  type PostalSuggest,
} from "@/components/postal-suggest-input";
import byPostalLookup from "@/data/by-postal-lookup.json";
import { formatPrice, type Product } from "@/data/products";
import { site } from "@/data/site";
import { useCart } from "@/lib/cart";
import {
  BY_REGIONS,
  COUNTRIES,
  formatCheckoutCity,
  formatCheckoutRegion,
  formatEmail,
  formatPersonName,
  formatPostalCode,
  validateCheckoutCity,
  validateCheckoutRegion,
  validateEmail,
  validatePersonName,
  validatePhone,
  validatePostalCode,
  validateStreetAddress,
} from "@/lib/checkout-validation";

const fieldClass =
  "w-full border border-[color:var(--line)] bg-white px-4 py-3.5 text-[0.95rem] text-[color:var(--ink)] outline-none transition placeholder:text-[color:var(--muted)] focus:border-[color:var(--accent)] md:text-[1.05rem]";

const fieldErrorClass =
  "w-full border border-[color:var(--accent)] bg-white px-4 py-3.5 text-[0.95rem] text-[color:var(--ink)] outline-none transition placeholder:text-[color:var(--muted)] focus:border-[color:var(--accent)] md:text-[1.05rem]";

const labelClass = "mb-2 block text-sm font-medium text-[color:var(--ink)]";

const errorClass = "mt-1.5 text-sm text-[color:var(--accent)]";

function ReqMark() {
  return (
    <span className="text-[color:var(--accent)]" aria-hidden>
      *
    </span>
  );
}

type PostalHit = { c: string; r: string };
const postalMap = byPostalLookup as Record<string, PostalHit>;

const BY_POSTAL_ITEMS: PostalSuggest[] = Object.entries(postalMap).map(
  ([zip, hit]) => ({
    zip,
    city: hit.c,
    region: hit.r,
  }),
);

function unitWeightKg(product: Product) {
  if (!product.needsShipping) return 0;
  if (product.category === "oracle") return 0.5;
  return 0.2;
}

function formatWeightKg(kg: number) {
  return `${kg.toLocaleString("ru-BY", {
    maximumFractionDigits: 2,
  })} кг`;
}

function productImage(product: Product) {
  return product.image ?? product.gallery?.[0];
}

type FormState = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  country: string;
  region: string;
  city: string;
  postalCode: string;
  address: string;
  apartment: string;
  comment: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  country: "BY",
  region: "",
  city: "",
  postalCode: "",
  address: "",
  apartment: "",
  comment: "",
};

const CHECKOUT_DRAFT_KEY = "lisay-checkout-draft-v1";
const ORDER_SEQ_KEY = "lisay-order-seq-v1";
const ORDER_RECEIPT_KEY = "lisay-order-receipt-v1";

type OrderReceipt = {
  number: number;
  dateLabel: string;
  payment: string;
  totalLabel: string;
  email: string;
  addressLabel: string | null;
  comment: string;
  recipientName: string;
  phone: string;
  items: Array<{ title: string; qty: number; priceLabel: string }>;
};

function formatShippingAddress(form: FormState) {
  const country =
    COUNTRIES.find((c) => c.value === form.country)?.label ?? form.country;
  const lineCity = [form.postalCode.trim(), form.city.trim()]
    .filter(Boolean)
    .join(", ");
  const lineStreet = [
    form.address.trim(),
    form.apartment.trim() ? `кв. ${form.apartment.trim()}` : "",
  ]
    .filter(Boolean)
    .join(", ");
  return [country, form.region.trim(), lineCity, lineStreet]
    .filter(Boolean)
    .join("\n");
}

function writeOrderReceipt(receipt: OrderReceipt) {
  try {
    sessionStorage.setItem(ORDER_RECEIPT_KEY, JSON.stringify(receipt));
  } catch {
    /* ignore */
  }
}

function readOrderReceipt(): OrderReceipt | null {
  try {
    const raw = sessionStorage.getItem(ORDER_RECEIPT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as OrderReceipt;
    if (!parsed || typeof parsed.number !== "number") return null;
    return {
      ...parsed,
      items: Array.isArray(parsed.items) ? parsed.items : [],
    };
  } catch {
    return null;
  }
}

function buildOrderShareText(receipt: OrderReceipt) {
  const items = Array.isArray(receipt.items) ? receipt.items : [];
  const itemsBlock =
    items.length > 0
      ? items
          .map(
            (item, i) =>
              `${i + 1}. ${item.title} — ${item.qty} × ${item.priceLabel}`,
          )
          .join("\n")
      : "—";

  const details = [
    `🧾 Заказ № ${receipt.number}`,
    `📅 Дата: ${receipt.dateLabel}`,
    `💳 Оплата: ${receipt.payment}`,
    `💰 Итого: ${receipt.totalLabel}`,
  ];
  if (receipt.recipientName) {
    details.push(`👤 Получатель: ${receipt.recipientName}`);
  }
  if (receipt.phone) details.push(`📞 Телефон: ${receipt.phone}`);
  if (receipt.email) details.push(`✉️ E-mail: ${receipt.email}`);
  if (receipt.addressLabel) {
    details.push(`📍 Адрес:\n${receipt.addressLabel}`);
  }
  if (receipt.comment.trim()) {
    details.push(`💬 Комментарий: ${receipt.comment.trim()}`);
  }

  return [
    `🌐 ${site.url}`,
    "",
    `🛒 Состав заказа:\n${itemsBlock}`,
    "",
    details.join("\n"),
    "",
    `По вопросам: ${site.email}`,
  ].join("\n");
}

function readCheckoutDraft(): Partial<FormState> {
  try {
    const raw = localStorage.getItem(CHECKOUT_DRAFT_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Partial<FormState>;
    const { comment: _ignored, ...draft } = parsed;
    return draft;
  } catch {
    return {};
  }
}

function writeCheckoutDraft(form: FormState) {
  const { comment: _ignored, ...draft } = form;
  try {
    localStorage.setItem(CHECKOUT_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    /* ignore */
  }
}

function draftHasUsableData(draft: Partial<FormState>) {
  return Boolean(
    draft.firstName?.trim() ||
      draft.lastName?.trim() ||
      draft.phone?.trim() ||
      draft.email?.trim() ||
      draft.city?.trim() ||
      draft.postalCode?.trim() ||
      draft.region?.trim() ||
      draft.address?.trim() ||
      draft.apartment?.trim(),
  );
}

function nextOrderNumber() {
  let n = 1048;
  try {
    const raw = localStorage.getItem(ORDER_SEQ_KEY);
    if (raw) {
      const prev = Number.parseInt(raw, 10);
      if (Number.isFinite(prev) && prev >= 1000) n = prev + 1;
    }
  } catch {
    /* ignore */
  }
  try {
    localStorage.setItem(ORDER_SEQ_KEY, String(n));
  } catch {
    /* ignore */
  }
  return n;
}

function formatOrderDate(date = new Date()) {
  return date.toLocaleDateString("ru-BY", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function CheckoutPage() {
  const router = useRouter();
  const { lines, total, count, clear } = useCart();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>(
    {},
  );
  const [submitted, setSubmitted] = useState(false);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [shareHint, setShareHint] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [draftReady, setDraftReady] = useState(false);
  const phoneValueRef = useRef(form.phone);

  const needsShipping = lines.some((line) => line.product.needsShipping);
  const weightKg = lines.reduce(
    (sum, line) => sum + unitWeightKg(line.product) * line.qty,
    0,
  );

  const regionOptions = useMemo(
    () => BY_REGIONS.map((r) => ({ value: r, label: r })),
    [],
  );

  const countryOptions = useMemo(
    () => COUNTRIES.map((c) => ({ value: c.value, label: c.label })),
    [],
  );

  useEffect(() => {
    const draft = readCheckoutDraft();
    if (draftHasUsableData(draft)) {
      setForm((prev) => ({ ...prev, ...draft, comment: "" }));
      if (typeof draft.phone === "string") {
        phoneValueRef.current = draft.phone;
      }
    }
    setMounted(true);
    setDraftReady(true);
  }, []);

  useEffect(() => {
    if (!draftReady || submitted) return;
    writeCheckoutDraft(form);
  }, [form, draftReady, submitted]);

  useEffect(() => {
    if (!mounted) return;
    if (lines.length === 0 && !submitted) {
      router.replace("/cart");
    }
  }, [mounted, lines.length, submitted, router]);

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function markTouched(key: keyof FormState) {
    setTouched((prev) => ({ ...prev, [key]: true }));
  }

  function validateAll(next = form): FieldErrors {
    const nextErrors: FieldErrors = {};
    const first = validatePersonName(next.firstName, "firstName");
    if (first) nextErrors.firstName = first;
    const last = validatePersonName(next.lastName, "lastName");
    if (last) nextErrors.lastName = last;
    const phone = validatePhone(next.phone);
    if (phone) nextErrors.phone = phone;
    const email = validateEmail(next.email);
    if (email) nextErrors.email = email;

    if (needsShipping) {
      if (!next.country) nextErrors.country = "Заполните поле";
      const postal = validatePostalCode(next.postalCode, next.country);
      if (postal) nextErrors.postalCode = postal;
      const region = validateCheckoutRegion(next.region, next.country);
      if (region) nextErrors.region = region;
      const city = validateCheckoutCity(next.city, next.country);
      if (city) nextErrors.city = city;
      const address = validateStreetAddress(next.address);
      if (address) nextErrors.address = address;
    }

    return nextErrors;
  }

  function showError(key: keyof FormState) {
    return touched[key] || submitted ? errors[key] : undefined;
  }

  function applyPostalPick(item: PostalSuggest) {
    setForm((prev) => ({
      ...prev,
      postalCode: item.zip,
      city: item.city,
      region: item.region,
    }));
    setErrors((prev) => ({
      ...prev,
      postalCode: undefined,
      city: undefined,
      region: undefined,
    }));
  }

  function applyPostalLookup(code: string, country: string) {
    if (country !== "BY" || code.length !== 6) return;
    const hit = postalMap[code];
    if (!hit) return;
    applyPostalPick({ zip: code, city: hit.c, region: hit.r });
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validateAll();
    setErrors(nextErrors);
    setTouched({
      firstName: true,
      lastName: true,
      phone: true,
      email: true,
      country: true,
      region: true,
      city: true,
      postalCode: true,
      address: true,
    });
    if (Object.keys(nextErrors).length > 0) return;
    writeCheckoutDraft(form);
    const snapshotItems = lines.map((line) => ({
      title: line.product.listTitle ?? line.product.title,
      qty: line.qty,
      priceLabel: formatPrice(line.product.price, line.product.currency),
    }));
    const nextReceipt: OrderReceipt = {
      number: nextOrderNumber(),
      dateLabel: formatOrderDate(),
      payment: "Банковская карта",
      totalLabel: formatPrice(total, "BYN"),
      email: form.email.trim(),
      addressLabel: needsShipping ? formatShippingAddress(form) : null,
      comment: form.comment.trim(),
      recipientName: [form.firstName.trim(), form.lastName.trim()]
        .filter(Boolean)
        .join(" "),
      phone: form.phone.trim(),
      items: snapshotItems,
    };
    writeOrderReceipt(nextReceipt);
    setReceipt(nextReceipt);
    setSubmitted(true);
    clear();
  }

  async function copyOrderData() {
    const current = receipt ?? readOrderReceipt();
    if (!current) return;
    const text = buildOrderShareText(current);
    try {
      await navigator.clipboard.writeText(text);
      setShareHint("Текст заказа скопирован");
      window.setTimeout(() => setShareHint(null), 2500);
    } catch {
      setShareHint("Не удалось скопировать — попробуйте ещё раз");
      window.setTimeout(() => setShareHint(null), 2500);
    }
  }

  if (!mounted || (lines.length === 0 && !submitted)) {
    return (
      <div className="mx-auto w-full max-w-[1680px] px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
        <p className="text-[0.95rem] text-[color:var(--ink-soft)] md:text-[1.05rem]">
          Загрузка…
        </p>
      </div>
    );
  }

  if (submitted && receipt) {
    return (
      <div className="mx-auto flex min-h-[calc(100svh-5.25rem)] w-full max-w-[1680px] flex-col justify-center px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
        <div className="mx-auto w-full max-w-lg text-center">
          <img
            src="/icons/order-success.svg"
            alt=""
            width={120}
            height={225}
            className="mx-auto h-36 w-auto md:h-44"
          />
          <h1 className="type-title mt-8 text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] text-[color:var(--ink)]">
            Заказ успешно оформлен
          </h1>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
            Пусть то, что вы выбрали, станет ещё одним шагом навстречу себе.
          </p>

          <dl className="mt-10 grid w-full gap-5 border-y border-[color:var(--line)] py-8 text-left sm:grid-cols-2">
            <div>
              <dt className="text-sm text-[color:var(--muted)]">Номер заказа</dt>
              <dd className="mt-1 text-[1.05rem] font-medium tabular-nums text-[color:var(--ink)]">
                № {receipt.number}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-[color:var(--muted)]">Дата</dt>
              <dd className="mt-1 text-[1.05rem] font-medium text-[color:var(--ink)]">
                {receipt.dateLabel}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-[color:var(--muted)]">Способ оплаты</dt>
              <dd className="mt-1 text-[1.05rem] font-medium text-[color:var(--ink)]">
                {receipt.payment}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-[color:var(--muted)]">Итого</dt>
              <dd className="mt-1 text-[1.05rem] font-medium tabular-nums text-[color:var(--ink)]">
                {receipt.totalLabel}
              </dd>
            </div>
            {receipt.addressLabel ? (
              <div className="col-span-full min-w-0">
                <dt className="text-sm text-[color:var(--muted)]">Адрес</dt>
                <dd className="mt-1 w-full break-words text-[1.05rem] font-medium text-[color:var(--ink)]">
                  {receipt.addressLabel.split("\n").join(", ")}
                </dd>
              </div>
            ) : null}
            {receipt.comment ? (
              <div className="col-span-full min-w-0">
                <dt className="text-sm text-[color:var(--muted)]">
                  Комментарий к заказу
                </dt>
                <dd className="mt-1 w-full whitespace-pre-line break-words text-[1.05rem] font-medium text-[color:var(--ink)]">
                  {receipt.comment}
                </dd>
              </div>
            ) : null}
          </dl>

          <div className="mt-10 text-left">
            <h2 className="type-title text-[clamp(1.35rem,3vw,1.75rem)] text-[color:var(--ink)]">
              Что дальше?
            </h2>
            <ul className="mt-6 space-y-6">
              <li>
                <p className="font-medium text-[color:var(--ink)]">
                  Подтверждение заказа
                </p>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
                  Информация о заказе отправлена на{" "}
                  <span className="break-all text-[color:var(--accent)]">
                    {receipt.email}
                  </span>
                  .
                </p>
              </li>
              <li>
                <p className="font-medium text-[color:var(--ink)]">
                  Подготовка к отправке
                </p>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
                  Мы подготовим ваш заказ и сообщим на{" "}
                  <span className="break-all text-[color:var(--accent)]">
                    {receipt.email}
                  </span>
                  , когда он будет передан в доставку.
                </p>
              </li>
            </ul>
          </div>

          <div className="mt-10 flex w-full flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => void copyOrderData()}
              className="ripple-rect ripple-rect--on-dark type-nav inline-flex w-full flex-1 items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-7 py-3.5 text-white"
            >
              <span className="relative z-[1] whitespace-nowrap">
                Копировать данные
              </span>
            </button>
            <Link
              href="/"
              className="ripple-rect type-nav inline-flex w-full flex-1 items-center justify-center border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)]"
            >
              <span className="relative z-[1] whitespace-nowrap">На главную</span>
            </Link>
          </div>
          {shareHint && mounted
            ? createPortal(
                <div
                  role="status"
                  className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex justify-center px-5 md:px-10 lg:px-14"
                >
                  <p className="w-full max-w-lg bg-[color:var(--ink-soft)] px-5 py-3.5 text-center text-sm text-white shadow-[0_-2px_8px_rgba(26,15,18,0.08)]">
                    {shareHint}
                  </p>
                </div>,
                document.body,
              )
            : null}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1680px] px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
      <h1 className="type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
        Оформление
      </h1>

      <form
        onSubmit={onSubmit}
        noValidate
        autoComplete="on"
        className="mt-12 flex flex-wrap items-start gap-10 md:mt-16 lg:gap-14 xl:gap-20"
      >
        <div className="flex min-w-0 flex-[1_1_28rem] flex-col gap-12 md:gap-14">
          <section>
            <h2 className="type-title text-[clamp(1.5rem,3vw,2rem)] text-[color:var(--ink)]">
              Получатель
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="firstName">
                  Имя <ReqMark />
                </label>
                <input
                  id="firstName"
                  name="given-name"
                  autoComplete="given-name"
                  autoCapitalize="words"
                  className={showError("firstName") ? fieldErrorClass : fieldClass}
                  value={form.firstName}
                  onChange={(e) => {
                    const v = formatPersonName(e.target.value);
                    setField("firstName", v);
                    setErrors((prev) => ({
                      ...prev,
                      firstName: validatePersonName(v, "firstName") ?? undefined,
                    }));
                  }}
                  onInput={(e) => {
                    const v = formatPersonName(
                      (e.target as HTMLInputElement).value,
                    );
                    setField("firstName", v);
                  }}
                  onBlur={() => markTouched("firstName")}
                />
                {showError("firstName") && (
                  <p className={errorClass}>{showError("firstName")}</p>
                )}
              </div>
              <div>
                <label className={labelClass} htmlFor="lastName">
                  Фамилия <ReqMark />
                </label>
                <input
                  id="lastName"
                  name="family-name"
                  autoComplete="family-name"
                  autoCapitalize="words"
                  className={showError("lastName") ? fieldErrorClass : fieldClass}
                  value={form.lastName}
                  onChange={(e) => {
                    const v = formatPersonName(e.target.value);
                    setField("lastName", v);
                    setErrors((prev) => ({
                      ...prev,
                      lastName: validatePersonName(v, "lastName") ?? undefined,
                    }));
                  }}
                  onInput={(e) => {
                    const v = formatPersonName(
                      (e.target as HTMLInputElement).value,
                    );
                    setField("lastName", v);
                  }}
                  onBlur={() => markTouched("lastName")}
                />
                {showError("lastName") && (
                  <p className={errorClass}>{showError("lastName")}</p>
                )}
              </div>
              <div>
                <label className={labelClass} htmlFor="phone">
                  Телефон <ReqMark />
                </label>
                <PhoneInput
                  id="phone"
                  name="tel"
                  value={form.phone}
                  invalid={Boolean(showError("phone"))}
                  onChange={(next) => {
                    phoneValueRef.current = next;
                    setField("phone", next);
                    setErrors((prev) => ({
                      ...prev,
                      phone:
                        validatePhone(next, undefined, {
                          allowIncomplete: true,
                        }) ?? undefined,
                    }));
                  }}
                  onBlur={() => {
                    markTouched("phone");
                    setErrors((prev) => ({
                      ...prev,
                      phone:
                        validatePhone(phoneValueRef.current) ?? undefined,
                    }));
                  }}
                />
                {showError("phone") && (
                  <p className={errorClass}>{showError("phone")}</p>
                )}
              </div>
              <div>
                <label className={labelClass} htmlFor="email">
                  E-mail <ReqMark />
                </label>
                <input
                  id="email"
                  name="email"
                  type="text"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  lang="en"
                  className={showError("email") ? fieldErrorClass : fieldClass}
                  value={form.email}
                  onChange={(e) => {
                    const v = formatEmail(e.target.value);
                    setField("email", v);
                    setErrors((prev) => ({
                      ...prev,
                      email: validateEmail(v) ?? undefined,
                    }));
                  }}
                  onInput={(e) => {
                    const v = formatEmail((e.target as HTMLInputElement).value);
                    setField("email", v);
                  }}
                  onBlur={() => markTouched("email")}
                />
                {showError("email") && (
                  <p className={errorClass}>{showError("email")}</p>
                )}
              </div>
            </div>
          </section>

          {needsShipping && (
            <section>
              <h2 className="type-title text-[clamp(1.5rem,3vw,2rem)] text-[color:var(--ink)]">
                Адрес для отправления
              </h2>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="country">
                    Страна <ReqMark />
                  </label>
                  <MenuSelect
                    id="country"
                    name="country"
                    autoComplete="country"
                    required
                    value={form.country}
                    options={countryOptions}
                    onChange={(value) => {
                      setField("country", value);
                      setField("postalCode", "");
                      if (value !== "BY") {
                        setField("region", "");
                      }
                      markTouched("country");
                    }}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="city">
                    Город / населённый пункт <ReqMark />
                  </label>
                  {form.country === "BY" ? (
                    <PostalSuggestInput
                      id="city"
                      name="address-level2"
                      autoComplete="address-level2"
                      mode="city"
                      invalid={Boolean(showError("city"))}
                      className={
                        showError("city") ? fieldErrorClass : fieldClass
                      }
                      value={form.city}
                      onChange={(raw) => {
                        setField("city", raw);
                        setErrors((prev) => ({
                          ...prev,
                          city:
                            validateCheckoutCity(raw, "BY") ?? undefined,
                        }));
                      }}
                      onPick={applyPostalPick}
                      onBlur={() => {
                        markTouched("city");
                        setErrors((prev) => ({
                          ...prev,
                          city:
                            validateCheckoutCity(form.city, "BY") ?? undefined,
                        }));
                      }}
                    />
                  ) : (
                    <input
                      id="city"
                      name="address-level2"
                      autoComplete="address-level2"
                      className={
                        showError("city") ? fieldErrorClass : fieldClass
                      }
                      value={form.city}
                      onChange={(e) => {
                        const v = formatCheckoutCity(
                          e.target.value,
                          form.country,
                        );
                        setField("city", v);
                        setErrors((prev) => ({
                          ...prev,
                          city:
                            validateCheckoutCity(v, form.country) ?? undefined,
                        }));
                      }}
                      onBlur={() => markTouched("city")}
                    />
                  )}
                  {showError("city") && (
                    <p className={errorClass}>{showError("city")}</p>
                  )}
                </div>
                <div>
                  <label className={labelClass} htmlFor="postalCode">
                    Индекс <ReqMark />
                  </label>
                  {form.country === "BY" ? (
                    <PostalSuggestInput
                      id="postalCode"
                      name="postal-code"
                      autoComplete="postal-code"
                      mode="postal"
                      items={BY_POSTAL_ITEMS}
                      placeholder="220000"
                      invalid={Boolean(showError("postalCode"))}
                      className={
                        showError("postalCode") ? fieldErrorClass : fieldClass
                      }
                      value={form.postalCode}
                      onChange={(raw) => {
                        const code = formatPostalCode(raw, "BY");
                        setField("postalCode", code);
                        setErrors((prev) => ({
                          ...prev,
                          postalCode:
                            validatePostalCode(code, "BY") ?? undefined,
                        }));
                        applyPostalLookup(code, "BY");
                      }}
                      onPick={applyPostalPick}
                      onBlur={() => markTouched("postalCode")}
                    />
                  ) : (
                    <input
                      id="postalCode"
                      name="postal-code"
                      autoComplete="postal-code"
                      inputMode="numeric"
                      className={
                        showError("postalCode") ? fieldErrorClass : fieldClass
                      }
                      value={form.postalCode}
                      onChange={(e) => {
                        const code = formatPostalCode(
                          e.target.value,
                          form.country,
                        );
                        setField("postalCode", code);
                        setErrors((prev) => ({
                          ...prev,
                          postalCode:
                            validatePostalCode(code, form.country) ??
                            undefined,
                        }));
                      }}
                      onBlur={() => markTouched("postalCode")}
                    />
                  )}
                  {showError("postalCode") && (
                    <p className={errorClass}>{showError("postalCode")}</p>
                  )}
                </div>
                <div>
                  <label className={labelClass} htmlFor="region">
                    Область / регион <ReqMark />
                  </label>
                  {form.country === "BY" ? (
                    <MenuSelect
                      id="region"
                      name="address-level1"
                      autoComplete="address-level1"
                      required
                      value={form.region}
                      options={regionOptions}
                      placeholder="Выберите область"
                      onChange={(value) => {
                        setField("region", value);
                        setErrors((prev) => ({
                          ...prev,
                          region:
                            validateCheckoutRegion(value, "BY") ?? undefined,
                        }));
                        markTouched("region");
                      }}
                    />
                  ) : (
                    <input
                      id="region"
                      name="address-level1"
                      autoComplete="address-level1"
                      className={
                        showError("region") ? fieldErrorClass : fieldClass
                      }
                      value={form.region}
                      onChange={(e) => {
                        const v = formatCheckoutRegion(
                          e.target.value,
                          form.country,
                        );
                        setField("region", v);
                        setErrors((prev) => ({
                          ...prev,
                          region:
                            validateCheckoutRegion(v, form.country) ?? undefined,
                        }));
                      }}
                      onBlur={() => markTouched("region")}
                    />
                  )}
                  {showError("region") && (
                    <p className={errorClass}>{showError("region")}</p>
                  )}
                </div>
                <div className="sm:col-span-2 grid gap-5 sm:grid-cols-[minmax(0,1fr)_8.5rem]">
                  <div>
                    <label className={labelClass} htmlFor="address">
                      Улица, дом <ReqMark />
                    </label>
                    <input
                      id="address"
                      name="street-address"
                      autoComplete="street-address"
                      className={
                        showError("address") ? fieldErrorClass : fieldClass
                      }
                      value={form.address}
                      onChange={(e) => {
                        const v = e.target.value;
                        setField("address", v);
                        setErrors((prev) => ({
                          ...prev,
                          address: validateStreetAddress(v) ?? undefined,
                        }));
                      }}
                      onBlur={() => markTouched("address")}
                    />
                    {showError("address") && (
                      <p className={errorClass}>{showError("address")}</p>
                    )}
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="apartment">
                      Кв. / офис
                    </label>
                    <input
                      id="apartment"
                      name="address-line2"
                      autoComplete="address-line2"
                      className={fieldClass}
                      value={form.apartment}
                      onChange={(e) => setField("apartment", e.target.value)}
                      onInput={(e) =>
                        setField(
                          "apartment",
                          (e.target as HTMLInputElement).value,
                        )
                      }
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="comment">
                    Комментарий к заказу
                  </label>
                  <textarea
                    id="comment"
                    name="comment"
                    rows={3}
                    className={`${fieldClass} resize-y`}
                    value={form.comment}
                    onChange={(e) => setField("comment", e.target.value)}
                  />
                </div>
              </div>
            </section>
          )}

          {!needsShipping && (
            <section>
              <label className={labelClass} htmlFor="comment">
                Комментарий к заказу
              </label>
              <textarea
                id="comment"
                name="comment"
                rows={3}
                className={`${fieldClass} resize-y`}
                value={form.comment}
                onChange={(e) => setField("comment", e.target.value)}
              />
            </section>
          )}
        </div>

        <aside className="w-full basis-[22rem] shrink grow-0 border border-[color:var(--line)] bg-[color:var(--paper)] p-7 md:p-8 lg:sticky lg:top-28 xl:basis-[400px]">
          <h2 className="type-title text-[clamp(1.5rem,3vw,2rem)] text-[color:var(--ink)]">
            Ваш заказ
          </h2>

          <ul className="mt-6 space-y-5">
            {lines.map((line) => {
              const img = productImage(line.product);
              return (
                <li key={line.slug} className="flex gap-4">
                  <Link
                    href={`/catalog/${line.slug}`}
                    className="relative aspect-[520/659] w-16 shrink-0 overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper-soft)] sm:w-20"
                  >
                    {img ? (
                      <Image
                        src={img}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    ) : null}
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium leading-snug text-[color:var(--ink)]">
                      {line.product.listTitle ?? line.product.title}
                    </p>
                    <p className="mt-1 text-sm text-[color:var(--ink-soft)]">
                      {line.qty} ×{" "}
                      {formatPrice(line.product.price, line.product.currency)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <dl className="mt-8 space-y-3 border-t border-[color:var(--line)] pt-6 text-[0.95rem] text-[color:var(--ink-soft)] md:text-[1.05rem]">
            <div className="flex items-baseline justify-between gap-4">
              <dt>Товары</dt>
              <dd className="tabular-nums text-[color:var(--ink)]">{count}</dd>
            </div>
            {weightKg > 0 && (
              <div className="flex items-baseline justify-between gap-4">
                <dt>Вес</dt>
                <dd className="tabular-nums text-[color:var(--ink)]">
                  {formatWeightKg(weightKg)}
                </dd>
              </div>
            )}
            {needsShipping && (
              <div className="flex items-baseline justify-between gap-4">
                <dt>Доставка</dt>
                <dd className="text-[color:var(--ink)]">Белпочта</dd>
              </div>
            )}
            <div className="flex items-baseline justify-between gap-4">
              <dt>Итого</dt>
              <dd className="type-title text-[clamp(1.5rem,3vw,2rem)] tabular-nums text-[color:var(--ink)]">
                {formatPrice(total, "BYN")}
              </dd>
            </div>
          </dl>

          <button
            type="submit"
            className="ripple-rect ripple-rect--on-dark type-nav mt-8 inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-7 py-3.5 text-white"
          >
            <span className="relative z-[1] whitespace-nowrap">
              Подтвердить заказ
            </span>
          </button>
          <Link
            href="/cart"
            className="ripple-rect type-nav mt-3 inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)]"
          >
            <span className="relative z-[1] whitespace-nowrap">
              Вернуться в корзину
            </span>
          </Link>
        </aside>
      </form>
    </div>
  );
}
