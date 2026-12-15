export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7124" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-712-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.insulationcrewsitecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7124" as const;
export const ONTOLOGY_DISPLAY_NAME = "Insulation Crew Site Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for insulation-crew job-site scheduling, supply coordination, and safety compliance under ISCO-08 7124." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/insulation-crew-site-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InsulationCrewMember": "entityId",
  "JobSite": "entityId",
  "SupplyOrder": "entityId",
  "SafetyIncident": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-crew-member": {
    "objectType": "InsulationCrewMember",
    "primaryKey": "entityId"
  },
  "open-job-site": {
    "objectType": "JobSite",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "report-safety-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
