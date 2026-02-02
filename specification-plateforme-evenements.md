# Spécification Technique - Plateforme EventHub

**Version:** 1.0  
**Date:** 2 février 2026  
**Auteur:** Équipe Produit EventHub  
**Statut:** En révision

---

## 1. Résumé Exécutif

EventHub est une plateforme SaaS destinée aux entreprises de 50 à 5000 employés pour la gestion complète de leurs événements internes (séminaires, formations, team buildings, conférences). La plateforme vise à remplacer les processus manuels actuels (emails, feuilles Excel, sondages dispersés) par une solution centralisée et automatisée.

**Objectif principal:** Réduire de 70% le temps administratif lié à l'organisation d'événements internes.

---

## 2. Contexte et Problématique

### 2.1 Problèmes Identifiés

Les organisateurs d'événements en entreprise font face à :
- **Dispersion des outils** : Utilisation de 5-7 outils différents (Doodle, Excel, emails, calendriers)
- **Perte d'information** : Historique des échanges difficile à retrouver
- **Absence de reporting** : Impossibilité de mesurer le ROI et la participation
- **Processus d'inscription complexe** : Taux d'abandon de 35% lors des inscriptions
- **Gestion budgétaire opaque** : Dépassements de budget fréquents (moyenne +28%)

### 2.2 Opportunité Marché

- Marché cible : 45 000 entreprises en France (50-5000 employés)
- Budget moyen par entreprise : 12 000€/an pour l'organisation d'événements
- Aucune solution concurrente dédiée aux événements internes (solutions existantes orientées événements publics)

---

## 3. Objectifs du Projet

### 3.1 Objectifs Fonctionnels

1. Permettre la création d'événements en moins de 5 minutes
2. Automatiser 80% des tâches répétitives (rappels, confirmations, reporting)
3. Centraliser toute la communication liée aux événements
4. Fournir des analytics en temps réel sur les inscriptions et la participation

### 3.2 Objectifs Techniques

- **Performance** : Temps de chargement < 2 secondes
- **Disponibilité** : 99.9% uptime (SLA)
- **Scalabilité** : Support de 10 000 utilisateurs simultanés
- **Sécurité** : Conformité RGPD et certification ISO 27001

### 3.3 Objectifs Business

- Acquérir 200 clients en 12 mois
- ARR cible : 1,2M€ fin année 1
- Taux de rétention : > 90%
- NPS : > 50

---

## 4. Parties Prenantes

| Rôle | Personne | Responsabilité |
|------|----------|----------------|
| Product Owner | Sophie Martinez | Priorisation fonctionnelle |
| Tech Lead | Ahmed Benali | Architecture et décisions techniques |
| UX Designer | Clara Dubois | Expérience utilisateur |
| DevOps Lead | Thomas Nguyen | Infrastructure et déploiements |
| QA Lead | Léa Petit | Stratégie de test |
| Sponsor Exécutif | Marc Lefebvre (CTO) | Budget et alignement stratégique |

---

## 5. Portée du Projet

### 5.1 Dans le Périmètre (v1.0 - MVP)

#### Module Gestion d'Événements
- ✅ Création d'événements (date, lieu, capacité, description)
- ✅ Gestion des inscriptions avec limite de places
- ✅ Templates d'événements récurrents
- ✅ Export des listes de participants

#### Module Communication
- ✅ Envoi d'invitations par email
- ✅ Rappels automatiques (J-7, J-1)
- ✅ Notifications de confirmation d'inscription
- ✅ Annulations et modifications

#### Module Reporting
- ✅ Dashboard temps réel (inscriptions, taux de remplissage)
- ✅ Export CSV des données
- ✅ Statistiques de participation par département

#### Administration
- ✅ Gestion des utilisateurs (organisateurs)
- ✅ Droits d'accès (admin, organisateur, lecteur)
- ✅ Branding personnalisable (logo, couleurs)

