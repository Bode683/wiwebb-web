import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import activeSeed from "../../../json_data/radius_active_sessions.json";

export default function RadiusActiveSessions() {
  const [activeSessions] = useState<any[]>(activeSeed as any[]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">RADIUS Active Sessions</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Sessions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Username</TableHead>
                <TableHead>Session ID</TableHead>
                <TableHead>NAS IP</TableHead>
                <TableHead>Start Time</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activeSessions?.map((session: any) => (
                <TableRow key={session.radacctid}>
                  <TableCell>{session.username}</TableCell>
                  <TableCell>{session.acctsessionid}</TableCell>
                  <TableCell>{session.nasipaddress}</TableCell>
                  <TableCell>{session.acctstarttime ? new Date(session.acctstarttime).toLocaleString() : 'N/A'}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">Active</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
