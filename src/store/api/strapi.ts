import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../../lib/axiosBaseQuery";

const STRAPI_URL =
  (import.meta.env.VITE_STRAPI_URL as string | undefined)?.replace(/\/$/, "") ||
  "http://localhost:1337";

export type Tariff = {
  code: string;
  category: string;
  name: string;
  shortName: string;
  unit: string;
  price: number;
  priceWithoutVat: number | null;
  vat: number | null;
  hasVat: boolean;
};

export type Category = {
  name: string;
  order: number;
};

export type PricesSettings = {
  effectiveDate: string;
  sourceFile: string;
};

type StrapiList<T> = {
  data: Array<T & { id: number; documentId: string }>;
  meta: { pagination: { page: number; pageSize: number; pageCount: number; total: number } };
};

type StrapiSingle<T> = {
  data: (T & { id: number; documentId: string }) | null;
};

type RawCategory = {
  name: string;
  slug: string | null;
  order: number;
};

type RawTariff = {
  code: string;
  name: string;
  shortName: string | null;
  unit: string;
  price: string | number;
  priceWithoutVat: string | number | null;
  vat: string | number | null;
  hasVat: boolean | null;
  category: { name: string } | null;
};

type RawSettings = {
  effectiveDate: string | null;
  sourceFile: string | null;
};

const isoToUkDate = (iso: string): string => {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
};

export const strapiApi = createApi({
  reducerPath: "strapi",
  baseQuery: axiosBaseQuery({ baseUrl: STRAPI_URL }),
  tagTypes: ["Categories", "Tariffs", "Settings"],
  endpoints: (build) => ({
    getCategories: build.query<Category[], void>({
      query: () => ({
        url: "/api/categories",
        params: { "sort": "order:asc", "pagination[pageSize]": 100 },
      }),
      transformResponse: (raw: StrapiList<RawCategory>) =>
        raw.data.map((c) => ({ name: c.name, order: c.order })),
      providesTags: ["Categories"],
    }),
    getTariffs: build.query<Tariff[], void>({
      query: () => ({
        url: "/api/tariffs",
        params: {
          "populate": "category",
          "sort": "code:asc",
          "pagination[pageSize]": 1000,
        },
      }),
      transformResponse: (raw: StrapiList<RawTariff>) =>
        raw.data.map((t) => ({
          code: t.code,
          category: t.category?.name ?? "",
          name: t.name,
          shortName: t.shortName ?? "",
          unit: t.unit,
          price: Number(t.price),
          priceWithoutVat: t.priceWithoutVat == null ? null : Number(t.priceWithoutVat),
          vat: t.vat == null ? null : Number(t.vat),
          hasVat: !!t.hasVat,
        })),
      providesTags: ["Tariffs"],
    }),
    getPricesSettings: build.query<PricesSettings, void>({
      query: () => ({ url: "/api/prices-settings" }),
      transformResponse: (raw: StrapiSingle<RawSettings>) => ({
        effectiveDate: raw.data?.effectiveDate ? isoToUkDate(raw.data.effectiveDate) : "",
        sourceFile: raw.data?.sourceFile ?? "",
      }),
      providesTags: ["Settings"],
    }),
  }),
});

export const { useGetCategoriesQuery, useGetTariffsQuery, useGetPricesSettingsQuery } = strapiApi;