### 5.2 Hors Périmètre (v1.0)

- ❌ Gestion budgétaire détaillée (prévu v1.5)
- ❌ Intégration avec systèmes de réservation de salles (v2.0)
- ❌ Application mobile native (v2.0)
- ❌ Gestion des intervenants externes et contrats (v1.5)
- ❌ Module de feedback post-événement (v1.2)
- ❌ Intégration visioconférence (Zoom/Teams) pour événements hybrides (v1.3)

---

## 6. Architecture Technique

### 6.1 Vue d'Ensemble

```
┌─────────────────────────────────────────────────────────────┐
│                    Utilisateurs Finaux                      │
│           (Organisateurs & Participants)                    │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ HTTPS
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                   CDN (CloudFront)                          │
│              (Assets statiques, Cache)                      │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│              Load Balancer (ALB)                            │
└───────┬──────────────────────────────────┬──────────────────┘
        │                                  │
        ▼                                  ▼
┌──────────────────┐              ┌──────────────────┐
│  Frontend App    │              │  Frontend App    │
│   (React SPA)    │              │   (React SPA)    │
│   Container 1    │              │   Container 2    │
└────────┬─────────┘              └────────┬─────────┘
         │                                 │
         └────────────┬────────────────────┘
                      │ REST API
                      ▼
         ┌────────────────────────────┐
         │   API Gateway (Kong)       │
         │  (Auth, Rate limiting)     │
         └────────────┬───────────────┘
                      │
        ┌─────────────┼─────────────┐
        │             │             │
        ▼             ▼             ▼
┌─────────────┐ ┌──────────┐ ┌──────────────┐
│ Events API  │ │ Users API│ │ Notif. API   │
│  (Node.js)  │ │ (Node.js)│ │  (Node.js)   │
│  Container  │ │ Container│ │  Container   │
└──────┬──────┘ └─────┬────┘ └──────┬───────┘
       │              │              │
       └──────────────┼──────────────┘
                      │
         ┌────────────┼────────────┐
         │            │            │
         ▼            ▼            ▼
┌──────────────┐ ┌─────────┐ ┌─────────────┐
│ PostgreSQL   │ │  Redis  │ │   S3        │
│   (RDS)      │ │ (Cache) │ │ (Documents) │
└──────────────┘ └─────────┘ └─────────────┘
         │
         ▼
┌──────────────────────┐
│  Background Workers  │
│  (Email sending,     │
│   Report generation) │
│   (Bull/Redis)       │
└──────────────────────┘
```

### 6.2 Stack Technologique

#### Frontend
- **Framework** : React 18 + TypeScript
- **State Management** : Redux Toolkit
- **UI Library** : Material-UI v5
- **Forms** : React Hook Form + Zod validation
- **HTTP Client** : Axios
- **Routing** : React Router v6
- **Testing** : Jest + React Testing Library

#### Backend
- **Runtime** : Node.js 20 LTS
- **Framework** : Express.js 4.x
- **Language** : TypeScript 5.x
- **ORM** : Prisma 5.x
- **Authentication** : JWT + Refresh tokens
- **Validation** : Zod
- **API Documentation** : OpenAPI 3.0 (Swagger)
- **Testing** : Jest + Supertest

#### Infrastructure
- **Cloud Provider** : AWS
- **Container Orchestration** : ECS Fargate
- **Database** : PostgreSQL 15 (RDS Multi-AZ)
- **Cache** : Redis 7 (ElastiCache)
- **Storage** : S3 (documents, exports)
- **CDN** : CloudFront
- **Load Balancer** : Application Load Balancer
- **Monitoring** : CloudWatch + Datadog
- **Logging** : CloudWatch Logs + ELK Stack
- **IaC** : Terraform
- **CI/CD** : GitHub Actions

#### Services Externes
- **Email** : SendGrid (250k emails/mois)
- **SMS** : Twilio (rappels critiques)
- **Analytics** : Mixpanel
- **Error Tracking** : Sentry

