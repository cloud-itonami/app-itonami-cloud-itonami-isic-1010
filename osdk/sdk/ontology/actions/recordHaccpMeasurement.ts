import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHaccpMeasurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkpointId: {
      displayName: 'CheckpointId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    criticalLimitMax: {
      displayName: 'CriticalLimitMax';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    criticalLimitMin: {
      displayName: 'CriticalLimitMin';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isWithinRange: {
      displayName: 'IsWithinRange';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastMeasuredValue: {
      displayName: 'LastMeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    lastMeasurementTimestamp: {
      displayName: 'LastMeasurementTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lotId: {
      displayName: 'LotId';
      multiplicity: false;
      nullable: true;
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
   * Logs a sensor reading at a critical control point and evaluates whether the value is within critical limits.
   */
  export interface Params {
    readonly checkpointId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly criticalLimitMax: ActionParam.PrimitiveType<'double'>;

    readonly criticalLimitMin: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWithinRange?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastMeasuredValue: ActionParam.PrimitiveType<'double'>;

    readonly lastMeasurementTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a sensor reading at a critical control point and evaluates whether the value is within critical limits.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHaccpMeasurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHaccpMeasurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a sensor reading at a critical control point and evaluates whether the value is within critical limits.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkpointId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} criticalLimitMax
 * @param {ActionParam.PrimitiveType<"double">} criticalLimitMin
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWithinRange]
 * @param {ActionParam.PrimitiveType<"double">} lastMeasuredValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMeasurementTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [lotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordHaccpMeasurement extends ActionDefinition<recordHaccpMeasurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHaccpMeasurement';
    description: 'Logs a sensor reading at a critical control point and evaluates whether the value is within critical limits.';
    displayName: 'Record HACCP Measurement';
    modifiedEntities: {
      HaccpCheckpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHaccpMeasurement.ParamsDefinition;
    rid: 'ri.action.record-haccp-measurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-haccp-measurement';

    signatures: recordHaccpMeasurement.Signatures;
  };
  apiName: 'recordHaccpMeasurement';
  type: 'action';
  unsanitizedApiName: 'record-haccp-measurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHaccpMeasurement: recordHaccpMeasurement = {
  apiName: 'recordHaccpMeasurement',
  type: 'action',
  unsanitizedApiName: 'record-haccp-measurement',
  osdkMetadata: $osdkMetadata,
};
