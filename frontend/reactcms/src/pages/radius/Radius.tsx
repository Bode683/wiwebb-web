import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import usersSeed from "../../../json_data/radius_users.json";
import accountingSeed from "../../../json_data/radius_accounting.json";
import activeSeed from "../../../json_data/radius_active_sessions.json";
import nasSeed from "../../../json_data/radius_nas.json";

export default function Radius() {
  const [newUser, setNewUser] = useState({ username: "", password: "" });
  const [newNas, setNewNas] = useState({ nasname: "", shortname: "", secret: "" });
  const { toast } = useToast();

  const [users, setUsers] = useState<any[]>(usersSeed as any[]);
  const [accounting] = useState<any[]>(accountingSeed as any[]);
  const [activeSessions] = useState<any[]>(activeSeed as any[]);
  const [nasDevices, setNasDevices] = useState<any[]>(nasSeed as any[]);

  const createUser = () => {
    if (!newUser.username || !newUser.password) {
      toast({ title: "Validation", description: "Username and password are required", variant: "destructive" });
      return;
    }
    setUsers(prev => [
      ...prev,
      { id: Date.now(), username: newUser.username, attribute: "Cleartext-Password", value: newUser.password }
    ]);
    toast({ title: "Success", description: "User created locally" });
    setNewUser({ username: "", password: "" });
  };

  const createNas = () => {
    if (!newNas.nasname || !newNas.shortname || !newNas.secret) {
      toast({ title: "Validation", description: "All NAS fields are required", variant: "destructive" });
      return;
    }
    setNasDevices(prev => [
      ...prev,
      { id: Date.now(), nasname: newNas.nasname, shortname: newNas.shortname, type: "other", description: "" }
    ]);
    toast({ title: "Success", description: "NAS device added locally" });
    setNewNas({ nasname: "", shortname: "", secret: "" });
  };

  const formatBytes = (bytes: number) => {
    if (!bytes) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const formatDuration = (seconds: number) => {
    if (!seconds) return "0s";
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}h ${minutes}m ${secs}s`;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">FreeRADIUS Management</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users?.length || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Active Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeSessions?.length || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>NAS Devices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{nasDevices?.length || 0}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="users" className="space-y-4">
        <TabsList>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="accounting">Accounting</TabsTrigger>
          <TabsTrigger value="active">Active Sessions</TabsTrigger>
          <TabsTrigger value="nas">NAS Devices</TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>RADIUS Users</CardTitle>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Add User</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New RADIUS User</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="username">Username</Label>
                      <Input
                        id="username"
                        value={newUser.username}
                        onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        value={newUser.password}
                        onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                      />
                    </div>
                    <Button onClick={createUser} className="w-full">Create User</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Username</TableHead>
                      <TableHead>Attribute</TableHead>
                      <TableHead>Value</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users?.map((user: any) => (
                      <TableRow key={user.id}>
                        <TableCell>{user.username}</TableCell>
                        <TableCell>{user.attribute}</TableCell>
                        <TableCell>****</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="accounting">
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
        </TabsContent>

        <TabsContent value="active">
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
        </TabsContent>

        <TabsContent value="nas">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>NAS Devices</CardTitle>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Add NAS</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New NAS Device</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="nasname">NAS Name/IP</Label>
                      <Input
                        id="nasname"
                        value={newNas.nasname}
                        onChange={(e) => setNewNas({...newNas, nasname: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="shortname">Short Name</Label>
                      <Input
                        id="shortname"
                        value={newNas.shortname}
                        onChange={(e) => setNewNas({...newNas, shortname: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="secret">Shared Secret</Label>
                      <Input
                        id="secret"
                        type="password"
                        value={newNas.secret}
                        onChange={(e) => setNewNas({...newNas, secret: e.target.value})}
                      />
                    </div>
                    <Button onClick={createNas} className="w-full">Add NAS Device</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>NAS Name</TableHead>
                      <TableHead>Short Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Description</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {nasDevices?.map((nas: any) => (
                      <TableRow key={nas.id}>
                        <TableCell>{nas.nasname}</TableCell>
                        <TableCell>{nas.shortname}</TableCell>
                        <TableCell>{nas.type}</TableCell>
                        <TableCell>{nas.description}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
