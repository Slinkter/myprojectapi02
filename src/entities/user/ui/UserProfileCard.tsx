import { BriefcaseIcon, EnvelopeIcon, GlobeAltIcon, MapPinIcon, UserIcon } from "@heroicons/react/24/outline";
import { Card, Heading } from "@/shared/ui";
import type { User } from "../model/userSchema";
import { ContactField } from "./ContactField";
import { USER_TEXTS } from "./texts";

export function UserProfileCard({ user }: { user: User }) {
  const { company, address } = user;

  return (
    <Card as="article">
      <header className="flex flex-col items-center gap-4 bg-linear-to-br from-brand-from via-brand-via to-brand-to p-6 text-center text-on-brand lg:flex-row lg:text-left">
        <span className="rounded-control border border-on-brand/30 bg-on-brand/20 p-2.5">
          <UserIcon className="h-12 w-12" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <Heading level={2} className="text-on-brand">{user.name}</Heading>
          <p className="mt-1 font-medium text-on-brand-muted">@{user.username}</p>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:grid-cols-1">
        <ContactField icon={EnvelopeIcon} label={USER_TEXTS.email} value={user.email} href={`mailto:${user.email}`} />
        <ContactField icon={GlobeAltIcon} label={USER_TEXTS.website} value={user.website} href={`https://${user.website}`} newTabHint={USER_TEXTS.newTab} />
        <ContactField icon={BriefcaseIcon} label={USER_TEXTS.company} value={company.name} detail={company.catchPhrase} />
        <ContactField
          icon={MapPinIcon}
          label={USER_TEXTS.address}
          value={`${address.street}, ${address.suite}`}
          detail={`${address.city} (${address.zipcode})`}
        />
      </div>
    </Card>
  );
}
