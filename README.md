# URBAC Lens

**NL:** Van Sentinel-rollen naar Defender XDR Unified RBAC (URBAC).
**EN:** From Sentinel roles to Defender XDR Unified RBAC (URBAC).

Live: https://jeroenw80.github.io/urbac-lens/

---

## Nederlands

URBAC Lens is een webtool die helpt bij de overstap van Sentinel-rollen (Azure RBAC) naar Defender XDR Unified RBAC. De tool is tweetalig (NL en EN) en draait volledig lokaal in je browser.

### Wat zit erin

1. **Mapping:** welke Sentinel-rol hoort bij welke Defender-rol, en wat blijft voorlopig Azure RBAC
2. **Defender built-in rollen:** wat elke rol mag en voor wie hij geschikt is
3. **Playbook-rollen:** de Azure-rollen rond playbooks en automation
4. **XDR + Sentinel scenario:** wat automatisch meekomt en wat je nog zelf moet doen, met een blok over meerdere tenants (MTO, governance relationships en Lighthouse)
5. **Scope-voorbeelden:** 14 voorbeelden voor Endpoint, Identity, Email, Sentinel en een MSSP-analist in een andere tenant
6. **Permissiecatalogus:** welke rol welke permissie heeft
7. **Rollen-analyse (CSV):** upload de export van je URBAC-rollen en zie risico's, gaten en wat elke rol wel en niet kan. Een klikbare toegangskaart toont welke groep via welke rol bij welke data sources en workspaces komt. Elke bevinding heeft een stappenplan: klik erop voor wat er aan de hand is, hoe je het oplost en hoe je het resultaat controleert. De uitkomst exporteer je naar Excel
8. **Waarom werkt het niet?:** diagnose per actie (18 acties) met de meest voorkomende oorzaken, en 14 veelvoorkomende problemen met stappen en bronnen

Op de overzichtspagina staat een knop **Bronnen** met de Microsoft-documentatie waarop de inhoud is gebaseerd.

### Privacy

- Alles draait in je browser. Er is geen server en er wordt niets geupload.
- De CSV die je laadt blijft in het geheugen van je browser en wordt niet opgeslagen.
- Alleen je taalkeuze (NL/EN) wordt lokaal onthouden.
- De Excel-export laadt de bibliotheek ExcelJS van cdn.jsdelivr.net. Alleen dit onderdeel heeft internet nodig.

### Zelf gebruiken

Open `index.html` in je browser. Een installatie is niet nodig.

### Let op

- Dit is een eigen project en **geen Microsoft-product**. Het is geen officiele Microsoft-documentatie.
- De inhoud is gecontroleerd tegen Microsoft Learn op 18 december 2026. Microsoft wijzigt deze documentatie regelmatig.
- Onderdelen als Sentinel in Unified RBAC, scope tags, Data operations en cloud scopes zitten in preview en kunnen veranderen.
- De ernst in de analyse en de scope-voorbeelden zijn een inschatting en niet in een tenant getest. Test altijd in je eigen tenant. Gebruik op eigen risico.

### Feedback

Mis je iets of klopt er iets niet meer? Maak een issue aan in deze repository.

---

## English

URBAC Lens is a web tool that helps with the move from Sentinel roles (Azure RBAC) to Defender XDR Unified RBAC. It is bilingual (NL and EN) and runs entirely in your browser.

### What is in it

1. **Mapping:** which Sentinel role maps to which Defender role, and what stays Azure RBAC for now
2. **Defender built-in roles:** what each role can do and who it suits
3. **Playbook roles:** the Azure roles around playbooks and automation
4. **XDR + Sentinel scenario:** what carries over automatically and what you still need to do, with a block on multiple tenants (MTO, governance relationships and Lighthouse)
5. **Scope examples:** 14 examples for Endpoint, Identity, Email, Sentinel and an MSSP analyst in another tenant
6. **Permission catalog:** which role has which permission
7. **Role analysis (CSV):** upload the export of your URBAC roles and see risks, gaps and what each role can and cannot do. A clickable access map shows which group reaches which data sources and workspaces through which role. Every finding has a fix plan: click it to see what is going on, how to fix it and how to check the result. Export the result to Excel
8. **Why does it not work?:** diagnosis per action (18 actions) with the most common causes, and 14 common problems with steps and sources

The overview page has a **Sources** button listing the Microsoft documentation the content is based on.

### Privacy

- Everything runs in your browser. There is no server and nothing is uploaded.
- The CSV you load stays in your browser's memory and is not stored.
- Only your language choice (NL/EN) is remembered locally.
- The Excel export loads the ExcelJS library from cdn.jsdelivr.net. Only this part needs internet access.

### Run it yourself

Open `index.html` in your browser. No installation needed.

### Please note

- This is a personal project and **not a Microsoft product**. It is not official Microsoft documentation.
- The content was checked against Microsoft Learn on 18 December 2026. Microsoft changes this documentation regularly.
- Features such as Sentinel in Unified RBAC, scope tags, Data operations and cloud scopes are in preview and may change.
- The severity in the analysis and the scope examples are estimates and were not tested in a tenant. Always test in your own tenant. Use at your own risk.

### Feedback

Missing something or something no longer correct? Open an issue in this repository.
