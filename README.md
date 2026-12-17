# Broo – Löydä bro.

Kaverisovelluksen klikattava prototyyppi. Ei deittisovellus.

**Avaa puhelimessa:** https://atomilabslop.github.io/Broo/
iPhone: Safari → Jaa → Lisää Koti-valikkoon. Kotinäytön kuvakkeesta Broo aukeaa koko ruudulle ilman selaimen palkkeja.

- `index.html` – sovellus
- `ds.html` – design system -näyttämö (Urban Lime)
- `DESIGN-SYSTEM.md`, `CLAUDE.md` – säännöt ja ohjeet
- `tools/` – token-, paletti- ja Playwright/axe-testit

Tekninen pohja: vanilla HTML, CSS ja JS ilman frameworkia. Kaikki data tallentuu käyttäjän omaan selaimeen (`localStorage`, avain `bro-v1`); palvelinta ei ole.

Prototyypin päälähde on claude.ai-artefakti; tämä repo on sen julkaisukopio.

**Julkaisu:** `index.html` ja `ds.html` viittaavat tiedostoihin versiotunnisteella (`?v=…`). Vaihda tunniste jokaisessa julkaisussa, jotta kotinäyttöön lisätty Broo hakee uudet tiedostot eikä näytä vanhaa välimuistiversiota.
