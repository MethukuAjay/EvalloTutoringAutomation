import { useApp } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Briefcase, UserCheck, ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";

export default function Dashboard() {
  const { employees, teams, organisation } = useApp();

  // Calculate stats
  const totalEmployees = employees.length;
  const totalTeams = teams.length;
  const assignedEmployees = employees.filter(e => e.team_ids.length > 0).length;
  const assignmentRate = totalEmployees > 0 ? Math.round((assignedEmployees / totalEmployees) * 100) : 0;

  const stats = [
    {
      title: "Total Employees",
      value: totalEmployees,
      icon: Users,
      description: "Active in your organisation",
    },
    {
      title: "Teams",
      value: totalTeams,
      icon: Briefcase,
      description: "Departments and groups",
    },
    {
      title: "Assignment Rate",
      value: `${assignmentRate}%`,
      icon: UserCheck,
      description: "Employees assigned to teams",
    },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Overview of {organisation?.name}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title} className="shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="col-span-1 shadow-sm">
            <CardHeader>
              <CardTitle>Recent Employees</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {employees.slice(-5).reverse().map((employee) => (
                  <div key={employee.id} className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                        {employee.first_name[0]}{employee.last_name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{employee.first_name} {employee.last_name}</p>
                        <p className="text-xs text-muted-foreground">{employee.role}</p>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Joined recently
                    </div>
                  </div>
                ))}
                {employees.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">No employees yet</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-1 shadow-sm">
            <CardHeader>
              <CardTitle>Team Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teams.map((team) => {
                  const memberCount = employees.filter(e => e.team_ids.includes(team.id)).length;
                  return (
                    <div key={team.id} className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
                      <div className="flex items-center gap-3">
                        <div className={`h-3 w-3 rounded-full ${team.color.replace('bg-', 'bg-') || 'bg-gray-500'}`} />
                        <span className="text-sm font-medium">{team.name}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Users className="h-3 w-3" />
                        <span>{memberCount} members</span>
                      </div>
                    </div>
                  );
                })}
                {teams.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">No teams yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
