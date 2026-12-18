// Bilingual data: NL + EN.

window.AppData = {



  // ---- Translations ----
  i18n: {
    nl: {
      langName: 'Nederlands',
      appTitle: 'URBAC Lens',
      appSubtitle: 'Van Sentinel-rollen naar Defender XDR Unified RBAC',

      tabOverview: 'Overzicht',
      tabMapping: '1. Sentinel → Defender Mapping',
      tabDefender: '2. Defender Built-in Rollen',
      tabPlaybooks: '3. Playbook Rollen',
      tabXdrPlus: '4. XDR + Sentinel scenario',
      tabScope: '5. Scope Voorbeelden',
      tabCatalog: '6. Permissie Catalogus',

      overviewTitle: "Waar deze tool voor is",
      overviewIntro: "Met deze tool zet je Sentinel-rollen (Azure RBAC) om naar Defender XDR Unified RBAC (URBAC). Je ziet welke rol waarmee overeenkomt, hoe je scope inricht en wat wel en niet automatisch meekomt. Een export van je URBAC-rollen laat je controleren op tabblad 7, en op tabblad 8 zie je waarom iets niet werkt. De uitkomst van de analyse kun je exporteren naar Excel.",
      statusBannerTitle: 'Status Sentinel / Defender RBAC, inhoud gecontroleerd op 18 december 2026',
      statusBanner: [
        '<strong>Unified RBAC wordt vanaf december 2026 automatisch ingeschakeld</strong> voor tenants (MC1537494). Bestaande rollen worden eerst geïmporteerd en ongeveer 30 dagen na de melding in de portal wordt het actief. Opt-out kan pas na activatie. Controleer de geïmporteerde rollen binnen die 30 dagen.',
        'Sentinel in de Azure portal wordt uitgefaseerd op <strong>31 maart 2027</strong> (verlengd van 1 juli 2026); daarna is Sentinel alleen nog beschikbaar in de Defender portal.',
        '<strong>Sentinel in Unified RBAC</strong> (met Import roles en row-level scoping) en de <strong>Data operations</strong>-permissies voor de data lake zijn in <strong>public preview</strong> (aangekondigd in maart 2026). Controleer de actuele status op Microsoft Learn voordat je advies geeft.',
        'Entra-rollen (Security Reader/Operator/Administrator) geven <strong>niet automatisch</strong> toegang tot Sentinel SIEM-data. Zie tabblad 4 voor wat wél en niet automatisch werkt.',
        '<strong>Playbook Operator, Automation Contributor en Workbook Contributor</strong> worden nog niet ondersteund in Unified RBAC en blijven voorlopig Azure RBAC.',
        '<strong>Meerdere tenants</strong> (MSSP of dochterbedrijven): cross-tenant delegated access via governance relationships is sinds 20 oktober 2026 algemeen beschikbaar, ook voor Sentinel. Zie het blok onderaan tabblad 4.',
      ],
      quickMappingTitle: 'Mapping',
      quickMappingDesc: 'Welke Sentinel-rol hoort bij welke Defender-rol, en wat blijft Azure RBAC.',
      quickScopeTitle: 'Scope Voorbeelden',
      quickScopeDesc: 'Persona-gebaseerde voorbeelden voor scoping (Endpoint, Identity, Email).',
      quickAnalyzeTitle: 'Rollen Analyse',
      quickAnalyzeDesc: 'Upload je URBAC-export en zie risico\u2019s, gaten en wat elke rol kan.',
      quickDiagnoseTitle: 'Waarom werkt het niet?',
      quickDiagnoseDesc: 'Kies een actie en zie de benodigde rechten en de meest voorkomende oorzaken.',

      descTitle: 'Rol Omschrijvingen',
      descSubtitle: 'Referentie van de huidige Sentinel rollen, scope en permissies.',
      mapTitle: 'Rol Mapping',
      mapSubtitle: 'Sentinel rol → Unified RBAC-equivalent, met indicatie of de rol in Unified RBAC ondersteund wordt. Voor Sentinel SIEM-data gebruik je een URBAC-rol (Import roles) of blijf je Azure RBAC gebruiken.',
      playbooksTitle: 'Playbook Rollen',
      defenderTitle: 'Defender Built-in Rollen',
      migrationPathTitle: 'Praktisch migratiepad',
      scopeTitle: 'Scope Voorbeelden',
      scopeIntro: "Scoping bepaalt <strong>wat</strong> een rol mag zien en doen, en <strong>op welke resources</strong>. In Defender XDR Unified RBAC combineer je een rol (de <em>permissies</em>) met een <em>assignment</em>: de <em>data sources</em> (welke services) en per workload een scope (device groups voor Endpoint, AD-domeinen voor Identity, cloud scopes voor Defender for Cloud, scope tags voor Sentinel). Deze voorbeelden zijn gecontroleerd tegen Microsoft Learn (18 december 2026) maar niet in een tenant getest. Valideer elke inrichting met een proefaccount.",
      scopeConceptsTitle: "Begrippen",
      scopePersonasTitle: 'Persona voorbeelden',
      scopePersonasSubtitle: "Klik op een persona voor uitleg en de stappen om het in te richten.",
      scopeMatrixTitle: "Overzicht per persona",
      scopeRulesTitle: "Let hierop",

      // XDR + Sentinel scenario
      xdrPlusTitle: 'Klant heeft al Defender XDR, wat verandert er als Sentinel erbij komt?',
      xdrPlusIntro: 'Veel klanten gebruiken al Defender XDR en onboarden <strong>Sentinel in de Defender portal</strong>. Bestaande Entra-rollen (Security Reader, Operator, Administrator) dekken de <em>XDR-data</em>, maar geven <em>niet automatisch</em> toegang tot Sentinel SIEM-data. Sentinel-incidenten, Sentinel-tabellen in Advanced Hunting en het Sentinel-menu vragen dezelfde rechten als in de Azure portal, óf Sentinel is per workspace geactiveerd in Unified RBAC (preview). De Azure-portalervaring voor Sentinel stopt op <strong>31 maart 2027</strong>.',
      xdrPlusAutomaticTitle: 'Wat werkt direct (zonder rolwijziging)',
      xdrPlusAutomatic: [
        'Bestaande XDR-rollen (Entra-rollen of Unified RBAC custom roles) blijven werken voor <strong>Defender XDR-data</strong>: incidenten, alerts en XDR-tabellen in Advanced Hunting.',
        'Gebruikers die Sentinel in de Azure portal mogen zien (Azure RBAC: Reader, Responder, Contributor) zien dezelfde Sentinel-data in de Defender portal; Sentinel-pagina’s respecteren ARM-rollen.',
        'Entra <strong>Global Reader, Security Reader, Security Operator en Security Administrator</strong> hebben leestoegang tot alle Sentinel data lake workspaces; Operator en Administrator mogen ook schrijven en jobs beheren.',
        'De geïntegreerde incidentenwachtrij en cross-domain correlatie verschijnen na onboarding zonder extra rolconfiguratie. Alerts met Sentinel SIEM als bron zijn alleen zichtbaar met Sentinel-rechten.',
      ],
      xdrPlusMulti: {
        "title": "Meerdere tenants: MTO, GDAP en Lighthouse",
        "intro": "Dit blok gaat over <strong>meerdere tenants</strong>: een MSSP met klanten, of een organisatie met dochterbedrijven in eigen tenants. Meerdere landen in <em>één</em> tenant en workspace los je op met Sentinel-scoping (tabblad 5).",
        "decideTitle": "Welke route past?",
        "decide": [
          "Meerdere landen of business units in één tenant en één workspace: <strong>Sentinel-scoping</strong> met scope tags (tabblad 5).",
          "Meerdere klanten of tenants, een partner zonder CSP-status of een eigen multitenant-organisatie: een <strong>governance relationship</strong> voor de toegang en de <strong>MTO-portal</strong> om over tenants heen te werken.",
          "Partner met CSP-status en GDAP via Partner Center: Microsoft Learn beschrijft dat nog voor Defender-data. Of CSP-partners ook de nieuwe route gebruiken, is niet beschreven (zie onderaan)."
        ],
        "noteLabel": "Let op",
        "cards": [
          {
            "title": "MTO-portal (multitenant management)",
            "text": "Eén plek om incidenten, alerts, hunting en detectieregels van meerdere tenants te bekijken en te beheren. Rollen per tenant bekijk, maak en importeer je er ook.",
            "note": "Geeft zelf geen toegang: je ziet en doet alleen wat elke tenant je toekent."
          },
          {
            "title": "Governance relationship (het GDAP-model)",
            "text": "Een goedgekeurde relatie tussen twee tenants. Analisten blijven hun eigen account gebruiken. De gekozen beveiligingsgroepen verschijnen in de klanttenant als remote tenant groups, en de klant kent daar Defender URBAC-rollen (ook custom) en Sentinel-rechten aan toe. Algemeen beschikbaar sinds 20 oktober 2026 voor MSSP-partners (geen CSP) en multitenant-organisaties.",
            "note": "Vereist in beide tenants Entra ID P1 en een Microsoft 365 E5-licentie of Sentinel in Defender. Sentinel-toewijzingen geven alleen management-plane toegang."
          },
          {
            "title": "Azure Lighthouse",
            "text": "Delegatie voor Azure-resources, waaronder de Sentinel-workspace. Wordt ook gebruikt voor cross-workspace queries en analytics rules over tenants.",
            "note": "Volgens het MTO-overzicht (Learn, mei 2026) nodig om een secondary workspace in een andere tenant te bevragen. De primaire workspace van elke tenant kun je zonder Lighthouse bevragen via Advanced Hunting in de MTO-portal."
          }
        ],
        "stepsTitle": "Zo leg je een governance relationship vast",
        "steps": [
          "Klant (governed tenant): zet onder System > Permissions > Delegated Access de optie \"Enable invitations\" aan (staat standaard uit) en stuur een uitnodiging naar de tenant-ID van de partner.",
          "Partner (governing tenant): maak in de Defender MTO-portal een access template met de Entra-rollen en de beveiligingsgroepen die toegang krijgen, en stuur het verzoek naar de klant. Groepen moeten security-enabled en role-assignable zijn en mogen geen Microsoft 365-groep zijn.",
          "Klant: keur het verzoek goed onder System > Permissions > Microsoft XDR permissions.",
          "Klant: wijs rechten toe aan de remote tenant groups. Defender: een URBAC-rol (ook custom). Sentinel: een URBAC-rol met de workspaces onder Data collections, of een Sentinel-rol via Azure RBAC op de resource group (Assign access to: remote tenant group).",
          "Beheerrollen die je nodig hebt: Tenant Governance Relationship Administrator (partner), Tenant Governance Administrator (klant, voor de uitnodiging) en, om rechten aan de groepen te geven, User Access Administrator (Azure RBAC) plus minstens User Administrator (Entra)."
        ],
        "openTitle": "Nog niet (consistent) beschreven: controleer dit in je eigen tenant",
        "open": [
          "Learn-pagina’s van vóór de GA zeggen soms het tegenovergestelde. De pagina over het activeren van Unified RBAC (11 augustus 2026) noemt GDAP-groepen nog niet ondersteund, het Unified RBAC-overzicht (26 november 2026) en de GA-blog (20 oktober 2026) wel. Deze tool volgt de nieuwste bronnen.",
          "Of cross-tenant hunting op Sentinel-data via de nieuwe relatie werkt zonder Lighthouse of B2B, is niet beschreven. De pagina met MTO-vereisten (19 augustus 2026) noemt voor Sentinel-data nog B2B en Lighthouse.",
          "Of CSP-partners met GDAP via Partner Center dezelfde route volgen, staat niet in de documentatie."
        ],
        "note": "Gecontroleerd tegen Microsoft Learn en de Microsoft-blog van 20 oktober 2026 op 1 december 2026, niet in een tenant getest."
      },
      xdrPlusStillTitle: 'Wat nog wel actie vraagt',
      xdrPlusStill: [
        'Sentinel SIEM-toegang blijft <strong>Azure RBAC</strong> totdat je Sentinel per workspace activeert in Unified RBAC (preview). Daarna is URBAC de bron; wijzig dan niet meer in de Azure portal (kans op sync-fouten).',
        'Activeren vereist Security Administrator (Entra) én Subscription Owner, óf User Access Administrator plus Sentinel Contributor op de workspace. De MTP Unified RBAC-app krijgt daarbij User Access Administrator op de workspace.',
        '<strong>Playbook Operator, Automation Contributor en Workbook Contributor</strong> worden nog niet ondersteund in Unified RBAC en blijven voorlopig Azure RBAC. Logic App Contributor op de playbook resource group blijft Azure RBAC.',
        'Service principals kunnen in Unified RBAC geen Sentinel-rechten krijgen; die blijven Azure RBAC. GDAP-groepen en remote tenant groups kunnen wel (zie het blok "Meerdere tenants" verderop in dit tabblad).',
        'Een aantal acties vraagt nog Entra-rollen: workspaces koppelen, de primaire workspace wijzigen, first-party connectors koppelen en data lake onboarding.',
        'Gebruikers met meer ARM-rechten dan URBAC-rechten blijven <strong>meer</strong> Sentinel-data zien. Ruim oude Azure-toewijzingen op na activatie.',
        'Defender for Endpoint device groups en Defender for Identity-scoping stel je apart in. DLP en Insider Risk blijven Purview RBAC.',
      ],
      xdrPlusTableTitle: 'Huidige situatie → toegang tot Sentinel in de Defender portal',
      xdrPlusHeaders: ['Huidige situatie', 'Sentinel SIEM-toegang?', 'Wat krijgt deze rol', 'Aanvullende actie'],
      xdrPlusRows: [
        ['Security Reader (Entra)',        'Gedeeltelijk', 'XDR-data lezen (Security data basics, Exposure Management read); data lake read over alle workspaces',  'Voor Sentinel SIEM: Azure-rol Sentinel Reader of URBAC Reader-rol (Security data basics read) op de workspace'],
        ['Security Operator (Entra)',      'Gedeeltelijk', 'Response (manage) op XDR-data; data lake read/write en jobs',                                             'Sentinel-incidenten beheren: Sentinel Responder of URBAC Responder-rol'],
        ['Security Administrator (Entra)', 'Gedeeltelijk', 'XDR-beheer incl. Alerts, Response, Authorization en settings; data lake read/write',                      'Sentinel rules/content: Sentinel Contributor of URBAC Contributor-rol (Detection tuning)'],
        ['Custom Unified RBAC role',       'Gedeeltelijk', 'Alleen de permissies die je expliciet selecteert',                                                        'Voeg Sentinel-permissies toe en activeer de Sentinel-workload per workspace'],
        ['Global Reader (Entra)',          'Gedeeltelijk', 'Brede tenant-read en data lake read',                                                                     'Vaak te breed; gebruik liever een URBAC-rol'],
        ['Alleen Azure RBAC op de workspace (Sentinel Reader/Responder/Contributor)', 'Ja', 'Sentinel-pagina’s werken zoals in de Azure portal; geen XDR-data',                         'Voeg XDR-permissies toe in URBAC (bijv. Security data basics) of migreer via Import roles'],
        ['Playbook Operator / Automation Contributor / Workbook Contributor', 'Ja (Azure)', 'Nog niet ondersteund in URBAC; blijft voorlopig Azure RBAC',                                                'Geen migratie; documenteer de toewijzingen'],
      ],
      xdrPlusStepsTitle: 'Aanbevolen stappen voor onboarding',
      xdrPlusSteps: [
        'Inventariseer Entra-rollen, URBAC custom roles én Azure RBAC-toewijzingen op Sentinel (workspace en playbook resource group).',
        'Onboard de Sentinel workspace(s) in de Defender portal, ruim vóór 31 maart 2027.',
        'Test per persona met een proefaccount of incidenten, Advanced Hunting, rules en response zichtbaar en uitvoerbaar zijn.',
        'Kies per workspace: Azure RBAC houden, of Sentinel activeren in Unified RBAC (preview) via Import roles en Activate workloads.',
        'Gebruik waar nodig herbruikbare scopes (scope tags) voor row-level toegang tussen teams (preview).',
        'Laat Playbook Operator, Automation Contributor, Workbook Contributor en service principals voorlopig in Azure RBAC en leg dat vast.',
        'Leg een rollback vast (Workload settings → deactiveren) en documenteer waar elke permissie vandaan komt voor audits en nieuwe medewerkers.',
      ],

      // Permission catalog
      catalogTitle: 'Defender Unified RBAC Permissie Catalogus',
      catalogIntro: 'Zoek per <strong>permissie</strong> wie hem heeft. Permissies zijn gegroepeerd per Defender-domein. Elke regel toont welke built-in rollen de permissie automatisch krijgen.',
      catalogSearchPlaceholder: 'Zoek op permissie of beschrijving…',
      catalogFilterAll: 'Alle rollen',
      catalogEmpty: 'Geen permissies gevonden voor deze zoekopdracht.',
      catalogShowOnly: 'Toon alleen rol:',

      tabAnalyze: "7. Rollen Analyse (CSV)",
      tabDiagnose: "8. Waarom werkt het niet?",
      anTitle: "Rollen Analyse: URBAC-export controleren",
      anIntro: "Upload de CSV-export van <strong>Defender portal → System → Permissions → Roles → Export</strong>. De tool controleert de rollen op risico’s en gaten en laat per rol zien wat een gebruiker wel en niet kan. <strong>De data blijft in je browser</strong> en wordt niet opgeslagen.",
      dxTitle: "Waarom werkt het niet? Diagnose per actie",
      dxIntro: "Kies wat een gebruiker moet kunnen. Je ziet welke URBAC-permissies en Azure-rollen nodig zijn, de meest voorkomende oorzaken en (als je op tabblad 7 een export hebt geladen) per rol of het kan.",
      an: {
        "pick": "CSV-bestand kiezen…",
        "drop": "of sleep het bestand hierheen",
        "clear": "Wissen",
        "loaded": "{n} rollen geladen",
        "errNoHeader": "Dit lijkt geen URBAC-rollenexport: de kolommen \"Unique ID\" en \"Role name\" ontbreken.",
        "noData": "Nog geen export geladen.",
        "noDataDx": "Laad op tabblad 7 een export om per rol te zien of de actie kan.",
        "activation": "Activatiestatus per workload",
        "active": "Actief",
        "inactive": "Niet actief",
        "sevLabels": {
          "high": "Hoog",
          "med": "Middel",
          "info": "Info"
        },
        "sumLabels": [
          "Rollen",
          "Hoog",
          "Middel",
          "Info"
        ],
        "exportBtn": "Exporteer naar Excel",
        "exportNote": "Ernst is een inschatting op basis van de export en de Microsoft-documentatie. Controleer bevindingen in je eigen tenant voordat je ze doorvoert.",
        "exportFile": "Bestand",
        "exportDate": "Geanalyseerd op",
        "exportItem": "Onderdeel",
        "exportValue": "Waarde",
        "exportNoteLabel": "Toelichting",
        "exportAction": "Actie",
        "exportVerdict": "Uitkomst",
        "exportReason": "Toelichting uitkomst",
        "findTitle": "Bevindingen",
        "findHeaders": [
          "Ernst",
          "Rol",
          "Bevinding",
          "Advies",
          "Stappenplan"
        ],
        "matrixTitle": "Wat kan een gebruiker met deze rol?",
        "matrixRole": "Rol",
        "matrixLegend": "Ja = kan · Deels = onder voorwaarden (zie hover en tabblad 8) · Nee = kan niet",
        "statusSym": {
          "yes": "Ja",
          "partial": "Deels",
          "no": "Nee"
        },
        "needsTitle": "Wat is nodig",
        "urbacLabel": "URBAC-permissies",
        "azureLabel": "Azure-rollen / overig",
        "causesTitle": "Veelvoorkomende oorzaken",
        "perRole": "Per geladen rol",
        "actionLabel": "Actie",
        "verdictHeaders": [
          "Rol",
          "Kan het?",
          "Reden"
        ],
        "none": "Geen",
        "general": "(algemeen)",
        "map": {
          "title": "Toegangskaart",
          "intro": "Wie krijgt via welke rol toegang tot welke data sources en workspaces. Klik op een groep, rol of bron om het pad te zien.",
          "colGroups": "Gebruikersgroepen",
          "colRoles": "Rollen",
          "colSources": "Data sources en workspaces",
          "stats": "Groepen: {g} · Rollen: {r} · Assignments: {a}",
          "legendHigh": "Rol met hoge bevinding",
          "legendMed": "Rol met bevinding van gemiddelde ernst",
          "legendSource": "Data source",
          "legendColl": "Sentinel workspace",
          "hint": "Klik op een blok voor details. Klik op een lege plek of druk op Esc om te wissen.",
          "empty": "De export bevat geen assignments, dus er is geen toegang om te tekenen.",
          "note": "De kaart toont alleen wat in de export staat: groepen, rollen, data sources en workspaces. Device groups, scope tags en Entra-rollen staan er niet in.",
          "types": {
            "group": "Groep",
            "role": "Rol",
            "source": "Data source",
            "coll": "Sentinel workspace"
          },
          "groupRoles": "Rollen van deze groep",
          "roleGroups": "Groepen met deze rol",
          "items": "Data sources en workspaces",
          "reach": "Wie komt hier bij?",
          "findingsFor": "Bevindingen voor deze rol",
          "noFindings": "Geen bevindingen",
          "canDoGroup": "Wat kan deze groep?",
          "canDoRole": "Wat kan deze rol?",
          "combined": "Gecombineerd over alle rollen van deze groep. Per data source kan het verschillen.",
          "noAssignment": "Deze rol heeft geen assignment, dus niemand krijgt hem via deze export."
        },
        "fixLabels": {
            "fixBtn": "Stappenplan",
            "fixTitle": "Stappenplan",
            "fixWhat": "Wat is er aan de hand",
            "fixHow": "Zo los je het op",
            "fixVerify": "Controleer het resultaat",
            "fixSources": "Bronnen",
            "fixClose": "Sluiten",
            "fixHint": "Klik op een bevinding voor het stappenplan.",
            "fixNote": "Menunamen in de Defender-portal veranderen vaak (de nieuwe navigatie is in preview). Zoek op de naam als je een menu niet vindt. Test elke wijziging eerst met een proefaccount."
          },
          "faq": [
          {
            "q": "Na het activeren van Unified RBAC zien gebruikers minder of niets meer",
            "a": "Een workload gebruikt pas Unified RBAC nadat je hem activeert. Daarna tellen alleen de URBAC-rollen en niet meer de oude rollen per product.",
            "steps": [
              "Controleer of de rollen zijn geïmporteerd (Import roles) en of er assignments zijn. Bij Defender for Office 365 worden alleen rolgroepen met actieve gebruikers geïmporteerd.",
              "Controleer in de assignment de data sources en de groepen.",
              "Controleer het groepslidmaatschap van de gebruiker.",
              "Noodrem: workload deactiveren zet hem terug naar het vorige model. Rollen die je in URBAC maakte gelden dan niet meer."
            ],
            "src": [
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          {
            "q": "Een gebruiker ziet meer dan zijn URBAC-rol toestaat",
            "a": "Entra-rollen blijven naast URBAC gelden. Voor Sentinel worden ook Azure-rollen (ARM) nog gerespecteerd, dus iemand met meer Azure-rechten ziet meer.",
            "steps": [
              "Controleer de Entra-rollen van de gebruiker (Security Reader, Operator, Administrator, Global Reader).",
              "Controleer de Azure-rollen op de workspace en resourcegroep.",
              "Haal onbedoelde rechten weg of accepteer ze bewust. Test met een proefaccount."
            ],
            "src": [
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          {
            "q": "Een wijziging aan een rol of device group werkt niet meteen",
            "a": "Wijzigingen kunnen tijd kosten. Device groups kunnen minuten tot uren duren. Een wijziging aan een scope tag rule kan tot een uur duren en geldt alleen voor nieuw binnengekomen data.",
            "steps": [
              "Wacht en laat de gebruiker opnieuw inloggen.",
              "Controleer of de wijziging is opgeslagen en of de assignment klopt.",
              "Test pas daarna opnieuw."
            ],
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          {
            "q": "Een gast- of MSSP-analist ziet niets",
            "a": "Een analist uit een andere tenant heeft een delegatie nodig. Cross-tenant delegated access via governance relationships is sinds 20 oktober 2026 algemeen beschikbaar, ook voor Sentinel.",
            "steps": [
              "Controleer de governance relationship tussen beide tenants (tabblad 4).",
              "Ken de rol toe aan de remote tenant group en kies data sources en workspaces.",
              "Gastgebruikers hebben voor het toewijzen van Sentinel-incidenten ook Directory Reader nodig.",
              "Oudere Learn-pagina's zeggen soms dat GDAP-groepen niet ondersteund worden. De nieuwste bronnen zeggen van wel."
            ],
            "src": [
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              },
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              }
            ]
          },
          {
            "q": "Een gebruiker kan geen rollen aanmaken of wijzigen",
            "a": "Voor het beheren van rollen is de permissie Authorization (manage) nodig. Global Administrator geeft niet automatisch workspace-rechten, maar mag wel rechten toewijzen.",
            "steps": [
              "Controleer of de gebruiker Authorization (Read and manage) heeft in een URBAC-rol.",
              "Voor het activeren van workloads is minstens Security Administrator in Entra nodig.",
              "Geef beheerrechten aan een kleine groep achter PIM."
            ],
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          },
          {
            "q": "Sentinel-tabellen zijn leeg in Advanced Hunting",
            "a": "Zonder Sentinel-leestoegang zie je alleen XDR-tabellen.",
            "steps": [
              "Controleer of de gebruiker Sentinel Reader (Azure) heeft, of dat Sentinel actief is in URBAC met de workspace in de assignment.",
              "Controleer of de workspace aan de Defender-portal is gekoppeld (onboarded).",
              "Bij row-level scoping zie je alleen rijen binnen je scope."
            ],
            "src": [
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              },
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          },
          {
            "q": "Een gebruiker met scope (row-level) ziet geen alerts of incidenten",
            "a": "SecurityAlerts en SecurityIncidents erven de scope niet van de brontabellen. Een incident is zichtbaar als minstens één alert binnen de scope valt.",
            "steps": [
              "Gebruik AlertsInfo en AlertsEvidence, of tag de Log Analytics-tabellen handmatig.",
              "Een scoped detectie moet SentinelScope_CF projecteren, anders is de alert zonder scope.",
              "Jupyter Notebooks werken niet voor scoped gebruikers. Playbooks en integraties ondersteunen geen scoping.",
              "Scoped gebruikers beheren geen detection rules, playbooks of automation rules zonder aparte rol."
            ],
            "src": [{"t": "Configure Sentinel scoping (row-level RBAC)", "u": "https://learn.microsoft.com/en-us/defender-xdr/scoping"}]
          },
          {
            "q": "Een playbook starten of maken lukt niet, ondanks Playbooks (manage)",
            "a": "Playbooks (read/manage) in URBAC geeft niet het recht om Logic App-playbooks te draaien. Dat blijft Azure RBAC.",
            "steps": [
              "Geef Microsoft Sentinel Playbook Operator op de resourcegroep met de playbooks.",
              "Wie playbooks maakt, heeft Logic App Contributor op die resourcegroep nodig.",
              "Zolang Sentinel niet actief is in URBAC is Microsoft Sentinel Responder (Azure) nodig."
            ],
            "src": [
              {
                "t": "Roles and permissions in Microsoft Sentinel",
                "u": "https://learn.microsoft.com/en-us/azure/sentinel/roles"
              },
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          },
          {
            "q": "Sync-fouten tussen Azure en Defender na het activeren van Sentinel",
            "a": "Na activatie is Unified RBAC de bron en synchroniseert Defender de toewijzingen naar Azure. Wijzigingen in Azure kunnen sync-fouten geven.",
            "steps": [
              "Wijzig rechten alleen nog in de Defender-portal.",
              "Controleer of de MTP Unified RBAC-app nog User Access Administrator heeft op de workspace.",
              "Maak wijzigingen die je in Azure deed ongedaan en doe ze opnieuw in Defender."
            ],
            "src": [
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          {
            "q": "Een scoped rol in Defender for Cloud Apps werkt niet meer",
            "a": "Zodra Unified RBAC actief is, vallen enkele ingebouwde scoped rollen weg: App/instance admin, User group admin, Cloud Discovery global admin en Cloud Discovery report admin. App governance wordt alleen met Entra-rollen beheerd, behalve de tabel OAuthAppInfo in Advanced Hunting.",
            "steps": [
              "Bekijk de mapping van Cloud Apps-rollen en kies een gelijkwaardige URBAC-rol.",
              "Test met een proefaccount."
            ],
            "src": [
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          {
            "q": "Iets valt buiten Unified RBAC (Intune, Exchange PowerShell, DLP)",
            "a": "Niet alles loopt via URBAC. Intune endpoint security settings worden niet ondersteund. Exchange Online PowerShell en Security & Compliance PowerShell gebruiken nog Exchange-rollen. DLP en Insider Risk Management in de Defender-portal vallen onder Microsoft Purview RBAC. Unified RBAC werkt alleen voor de Defender-portal.",
            "steps": [
              "Beheer die onderdelen in hun eigen model (Intune, Exchange, Purview).",
              "Neem dat op in je rollenoverzicht per team."
            ],
            "src": [
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          {
            "q": "Een gebruiker ziet geen devices (Defender for Endpoint)",
            "a": "Per-device zichtbaarheid loopt via device groups. Een device group zonder toegewezen Entra-groepen is zichtbaar voor alle gebruikers met portaltoegang.",
            "steps": [
              "Controleer de device groups en de User access-stap. Die staan niet in de export.",
              "Controleer of de rol de data source Defender for Endpoint heeft.",
              "Wijzigingen kunnen minuten tot uren duren."
            ],
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              }
            ]
          },
          {
            "q": "Een service principal of automation-account krijgt geen toegang tot Sentinel",
            "a": "Toewijzen aan een service principal wordt niet ondersteund voor Sentinel in Unified RBAC.",
            "steps": [
              "Gebruik voor Sentinel Azure RBAC op de workspace of resourcegroep.",
              "Geef het account alleen de rol die de koppeling nodig heeft."
            ],
            "src": [
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          {
            "q": "Een nieuwe tenant kan de oude rollen niet exporteren",
            "a": "Sinds 2025 is Unified RBAC de standaard voor nieuwe Defender for Endpoint- en Defender for Identity-tenants, en sinds juli 2026 voor nieuwe Defender for Office 365 Plan 2-organisaties. Zij kunnen geen rollen uit het oude model exporteren.",
            "steps": [
              "Maak de rollen direct in Unified RBAC aan.",
              "Bestaande tenants houden hun oude configuratie tot je activeert."
            ],
            "src": [
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              },
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          }
        ],
        "faqTitle": "Veelvoorkomende problemen",
        "faqIntro": "De problemen die in de praktijk het vaakst voorkomen, met oorzaak en wat je doet. Klik op een vraag.",
        "fixes": {
          "sentinelInactive": {
            "steps": [
              "Kies eerst de richting. Optie A: Sentinel aanzetten in Unified RBAC, zodat URBAC de bron wordt. Optie B: voorlopig bij Azure RBAC blijven. Dat is een besluit van de klant.",
              "Optie A, stap 1: inventariseer de huidige toegang. Azure portal > Sentinel-workspace > Access control (IAM) > Role assignments. Noteer per groep of ze Sentinel Reader, Responder of Contributor hebben, en op welk niveau (workspace of resourcegroep).",
              "Optie A, stap 2: vergelijk dat met de export. Welke groepen hebben welke URBAC-rol met 'Microsoft Sentinel: All existing and future workspaces'? Let op: 'future' betekent dat elke nieuwe workspace automatisch meekomt.",
              "Optie A, stap 3: controleer of je mag activeren. Je hebt Security Administrator in Entra nodig, plus Subscription Owner, of User Access Administrator en Sentinel Contributor op de workspace.",
              "Optie A, stap 4: zet Sentinel aan voor één testworkspace. Defender-portal > System > Permissions > Microsoft Defender XDR > Workload settings > Sentinel > View workspaces. Bij activeren krijgt de MTP Unified RBAC-app de rol User Access Administrator op die workspace.",
              "Optie A, stap 5: test per rol met een proefaccount: incident bekijken en toewijzen, hunting in Sentinel-tabellen, automation rules. Zet daarna de overige workspaces aan.",
              "Optie A, stap 6: wijzig rechten na activatie alleen nog in de Defender-portal. Wijzigingen in Azure RBAC kunnen sync-fouten geven. Playbook Operator, Automation Contributor en Workbook Contributor blijven Azure RBAC, en service principals worden niet ondersteund.",
              "Optie B: haal de Sentinel-onderdelen uit de URBAC-rollen (Playbooks, Automation rules, Workbooks, Integrations, Content Hub en de data collection Sentinel), of laat ze bewust staan met een notitie. Dan denkt niemand dat ze werken."
            ],
            "verify": "Laad na je keuze de nieuwe export in deze tool. Bij optie A verdwijnt deze bevinding en zie je de Sentinel-checks in de matrix. Bij optie B wordt de ernst info.",
            "src": [
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              },
              {
                "t": "Roles and permissions in Microsoft Sentinel",
                "u": "https://learn.microsoft.com/en-us/azure/sentinel/roles"
              }
            ]
          },
          "activationUnknown": {
            "steps": [
              "Ga in de Defender-portal naar System > Permissions > Microsoft Defender XDR > Roles en kies Export.",
              "Controleer dat het bestand onderaan het blok 'Activation status' heeft, met een regel voor Microsoft Sentinel.",
              "Laad het bestand opnieuw in deze tool."
            ],
            "verify": "De melding over de onbekende activatiestatus verdwijnt en de Sentinel-checks in de matrix zijn niet meer 'onzeker'.",
            "src": [
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          },
          "noDataBasics": {
            "steps": [
              "Defender-portal > System > Permissions > Microsoft Defender XDR > Roles, en open de rol.",
              "Kies Edit en ga naar Security operations > Security data. Zet Security data basics op Read.",
              "Controleer in de assignment voor welke data sources (en bij Sentinel welke workspaces) de rol geldt.",
              "Sla op en test met een proefaccount uit de groep."
            ],
            "verify": "Laad een nieuwe export: de bevinding is weg en 'Incidenten en alerts bekijken' staat voor deze rol op ja.",
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "Permissions in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details"
              }
            ]
          },
          "noAlertsManage": {
            "steps": [
              "Bepaal of deze rol incidenten moet beheren (toewijzen, status wijzigen). Zo nee: haal de response-rechten uit de rol. Zo ja: ga door met stap 2.",
              "Roles > de rol > Edit > Security operations > Security data. Zet Alerts op Manage.",
              "Controleer dat Security data basics (read) ook aan staat. Dat is de voorwaarde.",
              "Test met een proefaccount: een incident toewijzen en sluiten."
            ],
            "verify": "In de nieuwe export staat 'Incident toewijzen / beheren' voor deze rol op ja.",
            "src": [
              {
                "t": "Permissions in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details"
              }
            ]
          },
          "authManage": {
            "steps": [
              "Bepaal of dit een beheerdersrol is. Een analisten- of VM-rol hoort Authorization niet op manage te hebben: wie rollen kan beheren, kan zichzelf extra rechten geven.",
              "Heb je beheerders nodig? Maak een aparte rol, bijvoorbeeld 'URBAC Role Admin', met Authorization (Read and manage). Ken die toe aan een kleine groep.",
              "Zet die beheergroep achter PIM for Groups: eligible in plaats van permanent lid, met MFA, justification en een korte activeringsduur.",
              "Zet in de oorspronkelijke rol Authorization terug naar Read: Roles > de rol > Edit > Authorization and settings > Authorization.",
              "Let op Entra-rollen: Security Administrator en Global Administrator blijven naast URBAC gelden en geven al beheerrechten.",
              "Test met een proefaccount: de gebruiker kan rollen zien, maar niet wijzigen."
            ],
            "verify": "Laad een nieuwe export: Authorization staat op Read-only en deze bevinding is weg. De beheerrol verschijnt met een kleine groep.",
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "PIM for Groups",
                "u": "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/concept-pim-for-groups"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          "settingsManage": {
            "steps": [
              "Vraag per rol welk team instellingen moet wijzigen. Meestal zijn dat engineers of beheerders, niet analisten.",
              "Zet de rol terug naar lezen: Core security settings (read), Security settings (read-only) en System settings (read). Roles > de rol > Edit > Authorization and settings.",
              "Maak voor wie wel mag wijzigen een aparte beheerrol voor een kleine groep, achter PIM.",
              "Test met een proefaccount dat het team nog kan lezen wat het nodig heeft."
            ],
            "verify": "In de nieuwe export zijn de manage-rechten op instellingen weg bij deze rol, en deze bevinding verdwijnt.",
            "src": [
              {
                "t": "Permissions in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details"
              },
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              }
            ]
          },
          "advLive": {
            "steps": [
              "Beperk Advanced live response tot een kleine groep: maak een eigen rol, bijvoorbeeld 'Live response Advanced', en ken die toe aan senior responders.",
              "Haal Advanced live response (manage) uit de algemene rollen. Houd Basic live response waar het nodig is.",
              "Zet die groep achter PIM met justification en een korte activeringsduur.",
              "Controleer in Defender for Endpoint (Settings > Advanced features) of live response, en de optie voor unsigned scripts, bewust aan of uit staan.",
              "Zorg dat het gebruik terug te vinden is: controleer in je tenant waar live response-activiteit zichtbaar is (Action center en audit log)."
            ],
            "verify": "Alleen de aparte rol heeft nog Advanced live response (manage). Deze bevinding blijft info staan voor die ene rol, en dat klopt dan.",
            "src": [
              {
                "t": "Live response in Defender for Endpoint",
                "u": "https://learn.microsoft.com/en-us/defender-endpoint/live-response"
              },
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              }
            ]
          },
          "execHard": {
            "steps": [
              "Beslis wie hard actions (zoals een gebruiker uitschakelen of een device isoleren) mag uitvoeren, en wie die goedkeurt.",
              "Wil je het vier-ogen-principe? Laat Execute hard actions bij de analisten en geef Approve hard actions alleen aan een tweede groep (senior of teamlead) in een aparte rol.",
              "Haal Approve hard actions uit rollen die ook Execute hard actions hebben, anders keurt dezelfde persoon zijn eigen actie goed.",
              "Test met proefaccounts hoe uitvoeren en goedkeuren in jouw tenant werken voordat je het uitrolt. Deze tool heeft dat gedrag niet in een tenant getest."
            ],
            "verify": "In de nieuwe export zijn Execute en Approve verdeeld over verschillende rollen. Deze bevinding blijft info staan voor de uitvoerende rol.",
            "src": [
              {
                "t": "Permissions in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details"
              }
            ]
          },
          "noSentinelColl": {
            "steps": [
              "Dit speelt alleen als Sentinel actief is of wordt in URBAC. Bepaal eerst of deze rol Sentinel-data moet zien.",
              "Moet dat? Roles > de rol > Edit > Assignments > open de assignment > Data collections > Microsoft Sentinel. Kies de juiste workspaces.",
              "Moet dat niet? Laat de data collection leeg, maar haal dan ook de Sentinel-permissies uit de rol (Playbooks, Automation rules, Workbooks, Integrations, Content Hub).",
              "Test met een proefaccount dat een Sentinel-incident zichtbaar is."
            ],
            "verify": "De assignment toont Microsoft Sentinel met de gekozen workspaces in de nieuwe export, en deze bevinding is weg.",
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          },
          "noAssignment": {
            "steps": [
              "Controleer of de rol bedoeld is voor een team of dat het een restant is.",
              "Is hij bedoeld? Roles > de rol > Edit > Add assignment: geef een naam, kies de Entra-groep, de data sources en bij Sentinel de workspaces.",
              "Is hij een restant? Verwijder de rol. Let op: verwijderen is definitief en haalt ook alle assignments van de rol weg.",
              "Test bij een nieuwe assignment met een proefaccount uit de groep."
            ],
            "verify": "De rol heeft in de nieuwe export een assignment, of staat er niet meer in.",
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              }
            ]
          },
          "noPim": {
            "steps": [
              "Open Entra > ID Governance > Privileged Identity Management > Groups en controleer of de genoemde groep daar staat. Deze tool kijkt alleen of 'PIM' in de groepsnaam staat, dus dit kan een valse melding zijn.",
              "Staat de groep er niet in? Zet hem onder PIM for Groups en maak gebruikers eligible in plaats van permanent lid.",
              "Stel activatie-eisen in: MFA, justification en een korte duur. Voor de hoogste rechten ook goedkeuring.",
              "Wil je dat de tool het herkent? Zet 'PIM' in de groepsnaam."
            ],
            "verify": "Alle groepen met hoge rechten zijn PIM-groepen met eligible leden. Daarna verdwijnt deze bevinding als de naam het laat zien.",
            "src": [
              {
                "t": "PIM for Groups",
                "u": "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/concept-pim-for-groups"
              }
            ]
          },
          "duplicates": {
            "steps": [
              "Geen actie nodig. Dubbele regels komen door de export: Vulnerability management staat bijvoorbeeld bij zowel Defender for Endpoint als Vulnerability Management.",
              "De tool telt dubbele permissies één keer, dus de analyse wordt er niet door beïnvloed."
            ],
            "verify": "Niets te controleren.",
            "src": [
              {
                "t": "Permissions in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details"
              }
            ]
          },
          "playbookOperator": {
            "steps": [
              "Playbooks (read/manage) in URBAC geeft geen recht om Sentinel Logic App-playbooks te draaien. Dat blijft Azure RBAC.",
              "Azure portal > de resourcegroep met de playbooks > Access control (IAM) > Add role assignment > Microsoft Sentinel Playbook Operator, voor de analistengroep.",
              "Zolang Sentinel niet actief is in URBAC hebben ze daarnaast Microsoft Sentinel Responder (Azure) nodig op de workspace of resourcegroep.",
              "Wie playbooks maakt, heeft Logic App Contributor nodig op die resourcegroep.",
              "Automation Contributor is voor de Sentinel-dienst zelf (automation rules die playbooks starten) en niet voor gebruikers."
            ],
            "verify": "Een proefaccount uit de analistengroep kan een playbook handmatig starten vanuit een incident.",
            "src": [
              {
                "t": "Roles and permissions in Microsoft Sentinel",
                "u": "https://learn.microsoft.com/en-us/azure/sentinel/roles"
              },
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          },
          "readerWithManage": {
            "steps": [
              "Open de rol: Defender-portal > System > Permissions > Microsoft Defender XDR > Roles, en bekijk de permissies.",
              "Is lezen genoeg voor de doelgroep? Zet dan alle manage-, execute- en approve-rechten terug naar read of haal ze weg.",
              "Hebben ze die rechten echt nodig? Hernoem dan de rol (Edit > naam) en controleer of de groep die erin zit dat mag.",
              "Test met een proefaccount uit de groep."
            ],
            "verify": "In de nieuwe export heeft de rol geen schrijfrechten meer, of een naam die bij de rechten past.",
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "Permissions in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details"
              }
            ]
          },
          "emailContent": {
            "steps": [
              "Bepaal welk team de inhoud van e-mails echt nodig heeft, bijvoorbeeld voor phishingonderzoek.",
              "Laat analisten alleen 'Emails associated with alerts' en 'Quarantine Emails' lezen. Haal 'All Emails' weg: Roles > de rol > Edit > Security operations > Raw data (Email & collaboration).",
              "Geef 'All Emails' alleen aan een kleine groep (bijvoorbeeld incident response) achter PIM.",
              "Stem af met de functionaris gegevensbescherming wie e-mailinhoud mag inzien en leg dat vast.",
              "Test met een proefaccount dat analisten nog kunnen werken aan alerts met e-mail."
            ],
            "verify": "In de nieuwe export heeft alleen de kleine groep 'All Emails (read)'. Deze bevinding blijft alleen bij die rol staan.",
            "src": [
              {
                "t": "Permissions in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details"
              }
            ]
          },
          "serviceAccount": {
            "steps": [
              "Bevestig wat het account doet (bijvoorbeeld een koppeling met een ander product) en wie er eigenaar van is.",
              "Geef alleen de permissies die de koppeling nodig heeft. Haal de rest weg uit de rol.",
              "Voorkom interactief gebruik: beperk inloggen met Conditional Access (bekende locaties) en laat een mens er niet mee werken.",
              "Zet het wachtwoord of geheim in een kluis en roteer het regelmatig.",
              "Let op: service principals worden niet ondersteund voor Sentinel in URBAC. Voor Sentinel blijft dat Azure RBAC.",
              "Is het een tijdelijke oplossing? Spreek een einddatum of controlemoment af en zet dat bij de rol."
            ],
            "verify": "De rol heeft alleen nog de permissies die de koppeling nodig heeft, het account heeft een eigenaar en de inlogs zijn beperkt.",
            "src": [
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              },
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          },
          "vendorExternal": {
            "steps": [
              "Controleer of de rol alleen leesrechten heeft. Is dat zo, dan is het risico kleiner.",
              "Beperk de scope: kies alleen de data sources die de partij nodig heeft. Voor Endpoint bepalen device groups welke devices zichtbaar zijn. Die staan niet in de export, dus controleer ze in de Defender-portal.",
              "Externe accounts: gebruik gastaccounts met een einddatum en een periodieke toegangsreview (Entra access reviews of entitlement management).",
              "Eis MFA en Conditional Access voor externe accounts.",
              "Gastgebruikers hebben voor het toewijzen van Sentinel-incidenten ook Directory Reader nodig. Gaat het om een MSSP in een andere tenant, gebruik dan een governance relationship (tabblad 4).",
              "Leg vast wie de contactpersoon en eigenaar is en tot wanneer het contract loopt."
            ],
            "verify": "De rol heeft een bewuste scope, de accounts hebben een einddatum en de eigenaar is bekend.",
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          "allSources": {
            "steps": [
              "Open de assignments: Roles > de rol > Edit > Assignments.",
              "Bepaal per team welke services nodig zijn: Endpoint, Office 365, Identity, Cloud Apps, Cloud, Exposure Management, Threat Intelligence, Security for AI.",
              "Vervang 'All data sources' door de gekozen services. Let op de optie 'Include future data sources automatically': zet die alleen aan als het team ook nieuwe services moet krijgen.",
              "Maak per team een eigen assignment in plaats van een rol te dupliceren.",
              "Test met een proefaccount dat het team nog ziet wat het nodig heeft."
            ],
            "verify": "In de nieuwe export staan bij de rollen alleen de bedoelde data sources.",
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          }
        },
        "findings": {
          "sentinelInactive": {
            "m": "Sentinel is nog niet aangezet in Unified RBAC, terwijl {n} van {total} rollen er wel naar verwijzen. De Sentinel-onderdelen in die rollen doen daarom nu niets: Azure RBAC bepaalt de toegang. Rollen met Sentinel-permissies (Playbooks, Automation rules, Workbooks, Integrations, Content Hub): {roles}.",
            "f": "Kies: Sentinel per workspace aanzetten in Unified RBAC, of bij Azure RBAC blijven en de Sentinel-onderdelen uit de rollen halen. Open het stappenplan."
          },
          "activationUnknown": {
            "m": "De export bevat geen activatiestatus voor Sentinel, dus Sentinel-checks zijn onzeker.",
            "f": "Gebruik een volledige export, inclusief het blok \"Activation status\"."
          },
          "noDataBasics": {
            "m": "Rol {role} mist \"Security data basics (read)\": vrijwel niets in de portal werkt zonder.",
            "f": "Voeg Security data basics (read) toe."
          },
          "noAlertsManage": {
            "m": "Rol {role} heeft response-rechten maar geen \"Alerts (manage)\": incidenten toewijzen of sluiten lukt niet.",
            "f": "Voeg Alerts (manage) toe als de rol incidenten moet beheren."
          },
          "authManage": {
            "m": "Rol {role} mag rollen en device groups beheren (Authorization read and manage). Gebruikers in deze rol kunnen zichzelf extra rechten geven.",
            "f": "Zet Authorization op Read-only, tenzij dit een beheerdersrol is, en zet de rol achter PIM."
          },
          "settingsManage": {
            "m": "Rol {role} mag kern- of systeeminstellingen beheren (Core security settings manage / Security settings select all / System settings manage).",
            "f": "Controleer of dit voor de doelgroep nodig is; beperk anders tot read."
          },
          "advLive": {
            "m": "Rol {role} heeft Advanced live response (scripts en uploads op devices). Hoog risico.",
            "f": "Beperk tot een kleine groep met PIM, justification en audit."
          },
          "execHard": {
            "m": "Rol {role} mag \"hard actions\" uitvoeren (bijv. gebruiker uitschakelen, device isoleren).",
            "f": "Combineer met \"Approve hard actions\" bij een tweede persoon als je goedkeuring wilt afdwingen."
          },
          "noSentinelColl": {
            "m": "Rol {role} heeft geen Sentinel-workspace in de assignment (assigned data collections is leeg). Zonder die workspace ziet de gebruiker geen Sentinel-data of -incidenten, ook niet na activatie.",
            "f": "Voeg \"Microsoft Sentinel\" met de juiste workspace(s) toe aan de assignment."
          },
          "noAssignment": {
            "m": "Rol {role} heeft geen assignment.",
            "f": "Ken de rol toe aan een groep of verwijder hem als hij niet gebruikt wordt."
          },
          "noPim": {
            "m": "Rol {role} heeft hoge rechten, maar de groep(en) \"{groups}\" hebben geen PIM in de naam.",
            "f": "Controleer dat activering just-in-time via PIM (for Groups) loopt."
          },
          "duplicates": {
            "m": "{n} rol(len) bevatten dubbele permissies (bijv. Vulnerability management read twee keer). Waarschijnlijk een export-artefact.",
            "f": "Geen actie nodig."
          },
          "playbookOperator": {
            "m": "Playbooks (read/manage) in URBAC geeft niet het recht om Sentinel Logic App-playbooks te runnen. Dat vraagt de Azure-rol Playbook Operator op de playbook-resourcegroep, die (nog) niet in URBAC bestaat.",
            "f": "Ken Playbook Operator toe aan de analystengroep op de playbook-RG."
          },
          "readerWithManage": {
            "m": "Rol {role} heet een lees- of kijkrol, maar heeft manage-, execute- of approve-rechten. De naam geeft een verkeerd beeld van wat gebruikers mogen.",
            "f": "Haal de schrijfrechten weg, of hernoem de rol zodat de naam klopt."
          },
          "emailContent": {
            "m": "Rol {role} mag de inhoud van alle e-mails lezen (Email & collaboration content: All Emails). Dat raakt privacy en de AVG.",
            "f": "Beperk tot e-mails die bij alerts horen en quarantaine, tenzij het team alle inhoud echt nodig heeft."
          },
          "serviceAccount": {
            "m": "Rol {role} lijkt bedoeld voor een automation- of service-account (de naam van de assignment of groep wijst daarop). Zo'n account heeft meestal geen MFA of PIM, dus elk recht telt zwaarder.",
            "f": "Geef minimale rechten, beveilig het account en controleer of het nog nodig is."
          },
          "vendorExternal": {
            "m": "Rol {role} lijkt bedoeld voor een externe partij. Dat vraagt extra aandacht voor scope, accounts en looptijd.",
            "f": "Controleer scope, gastaccounts en einddatum."
          },
          "allSources": {
            "m": "{n} van {total} rollen gelden voor alle data sources in plaats van een gekozen set services. Rollen: {roles}.",
            "f": "Controleer per team welke services echt nodig zijn."
          }
        },
        "reasons": {
          "ok": "Voldoende rechten.",
          "missingPerm": "Mist \"{p}\".",
          "sentinelInactive": "Sentinel is niet actief in URBAC: voor Sentinel bepaalt Azure RBAC (bijv. Sentinel Responder). Je URBAC-rol telt hier niet.",
          "unknownActivation": "Activatiestatus van Sentinel onbekend in de export.",
          "noSentinelColl": "Geen Sentinel-workspace in de assignment (assigned data collections leeg).",
          "playbookAzure": "Heeft Playbooks (manage), maar voor Sentinel-playbooks is ook de Azure-rol Playbook Operator nodig (niet zichtbaar in de export).",
          "playbookNoPerm": "Geen Playbooks-permissie in URBAC. Sentinel-playbooks runnen kan alleen via de Azure-rol Playbook Operator (en Sentinel Responder).",
          "logicAppAzure": "URBAC-recht is aanwezig, maar playbooks (Logic Apps) aanmaken vraagt ook de Azure-rol Logic App Contributor."
        },
        "actions": {
          "viewIncidents": {
            "label": "Incidenten en alerts bekijken",
            "urbac": [
              "Security data basics (read)"
            ],
            "azure": "Voor Sentinel SIEM-incidenten: Sentinel Reader (Azure) of Sentinel actief in URBAC + workspace in de assignment.",
            "causes": [
              "Rol mist Security data basics (read).",
              "MDE: device groups beperken welke devices zichtbaar zijn.",
              "Sentinel niet actief in URBAC en geen Azure-rol."
            ]
          },
          "assignIncident": {
            "label": "Incident toewijzen / beheren (Defender XDR)",
            "urbac": [
              "Security data basics (read)",
              "Alerts (manage)"
            ],
            "azure": "Geen.",
            "causes": [
              "Alerts (manage) ontbreekt.",
              "Het incident bevat alerts buiten de scope (device group); beheren kan alleen als je alle alerts mag zien.",
              "Rolwijziging nog niet doorgewerkt: opnieuw inloggen of even wachten."
            ]
          },
          "assignSentinelIncident": {
            "label": "Incident toewijzen (Sentinel SIEM-bron)",
            "urbac": [
              "Security data basics (read)",
              "Alerts (manage)",
              "Sentinel actief in URBAC + workspace in de assignment"
            ],
            "azure": "Zolang Sentinel niet actief is in URBAC: Microsoft Sentinel Responder (Azure) op de workspace of resourcegroep. Gastgebruikers hebben ook Directory Reader nodig.",
            "causes": [
              "Sentinel-workload niet actief in URBAC.",
              "Assigned data collections bevat geen Sentinel-workspace.",
              "Geen Azure Sentinel Responder (als Sentinel niet actief is).",
              "Gescopete gebruiker: incident bevat alerts buiten de scope.",
              "Meerdere Sentinel-workspaces: niet alle geactiveerd of toegewezen."
            ]
          },
          "responseActions": {
            "label": "Response-acties uitvoeren",
            "urbac": [
              "Response (manage)"
            ],
            "azure": "Geen.",
            "causes": [
              "Response (manage) ontbreekt.",
              "Device buiten de device group van de gebruiker.",
              "Actie wacht op goedkeuring (Approve soft/hard actions)."
            ]
          },
          "liveResponse": {
            "label": "Live response (basis)",
            "urbac": [
              "Basic live response (manage)"
            ],
            "azure": "Live response moet ingeschakeld zijn in de Defender for Endpoint-instellingen.",
            "causes": [
              "Live response staat uit in de tenant.",
              "Device niet in scope of offline.",
              "Permissie ontbreekt."
            ]
          },
          "liveResponseAdv": {
            "label": "Live response (geavanceerd: scripts/uploads)",
            "urbac": [
              "Advanced live response (manage)"
            ],
            "azure": "Geavanceerde live response moet aanstaan in de instellingen; \"unsigned scripts\" is een aparte instelling.",
            "causes": [
              "Advanced live response (manage) ontbreekt.",
              "Geavanceerde live response staat uit in de tenant."
            ]
          },
          "huntingXdr": {
            "label": "Advanced hunting (XDR-tabellen)",
            "urbac": [
              "Security data basics (read)"
            ],
            "azure": "Geen.",
            "causes": [
              "Device group-scope beperkt Endpoint-tabellen.",
              "Email-tabellen vragen aanvullend Email & collaboration metadata (read)."
            ]
          },
          "huntingSentinel": {
            "label": "Advanced hunting op Sentinel-tabellen",
            "urbac": [
              "Security data basics (read)",
              "Sentinel actief in URBAC + workspace in de assignment"
            ],
            "azure": "Zolang Sentinel niet actief is: Sentinel Reader (Azure) of Log Analytics Reader.",
            "causes": [
              "Sentinel niet actief in URBAC.",
              "Geen Sentinel-workspace in de assignment.",
              "Tabel-/rij-scope (scope tags) beperkt de resultaten."
            ]
          },
          "detectionTuning": {
            "label": "Detection tuning / custom detections",
            "urbac": [
              "Detection tuning (manage)"
            ],
            "azure": "Voor Sentinel analytics rules: Sentinel Contributor (Azure) of Sentinel actief in URBAC.",
            "causes": [
              "Detection tuning (manage) ontbreekt.",
              "Sentinel niet actief of workspace niet toegewezen."
            ]
          },
          "automationRules": {
            "label": "Automation rules beheren (Sentinel)",
            "urbac": [
              "Automation rules (manage)",
              "Sentinel actief in URBAC + workspace in de assignment"
            ],
            "azure": "Automation rules die playbooks aanroepen: Sentinel Automation Contributor op de playbook-RG (service-rol, Azure).",
            "causes": [
              "Permissie ontbreekt.",
              "Sentinel niet actief of workspace niet toegewezen."
            ]
          },
          "runPlaybook": {
            "label": "Playbook runnen (Sentinel Logic App)",
            "urbac": [
              "Playbooks (read/manage) voor de Defender-automation-ervaring"
            ],
            "azure": "Sentinel Playbook Operator op de playbook-resourcegroep (Azure, nog niet in URBAC), plus Sentinel Responder.",
            "causes": [
              "Playbook Operator ontbreekt op de playbook-RG.",
              "Alleen een URBAC-rol toegekend: dekt het runnen van Logic Apps niet.",
              "Playbook-RG ligt in een andere subscription dan de rol-toewijzing.",
              "Logic App-connecties zijn niet geautoriseerd."
            ]
          },
          "managePlaybooks": {
            "label": "Playbooks aanmaken / wijzigen",
            "urbac": [
              "Playbooks (manage)",
              "Sentinel actief in URBAC + workspace in de assignment"
            ],
            "azure": "Logic App Contributor op de playbook-resourcegroep (Azure).",
            "causes": [
              "Logic App Contributor ontbreekt.",
              "Playbooks (manage) ontbreekt."
            ]
          },
          "manageRoles": {
            "label": "Rollen en device groups beheren",
            "urbac": [
              "Authorization (Read and manage)"
            ],
            "azure": "Security Administrator (Entra) voor het eerste beheer.",
            "causes": [
              "Authorization alleen Read-only.",
              "Alleen een Entra-rol met beperkte rechten."
            ]
          },
          "emailQuarantine": {
            "label": "E-mail in quarantaine beheren (vrijgeven, verwijderen)",
            "urbac": [
              "Security data basics (read)",
              "Email & collaboration quarantine (manage)"
            ],
            "azure": "Geen.",
            "causes": [
              "Rol mist Email & collaboration quarantine (manage).",
              "Defender for Office 365 is geen data source in de assignment.",
              "Unified RBAC is voor Email & collaboration niet actief (kijk bij Activation status in de export).",
              "Exchange Online PowerShell en Security & Compliance PowerShell gebruiken nog Exchange-rollen. URBAC geldt daar niet."
            ]
          },
          "emailHunting": {
            "label": "Hunten in e-mailtabellen (bijv. EmailEvents)",
            "urbac": [
              "Security data basics (read)",
              "Email & collaboration metadata (read)"
            ],
            "azure": "Geen.",
            "causes": [
              "Rol mist Email & collaboration metadata (read).",
              "Defender for Office 365 is geen data source in de assignment.",
              "Unified RBAC is voor Email & collaboration niet actief, of de licentie is geen Plan 2 (trials werden in eerste instantie niet ondersteund)."
            ]
          },
          "emailContent": {
            "label": "E-mailinhoud bekijken (preview, download)",
            "urbac": [
              "Security data basics (read)",
              "Email & collaboration metadata (read)",
              "Email & collaboration content (read)"
            ],
            "azure": "Geen.",
            "causes": [
              "Rol mist een Email & collaboration content (read)-permissie.",
              "Voor een preview is ook metadata (read) nodig.",
              "Defender for Office 365 is geen data source in de assignment."
            ]
          },
          "vmHandling": {
            "label": "Kwetsbaarheden: uitzonderingen en remediatie beheren",
            "urbac": [
              "Vulnerability management (read)",
              "Exception handling (manage) en/of Remediation handling (manage)"
            ],
            "azure": "Geen.",
            "causes": [
              "Rol mist Exception handling (manage) of Remediation handling (manage).",
              "De data source Defender for Endpoint & Defender Vulnerability Management staat niet in de assignment.",
              "Endpoints & Vulnerability Management is niet actief in Unified RBAC (kijk bij Activation status in de export)."
            ]
          },
          "fileCollection": {
            "label": "Bestanden en onderzoekspakket verzamelen",
            "urbac": [
              "File collection (manage)"
            ],
            "azure": "Geen.",
            "causes": [
              "Rol mist File collection (manage).",
              "De device group van het device valt buiten de scope van de gebruiker.",
              "Alleen voor devices in Defender for Endpoint."
            ]
          }
        }
      },

      footer: '© URBAC Lens · Draait lokaal in je browser · Geen data verlaat je computer · Inhoud bijgewerkt: 2026-12-18',

      // Form labels
      excelLoading: 'ExcelJS nog niet geladen, even wachten…',


      // Status / Yes-No / Playbook (keyed)
      yesno: { yes: 'Ja', no: 'Nee', partial: 'Gedeeltelijk' },

      // Sentinel role labels
      sentinelRoles: {
        reader: 'Sentinel Reader',
        responder: 'Sentinel Responder',
        contributor: 'Sentinel Contributor',
        playbookOp: 'Sentinel Playbook Operator',
        autoContrib: 'Sentinel Automation Contributor',
        logicApp: 'Logic App Contributor',
        laContrib: 'Log Analytics Contributor',
        laReader: 'Log Analytics Reader',
        workbookContrib: 'Workbook Contributor',
        azureOwner: 'Owner / Contributor (Azure)',
        multi: 'Meerdere rollen - zie Opmerkingen',
      },

      // Role types & target labels (for derived columns)

      // Sheet 1
      descriptionsHeaders: ['Sentinel Rol', 'Scope', 'Permissies (samenvatting)', 'Opmerkingen'],
      descriptions: [
        ['Microsoft Sentinel Reader', 'Resource Group', 'Data bekijken, incidenten bekijken, workbooks bekijken', 'Read-only rol'],
        ['Microsoft Sentinel Responder', 'Resource Group', 'Alle Reader rechten plus incidenten beheren', 'Tier-1 SOC analisten'],
        ['Microsoft Sentinel Contributor', 'Resource Group', 'Alle Responder rechten plus rules/content/resources beheren', 'SOC engineers en architecten'],
        ['Microsoft Sentinel Playbook Operator', 'Playbook RG', 'Playbooks bekijken en handmatig uitvoeren', 'Voorlopig Azure RBAC'],
        ['Microsoft Sentinel Automation Contributor', 'Playbook RG', 'Service account permissie voor automation rules', 'Niet toewijzen aan personen'],
        ['Logic App Contributor', 'Playbook RG', 'Logic Apps aanmaken, bewerken en uitvoeren', 'Blijft Azure RBAC'],
        ['Workbook Contributor', 'Workbook / Resource Group', 'Workbooks aanmaken en verwijderen (naast een Sentinel-rol)', 'Nog niet ondersteund in URBAC; blijft voorlopig Azure RBAC'],
        ['Log Analytics Contributor', 'Workspace', 'Workspace beheren en search uitvoeren', 'Blijft Azure RBAC'],
        ['Log Analytics Reader', 'Workspace', 'Workspace data lezen', 'Blijft Azure RBAC'],
      ],

      // Sheet 2
      mappingHeaders: ['Sentinel Rol (oud)', 'Defender XDR rol (nieuw)', 'Belangrijkste permissies', 'Scope', 'In Unified RBAC?', 'Opmerkingen'],
      mapping: [
        ['Sentinel Reader', 'URBAC Reader (custom rol)', 'Security data basics (read)', 'Defender portal (per workspace)', 'Ja', 'Importeerbaar via Import roles (preview)'],
        ['Sentinel Responder', 'URBAC Responder (custom rol)', 'Security data basics (read), Alerts (manage), Response (manage)', 'Defender portal (per workspace)', 'Ja', 'Importeerbaar via Import roles (preview)'],
        ['Sentinel Contributor', 'URBAC Contributor + Responder (custom rol)', 'Responder-permissies + Detection tuning (manage)', 'Defender portal (per workspace)', 'Ja', 'Importeerbaar; Azure-rechten voor o.a. solutions installeren blijven apart te controleren'],
        ['Sentinel Playbook Operator', '- (voorlopig Azure RBAC)', 'N.v.t.', 'Azure IAM op Playbook RG', 'Nee', 'Nog niet ondersteund in URBAC'],
        ['Sentinel Automation Contributor', '- (voorlopig Azure RBAC)', 'N.v.t.', 'Azure IAM op Playbook RG', 'Nee', 'Service account rol; nog niet ondersteund in URBAC'],
        ['Workbook Contributor', '- (voorlopig Azure RBAC)', 'N.v.t.', 'Azure IAM op resource group', 'Nee', 'Nog niet ondersteund in URBAC'],
        ['Logic App Contributor', '- (blijft Azure RBAC)', 'N.v.t.', 'Azure IAM op Playbook RG', 'Nee', 'Blijft in Azure'],
        ['Log Analytics Contributor', 'Azure RBAC blijft; URBAC Data Manager voor data lake', 'Data (manage): retentie, tiers, data lake-tabellen, connectors (preview)', 'Azure IAM op workspace', 'Gedeeltelijk', 'Geeft parallel schrijfrechten in data lake-ervaringen'],
        ['Log Analytics Reader', 'Azure RBAC blijft; URBAC Scoped Reader voor gescopete data', 'Security data basics (read), alleen bij Sentinel-scope', 'Azure IAM op workspace', 'Gedeeltelijk', 'Geeft parallel leesrechten in data lake-ervaringen'],
      ],

      // Sheet 4
      playbookHeaders: ['Rol', 'Rechten', 'Wanneer toewijzen', 'Scope'],
      playbookRoles: [
        ['Sentinel Playbook Operator', 'Playbooks bekijken en handmatig uitvoeren', 'Analist mag runnen, niet wijzigen', 'Azure IAM op Playbook RG'],
        ['Logic App Contributor', 'Playbooks aanmaken, wijzigen, uitvoeren', 'Engineer beheert playbooks', 'Azure IAM op Playbook RG'],
        ['Sentinel Automation Contributor', 'Service account voor automation rules', 'Alleen service account', 'Azure IAM op Playbook RG'],
        ['Workbook Contributor', 'Workbooks aanmaken en verwijderen', 'Naast een Sentinel-rol, voor workbook-auteurs', 'Azure IAM op resource group'],
      ],

      // Sheet 5

      // Sheet 6
      defenderHeaders: ['Defender Built-in Rol', 'Type', 'Wat mag deze rol?', 'Geschikt voor', 'Sentinel migratie advies', 'Opmerking'],
      defenderBuiltIn: [
        ['Security Reader',          'Entra built-in', 'Security data basics (read) en Exposure Management (read) over XDR-workloads; leestoegang tot alle Sentinel data lake workspaces.', 'Auditors, L1 read-only analisten',    'Werkt voor XDR-data. Voor Sentinel SIEM per workspace: Azure Sentinel Reader of URBAC Reader-rol.',                 'Voor Defender for Endpoint-devices is aanvullende device group-configuratie nodig.'],
        ['Security Operator',        'Entra built-in', 'Security data basics (read) + Response (manage), live response en vulnerability-handling (Endpoint); data lake read/write en jobs.', 'SOC Analisten (Tier 1/2)',            'Deels vervanger voor Sentinel Responder. Voor Sentinel-incidenten is een URBAC Responder-rol of Azure Sentinel Responder nodig.', 'Volgens de Microsoft-mapping zit Alerts (manage) niet in Security Operator; test in je tenant.'],
        ['Security Administrator',   'Entra built-in', 'Alle XDR-permissies: Alerts en Response (manage), Authorization, security- en system settings; data lake read/write.',              'SOC Engineers, SecOps leads',        'Eerder equivalent voor Sentinel Contributor (rules/tuning) dan een 1-op-1 vervanger; hoog privilege.',               'Alleen waar nodig; altijd met PIM.'],
        ['Global Reader',            'Entra built-in', 'Tenant-breed read; Security data basics (read) en Exposure Management (read); data lake read.',                                   'Compliance/management rapportage',    'Alleen gebruiken als bredere tenant-read echt nodig is.',                                                          'Vaak te breed voor dagelijks SOC-werk.'],
        ['Global Administrator',     'Entra built-in', 'Volledige tenant admin.',                                                                                                          'Break-glass, platform admin',         'Niet gebruiken als standaard migratierol.',                                                                        "Alleen voor uitzonderingen en noodscenario's; altijd met PIM."],
        ['Custom Unified RBAC role', 'Defender custom','Fijnmazige permissies per workload, incl. Sentinel (preview), Data operations (preview) en row-level scopes.',                         'Organisaties met strak least-privilege model', 'Aanrader voor Sentinel: Reader/Responder/Contributor-equivalenten, plus Scoped Reader en Data Manager.', 'Start met Import roles en test per persona.'],
      ],
      migrationPath: [
        'Sentinel Reader → URBAC Reader (Security data basics read)',
        'Sentinel Responder → URBAC Responder (+ Alerts en Response manage)',
        'Sentinel Contributor → URBAC Contributor (+ Detection tuning manage)',
        'Unified RBAC wordt vanaf december 2026 automatisch aangezet: controleer de geïmporteerde rollen binnen de ~30 dagen tussen melding en activatie, vóórdat ze gaan gelden',
        'Gebruik Import roles om Sentinel-rollen en toewijzingen te kopiëren en activeer Sentinel daarna per workspace (Activate workloads)',
        'Playbook Operator, Automation Contributor, Workbook Contributor en service principals blijven voorlopig Azure RBAC (nog niet ondersteund in URBAC)',
        'Gebruik scope tags voor row-level toegang waar teams data gescheiden moeten houden (preview)',
        'Valideer per team, verlaag privileges en rond af vóór 31 maart 2027 (einde Sentinel in de Azure portal)',
      ],

      // Scope
      scopeHeaders: ["Persona", "Rol", "Data source Endpoint", "Device group", "Identity (MDI)", "Email (MDO)", "Toegang", "Implementatie"],
      scope: [
        [
          "L1 SOC",
          "URBAC custom rol (Security data basics read)",
          "Ja",
          "Workstations",
          "Nee",
          "Nee",
          "Alerts / incidenten (read)",
          "Rol + data source Endpoint + device group Workstations (User access)"
        ],
        [
          "L2 SOC",
          "URBAC custom rol (+ Response manage, evt. Alerts manage)",
          "Ja",
          "Servers",
          "Ja",
          "Ja",
          "Incidenten + response",
          "Data sources Endpoint, Identity en Office 365; device group Servers (geldt alleen voor Endpoint)"
        ],
        [
          "SecOps Engineer",
          "Security Administrator (Entra) of URBAC engineer-rol",
          "Ja",
          "Alle devices",
          "Ja",
          "Ja",
          "Volledig",
          "Tenant-breed, via PIM en met access reviews"
        ],
        [
          "Restricted SOC",
          "URBAC custom rol (alleen read)",
          "Ja",
          "Workstations",
          "Nee",
          "Nee",
          "Incidenten (read)",
          "Eén data source (Endpoint) + device group; geen Alerts/Response manage"
        ],
        [
          "Threat Hunter",
          "URBAC custom rol (read + hunting)",
          "Ja",
          "Alle devices",
          "Ja",
          "Ja",
          "Read + hunt",
          "Security data basics (read) + Email & collaboration metadata (read); geen manage"
        ],
        [
          "Tier-3 Responder",
          "Security Operator (Entra) of custom rol met live response",
          "Ja",
          "Alle devices",
          "Ja",
          "Ja",
          "Response + live response",
          "Live response aan in Advanced features; rol via PIM"
        ],
        [
          "Identity Threat Analyst",
          "URBAC custom rol, data source Defender for Identity",
          "Nee",
          "-",
          "Ja",
          "Nee",
          "Incidenten + response (identity)",
          "Scope op AD-domeinen in de assignment"
        ],
        [
          "Email Security Analyst",
          "URBAC custom rol, data source Defender for Office 365",
          "Nee",
          "-",
          "Nee",
          "Ja",
          "Incidenten + quarantaine",
          "Email metadata/quarantine/advanced actions; geen scoping per mailbox gedocumenteerd"
        ],
        [
          "Cloud Security / DevSecOps",
          "URBAC custom rol, data sources Defender for Cloud / Exposure Management",
          "Nee",
          "-",
          "Nee",
          "Nee",
          "Cloud alerts + posture",
          "Cloud scopes (preview) + Azure RBAC op de resources"
        ],
        [
          "Compliance / Auditor",
          "URBAC Reader-rol of Global Reader",
          "Ja",
          "Alle devices",
          "Ja",
          "Ja",
          "Read",
          "Audit logs lopen via Purview (buiten URBAC)"
        ],
        [
          "CISO / Executive",
          "URBAC Reader-rol (Security data basics + Exposure Management read)",
          "Ja",
          "Alle devices",
          "Ja",
          "Ja",
          "Overzicht",
          "Workbook of Power BI; geen portaltoegang nodig"
        ],
        [
          "Helpdesk Tier-1",
          "Entra Helpdesk Administrator",
          "Nee",
          "-",
          "Nee",
          "Nee",
          "Geen Defender-data",
          "Buiten URBAC; Entra- en Intune-rollen"
        ],
        [
          "Sentinel Scoped Analyst",
          "URBAC custom rol + Sentinel scope",
          "-",
          "-",
          "Nee",
          "Nee",
          "Incidenten/data van eigen BU of land",
          "Scope tag per tabel, gekoppeld in de assignment (preview)"
        ],
        [
          "MSSP-analist",
          "URBAC custom rol voor remote tenant group",
          "Per toewijzing",
          "Per toewijzing",
          "Per toewijzing",
          "Per toewijzing",
          "Incidenten/data van de klanttenant",
          "Governance relationship, dan rol + data sources + workspaces in de klanttenant"
        ]
      ],
      scopeConcepts: [
        {
          "icon": "",
          "title": "Data source",
          "text": "In de assignment kies je voor welke services de permissies gelden (bijv. Defender for Endpoint, Office 365, Identity, Sentinel). Voor toegang tot Nation-State Notification alerts kies je Microsoft Threat Intelligence als data source (alleen op de overzichtspagina van Unified RBAC beschreven). Lees-rechten op één data source geven geen alerts uit andere services. Maak per team een eigen assignment."
        },
        {
          "icon": "",
          "title": "Device Group (Endpoint)",
          "text": "Per-device zichtbaarheid blijft via device groups lopen, apart in te stellen. Een device group zonder toegewezen Entra-groepen is zichtbaar voor alle gebruikers met portaltoegang. Wijzigingen kunnen minuten tot uren duren."
        },
        {
          "icon": "",
          "title": "Identity-scope",
          "text": "Voor Defender for Identity beperk je in de assignment op Active Directory-domeinen. Een aparte Entra ID Protection-data source is in de URBAC-documentatie niet beschreven."
        },
        {
          "icon": "",
          "title": "Email (Office 365)",
          "text": "Defender for Office 365 kies je als data source. Unified RBAC voor Office 365 was in eerste instantie alleen voor Plan 2 (geen trials) en is sinds juli 2026 de standaard voor nieuwe Plan 2-organisaties (MC1246006). Scoping per mailbox of domein is in de URBAC-documentatie niet beschreven; de permissies bepalen wat iemand mag (metadata, quarantaine, inhoud, advanced actions)."
        },
        {
          "icon": "",
          "title": "Cloud scopes (preview)",
          "text": "Voor Defender for Cloud segmenteer je subscriptions, accounts en projecten in scopes. Activeren is eenmalig en niet omkeerbaar; gebruikers hebben daarnaast Azure RBAC nodig."
        },
        {
          "icon": "",
          "title": "Sentinel Scope (preview)",
          "text": "Row-level toegang tot Sentinel-data via herbruikbare scope tags (bijv. Location == Spain). Alleen nieuw ingestte data wordt getagd; XDR-tabellen kunnen niet gescopet worden. Scopes koppel je alleen aan URBAC-rollen, niet aan Azure RBAC of Entra-rollen."
        },
        {
          "icon": "",
          "title": "Access Level",
          "text": "Wat de rol mag doen: lezen (Security data basics), incidenten beheren (Alerts manage), reageren (Response manage) of beheren (Authorization, settings, Detection tuning)."
        },
        {
          "icon": "",
          "title": "Implementation",
          "text": "De concrete actie in de Defender portal: een URBAC-rol met assignment maken, een device group of scope inrichten, of een Entra/Azure-rol toewijzen."
        }
      ],
      scopePersonas: [
        {
          "title": "L1 SOC Analist",
          "role": "URBAC custom rol (of Entra Security Reader)",
          "tagline": "Beoordeelt alerts op werkplekken en zet ze door.",
          "who": "Eerstelijns analisten die alerts bekijken en doorzetten naar L2.",
          "sees": [
            "Alerts en incidenten op workstations",
            "Beperkte device-details",
            "Geen mailboxen, geen identiteits-acties"
          ],
          "doesNot": [
            "Geen response acties (geen isolate, geen quarantaine)",
            "Geen configuratie wijzigen",
            "Geen toegang tot servers"
          ],
          "why": "Voor beoordelen is lezen genoeg. De beperking tot werkplekken houdt servers buiten beeld.",
          "steps": [
            "Maak een Device Group \"Workstations\" (Settings → Endpoints → Device groups; filter op OS, naam of tag).",
            "Geef bij \"User access\" van de device group alleen de L1-groep toegang. Zonder toewijzing is een device group zichtbaar voor alle gebruikers met portaltoegang.",
            "Maak een URBAC-rol met Security data basics (read) en wijs die toe aan de L1-groep met data source Defender for Endpoint. Entra-rollen blijven naast URBAC gelden en kunnen de beperking omzeilen: test dit met een proefaccount.",
            "Test: alleen workstation-alerts zichtbaar, geen response-knoppen. Device group-wijzigingen kunnen uren duren."
          ],
          "labels": {
            "who": "Wie",
            "sees": "Mag zien en doen",
            "doesNot": "Mag niet",
            "why": "Waarom zo",
            "steps": "Zo richt je het in"
          }
        },
        {
          "title": "L2 SOC Analist",
          "role": "URBAC custom rol (of Entra Security Operator)",
          "tagline": "Onderzoekt incidenten en grijpt in op servers.",
          "who": "Tier-2 analisten die incidenten uitzoeken en bevestigde dreigingen indammen.",
          "sees": [
            "Alerts/incidenten op servers en gerelateerde workstations",
            "Identity signalen (risky users, sign-ins)",
            "Email-investigaties en headers"
          ],
          "doesNot": [
            "Geen tenant-wide configuratie",
            "Geen rollenbeheer",
            "Niet altijd toegang tot OT/specialty groups"
          ],
          "why": "Op servers moet je kunnen isoleren en processen stoppen. Identity- en mailsignalen helpen om een aanval over meerdere domeinen te volgen.",
          "steps": [
            "Maak een Device Group \"Servers\" (filter op OS, domein of tag).",
            "Maak een URBAC-rol met Security data basics (read) en Response (manage), plus Alerts (manage) als de L2-groep incidenten moet toewijzen. Entra Security Operator bevat volgens Microsoft’s mapping wel Response maar niet Alerts (manage).",
            "Kies in de assignment de data sources Defender for Endpoint, Defender for Identity en Defender for Office 365.",
            "Geef de L2-groep toegang tot Device Group \"Servers\" (User access). Device groups gelden alleen voor Endpoint, niet voor Identity of Email."
          ],
          "labels": {
            "who": "Wie",
            "sees": "Mag zien en doen",
            "doesNot": "Mag niet",
            "why": "Waarom zo",
            "steps": "Zo richt je het in"
          }
        },
        {
          "title": "SecOps Engineer",
          "role": "Security Administrator (Entra) of URBAC engineer-rol",
          "tagline": "Beheert detecties, automation en instellingen voor de hele tenant.",
          "who": "Engineers die detection rules, automation en custom roles beheren.",
          "sees": [
            "Alle devices, identiteiten en mailboxen",
            "Configuratie-instellingen",
            "Audit logs en role assignments"
          ],
          "doesNot": [
            "Geen Global Admin (gebruik break-glass apart)",
            "Geen wijzigingen zonder change-record"
          ],
          "why": "Detecties bouwen lukt niet met beperkt zicht op de data. Geef hen een eigen rol in plaats van Global Admin, via PIM.",
          "steps": [
            "Wijs \"Security Administrator\" (of een URBAC-rol met Alerts/Response/Detection tuning manage) tenant-breed toe, zonder device group-beperking.",
            "Activeer PIM (bij voorkeur PIM for Groups met een URBAC-assignment) zodat de rol just-in-time geactiveerd wordt.",
            "Vereis MFA en een approval workflow voor activering.",
            "Audit per kwartaal: wie heeft de rol, hoe vaak geactiveerd, met welk doel. Geef Authorization (manage) alleen aan wie rollen mag beheren."
          ],
          "labels": {
            "who": "Wie",
            "sees": "Mag zien en doen",
            "doesNot": "Mag niet",
            "why": "Waarom zo",
            "steps": "Zo richt je het in"
          }
        },
        {
          "title": "Restricted SOC (extern / partner)",
          "role": "URBAC custom rol (alleen read)",
          "tagline": "Alleen incidenten lezen, alleen werkplekken, geen configuratie.",
          "who": "Externe partijen, leveranciers of nieuwe collega’s die alleen de context van een incident nodig hebben.",
          "sees": [
            "Incidenten op workstations (read-only)",
            "Geen device-isolatie, geen response-acties"
          ],
          "doesNot": [
            "Geen Identity, geen Email",
            "Geen advanced hunting (optioneel)",
            "Geen configuratie"
          ],
          "why": "De built-in rollen geven hier te veel rechten. Een custom rol met een device group geeft precies wat nodig is.",
          "steps": [
            "Maak een custom rol met alleen \"Security data basics (read)\": dat geeft read op incidenten, alerts en hunting.",
            "Geef géén \"Alerts (manage)\" of \"Response (manage)\".",
            "Kies in de assignment alleen de data source Defender for Endpoint: lees-rechten voor één data source geven geen alerts uit andere services.",
            "Beperk via Device Group \"Workstations\" (User access) en wijs toe via een Entra security group met access reviews per kwartaal."
          ],
          "labels": {
            "who": "Wie",
            "sees": "Mag zien en doen",
            "doesNot": "Mag niet",
            "why": "Waarom zo",
            "steps": "Zo richt je het in"
          }
        },
        {
          "title": "Threat Hunter",
          "role": "URBAC custom rol (read + hunting)",
          "tagline": "Zoekt tenant-breed met KQL naar wat de detecties missen.",
          "who": "Senior analisten of een hunting-team dat actief zoekt naar aanvalstechnieken en afwijkingen.",
          "sees": [
            "Advanced Hunting (KQL) op alle datasets",
            "Incidents read tenant-wide",
            "Identity, Email, Endpoint signalen"
          ],
          "doesNot": [
            "Geen response acties (isolate, kill)",
            "Geen detectie-rules deployen",
            "Geen configuratie wijzigen"
          ],
          "why": "Hunters moeten overal kunnen kijken, maar hoeven niets te wijzigen. Met leesrechten kunnen ze niet per ongeluk ingrijpen.",
          "steps": [
            "Maak een custom rol met alleen \"Security data basics (read)\": dat omvat incidenten, alerts en advanced hunting (ook Sentinel-tabellen als Sentinel in URBAC is geactiveerd).",
            "Voor hunting in e-mailtabellen voeg je \"Email & collaboration metadata (read)\" toe.",
            "Geef géén Alerts- of Response-manage permissies.",
            "Wijs tenant-breed toe (geen device group-beperking) en koppel een query-library en peer-review proces."
          ],
          "labels": {
            "who": "Wie",
            "sees": "Mag zien en doen",
            "doesNot": "Mag niet",
            "why": "Waarom zo",
            "steps": "Zo richt je het in"
          }
        },
        {
          "title": "Tier-3 Incident Responder",
          "role": "Security Operator (Entra) of custom rol met live response",
          "tagline": "Diepste onderzoek: live response, KQL en alle device groups.",
          "who": "Senior responders die bevestigde incidenten afhandelen en forensische data verzamelen.",
          "sees": [
            "Alle alerts/incidenten tenant-wide",
            "Live Response shell op endpoints",
            "Forensic timeline + advanced hunting"
          ],
          "doesNot": [
            "Geen role assignments wijzigen",
            "Geen tenant-wide policies",
            "Geen Global Admin acties"
          ],
          "why": "Bij een groot incident telt snelheid, dus geen device group-beperking. Live response is riskant: kleine groep, PIM en audit.",
          "steps": [
            "Entra Security Operator bevat volgens Microsoft’s mapping al Response (manage), Basic en Advanced live response en File collection (alleen Defender for Endpoint). Wil je dit loskoppelen van de rest, maak dan een custom rol met precies die permissies.",
            "Zet live response aan in Settings → Endpoints → Advanced features (verplicht). Unsigned scripts is een aparte instelling; laat die uit tenzij nodig.",
            "Zet de rol achter PIM met MFA en een justification bij activering.",
            "Audit sessies maandelijks. Een bestand uploaden naar de live response-library vraagt \"Manage security settings\"."
          ],
          "labels": {
            "who": "Wie",
            "sees": "Mag zien en doen",
            "doesNot": "Mag niet",
            "why": "Waarom zo",
            "steps": "Zo richt je het in"
          }
        },
        {
          "title": "Identity Threat Analyst",
          "role": "URBAC custom rol, data source Defender for Identity",
          "tagline": "Onderzoekt accountcompromittering met Defender for Identity, per AD-domein.",
          "who": "Het IAM-team of analisten die risky users, lateral movement en gestolen credentials onderzoeken.",
          "sees": [
            "Identity-alerts en -activiteiten uit Defender for Identity",
            "Alleen de AD-domeinen die in de assignment zijn gekozen",
            "Investigation- en response-acties op identiteiten (met Response manage)"
          ],
          "doesNot": [
            "Geen Endpoint data",
            "Geen Email/Office 365 data",
            "Geen device-acties"
          ],
          "why": "Zonder Endpoint en Email blijft de rol klein en past hij bij wat het IAM-team doet.",
          "steps": [
            "Maak een custom rol met Security data basics (read), Alerts (manage) en Response (manage).",
            "Kies in de assignment als data source Defender for Identity en beperk eventueel op Active Directory-domeinen.",
            "Entra ID Protection is niet als aparte URBAC-data source gedocumenteerd. Beheer van risky users loopt via Entra-rollen: controleer dit in je tenant.",
            "Test met een proefaccount: alleen identity-data van de gekozen domeinen zichtbaar."
          ],
          "labels": {
            "who": "Wie",
            "sees": "Mag zien en doen",
            "doesNot": "Mag niet",
            "why": "Waarom zo",
            "steps": "Zo richt je het in"
          }
        },
        {
          "title": "Email Security Analyst",
          "role": "URBAC custom rol, data source Defender for Office 365",
          "tagline": "Onderzoekt phishing en beheert quarantaine in Defender for Office 365.",
          "who": "Het M365- of berichtenteam dat phishingmeldingen onderzoekt en quarantaine beheert.",
          "sees": [
            "Email alerts en threat explorer",
            "Quarantaine + release acties",
            "Mail-trace en Submissions"
          ],
          "doesNot": [
            "Geen Endpoint of Identity data",
            "Geen device isolatie",
            "Geen tenant-policies wijzigen"
          ],
          "why": "Dit team heeft geen endpointdata nodig. Een rol met alleen Office 365 houdt de rechten klein.",
          "steps": [
            "Maak een custom rol met Security data basics (read) en \"Email & collaboration metadata (read)\" (Threat Explorer, hunting en Submissions op Network message ID).",
            "Voeg \"Email quarantine (manage)\" en \"Quarantine Emails content (read)\" toe voor quarantaine, en \"Email advanced actions (manage)\" voor search-and-purge.",
            "Voeg \"Email & collaboration content: All Emails (read)\" (Preview) alleen toe als mailinhoud ingezien moet worden.",
            "Kies in de assignment alleen Defender for Office 365. Scoping per mailbox of domein is in de URBAC-documentatie niet beschreven."
          ],
          "labels": {
            "who": "Wie",
            "sees": "Mag zien en doen",
            "doesNot": "Mag niet",
            "why": "Waarom zo",
            "steps": "Zo richt je het in"
          }
        },
        {
          "title": "Cloud Security / DevSecOps",
          "role": "URBAC custom rol, data sources Defender for Cloud / Exposure Management",
          "tagline": "Workloads in Azure, AWS en GCP via Defender for Cloud en Cloud Apps.",
          "who": "Cloud security engineers die misconfiguraties, runtime-dreigingen en CASB-signalen op cloud workloads beheren.",
          "sees": [
            "Defender for Cloud alerts en recommendations",
            "Defender for Cloud Apps (CASB) signalen",
            "Cloud workload posture (CSPM)"
          ],
          "doesNot": [
            "Geen Endpoint data (laptops/desktops)",
            "Geen Identity/Email Investigaties",
            "Geen Sentinel detection-rule beheer"
          ],
          "why": "Cloud workloads hebben een eigen beheercyclus (IaC, pipelines). Een aparte rol houdt SOC en cloudteam uit elkaars configuratie.",
          "steps": [
            "Maak cloud scopes (preview) onder System → Permissions → Defender XDR → Scopes. Activeren is eenmalig en niet omkeerbaar.",
            "Maak een custom rol met Security data basics (read) en Alerts (manage) (cloud threat protection). Voor posture kies je ook de data source Exposure Management.",
            "Gebruikers hebben daarnaast Azure RBAC op de resources nodig: URBAC vervangt dat niet.",
            "Defender for Cloud Apps: bij activatie van URBAC vervallen enkele scoped built-in rollen (o.a. App/instance admin en Cloud Discovery admins)."
          ],
          "labels": {
            "who": "Wie",
            "sees": "Mag zien en doen",
            "doesNot": "Mag niet",
            "why": "Waarom zo",
            "steps": "Zo richt je het in"
          }
        },
        {
          "title": "Compliance Officer / Auditor",
          "role": "URBAC Reader-rol of Global Reader",
          "tagline": "Haalt bewijs op voor audits, alleen lezen.",
          "who": "Compliance, interne audit of externe auditors die controles uitvoeren (ISO 27001, SOC 2, NIS2).",
          "sees": [
            "Read-only op alle Defender data",
            "Audit logs van security configuraties",
            "Role assignments en wijzigingsgeschiedenis"
          ],
          "doesNot": [
            "Geen response acties",
            "Geen wijzigingen aan rules of policies",
            "Geen toegang tot live productie-systemen"
          ],
          "why": "Een auditor moet kunnen kijken, niet ingrijpen. Alleen lezen dekt dat.",
          "steps": [
            "Wijs een URBAC-rol met Security data basics (read) en Exposure Management (read) toe via PIM. Global Reader is breder dan nodig, ook in andere portals.",
            "Audit logs lopen via Purview-rollen en niet via URBAC: wijs die apart toe.",
            "Plan maandelijkse access reviews en laat de rol na de auditperiode automatisch vervallen.",
            "Lever evidence-export via een gestandaardiseerd KQL-rapport."
          ],
          "labels": {
            "who": "Wie",
            "sees": "Mag zien en doen",
            "doesNot": "Mag niet",
            "why": "Waarom zo",
            "steps": "Zo richt je het in"
          }
        },
        {
          "title": "CISO / Executive",
          "role": "URBAC Reader-rol of Global Reader",
          "tagline": "Ziet cijfers en trends, geen individuele alerts.",
          "who": "CISO, security director en bestuurders die de securitystatus volgen.",
          "sees": [
            "Custom executive dashboard (Sentinel workbook of Power BI)",
            "KPIs: MTTR, alert-volume, top risks",
            "Trends over kwartalen"
          ],
          "doesNot": [
            "Geen individuele alerts onderzoeken",
            "Geen response acties",
            "Geen configuratie"
          ],
          "why": "Voor sturing zijn KPI’s genoeg. Een dashboard houdt de rechten klein.",
          "steps": [
            "Wijs een URBAC-rol met Security data basics (read) en Exposure Management (read) toe, of Global Reader als brede read in andere portals nodig is.",
            "Bouw een executive workbook (Sentinel-workbooks vragen Sentinel-rechten, auteurs hebben Workbook Contributor in Azure nodig) of een Power BI-rapport met de top-5 KPI’s.",
            "Distribueer maandelijks via Power BI of e-mail; directe portaltoegang is niet nodig.",
            "Review de KPI’s per kwartaal met SOC lead en CISO."
          ],
          "labels": {
            "who": "Wie",
            "sees": "Mag zien en doen",
            "doesNot": "Mag niet",
            "why": "Waarom zo",
            "steps": "Zo richt je het in"
          }
        },
        {
          "title": "Helpdesk Tier-1",
          "role": "Entra Helpdesk Administrator (buiten URBAC)",
          "tagline": "Helpt bij inlogproblemen en devices, ziet geen security-data.",
          "who": "Helpdeskmedewerkers die eerstelijns support geven bij login- en deviceproblemen.",
          "sees": [
            "Device health en compliance status",
            "Sign-in failures en account lockouts",
            "Basis-info over een gebruiker (geen security alerts)"
          ],
          "doesNot": [
            "Geen security alerts of incidenten",
            "Geen response acties",
            "Geen advanced hunting"
          ],
          "why": "De helpdesk heeft een ander mandaat dan het SOC. Een minimale rol houdt security-data buiten bereik.",
          "steps": [
            "Regel dit buiten Unified RBAC: Entra \"Helpdesk Administrator\" plus Intune-rollen voor device health en sign-in status.",
            "Geef géén Defender-permissies (ook geen \"Security data basics (read)\"), dan zien ze geen alerts of incidenten.",
            "Wijs toe aan een Entra group \"Helpdesk\".",
            "Train op escalatieproces: zodra security-vermoeden → ticket naar SOC."
          ],
          "labels": {
            "who": "Wie",
            "sees": "Mag zien en doen",
            "doesNot": "Mag niet",
            "why": "Waarom zo",
            "steps": "Zo richt je het in"
          }
        },
        {
          "title": "Sentinel Scoped Analyst (per BU / land)",
          "role": "Custom Unified RBAC Role + Sentinel scope",
          "tagline": "Ziet alleen de Sentinel-data van de eigen business unit of regio (preview).",
          "who": "Analisten van een business unit, land of dochterbedrijf, of een MSSP-team, die een gedeelde Sentinel workspace gebruiken.",
          "sees": [
            "Alerts, incidenten, Advanced Hunting en lake-queries, alleen voor rijen met hun scope tag",
            "Incidenten waarvan ze minstens één alert mogen zien (beheren alleen als ze alle alerts mogen zien)"
          ],
          "doesNot": [
            "Geen rijen van andere BU’s of landen",
            "XDR-tabellen kunnen niet gescopet worden",
            "Detection rules en playbooks alleen lezen tenzij aparte toewijzing"
          ],
          "why": "Eén gedeelde workspace met gescheiden zicht is goedkoper en makkelijker te beheren dan een workspace per team.",
          "steps": [
            "Maak een scope onder Defender XDR > Scopes.",
            "Zet per tabel \"Allow use of scope tags for RBAC\" aan en voeg een KQL-regel toe (bijv. Location == \"Spain\"); dit maakt een Data Collection Rule.",
            "Maak een custom rol (Security data basics read, eventueel Alerts manage) en koppel de scope in de role assignment voor de gekozen workspaces.",
            "Bestaande data wordt niet getagd, alleen nieuw ingestte data. Nodig: Authorization (manage) en Data (manage) voor de beheerder."
          ],
          "labels": {
            "who": "Wie",
            "sees": "Mag zien en doen",
            "doesNot": "Mag niet",
            "why": "Waarom zo",
            "steps": "Zo richt je het in"
          }
        },
        {
          "title": "MSSP-analist (andere tenant)",
          "role": "Remote tenant group + URBAC custom rol in de klanttenant",
          "tagline": "Werkt met het eigen account in de tenant van de klant, binnen de grenzen die de klant stelt.",
          "who": "Analisten van een MSSP of centraal SOC die klant- of dochtertenants bedienen via een governance relationship. Zit het team in dezelfde tenant en workspace, gebruik dan de persona Sentinel Scoped Analyst.",
          "sees": [
            "Incidenten, alerts en hunting in de klanttenant, binnen de toegewezen rol en data sources",
            "De Sentinel-workspaces die de klant onder Data collections selecteert (of via Azure RBAC op de resource group)",
            "Meerdere tenants in één overzicht via de MTO-portal, voor zover elke tenant toegang geeft"
          ],
          "doesNot": [
            "Geen rechten die de klant niet heeft toegekend",
            "Geen data-plane toegang (bijvoorbeeld Key Vault of storage) zonder aparte toewijzing",
            "Geen playbook- en workbook-rollen via URBAC (Playbook Operator, Automation Contributor en Workbook Contributor blijven Azure RBAC)"
          ],
          "why": "De klant houdt de controle over rollen en scope, de partner beheert alleen wie in de groep zit. De MSSP heeft zo geen lokale admin- of gastaccounts per klant nodig.",
          "steps": [
            "Partner: maak een beveiligingsgroep voor de analisten (security-enabled, role-assignable, geen Microsoft 365-groep) en zet de leden erin.",
            "Zet de governance relationship op: uitnodiging door de klant, access template door de partner, goedkeuring door de klant (zie het blok Meerdere tenants in tabblad 4).",
            "Klant: maak een custom rol in Defender URBAC met alleen de nodige permissies en wijs die toe aan de remote tenant group, met de gewenste data sources en workspaces.",
            "Wil de klant ook beperken op rijen, koppel dan een Sentinel-scope aan de rol (preview). Of dat voor remote tenant groups werkt, controleer je in je eigen tenant.",
            "Test met een proefaccount in de groep: alleen de bedoelde incidenten zichtbaar en geen rechten buiten de rol. Playbook-rollen wijs je apart toe via Azure RBAC."
          ],
          "labels": {
            "who": "Wie",
            "sees": "Mag zien en doen",
            "doesNot": "Mag niet",
            "why": "Waarom zo",
            "steps": "Zo richt je het in"
          }
        }
      ],
      scopeRules: [
        "Begin met de minst privileged rol; ga pas naar custom roles als die te breed of te smal is.",
        "Entra-rollen blijven naast URBAC gelden en kunnen een beperking omzeilen. Gebruik custom URBAC-rollen als scoping telt en test met een proefaccount.",
        "Device groups gelden alleen voor Defender for Endpoint. Zonder toegewezen groepen zien alle gebruikers met portaltoegang de devices.",
        "Data sources in de assignment bepalen welke services een rol raakt. Maak aparte assignments per team in plaats van een rol te dupliceren.",
        "Combineer hoge privileges (Security Administrator, Global Admin, Authorization manage) met PIM (PIM for Groups werkt met URBAC), MFA en access reviews.",
        "Reken op vertraging: device group-wijzigingen duren minuten tot uren; cloud scopes ongeveer 8 tot 10 uur.",
        "Cloud scopes en Sentinel row-level scoping zijn preview. Controleer de actuele status en beperkingen voor je ze aanbiedt.",
        "Test elke rol met een proefaccount voordat je hem aan een team uitrolt en documenteer per persona rol, scope, data sources en eigenaar."
      ],

      // Excel sheet names
      sourcesBtn: "Bronnen",
      sourcesBtnDesc: "Waar alle informatie in deze tool vandaan komt",
      sourcesTitle: "Bronnen: waar komt de informatie vandaan?",
      sourcesIntro: "Alle Microsoft-feiten in deze tool zijn gecontroleerd tegen onderstaande pagina’s (laatste controle: 18 december 2026). Microsoft past deze documentatie regelmatig aan, vooral voor onderdelen die in preview zijn. Open de link bij twijfel en test in je eigen tenant. Per bron staat waar hij in de tool gebruikt wordt.",
      sourcesBack: "← Terug naar overzicht",
      sourcesUsedLabel: "Gebruikt in",
      sourcesHeaders: [
        "Bron",
        "Gebruikt in",
        "Waarvoor"
      ],
      sourcesGroups: [
        {
          "title": "Defender XDR Unified RBAC (Microsoft Learn)",
          "items": [
            {
              "name": "Microsoft Defender XDR Unified RBAC (overzicht)",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac",
              "used": "Overzicht, tabblad 1, 4, 5",
              "for": "Wat Unified RBAC is, welke workloads het dekt, dat Sentinel-ervaringen ook ARM-rollen blijven respecteren, dat DLP en Insider Risk onder Purview vallen, en dat GDAP-groepen voor Sentinel worden ondersteund en service principals niet (pagina van 26 november 2026)."
            },
            {
              "name": "Map Defender XDR Unified RBAC permissions (mapping van bestaande rollen)",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/compare-rbac-roles",
              "used": "Tabblad 1, 2, 4, 6",
              "for": "De mappingtabellen van Entra-rollen, Defender for Endpoint, Office 365, Identity en Cloud Apps naar URBAC-permissies. Basis voor wat Security Reader, Operator en Administrator wel en niet kunnen."
            },
            {
              "name": "Create custom roles in Unified RBAC",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles",
              "used": "Tabblad 5, 6, 7, 8",
              "for": "Opbouw van een rol: permissies, assignments, data sources en data collections (Sentinel-workspaces)."
            },
            {
              "name": "Permissions in Unified RBAC",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details",
              "used": "Tabblad 6, 7, 8",
              "for": "De volledige permissielijst per permissiegroep die in de Permissie Catalogus en de analyse staat."
            },
            {
              "name": "Activate Unified RBAC",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac",
              "used": "Overzicht, tabblad 4, 8",
              "for": "Workloads activeren, Sentinel per workspace activeren, en dat wijzigen in de Azure portal na activatie sync-fouten kan geven."
            },
            {
              "name": "Import roles to Unified RBAC",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/import-rbac-roles",
              "used": "Tabblad 1, 4",
              "for": "Bestaande rollen en toewijzingen overnemen via Import roles."
            }
          ]
        },
        {
          "title": "Microsoft Sentinel",
          "items": [
            {
              "name": "Roles and permissions in the Microsoft Sentinel platform",
              "url": "https://learn.microsoft.com/en-us/azure/sentinel/roles",
              "used": "Tabblad 1, 3, 4, 8",
              "for": "De Azure-rollen Reader, Responder, Contributor, Playbook Operator, Automation Contributor en Workbook Contributor, en welke rollen de data lake gebruikt."
            },
            {
              "name": "Microsoft Sentinel in the Microsoft Defender portal",
              "url": "https://learn.microsoft.com/en-us/azure/sentinel/microsoft-sentinel-defender-portal",
              "used": "Overzicht, tabblad 4",
              "for": "Einde van Sentinel in de Azure portal op 31 maart 2027 en de vergelijking tussen beide portals."
            },
            {
              "name": "Configure Sentinel scoping (row-level RBAC)",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/scoping",
              "used": "Tabblad 5",
              "for": "Scope tags, tagging van nieuw ingestte data en de beperking dat scopes alleen aan URBAC-rollen gekoppeld kunnen worden (preview)."
            },
            {
              "name": "Blog: Sentinel is now supported in Unified RBAC with row-level access (20 maart 2026)",
              "url": "https://techcommunity.microsoft.com/t5/microsoft-sentinel-blog/microsoft-sentinel-is-now-supported-in-unified-rbac-with-row/ba-p/4503121",
              "used": "Overzicht, tabblad 1, 4",
              "for": "Aankondiging van de public preview en de mapping van Sentinel Reader, Responder en Contributor naar URBAC-permissies."
            },
            {
              "name": "Blog: nieuwe tijdlijn voor de overgang naar de Defender portal",
              "url": "https://techcommunity.microsoft.com/t5/microsoft-sentinel-blog/update-new-timeline-for-transitioning-sentinel-experience-to/ba-p/4490464",
              "used": "Overzicht, tabblad 4",
              "for": "Verlenging van 1 juli 2026 naar 31 maart 2027."
            }
          ]
        },
        {
            "title": "Meerdere tenants (MTO, governance, Lighthouse)",
    "items": [
      {
        "name": "Configure delegated access with governance relationships",
        "url": "https://learn.microsoft.com/en-us/unified-secops/governance-relationships",
        "used": "Tabblad 4, 5",
        "for": "Opzet van een governance relationship, remote tenant groups, vereiste licenties en beheerrollen, en de twee manieren om Sentinel-rechten toe te kennen."
      },
      {
        "name": "Blog: Expanded cross-tenant delegated access in Microsoft Defender is generally available (20 oktober 2026)",
        "url": "https://techcommunity.microsoft.com/blog/microsoftsentinelblog/expanded-cross-tenant-delegated-access-in-microsoft-defender-is-generally-availa/4565941",
        "used": "Overzicht, tabblad 4, 5",
        "for": "Algemene beschikbaarheid van cross-tenant delegated access voor MSSP-partners (geen CSP) en multitenant-organisaties, met Sentinel via URBAC of Azure RBAC."
      },
      {
        "name": "Microsoft Defender multitenant management (overzicht)",
        "url": "https://learn.microsoft.com/en-us/unified-secops/mto-overview",
        "used": "Tabblad 4",
        "for": "Wat de MTO-portal omvat en dat Lighthouse nodig is voor secondary workspaces in andere tenants (pagina van mei 2026)."
      },
      {
        "name": "Manage unified RBAC in multitenant management",
        "url": "https://learn.microsoft.com/en-us/unified-secops/mto-urbac",
        "used": "Tabblad 4",
        "for": "Rollen per tenant bekijken, aanmaken, importeren en verwijderen vanuit de MTO-portal."
      },
      {
        "name": "Set up Microsoft Defender multitenant management",
        "url": "https://learn.microsoft.com/en-us/unified-secops/mto-requirements",
        "used": "Tabblad 4",
        "for": "Toegangsmethoden (GDAP voor Defender-data, B2B, Lighthouse) volgens de pagina van 19 augustus 2026. Die dateert van vóór de GA en is op punten achterhaald."
      }
    ]
        },
        {
          "title": "Defender for Endpoint, Identity en Cloud",
          "items": [
            {
              "name": "Device groups in Defender for Endpoint",
              "url": "https://learn.microsoft.com/en-us/defender-endpoint/machine-groups",
              "used": "Tabblad 5, 8",
              "for": "Device groups, de User access-stap en dat een groep zonder toegewezen Entra-groepen voor alle gebruikers met portaltoegang zichtbaar is."
            },
            {
              "name": "Live response in Defender for Endpoint",
              "url": "https://learn.microsoft.com/en-us/defender-endpoint/live-response",
              "used": "Tabblad 5, 7, 8",
              "for": "Live response aanzetten in Advanced features en het verschil met unsigned scripts."
            },
            {
              "name": "Role-based access control in Defender for Endpoint",
              "url": "https://learn.microsoft.com/en-us/defender-endpoint/rbac",
              "used": "Tabblad 5",
              "for": "Hoe Endpoint-rollen en device groups samenwerken met Unified RBAC."
            },
            {
              "name": "Defender for Identity role groups",
              "url": "https://learn.microsoft.com/en-us/defender-for-identity/role-groups",
              "used": "Tabblad 5",
              "for": "Scoping van Identity op Active Directory-domeinen."
            },
            {
              "name": "Cloud scopes and Unified RBAC (Defender for Cloud)",
              "url": "https://learn.microsoft.com/en-us/azure/defender-for-cloud/cloud-scopes-unified-rbac",
              "used": "Tabblad 5",
              "for": "Cloud scopes (preview), eenmalige activatie en dat Azure RBAC daarnaast nodig blijft."
            }
          ]
        },
        {
          "title": "Microsoft Entra ID",
          "items": [
            {
              "name": "Microsoft Entra built-in roles",
              "url": "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference",
              "used": "Tabblad 2, 4",
              "for": "Definitie van Security Reader, Security Operator, Security Administrator, Global Reader en Global Administrator."
            },
            {
              "name": "Privileged Identity Management (PIM) for Groups",
              "url": "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/concept-pim-for-groups",
              "used": "Tabblad 5, 7",
              "for": "Just-in-time lidmaatschap van groepen voor hoge privileges."
            }
          ]
        },
        {
          "title": "Message Center en nieuws",
          "items": [
            {
              "name": "MC1537494: tenant wordt automatisch ingeschakeld voor Defender RBAC",
              "url": "https://mc.merill.net/message/MC1537494",
              "used": "Overzicht, tabblad 4",
              "for": "Automatische activatie vanaf december 2026, import van bestaande rollen en ongeveer 30 dagen tot activatie. Mirror van het Message Center, niet de Microsoft-pagina zelf."
            },
            {
              "name": "What's new in Microsoft Defender XDR",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/whats-new",
              "used": "Tabblad 4",
              "for": "Nieuwe navigatie in de Defender portal (preview, november 2026), waarbij Sentinel-pagina's verhuizen."
            }
          ]
        },
        {
          "title": "Eigen werk van de tool (geen Microsoft-bron)",
          "items": [
            {
              "name": "Persona voorbeelden en matrix",
              "url": "",
              "used": "Tabblad 5",
              "for": "Voorbeeldinrichtingen, afgeleid uit de documentatie hierboven. Ze zijn illustratief en niet in een tenant getest. Valideer ze met een proefaccount."
            },
            {
              "name": "Rollen Analyse en Waarom werkt het niet?",
              "url": "",
              "used": "Tabblad 7, 8",
              "for": "De regels voor ernst (hoog, middel, info), de keuze wat \"kan / voorwaardelijk / kan niet\" betekent en de lijst met veelvoorkomende oorzaken zijn eigen logica op basis van de documentatie en de export. De ernst is een inschatting."
            }
          ]
        }
      ],
      sourcesFootnote: "Zie je iets dat niet meer klopt met de actuele documentatie? Controleer eerst de bron, want de preview-onderdelen (Sentinel in Unified RBAC, scope tags, Data operations, cloud scopes) wijzigen vaak.",
      sheetNames: {
        summary: 'Samenvatting',
        findings: 'Bevindingen',
        matrix: 'Rol-matrix',
        matrixDetail: 'Matrix toelichting',
      },

      // Tooltips per Sentinel rol (i18n)
      roleInfo: {
        reader:      { purpose: 'Read-only toegang tot Sentinel-data: incidenten, alerts, workbooks.', notes: 'Wordt in URBAC: Security data basics (read). Importeerbaar.' },
        responder:   { purpose: 'Reader-rechten plus incidentbeheer en response acties.', notes: 'Wordt in URBAC: Reader + Alerts (manage) + Response (manage).' },
        contributor: { purpose: 'Responder-rechten plus rules, content en resources beheren.', notes: 'Wordt in URBAC: Responder + Detection tuning (manage).' },
        playbookOp:  { purpose: 'Playbooks (Logic Apps) bekijken en handmatig uitvoeren.', notes: 'Nog niet ondersteund in URBAC; blijft voorlopig Azure RBAC.' },
        autoContrib: { purpose: 'Service account permissie voor automation rules.', notes: 'Niet aan personen toewijzen. Nog niet ondersteund in URBAC; service principals blijven voorlopig Azure RBAC.' },
        workbookContrib: { purpose: 'Workbooks aanmaken en verwijderen (naast een Sentinel-rol).', notes: 'Nog niet ondersteund in URBAC; blijft voorlopig Azure RBAC.' },
        logicApp:    { purpose: 'Logic Apps aanmaken, bewerken en uitvoeren.', notes: 'Engineering rol voor playbook-ontwikkeling. Blijft Azure RBAC.' },
        laContrib:   { purpose: 'Beheer van Log Analytics workspace, search uitvoeren.', notes: 'Platform rol; blijft Azure RBAC. Voor data lake: URBAC Data (manage).' },
        laReader:    { purpose: 'Workspace data lezen.', notes: 'Read-only op de workspace zelf; blijft Azure RBAC.' },
        azureOwner:  { purpose: 'Brede Azure rechten op subscription/RG niveau.', notes: 'Niet specifiek voor Sentinel. Vaak te breed; ARM-rechten blijven ook na URBAC-activatie gelden.' },
        multi:       { purpose: 'Combinatie van meerdere rollen, review handmatig.', notes: 'Documenteer in opmerkingen welke rollen.' },
      },
      tooltipReadMore: 'Wat doet deze rol?',

      // Tooltips per Defender built-in rol (label = exact tabel-cel)
      defenderRoleInfo: {
        'Security Reader':          { purpose: 'Read-only toegang tot XDR-data (Security data basics, Exposure Management).', notes: 'Geeft geen Sentinel SIEM-toegang; wel leestoegang tot de data lake workspaces. Voor Sentinel SIEM: Azure- of URBAC-rol.' },
        'Security Operator':        { purpose: 'XDR-data lezen + response acties; data lake read/write.', notes: 'Geen automatisch Sentinel SIEM-incidentbeheer. Gebruik een URBAC Responder-rol of Azure Sentinel Responder.' },
        'Security Administrator':   { purpose: 'Brede security beheerrechten incl. settings en authorization.', notes: 'Hoge privileges, alleen waar nodig en via PIM.' },
        'Global Reader':            { purpose: 'Tenant-breed read op veel workloads, niet alleen security.', notes: 'Vaak te breed voor dagelijks SOC-werk. Gebruik voor compliance/management rapportage.' },
        'Global Administrator':     { purpose: 'Volledige tenant admin, kan alles beheren.', notes: 'Niet als standaard migratierol. Alleen voor noodgevallen, met PIM.' },
        'Custom Unified RBAC role': { purpose: 'Fijnmazige selectie van permissies per workload, incl. Sentinel (preview).', notes: 'Aanrader bij strak least-privilege model. Gebruik Import roles en de permissie catalogus als basis.' },
      },

      catalogRoleLabels: {
        secReader         : 'Security Reader',
        secOperator       : 'Security Operator',
        secAdmin          : 'Security Administrator',
        globalReader      : 'Global Reader',
        globalAdmin       : 'Global Administrator',
        urbacReader       : 'URBAC Reader (Sentinel-eq.)',
        urbacResponder    : 'URBAC Responder (Sentinel-eq.)',
        urbacContributor  : 'URBAC Contributor (Sentinel-eq.)',
        urbacScopedReader : 'URBAC Scoped Reader',
        urbacDataManager  : 'URBAC Data Manager',
        custom            : 'Custom Role (zelf selecteren)',
      },
      catalogSource: 'Bron: Microsoft Learn, Permissions in Microsoft Defender XDR Unified RBAC en Map Microsoft Defender XDR Unified RBAC permissions. Rol-kolommen volgen de Microsoft-mappingtabel; controleer in je eigen tenant.',
      catalogCategories: [
        {
          key: 'data', name: 'Security operations, Security data',
          permissions: [
            { name: 'Security data basics (read)', desc: 'Incidenten, alerts, onderzoeken, advanced hunting, devices, submissions en rapporten lezen; data lake-data (preview). Dit is ook de Sentinel Reader-equivalent.', roles: ['secReader','secOperator','secAdmin','globalReader','globalAdmin','urbacReader','urbacResponder','urbacContributor','urbacScopedReader'] },
            { name: 'Alerts (manage)', desc: 'Alerts beheren, geautomatiseerde onderzoeken starten, scans draaien, onderzoekspakketten verzamelen, device tags beheren. Volgens de Microsoft-mapping zit dit niet in Security Operator.', roles: ['secAdmin','globalAdmin','urbacResponder','urbacContributor'] },
            { name: 'Response (manage)', desc: 'Response-acties uitvoeren, openstaande remediatie goedkeuren/afwijzen, blocked/allowed lists voor automation beheren. (Security Reader/Global Reader hebben dit alleen binnen Defender for Office.)', roles: ['secOperator','secAdmin','globalAdmin','urbacResponder','urbacContributor'] },
            { name: 'Basic live response (manage)', desc: 'Live response-sessie starten, bestanden downloaden en read-only acties op devices (Defender for Endpoint).', roles: ['secOperator','secAdmin','globalAdmin'] },
            { name: 'Advanced live response (manage)', desc: 'Geavanceerde live response: bestanden uploaden en scripts draaien op devices (Defender for Endpoint).', roles: ['secOperator','secAdmin','globalAdmin'] },
            { name: 'File collection (manage)', desc: 'Relevante bestanden verzamelen of downloaden voor analyse, inclusief executables.', roles: ['secOperator','secAdmin','globalAdmin'] },
            { name: 'Email & collaboration quarantine (manage)', desc: 'E-mail in quarantaine bekijken en vrijgeven (Defender for Office 365).', roles: ['secAdmin','globalAdmin'] },
            { name: 'Email & collaboration advanced actions (manage)', desc: 'E-mail verplaatsen of verwijderen (soft/hard delete) naar junk, verwijderde items of inbox.', roles: ['secAdmin','globalAdmin'] },
            { name: 'Automation rules (read / manage)', desc: 'Automation rules bekijken, of aanmaken, wijzigen, in-/uitschakelen en verwijderen.', roles: ['custom'] },
            { name: 'Playbooks (read / manage)', desc: 'Playbooks bekijken, of aanmaken/wijzigen/verwijderen en handmatig testen of draaien in ondersteunde automation-ervaringen. Sentinel Playbook Operator zelf blijft voorlopig Azure RBAC.', roles: ['custom'] },
            { name: 'Integrations (read / manage)', desc: 'Automation-integraties en hun connecties bekijken of beheren.', roles: ['custom'] },
            { name: 'Execute query / soft / hard actions (manage)', desc: 'Acties uitvoeren in oplopende impact: query (alleen ophalen), soft (workflow-status, bijv. comment) en hard (bijv. gebruiker uitschakelen, device isoleren, wachtwoord resetten).', roles: ['custom'] },
            { name: 'Approve soft / hard actions (manage)', desc: 'Verzoeken voor soft of hard acties goedkeuren wanneer goedkeuring vereist is.', roles: ['custom'] },
          ],
        },
        {
          key: 'raw', name: 'Security operations, Raw data (Email & collaboration)',
          permissions: [
            { name: 'Email & collaboration metadata (read)', desc: 'E-mail- en samenwerkingsdata in hunting-scenario’s (advanced hunting, Threat Explorer, campaigns) bekijken. (Defender for Office.)', roles: ['secReader','secOperator','secAdmin','globalReader','globalAdmin'] },
            { name: 'Email & collaboration content (read)', desc: 'E-mailinhoud en bijlagen bekijken en downloaden. Ook beschikbaar als beperktere varianten: alleen e-mails bij alerts, of alleen quarantaine.', roles: ['custom'] },
            { name: 'Email & collaboration content: Quarantine Emails (read)', desc: 'Berichten in quarantaine van alle gebruikers bekijken en downloaden.', roles: ['secReader','secOperator','secAdmin','globalReader','globalAdmin'] },
          ],
        },
        {
          key: 'posture', name: 'Security posture, Posture management',
          permissions: [
            { name: 'Vulnerability management (read)', desc: 'Defender Vulnerability Management-data lezen: software, kwetsbaarheden, ontbrekende KB’s, baselines en devices.', roles: ['secReader','secOperator','secAdmin','globalReader','globalAdmin'] },
            { name: 'Exception handling (manage)', desc: 'Uitzonderingen op security recommendations aanmaken en beheren.', roles: ['secOperator','secAdmin','globalAdmin'] },
            { name: 'Remediation handling (manage)', desc: 'Remediatietickets en -activiteiten aanmaken en beheren.', roles: ['secOperator','secAdmin','globalAdmin'] },
            { name: 'Application handling (manage)', desc: 'Kwetsbare applicaties beheren, inclusief blokkeren/deblokkeren.', roles: ['secAdmin','globalAdmin'] },
            { name: 'Security baseline assessment (manage)', desc: 'Profielen voor baseline-compliance van devices aanmaken en beheren.', roles: ['secAdmin','globalAdmin'] },
            { name: 'Exposure Management (read)', desc: 'Exposure Management-inzichten inclusief Secure Score-aanbevelingen bekijken.', roles: ['secReader','secOperator','secAdmin','globalReader','globalAdmin'] },
            { name: 'Exposure Management (manage)', desc: 'Exposure Management-inzichten beheren.', roles: ['secAdmin','globalAdmin'] },
            { name: 'AI code scan (run / upload / read / manage)', desc: 'AI code scans draaien, resultaten uploaden, bekijken en beheren (Security posture, AI code scan).', roles: ['custom'] },
          ],
        },
        {
          key: 'authz', name: 'Authorization and settings',
          permissions: [
            { name: 'Authorization (read)', desc: 'Device groups en custom/built-in rollen bekijken.', roles: ['secAdmin','globalReader','globalAdmin'] },
            { name: 'Authorization (manage)', desc: 'Device groups en rollen beheren, waaronder custom Unified RBAC-rollen en toewijzingen.', roles: ['secAdmin','globalAdmin'] },
            { name: 'Core security settings (read)', desc: 'Kern-beveiligingsinstellingen van de Defender portal bekijken. (Reader-rollen: alleen Defender for Office/Identity.)', roles: ['secReader','secOperator','secAdmin','globalReader','globalAdmin'] },
            { name: 'Core security settings (manage)', desc: 'Kern-beveiligingsinstellingen van de Defender portal beheren.', roles: ['secOperator','secAdmin','globalAdmin'] },
            { name: 'Detection tuning (manage)', desc: 'Detectietaken beheren: custom detections, alert tuning en threat indicators. Dit is wat Sentinel Contributor extra krijgt boven Responder; zit niet expliciet in de Entra-mapping.', roles: ['urbacContributor','custom'] },
            { name: 'System settings (read)', desc: 'Algemene systeeminstellingen van de Defender portal bekijken.', roles: ['secReader','secOperator','secAdmin','globalReader','globalAdmin'] },
            { name: 'System settings (manage)', desc: 'Algemene systeeminstellingen beheren. (Security Operator alleen binnen Defender for Office.)', roles: ['secAdmin','globalAdmin'] },
          ],
        },
        {
          key: 'dataops', name: 'Data operations (Preview), Sentinel & data lake',
          permissions: [
            { name: 'Data (manage)', desc: 'Dataretentie beheren, data tussen tiers verplaatsen, data lake-tabellen aanmaken en connectors beheren voor Sentinel SIEM en data lake. Preview.', roles: ['urbacDataManager','custom'] },
            { name: 'Analytics Jobs Schedule (read / manage)', desc: 'Analytics jobs plannen en beheren in de Sentinel data lake (Lake Exploration, ADX of notebooks). Preview. Entra: Operator/Admin kunnen jobs beheren.', roles: ['secOperator','secAdmin','globalAdmin','custom'] },
          ],
        },
      ],
    },

    en: {
      langName: 'English',
      appTitle: 'URBAC Lens',
      appSubtitle: 'From Sentinel roles to Defender XDR Unified RBAC',

      tabOverview: 'Overview',
      tabMapping: '1. Sentinel → Defender Mapping',
      tabDefender: '2. Defender Built-in Roles',
      tabPlaybooks: '3. Playbook Roles',
      tabXdrPlus: '4. XDR + Sentinel scenario',
      tabScope: '5. Scope Examples',
      tabCatalog: '6. Permission Catalog',

      overviewTitle: "What this tool is for",
      overviewIntro: "Use this tool to convert Sentinel roles (Azure RBAC) to Defender XDR Unified RBAC (URBAC). It shows which role maps to which, how to set up scoping and what does and does not carry over automatically. You can have an export of your URBAC roles checked on tab 7, and tab 8 shows why something does not work. You can export the result of the analysis to Excel.",
      statusBannerTitle: 'Sentinel / Defender RBAC status, content checked on 18 December 2026',
      statusBanner: [
        '<strong>Unified RBAC is switched on automatically from December 2026</strong> for tenants (MC1537494). Existing roles are imported first and it becomes active about 30 days after the in-portal notice. Opt-out is only possible after activation. Review the imported roles within those 30 days.',
        'Sentinel in the Azure portal is retired on <strong>31 March 2027</strong> (extended from 1 July 2026); after that Sentinel is only available in the Defender portal.',
        '<strong>Sentinel in Unified RBAC</strong> (with Import roles and row-level scoping) and the <strong>Data operations</strong> permissions for the data lake are in <strong>public preview</strong> (announced in March 2026). Check the current status on Microsoft Learn before advising.',
        'Entra roles (Security Reader/Operator/Administrator) do <strong>not automatically</strong> grant access to Sentinel SIEM data. See tab 4 for what does and does not work automatically.',
        '<strong>Playbook Operator, Automation Contributor and Workbook Contributor</strong> are not yet supported in Unified RBAC and stay Azure RBAC for now.',
        '<strong>Multiple tenants</strong> (MSSP or subsidiaries): cross-tenant delegated access through governance relationships has been generally available since 20 October 2026, including for Sentinel. See the block at the bottom of tab 4.',
      ],
      quickMappingTitle: 'Mapping',
      quickMappingDesc: 'Which Sentinel role maps to which Defender role, and what stays Azure RBAC.',
      quickScopeTitle: 'Scope Examples',
      quickScopeDesc: 'Persona-based examples for scoping (Endpoint, Identity, Email).',
      quickAnalyzeTitle: 'Role Analysis',
      quickAnalyzeDesc: 'Upload your URBAC export and see risks, gaps and what each role can do.',
      quickDiagnoseTitle: 'Why does it not work?',
      quickDiagnoseDesc: 'Pick an action and see the rights it needs and the most common causes.',

      descTitle: 'Role Descriptions',
      descSubtitle: 'Reference for the current Sentinel roles, scope and permissions.',
      mapTitle: 'Role Mapping',
      mapSubtitle: 'Sentinel role → Unified RBAC equivalent, including whether the role is supported in Unified RBAC. For Sentinel SIEM data use a URBAC role (Import roles) or keep using Azure RBAC.',
      playbooksTitle: 'Playbook Roles',
      defenderTitle: 'Defender Built-in Roles',
      migrationPathTitle: 'Recommended migration path',
      scopeTitle: 'Scope Examples',
      scopeIntro: "Scoping defines <strong>what</strong> a role can see and do, and <strong>on which resources</strong>. In Defender XDR Unified RBAC you combine a role (the <em>permissions</em>) with an <em>assignment</em>: the <em>data sources</em> (which services) and per workload a scope (device groups for Endpoint, AD domains for Identity, cloud scopes for Defender for Cloud, scope tags for Sentinel). These examples were checked against Microsoft Learn (1 December 2026) but not tested in a tenant. Validate every setup with a test account.",
      scopeConceptsTitle: "Terms",
      scopePersonasTitle: 'Persona examples',
      scopePersonasSubtitle: "Click a persona for the explanation and the steps to set it up.",
      scopeMatrixTitle: "Overview per persona",
      scopeRulesTitle: "Watch out for",

      // XDR + Sentinel scenario
      xdrPlusTitle: 'Customer already has Defender XDR, what changes when Sentinel is added?',
      xdrPlusIntro: 'Many customers already use Defender XDR and onboard <strong>Sentinel into the Defender portal</strong>. Existing Entra roles (Security Reader, Operator, Administrator) cover <em>XDR data</em> but do <em>not automatically</em> grant access to Sentinel SIEM data. Sentinel incidents, Sentinel tables in Advanced Hunting and the Sentinel menu require the same permissions as in the Azure portal, or Sentinel must be activated per workspace in Unified RBAC (preview). The Azure portal experience for Sentinel ends on <strong>31 March 2027</strong>.',
      xdrPlusAutomaticTitle: 'What works immediately (no role change)',
      xdrPlusAutomatic: [
        'Existing XDR roles (Entra roles or Unified RBAC custom roles) keep working for <strong>Defender XDR data</strong>: incidents, alerts and XDR tables in Advanced Hunting.',
        'Users who can see Sentinel in the Azure portal (Azure RBAC: Reader, Responder, Contributor) see the same Sentinel data in the Defender portal; Sentinel pages respect ARM roles.',
        'Entra <strong>Global Reader, Security Reader, Security Operator and Security Administrator</strong> have read access to all Sentinel data lake workspaces; Operator and Administrator can also write and manage jobs.',
        'The unified incident queue and cross-domain correlation appear after onboarding without extra role configuration. Alerts that have Sentinel SIEM as their source are only visible with Sentinel permissions.',
      ],
      xdrPlusMulti: {
        "title": "Multiple tenants: MTO, GDAP and Lighthouse",
        "intro": "This block is about <strong>multiple tenants</strong>: an MSSP with customers, or an organization with subsidiaries in their own tenants. Multiple countries in <em>one</em> tenant and workspace are handled with Sentinel scoping (tab 5).",
        "decideTitle": "Which route fits?",
        "decide": [
          "Multiple countries or business units in one tenant and one workspace: <strong>Sentinel scoping</strong> with scope tags (tab 5).",
          "Multiple customers or tenants, a partner without CSP status or your own multitenant organization: a <strong>governance relationship</strong> for access and the <strong>MTO portal</strong> to work across tenants.",
          "A partner with CSP status and GDAP through Partner Center: Microsoft Learn still describes that for Defender data. Whether CSP partners also use the new route is not documented (see below)."
        ],
        "noteLabel": "Note",
        "cards": [
          {
            "title": "MTO portal (multitenant management)",
            "text": "One place to view and manage incidents, alerts, hunting and detection rules from multiple tenants. You can also view, create and import roles per tenant there.",
            "note": "It does not grant access by itself: you only see and do what each tenant grants you."
          },
          {
            "title": "Governance relationship (the GDAP model)",
            "text": "An approved relationship between two tenants. Analysts keep using their own account. The selected security groups appear in the customer tenant as remote tenant groups, and the customer assigns Defender URBAC roles (including custom) and Sentinel permissions to them. Generally available since 20 October 2026 for MSSP partners (non-CSP) and multitenant organizations.",
            "note": "Requires Entra ID P1 and a Microsoft 365 E5 license or Sentinel in Defender in both tenants. Sentinel assignments grant management-plane access only."
          },
          {
            "title": "Azure Lighthouse",
            "text": "Delegation for Azure resources, including the Sentinel workspace. Also used for cross-workspace queries and analytics rules across tenants.",
            "note": "According to the MTO overview (Learn, May 2026) it is needed to query a secondary workspace in another tenant. You can query each tenant’s primary workspace without Lighthouse through Advanced Hunting in the MTO portal."
          }
        ],
        "stepsTitle": "How to set up a governance relationship",
        "steps": [
          "Customer (governed tenant): under System > Permissions > Delegated Access, turn on \"Enable invitations\" (off by default) and send an invitation to the partner’s tenant ID.",
          "Partner (governing tenant): in the Defender MTO portal, create an access template with the Entra roles and the security groups that get access, and send the request to the customer. Groups must be security-enabled and role-assignable and cannot be Microsoft 365 groups.",
          "Customer: approve the request under System > Permissions > Microsoft XDR permissions.",
          "Customer: assign permissions to the remote tenant groups. Defender: a URBAC role (including custom). Sentinel: a URBAC role with the workspaces under Data collections, or a Sentinel role through Azure RBAC on the resource group (Assign access to: remote tenant group).",
          "Admin roles you need: Tenant Governance Relationship Administrator (partner), Tenant Governance Administrator (customer, to send the invitation) and, to assign permissions to the groups, User Access Administrator (Azure RBAC) plus at least User Administrator (Entra)."
        ],
        "openTitle": "Not (consistently) documented yet: verify this in your own tenant",
        "open": [
          "Learn pages from before GA sometimes say the opposite. The page on activating Unified RBAC (11 August 2026) still lists GDAP groups as unsupported, while the Unified RBAC overview (26 November 2026) and the GA blog (20 October 2026) say they are supported. This tool follows the newest sources.",
          "Whether cross-tenant hunting on Sentinel data works through the new relationship without Lighthouse or B2B is not documented. The MTO requirements page (19 August 2026) still lists B2B and Lighthouse for Sentinel data.",
          "Whether CSP partners with GDAP through Partner Center follow the same route is not stated in the documentation."
        ],
        "note": "Checked against Microsoft Learn and the Microsoft blog of 20 October 2026 on 1 December 2026, not tested in a tenant."
      },
      xdrPlusStillTitle: 'What still needs action',
      xdrPlusStill: [
        'Sentinel SIEM access stays <strong>Azure RBAC</strong> until you activate Sentinel per workspace in Unified RBAC (preview). After that URBAC is the source; do not change permissions in the Azure portal any more (risk of sync errors).',
        'Activation requires Security Administrator (Entra) plus Subscription Owner, or User Access Administrator plus Sentinel Contributor on the workspace. The MTP Unified RBAC app is granted User Access Administrator on the workspace.',
        '<strong>Playbook Operator, Automation Contributor and Workbook Contributor</strong> are not yet supported in Unified RBAC and stay Azure RBAC for now. Logic App Contributor on the playbook resource group stays Azure RBAC.',
        'Service principals cannot receive Sentinel permissions in Unified RBAC; keep those in Azure RBAC. GDAP groups and remote tenant groups can (see the "Multiple tenants" block further down this tab).',
        'Some actions still need Entra roles: connecting workspaces, changing the primary workspace, connecting first-party connectors and data lake onboarding.',
        'Users with more ARM permissions than URBAC permissions keep seeing <strong>more</strong> Sentinel data. Clean up old Azure assignments after activation.',
        'Defender for Endpoint device groups and Defender for Identity scoping are configured separately. DLP and Insider Risk stay Purview RBAC.',
      ],
      xdrPlusTableTitle: 'Current situation → access to Sentinel in the Defender portal',
      xdrPlusHeaders: ['Current situation', 'Sentinel SIEM access?', 'What this role gets', 'Additional action'],
      xdrPlusRows: [
        ['Security Reader (Entra)',        'Partial', 'Read XDR data (Security data basics, Exposure Management read); data lake read across all workspaces',  'For Sentinel SIEM: Azure role Sentinel Reader or a URBAC Reader role (Security data basics read) on the workspace'],
        ['Security Operator (Entra)',      'Partial', 'Response (manage) on XDR data; data lake read/write and jobs',                                          'To manage Sentinel incidents: Sentinel Responder or a URBAC Responder role'],
        ['Security Administrator (Entra)', 'Partial', 'XDR administration incl. Alerts, Response, Authorization and settings; data lake read/write',            'Sentinel rules/content: Sentinel Contributor or a URBAC Contributor role (Detection tuning)'],
        ['Custom Unified RBAC role',       'Partial', 'Only the permissions you explicitly select',                                                            'Add Sentinel permissions and activate the Sentinel workload per workspace'],
        ['Global Reader (Entra)',          'Partial', 'Broad tenant read and data lake read',                                                                  'Often too broad; prefer a URBAC role'],
        ['Azure RBAC on the workspace only (Sentinel Reader/Responder/Contributor)', 'Yes', 'Sentinel pages work as in the Azure portal; no XDR data',                 'Add XDR permissions in URBAC (e.g. Security data basics) or migrate via Import roles'],
        ['Playbook Operator / Automation Contributor / Workbook Contributor', 'Yes (Azure)', 'Not yet supported in URBAC; stays Azure RBAC for now',                           'No migration; document the assignments'],
      ],
      xdrPlusStepsTitle: 'Recommended onboarding steps',
      xdrPlusSteps: [
        'Inventory Entra roles, URBAC custom roles and Azure RBAC assignments on Sentinel (workspace and playbook resource group).',
        'Onboard the Sentinel workspace(s) into the Defender portal, well before 31 March 2027.',
        'Test with a per-persona test account whether incidents, Advanced Hunting, rules and response are visible and executable.',
        'Decide per workspace: keep Azure RBAC, or activate Sentinel in Unified RBAC (preview) via Import roles and Activate workloads.',
        'Where needed, use reusable scopes (scope tags) for row-level access between teams (preview).',
        'Leave Playbook Operator, Automation Contributor, Workbook Contributor and service principals in Azure RBAC for now and record that.',
        'Define a rollback (Workload settings → deactivate) and document where each permission comes from for audits and new joiners.',
      ],

      // Permission catalog
      catalogTitle: 'Defender Unified RBAC Permission Catalog',
      catalogIntro: 'Search per <strong>permission</strong> to see who has it. Permissions are grouped per Defender domain. Each row shows which built-in roles automatically receive the permission.',
      catalogSearchPlaceholder: 'Search by permission or description…',
      catalogFilterAll: 'All roles',
      catalogEmpty: 'No permissions found for this search.',
      catalogShowOnly: 'Show only role:',

      tabAnalyze: "7. Role Analysis (CSV)",
      tabDiagnose: "8. Why does it not work?",
      anTitle: "Role Analysis: check a URBAC export",
      anIntro: "Upload the CSV export from <strong>Defender portal → System → Permissions → Roles → Export</strong>. The tool checks the roles for risks and gaps and shows per role what a user can and cannot do. <strong>The data stays in your browser</strong> and is not stored.",
      dxTitle: "Why does it not work? Diagnosis per action",
      dxIntro: "Pick what a user needs to be able to do. You see which URBAC permissions and Azure roles are needed, the most common causes and, if you loaded an export on tab 7, whether each role can do it.",
      an: {
        "pick": "Choose CSV file…",
        "drop": "or drag the file here",
        "clear": "Clear",
        "loaded": "{n} roles loaded",
        "errNoHeader": "This does not look like a URBAC roles export: the columns \"Unique ID\" and \"Role name\" are missing.",
        "noData": "No export loaded yet.",
        "noDataDx": "Load an export on tab 7 to see per role whether the action works.",
        "activation": "Activation status per workload",
        "active": "Active",
        "inactive": "Not active",
        "sevLabels": {
          "high": "High",
          "med": "Medium",
          "info": "Info"
        },
        "sumLabels": [
          "Roles",
          "High",
          "Medium",
          "Info"
        ],
        "exportBtn": "Export to Excel",
        "exportNote": "Severity is an estimate based on the export and the Microsoft documentation. Check findings in your own tenant before acting on them.",
        "exportFile": "File",
        "exportDate": "Analysed on",
        "exportItem": "Item",
        "exportValue": "Value",
        "exportNoteLabel": "Note",
        "exportAction": "Action",
        "exportVerdict": "Result",
        "exportReason": "Explanation",
        "findTitle": "Findings",
        "findHeaders": [
          "Severity",
          "Role",
          "Finding",
          "Recommendation",
          "Fix plan"
        ],
        "matrixTitle": "What can a user with this role do?",
        "matrixRole": "Role",
        "matrixLegend": "Yes = can · Partly = conditional (see hover and tab 8) · No = cannot",
        "statusSym": {
          "yes": "Yes",
          "partial": "Partly",
          "no": "No"
        },
        "needsTitle": "What is needed",
        "urbacLabel": "URBAC permissions",
        "azureLabel": "Azure roles / other",
        "causesTitle": "Common causes",
        "perRole": "Per loaded role",
        "actionLabel": "Action",
        "verdictHeaders": [
          "Role",
          "Can do it?",
          "Reason"
        ],
        "none": "None",
        "general": "(general)",
        "map": {
          "title": "Access map",
          "intro": "Who gets access to which data sources and workspaces through which role. Click a group, role or source to see the path.",
          "colGroups": "User groups",
          "colRoles": "Roles",
          "colSources": "Data sources and workspaces",
          "stats": "Groups: {g} · Roles: {r} · Assignments: {a}",
          "legendHigh": "Role with a high finding",
          "legendMed": "Role with a medium finding",
          "legendSource": "Data source",
          "legendColl": "Sentinel workspace",
          "hint": "Click a block for details. Click an empty spot or press Esc to clear.",
          "empty": "The export has no assignments, so there is no access to draw.",
          "note": "The map only shows what is in the export: groups, roles, data sources and workspaces. Device groups, scope tags and Entra roles are not in it.",
          "types": {
            "group": "Group",
            "role": "Role",
            "source": "Data source",
            "coll": "Sentinel workspace"
          },
          "groupRoles": "Roles of this group",
          "roleGroups": "Groups with this role",
          "items": "Data sources and workspaces",
          "reach": "Who can reach this?",
          "findingsFor": "Findings for this role",
          "noFindings": "No findings",
          "canDoGroup": "What can this group do?",
          "canDoRole": "What can this role do?",
          "combined": "Combined across all roles of this group. It can differ per data source.",
          "noAssignment": "This role has no assignment, so nobody gets it through this export."
        },
        "fixLabels": {
            "fixBtn": "Fix plan",
            "fixTitle": "Fix plan",
            "fixWhat": "What is going on",
            "fixHow": "How to fix it",
            "fixVerify": "Check the result",
            "fixSources": "Sources",
            "fixClose": "Close",
            "fixHint": "Click a finding for the fix plan.",
            "fixNote": "Menu names in the Defender portal change often (the new navigation is in preview). Search for the name if you cannot find a menu. Test every change with a test account first."
          },
          "faq": [
          {
            "q": "After activating Unified RBAC users see less or nothing",
            "a": "A workload only uses Unified RBAC after you activate it. From then on only the URBAC roles count and no longer the old per-product roles.",
            "steps": [
              "Check that the roles were imported (Import roles) and that assignments exist. For Defender for Office 365 only role groups with active users are imported.",
              "Check the data sources and groups in the assignment.",
              "Check the user's group membership.",
              "Emergency brake: deactivating the workload reverts it to the previous model. Roles you created in URBAC then stop applying."
            ],
            "src": [
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          {
            "q": "A user sees more than their URBAC role allows",
            "a": "Entra roles still apply next to URBAC. For Sentinel, Azure roles (ARM) are also still respected, so someone with more Azure permissions sees more.",
            "steps": [
              "Check the user's Entra roles (Security Reader, Operator, Administrator, Global Reader).",
              "Check the Azure roles on the workspace and resource group.",
              "Remove unintended permissions or accept them on purpose. Test with a test account."
            ],
            "src": [
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          {
            "q": "A change to a role or device group does not work right away",
            "a": "Changes can take time. Device groups can take minutes to hours. A change to a scope tag rule can take up to an hour and only applies to newly ingested data.",
            "steps": [
              "Wait and let the user sign in again.",
              "Check that the change was saved and the assignment is correct.",
              "Only then test again."
            ],
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          {
            "q": "A guest or MSSP analyst sees nothing",
            "a": "An analyst from another tenant needs a delegation. Cross-tenant delegated access through governance relationships has been generally available since 20 October 2026, also for Sentinel.",
            "steps": [
              "Check the governance relationship between the two tenants (tab 4).",
              "Assign the role to the remote tenant group and choose data sources and workspaces.",
              "Guest users also need Directory Reader to assign Sentinel incidents.",
              "Older Learn pages sometimes say GDAP groups are not supported. The newest sources say they are."
            ],
            "src": [
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              },
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              }
            ]
          },
          {
            "q": "A user cannot create or change roles",
            "a": "Managing roles needs the Authorization (manage) permission. Global Administrator does not automatically get workspace permissions, but can assign permissions.",
            "steps": [
              "Check that the user has Authorization (Read and manage) in a URBAC role.",
              "Activating workloads needs at least Security Administrator in Entra.",
              "Give admin rights to a small group behind PIM."
            ],
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          },
          {
            "q": "Sentinel tables are empty in Advanced Hunting",
            "a": "Without Sentinel read access you only see XDR tables.",
            "steps": [
              "Check that the user has Sentinel Reader (Azure), or that Sentinel is active in URBAC with the workspace in the assignment.",
              "Check that the workspace is onboarded to the Defender portal.",
              "With row-level scoping you only see rows inside your scope."
            ],
            "src": [
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              },
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          },
          {
            "q": "A user with a scope (row-level) sees no alerts or incidents",
            "a": "SecurityAlerts and SecurityIncidents do not inherit scope from the source tables. An incident is visible if at least one alert is in scope.",
            "steps": [
              "Use AlertsInfo and AlertsEvidence, or tag the Log Analytics tables manually.",
              "A scoped detection must project SentinelScope_CF, otherwise the alert has no scope.",
              "Jupyter Notebooks do not work for scoped users. Playbooks and integrations do not support scoping.",
              "Scoped users cannot manage detection rules, playbooks or automation rules without a separate role."
            ],
            "src": [{"t": "Configure Sentinel scoping (row-level RBAC)", "u": "https://learn.microsoft.com/en-us/defender-xdr/scoping"}]
          },
          {
            "q": "Starting or creating a playbook fails despite Playbooks (manage)",
            "a": "Playbooks (read/manage) in URBAC does not give the right to run Logic App playbooks. That stays Azure RBAC.",
            "steps": [
              "Give Microsoft Sentinel Playbook Operator on the resource group with the playbooks.",
              "Anyone who builds playbooks needs Logic App Contributor on that resource group.",
              "As long as Sentinel is not active in URBAC, Microsoft Sentinel Responder (Azure) is needed."
            ],
            "src": [
              {
                "t": "Roles and permissions in Microsoft Sentinel",
                "u": "https://learn.microsoft.com/en-us/azure/sentinel/roles"
              },
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          },
          {
            "q": "Sync errors between Azure and Defender after activating Sentinel",
            "a": "After activation Unified RBAC is the source and Defender syncs the assignments to Azure. Changes made in Azure can cause sync errors.",
            "steps": [
              "Change permissions only in the Defender portal.",
              "Check that the MTP Unified RBAC app still has User Access Administrator on the workspace.",
              "Undo the changes you made in Azure and redo them in Defender."
            ],
            "src": [
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          {
            "q": "A scoped role in Defender for Cloud Apps no longer works",
            "a": "Once Unified RBAC is active, some built-in scoped roles are gone: App/instance admin, User group admin, Cloud Discovery global admin and Cloud Discovery report admin. App governance is managed with Entra roles only, except the OAuthAppInfo table in Advanced Hunting.",
            "steps": [
              "Look at the mapping of Cloud Apps roles and choose an equivalent URBAC role.",
              "Test with a test account."
            ],
            "src": [
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          {
            "q": "Something falls outside Unified RBAC (Intune, Exchange PowerShell, DLP)",
            "a": "Not everything runs through URBAC. Intune endpoint security settings are not supported. Exchange Online PowerShell and Security & Compliance PowerShell still use Exchange roles. DLP and Insider Risk Management in the Defender portal fall under Microsoft Purview RBAC. Unified RBAC only works for the Defender portal.",
            "steps": [
              "Manage those parts in their own model (Intune, Exchange, Purview).",
              "Include that in your role overview per team."
            ],
            "src": [
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          {
            "q": "A user sees no devices (Defender for Endpoint)",
            "a": "Per-device visibility runs through device groups. A device group with no assigned Entra groups is visible to all users with portal access.",
            "steps": [
              "Check the device groups and the User access step. They are not in the export.",
              "Check that the role has the Defender for Endpoint data source.",
              "Changes can take minutes to hours."
            ],
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              }
            ]
          },
          {
            "q": "A service principal or automation account gets no access to Sentinel",
            "a": "Assigning to a service principal is not supported for Sentinel in Unified RBAC.",
            "steps": [
              "For Sentinel use Azure RBAC on the workspace or resource group.",
              "Give the account only the role the integration needs."
            ],
            "src": [
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          {
            "q": "A new tenant cannot export the old roles",
            "a": "Since 2025 Unified RBAC is the default for new Defender for Endpoint and Defender for Identity tenants, and since July 2026 for new Defender for Office 365 Plan 2 organisations. They cannot export roles from the old model.",
            "steps": [
              "Create the roles directly in Unified RBAC.",
              "Existing tenants keep their old configuration until you activate."
            ],
            "src": [
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              },
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          }
        ],
        "faqTitle": "Common problems",
        "faqIntro": "The problems seen most often in practice, with the cause and what to do. Click a question.",
        "fixes": {
          "sentinelInactive": {
            "steps": [
              "Choose the direction first. Option A: turn Sentinel on in Unified RBAC, so URBAC becomes the source. Option B: stay on Azure RBAC for now. This is the customer's decision.",
              "Option A, step 1: take stock of current access. Azure portal > Sentinel workspace > Access control (IAM) > Role assignments. Note per group whether they have Sentinel Reader, Responder or Contributor, and at which level (workspace or resource group).",
              "Option A, step 2: compare that with the export. Which groups have which URBAC role with 'Microsoft Sentinel: All existing and future workspaces'? Note that 'future' means every new workspace comes along automatically.",
              "Option A, step 3: check you are allowed to activate. You need Security Administrator in Entra, plus Subscription Owner, or User Access Administrator and Sentinel Contributor on the workspace.",
              "Option A, step 4: turn Sentinel on for one test workspace. Defender portal > System > Permissions > Microsoft Defender XDR > Workload settings > Sentinel > View workspaces. Activating gives the MTP Unified RBAC app the User Access Administrator role on that workspace.",
              "Option A, step 5: test each role with a test account: view and assign an incident, hunt in Sentinel tables, automation rules. Then turn on the remaining workspaces.",
              "Option A, step 6: after activation, change permissions only in the Defender portal. Changes in Azure RBAC can cause sync errors. Playbook Operator, Automation Contributor and Workbook Contributor stay Azure RBAC, and service principals are not supported.",
              "Option B: remove the Sentinel parts from the URBAC roles (Playbooks, Automation rules, Workbooks, Integrations, Content Hub and the Sentinel data collection), or leave them on purpose with a note. Then nobody assumes they work."
            ],
            "verify": "Load the new export into this tool after your choice. With option A this finding disappears and the Sentinel checks in the matrix apply. With option B the severity drops to info.",
            "src": [
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              },
              {
                "t": "Roles and permissions in Microsoft Sentinel",
                "u": "https://learn.microsoft.com/en-us/azure/sentinel/roles"
              }
            ]
          },
          "activationUnknown": {
            "steps": [
              "In the Defender portal go to System > Permissions > Microsoft Defender XDR > Roles and choose Export.",
              "Check that the file has an 'Activation status' block at the bottom, with a line for Microsoft Sentinel.",
              "Load the file into this tool again."
            ],
            "verify": "The message about the unknown activation status disappears and the Sentinel checks in the matrix are no longer 'uncertain'.",
            "src": [
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          },
          "noDataBasics": {
            "steps": [
              "Defender portal > System > Permissions > Microsoft Defender XDR > Roles, and open the role.",
              "Choose Edit and go to Security operations > Security data. Set Security data basics to Read.",
              "Check in the assignment which data sources (and for Sentinel which workspaces) the role applies to.",
              "Save and test with a test account from the group."
            ],
            "verify": "Load a new export: the finding is gone and 'View incidents and alerts' shows yes for this role.",
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "Permissions in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details"
              }
            ]
          },
          "noAlertsManage": {
            "steps": [
              "Decide whether this role should manage incidents (assign, change status). If not: remove the response permissions from the role. If so: continue with step 2.",
              "Roles > the role > Edit > Security operations > Security data. Set Alerts to Manage.",
              "Check that Security data basics (read) is on too. That is the prerequisite.",
              "Test with a test account: assign and close an incident."
            ],
            "verify": "In the new export 'Assign / manage incident' shows yes for this role.",
            "src": [
              {
                "t": "Permissions in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details"
              }
            ]
          },
          "authManage": {
            "steps": [
              "Decide whether this is an admin role. An analyst or VM role should not have Authorization on manage: anyone who can manage roles can give themselves extra permissions.",
              "Do you need admins? Create a separate role, for example 'URBAC Role Admin', with Authorization (Read and manage). Assign it to a small group.",
              "Put that admin group behind PIM for Groups: eligible instead of permanent membership, with MFA, justification and a short activation time.",
              "Set Authorization back to Read in the original role: Roles > the role > Edit > Authorization and settings > Authorization.",
              "Mind the Entra roles: Security Administrator and Global Administrator still apply next to URBAC and already grant admin rights.",
              "Test with a test account: the user can see roles but not change them."
            ],
            "verify": "Load a new export: Authorization is Read-only and this finding is gone. The admin role shows up with a small group.",
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "PIM for Groups",
                "u": "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/concept-pim-for-groups"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          "settingsManage": {
            "steps": [
              "Ask per role which team has to change settings. Usually that is engineers or admins, not analysts.",
              "Set the role back to read: Core security settings (read), Security settings (read-only) and System settings (read). Roles > the role > Edit > Authorization and settings.",
              "For those who do need to change settings, create a separate admin role for a small group, behind PIM.",
              "Test with a test account that the team can still read what it needs."
            ],
            "verify": "In the new export the manage permissions on settings are gone from this role, and this finding disappears.",
            "src": [
              {
                "t": "Permissions in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details"
              },
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              }
            ]
          },
          "advLive": {
            "steps": [
              "Limit Advanced live response to a small group: create a dedicated role, for example 'Live response Advanced', and assign it to senior responders.",
              "Remove Advanced live response (manage) from the general roles. Keep Basic live response where needed.",
              "Put that group behind PIM with justification and a short activation time.",
              "In Defender for Endpoint (Settings > Advanced features) check that live response, and the option for unsigned scripts, are on or off on purpose.",
              "Make sure use can be traced: check in your tenant where live response activity is visible (Action center and audit log)."
            ],
            "verify": "Only the dedicated role still has Advanced live response (manage). This finding stays as info for that one role, and that is correct.",
            "src": [
              {
                "t": "Live response in Defender for Endpoint",
                "u": "https://learn.microsoft.com/en-us/defender-endpoint/live-response"
              },
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              }
            ]
          },
          "execHard": {
            "steps": [
              "Decide who may run hard actions (such as disabling a user or isolating a device), and who approves them.",
              "Want the four-eyes principle? Keep Execute hard actions with the analysts and give Approve hard actions only to a second group (senior or team lead) in a separate role.",
              "Remove Approve hard actions from roles that also have Execute hard actions, otherwise the same person approves their own action.",
              "Test with test accounts how running and approving work in your tenant before you roll it out. This tool has not tested that behaviour in a tenant."
            ],
            "verify": "In the new export Execute and Approve are spread over different roles. This finding stays as info for the executing role.",
            "src": [
              {
                "t": "Permissions in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details"
              }
            ]
          },
          "noSentinelColl": {
            "steps": [
              "This only matters when Sentinel is or becomes active in URBAC. First decide whether this role should see Sentinel data.",
              "Should it? Roles > the role > Edit > Assignments > open the assignment > Data collections > Microsoft Sentinel. Choose the right workspaces.",
              "Should it not? Leave the data collection empty, but then also remove the Sentinel permissions from the role (Playbooks, Automation rules, Workbooks, Integrations, Content Hub).",
              "Test with a test account that a Sentinel incident is visible."
            ],
            "verify": "The assignment shows Microsoft Sentinel with the chosen workspaces in the new export, and this finding is gone.",
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          },
          "noAssignment": {
            "steps": [
              "Check whether the role is meant for a team or is a leftover.",
              "Meant for a team? Roles > the role > Edit > Add assignment: give a name, choose the Entra group, the data sources and for Sentinel the workspaces.",
              "A leftover? Delete the role. Note that deleting is permanent and also removes all assignments of the role.",
              "For a new assignment, test with a test account from the group."
            ],
            "verify": "The role has an assignment in the new export, or is no longer listed.",
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              }
            ]
          },
          "noPim": {
            "steps": [
              "Open Entra > ID Governance > Privileged Identity Management > Groups and check whether the named group is listed. This tool only checks whether 'PIM' is in the group name, so this can be a false alarm.",
              "Not listed? Put it under PIM for Groups and make users eligible instead of permanent members.",
              "Set activation requirements: MFA, justification and a short duration. For the highest permissions also approval.",
              "Want the tool to recognise it? Put 'PIM' in the group name."
            ],
            "verify": "All groups with high permissions are PIM groups with eligible members. This finding then disappears if the name shows it.",
            "src": [
              {
                "t": "PIM for Groups",
                "u": "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/concept-pim-for-groups"
              }
            ]
          },
          "duplicates": {
            "steps": [
              "No action needed. Duplicate lines come from the export: Vulnerability management, for example, is listed for both Defender for Endpoint and Vulnerability Management.",
              "The tool counts duplicate permissions once, so the analysis is not affected."
            ],
            "verify": "Nothing to check.",
            "src": [
              {
                "t": "Permissions in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details"
              }
            ]
          },
          "playbookOperator": {
            "steps": [
              "Playbooks (read/manage) in URBAC does not give the right to run Sentinel Logic App playbooks. That stays Azure RBAC.",
              "Azure portal > the resource group with the playbooks > Access control (IAM) > Add role assignment > Microsoft Sentinel Playbook Operator, for the analyst group.",
              "As long as Sentinel is not active in URBAC they also need Microsoft Sentinel Responder (Azure) on the workspace or resource group.",
              "Anyone who builds playbooks needs Logic App Contributor on that resource group.",
              "Automation Contributor is for the Sentinel service itself (automation rules that start playbooks), not for users."
            ],
            "verify": "A test account from the analyst group can start a playbook manually from an incident.",
            "src": [
              {
                "t": "Roles and permissions in Microsoft Sentinel",
                "u": "https://learn.microsoft.com/en-us/azure/sentinel/roles"
              },
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          },
          "readerWithManage": {
            "steps": [
              "Open the role: Defender portal > System > Permissions > Microsoft Defender XDR > Roles, and look at the permissions.",
              "Is read enough for the target group? Then set all manage, execute and approve permissions back to read or remove them.",
              "Do they really need those permissions? Then rename the role (Edit > name) and check that the group in it is allowed to have them.",
              "Test with a test account from the group."
            ],
            "verify": "In the new export the role has no write permissions anymore, or a name that matches the permissions.",
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "Permissions in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details"
              }
            ]
          },
          "emailContent": {
            "steps": [
              "Decide which team really needs the content of emails, for example for phishing investigations.",
              "Let analysts read only 'Emails associated with alerts' and 'Quarantine Emails'. Remove 'All Emails': Roles > the role > Edit > Security operations > Raw data (Email & collaboration).",
              "Give 'All Emails' only to a small group (for example incident response) behind PIM.",
              "Agree with the data protection officer who may see email content and document it.",
              "Test with a test account that analysts can still work on alerts with email."
            ],
            "verify": "In the new export only the small group has 'All Emails (read)'. This finding then only stays on that role.",
            "src": [
              {
                "t": "Permissions in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details"
              }
            ]
          },
          "serviceAccount": {
            "steps": [
              "Confirm what the account does (for example an integration with another product) and who owns it.",
              "Give only the permissions the integration needs. Remove the rest from the role.",
              "Prevent interactive use: restrict sign-in with Conditional Access (known locations) and do not let a person work with it.",
              "Keep the password or secret in a vault and rotate it regularly.",
              "Note: service principals are not supported for Sentinel in URBAC. For Sentinel that stays Azure RBAC.",
              "Is it a temporary fix? Agree on an end date or review moment and note it on the role."
            ],
            "verify": "The role only has the permissions the integration needs, the account has an owner and sign-ins are restricted.",
            "src": [
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              },
              {
                "t": "Activate Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac"
              }
            ]
          },
          "vendorExternal": {
            "steps": [
              "Check whether the role only has read permissions. If so, the risk is smaller.",
              "Limit the scope: choose only the data sources the party needs. For Endpoint, device groups decide which devices are visible. They are not in the export, so check them in the Defender portal.",
              "External accounts: use guest accounts with an end date and a periodic access review (Entra access reviews or entitlement management).",
              "Require MFA and Conditional Access for external accounts.",
              "Guest users also need Directory Reader to assign Sentinel incidents. For an MSSP in another tenant, use a governance relationship (tab 4).",
              "Record who the contact and owner are and until when the contract runs."
            ],
            "verify": "The role has a deliberate scope, the accounts have an end date and the owner is known.",
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          },
          "allSources": {
            "steps": [
              "Open the assignments: Roles > the role > Edit > Assignments.",
              "Decide per team which services are needed: Endpoint, Office 365, Identity, Cloud Apps, Cloud, Exposure Management, Threat Intelligence, Security for AI.",
              "Replace 'All data sources' with the chosen services. Mind the option 'Include future data sources automatically': only turn it on if the team should also get new services.",
              "Create one assignment per team instead of duplicating a role.",
              "Test with a test account that the team still sees what it needs."
            ],
            "verify": "In the new export the roles only list the intended data sources.",
            "src": [
              {
                "t": "Create custom roles in Unified RBAC",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles"
              },
              {
                "t": "Unified RBAC overview",
                "u": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac"
              }
            ]
          }
        },
        "findings": {
          "sentinelInactive": {
            "m": "Sentinel is not yet turned on in Unified RBAC, yet {n} of {total} roles refer to it. The Sentinel parts in those roles therefore do nothing right now: Azure RBAC decides the access. Roles with Sentinel permissions (Playbooks, Automation rules, Workbooks, Integrations, Content Hub): {roles}.",
            "f": "Choose: turn Sentinel on per workspace in Unified RBAC, or stay on Azure RBAC and remove the Sentinel parts from the roles. Open the fix plan."
          },
          "activationUnknown": {
            "m": "The export has no activation status for Sentinel, so Sentinel checks are uncertain.",
            "f": "Use a full export, including the \"Activation status\" block."
          },
          "noDataBasics": {
            "m": "Role {role} lacks \"Security data basics (read)\": almost nothing in the portal works without it.",
            "f": "Add Security data basics (read)."
          },
          "noAlertsManage": {
            "m": "Role {role} has response permissions but no \"Alerts (manage)\": assigning or closing incidents will fail.",
            "f": "Add Alerts (manage) if the role must manage incidents."
          },
          "authManage": {
            "m": "Role {role} can manage roles and device groups (Authorization read and manage). Users in this role can give themselves extra rights.",
            "f": "Set Authorization to Read-only unless this is an administrator role, and put the role behind PIM."
          },
          "settingsManage": {
            "m": "Role {role} can manage core or system settings (Core security settings manage / Security settings select all / System settings manage).",
            "f": "Check whether the audience needs this; otherwise limit to read."
          },
          "advLive": {
            "m": "Role {role} has Advanced live response (scripts and uploads on devices). High risk.",
            "f": "Limit to a small group with PIM, justification and audit."
          },
          "execHard": {
            "m": "Role {role} can run \"hard actions\" (e.g. disable a user, isolate a device).",
            "f": "Combine with \"Approve hard actions\" for a second person if you want to enforce approval."
          },
          "noSentinelColl": {
            "m": "Role {role} has no Sentinel workspace in its assignment (assigned data collections is empty). Without it the user sees no Sentinel data or incidents, even after activation.",
            "f": "Add \"Microsoft Sentinel\" with the right workspace(s) to the assignment."
          },
          "noAssignment": {
            "m": "Role {role} has no assignment.",
            "f": "Assign the role to a group or delete it if unused."
          },
          "noPim": {
            "m": "Role {role} has high privileges, but the group(s) \"{groups}\" have no PIM in their name.",
            "f": "Verify that activation is just-in-time via PIM (for Groups)."
          },
          "duplicates": {
            "m": "{n} role(s) contain duplicate permissions (e.g. Vulnerability management read twice). Probably an export artefact.",
            "f": "No action needed."
          },
          "playbookOperator": {
            "m": "Playbooks (read/manage) in URBAC does not grant the right to run Sentinel Logic App playbooks. That needs the Azure role Playbook Operator on the playbook resource group, which does not (yet) exist in URBAC.",
            "f": "Assign Playbook Operator to the analyst group on the playbook RG."
          },
          "readerWithManage": {
            "m": "Role {role} is named as a read or view role, but has manage, execute or approve permissions. The name gives a wrong picture of what users can do.",
            "f": "Remove the write permissions, or rename the role so the name is correct."
          },
          "emailContent": {
            "m": "Role {role} can read the content of all emails (Email & collaboration content: All Emails). That touches privacy and GDPR.",
            "f": "Limit it to emails tied to alerts and quarantine, unless the team really needs all content."
          },
          "serviceAccount": {
            "m": "Role {role} looks meant for an automation or service account (the assignment or group name suggests it). Such an account usually has no MFA or PIM, so every permission weighs more.",
            "f": "Give minimal permissions, secure the account and check whether it is still needed."
          },
          "vendorExternal": {
            "m": "Role {role} looks meant for an external party. That needs extra attention for scope, accounts and duration.",
            "f": "Check scope, guest accounts and an end date."
          },
          "allSources": {
            "m": "{n} of {total} roles apply to all data sources instead of a chosen set of services. Roles: {roles}.",
            "f": "Check per team which services are really needed."
          }
        },
        "reasons": {
          "ok": "Sufficient permissions.",
          "missingPerm": "Missing \"{p}\".",
          "sentinelInactive": "Sentinel is not active in URBAC: for Sentinel, Azure RBAC decides (e.g. Sentinel Responder). Your URBAC role does not count here.",
          "unknownActivation": "Sentinel activation status unknown in the export.",
          "noSentinelColl": "No Sentinel workspace in the assignment (assigned data collections empty).",
          "playbookAzure": "Has Playbooks (manage), but Sentinel playbooks also need the Azure role Playbook Operator (not visible in the export).",
          "playbookNoPerm": "No Playbooks permission in URBAC. Running Sentinel playbooks only works via the Azure role Playbook Operator (and Sentinel Responder).",
          "logicAppAzure": "URBAC permission is present, but creating playbooks (Logic Apps) also needs the Azure role Logic App Contributor."
        },
        "actions": {
          "viewIncidents": {
            "label": "View incidents and alerts",
            "urbac": [
              "Security data basics (read)"
            ],
            "azure": "For Sentinel SIEM incidents: Sentinel Reader (Azure) or Sentinel active in URBAC + workspace in the assignment.",
            "causes": [
              "Role lacks Security data basics (read).",
              "MDE: device groups limit which devices are visible.",
              "Sentinel not active in URBAC and no Azure role."
            ]
          },
          "assignIncident": {
            "label": "Assign / manage an incident (Defender XDR)",
            "urbac": [
              "Security data basics (read)",
              "Alerts (manage)"
            ],
            "azure": "None.",
            "causes": [
              "Alerts (manage) is missing.",
              "The incident contains alerts outside the scope (device group); you can only manage it if you can access all alerts.",
              "Role change not yet effective: sign in again or wait a while."
            ]
          },
          "assignSentinelIncident": {
            "label": "Assign an incident (Sentinel SIEM source)",
            "urbac": [
              "Security data basics (read)",
              "Alerts (manage)",
              "Sentinel active in URBAC + workspace in the assignment"
            ],
            "azure": "While Sentinel is not active in URBAC: Microsoft Sentinel Responder (Azure) on the workspace or resource group. Guest users also need Directory Reader.",
            "causes": [
              "Sentinel workload not active in URBAC.",
              "Assigned data collections contains no Sentinel workspace.",
              "No Azure Sentinel Responder (when Sentinel is not active).",
              "Scoped user: incident contains alerts outside the scope.",
              "Multiple Sentinel workspaces: not all activated or assigned."
            ]
          },
          "responseActions": {
            "label": "Run response actions",
            "urbac": [
              "Response (manage)"
            ],
            "azure": "None.",
            "causes": [
              "Response (manage) is missing.",
              "Device outside the user device group.",
              "Action is waiting for approval (Approve soft/hard actions)."
            ]
          },
          "liveResponse": {
            "label": "Live response (basic)",
            "urbac": [
              "Basic live response (manage)"
            ],
            "azure": "Live response must be enabled in the Defender for Endpoint settings.",
            "causes": [
              "Live response is turned off in the tenant.",
              "Device not in scope or offline.",
              "Permission missing."
            ]
          },
          "liveResponseAdv": {
            "label": "Live response (advanced: scripts/uploads)",
            "urbac": [
              "Advanced live response (manage)"
            ],
            "azure": "Advanced live response must be enabled in the settings; \"unsigned scripts\" is a separate setting.",
            "causes": [
              "Advanced live response (manage) is missing.",
              "Advanced live response is turned off in the tenant."
            ]
          },
          "huntingXdr": {
            "label": "Advanced hunting (XDR tables)",
            "urbac": [
              "Security data basics (read)"
            ],
            "azure": "None.",
            "causes": [
              "Device group scope limits Endpoint tables.",
              "Email tables also need Email & collaboration metadata (read)."
            ]
          },
          "huntingSentinel": {
            "label": "Advanced hunting on Sentinel tables",
            "urbac": [
              "Security data basics (read)",
              "Sentinel active in URBAC + workspace in the assignment"
            ],
            "azure": "While Sentinel is not active: Sentinel Reader (Azure) or Log Analytics Reader.",
            "causes": [
              "Sentinel not active in URBAC.",
              "No Sentinel workspace in the assignment.",
              "Table/row scope (scope tags) limits the results."
            ]
          },
          "detectionTuning": {
            "label": "Detection tuning / custom detections",
            "urbac": [
              "Detection tuning (manage)"
            ],
            "azure": "For Sentinel analytics rules: Sentinel Contributor (Azure) or Sentinel active in URBAC.",
            "causes": [
              "Detection tuning (manage) is missing.",
              "Sentinel not active or workspace not assigned."
            ]
          },
          "automationRules": {
            "label": "Manage automation rules (Sentinel)",
            "urbac": [
              "Automation rules (manage)",
              "Sentinel active in URBAC + workspace in the assignment"
            ],
            "azure": "Automation rules that call playbooks: Sentinel Automation Contributor on the playbook RG (service role, Azure).",
            "causes": [
              "Permission missing.",
              "Sentinel not active or workspace not assigned."
            ]
          },
          "runPlaybook": {
            "label": "Run a playbook (Sentinel Logic App)",
            "urbac": [
              "Playbooks (read/manage) for the Defender automation experience"
            ],
            "azure": "Sentinel Playbook Operator on the playbook resource group (Azure, not yet in URBAC), plus Sentinel Responder.",
            "causes": [
              "Playbook Operator missing on the playbook RG.",
              "Only a URBAC role was granted: it does not cover running Logic Apps.",
              "Playbook RG is in a different subscription than the role assignment.",
              "Logic App connections are not authorized."
            ]
          },
          "managePlaybooks": {
            "label": "Create / edit playbooks",
            "urbac": [
              "Playbooks (manage)",
              "Sentinel active in URBAC + workspace in the assignment"
            ],
            "azure": "Logic App Contributor on the playbook resource group (Azure).",
            "causes": [
              "Logic App Contributor missing.",
              "Playbooks (manage) missing."
            ]
          },
          "manageRoles": {
            "label": "Manage roles and device groups",
            "urbac": [
              "Authorization (Read and manage)"
            ],
            "azure": "Security Administrator (Entra) for initial administration.",
            "causes": [
              "Authorization is Read-only.",
              "Only an Entra role with limited rights."
            ]
          },
          "emailQuarantine": {
            "label": "Manage email in quarantine (release, delete)",
            "urbac": [
              "Security data basics (read)",
              "Email & collaboration quarantine (manage)"
            ],
            "azure": "None.",
            "causes": [
              "Role lacks Email & collaboration quarantine (manage).",
              "Defender for Office 365 is not a data source in the assignment.",
              "Unified RBAC is not active for Email & collaboration (see Activation status in the export).",
              "Exchange Online PowerShell and Security & Compliance PowerShell still use Exchange roles. URBAC does not apply there."
            ]
          },
          "emailHunting": {
            "label": "Hunt in email tables (e.g. EmailEvents)",
            "urbac": [
              "Security data basics (read)",
              "Email & collaboration metadata (read)"
            ],
            "azure": "None.",
            "causes": [
              "Role lacks Email & collaboration metadata (read).",
              "Defender for Office 365 is not a data source in the assignment.",
              "Unified RBAC is not active for Email & collaboration, or the licence is not Plan 2 (trials were not supported at first)."
            ]
          },
          "emailContent": {
            "label": "View email content (preview, download)",
            "urbac": [
              "Security data basics (read)",
              "Email & collaboration metadata (read)",
              "Email & collaboration content (read)"
            ],
            "azure": "None.",
            "causes": [
              "Role lacks an Email & collaboration content (read) permission.",
              "A preview also needs metadata (read).",
              "Defender for Office 365 is not a data source in the assignment."
            ]
          },
          "vmHandling": {
            "label": "Vulnerabilities: manage exceptions and remediation",
            "urbac": [
              "Vulnerability management (read)",
              "Exception handling (manage) and/or Remediation handling (manage)"
            ],
            "azure": "None.",
            "causes": [
              "Role lacks Exception handling (manage) or Remediation handling (manage).",
              "The data source Defender for Endpoint & Defender Vulnerability Management is not in the assignment.",
              "Endpoints & Vulnerability Management is not active in Unified RBAC (see Activation status in the export)."
            ]
          },
          "fileCollection": {
            "label": "Collect files and investigation package",
            "urbac": [
              "File collection (manage)"
            ],
            "azure": "None.",
            "causes": [
              "Role lacks File collection (manage).",
              "The device's device group is outside the user's scope.",
              "Only for devices in Defender for Endpoint."
            ]
          }
        }
      },

      footer: '© URBAC Lens · Runs locally in your browser · No data leaves your machine · Content updated: 2026-12-18',

      excelLoading: 'ExcelJS not loaded yet, please wait…',


      yesno: { yes: 'Yes', no: 'No', partial: 'Partial' },

      sentinelRoles: {
        reader: 'Sentinel Reader',
        responder: 'Sentinel Responder',
        contributor: 'Sentinel Contributor',
        playbookOp: 'Sentinel Playbook Operator',
        autoContrib: 'Sentinel Automation Contributor',
        logicApp: 'Logic App Contributor',
        laContrib: 'Log Analytics Contributor',
        laReader: 'Log Analytics Reader',
        workbookContrib: 'Workbook Contributor',
        azureOwner: 'Owner / Contributor (Azure)',
        multi: 'Multiple roles - see Notes',
      },


      descriptionsHeaders: ['Sentinel role', 'Scope', 'Permissions (summary)', 'Notes'],
      descriptions: [
        ['Microsoft Sentinel Reader', 'Resource Group', 'View data, view incidents, view workbooks', 'Read-only role'],
        ['Microsoft Sentinel Responder', 'Resource Group', 'All Reader rights plus manage incidents', 'Tier-1 SOC analysts'],
        ['Microsoft Sentinel Contributor', 'Resource Group', 'All Responder rights plus manage rules/content/resources', 'SOC engineers and architects'],
        ['Microsoft Sentinel Playbook Operator', 'Playbook RG', 'View and manually run playbooks', 'Azure RBAC for now'],
        ['Microsoft Sentinel Automation Contributor', 'Playbook RG', 'Service account permission for automation rules', 'Do not assign to people'],
        ['Logic App Contributor', 'Playbook RG', 'Create, edit and run Logic Apps', 'Stays in Azure RBAC'],
        ['Workbook Contributor', 'Workbook / Resource Group', 'Create and delete workbooks (alongside a Sentinel role)', 'Not yet supported in URBAC; stays Azure RBAC for now'],
        ['Log Analytics Contributor', 'Workspace', 'Manage workspace and run search', 'Stays in Azure RBAC'],
        ['Log Analytics Reader', 'Workspace', 'Read workspace data', 'Stays in Azure RBAC'],
      ],

      mappingHeaders: ['Sentinel role (old)', 'Defender XDR role (new)', 'Key permissions', 'Scope', 'In Unified RBAC?', 'Notes'],
      mapping: [
        ['Sentinel Reader', 'URBAC Reader (custom role)', 'Security data basics (read)', 'Defender portal (per workspace)', 'Yes', 'Importable via Import roles (preview)'],
        ['Sentinel Responder', 'URBAC Responder (custom role)', 'Security data basics (read), Alerts (manage), Response (manage)', 'Defender portal (per workspace)', 'Yes', 'Importable via Import roles (preview)'],
        ['Sentinel Contributor', 'URBAC Contributor + Responder (custom role)', 'Responder permissions + Detection tuning (manage)', 'Defender portal (per workspace)', 'Yes', 'Importable; Azure rights for e.g. installing solutions still need separate review'],
        ['Sentinel Playbook Operator', '- (Azure RBAC for now)', 'N/A', 'Azure IAM on Playbook RG', 'No', 'Not yet supported in URBAC'],
        ['Sentinel Automation Contributor', '- (Azure RBAC for now)', 'N/A', 'Azure IAM on Playbook RG', 'No', 'Service account role; not yet supported in URBAC'],
        ['Workbook Contributor', '- (Azure RBAC for now)', 'N/A', 'Azure IAM on resource group', 'No', 'Not yet supported in URBAC'],
        ['Logic App Contributor', '- (stays in Azure RBAC)', 'N/A', 'Azure IAM on Playbook RG', 'No', 'Stays in Azure'],
        ['Log Analytics Contributor', 'Azure RBAC stays; URBAC Data Manager for data lake', 'Data (manage): retention, tiers, data lake tables, connectors (preview)', 'Azure IAM on workspace', 'Partial', 'Grants parallel write rights in data lake experiences'],
        ['Log Analytics Reader', 'Azure RBAC stays; URBAC Scoped Reader for scoped data', 'Security data basics (read), only with Sentinel scope', 'Azure IAM on workspace', 'Partial', 'Grants parallel read rights in data lake experiences'],
      ],

      playbookHeaders: ['Role', 'Permissions', 'When to assign', 'Scope'],
      playbookRoles: [
        ['Sentinel Playbook Operator', 'View and manually run playbooks', 'Analyst may run, not modify', 'Azure IAM on Playbook RG'],
        ['Logic App Contributor', 'Create, modify and run playbooks', 'Engineer manages playbooks', 'Azure IAM on Playbook RG'],
        ['Sentinel Automation Contributor', 'Service account for automation rules', 'Service account only', 'Azure IAM on Playbook RG'],
        ['Workbook Contributor', 'Create and delete workbooks', 'Alongside a Sentinel role, for workbook authors', 'Azure IAM on resource group'],
      ],


      defenderHeaders: ['Defender built-in role', 'Type', 'What can this role do?', 'Suitable for', 'Sentinel migration advice', 'Note'],
      defenderBuiltIn: [
        ['Security Reader',          'Entra built-in', 'Security data basics (read) and Exposure Management (read) across XDR workloads; read access to all Sentinel data lake workspaces.', 'Auditors, L1 read-only analysts',    'Works for XDR data. For Sentinel SIEM per workspace: Azure Sentinel Reader or a URBAC Reader role.',                  'Defender for Endpoint devices need additional device group configuration.'],
        ['Security Operator',        'Entra built-in', 'Security data basics (read) + Response (manage), live response and vulnerability handling (Endpoint); data lake read/write and jobs.', 'SOC Analysts (Tier 1/2)',            'Partial replacement for Sentinel Responder. Sentinel incidents need a URBAC Responder role or Azure Sentinel Responder.', 'Per the Microsoft mapping Alerts (manage) is not part of Security Operator; test in your tenant.'],
        ['Security Administrator',   'Entra built-in', 'All XDR permissions: Alerts and Response (manage), Authorization, security and system settings; data lake read/write.',                'SOC Engineers, SecOps leads',        'Closer to a Sentinel Contributor equivalent (rules/tuning) than a 1-to-1 replacement; high privilege.',                'Only where needed; always with PIM.'],
        ['Global Reader',            'Entra built-in', 'Tenant-wide read; Security data basics (read) and Exposure Management (read); data lake read.',                                      'Compliance/management reporting',    'Only use when broad tenant-read is truly needed.',                                                                   'Often too broad for daily SOC work.'],
        ['Global Administrator',     'Entra built-in', 'Full tenant admin.',                                                                                                                  'Break-glass, platform admin',        'Do not use as a default migration role.',                                                                            'Only for exceptions and emergency scenarios; always with PIM.'],
        ['Custom Unified RBAC role', 'Defender custom','Fine-grained permissions per workload, incl. Sentinel (preview), Data operations (preview) and row-level scopes.',                          'Organisations with strict least-privilege', 'Recommended for Sentinel: Reader/Responder/Contributor equivalents, plus Scoped Reader and Data Manager.',    'Start with Import roles and test per persona.'],
      ],
      migrationPath: [
        'Sentinel Reader → URBAC Reader (Security data basics read)',
        'Sentinel Responder → URBAC Responder (+ Alerts and Response manage)',
        'Sentinel Contributor → URBAC Contributor (+ Detection tuning manage)',
        'Unified RBAC is switched on automatically from December 2026: review the imported roles in the ~30 days between notice and activation, before they take effect',
        'Use Import roles to copy Sentinel roles and assignments, then activate Sentinel per workspace (Activate workloads)',
        'Playbook Operator, Automation Contributor, Workbook Contributor and service principals stay Azure RBAC for now (not yet supported in URBAC)',
        'Use scope tags for row-level access where teams must keep data separate (preview)',
        'Validate per team, lower privileges and finish before 31 March 2027 (end of Sentinel in the Azure portal)',
      ],

      scopeHeaders: ["Persona", "Role", "Endpoint data source", "Device group", "Identity (MDI)", "Email (MDO)", "Access level", "Implementation"],
      scope: [
        [
          "L1 SOC",
          "URBAC custom role (Security data basics read)",
          "Yes",
          "Workstations",
          "No",
          "No",
          "Alerts / incidents (read)",
          "Role + Endpoint data source + device group Workstations (User access)"
        ],
        [
          "L2 SOC",
          "URBAC custom role (+ Response manage, optionally Alerts manage)",
          "Yes",
          "Servers",
          "Yes",
          "Yes",
          "Incidents + response",
          "Data sources Endpoint, Identity and Office 365; device group Servers (applies to Endpoint only)"
        ],
        [
          "SecOps Engineer",
          "Security Administrator (Entra) or URBAC engineer role",
          "Yes",
          "All devices",
          "Yes",
          "Yes",
          "Full",
          "Tenant-wide, via PIM and with access reviews"
        ],
        [
          "Restricted SOC",
          "URBAC custom role (read only)",
          "Yes",
          "Workstations",
          "No",
          "No",
          "Incidents (read)",
          "One data source (Endpoint) + device group; no Alerts/Response manage"
        ],
        [
          "Threat Hunter",
          "URBAC custom role (read + hunting)",
          "Yes",
          "All devices",
          "Yes",
          "Yes",
          "Read + hunt",
          "Security data basics (read) + Email & collaboration metadata (read); no manage"
        ],
        [
          "Tier-3 Responder",
          "Security Operator (Entra) or custom role with live response",
          "Yes",
          "All devices",
          "Yes",
          "Yes",
          "Response + live response",
          "Live response enabled in Advanced features; role via PIM"
        ],
        [
          "Identity Threat Analyst",
          "URBAC custom role, data source Defender for Identity",
          "No",
          "-",
          "Yes",
          "No",
          "Incidents + response (identity)",
          "Scope on AD domains in the assignment"
        ],
        [
          "Email Security Analyst",
          "URBAC custom role, data source Defender for Office 365",
          "No",
          "-",
          "No",
          "Yes",
          "Incidents + quarantine",
          "Email metadata/quarantine/advanced actions; no per-mailbox scoping documented"
        ],
        [
          "Cloud Security / DevSecOps",
          "URBAC custom role, data sources Defender for Cloud / Exposure Management",
          "No",
          "-",
          "No",
          "No",
          "Cloud alerts + posture",
          "Cloud scopes (preview) + Azure RBAC on the resources"
        ],
        [
          "Compliance / Auditor",
          "URBAC Reader role or Global Reader",
          "Yes",
          "All devices",
          "Yes",
          "Yes",
          "Read",
          "Audit logs go via Purview (outside URBAC)"
        ],
        [
          "CISO / Executive",
          "URBAC Reader role (Security data basics + Exposure Management read)",
          "Yes",
          "All devices",
          "Yes",
          "Yes",
          "Overview",
          "Workbook or Power BI; no portal access needed"
        ],
        [
          "Helpdesk Tier-1",
          "Entra Helpdesk Administrator",
          "No",
          "-",
          "No",
          "No",
          "No Defender data",
          "Outside URBAC; Entra and Intune roles"
        ],
        [
          "Sentinel Scoped Analyst",
          "URBAC custom role + Sentinel scope",
          "-",
          "-",
          "No",
          "No",
          "Incidents/data of own BU or country",
          "Scope tag per table, linked in the assignment (preview)"
        ],
        [
          "MSSP Analyst",
          "URBAC custom role for remote tenant group",
          "Per assignment",
          "Per assignment",
          "Per assignment",
          "Per assignment",
          "Incidents/data of the customer tenant",
          "Governance relationship, then role + data sources + workspaces in the customer tenant"
        ]
      ],
      scopeConcepts: [
        {
          "icon": "",
          "title": "Data source",
          "text": "In the assignment you choose which services the permissions apply to (e.g. Defender for Endpoint, Office 365, Identity, Sentinel). For access to Nation-State Notification alerts you pick Microsoft Threat Intelligence as the data source (described only on the Unified RBAC overview page). Read access on one data source does not give alerts from other services. Create one assignment per team."
        },
        {
          "icon": "",
          "title": "Device Group (Endpoint)",
          "text": "Per-device visibility is still governed by device groups, configured separately. A device group with no Entra groups assigned is visible to all users with portal access. Changes can take minutes to hours."
        },
        {
          "icon": "",
          "title": "Identity scope",
          "text": "For Defender for Identity you restrict on Active Directory domains in the assignment. A separate Entra ID Protection data source is not described in the URBAC documentation."
        },
        {
          "icon": "",
          "title": "Email (Office 365)",
          "text": "You pick Defender for Office 365 as a data source. Unified RBAC for Office 365 was initially Plan 2 only (no trials) and has been the default for new Plan 2 organisations since July 2026 (MC1246006). Scoping per mailbox or domain is not described in the URBAC documentation; the permissions decide what someone can do (metadata, quarantine, content, advanced actions)."
        },
        {
          "icon": "",
          "title": "Cloud scopes (preview)",
          "text": "For Defender for Cloud you segment subscriptions, accounts and projects into scopes. Activation is one-time and irreversible; users also need Azure RBAC."
        },
        {
          "icon": "",
          "title": "Sentinel Scope (preview)",
          "text": "Row-level access to Sentinel data via reusable scope tags (e.g. Location == Spain). Only newly ingested data is tagged; XDR tables cannot be scoped. Scopes can only be assigned to URBAC roles, not to Azure RBAC or Entra roles."
        },
        {
          "icon": "",
          "title": "Access Level",
          "text": "What the role can do: read (Security data basics), manage incidents (Alerts manage), respond (Response manage) or administer (Authorization, settings, Detection tuning)."
        },
        {
          "icon": "",
          "title": "Implementation",
          "text": "The concrete action in the Defender portal: create a URBAC role with an assignment, set up a device group or scope, or assign an Entra/Azure role."
        }
      ],
      scopePersonas: [
        {
          "title": "L1 SOC Analyst",
          "role": "URBAC custom role (or Entra Security Reader)",
          "tagline": "Triages alerts on workstations and passes them on.",
          "who": "First-line analysts who review alerts and escalate to L2.",
          "sees": [
            "Alerts and incidents on workstations",
            "Limited device details",
            "No mailboxes, no identity actions"
          ],
          "doesNot": [
            "No response actions (no isolate, no quarantine)",
            "No configuration changes",
            "No access to servers"
          ],
          "why": "Reading is enough for triage. Limiting to workstations keeps servers out of view.",
          "steps": [
            "Create a Device Group \"Workstations\" (Settings → Endpoints → Device groups; filter on OS, name or tag).",
            "On the \"User access\" step of the device group, grant only the L1 group access. Without assignment, a device group is visible to all users with portal access.",
            "Create a URBAC role with Security data basics (read) and assign it to the L1 group with data source Defender for Endpoint. Entra roles keep applying alongside URBAC and can bypass the restriction: test this with a test account.",
            "Test: only workstation alerts visible, no response buttons. Device group changes can take hours."
          ],
          "labels": {
            "who": "Who",
            "sees": "Can see and do",
            "doesNot": "Cannot",
            "why": "Why",
            "steps": "How to set it up"
          }
        },
        {
          "title": "L2 SOC Analyst",
          "role": "URBAC custom role (or Entra Security Operator)",
          "tagline": "Investigates incidents and takes action on servers.",
          "who": "Tier-2 analysts who investigate incidents and contain confirmed threats.",
          "sees": [
            "Alerts/incidents on servers and related workstations",
            "Identity signals (risky users, sign-ins)",
            "Email investigations and headers"
          ],
          "doesNot": [
            "No tenant-wide configuration",
            "No role management",
            "Not always access to OT/specialty groups"
          ],
          "why": "On servers you need to isolate machines and stop processes. Identity and mail signals help follow an attack across domains.",
          "steps": [
            "Create a Device Group \"Servers\" (filter on OS, domain or tag).",
            "Create a URBAC role with Security data basics (read) and Response (manage), plus Alerts (manage) if the L2 group must assign incidents. Per the Microsoft mapping, Entra Security Operator has Response but not Alerts (manage).",
            "In the assignment choose the data sources Defender for Endpoint, Defender for Identity and Defender for Office 365.",
            "Give the L2 group access to Device Group \"Servers\" (User access). Device groups only apply to Endpoint, not to Identity or Email."
          ],
          "labels": {
            "who": "Who",
            "sees": "Can see and do",
            "doesNot": "Cannot",
            "why": "Why",
            "steps": "How to set it up"
          }
        },
        {
          "title": "SecOps Engineer",
          "role": "Security Administrator (Entra) or URBAC engineer role",
          "tagline": "Manages detections, automation and settings for the whole tenant.",
          "who": "Engineers who manage detection rules, automation and custom roles.",
          "sees": [
            "All devices, identities and mailboxes",
            "Configuration settings",
            "Audit logs and role assignments"
          ],
          "doesNot": [
            "Not Global Admin (use a separate break-glass account)",
            "No changes without a change record"
          ],
          "why": "You can’t build detections with limited sight of the data. Give them their own role instead of Global Admin, behind PIM.",
          "steps": [
            "Assign \"Security Administrator\" (or a URBAC role with Alerts/Response/Detection tuning manage) tenant-wide, with no device group restriction.",
            "Enable PIM (preferably PIM for Groups with a URBAC assignment) so the role is activated just-in-time.",
            "Require MFA and an approval workflow for activation.",
            "Audit quarterly: who has the role, how often activated, for what purpose. Grant Authorization (manage) only to those who manage roles."
          ],
          "labels": {
            "who": "Who",
            "sees": "Can see and do",
            "doesNot": "Cannot",
            "why": "Why",
            "steps": "How to set it up"
          }
        },
        {
          "title": "Restricted SOC (external / partner)",
          "role": "URBAC custom role (read only)",
          "tagline": "Read incidents only, workstations only, no configuration.",
          "who": "External parties, vendors or new joiners who only need the context of an incident.",
          "sees": [
            "Incidents on workstations (read-only)",
            "No device isolation, no response actions"
          ],
          "doesNot": [
            "No Identity, no Email",
            "No advanced hunting (optional)",
            "No configuration"
          ],
          "why": "The built-in roles give too many rights here. A custom role with a device group gives exactly what is needed.",
          "steps": [
            "Create a custom role with only \"Security data basics (read)\": it gives read on incidents, alerts and hunting.",
            "Grant no \"Alerts (manage)\" or \"Response (manage)\".",
            "In the assignment choose only the Defender for Endpoint data source: read access on one data source gives no alerts from other services.",
            "Restrict via Device Group \"Workstations\" (User access) and assign through an Entra security group with quarterly access reviews."
          ],
          "labels": {
            "who": "Who",
            "sees": "Can see and do",
            "doesNot": "Cannot",
            "why": "Why",
            "steps": "How to set it up"
          }
        },
        {
          "title": "Threat Hunter",
          "role": "URBAC custom role (read + hunting)",
          "tagline": "Hunts tenant-wide with KQL for what the detections miss.",
          "who": "Senior analysts or a hunting team that actively searches for attack techniques and anomalies.",
          "sees": [
            "Advanced Hunting (KQL) across all datasets",
            "Tenant-wide incidents read",
            "Identity, Email, Endpoint signals"
          ],
          "doesNot": [
            "No response actions (isolate, kill)",
            "No deploying detection rules",
            "No configuration changes"
          ],
          "why": "Hunters need to see everything but don’t need to change anything. With read rights they can’t act by accident.",
          "steps": [
            "Create a custom role with only \"Security data basics (read)\": it covers incidents, alerts and advanced hunting (including Sentinel tables when Sentinel is activated in URBAC).",
            "For hunting in email tables add \"Email & collaboration metadata (read)\".",
            "Grant no Alerts or Response manage permissions.",
            "Assign tenant-wide (no device group restriction) and attach a query library and peer-review process."
          ],
          "labels": {
            "who": "Who",
            "sees": "Can see and do",
            "doesNot": "Cannot",
            "why": "Why",
            "steps": "How to set it up"
          }
        },
        {
          "title": "Tier-3 Incident Responder",
          "role": "Security Operator (Entra) or custom role with live response",
          "tagline": "Deepest investigation: live response, KQL and all device groups.",
          "who": "Senior responders who handle confirmed incidents and collect forensic data.",
          "sees": [
            "All alerts/incidents tenant-wide",
            "Live Response shell on endpoints",
            "Forensic timeline + advanced hunting"
          ],
          "doesNot": [
            "No role assignment changes",
            "No tenant-wide policies",
            "No Global Admin actions"
          ],
          "why": "In a major incident speed matters, so no device group restriction. Live response is risky: small group, PIM and audit.",
          "steps": [
            "Per the Microsoft mapping, Entra Security Operator already includes Response (manage), Basic and Advanced live response and File collection (Defender for Endpoint only). To separate this from the rest, create a custom role with exactly those permissions.",
            "Enable live response in Settings → Endpoints → Advanced features (required). Unsigned scripts is a separate setting; leave it off unless needed.",
            "Put the role behind PIM with MFA and a justification on activation.",
            "Audit sessions monthly. Uploading a file to the live response library needs \"Manage security settings\"."
          ],
          "labels": {
            "who": "Who",
            "sees": "Can see and do",
            "doesNot": "Cannot",
            "why": "Why",
            "steps": "How to set it up"
          }
        },
        {
          "title": "Identity Threat Analyst",
          "role": "URBAC custom role, data source Defender for Identity",
          "tagline": "Investigates account compromise with Defender for Identity, per AD domain.",
          "who": "The IAM team or analysts investigating risky users, lateral movement and stolen credentials.",
          "sees": [
            "Identity alerts and activities from Defender for Identity",
            "Only the AD domains chosen in the assignment",
            "Investigation and response actions on identities (with Response manage)"
          ],
          "doesNot": [
            "No Endpoint data",
            "No Email/Office 365 data",
            "No device actions"
          ],
          "why": "Leaving out Endpoint and Email keeps the role small and in line with what the IAM team does.",
          "steps": [
            "Create a custom role with Security data basics (read), Alerts (manage) and Response (manage).",
            "In the assignment choose Defender for Identity as data source and optionally restrict on Active Directory domains.",
            "Entra ID Protection is not documented as a separate URBAC data source. Managing risky users goes via Entra roles: verify this in your tenant.",
            "Test with a test account: only identity data from the chosen domains is visible."
          ],
          "labels": {
            "who": "Who",
            "sees": "Can see and do",
            "doesNot": "Cannot",
            "why": "Why",
            "steps": "How to set it up"
          }
        },
        {
          "title": "Email Security Analyst",
          "role": "URBAC custom role, data source Defender for Office 365",
          "tagline": "Investigates phishing and manages quarantine in Defender for Office 365.",
          "who": "The M365 or messaging team that investigates phishing reports and manages quarantine.",
          "sees": [
            "Email alerts and Threat Explorer",
            "Quarantine + release actions",
            "Mail-trace and Submissions"
          ],
          "doesNot": [
            "No Endpoint or Identity data",
            "No device isolation",
            "No tenant policy changes"
          ],
          "why": "This team doesn’t need endpoint data. A role with only Office 365 keeps the rights small.",
          "steps": [
            "Create a custom role with Security data basics (read) and \"Email & collaboration metadata (read)\" (Threat Explorer, hunting and Submissions by Network message ID).",
            "Add \"Email quarantine (manage)\" and \"Quarantine Emails content (read)\" for quarantine, and \"Email advanced actions (manage)\" for search-and-purge.",
            "Add \"Email & collaboration content: All Emails (read)\" (Preview) only if mail content must be viewed.",
            "In the assignment choose only Defender for Office 365. Scoping per mailbox or domain is not described in the URBAC documentation."
          ],
          "labels": {
            "who": "Who",
            "sees": "Can see and do",
            "doesNot": "Cannot",
            "why": "Why",
            "steps": "How to set it up"
          }
        },
        {
          "title": "Cloud Security / DevSecOps",
          "role": "URBAC custom role, data sources Defender for Cloud / Exposure Management",
          "tagline": "Workloads in Azure, AWS and GCP via Defender for Cloud and Cloud Apps.",
          "who": "Cloud security engineers who handle misconfigurations, runtime threats and CASB signals on cloud workloads.",
          "sees": [
            "Defender for Cloud alerts and recommendations",
            "Defender for Cloud Apps (CASB) signals",
            "Cloud workload posture (CSPM)"
          ],
          "doesNot": [
            "No Endpoint data (laptops/desktops)",
            "No Identity/Email investigations",
            "No Sentinel detection-rule management"
          ],
          "why": "Cloud workloads have their own life cycle (IaC, pipelines). A separate role keeps the SOC and the cloud team out of each other’s configuration.",
          "steps": [
            "Create cloud scopes (preview) under System → Permissions → Defender XDR → Scopes. Activation is one-time and irreversible.",
            "Create a custom role with Security data basics (read) and Alerts (manage) (cloud threat protection). For posture also choose the Exposure Management data source.",
            "Users also need Azure RBAC on the resources: URBAC does not replace that.",
            "Defender for Cloud Apps: activating URBAC drops some scoped built-in roles (e.g. App/instance admin and Cloud Discovery admins)."
          ],
          "labels": {
            "who": "Who",
            "sees": "Can see and do",
            "doesNot": "Cannot",
            "why": "Why",
            "steps": "How to set it up"
          }
        },
        {
          "title": "Compliance Officer / Auditor",
          "role": "URBAC Reader role or Global Reader",
          "tagline": "Collects evidence for audits, read only.",
          "who": "Compliance, internal audit or external auditors performing controls (ISO 27001, SOC 2, NIS2).",
          "sees": [
            "Read-only across all Defender data",
            "Audit logs of security configurations",
            "Role assignments and change history"
          ],
          "doesNot": [
            "No response actions",
            "No changes to rules or policies",
            "No access to live production systems"
          ],
          "why": "An auditor has to be able to look, not intervene. Read-only covers that.",
          "steps": [
            "Assign a URBAC role with Security data basics (read) and Exposure Management (read) via PIM. Global Reader is broader than needed, including other portals.",
            "Audit logs go via Purview roles and not via URBAC: assign those separately.",
            "Schedule monthly access reviews and let the role expire automatically after the audit period.",
            "Deliver evidence export via a standardised KQL report."
          ],
          "labels": {
            "who": "Who",
            "sees": "Can see and do",
            "doesNot": "Cannot",
            "why": "Why",
            "steps": "How to set it up"
          }
        },
        {
          "title": "CISO / Executive",
          "role": "URBAC Reader role or Global Reader",
          "tagline": "Sees figures and trends, no individual alerts.",
          "who": "CISO, security director and board members who follow the security status.",
          "sees": [
            "Custom executive dashboard (Sentinel workbook or Power BI)",
            "KPIs: MTTR, alert volume, top risks",
            "Trends across quarters"
          ],
          "doesNot": [
            "No investigating individual alerts",
            "No response actions",
            "No configuration"
          ],
          "why": "KPIs are enough for steering. A dashboard keeps the rights small.",
          "steps": [
            "Assign a URBAC role with Security data basics (read) and Exposure Management (read), or Global Reader if broad read in other portals is needed.",
            "Build an executive workbook (Sentinel workbooks need Sentinel permissions, authors need Workbook Contributor in Azure) or a Power BI report with the top-5 KPIs.",
            "Distribute monthly via Power BI or email; direct portal access is not needed.",
            "Review the KPIs quarterly with the SOC lead and CISO."
          ],
          "labels": {
            "who": "Who",
            "sees": "Can see and do",
            "doesNot": "Cannot",
            "why": "Why",
            "steps": "How to set it up"
          }
        },
        {
          "title": "Helpdesk Tier-1",
          "role": "Entra Helpdesk Administrator (outside URBAC)",
          "tagline": "Helps with sign-in problems and devices, sees no security data.",
          "who": "Helpdesk staff giving first-line support for sign-in and device problems.",
          "sees": [
            "Device health and compliance status",
            "Sign-in failures and account lockouts",
            "Basic info about a user (no security alerts)"
          ],
          "doesNot": [
            "No security alerts or incidents",
            "No response actions",
            "No advanced hunting"
          ],
          "why": "The helpdesk has a different mandate than the SOC. A minimal role keeps security data out of reach.",
          "steps": [
            "Handle this outside Unified RBAC: Entra \"Helpdesk Administrator\" plus Intune roles for device health and sign-in status.",
            "Grant no Defender permissions (not even \"Security data basics (read)\"), so they see no alerts or incidents.",
            "Assign to an Entra group \"Helpdesk\".",
            "Train on escalation: any security suspicion → ticket to SOC."
          ],
          "labels": {
            "who": "Who",
            "sees": "Can see and do",
            "doesNot": "Cannot",
            "why": "Why",
            "steps": "How to set it up"
          }
        },
        {
          "title": "Sentinel Scoped Analyst (per BU / country)",
          "role": "Custom Unified RBAC Role + Sentinel scope",
          "tagline": "Only sees the Sentinel data of their own business unit or region (preview).",
          "who": "Analysts of a business unit, country or subsidiary, or an MSSP team, working in a shared Sentinel workspace.",
          "sees": [
            "Alerts, incidents, Advanced Hunting and lake queries, only for rows with their scope tag",
            "Incidents where they can access at least one alert (they can only manage it if they can access all alerts)"
          ],
          "doesNot": [
            "No rows from other BUs or countries",
            "XDR tables cannot be scoped",
            "Detection rules and playbooks read-only unless separately assigned"
          ],
          "why": "One shared workspace with separated visibility is cheaper and easier to run than a workspace per team.",
          "steps": [
            "Create a scope under Defender XDR > Scopes.",
            "Per table, enable \"Allow use of scope tags for RBAC\" and add a KQL rule (e.g. Location == \"Spain\"); this creates a Data Collection Rule.",
            "Create a custom role (Security data basics read, optionally Alerts manage) and link the scope in the role assignment for the chosen workspaces.",
            "Existing data is not tagged, only newly ingested data. The administrator needs Authorization (manage) and Data (manage)."
          ],
          "labels": {
            "who": "Who",
            "sees": "Can see and do",
            "doesNot": "Cannot",
            "why": "Why",
            "steps": "How to set it up"
          }
        },
        {
          "title": "MSSP Analyst (other tenant)",
          "role": "Remote tenant group + URBAC custom role in the customer tenant",
          "tagline": "Works with their own account in the customer’s tenant, within the limits the customer sets.",
          "who": "Analysts of an MSSP or central SOC who serve customer or subsidiary tenants through a governance relationship. If the team sits in the same tenant and workspace, use the Sentinel Scoped Analyst persona instead.",
          "sees": [
            "Incidents, alerts and hunting in the customer tenant, within the assigned role and data sources",
            "The Sentinel workspaces the customer selects under Data collections (or through Azure RBAC on the resource group)",
            "Multiple tenants in one overview through the MTO portal, as far as each tenant grants access"
          ],
          "doesNot": [
            "No rights the customer has not granted",
            "No data-plane access (for example Key Vault or storage) without a separate assignment",
            "No playbook and workbook roles through URBAC (Playbook Operator, Automation Contributor and Workbook Contributor stay Azure RBAC)"
          ],
          "why": "The customer keeps control of roles and scope, and the partner only manages who is in the group. The MSSP does not need local admin or guest accounts per customer.",
          "steps": [
            "Partner: create a security group for the analysts (security-enabled, role-assignable, not a Microsoft 365 group) and add the members.",
            "Set up the governance relationship: invitation by the customer, access template by the partner, approval by the customer (see the Multiple tenants block in tab 4).",
            "Customer: create a custom role in Defender URBAC with only the permissions needed and assign it to the remote tenant group, with the data sources and workspaces required.",
            "If the customer also wants to restrict by rows, attach a Sentinel scope to the role (preview). Verify in your own tenant whether that works for remote tenant groups.",
            "Test with a test account in the group: only the intended incidents are visible and there are no rights beyond the role. Assign playbook roles separately through Azure RBAC."
          ],
          "labels": {
            "who": "Who",
            "sees": "Can see and do",
            "doesNot": "Cannot",
            "why": "Why this way",
            "steps": "How to set it up"
          }
        }
      ],
      scopeRules: [
        "Start with the least-privileged role; only move to custom roles if it is too broad or too narrow.",
        "Entra roles keep applying alongside URBAC and can bypass a restriction. Use custom URBAC roles when scoping matters and test with a test account.",
        "Device groups only apply to Defender for Endpoint. Without assigned groups, all users with portal access see the devices.",
        "Data sources in the assignment decide which services a role touches. Create separate assignments per team instead of duplicating roles.",
        "Combine high privileges (Security Administrator, Global Admin, Authorization manage) with PIM (PIM for Groups works with URBAC), MFA and access reviews.",
        "Expect delays: device group changes take minutes to hours; cloud scopes about 8 to 10 hours.",
        "Cloud scopes and Sentinel row-level scoping are preview. Check the current status and limitations before offering them.",
        "Test every role with a test account before rolling it out to a team and document per persona the role, scope, data sources and owner."
      ],

      sourcesBtn: "Sources",
      sourcesBtnDesc: "Where all information in this tool comes from",
      sourcesTitle: "Sources: where does the information come from?",
      sourcesIntro: "All Microsoft facts in this tool were checked against the pages below (last check: 18 December 2026). Microsoft changes this documentation regularly, especially for features in preview. When in doubt, open the link and test in your own tenant. Each source shows where it is used in the tool.",
      sourcesBack: "← Back to overview",
      sourcesUsedLabel: "Used in",
      sourcesHeaders: [
        "Source",
        "Used in",
        "What for"
      ],
      sourcesGroups: [
        {
          "title": "Defender XDR Unified RBAC (Microsoft Learn)",
          "items": [
            {
              "name": "Microsoft Defender XDR Unified RBAC (overview)",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/manage-rbac",
              "used": "Overview, tab 1, 4, 5",
              "for": "What Unified RBAC is, which workloads it covers, that Sentinel experiences keep respecting ARM roles, that DLP and Insider Risk stay under Purview, and that GDAP groups are supported for Sentinel while service principals are not (page of 26 November 2026)."
            },
            {
              "name": "Map Defender XDR Unified RBAC permissions (mapping of existing roles)",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/compare-rbac-roles",
              "used": "Tab 1, 2, 4, 6",
              "for": "The mapping tables from Entra roles, Defender for Endpoint, Office 365, Identity and Cloud Apps to URBAC permissions. Basis for what Security Reader, Operator and Administrator can and cannot do."
            },
            {
              "name": "Create custom roles in Unified RBAC",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/create-custom-rbac-roles",
              "used": "Tab 5, 6, 7, 8",
              "for": "How a role is built: permissions, assignments, data sources and data collections (Sentinel workspaces)."
            },
            {
              "name": "Permissions in Unified RBAC",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/custom-permissions-details",
              "used": "Tab 6, 7, 8",
              "for": "The full permission list per permission group used in the Permission Catalog and the analysis."
            },
            {
              "name": "Activate Unified RBAC",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/activate-defender-rbac",
              "used": "Overview, tab 4, 8",
              "for": "Activating workloads, activating Sentinel per workspace, and that changing permissions in the Azure portal after activation can cause sync errors."
            },
            {
              "name": "Import roles to Unified RBAC",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/import-rbac-roles",
              "used": "Tab 1, 4",
              "for": "Copying existing roles and assignments with Import roles."
            }
          ]
        },
        {
          "title": "Microsoft Sentinel",
          "items": [
            {
              "name": "Roles and permissions in the Microsoft Sentinel platform",
              "url": "https://learn.microsoft.com/en-us/azure/sentinel/roles",
              "used": "Tab 1, 3, 4, 8",
              "for": "The Azure roles Reader, Responder, Contributor, Playbook Operator, Automation Contributor and Workbook Contributor, and which roles the data lake uses."
            },
            {
              "name": "Microsoft Sentinel in the Microsoft Defender portal",
              "url": "https://learn.microsoft.com/en-us/azure/sentinel/microsoft-sentinel-defender-portal",
              "used": "Overview, tab 4",
              "for": "End of Sentinel in the Azure portal on 31 March 2027 and the comparison between both portals."
            },
            {
              "name": "Configure Sentinel scoping (row-level RBAC)",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/scoping",
              "used": "Tab 5",
              "for": "Scope tags, tagging of newly ingested data and the limit that scopes can only be assigned to URBAC roles (preview)."
            },
            {
              "name": "Blog: Sentinel is now supported in Unified RBAC with row-level access (20 March 2026)",
              "url": "https://techcommunity.microsoft.com/t5/microsoft-sentinel-blog/microsoft-sentinel-is-now-supported-in-unified-rbac-with-row/ba-p/4503121",
              "used": "Overview, tab 1, 4",
              "for": "Announcement of the public preview and the mapping of Sentinel Reader, Responder and Contributor to URBAC permissions."
            },
            {
              "name": "Blog: new timeline for the move to the Defender portal",
              "url": "https://techcommunity.microsoft.com/t5/microsoft-sentinel-blog/update-new-timeline-for-transitioning-sentinel-experience-to/ba-p/4490464",
              "used": "Overview, tab 4",
              "for": "Extension from 1 July 2026 to 31 March 2027."
            }
          ]
        },
        {
            "title": "Multiple tenants (MTO, governance, Lighthouse)",
    "items": [
      {
        "name": "Configure delegated access with governance relationships",
        "url": "https://learn.microsoft.com/en-us/unified-secops/governance-relationships",
        "used": "Tab 4, 5",
        "for": "Setting up a governance relationship, remote tenant groups, required licenses and admin roles, and the two ways to assign Sentinel permissions."
      },
      {
        "name": "Blog: Expanded cross-tenant delegated access in Microsoft Defender is generally available (20 October 2026)",
        "url": "https://techcommunity.microsoft.com/blog/microsoftsentinelblog/expanded-cross-tenant-delegated-access-in-microsoft-defender-is-generally-availa/4565941",
        "used": "Overview, tab 4, 5",
        "for": "General availability of cross-tenant delegated access for MSSP partners (non-CSP) and multitenant organizations, with Sentinel through URBAC or Azure RBAC."
      },
      {
        "name": "Microsoft Defender multitenant management (overview)",
        "url": "https://learn.microsoft.com/en-us/unified-secops/mto-overview",
        "used": "Tab 4",
        "for": "What the MTO portal includes and that Lighthouse is needed for secondary workspaces in other tenants (page of May 2026)."
      },
      {
        "name": "Manage unified RBAC in multitenant management",
        "url": "https://learn.microsoft.com/en-us/unified-secops/mto-urbac",
        "used": "Tab 4",
        "for": "Viewing, creating, importing and deleting roles per tenant from the MTO portal."
      },
      {
        "name": "Set up Microsoft Defender multitenant management",
        "url": "https://learn.microsoft.com/en-us/unified-secops/mto-requirements",
        "used": "Tab 4",
        "for": "Access methods (GDAP for Defender data, B2B, Lighthouse) according to the page of 19 August 2026. That page predates GA and is outdated on some points."
      }
    ]
        },
        {
          "title": "Defender for Endpoint, Identity and Cloud",
          "items": [
            {
              "name": "Device groups in Defender for Endpoint",
              "url": "https://learn.microsoft.com/en-us/defender-endpoint/machine-groups",
              "used": "Tab 5, 8",
              "for": "Device groups, the User access step and that a group with no assigned Entra groups is visible to all users with portal access."
            },
            {
              "name": "Live response in Defender for Endpoint",
              "url": "https://learn.microsoft.com/en-us/defender-endpoint/live-response",
              "used": "Tab 5, 7, 8",
              "for": "Enabling live response in Advanced features and the difference with unsigned scripts."
            },
            {
              "name": "Role-based access control in Defender for Endpoint",
              "url": "https://learn.microsoft.com/en-us/defender-endpoint/rbac",
              "used": "Tab 5",
              "for": "How Endpoint roles and device groups work together with Unified RBAC."
            },
            {
              "name": "Defender for Identity role groups",
              "url": "https://learn.microsoft.com/en-us/defender-for-identity/role-groups",
              "used": "Tab 5",
              "for": "Scoping Identity on Active Directory domains."
            },
            {
              "name": "Cloud scopes and Unified RBAC (Defender for Cloud)",
              "url": "https://learn.microsoft.com/en-us/azure/defender-for-cloud/cloud-scopes-unified-rbac",
              "used": "Tab 5",
              "for": "Cloud scopes (preview), one-time activation and that Azure RBAC is still needed."
            }
          ]
        },
        {
          "title": "Microsoft Entra ID",
          "items": [
            {
              "name": "Microsoft Entra built-in roles",
              "url": "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference",
              "used": "Tab 2, 4",
              "for": "Definition of Security Reader, Security Operator, Security Administrator, Global Reader and Global Administrator."
            },
            {
              "name": "Privileged Identity Management (PIM) for Groups",
              "url": "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/concept-pim-for-groups",
              "used": "Tab 5, 7",
              "for": "Just-in-time group membership for high privileges."
            }
          ]
        },
        {
          "title": "Message Center and news",
          "items": [
            {
              "name": "MC1537494: tenant will be auto-enabled for Defender RBAC",
              "url": "https://mc.merill.net/message/MC1537494",
              "used": "Overview, tab 4",
              "for": "Automatic activation from December 2026, import of existing roles and about 30 days until activation. A mirror of the Message Center, not the Microsoft page itself."
            },
            {
              "name": "What's new in Microsoft Defender XDR",
              "url": "https://learn.microsoft.com/en-us/defender-xdr/whats-new",
              "used": "Tab 4",
              "for": "New Defender portal navigation (preview, November 2026), with Sentinel pages moving."
            }
          ]
        },
        {
          "title": "The tool’s own work (not a Microsoft source)",
          "items": [
            {
              "name": "Persona examples and matrix",
              "url": "",
              "used": "Tab 5",
              "for": "Example setups derived from the documentation above. They are illustrative and not tested in a tenant. Validate them with a test account."
            },
            {
              "name": "Role Analysis and Why doesn’t it work?",
              "url": "",
              "used": "Tab 7, 8",
              "for": "The severity rules (high, medium, info), what \"can / conditional / cannot\" means and the list of common causes are own logic based on the documentation and the export. Severity is an estimate."
            }
          ]
        }
      ],
      sourcesFootnote: "See something that no longer matches the current documentation? Check the source first, because preview features (Sentinel in Unified RBAC, scope tags, Data operations, cloud scopes) change often.",
      sheetNames: {
        summary: 'Summary',
        findings: 'Findings',
        matrix: 'Role matrix',
        matrixDetail: 'Matrix details',
      },

      // Tooltips per Sentinel role
      roleInfo: {
        reader:      { purpose: 'Read-only access to Sentinel data: incidents, alerts, workbooks.',                  notes: 'Becomes in URBAC: Security data basics (read). Importable.' },
        responder:   { purpose: 'Reader rights plus incident management and response actions.',                       notes: 'Becomes in URBAC: Reader + Alerts (manage) + Response (manage).' },
        contributor: { purpose: 'Responder rights plus managing rules, content and resources.',                       notes: 'Becomes in URBAC: Responder + Detection tuning (manage).' },
        playbookOp:  { purpose: 'View and manually run playbooks (Logic Apps).',                                      notes: 'Not yet supported in URBAC; stays Azure RBAC for now.' },
        autoContrib: { purpose: 'Service account permission for automation rules.',                                   notes: 'Do not assign to people. Not yet supported in URBAC; service principals stay Azure RBAC for now.' },
        workbookContrib: { purpose: 'Create and delete workbooks (alongside a Sentinel role).',                       notes: 'Not yet supported in URBAC; stays Azure RBAC for now.' },
        logicApp:    { purpose: 'Create, edit and run Logic Apps.',                                                   notes: 'Engineering role for playbook development. Stays Azure RBAC.' },
        laContrib:   { purpose: 'Manage Log Analytics workspace and run search.',                                     notes: 'Platform role; stays Azure RBAC. For the data lake: URBAC Data (manage).' },
        laReader:    { purpose: 'Read workspace data.',                                                               notes: 'Read-only on the workspace itself; stays Azure RBAC.' },
        azureOwner:  { purpose: 'Broad Azure rights on subscription/RG level.',                                       notes: 'Not specific to Sentinel. Often too broad; ARM rights still apply after URBAC activation.' },
        multi:       { purpose: 'Combination of multiple roles, review manually.',                                  notes: 'Document which roles in the notes.' },
      },
      tooltipReadMore: 'What does this role do?',

      // Tooltips per Defender built-in role (label = exact table cell)
      defenderRoleInfo: {
        'Security Reader':          { purpose: 'Read-only access to XDR data (Security data basics, Exposure Management).', notes: 'Does not grant Sentinel SIEM access; does grant read on the data lake workspaces. For Sentinel SIEM: an Azure or URBAC role.' },
        'Security Operator':        { purpose: 'Read XDR data + response actions; data lake read/write.', notes: 'No automatic Sentinel SIEM incident management. Use a URBAC Responder role or Azure Sentinel Responder.' },
        'Security Administrator':   { purpose: 'Broad security management rights incl. settings and authorization.', notes: 'High privileges, assign only where required and via PIM.' },
        'Global Reader':            { purpose: 'Tenant-wide read across many workloads, not only security.', notes: 'Often too broad for daily SOC work. Use for compliance/management reporting.' },
        'Global Administrator':     { purpose: 'Full tenant admin, can manage everything.', notes: 'Not a default migration role. Emergencies only, with PIM.' },
        'Custom Unified RBAC role': { purpose: 'Fine-grained selection of permissions per workload, incl. Sentinel (preview).', notes: 'Recommended in strict least-privilege models. Use Import roles and the permission catalog as a baseline.' },
      },

      catalogRoleLabels: {
        secReader         : 'Security Reader',
        secOperator       : 'Security Operator',
        secAdmin          : 'Security Administrator',
        globalReader      : 'Global Reader',
        globalAdmin       : 'Global Administrator',
        urbacReader       : 'URBAC Reader (Sentinel eq.)',
        urbacResponder    : 'URBAC Responder (Sentinel eq.)',
        urbacContributor  : 'URBAC Contributor (Sentinel eq.)',
        urbacScopedReader : 'URBAC Scoped Reader',
        urbacDataManager  : 'URBAC Data Manager',
        custom            : 'Custom Role (select yourself)',
      },
      catalogSource: 'Source: Microsoft Learn, Permissions in Microsoft Defender XDR Unified RBAC and Map Microsoft Defender XDR Unified RBAC permissions. Role columns follow the Microsoft mapping table; verify in your own tenant.',
      catalogCategories: [
        {
          key: 'data', name: 'Security operations, Security data',
          permissions: [
            { name: 'Security data basics (read)', desc: 'View incidents, alerts, investigations, advanced hunting, devices, submissions and reports; data lake data (preview). Also the Sentinel Reader equivalent.', roles: ['secReader','secOperator','secAdmin','globalReader','globalAdmin','urbacReader','urbacResponder','urbacContributor','urbacScopedReader'] },
            { name: 'Alerts (manage)', desc: 'Manage alerts, start automated investigations, run scans, collect investigation packages, manage device tags. Per the Microsoft mapping this is not part of Security Operator.', roles: ['secAdmin','globalAdmin','urbacResponder','urbacContributor'] },
            { name: 'Response (manage)', desc: 'Take response actions, approve or dismiss pending remediation, manage blocked/allowed lists for automation. (Security Reader/Global Reader only have this within Defender for Office.)', roles: ['secOperator','secAdmin','globalAdmin','urbacResponder','urbacContributor'] },
            { name: 'Basic live response (manage)', desc: 'Start a live response session, download files and run read-only actions on devices (Defender for Endpoint).', roles: ['secOperator','secAdmin','globalAdmin'] },
            { name: 'Advanced live response (manage)', desc: 'Advanced live response: upload files and run scripts on devices (Defender for Endpoint).', roles: ['secOperator','secAdmin','globalAdmin'] },
            { name: 'File collection (manage)', desc: 'Collect or download relevant files for analysis, including executables.', roles: ['secOperator','secAdmin','globalAdmin'] },
            { name: 'Email & collaboration quarantine (manage)', desc: 'View and release email from quarantine (Defender for Office 365).', roles: ['secAdmin','globalAdmin'] },
            { name: 'Email & collaboration advanced actions (manage)', desc: 'Move or delete email (soft/hard delete) to junk, deleted items or inbox.', roles: ['secAdmin','globalAdmin'] },
            { name: 'Automation rules (read / manage)', desc: 'View automation rules, or create, edit, enable, disable and delete them.', roles: ['custom'] },
            { name: 'Playbooks (read / manage)', desc: 'View playbooks, or create/edit/delete and manually test or run them in supported automation experiences. The Sentinel Playbook Operator role itself stays Azure RBAC for now.', roles: ['custom'] },
            { name: 'Integrations (read / manage)', desc: 'View or manage automation integrations and their connections.', roles: ['custom'] },
            { name: 'Execute query / soft / hard actions (manage)', desc: 'Run actions of increasing impact: query (retrieve only), soft (workflow state, e.g. comment) and hard (e.g. disable user, isolate device, reset password).', roles: ['custom'] },
            { name: 'Approve soft / hard actions (manage)', desc: 'Approve requests for soft or hard actions when approval is required.', roles: ['custom'] },
          ],
        },
        {
          key: 'raw', name: 'Security operations, Raw data (Email & collaboration)',
          permissions: [
            { name: 'Email & collaboration metadata (read)', desc: 'View email and collaboration data in hunting scenarios (advanced hunting, Threat Explorer, campaigns). (Defender for Office.)', roles: ['secReader','secOperator','secAdmin','globalReader','globalAdmin'] },
            { name: 'Email & collaboration content (read)', desc: 'View and download email content and attachments. Also available as narrower variants: only emails associated with alerts, or only quarantine.', roles: ['custom'] },
            { name: 'Email & collaboration content: Quarantine Emails (read)', desc: 'View and download quarantined messages for all users.', roles: ['secReader','secOperator','secAdmin','globalReader','globalAdmin'] },
          ],
        },
        {
          key: 'posture', name: 'Security posture, Posture management',
          permissions: [
            { name: 'Vulnerability management (read)', desc: 'Read Defender Vulnerability Management data: software, weaknesses, missing KBs, baselines and devices.', roles: ['secReader','secOperator','secAdmin','globalReader','globalAdmin'] },
            { name: 'Exception handling (manage)', desc: 'Create and manage exceptions for security recommendations.', roles: ['secOperator','secAdmin','globalAdmin'] },
            { name: 'Remediation handling (manage)', desc: 'Create and manage remediation tickets and activities.', roles: ['secOperator','secAdmin','globalAdmin'] },
            { name: 'Application handling (manage)', desc: 'Manage vulnerable applications, including blocking and unblocking.', roles: ['secAdmin','globalAdmin'] },
            { name: 'Security baseline assessment (manage)', desc: 'Create and manage profiles that assess device compliance with security baselines.', roles: ['secAdmin','globalAdmin'] },
            { name: 'Exposure Management (read)', desc: 'View Exposure Management insights including Secure Score recommendations.', roles: ['secReader','secOperator','secAdmin','globalReader','globalAdmin'] },
            { name: 'Exposure Management (manage)', desc: 'Manage Exposure Management insights.', roles: ['secAdmin','globalAdmin'] },
            { name: 'AI code scan (run / upload / read / manage)', desc: 'Run AI code scans, upload, view and manage results (Security posture, AI code scan).', roles: ['custom'] },
          ],
        },
        {
          key: 'authz', name: 'Authorization and settings',
          permissions: [
            { name: 'Authorization (read)', desc: 'View device groups and custom/built-in roles.', roles: ['secAdmin','globalReader','globalAdmin'] },
            { name: 'Authorization (manage)', desc: 'Manage device groups and roles, including custom Unified RBAC roles and assignments.', roles: ['secAdmin','globalAdmin'] },
            { name: 'Core security settings (read)', desc: 'View core security settings of the Defender portal. (Reader roles: Defender for Office/Identity only.)', roles: ['secReader','secOperator','secAdmin','globalReader','globalAdmin'] },
            { name: 'Core security settings (manage)', desc: 'Manage core security settings of the Defender portal.', roles: ['secOperator','secAdmin','globalAdmin'] },
            { name: 'Detection tuning (manage)', desc: 'Manage detection tasks: custom detections, alert tuning and threat indicators. This is what Sentinel Contributor adds over Responder; not explicit in the Entra mapping.', roles: ['urbacContributor','custom'] },
            { name: 'System settings (read)', desc: 'View general system settings of the Defender portal.', roles: ['secReader','secOperator','secAdmin','globalReader','globalAdmin'] },
            { name: 'System settings (manage)', desc: 'Manage general system settings. (Security Operator within Defender for Office only.)', roles: ['secAdmin','globalAdmin'] },
          ],
        },
        {
          key: 'dataops', name: 'Data operations (Preview), Sentinel & data lake',
          permissions: [
            { name: 'Data (manage)', desc: 'Manage data retention, move data between tiers, create data lake tables and manage connectors for Sentinel SIEM and the data lake. Preview.', roles: ['urbacDataManager','custom'] },
            { name: 'Analytics Jobs Schedule (read / manage)', desc: 'Schedule and manage analytics jobs in the Sentinel data lake (Lake Exploration, ADX or notebooks). Preview. Entra: Operator/Admin can manage jobs.', roles: ['secOperator','secAdmin','globalAdmin','custom'] },
          ],
        },
      ],
    },
  },

};
