export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1010" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-101-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.meatprocessinggovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1010" as const;
export const ONTOLOGY_DISPLAY_NAME = "Meat Processing Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 1010 meat processing operations covering lot traceability, HACCP inspection, cold-chain monitoring, and governor-gated action approval." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/meat-processing-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcessingLot": "lotId",
  "HaccpCheckpoint": "checkpointId",
  "ColdChainRecord": "coldChainId",
  "GovernorApproval": "approvalId",
  "RobotWorkOrder": "workOrderId",
  "RecallAssessment": "assessmentId"
} as const;
export const ACTION_BINDINGS = {
  "register-intake-lot": {
    "objectType": "ProcessingLot",
    "primaryKey": "lotId"
  },
  "record-haccp-measurement": {
    "objectType": "HaccpCheckpoint",
    "primaryKey": "checkpointId"
  },
  "flag-cold-chain-breach": {
    "objectType": "ColdChainRecord",
    "primaryKey": "coldChainId"
  },
  "submit-governor-approval": {
    "objectType": "GovernorApproval",
    "primaryKey": "approvalId"
  },
  "dispatch-robot-work-order": {
    "objectType": "RobotWorkOrder",
    "primaryKey": "workOrderId"
  },
  "initiate-recall-assessment": {
    "objectType": "RecallAssessment",
    "primaryKey": "assessmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
