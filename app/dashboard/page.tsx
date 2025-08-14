import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { ProjectGrid } from "@/components/dashboard/project-grid"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { OnlineUsers } from "@/components/real-time/online-users"
import { NotificationsPanel } from "@/components/real-time/notifications-panel"
import { TeamAnnouncements } from "@/components/collaboration/team-announcements"
import { FileSharing } from "@/components/collaboration/file-sharing"

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-6 p-6">
      <DashboardHeader />
      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-2 space-y-6">
          <ProjectGrid />
          <TeamAnnouncements />
        </div>
        <div className="space-y-6">
          <OnlineUsers />
          <RecentActivity />
        </div>
        <div className="space-y-6">
          <NotificationsPanel />
          <FileSharing />
        </div>
      </div>
    </div>
  )
}
