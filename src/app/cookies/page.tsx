import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal-doc";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Положение о cookie",
};

export default function CookiesPage() {
  return (
    <LegalDoc title="Положение о cookie">
      <p>
        Сайт {site.name} может использовать файлы cookie и сходные технологии
        для корректной работы витрины, корзины, аналитики и улучшения сервиса.
      </p>
      <p>
        Технические cookie необходимы для базовых функций сайта. Аналитические и
        маркетинговые cookie применяются только при наличии согласия
        пользователя, если такое согласие запрошено.
      </p>
      <p>
        Вы можете ограничить или удалить cookie в настройках браузера.
        Отключение части cookie может повлиять на работу сайта.
      </p>
      <p>
        Вопросы:{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>, тел.{" "}
        <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>.
      </p>
    </LegalDoc>
  );
}
