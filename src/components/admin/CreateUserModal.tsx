import { X, User, ExternalLink } from 'lucide-react';

interface CreateUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUserCreated: () => void;
}

const SUPABASE_USERS_URL =
  'https://supabase.com/dashboard/project/tszsvbzfufglvdcsjzpo/auth/users';

/**
 * Création d'un compte : impossible depuis le navigateur.
 * L'ancienne version appelait supabase.auth.admin.createUser(), qui exige la clé
 * service_role — clé qui ne doit JAMAIS être dans le site. L'appel échouait donc toujours.
 * Les comptes sont créés dans Supabase ; le profil « Visiteur » est créé automatiquement,
 * puis l'administrateur choisit le rôle dans cette page.
 */
export default function CreateUserModal({ isOpen, onClose, onUserCreated }: CreateUserModalProps) {
  if (!isOpen) return null;

  const close = () => {
    onUserCreated(); // rafraîchit la liste au retour
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-user-title"
        className="bg-white rounded-xl shadow-2xl max-w-lg w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <h2 id="create-user-title" className="text-xl font-bold text-dark">Ajouter un utilisateur</h2>
          </div>
          <button type="button" onClick={close} aria-label="Fermer" className="p-2 rounded-lg hover:bg-gray-100">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4 text-sm text-gray-700">
          <p>
            Pour des raisons de sécurité, les comptes sont créés depuis l'espace Supabase
            (la clé nécessaire ne doit jamais se trouver dans le site).
          </p>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>Ouvrez <strong>Authentication → Users</strong> dans Supabase.</li>
            <li>Cliquez sur <strong>Add user → Send invitation</strong> et saisissez l'e-mail.</li>
            <li>La personne reçoit un e-mail pour choisir son mot de passe.</li>
            <li>Revenez ici : le compte apparaît comme <strong>Visiteur</strong>. Changez son rôle si besoin.</li>
          </ol>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row gap-3 sm:justify-end">
          <button type="button" onClick={close} className="px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50">
            Fermer
          </button>
          <a
            href={SUPABASE_USERS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-4 py-2 inline-flex items-center justify-center gap-2"
          >
            Ouvrir Supabase <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
