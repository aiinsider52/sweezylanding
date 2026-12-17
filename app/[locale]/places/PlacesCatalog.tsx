"use client";

import { useMemo, useState } from "react";
import type { TravelDestination } from "../../../data/travel-destinations";
import type { Locale } from "../../../lib/i18n";
import { PlaceCard } from "./PlaceCard";
import styles from "./travel.module.css";

type Category = "all" | TravelDestination["category"];
const categories: Category[] = ["all", "mountains", "lakes", "nature", "culture"];

export function PlacesCatalog({locale,destinations,labels,openLabel}:{locale:Locale;destinations:TravelDestination[];labels:string[];openLabel:string}) {
  const [activeCategory,setActiveCategory]=useState<Category>("all");
  const filtered=useMemo(()=>activeCategory==="all"?destinations:destinations.filter(place=>place.category===activeCategory),[activeCategory,destinations]);
  const resultLabel=locale==="uk"?`Знайдено: ${filtered.length}`:locale==="de"?`${filtered.length} Orte`:`${filtered.length} places`;

  return <>
    <div className={styles.filterBar}>
      <div className={styles.filters} role="group" aria-label={locale==="uk"?"Категорії місць":locale==="de"?"Ortskategorien":"Place categories"}>
        {categories.map((category,index)=><button key={category} type="button" aria-pressed={activeCategory===category} onClick={()=>setActiveCategory(category)}><span>{labels[index]}</span><small>{category==="all"?destinations.length:destinations.filter(place=>place.category===category).length}</small></button>)}
      </div>
      <p className={styles.resultsStatus} aria-live="polite">{resultLabel}</p>
    </div>
    <div className={styles.grid}>{filtered.map((place,index)=><PlaceCard key={place.slug} place={place} locale={locale} index={index} openLabel={openLabel} priority={index<2} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 40vw"/>)}</div>
  </>;
}
