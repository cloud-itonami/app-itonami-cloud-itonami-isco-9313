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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9313 under ADR-2608130100 and ADR-0093.",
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

export const objSiteRecord = defineObject({
  apiName: "SiteRecord",
  displayName: "Site Record",
  pluralDisplayName: "Site Records",
  description: "A physical construction site managed by the practice, containing debris, staged materials, and safety zones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCode: str(),
    location: str(),
    activeStatus: bool(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialStaging = defineObject({
  apiName: "MaterialStaging",
  displayName: "Material Staging",
  pluralDisplayName: "Material Stagings",
  description: "A batch of construction materials staged at a site for handling by the robot or workers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialType: str(),
    quantity: int(),
    weightKg: dbl(),
    stagedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDebrisClearanceTask = defineObject({
  apiName: "DebrisClearanceTask",
  displayName: "Debris Clearance Task",
  pluralDisplayName: "Debris Clearance Tasks",
  description: "A task assigned to the material-handling robot or human worker to clear debris from a site zone.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskZone: str(),
    priority: int(),
    assignedTo: str(),
    completedAt: ts(),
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
  description: "A decision record produced by the ConstructionLabourGovernor during the :govern phase of the actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    hardInvariant: bool(),
    decidedAt: ts(),
    rationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLabourAdvisor = defineObject({
  apiName: "LabourAdvisor",
  displayName: "Labour Advisor",
  pluralDisplayName: "Labour Advisors",
  description: "An advisory record from the Labour Advisor component during the :advise phase, providing recommendations before governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adviceCategory: str(),
    recommendation: str(),
    riskScore: dbl(),
    advisedAt: ts(),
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
  description: "An immutable entry in the audit ledger recording state transitions in the actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelinePhase: str(),
    actorId: str(),
    recordedAt: ts(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteContainsStaging = defineLink({
  apiName: "siteContainsStaging",
  one: {
    object: objSiteRecord,
    metadata: {
      apiName: "stagingBatches",
      displayName: "stagingBatches",
      pluralDisplayName: "stagingBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialStaging,
    metadata: {
      apiName: "parentSite",
      displayName: "parentSite",
      pluralDisplayName: "parentSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteHasClearanceTask = defineLink({
  apiName: "siteHasClearanceTask",
  one: {
    object: objSiteRecord,
    metadata: {
      apiName: "clearanceTasks",
      displayName: "clearanceTasks",
      pluralDisplayName: "clearanceTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDebrisClearanceTask,
    metadata: {
      apiName: "parentSite",
      displayName: "parentSite",
      pluralDisplayName: "parentSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorRecommendsGovernor = defineLink({
  apiName: "advisorRecommendsGovernor",
  one: {
    object: objLabourAdvisor,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "sourceAdvice",
      displayName: "sourceAdvice",
      pluralDisplayName: "sourceAdvice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionAudited = defineLink({
  apiName: "governorDecisionAudited",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governedDecision",
      displayName: "governedDecision",
      pluralDisplayName: "governedDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClearanceTaskStagedFrom = defineLink({
  apiName: "clearanceTaskStagedFrom",
  one: {
    object: objDebrisClearanceTask,
    metadata: {
      apiName: "sourceStaging",
      displayName: "sourceStaging",
      pluralDisplayName: "sourceStaging",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialStaging,
    metadata: {
      apiName: "relatedTasks",
      displayName: "relatedTasks",
      pluralDisplayName: "relatedTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionStageMaterials = defineCreateObjectAction({
  objectType: objMaterialStaging,
  apiName: "stage-materials",
  displayName: "Stage Materials",
  description: "Stage a new batch of construction materials at a site for robot or worker handling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialType: reqStr(),
    quantity: reqInt(),
    weightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignDebrisTask = defineCreateObjectAction({
  objectType: objDebrisClearanceTask,
  apiName: "assign-debris-task",
  displayName: "Assign Debris Task",
  description: "Assign a debris clearance task to a robot or human worker within a site zone.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskZone: reqStr(),
    priority: reqInt(),
    assignedTo: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Log a governor decision during the :govern phase of the actor pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    hardInvariant: reqBool(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "log-audit-entry",
  displayName: "Log Audit Entry",
  description: "Append an immutable entry to the audit ledger for a pipeline state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelinePhase: reqStr(),
    actorId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAdvice = defineCreateObjectAction({
  objectType: objLabourAdvisor,
  apiName: "generate-advice",
  displayName: "Generate Labour Advice",
  description: "Produce an advisory record from the Labour Advisor during the :advise phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adviceCategory: reqStr(),
    recommendation: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
