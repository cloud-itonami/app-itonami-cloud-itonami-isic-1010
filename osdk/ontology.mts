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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1010 under ADR-2608130100 and ADR-0093.",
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

export const objProcessingLot = defineObject({
  apiName: "ProcessingLot",
  displayName: "Processing Lot",
  pluralDisplayName: "Processing Lots",
  description: "A batch of meat material tracked from raw intake through processing to final packaging, carrying full traceability metadata.",
  primaryKeyPropertyApiName: "lotId",
  titlePropertyApiName: "lotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lotId: str(),
    originFacilityId: str(),
    intakeTimestamp: ts(),
    weightKg: dbl(),
    animalType: str(),
    isRecallEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHaccpCheckpoint = defineObject({
  apiName: "HaccpCheckpoint",
  displayName: "HACCP Checkpoint",
  pluralDisplayName: "HACCP Checkpoints",
  description: "A critical control point record within the Hazard Analysis and Critical Control Points system for a processing line.",
  primaryKeyPropertyApiName: "checkpointId",
  titlePropertyApiName: "checkpointId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkpointId: str(),
    criticalLimitMin: dbl(),
    criticalLimitMax: dbl(),
    lastMeasuredValue: dbl(),
    isWithinRange: bool(),
    lastMeasurementTimestamp: ts(),
    lotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objColdChainRecord = defineObject({
  apiName: "ColdChainRecord",
  displayName: "Cold Chain Record",
  pluralDisplayName: "Cold Chain Records",
  description: "Temperature and time-at-temperature telemetry for a shipment or storage segment in the cold chain.",
  primaryKeyPropertyApiName: "coldChainId",
  titlePropertyApiName: "coldChainId",
  implementsInterfaces: interfaceMapping,
  properties: {
    coldChainId: str(),
    associatedLotId: str(),
    temperatureCelsius: dbl(),
    durationMinutes: int(),
    storageZone: str(),
    isBreachDetected: bool(),
    lotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorApproval = defineObject({
  apiName: "GovernorApproval",
  displayName: "Governor Approval",
  pluralDisplayName: "Governor Approvals",
  description: "An approval or rejection record issued by the independent meat-processing governor for a proposed action.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    actionType: str(),
    decision: str(),
    rationale: str(),
    decisionTimestamp: ts(),
    isAuditLedgerEntry: bool(),
    checkpointId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotWorkOrder = defineObject({
  apiName: "RobotWorkOrder",
  displayName: "Robot Work Order",
  pluralDisplayName: "Robot Work Orders",
  description: "A dispatched work order for a robotic agent to execute physical processing tasks under governor supervision.",
  primaryKeyPropertyApiName: "workOrderId",
  titlePropertyApiName: "workOrderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    workOrderId: str(),
    robotFleetId: str(),
    taskDescription: str(),
    estimatedDurationMinutes: int(),
    safetyClass: str(),
    isCompleted: bool(),
    approvalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecallAssessment = defineObject({
  apiName: "RecallAssessment",
  displayName: "Recall Assessment",
  pluralDisplayName: "Recall Assessments",
  description: "An evaluation record determining whether a processing lot requires a product recall and the scope of that recall.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    targetLotId: str(),
    riskScore: dbl(),
    recallScope: str(),
    assessmentTimestamp: ts(),
    isRecallRecommended: bool(),
    lotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLotHasCheckpoint = defineLink({
  apiName: "lotHasCheckpoint",
  one: {
    object: objProcessingLot,
    metadata: {
      apiName: "checkpoints",
      displayName: "checkpoints",
      pluralDisplayName: "checkpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHaccpCheckpoint,
    metadata: {
      apiName: "parentLot",
      displayName: "parentLot",
      pluralDisplayName: "parentLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lotId",
});

export const linkLotTrackedByColdChain = defineLink({
  apiName: "lotTrackedByColdChain",
  one: {
    object: objProcessingLot,
    metadata: {
      apiName: "coldChainRecords",
      displayName: "coldChainRecords",
      pluralDisplayName: "coldChainRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColdChainRecord,
    metadata: {
      apiName: "trackedLot",
      displayName: "trackedLot",
      pluralDisplayName: "trackedLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lotId",
});

export const linkCheckpointGatedByApproval = defineLink({
  apiName: "checkpointGatedByApproval",
  one: {
    object: objHaccpCheckpoint,
    metadata: {
      apiName: "approvals",
      displayName: "approvals",
      pluralDisplayName: "approvals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorApproval,
    metadata: {
      apiName: "gatedCheckpoint",
      displayName: "gatedCheckpoint",
      pluralDisplayName: "gatedCheckpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkpointId",
});

export const linkApprovalDispatchesWorkOrder = defineLink({
  apiName: "approvalDispatchesWorkOrder",
  one: {
    object: objGovernorApproval,
    metadata: {
      apiName: "workOrders",
      displayName: "workOrders",
      pluralDisplayName: "workOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotWorkOrder,
    metadata: {
      apiName: "approvingApproval",
      displayName: "approvingApproval",
      pluralDisplayName: "approvingApproval",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "approvalId",
});

export const linkLotEvaluatedByRecall = defineLink({
  apiName: "lotEvaluatedByRecall",
  one: {
    object: objProcessingLot,
    metadata: {
      apiName: "recallAssessments",
      displayName: "recallAssessments",
      pluralDisplayName: "recallAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecallAssessment,
    metadata: {
      apiName: "evaluatedLot",
      displayName: "evaluatedLot",
      pluralDisplayName: "evaluatedLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lotId",
});

export const actionRegisterIntakeLot = defineCreateObjectAction({
  objectType: objProcessingLot,
  apiName: "register-intake-lot",
  displayName: "Register Intake Lot",
  description: "Registers a new raw material lot at intake with origin, weight, and species metadata, initiating traceability.",
  status: "active",
  parameterConfiguration: {
    lotId: reqStr(),
    originFacilityId: reqStr(),
    intakeTimestamp: reqTs(),
    weightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHaccpMeasurement = defineCreateObjectAction({
  objectType: objHaccpCheckpoint,
  apiName: "record-haccp-measurement",
  displayName: "Record HACCP Measurement",
  description: "Logs a sensor reading at a critical control point and evaluates whether the value is within critical limits.",
  status: "active",
  parameterConfiguration: {
    checkpointId: reqStr(),
    criticalLimitMin: reqDbl(),
    criticalLimitMax: reqDbl(),
    lastMeasuredValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagColdChainBreach = defineCreateObjectAction({
  objectType: objColdChainRecord,
  apiName: "flag-cold-chain-breach",
  displayName: "Flag Cold Chain Breach",
  description: "Marks a cold chain segment as having a temperature excursion and triggers governor review.",
  status: "active",
  parameterConfiguration: {
    coldChainId: reqStr(),
    associatedLotId: reqStr(),
    temperatureCelsius: reqDbl(),
    durationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernorApproval = defineCreateObjectAction({
  objectType: objGovernorApproval,
  apiName: "submit-governor-approval",
  displayName: "Submit Governor Approval",
  description: "Submits a proposed action to the independent meat-processing governor for approval or rejection.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    actionType: reqStr(),
    decision: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotWorkOrder = defineCreateObjectAction({
  objectType: objRobotWorkOrder,
  apiName: "dispatch-robot-work-order",
  displayName: "Dispatch Robot Work Order",
  description: "Creates and dispatches a robotic work order to a fleet for physical processing execution under governor supervision.",
  status: "active",
  parameterConfiguration: {
    workOrderId: reqStr(),
    robotFleetId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateRecallAssessment = defineCreateObjectAction({
  objectType: objRecallAssessment,
  apiName: "initiate-recall-assessment",
  displayName: "Initiate Recall Assessment",
  description: "Opens a recall evaluation for a processing lot based on contamination risk or safety incident triggers.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    targetLotId: reqStr(),
    riskScore: reqDbl(),
    recallScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