### 6.3 Base de Données - Schéma Principal

```sql
-- Table Organizations
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  logo_url TEXT,
  primary_color VARCHAR(7),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Table Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES organizations(id),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  role VARCHAR(20) CHECK (role IN ('admin', 'organizer', 'viewer')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Table Events
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES organizations(id),
  created_by UUID REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  location VARCHAR(255),
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP NOT NULL,
  capacity INTEGER,
  status VARCHAR(20) CHECK (status IN ('draft', 'published', 'cancelled', 'completed')),
  registration_deadline TIMESTAMP,
  is_template BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Table Registrations
CREATE TABLE registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES events(id),
  participant_email VARCHAR(255) NOT NULL,
  participant_name VARCHAR(255),
  department VARCHAR(100),
  status VARCHAR(20) CHECK (status IN ('pending', 'confirmed', 'cancelled', 'waitlist')),
  registered_at TIMESTAMP DEFAULT NOW(),
  confirmed_at TIMESTAMP,
  UNIQUE(event_id, participant_email)
);

-- Table Notifications
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES events(id),
  type VARCHAR(50) CHECK (type IN ('invitation', 'reminder', 'confirmation', 'cancellation')),
  scheduled_at TIMESTAMP NOT NULL,
  sent_at TIMESTAMP,
  status VARCHAR(20) CHECK (status IN ('pending', 'sent', 'failed')),
  recipient_count INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 6.4 APIs Principales

#### API Events

```
POST   /api/v1/events                 # Créer un événement
GET    /api/v1/events                 # Liste des événements (pagination)
GET    /api/v1/events/:id             # Détails d'un événement
PUT    /api/v1/events/:id             # Modifier un événement
DELETE /api/v1/events/:id             # Supprimer un événement
POST   /api/v1/events/:id/publish     # Publier un événement
POST   /api/v1/events/:id/cancel      # Annuler un événement
GET    /api/v1/events/:id/registrations # Liste des inscrits
POST   /api/v1/events/:id/duplicate   # Dupliquer un événement
```

#### API Registrations

```
POST   /api/v1/registrations          # S'inscrire à un événement
GET    /api/v1/registrations/:id      # Détails d'une inscription
DELETE /api/v1/registrations/:id      # Annuler une inscription
PUT    /api/v1/registrations/:id/confirm # Confirmer une inscription
GET    /api/v1/events/:id/export      # Exporter les inscrits (CSV)
```

#### API Analytics

```
GET    /api/v1/analytics/dashboard              # Dashboard principal
GET    /api/v1/analytics/events/:id/stats       # Stats d'un événement
GET    /api/v1/analytics/participation-rate     # Taux de participation global
GET    /api/v1/analytics/popular-events         # Top événements
```

---

## 7. Exigences Non-Fonctionnelles

### 7.1 Performance

| Metric | Target | Mesure |
|--------|--------|--------|
| Page Load Time (First Contentful Paint) | < 1.5s | Lighthouse |
| API Response Time (P95) | < 500ms | Datadog APM |
| Time to Interactive | < 3s | Lighthouse |
| Database Query Time (P95) | < 100ms | CloudWatch Insights |

### 7.2 Scalabilité

- Support de 500 événements simultanés
- 10 000 utilisateurs concurrents
- 100 000 inscriptions par mois
- Auto-scaling : ajustement automatique entre 2 et 10 containers

### 7.3 Sécurité

#### Authentification & Autorisation
- Authentification JWT avec refresh tokens (durée de vie : 15 min / 7 jours)
- MFA optionnelle (TOTP)
- Rate limiting : 100 requêtes/minute par utilisateur
- RBAC (Role-Based Access Control) à 3 niveaux

#### Protection des Données
- Encryption at rest (AES-256)
- Encryption in transit (TLS 1.3)
- Anonymisation des données dans les logs
- Politique de rétention : 24 mois + archivage

#### Conformité
- RGPD : Droit à l'oubli, export des données, consentement
- Audit logs : Traçabilité de toutes les actions sensibles
- Penetration testing : 2 fois par an

### 7.4 Disponibilité & Fiabilité

- **SLA** : 99.9% uptime (43 min downtime/mois max)
- **RTO** (Recovery Time Objective) : 1 heure
- **RPO** (Recovery Point Objective) : 15 minutes
- **Backups** : 
  - Database : automatiques toutes les heures, rétention 7 jours
  - Point-in-time recovery : 5 jours
  - Cross-region replication : Paris → Frankfurt

### 7.5 Monitoring & Alerting

**Métriques surveillées** :
- Latence API (P50, P95, P99)
- Error rate (4xx, 5xx)
- Taux de saturation CPU/RAM
- Nombre de requêtes/sec
- Database connections pool
- Queue depth (background jobs)

**Alertes** :
- Critical : Error rate > 1% → PagerDuty → Astreinte
- Warning : Latency P95 > 1s → Slack #tech-alerts
- Info : Auto-scaling triggered → Slack #infrastructure

---

## 8. Interface Utilisateur

### 8.1 Wireframes Principales Vues

#### Vue Dashboard Organisateur
```
┌──────────────────────────────────────────────────────────┐
│ [Logo] EventHub    Événements  Analytics  [👤 Sophie]   │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  📊 Vue d'ensemble                                       │
│                                                          │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │ 12       │ │ 347      │ │ 89%      │ │ 8        │  │
│  │ Événements│ │Participants││Taux     │ │À venir  │  │
│  │ ce mois  │ │ inscrits │ │remplissage│ │7 jours  │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
│                                                          │
│  Prochains événements                [+ Créer événement]│
│  ┌────────────────────────────────────────────────────┐ │
│  │ 🎯 Formation Management 3.0                        │ │
│  │ 📅 15 fév 2026, 14h00  📍 Salle Molière           │ │
│  │ 👥 24/30 inscrits       [Voir détails] [Modifier] │ │
│  └────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 🎉 Team Building Ski                              │ │
│  │ 📅 22-24 fév 2026       📍 Les Deux Alpes         │ │
│  │ 👥 45/50 inscrits       [Voir détails] [Modifier] │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

