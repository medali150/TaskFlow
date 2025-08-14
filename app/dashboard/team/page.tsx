import { TeamHeader } from "@/components/team/team-header"
import { TeamMembersList } from "@/components/team/team-members-list"
import { InviteUserDialog } from "@/components/team/invite-user-dialog"

export default function TeamPage() {
  return (
    <div className="flex-1 space-y-6 p-6">
      <TeamHeader />
      <div className="grid gap-6">
        <TeamMembersList />
      </div>
      <InviteUserDialog />
    </div>
  )
}
