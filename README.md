# 📝 GeenVagePraat

**Schrijf helder. Minder gedoe, minder vervolgvragen.**

GeenVagePraat helpt je om gedachten, vragen en berichten zo duidelijk mogelijk te formuleren. Met slimme feedback en templates word je sneller begrepen en krijg je minder vervolgvragen.

## ✨ Wat kan GeenVagePraat?

### 🎯 De Scherpsteller
Begin altijd met het allerbelangrijkste:
- **Wat is je doel?** (Wat wil je bereiken?)
- **Wie is de lezer?** (Wie moet dit begrijpen?)

Dit helpt je om gefocust te blijven en irrelevante details weg te laten.

### 📋 Handige Templates
Kies uit kant-en-klare templates voor:
- **Algemene vragen/berichten**
- **IT & Development problemen**
- **Communicatie met je manager**
- **Vastgelopen / hulpvragen**

Of maak je eigen templates en sla ze op.

### 💡 Slimme Coach
Krijg **real-time feedback** terwijl je typt:
- Herkennt te vage omschrijvingen
- Waarschuwt voor missende context
- Wijst op ontbrekende acties
- Geeft duidelijke suggesties

### ⚠️ Vage woorden detectie
Automatische waarschuwing voor vage termen:
- "misschien" → "waarschijnlijk / ik verwacht"
- "even" → "kort / 5 minuten"
- "ergens" → "een specifieke locatie/bestand"
- En meer...

### 📧 Meerdere Formats
Exporteer je bericht als:
- **Chat** (informeel of formeel)
- **Email** (met onderwerp, aanhef en afsluiting)
- **Download** als TXT-bestand
- **Print** klaar document

### 📜 Geschiedenisoverzicht
Behoud je gemaakte berichten:
- Recente items overzien
- Met één klik opnieuw kopiëren
- Individuele items verwijderen of alles wissen

### ⚙️ Persoonlijke Instellingen
Stel je in voor betere resultaten:
- **Naam** (voor handtekening)
- **Standaard aanhef** (bijv. "Hoi" of "Beste")
- **Standaard afsluiting** (bijv. "Groetjes" of "Met vriendelijke groet")
- **Thema** (light/dark mode)

## 🚀 Hoe te gebruiken?

1. **Kies een template** of maak een eigen
2. **Vul "De Scherpsteller" in** - doel en publiek
3. **Beantwoord de vragen** uit de template
4. **Let op de feedback** van de Slimme Coach
5. **Pas aan** waar nodig
6. **Kopieer, email, download of print** je bericht

**Pro tip:** Gebruik Ctrl+Enter voor snelle kopiëren!

## 💬 Hoe helpt dit bij communicatie?

- **Minder vervolgvragen** - Je bent zelf al helder
- **Beter begrepen worden** - Context en specifieke details
- **Sneller resultaten** - Geen heen-en-weer geklets
- **Meer zelfvertrouwen** - De coach helpt je je gedachten te ordenen

## 🎨 Features op een rij

- ✅ 5+ handige templates
- ✅ Aangepaste templates opslaan
- ✅ Favorieten markeren
- ✅ Live coach feedback
- ✅ Vague words detection
- ✅ Tekstkracht meter
- ✅ Chat & e-mail formats
- ✅ Download/Print/Email integratie
- ✅ Geschiedenis bijhouden
- ✅ Dark mode support
- ✅ Volledig responsive

## 🔧 Technologie

- **React** - UI Framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Sonner** - Toast notifications

## 🏗️ Applicatie-architectuur

Onderstaande flow laat zien hoe de belangrijkste onderdelen van de applicatie met elkaar samenwerken, van het schrijven van een bericht tot opslag en export.