#### Vue Création d'Événement (Formulaire)
```
┌──────────────────────────────────────────────────────────┐
│ ← Retour              Nouvel événement                   │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  Informations générales                                  │
│  ┌────────────────────────────────────────────────────┐ │
│  │ Titre de l'événement *                             │ │
│  │ [Formation Leadership pour managers               ]│ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ Description                                        │ │
│  │ [Session de formation interactive sur les         ]│ │
│  │ [techniques de leadership moderne...              ]│ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  Date et lieu                                            │
│  ┌──────────────┐ ┌──────────┐ ┌──────────────────────┐│
│  │ Date début * │ │ Heure    │ │ Date fin             ││
│  │ [15/02/2026] │ │ [14:00]  │ │ [15/02/2026] [18:00] ││
│  └──────────────┘ └──────────┘ └──────────────────────┘│
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ Lieu *                                             │ │
│  │ [Salle Molière, Bâtiment A, 3ème étage          ]│ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  Inscriptions                                            │
│  ┌──────────────┐ ┌────────────────────────────────────┐│
│  │ Capacité *   │ │ Date limite d'inscription          ││
│  │ [30        ] │ │ [14/02/2026]                       ││
│  └──────────────┘ └────────────────────────────────────┘│
│                                                          │
│  ☐ Liste d'attente automatique si complet               │
│  ☐ Enregistrer comme template pour événements futurs    │
│                                                          │
│              [Annuler]  [Sauvegarder brouillon]          │
│                         [Publier l'événement] ←          │
└──────────────────────────────────────────────────────────┘
```

