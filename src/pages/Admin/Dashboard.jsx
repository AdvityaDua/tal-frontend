import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Bell } from "lucide-react";
import { NavLink } from "react-router-dom";

import { useGetTeamsQuery, useGetAdminNotificationsQuery } from "../../app/api/userApiSlice";

export default function AdminDashboard() {
  const { data: teamsData = [], isLoading: teamsLoading } = useGetTeamsQuery();
  const { data: notificationsData = [], isLoading: notificationsLoading } = useGetAdminNotificationsQuery();

  const teamsCount = teamsData?.length || 0;
  const notificationsCount = notificationsData?.length || 0;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Teams Card */}
        <Card className="shadow-md rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              Teams ({teamsCount})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {teamsLoading ? (
              <p>Loading teams...</p>
            ) : teamsCount === 0 ? (
              <p className="text-gray-500">No teams available.</p>
            ) : (
              <ul className="list-disc list-inside space-y-1">
                {teamsData.slice(0, 5).map((team) => (
                  <li key={team.id} className="text-sm">{team.team_name}</li>
                ))}
              </ul>
            )}
            {teamsCount > 5 && (
              <p className="text-xs text-gray-400 mt-2">+{teamsCount - 5} more</p>
            )}
          </CardContent>
          <CardFooter>
            <NavLink to="/admin/teams">
              <Button variant="outline">Go to Teams</Button>
            </NavLink>
          </CardFooter>
        </Card>

        {/* Notifications Card */}
        <Card className="shadow-md rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-yellow-600" />
              Notifications ({notificationsCount})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {notificationsLoading ? (
              <p>Loading notifications...</p>
            ) : notificationsCount === 0 ? (
              <p className="text-gray-500">No notifications available.</p>
            ) : (
              <ul className="list-disc list-inside space-y-1">
                {notificationsData.slice(0, 5).map((notif) => (
                  <li key={notif.id} className="text-sm">{notif.title}</li>
                ))}
              </ul>
            )}
            {notificationsCount > 5 && (
              <p className="text-xs text-gray-400 mt-2">+{notificationsCount - 5} more</p>
            )}
          </CardContent>
          <CardFooter>
            <NavLink to="/admin/notifications">
              <Button variant="outline">Go to Notifications</Button>
            </NavLink>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
