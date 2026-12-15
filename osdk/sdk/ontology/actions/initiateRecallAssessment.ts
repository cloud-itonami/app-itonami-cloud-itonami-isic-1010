import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateRecallAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRecallRecommended: {
      displayName: 'IsRecallRecommended';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lotId: {
      displayName: 'LotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recallScope: {
      displayName: 'RecallScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    targetLotId: {
      displayName: 'TargetLotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Opens a recall evaluation for a processing lot based on contamination risk or safety incident triggers.
   */
  export interface Params {
    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly assessmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRecallRecommended?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recallScope: ActionParam.PrimitiveType<'string'>;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly targetLotId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a recall evaluation for a processing lot based on contamination risk or safety incident triggers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateRecallAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateRecallAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a recall evaluation for a processing lot based on contamination risk or safety incident triggers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRecallRecommended]
 * @param {ActionParam.PrimitiveType<"string">} [lotId]
 * @param {ActionParam.PrimitiveType<"string">} recallScope
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"string">} targetLotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateRecallAssessment extends ActionDefinition<initiateRecallAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateRecallAssessment';
    description: 'Opens a recall evaluation for a processing lot based on contamination risk or safety incident triggers.';
    displayName: 'Initiate Recall Assessment';
    modifiedEntities: {
      RecallAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateRecallAssessment.ParamsDefinition;
    rid: 'ri.action.initiate-recall-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-recall-assessment';

    signatures: initiateRecallAssessment.Signatures;
  };
  apiName: 'initiateRecallAssessment';
  type: 'action';
  unsanitizedApiName: 'initiate-recall-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateRecallAssessment: initiateRecallAssessment = {
  apiName: 'initiateRecallAssessment',
  type: 'action',
  unsanitizedApiName: 'initiate-recall-assessment',
  osdkMetadata: $osdkMetadata,
};