### 8.2 Design System

- **Palette de couleurs** :
  - Primary : #2563EB (Bleu)
  - Secondary : #7C3AED (Violet)
  - Success : #10B981 (Vert)
  - Warning : #F59E0B (Orange)
  - Error : #EF4444 (Rouge)

- **Typographie** : 
  - Headings : Inter Bold
  - Body : Inter Regular
  - Monospace : JetBrains Mono

- **Espacements** : Système 8px (base unit)

### 8.3 Responsive Design

- Desktop : ≥ 1280px (layout 3 colonnes)
- Tablet : 768px - 1279px (layout 2 colonnes)
- Mobile : < 768px (layout 1 colonne, menu hamburger)

---

## 9. Plan de Tests

### 9.1 Tests Unitaires

- **Coverage cible** : 80%
- **Framework** : Jest
- **Scope** : 
  - Tous les services métier
  - Tous les utilitaires
  - Tous les composants React avec logique

### 9.2 Tests d'Intégration

- **Framework** : Supertest (API) + React Testing Library (UI)
- **Scope** :
  - Tous les endpoints API
  - Flows complets : création événement → inscription → notification
  - Intégrations externes (SendGrid, S3)

### 9.3 Tests End-to-End

- **Framework** : Playwright
- **Scénarios critiques** (20 tests) :
  - 🎯 Création et publication d'événement
  - 🎯 Inscription participant (happy path + limite capacité)
  - 🎯 Modification d'événement avec participants inscrits
  - 🎯 Annulation d'événement et notifications
  - 🎯 Export CSV des participants

### 9.4 Tests de Performance

- **Outil** : k6
- **Scénarios** :
  - Load test : 1000 utilisateurs concurrents pendant 10 min
  - Stress test : Montée progressive jusqu'à saturation
  - Spike test : Pic soudain de 5000 utilisateurs
  - Endurance test : 500 utilisateurs pendant 4 heures

### 9.5 Tests de Sécurité

- **SAST** : SonarQube (analyse code statique)
- **DAST** : OWASP ZAP (scan vulnérabilités)
- **Dependency scanning** : Snyk
- **Pentest** : Équipe externe avant mise en production

---

## 10. Plan de Déploiement

### 10.1 Environnements

| Environnement | URL | Base de données | Usage |
|---------------|-----|-----------------|-------|
| Dev | dev.eventhub.local | PostgreSQL local | Développement quotidien |
| Staging | staging.eventhub.io | RDS db.t3.small | Tests pré-prod |
| Production | app.eventhub.io | RDS db.r5.large Multi-AZ | Production |

### 10.2 Stratégie de Déploiement

- **Type** : Blue-Green Deployment
- **Fréquence** : 2 déploiements/semaine (mardi et jeudi, 18h)
- **Rollback** : Automatique si health checks échouent
- **Feature Flags** : LaunchDarkly pour activation progressive

### 10.3 Pipeline CI/CD

```
┌──────────────────────────────────────────────────────────┐
│ 1. Push sur GitHub (main branch)                        │
└───────────────────┬──────────────────────────────────────┘
                    ▼
┌──────────────────────────────────────────────────────────┐
│ 2. GitHub Actions : Build & Test                        │
│    - Lint (ESLint)                                       │
│    - Type check (TypeScript)                             │
│    - Tests unitaires (Jest)                              │
│    - Tests d'intégration                                 │
│    - Build Docker images                                 │
│    - Security scan (Snyk)                                │
└───────────────────┬──────────────────────────────────────┘
                    ▼
┌──────────────────────────────────────────────────────────┐
│ 3. Push images vers ECR                                 │
└───────────────────┬──────────────────────────────────────┘
                    ▼
┌──────────────────────────────────────────────────────────┐
│ 4. Déploiement Staging (automatique)                    │
│    - Terraform apply                                     │
│    - Database migrations (Prisma)                        │
│    - Deploy ECS services                                 │
│    - Tests E2E (Playwright)                              │
└───────────────────┬──────────────────────────────────────┘
                    ▼
┌──────────────────────────────────────────────────────────┐
│ 5. Validation manuelle (QA)                             │
│    ⏸  Pause : Approbation requise                       │
└───────────────────┬──────────────────────────────────────┘
                    ▼
┌──────────────────────────────────────────────────────────┐
│ 6. Déploiement Production                               │
│    - Feature flags : 10% users → 50% → 100%             │
│    - Monitoring accru (30 min)                           │
│    - Rollback auto si erreurs                            │
└──────────────────────────────────────────────────────────┘
```

