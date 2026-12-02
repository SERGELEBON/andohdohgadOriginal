import {
  ShieldCheck, Users, Workflow, Lock, ScanLine, Layers, RefreshCw,
  CheckCircle2, Link2, BarChart3, UserCog, History, KeyRound, Smartphone, QrCode,
  type LucideIcon,
} from "lucide-react";

/** Contenu de la page ArcheCompta (Solutions > ERP). Texte uniquement : aucun HTML injecté. */

export const ARCHECOMPTA_APP_URL = "https://app.archecompta.com";

export const trustBadges = [
  "SYSCOHADA · SYSCEBNL · PCG",
  "Intégration FNE — DGI Côte d'Ivoire",
  "Archivage probant 12 ans",
  "Web · Mobile · QR Code",
];

export const dashboardPreview = [
  { label: "Pièces archivées", value: "1 248" },
  { label: "Factures FNE synchronisées", value: "312" },
  { label: "Solde trésorerie", value: "+ 4 250 000 FCFA", positive: true },
];

export interface Feature { icon: LucideIcon; title: string; text: string }

export const reasons: Feature[] = [
  { icon: ShieldCheck, title: "Sécurité & conformité", text: "Vos pièces sont archivées à valeur probante pendant 12 ans, avec traçabilité complète de chaque action et accès QR Code même après expiration." },
  { icon: Users, title: "Collaboration fluide", text: "Invitez votre cabinet comptable avec un accès délégué, limité dans le temps et révocable — ou gérez plusieurs clients depuis un compte unique." },
  { icon: Workflow, title: "Automatisation", text: "OCR sur vos pièces, récupération automatique des factures FNE et génération des écritures comptables selon votre référentiel — sans ressaisie." },
];

export const features: Feature[] = [
  { icon: Lock, title: "Archivage probant", text: "Classement automatique Entreprise › Exercice › Mois › Journal, conservé jusqu'à 12 ans." },
  { icon: ScanLine, title: "Extraction OCR", text: "Scannez ou importez vos factures : les métadonnées sont pré-renseignées automatiquement." },
  { icon: Layers, title: "Multi-référentiel", text: "SYSCOHADA Révisé, SYSCEBNL, PCG : le plan comptable est un paramètre, jamais une contrainte." },
  { icon: RefreshCw, title: "Intégration FNE (DGI)", text: "Vos factures normalisées électroniques sont synchronisées, archivées et comptabilisées automatiquement." },
  { icon: CheckCircle2, title: "Validation contrôlée", text: "Chaque pièce suit un circuit clair : saisie, validation par le Chef Comptable, verrouillage." },
  { icon: Link2, title: "Pointage & rapprochement", text: "Reliez factures et règlements ; suivez les statuts En attente, Partiel, Soldé." },
  { icon: BarChart3, title: "Rapports instantanés", text: "Grand livre, balance, tableau de bord synthétique — exportables en PDF, Excel ou Word." },
  { icon: UserCog, title: "Rôles & délégation", text: "Administrateur, Chef Comptable, Assistant, Auditeur — et un accès cabinet limité dans le temps." },
];

export const steps = [
  { title: "Ajoutez vos pièces", text: "Scan, import PDF/JPEG ou récupération automatique via l'API FNE." },
  { title: "Validez", text: "Le Chef Comptable contrôle, valide ou renvoie la pièce avec commentaire." },
  { title: "Archivez & comptabilisez", text: "Classement automatique et écritures générées selon votre référentiel." },
  { title: "Pilotez", text: "Grand livre, balance, pointage et tableau de bord, exportables en un clic." },
];

export const audiences = [
  {
    tag: "Compte Entreprise",
    title: "Gérez votre comptabilité en toute autonomie",
    points: [
      "Archivez et classez vos propres pièces, sans dépendre d'un tiers.",
      "Invitez votre cabinet comptable avec un accès contrôlé et révocable à tout moment.",
      "Suivez vos règlements, votre trésorerie et vos rapprochements bancaires en temps réel.",
    ],
  },
  {
    tag: "Compte Cabinet",
    title: "Suivez tous vos clients depuis un seul outil",
    points: [
      "Centralisez le suivi de plusieurs entreprises clientes, chacune avec son propre référentiel.",
      "Accédez aux archives clientes uniquement après autorisation expresse et limitée dans le temps.",
      "Gagnez du temps grâce à un moteur comptable universel (SYSCOHADA, SYSCEBNL, PCG).",
    ],
  },
];

export interface Plan { name: string; price: string; period: string; details: string; highlight?: "popular" | "dark" | "outline" }

export const companyPlans: Plan[] = [
  { name: "Solo", price: "9 900", period: "FCFA / mois", details: "50 pièces · 1 utilisateur" },
  { name: "Croissance", price: "29 900", period: "FCFA / 2 mois", details: "200 pièces · 3 utilisateurs" },
  { name: "Performance", price: "39 900", period: "FCFA / 3 mois", details: "350 pièces · 5 utilisateurs", highlight: "popular" },
  { name: "Excellence", price: "59 900", period: "FCFA / 6 mois", details: "1 000 pièces · 10 utilisateurs" },
  { name: "Corporate", price: "109 900", period: "FCFA / an", details: "2 500 pièces · 15 utilisateurs", highlight: "dark" },
];

export const firmPlans: Plan[] = [
  { name: "Start", price: "14 900", period: "FCFA", details: "Suivi de 20 entreprises clientes · paiement unique" },
  { name: "Pro", price: "69 900", period: "FCFA", details: "Suivi de 100 entreprises clientes · paiement unique", highlight: "outline" },
  { name: "Prestige", price: "99 900", period: "FCFA", details: "Suivi de 250 entreprises clientes · paiement unique" },
];

export const securityPoints: Feature[] = [
  { icon: History, title: "", text: "Traçabilité complète de chaque action" },
  { icon: KeyRound, title: "", text: "Mot de passe temporaire à l'activation" },
  { icon: Smartphone, title: "", text: "Accessible depuis ordinateur, tablette et mobile" },
  { icon: QrCode, title: "", text: "QR Code d'accès pérenne aux documents" },
];
