export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-qat" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.qatmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Qat" as const;
export const ONTOLOGY_DISPLAY_NAME = "Qatari Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Qatar's public-sector market-entry and procurement compliance pipeline, covering statutory citations, commercial registrations, governor checks, and audit-ledger decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/qat-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatutoryCitation": "entityId",
  "CommercialRegistration": "entityId",
  "GovernorCheck": "entityId",
  "MarketEntryApplication": "entityId",
  "AuditLedgerEntry": "entityId",
  "ProcurementRegulation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-market-entry-application": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "run-governor-check": {
    "objectType": "GovernorCheck",
    "primaryKey": "entityId"
  },
  "commit-application-decision": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "hold-application-for-approval": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "verify-statutory-citation": {
    "objectType": "StatutoryCitation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
