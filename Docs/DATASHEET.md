# Datasheet (data + media)

See `src/lib/data/*` + `public/media/media.json`. 

| Entity | File | Bilingual | Notes |
|---|---|---|---|
| site | `src/lib/data/site.ts` | partial | name, url, contact placeholder, theme, og, logo, personal=true, company=false, sampleMediaNote |
| person | `src/lib/data/person.ts` | yes | `Rizal Hakim`, ship welder, no `worksFor`, no `company`, `hasCredential: []`, `knowsAbout`, `knowsLanguage`, portrait |
| services | `src/lib/data/services.ts` | yes | 6 items; honest scope |
| projects | `src/lib/data/projects.ts` | yes | sample; replaceable; ; `CreativeWork` |
| certifications | `src/lib/data/certifications.ts` | yes | `[]`; real only; scans replaceable |
| navigation | `src/lib/data/navigation.ts` | uses i18n keys | no dead links; no testimonials |
| media | `public/media/media.json` | alt en/id | slot,file,width,height,license,credit,sample,replaceableName |
| i18n | `src/lib/i18n/dictionaries.ts` | en+id full | no em dash; no emojis |

**Media manifest** + stable slots; replaceable. **Honest sample.** . 

No em dash. 
