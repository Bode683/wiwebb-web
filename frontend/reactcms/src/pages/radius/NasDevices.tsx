import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import nasSeed from "../../../json_data/radius_nas.json";

export default function RadiusNasDevices() {
  const [newNas, setNewNas] = useState({ nasname: "", shortname: "", secret: "" });
  const { toast } = useToast();
  const [nasDevices, setNasDevices] = useState<any[]>(nasSeed as any[]);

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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">RADIUS NAS Devices</h2>
      </div>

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
    </div>
  );
}
