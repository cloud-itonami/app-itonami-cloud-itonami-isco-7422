import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7422 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objInstallationSite = defineObject({
  apiName: "InstallationSite",
  displayName: "Installation Site",
  pluralDisplayName: "Installation Sites",
  description: "A physical location where ICT hardware is installed or serviced, tracked as a governed operating record.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    address: str(),
    siteType: str(),
    heightAccessRequired: bool(),
    electricalHazardLevel: int(),
    lastInspection: ts(),
    crewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstallerCrew = defineObject({
  apiName: "InstallerCrew",
  displayName: "Installer Crew",
  pluralDisplayName: "Installer Crews",
  description: "A team of ICT installers and servicers registered under the governor-gated actor system.",
  primaryKeyPropertyApiName: "crewId",
  titlePropertyApiName: "crewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewId: str(),
    crewName: str(),
    memberCount: int(),
    certificationLevel: str(),
    activeStatus: bool(),
    registrationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A coordinated supply order for hardware, cabling, or consumables needed at an installation site.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    orderStatus: str(),
    itemDescription: str(),
    quantity: int(),
    estimatedDelivery: ts(),
    totalCost: dbl(),
    scheduleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceSchedule = defineObject({
  apiName: "ServiceSchedule",
  displayName: "Service Schedule",
  pluralDisplayName: "Service Schedules",
  description: "A time-bound scheduling record linking a crew to an installation site for a specific service window.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    priority: int(),
    isRecurring: bool(),
    governorApproval: bool(),
    siteId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAuditRecord = defineObject({
  apiName: "SafetyAuditRecord",
  displayName: "Safety Audit Record",
  pluralDisplayName: "Safety Audit Records",
  description: "An immutable audit-ledger entry recording a safety inspection or compliance check at a site.",
  primaryKeyPropertyApiName: "auditId",
  titlePropertyApiName: "auditId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditId: str(),
    auditType: str(),
    findings: str(),
    complianceScore: dbl(),
    auditTimestamp: ts(),
    requiresFollowUp: bool(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A record of a governor-gated decision made by the ICTInstallGovernor actor, including escalation outcomes.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    rationale: str(),
    decisionTimestamp: ts(),
    isEscalated: bool(),
    actorNodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasSchedule = defineLink({
  apiName: "siteHasSchedule",
  one: {
    object: objInstallationSite,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceSchedule,
    metadata: {
      apiName: "schedules",
      displayName: "schedules",
      pluralDisplayName: "schedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkCrewAssignedToSite = defineLink({
  apiName: "crewAssignedToSite",
  one: {
    object: objInstallerCrew,
    metadata: {
      apiName: "crew",
      displayName: "crew",
      pluralDisplayName: "crew",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstallationSite,
    metadata: {
      apiName: "assignedSites",
      displayName: "assignedSites",
      pluralDisplayName: "assignedSites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewId",
});

export const linkScheduleRequiresSupply = defineLink({
  apiName: "scheduleRequiresSupply",
  one: {
    object: objServiceSchedule,
    metadata: {
      apiName: "schedule",
      displayName: "schedule",
      pluralDisplayName: "schedule",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkSiteHasAudit = defineLink({
  apiName: "siteHasAudit",
  one: {
    object: objInstallationSite,
    metadata: {
      apiName: "siteViaSiteHasAudit",
      displayName: "siteViaSiteHasAudit",
      pluralDisplayName: "siteViaSiteHasAudit",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyAuditRecord,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkDecisionGovernsSchedule = defineLink({
  apiName: "decisionGovernsSchedule",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceSchedule,
    metadata: {
      apiName: "governedSchedules",
      displayName: "governedSchedules",
      pluralDisplayName: "governedSchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionRegisterInstallationSite = defineCreateObjectAction({
  objectType: objInstallationSite,
  apiName: "register-installation-site",
  displayName: "Register Installation Site",
  description: "Create a new installation site record with initial safety classification and governor review.",
  status: "active",
  parameterConfiguration: {
    siteId: reqStr(),
    siteName: reqStr(),
    address: reqStr(),
    siteType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveServiceSchedule = defineCreateObjectAction({
  objectType: objServiceSchedule,
  apiName: "approve-service-schedule",
  displayName: "Approve Service Schedule",
  description: "Submit a service schedule for governor approval; triggers the :govern -> :decide pipeline.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    priority: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "dispatch-supply-order",
  displayName: "Dispatch Supply Order",
  description: "Mark a supply order as dispatched and link it to the active service schedule.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    orderStatus: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSafetyAudit = defineCreateObjectAction({
  objectType: objSafetyAuditRecord,
  apiName: "record-safety-audit",
  displayName: "Record Safety Audit",
  description: "Log a new safety audit finding against an installation site with compliance scoring.",
  status: "active",
  parameterConfiguration: {
    auditId: reqStr(),
    auditType: reqStr(),
    findings: reqStr(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Escalate a pending governor decision to human-in-the-loop review per ADR-2607121000.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