```mermaid
flowchart TD

subgraph group_workflow["Writing workflow"]
  node_workspace["Writing workspace<br/>[Index.tsx]"]
  node_editor["Draft and coach<br/>[TemplateEditor.tsx]"]
  node_confirm["Confirmation dialogs<br/>[ConfirmDialog.tsx]"]
end

subgraph group_content["Templates and guidance"]
  node_principles["Writing principles"]
  node_templates["Template catalog<br/>[content.ts]"]
  node_selector["Template selection"]
  node_create["Custom template creation"]
  node_tips["Writing tips<br/>[TipsSection.tsx]"]
end

subgraph group_personal["Personal data"]
  node_history["History view<br/>[HistorySection.tsx]"]
  node_settings["Personal settings<br/>[SettingsModal.tsx]"]
  node_storagehook["Persistent state hook<br/>[useLocalStorage.ts]"]
end

subgraph group_runtime["Browser runtime"]
  node_app["Application shell<br/>[App.tsx]"]
  node_browserstore[("Browser local storage")]
  node_clipboard["Clipboard"]
  node_export["Email and file output<br/>[TemplateEditor.tsx]"]
end

node_writer(("Writer"))

node_writer -->|"opens"| node_app
node_app -->|"routes to"| node_workspace
node_workspace -->|"renders"| node_principles
node_workspace -->|"renders"| node_selector
node_workspace -->|"renders"| node_editor
node_workspace -->|"renders"| node_history
node_workspace -->|"renders"| node_settings
node_workspace -->|"renders"| node_tips
node_workspace -->|"renders"| node_confirm
node_templates -->|"provides templates"| node_workspace
node_workspace -->|"passes templates"| node_selector
node_selector -->|"opens creation"| node_create
node_selector -->|"selects template"| node_workspace
node_workspace -->|"persists preferences"| node_storagehook
node_storagehook -->|"reads and writes"| node_browserstore
node_workspace -->|"reads and writes history"| node_browserstore
node_workspace -->|"passes history actions"| node_history
node_editor -->|"copies message"| node_clipboard
node_editor -->|"formats and exports"| node_export
node_writer -->|"drafts message"| node_workspace

click node_app "https://github.com/mjunhaochen/schrijf-assistent/blob/main/src/App.tsx"
click node_workspace "https://github.com/mjunhaochen/schrijf-assistent/blob/main/src/pages/Index.tsx"
click node_editor "https://github.com/mjunhaochen/schrijf-assistent/blob/main/src/components/TemplateEditor.tsx"
click node_principles "https://github.com/mjunhaochen/schrijf-assistent/blob/main/src/components/PrinciplesSection.tsx"
click node_templates "https://github.com/mjunhaochen/schrijf-assistent/blob/main/src/data/content.ts"
click node_selector "https://github.com/mjunhaochen/schrijf-assistent/blob/main/src/components/TemplateSelector.tsx"
click node_create "https://github.com/mjunhaochen/schrijf-assistent/blob/main/src/components/CreateTemplateModal.tsx"
click node_history "https://github.com/mjunhaochen/schrijf-assistent/blob/main/src/components/HistorySection.tsx"
click node_settings "https://github.com/mjunhaochen/schrijf-assistent/blob/main/src/components/SettingsModal.tsx"
click node_storagehook "https://github.com/mjunhaochen/schrijf-assistent/blob/main/src/hooks/useLocalStorage.ts"
click node_export "https://github.com/mjunhaochen/schrijf-assistent/blob/main/src/components/TemplateEditor.tsx"
click node_tips "https://github.com/mjunhaochen/schrijf-assistent/blob/main/src/components/TipsSection.tsx"
click node_confirm "https://github.com/mjunhaochen/schrijf-assistent/blob/main/src/components/ConfirmDialog.tsx"

classDef toneNeutral fill:#f8fafc,stroke:#334155,stroke-width:1.5px,color:#0f172a
classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
classDef toneTeal fill:#ccfbf1,stroke:#0f766e,stroke-width:1.5px,color:#134e4a
class node_workspace,node_editor,node_confirm toneBlue
class node_principles,node_templates,node_selector,node_create,node_tips toneAmber
class node_history,node_settings,node_storagehook toneMint
class node_app,node_browserstore,node_clipboard,node_export toneRose
class node_writer toneIndigo
```

## 📱 Browser Support

Werkt op alle moderne browsers (Chrome, Firefox, Safari, Edge).

## 💡 Tips voor beste resultaten

1. **Wees specifiek** - "Het werkt niet" vs "Fout 404 op login pagina"
2. **Geef context** - Welke omgeving? Welke browser?
3. **Stel een vraag** - "Kun je helpen met..." werkt beter dan statements
4. **Check je toon** - Informeel of formeel? Past bij je publiek?
5. **Luister naar de coach** - De suggesties zijn echt waardevol

---

**Zeg gewoon wat je bedoelt.**
