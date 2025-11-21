import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

// Types based on the SQL schema
export type Organisation = {
  id: number;
  name: string;
};

export type User = {
  id: number;
  organisation_id: number;
  email: string;
  name: string;
};

export type Employee = {
  id: number;
  organisation_id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  role: string;
  avatar_url?: string;
  team_ids: number[];
};

export type Team = {
  id: number;
  organisation_id: number;
  name: string;
  description: string;
  color: string;
};

type Log = {
  id: number;
  action: string;
  timestamp: string;
  description: string;
};

interface AppState {
  user: User | null;
  organisation: Organisation | null;
  employees: Employee[];
  teams: Team[];
  logs: Log[];
  isAuthenticated: boolean;
  login: (email: string, orgName: string) => void;
  register: (email: string, name: string, orgName: string) => void;
  logout: () => void;
  addEmployee: (employee: Omit<Employee, 'id' | 'organisation_id'>) => void;
  updateEmployee: (id: number, data: Partial<Employee>) => void;
  deleteEmployee: (id: number) => void;
  addTeam: (team: Omit<Team, 'id' | 'organisation_id'>) => void;
  updateTeam: (id: number, data: Partial<Team>) => void;
  deleteTeam: (id: number) => void;
  assignEmployeeToTeam: (employeeId: number, teamId: number) => void;
  removeEmployeeFromTeam: (employeeId: number, teamId: number) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

// Mock Data
const INITIAL_ORG_ID = 1;
const INITIAL_ORG_NAME = "Acme Corp";

const INITIAL_TEAMS: Team[] = [
  { id: 1, organisation_id: INITIAL_ORG_ID, name: "Engineering", description: "Product development and infrastructure", color: "bg-blue-500" },
  { id: 2, organisation_id: INITIAL_ORG_ID, name: "Design", description: "UI/UX and Brand design", color: "bg-purple-500" },
  { id: 3, organisation_id: INITIAL_ORG_ID, name: "Marketing", description: "Growth and communications", color: "bg-orange-500" },
];

const INITIAL_EMPLOYEES: Employee[] = [
  { id: 1, organisation_id: INITIAL_ORG_ID, first_name: "Alice", last_name: "Chen", email: "alice@acme.com", phone: "555-0101", role: "Senior Engineer", team_ids: [1] },
  { id: 2, organisation_id: INITIAL_ORG_ID, first_name: "Bob", last_name: "Smith", email: "bob@acme.com", phone: "555-0102", role: "Product Designer", team_ids: [2] },
  { id: 3, organisation_id: INITIAL_ORG_ID, first_name: "Charlie", last_name: "Davis", email: "charlie@acme.com", phone: "555-0103", role: "Marketing Lead", team_ids: [3] },
  { id: 4, organisation_id: INITIAL_ORG_ID, first_name: "Diana", last_name: "Prince", email: "diana@acme.com", phone: "555-0104", role: "CTO", team_ids: [1, 2] },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [organisation, setOrganisation] = useState<Organisation | null>(null);
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);
  const [logs, setLogs] = useState<Log[]>([]);
  const { toast } = useToast();

  const isAuthenticated = !!user;

  const login = (email: string, orgName: string) => {
    // Simulate login
    setUser({ id: 1, organisation_id: 1, email, name: "Demo User" });
    setOrganisation({ id: 1, name: orgName });
    toast({ title: "Welcome back", description: `Logged in to ${orgName}` });
  };

  const register = (email: string, name: string, orgName: string) => {
    setUser({ id: 1, organisation_id: 1, email, name });
    setOrganisation({ id: 1, name: orgName });
    toast({ title: "Account created", description: "Welcome to Evallo HRMS" });
  };

  const logout = () => {
    setUser(null);
    setOrganisation(null);
  };

  const addEmployee = (data: Omit<Employee, 'id' | 'organisation_id'>) => {
    const newEmployee = {
      ...data,
      id: Math.max(...employees.map(e => e.id), 0) + 1,
      organisation_id: organisation?.id || 1,
    };
    setEmployees([...employees, newEmployee]);
    toast({ title: "Success", description: "Employee added successfully" });
  };

  const updateEmployee = (id: number, data: Partial<Employee>) => {
    setEmployees(employees.map(e => e.id === id ? { ...e, ...data } : e));
    toast({ title: "Updated", description: "Employee details updated" });
  };

  const deleteEmployee = (id: number) => {
    setEmployees(employees.filter(e => e.id !== id));
    toast({ title: "Deleted", description: "Employee removed" });
  };

  const addTeam = (data: Omit<Team, 'id' | 'organisation_id'>) => {
    const newTeam = {
      ...data,
      id: Math.max(...teams.map(t => t.id), 0) + 1,
      organisation_id: organisation?.id || 1,
    };
    setTeams([...teams, newTeam]);
    toast({ title: "Success", description: "Team created successfully" });
  };

  const updateTeam = (id: number, data: Partial<Team>) => {
    setTeams(teams.map(t => t.id === id ? { ...t, ...data } : t));
    toast({ title: "Updated", description: "Team updated" });
  };

  const deleteTeam = (id: number) => {
    setTeams(teams.filter(t => t.id !== id));
    // Also remove from employees
    setEmployees(employees.map(e => ({
      ...e,
      team_ids: e.team_ids.filter(tid => tid !== id)
    })));
    toast({ title: "Deleted", description: "Team removed" });
  };

  const assignEmployeeToTeam = (employeeId: number, teamId: number) => {
    setEmployees(employees.map(e => {
      if (e.id === employeeId && !e.team_ids.includes(teamId)) {
        return { ...e, team_ids: [...e.team_ids, teamId] };
      }
      return e;
    }));
    toast({ title: "Assigned", description: "Employee assigned to team" });
  };

  const removeEmployeeFromTeam = (employeeId: number, teamId: number) => {
    setEmployees(employees.map(e => {
      if (e.id === employeeId) {
        return { ...e, team_ids: e.team_ids.filter(tid => tid !== teamId) };
      }
      return e;
    }));
    toast({ title: "Removed", description: "Employee removed from team" });
  };

  return (
    <AppContext.Provider value={{
      user,
      organisation,
      employees,
      teams,
      logs,
      isAuthenticated,
      login,
      register,
      logout,
      addEmployee,
      updateEmployee,
      deleteEmployee,
      addTeam,
      updateTeam,
      deleteTeam,
      assignEmployeeToTeam,
      removeEmployeeFromTeam
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
