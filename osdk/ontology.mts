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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-qat under ADR-2608130100 and ADR-0093.",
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

export const objStatutoryCitation = defineObject({
  apiName: "StatutoryCitation",
  displayName: "Statutory Citation",
  pluralDisplayName: "Statutory Citations",
  description: "A verified legal instrument (law, regulation, or decree) cited as the basis for a compliance determination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lawNumber: str(),
    issuingAuthority: str(),
    verificationSource: str(),
    isVerified: bool(),
    enactmentDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommercialRegistration = defineObject({
  apiName: "CommercialRegistration",
  displayName: "Commercial Registration Record",
  pluralDisplayName: "Commercial Registration Records",
  description: "A Qatar Commercial Registration (CR) entry filed with MOCI/GTA under the Commercial Companies Law.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crNumber: str(),
    entityNameArabic: str(),
    entityNameEnglish: str(),
    registrationDate: ts(),
    isQaResident: bool(),
    taxStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheck = defineObject({
  apiName: "GovernorCheck",
  displayName: "Governor Compliance Check",
  pluralDisplayName: "Governor Compliance Checks",
  description: "A single check within the Market-Entry Compliance Governor pipeline; hard violations cannot be overridden.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    priorityOrder: int(),
    isHardViolation: bool(),
    resultStatus: str(),
    evaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryApplication = defineObject({
  apiName: "MarketEntryApplication",
  displayName: "Market-Entry Application",
  pluralDisplayName: "Market-Entry Applications",
  description: "An applicant's submission to enter Qatar's public-sector procurement market via the Monaqasat portal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantCrNumber: str(),
    submissionDate: ts(),
    currentPhase: str(),
    evidenceChecklistComplete: bool(),
    llmAdvisorConfidence: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only record of a governance decision or state transition in the compliance pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicationId: str(),
    actionTaken: str(),
    decidedBy: str(),
    decisionTimestamp: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegulation = defineObject({
  apiName: "ProcurementRegulation",
  displayName: "Procurement Regulation",
  pluralDisplayName: "Procurement Regulations",
  description: "A regulation governing tenders and auctions under Qatar's unified e-tendering platform (Monaqasat).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regulationName: str(),
    regulationNumber: str(),
    effectiveDate: ts(),
    scopeDescription: str(),
    isAmended: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCitesStatutoryBasis = defineLink({
  apiName: "citesStatutoryBasis",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "citedApplications",
      displayName: "citedApplications",
      pluralDisplayName: "citedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryCitation,
    metadata: {
      apiName: "citedStatutoryBases",
      displayName: "citedStatutoryBases",
      pluralDisplayName: "citedStatutoryBases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRequiresCommercialRegistration = defineLink({
  apiName: "requiresCommercialRegistration",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommercialRegistration,
    metadata: {
      apiName: "requiredRegistration",
      displayName: "requiredRegistration",
      pluralDisplayName: "requiredRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutesGovernorCheck = defineLink({
  apiName: "executesGovernorCheck",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "applicationsViaExecutesGovernorCheck",
      displayName: "applicationsViaExecutesGovernorCheck",
      pluralDisplayName: "applicationsViaExecutesGovernorCheck",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheck,
    metadata: {
      apiName: "executedChecks",
      displayName: "executedChecks",
      pluralDisplayName: "executedChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordsAuditEntry = defineLink({
  apiName: "recordsAuditEntry",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "applicationsViaRecordsAuditEntry",
      displayName: "applicationsViaRecordsAuditEntry",
      pluralDisplayName: "applicationsViaRecordsAuditEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByRegulation = defineLink({
  apiName: "governedByRegulation",
  one: {
    object: objProcurementRegulation,
    metadata: {
      apiName: "governingRegulations",
      displayName: "governingRegulations",
      pluralDisplayName: "governingRegulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryCitation,
    metadata: {
      apiName: "governedCitations",
      displayName: "governedCitations",
      pluralDisplayName: "governedCitations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitMarketEntryApplication = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "submit-market-entry-application",
  displayName: "Submit Market-Entry Application",
  description: "Creates a new market-entry application and transitions it to the 'intake' phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantCrNumber: reqStr(),
    submissionDate: reqTs(),
    currentPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunGovernorCheck = defineCreateObjectAction({
  objectType: objGovernorCheck,
  apiName: "run-governor-check",
  displayName: "Run Governor Compliance Check",
  description: "Evaluates a single governor check against the current application state and records the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    priorityOrder: reqInt(),
    isHardViolation: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitApplicationDecision = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "commit-application-decision",
  displayName: "Commit Application Decision",
  description: "Appends an immutable 'commit' entry to the audit ledger when all governor checks pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationId: reqStr(),
    actionTaken: reqStr(),
    decidedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldApplicationForApproval = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "hold-application-for-approval",
  displayName: "Hold Application for Approval",
  description: "Appends a 'hold' entry to the audit ledger when a non-hard violation requires human review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationId: reqStr(),
    actionTaken: reqStr(),
    decidedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStatutoryCitation = defineCreateObjectAction({
  objectType: objStatutoryCitation,
  apiName: "verify-statutory-citation",
  displayName: "Verify Statutory Citation",
  description: "Marks a statutory citation as independently verified against its official source portal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lawNumber: reqStr(),
    issuingAuthority: reqStr(),
    verificationSource: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
