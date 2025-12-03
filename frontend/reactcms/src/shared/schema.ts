import { pgTable, text, serial, integer, boolean, timestamp, bigint, inet, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User schema
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  role: text("role").notNull().default("user"),
  tenantId: integer("tenant_id"),
  isAdmin: boolean("is_admin").default(false),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  fullName: true,
  email: true,
  role: true,
  tenantId: true,
  isAdmin: true,
});

// Tenant schema
export const tenants = pgTable("tenants", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  status: text("status").notNull().default("Pending"),
  users: integer("users").default(0),
  hotspots: integer("hotspots").default(0),
  plan: text("plan").notNull().default("Basic"),
  usage: integer("usage").default(0),
  contactName: text("contact_name"),
  contactEmail: text("contact_email"),
  organizationId: integer("organization_id").references(() => organizations.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertTenantSchema = createInsertSchema(tenants).pick({
  name: true,
  status: true,
  plan: true,
  contactName: true,
  contactEmail: true,
});

// Hotspot schema
export const hotspots = pgTable("hotspots", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  tenantId: integer("tenant_id").notNull(),
  tenantName: text("tenant_name").notNull(),
  status: text("status").notNull().default("Offline"),
  clients: integer("clients").default(0),
  bandwidth: text("bandwidth").default("0 Mbps"),
  uptime: text("uptime").default("0%"),
  macAddress: text("mac_address"),
  bandwidthLimit: integer("bandwidth_limit"),
  securityType: text("security_type").default("Captive Portal"),
});

export const insertHotspotSchema = createInsertSchema(hotspots).pick({
  name: true,
  tenantId: true,
  tenantName: true,
  macAddress: true,
  bandwidthLimit: true,
  securityType: true,
});

// Billing schema
export const billingRecords = pgTable("billing_records", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").notNull(),
  amount: integer("amount").notNull(),
  status: text("status").notNull().default("pending"),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertBillingRecordSchema = createInsertSchema(billingRecords).pick({
  tenantId: true,
  amount: true,
  status: true,
  description: true,
});

// FreeRADIUS Authentication Tables
export const radcheck = pgTable("radcheck", {
  id: serial("id").primaryKey(),
  username: text("username").notNull(),
  attribute: text("attribute").notNull(),
  op: text("op").notNull().default("=="),
  value: text("value").notNull(),
});

export const radreply = pgTable("radreply", {
  id: serial("id").primaryKey(),
  username: text("username").notNull(),
  attribute: text("attribute").notNull(),
  op: text("op").notNull().default("="),
  value: text("value").notNull(),
});

export const radgroupcheck = pgTable("radgroupcheck", {
  id: serial("id").primaryKey(),
  groupname: text("groupname").notNull(),
  attribute: text("attribute").notNull(),
  op: text("op").notNull().default("=="),
  value: text("value").notNull(),
});

export const radgroupreply = pgTable("radgroupreply", {
  id: serial("id").primaryKey(),
  groupname: text("groupname").notNull(),
  attribute: text("attribute").notNull(),
  op: text("op").notNull().default("="),
  value: text("value").notNull(),
});

export const radusergroup = pgTable("radusergroup", {
  id: serial("id").primaryKey(),
  username: text("username").notNull(),
  groupname: text("groupname").notNull(),
  priority: integer("priority").notNull().default(1),
});

// FreeRADIUS Accounting Tables
export const radacct = pgTable("radacct", {
  radacctid: bigint("radacctid", { mode: "number" }).primaryKey(),
  acctsessionid: text("acctsessionid").notNull(),
  acctuniqueid: text("acctuniqueid").notNull().unique(),
  username: text("username"),
  groupname: text("groupname"),
  realm: text("realm"),
  nasipaddress: inet("nasipaddress").notNull(),
  nasportid: text("nasportid"),
  nasporttype: text("nasporttype"),
  acctstarttime: timestamp("acctstarttime"),
  acctupdatetime: timestamp("acctupdatetime"),
  acctstoptime: timestamp("acctstoptime"),
  acctinterval: bigint("acctinterval", { mode: "number" }),
  acctsessiontime: bigint("acctsessiontime", { mode: "number" }),
  acctauthentic: text("acctauthentic"),
  connectinfo_start: text("connectinfo_start"),
  connectinfo_stop: text("connectinfo_stop"),
  acctinputoctets: bigint("acctinputoctets", { mode: "number" }),
  acctoutputoctets: bigint("acctoutputoctets", { mode: "number" }),
  calledstationid: text("calledstationid"),
  callingstationid: text("callingstationid"),
  acctterminatecause: text("acctterminatecause"),
  servicetype: text("servicetype"),
  framedprotocol: text("framedprotocol"),
  framedipaddress: inet("framedipaddress"),
});

export const radpostauth = pgTable("radpostauth", {
  id: bigint("id", { mode: "number" }).primaryKey(),
  username: text("username").notNull(),
  pass: text("pass"),
  reply: text("reply"),
  authdate: timestamp("authdate").notNull().defaultNow(),
});

// NAS (Network Access Server) table for hotspot management
export const nas = pgTable("nas", {
  id: serial("id").primaryKey(),
  nasname: text("nasname").notNull().unique(),
  shortname: text("shortname"),
  type: text("type").notNull().default("other"),
  ports: integer("ports"),
  secret: text("secret").notNull(),
  server: text("server"),
  community: text("community"),
  description: text("description"),
  tenantId: integer("tenant_id").references(() => tenants.id),
});

// Subscription Plans
export const subscriptionPlans = pgTable("subscription_plans", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  description: text("description"),
  monthlyPrice: decimal("monthly_price", { precision: 10, scale: 2 }).notNull(),
  yearlyPrice: decimal("yearly_price", { precision: 10, scale: 2 }),
  maxUsers: integer("max_users").default(0),
  maxHotspots: integer("max_hotspots").default(0),
  features: text("features"), // JSON string of features
  isActive: boolean("is_active").default(true),
});

// Organization (B2B clients)
export const organizations = pgTable("organizations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  domain: text("domain"), // For SSO integration
  contactName: text("contact_name"),
  contactEmail: text("contact_email"),
  subscriptionPlanId: integer("subscription_plan_id").references(() => subscriptionPlans.id),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Tenant subscriptions
export const tenantSubscriptions = pgTable("tenant_subscriptions", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id),
  organizationId: integer("organization_id").references(() => organizations.id),
  subscriptionPlanId: integer("subscription_plan_id").references(() => subscriptionPlans.id),
  status: text("status").notNull().default("active"), // active, suspended, cancelled
  startDate: timestamp("start_date").defaultNow(),
  endDate: timestamp("end_date"),
  autoRenew: boolean("auto_renew").default(true),
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Tenant = typeof tenants.$inferSelect;
export type InsertTenant = z.infer<typeof insertTenantSchema>;

export type Hotspot = typeof hotspots.$inferSelect;
export type InsertHotspot = z.infer<typeof insertHotspotSchema>;

export type BillingRecord = typeof billingRecords.$inferSelect;
export type InsertBillingRecord = z.infer<typeof insertBillingRecordSchema>;

// FreeRADIUS Types
export type Radcheck = typeof radcheck.$inferSelect;
export const insertRadcheckSchema = createInsertSchema(radcheck);
export type InsertRadcheck = z.infer<typeof insertRadcheckSchema>;

export type Radreply = typeof radreply.$inferSelect;
export const insertRadreplySchema = createInsertSchema(radreply);
export type InsertRadreply = z.infer<typeof insertRadreplySchema>;

export type Radgroupcheck = typeof radgroupcheck.$inferSelect;
export const insertRadgroupcheckSchema = createInsertSchema(radgroupcheck);
export type InsertRadgroupcheck = z.infer<typeof insertRadgroupcheckSchema>;

export type Radgroupreply = typeof radgroupreply.$inferSelect;
export const insertRadgroupreplySchema = createInsertSchema(radgroupreply);
export type InsertRadgroupreply = z.infer<typeof insertRadgroupreplySchema>;

export type Radusergroup = typeof radusergroup.$inferSelect;
export const insertRadusergroupSchema = createInsertSchema(radusergroup);
export type InsertRadusergroup = z.infer<typeof insertRadusergroupSchema>;

export type Radacct = typeof radacct.$inferSelect;
export const insertRadacctSchema = createInsertSchema(radacct);
export type InsertRadacct = z.infer<typeof insertRadacctSchema>;

export type Radpostauth = typeof radpostauth.$inferSelect;
export const insertRadpostauthSchema = createInsertSchema(radpostauth);
export type InsertRadpostauth = z.infer<typeof insertRadpostauthSchema>;

export type Nas = typeof nas.$inferSelect;
export const insertNasSchema = createInsertSchema(nas);
export type InsertNas = z.infer<typeof insertNasSchema>;

// Subscription and Organization Types
export type SubscriptionPlan = typeof subscriptionPlans.$inferSelect;
export const insertSubscriptionPlanSchema = createInsertSchema(subscriptionPlans);
export type InsertSubscriptionPlan = z.infer<typeof insertSubscriptionPlanSchema>;

export type Organization = typeof organizations.$inferSelect;
export const insertOrganizationSchema = createInsertSchema(organizations);
export type InsertOrganization = z.infer<typeof insertOrganizationSchema>;

export type TenantSubscription = typeof tenantSubscriptions.$inferSelect;
export const insertTenantSubscriptionSchema = createInsertSchema(tenantSubscriptions);
export type InsertTenantSubscription = z.infer<typeof insertTenantSubscriptionSchema>;