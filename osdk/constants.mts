export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7422" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-742-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ictinstallationservicecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7422" as const;
export const ONTOLOGY_DISPLAY_NAME = "ICT Installation Service Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7422 ICT installation and servicing site scheduling, supply coordination, and governor-gated operating records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ict-installation-service-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InstallationSite": "siteId",
  "InstallerCrew": "crewId",
  "SupplyOrder": "orderId",
  "ServiceSchedule": "scheduleId",
  "SafetyAuditRecord": "auditId",
  "GovernorDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "register-installation-site": {
    "objectType": "InstallationSite",
    "primaryKey": "siteId"
  },
  "approve-service-schedule": {
    "objectType": "ServiceSchedule",
    "primaryKey": "scheduleId"
  },
  "dispatch-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "record-safety-audit": {
    "objectType": "SafetyAuditRecord",
    "primaryKey": "auditId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
