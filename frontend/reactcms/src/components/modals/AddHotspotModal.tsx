import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertHotspotSchema } from "../../shared/schema";
import { useToast } from "@/hooks/use-toast";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import organizations from "../../../json_data/organizations.json";

// Extend the schema with additional validation
const hotspotFormSchema = insertHotspotSchema.extend({
  name: z.string().min(1, "Hotspot name is required"),
  tenantId: z.number().min(1, "Tenant is required"),
  macAddress: z.string().min(1, "MAC address is required"),
  bandwidthLimit: z.number().min(1, "Bandwidth limit is required"),
  securityType: z.string().min(1, "Security type is required"),
});

type HotspotFormValues = z.infer<typeof hotspotFormSchema>;

interface AddHotspotModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AddHotspotModal({ open, onClose }: AddHotspotModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  // Local tenants from JSON
  const tenants: Array<{ id: number; name: string }> = organizations as any;
  const isLoadingTenants = false;
  
  // Form definition
  const form = useForm<HotspotFormValues>({
    resolver: zodResolver(hotspotFormSchema),
    defaultValues: {
      name: "",
      tenantId: 0,
      tenantName: "",
      macAddress: "",
      bandwidthLimit: 100,
      securityType: "Captive Portal",
      // Add any other required fields from the schema here
    },
  });

  // Form submission handler
  const onSubmit = (data: HotspotFormValues) => {
    // Find the tenant name based on the selected tenant ID
    const selectedTenant = tenants?.find(tenant => tenant.id === data.tenantId);
    if (selectedTenant) {
      data.tenantName = selectedTenant.name;
      // Local demo: just toast and close
      toast({
        title: "Hotspot created",
        description: `New hotspot "${data.name}" has been added (local demo).`,
      });
      onClose();
    } else {
      toast({
        title: "Error",
        description: "Selected tenant not found",
        variant: "destructive",
      });
    }
  };

  // Handle click outside to close modal
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    }
    
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-gray-500 bg-opacity-75"></div>
      
      <div 
        ref={modalRef}
        className="relative bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6 shadow-xl"
      >
        <div className="sm:flex sm:items-start">
          <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-primary-100 dark:bg-primary-900 sm:mx-0 sm:h-10 sm:w-10">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
            </svg>
          </div>
          <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
            <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Add New Hotspot</h3>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="mt-4 space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Hotspot Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter hotspot name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="tenantId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tenant</FormLabel>
                      <Select 
                        onValueChange={(value: string) => field.onChange(parseInt(value))} 
                        defaultValue={field.value.toString()}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a tenant" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {isLoadingTenants ? (
                            <div className="p-2 text-center text-sm text-gray-500">Loading...</div>
                          ) : (
                            tenants?.map(tenant => (
                              <SelectItem key={tenant.id} value={tenant.id.toString()}>
                                {tenant.name}
                              </SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="macAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>MAC Address</FormLabel>
                      <FormControl>
                        <Input placeholder="00:1A:2B:3C:4D:5E" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="bandwidthLimit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bandwidth Limit</FormLabel>
                      <div className="flex items-center">
                        <FormControl>
                          <Input 
                            type="number" 
                            min="1"
                            className="rounded-r-none"
                            {...field} 
                            onChange={(e) => field.onChange(parseInt(e.target.value))}
                          />
                        </FormControl>
                        <div className="inline-flex items-center px-3 py-2 rounded-r-md border border-l-0 border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300 text-sm">
                          Mbps
                        </div>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="securityType"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Security Settings</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Open" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Open
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Captive Portal" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Captive Portal
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="WPA2" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              WPA2
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
                  <Button
                    type="submit"
                    className="w-full inline-flex justify-center sm:ml-3 sm:w-auto"
                  >
                    Add Hotspot
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                    className="mt-3 w-full inline-flex justify-center sm:mt-0 sm:w-auto"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