**Durée totale** : ~45 minutes (hors validation QA)

### 10.4 Gestion des Migrations DB

- **Outil** : Prisma Migrate
- **Stratégie** : 
  - Migrations "expand-and-contract" pour zero-downtime
  - Toujours backward-compatible
  - Tests sur copie anonymisée de la prod

---

## 11. Support et Maintenance

### 11.1 Documentation

- **Documentation technique** : 
  - Architecture Decision Records (ADRs)
  - API documentation (OpenAPI/Swagger)
  - Runbooks pour incidents courants
  - Confluence pour knowledge base

- **Documentation utilisateur** :
  - Help center intégré (Intercom)
  - Vidéos tutoriels (5-10 vidéos)
  - FAQ interactive

### 11.2 Support Client

- **Canaux** :
  - Email : support@eventhub.io (SLA : 4h)
  - Chat in-app : Intercom (SLA : 1h en heures ouvrées)
  - Téléphone : Enterprise plan uniquement

- **Heures de support** : 9h-18h (jours ouvrés)

### 11.3 Monitoring & Observabilité

**Dashboards** :
1. Business Metrics (Mixpanel)
   - Nombre d'événements créés/jour
   - Taux de conversion inscription
   - Utilisateurs actifs (DAU/MAU)

2. Technical Metrics (Datadog)
   - Latence API par endpoint
   - Error rate & error types
   - Infrastructure health (CPU, RAM, Disk)
   - Database performance

3. Security Metrics
   - Failed login attempts
   - API rate limit violations
   - Anomaly detection

**On-call Rotation** : Équipe de 4 personnes, rotation hebdomadaire

---

## 12. Risques et Mitigation

| Risque | Probabilité | Impact | Mitigation |
|--------|-------------|--------|------------|
| **Pic de charge inattendu** (inscriptions massives) | Moyenne | Élevé | Auto-scaling + queue système + rate limiting |
| **Faille de sécurité** (données clients) | Faible | Critique | Pentests réguliers + bug bounty program + encryption everywhere |
| **Panne AWS région Paris** | Très faible | Critique | Multi-region failover (Frankfurt) + backups cross-region |
| **Intégration SendGrid défaillante** | Moyenne | Moyen | Fallback vers AWS SES + queue retry mechanism |
| **Dérive du scope** | Élevé | Moyen | Product Owner dédié + revues sprint + roadmap publique |
| **Turnover équipe technique** | Moyenne | Élevé | Documentation extensive + pair programming + knowledge sharing |
| **Adoption lente côté clients** | Moyenne | Élevé | Programme early adopters + customer success dédiée + onboarding guidé |

---

## 13. Critères de Succès

### 13.1 Critères Techniques (Go/No-Go Production)

- ✅ Tous les tests E2E passent (20/20)
- ✅ Coverage > 80%
- ✅ Load test : support de 1000 users concurrents sans dégradation
- ✅ Pentest : 0 vulnérabilités critiques ou hautes
- ✅ Uptime staging : > 99.5% sur 2 semaines
- ✅ Documentation complète (API, architecture, runbooks)

### 13.2 Critères Business (3 mois post-launch)

