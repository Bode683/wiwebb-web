import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useState } from "react";
import { formatBytes, formatDuration } from "@/utils/format";
import accountingSeed from "../../../json_data/radius_accounting.json";

export default function RadiusAccounting() {
  const [accounting] = useState<any[]>(accountingSeed as any[]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">RADIUS Accounting</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Accounting Records</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Username</TableHead>
                <TableHead>Session ID</TableHead>
                <TableHead>Start Time</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Input</TableHead>
                <TableHead>Output</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accounting?.map((record: any) => (
                <TableRow key={record.radacctid}>
                  <TableCell>{record.username}</TableCell>
                  <TableCell>{record.acctsessionid}</TableCell>
                  <TableCell>{record.acctstarttime ? new Date(record.acctstarttime).toLocaleString() : 'N/A'}</TableCell>
                  <TableCell>{formatDuration(record.acctsessiontime)}</TableCell>
                  <TableCell>{formatBytes(record.acctinputoctets)}</TableCell>
                  <TableCell>{formatBytes(record.acctoutputoctets)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
