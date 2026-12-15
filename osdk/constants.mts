export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9313" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-931-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.constructionlabourpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9313" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-9313 Construction Labour Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent construction labour practice managing material handling, site preparation, and robot-assisted debris clearing under governor-gated actor control." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/construction-labour-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SiteRecord": "entityId",
  "MaterialStaging": "entityId",
  "DebrisClearanceTask": "entityId",
  "GovernorDecision": "entityId",
  "LabourAdvisor": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "stage-materials": {
    "objectType": "MaterialStaging",
    "primaryKey": "entityId"
  },
  "assign-debris-task": {
    "objectType": "DebrisClearanceTask",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "log-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "generate-advice": {
    "objectType": "LabourAdvisor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