- 50 clients payants signés
- ARR : 300k€
- Taux de rétention : > 85%
- NPS : > 40
- Taux d'adoption (% utilisateurs actifs/org) : > 60%

### 13.3 Critères Utilisateur

- Score SUS (System Usability Scale) : > 75
- Temps moyen de création d'événement : < 4 minutes
- Taux de complétion du onboarding : > 80%
- Nombre de tickets support/utilisateur/mois : < 0.5

---

## 14. Phases et Roadmap

### 14.1 Phase MVP (8 semaines)

**Sprint 1-2 : Foundation (4 sem)**
- Setup infrastructure (AWS, Terraform)
- CI/CD pipeline
- Architecture backend + DB schema
- Authentication system
- Frontend boilerplate

**Sprint 3-4 : Core Features (4 sem)**
- CRUD événements
- Système d'inscriptions
- Email notifications
- Dashboard basique

### 14.2 Phase Beta (4 semaines)

- Bêta privée avec 10 entreprises pilotes
- Iterations basées sur feedback
- Optimisations performance
- Documentation utilisateur

### 14.3 Phase v1.0 (2 semaines)

- Corrections bugs critiques
- Tests de charge
- Pentest final
- Launch public

### 14.4 Roadmap Post-v1.0

**v1.2 (Q2 2026)** : Module Feedback
- Questionnaires satisfaction post-événement
- Net Promoter Score automatisé
- Analytics avancés

**v1.5 (Q3 2026)** : Gestion Budgétaire
- Budget prévisionnel par événement
- Suivi des coûts réels
- Alertes dépassement budget
- Export comptable

**v2.0 (Q4 2026)** : Événements Hybrides
- Intégrations Zoom/Teams
- Mode virtuel/présentiel/hybride
- Check-in QR code
- Application mobile

---

## 15. Budget Prévisionnel (Année 1)

| Poste | Coût Mensuel | Coût Annuel |
|-------|-------------|-------------|
| **Infrastructure AWS** | | |
| - Compute (ECS) | 800€ | 9 600€ |
| - Database (RDS) | 500€ | 6 000€ |
| - Storage (S3) | 100€ | 1 200€ |
| - CDN (CloudFront) | 200€ | 2 400€ |
| - Autres services | 300€ | 3 600€ |
| **Services Externes** | | |
| - SendGrid (email) | 200€ | 2 400€ |
| - Datadog (monitoring) | 400€ | 4 800€ |
| - Sentry (error tracking) | 100€ | 1 200€ |
| - Divers SaaS | 300€ | 3 600€ |
| **Équipe (8 personnes × 8 mois)** | 70 000€ | 560 000€ |
| **Total** | **72 900€** | **595 000€** |

*Note : Budget infrastructure basé sur 100 clients (10k events/mois). Scaling linéaire prévu.*

---

## 16. Annexes

### 16.1 Glossaire

- **ARR** : Annual Recurring Revenue (revenu récurrent annuel)
- **DAU/MAU** : Daily/Monthly Active Users
- **MVP** : Minimum Viable Product
- **NPS** : Net Promoter Score
- **RBAC** : Role-Based Access Control
- **RTO/RPO** : Recovery Time/Point Objective
- **SLA** : Service Level Agreement
- **SUS** : System Usability Scale

### 16.2 Références

1. [AWS Well-Architected Framework](https://aws.amazon.com/architecture/well-architected/)
2. [OWASP Top 10](https://owasp.org/www-project-top-ten/)
3. [The Twelve-Factor App](https://12factor.net/)
4. [RGPD - Guide CNIL](https://www.cnil.fr/fr/reglement-europeen-protection-donnees)

### 16.3 Historique des Versions

| Version | Date | Auteur | Changements |
|---------|------|--------|-------------|
| 1.0 | 2026-02-02 | Sophie Martinez | Version initiale |

---

**Document confidentiel - Usage interne uniquement**
