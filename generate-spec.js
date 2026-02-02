const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, 
        AlignmentType, HeadingLevel, BorderStyle, WidthType, LevelFormat, 
        ShadingType, VerticalAlign, PageBreak } = require('docx');

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const cellBorders = { top: border, bottom: border, left: border, right: border };

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 24 } } },
    paragraphStyles: [
      { id: "Title", name: "Title", basedOn: "Normal",
        run: { size: 56, bold: true, color: "2563EB", font: "Arial" },
        paragraph: { spacing: { before: 240, after: 120 }, alignment: AlignmentType.CENTER } },
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, color: "1e40af", font: "Arial" },
        paragraph: { spacing: { before: 480, after: 240 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, color: "374151", font: "Arial" },
        paragraph: { spacing: { before: 360, after: 180 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, color: "4b5563", font: "Arial" },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 2 } },
      { id: "Heading4", name: "Heading 4", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, color: "6b7280", font: "Arial" },
        paragraph: { spacing: { before: 180, after: 100 }, outlineLevel: 3 } },
      { id: "Metadata", name: "Metadata",
        run: { size: 22, color: "6b7280", font: "Arial" },
        paragraph: { spacing: { after: 60 }, alignment: AlignmentType.CENTER } },
      { id: "Code", name: "Code",
        run: { size: 20, font: "Courier New", color: "374151" },
        paragraph: { spacing: { before: 100, after: 100 } } }
    ]
  },
  numbering: {
    config: [
      { reference: "bullet-list",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "check-list",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "✅", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "cross-list",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "❌", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "num-list",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }
    ]
  },
  sections: [{
    properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    children: [
      // Title
      new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("Spécification Technique - Plateforme EventHub")] }),
      new Paragraph({ style: "Metadata", children: [new TextRun("Version: 1.0")] }),
      new Paragraph({ style: "Metadata", children: [new TextRun("Date: 2 février 2026")] }),
      new Paragraph({ style: "Metadata", children: [new TextRun("Auteur: Équipe Produit EventHub")] }),
      new Paragraph({ style: "Metadata", children: [new TextRun("Statut: En révision")] }),
      new Paragraph({ text: "" }),
      new Paragraph({ children: [new PageBreak()] }),

      // Section 1
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("1. Résumé Exécutif")] }),
      new Paragraph({ children: [new TextRun("EventHub est une plateforme SaaS destinée aux entreprises de 50 à 5000 employés pour la gestion complète de leurs événements internes (séminaires, formations, team buildings, conférences). La plateforme vise à remplacer les processus manuels actuels (emails, feuilles Excel, sondages dispersés) par une solution centralisée et automatisée.")] }),
      new Paragraph({ text: "" }),
      new Paragraph({ children: [new TextRun({ text: "Objectif principal: ", bold: true }), new TextRun("Réduire de 70% le temps administratif lié à l'organisation d'événements internes.")] }),
      new Paragraph({ text: "" }),

      // Section 2
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("2. Contexte et Problématique")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.1 Problèmes Identifiés")] }),
      new Paragraph({ children: [new TextRun("Les organisateurs d'événements en entreprise font face à :")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Dispersion des outils", bold: true }), new TextRun(" : Utilisation de 5-7 outils différents (Doodle, Excel, emails, calendriers)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Perte d'information", bold: true }), new TextRun(" : Historique des échanges difficile à retrouver")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Absence de reporting", bold: true }), new TextRun(" : Impossibilité de mesurer le ROI et la participation")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Processus d'inscription complexe", bold: true }), new TextRun(" : Taux d'abandon de 35% lors des inscriptions")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Gestion budgétaire opaque", bold: true }), new TextRun(" : Dépassements de budget fréquents (moyenne +28%)")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.2 Opportunité Marché")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Marché cible : 45 000 entreprises en France (50-5000 employés)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Budget moyen par entreprise : 12 000€/an pour l'organisation d'événements")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Aucune solution concurrente dédiée aux événements internes (solutions existantes orientées événements publics)")] }),
      new Paragraph({ text: "" }),

      // Section 3
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("3. Objectifs du Projet")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.1 Objectifs Fonctionnels")] }),
      new Paragraph({ numbering: { reference: "num-list", level: 0 }, children: [new TextRun("Permettre la création d'événements en moins de 5 minutes")] }),
      new Paragraph({ numbering: { reference: "num-list", level: 0 }, children: [new TextRun("Automatiser 80% des tâches répétitives (rappels, confirmations, reporting)")] }),
      new Paragraph({ numbering: { reference: "num-list", level: 0 }, children: [new TextRun("Centraliser toute la communication liée aux événements")] }),
      new Paragraph({ numbering: { reference: "num-list", level: 0 }, children: [new TextRun("Fournir des analytics en temps réel sur les inscriptions et la participation")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.2 Objectifs Techniques")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Performance", bold: true }), new TextRun(" : Temps de chargement < 2 secondes")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Disponibilité", bold: true }), new TextRun(" : 99.9% uptime (SLA)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Scalabilité", bold: true }), new TextRun(" : Support de 10 000 utilisateurs simultanés")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Sécurité", bold: true }), new TextRun(" : Conformité RGPD et certification ISO 27001")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.3 Objectifs Business")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Acquérir 200 clients en 12 mois")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("ARR cible : 1,2M€ fin année 1")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Taux de rétention : > 90%")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("NPS : > 50")] }),
      new Paragraph({ text: "" }),

      // Section 4 - Table
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("4. Parties Prenantes")] }),
      new Table({
        columnWidths: [3120, 3120, 3120],
        margins: { top: 100, bottom: 100, left: 180, right: 180 },
        rows: [
          new TableRow({
            tableHeader: true,
            children: [
              new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR }, verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Rôle", bold: true })] })] }),
              new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR }, verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Personne", bold: true })] })] }),
              new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR }, verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Responsabilité", bold: true })] })] })
            ]
          }),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Product Owner")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Sophie Martinez")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Priorisation fonctionnelle")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Tech Lead")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Ahmed Benali")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Architecture et décisions techniques")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("UX Designer")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Clara Dubois")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Expérience utilisateur")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("DevOps Lead")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Thomas Nguyen")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Infrastructure et déploiements")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("QA Lead")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Léa Petit")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Stratégie de test")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Sponsor Exécutif")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Marc Lefebvre (CTO)")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Budget et alignement stratégique")] })] })
          ]})
        ]
      }),
      new Paragraph({ text: "" }),

      // Section 5
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("5. Portée du Projet")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.1 Dans le Périmètre (v1.0 - MVP)")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Module Gestion d'Événements")] }),
      new Paragraph({ numbering: { reference: "check-list", level: 0 }, children: [new TextRun("Création d'événements (date, lieu, capacité, description)")] }),
      new Paragraph({ numbering: { reference: "check-list", level: 0 }, children: [new TextRun("Gestion des inscriptions avec limite de places")] }),
      new Paragraph({ numbering: { reference: "check-list", level: 0 }, children: [new TextRun("Templates d'événements récurrents")] }),
      new Paragraph({ numbering: { reference: "check-list", level: 0 }, children: [new TextRun("Export des listes de participants")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Module Communication")] }),
      new Paragraph({ numbering: { reference: "check-list", level: 0 }, children: [new TextRun("Envoi d'invitations par email")] }),
      new Paragraph({ numbering: { reference: "check-list", level: 0 }, children: [new TextRun("Rappels automatiques (J-7, J-1)")] }),
      new Paragraph({ numbering: { reference: "check-list", level: 0 }, children: [new TextRun("Notifications de confirmation d'inscription")] }),
      new Paragraph({ numbering: { reference: "check-list", level: 0 }, children: [new TextRun("Annulations et modifications")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Module Reporting")] }),
      new Paragraph({ numbering: { reference: "check-list", level: 0 }, children: [new TextRun("Dashboard temps réel (inscriptions, taux de remplissage)")] }),
      new Paragraph({ numbering: { reference: "check-list", level: 0 }, children: [new TextRun("Export CSV des données")] }),
      new Paragraph({ numbering: { reference: "check-list", level: 0 }, children: [new TextRun("Statistiques de participation par département")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Administration")] }),
      new Paragraph({ numbering: { reference: "check-list", level: 0 }, children: [new TextRun("Gestion des utilisateurs (organisateurs)")] }),
      new Paragraph({ numbering: { reference: "check-list", level: 0 }, children: [new TextRun("Droits d'accès (admin, organisateur, lecteur)")] }),
      new Paragraph({ numbering: { reference: "check-list", level: 0 }, children: [new TextRun("Branding personnalisable (logo, couleurs)")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.2 Hors Périmètre (v1.0)")] }),
      new Paragraph({ numbering: { reference: "cross-list", level: 0 }, children: [new TextRun("Gestion budgétaire détaillée (prévu v1.5)")] }),
      new Paragraph({ numbering: { reference: "cross-list", level: 0 }, children: [new TextRun("Intégration avec systèmes de réservation de salles (v2.0)")] }),
      new Paragraph({ numbering: { reference: "cross-list", level: 0 }, children: [new TextRun("Application mobile native (v2.0)")] }),
      new Paragraph({ numbering: { reference: "cross-list", level: 0 }, children: [new TextRun("Gestion des intervenants externes et contrats (v1.5)")] }),
      new Paragraph({ numbering: { reference: "cross-list", level: 0 }, children: [new TextRun("Module de feedback post-événement (v1.2)")] }),
      new Paragraph({ numbering: { reference: "cross-list", level: 0 }, children: [new TextRun("Intégration visioconférence (Zoom/Teams) pour événements hybrides (v1.3)")] }),
      new Paragraph({ text: "" }),

      // Section 6
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("6. Architecture Technique")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.1 Vue d'Ensemble")] }),
      new Paragraph({ children: [new TextRun("Architecture microservices sur AWS avec les composants suivants :")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Frontend : React SPA hébergé sur ECS avec CDN CloudFront")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("API Gateway : Kong pour l'authentification et rate limiting")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Backend : Microservices Node.js (Events API, Users API, Notifications API)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Base de données : PostgreSQL 15 sur RDS Multi-AZ")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Cache : Redis 7 sur ElastiCache")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Storage : Amazon S3 pour documents et exports")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Workers : Background jobs avec Bull/Redis")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.2 Stack Technologique")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Frontend")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Framework", bold: true }), new TextRun(" : React 18 + TypeScript")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "State Management", bold: true }), new TextRun(" : Redux Toolkit")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "UI Library", bold: true }), new TextRun(" : Material-UI v5")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Forms", bold: true }), new TextRun(" : React Hook Form + Zod validation")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Testing", bold: true }), new TextRun(" : Jest + React Testing Library")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Backend")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Runtime", bold: true }), new TextRun(" : Node.js 20 LTS")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Framework", bold: true }), new TextRun(" : Express.js 4.x")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Language", bold: true }), new TextRun(" : TypeScript 5.x")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "ORM", bold: true }), new TextRun(" : Prisma 5.x")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Authentication", bold: true }), new TextRun(" : JWT + Refresh tokens")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Testing", bold: true }), new TextRun(" : Jest + Supertest")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Infrastructure")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Cloud Provider", bold: true }), new TextRun(" : AWS")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Container Orchestration", bold: true }), new TextRun(" : ECS Fargate")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Database", bold: true }), new TextRun(" : PostgreSQL 15 (RDS Multi-AZ)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Monitoring", bold: true }), new TextRun(" : CloudWatch + Datadog")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "IaC", bold: true }), new TextRun(" : Terraform")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "CI/CD", bold: true }), new TextRun(" : GitHub Actions")] }),
      new Paragraph({ text: "" }),

      // Section 7
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("7. Exigences Non-Fonctionnelles")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.1 Performance")] }),
      new Table({
        columnWidths: [3120, 3120, 3120],
        margins: { top: 100, bottom: 100, left: 180, right: 180 },
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Metric", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Target", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Mesure", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Page Load Time (FCP)")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("< 1.5s")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Lighthouse")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("API Response Time (P95)")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("< 500ms")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Datadog APM")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Time to Interactive")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("< 3s")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Lighthouse")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("DB Query Time (P95)")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("< 100ms")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("CloudWatch Insights")] })] })
          ]})
        ]
      }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.2 Scalabilité")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Support de 500 événements simultanés")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("10 000 utilisateurs concurrents")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("100 000 inscriptions par mois")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Auto-scaling : ajustement automatique entre 2 et 10 containers")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.3 Sécurité")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Authentification & Autorisation")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Authentification JWT avec refresh tokens (durée de vie : 15 min / 7 jours)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("MFA optionnelle (TOTP)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Rate limiting : 100 requêtes/minute par utilisateur")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("RBAC (Role-Based Access Control) à 3 niveaux")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Protection des Données")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Encryption at rest (AES-256)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Encryption in transit (TLS 1.3)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Anonymisation des données dans les logs")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Politique de rétention : 24 mois + archivage")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Conformité")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("RGPD : Droit à l'oubli, export des données, consentement")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Audit logs : Traçabilité de toutes les actions sensibles")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Penetration testing : 2 fois par an")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.4 Disponibilité & Fiabilité")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "SLA", bold: true }), new TextRun(" : 99.9% uptime (43 min downtime/mois max)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "RTO", bold: true }), new TextRun(" (Recovery Time Objective) : 1 heure")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "RPO", bold: true }), new TextRun(" (Recovery Point Objective) : 15 minutes")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Backups", bold: true }), new TextRun(" : Database automatiques toutes les heures, rétention 7 jours")] }),
      new Paragraph({ text: "" }),

      // Section 8
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("8. Plan de Tests")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("8.1 Tests Unitaires")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Coverage cible", bold: true }), new TextRun(" : 80%")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Framework", bold: true }), new TextRun(" : Jest")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Scope", bold: true }), new TextRun(" : Tous les services métier, utilitaires et composants React avec logique")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("8.2 Tests d'Intégration")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Framework", bold: true }), new TextRun(" : Supertest (API) + React Testing Library (UI)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Scope", bold: true }), new TextRun(" : Tous les endpoints API, flows complets, intégrations externes")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("8.3 Tests End-to-End")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Framework", bold: true }), new TextRun(" : Playwright")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Scénarios critiques", bold: true }), new TextRun(" : 20 tests couvrant création, inscription, modification et annulation d'événements")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("8.4 Tests de Performance")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Outil", bold: true }), new TextRun(" : k6")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Load test : 1000 utilisateurs concurrents pendant 10 min")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Stress test : Montée progressive jusqu'à saturation")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Spike test : Pic soudain de 5000 utilisateurs")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Endurance test : 500 utilisateurs pendant 4 heures")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("8.5 Tests de Sécurité")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "SAST", bold: true }), new TextRun(" : SonarQube (analyse code statique)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "DAST", bold: true }), new TextRun(" : OWASP ZAP (scan vulnérabilités)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Dependency scanning", bold: true }), new TextRun(" : Snyk")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Pentest", bold: true }), new TextRun(" : Équipe externe avant mise en production")] }),
      new Paragraph({ text: "" }),

      // Section 9
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("9. Plan de Déploiement")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("9.1 Environnements")] }),
      new Table({
        columnWidths: [2340, 2340, 2340, 2340],
        margins: { top: 100, bottom: 100, left: 180, right: 180 },
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Environnement", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "URL", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Base de données", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Usage", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Dev")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("dev.eventhub.local")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("PostgreSQL local")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Développement quotidien")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Staging")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("staging.eventhub.io")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("RDS db.t3.small")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Tests pré-prod")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Production")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("app.eventhub.io")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("RDS db.r5.large Multi-AZ")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Production")] })] })
          ]})
        ]
      }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("9.2 Stratégie de Déploiement")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Type", bold: true }), new TextRun(" : Blue-Green Deployment")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Fréquence", bold: true }), new TextRun(" : 2 déploiements/semaine (mardi et jeudi, 18h)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Rollback", bold: true }), new TextRun(" : Automatique si health checks échouent")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "Feature Flags", bold: true }), new TextRun(" : LaunchDarkly pour activation progressive")] }),
      new Paragraph({ text: "" }),

      // Section 10
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("10. Risques et Mitigation")] }),
      new Table({
        columnWidths: [2340, 2340, 2340, 2340],
        margins: { top: 100, bottom: 100, left: 180, right: 180 },
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Risque", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Probabilité", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Impact", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Mitigation", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Pic de charge inattendu", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Moyenne")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Élevé")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Auto-scaling + queue système")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Faille de sécurité", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Faible")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Critique")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Pentests réguliers + encryption")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Panne AWS région Paris", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Très faible")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Critique")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Multi-region failover Frankfurt")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Dérive du scope", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Élevé")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Moyen")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Product Owner dédié + revues sprint")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Adoption lente clients", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Moyenne")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Élevé")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Programme early adopters + customer success")] })] })
          ]})
        ]
      }),
      new Paragraph({ text: "" }),

      // Section 11
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("11. Roadmap")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("11.1 Phase MVP (8 semaines)")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Sprint 1-2 : Foundation (4 semaines)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Setup infrastructure (AWS, Terraform)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("CI/CD pipeline")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Architecture backend + DB schema")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Authentication system")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Sprint 3-4 : Core Features (4 semaines)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("CRUD événements")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Système d'inscriptions")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Email notifications")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Dashboard basique")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("11.2 Phase Beta (4 semaines)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Bêta privée avec 10 entreprises pilotes")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Iterations basées sur feedback")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Optimisations performance")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("11.3 Roadmap Post-v1.0")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("v1.2 (Q2 2026) : Module Feedback")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Questionnaires satisfaction post-événement")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Net Promoter Score automatisé")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("v1.5 (Q3 2026) : Gestion Budgétaire")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Budget prévisionnel par événement")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Suivi des coûts réels")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Alertes dépassement budget")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("v2.0 (Q4 2026) : Événements Hybrides")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Intégrations Zoom/Teams")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Mode virtuel/présentiel/hybride")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Check-in QR code")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("Application mobile")] }),
      new Paragraph({ text: "" }),

      // Section 12 - Budget
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("12. Budget Prévisionnel (Année 1)")] }),
      new Table({
        columnWidths: [3120, 3120, 3120],
        margins: { top: 100, bottom: 100, left: 180, right: 180 },
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Poste", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Coût Mensuel", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Coût Annuel", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Infrastructure AWS", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("- Compute (ECS)")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("800€")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("9 600€")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("- Database (RDS)")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("500€")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("6 000€")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("- Storage (S3)")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("100€")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("1 200€")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Services Externes", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("- SendGrid (email)")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("200€")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("2 400€")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("- Datadog (monitoring)")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("400€")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("4 800€")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Équipe (8 personnes × 8 mois)")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("70 000€")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("560 000€")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "E5E7EB", type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: "Total", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "E5E7EB", type: ShadingType.CLEAR }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "72 900€", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "E5E7EB", type: ShadingType.CLEAR }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "595 000€", bold: true })] })] })
          ]})
        ]
      }),
      new Paragraph({ text: "" }),
      new Paragraph({ children: [new TextRun({ text: "Note:", italics: true }), new TextRun({ text: " Budget infrastructure basé sur 100 clients (10k events/mois). Scaling linéaire prévu.", italics: true })] }),
      new Paragraph({ text: "" }),

      // Section 13 - Annexes
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("13. Annexes")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("13.1 Glossaire")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "ARR", bold: true }), new TextRun(" : Annual Recurring Revenue (revenu récurrent annuel)")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "DAU/MAU", bold: true }), new TextRun(" : Daily/Monthly Active Users")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "MVP", bold: true }), new TextRun(" : Minimum Viable Product")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "NPS", bold: true }), new TextRun(" : Net Promoter Score")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "RBAC", bold: true }), new TextRun(" : Role-Based Access Control")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "SLA", bold: true }), new TextRun(" : Service Level Agreement")] }),
      new Paragraph({ text: "" }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("13.2 Historique des Versions")] }),
      new Table({
        columnWidths: [2340, 2340, 2340, 2340],
        margins: { top: 100, bottom: 100, left: 180, right: 180 },
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Version", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Date", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Auteur", bold: true })] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Changements", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("1.0")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("2026-02-02")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Sophie Martinez")] })] }),
            new TableCell({ borders: cellBorders, width: { size: 2340, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun("Version initiale")] })] })
          ]})
        ]
      }),
      new Paragraph({ text: "" }),
      new Paragraph({ text: "" }),
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Document confidentiel - Usage interne uniquement", bold: true, size: 20, color: "DC2626" })] })
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("Specification-EventHub.docx", buffer);
  console.log("✅ Document Word créé avec succès : Specification-EventHub.docx");
});
