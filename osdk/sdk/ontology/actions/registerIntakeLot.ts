import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerIntakeLot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    animalType: {
      displayName: 'AnimalType';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isRecallEligible: {
      displayName: 'IsRecallEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lotId: {
      displayName: 'LotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originFacilityId: {
      displayName: 'OriginFacilityId';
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
    weightKg: {
      displayName: 'WeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Registers a new raw material lot at intake with origin, weight, and species metadata, initiating traceability.
   */
  export interface Params {
    readonly animalType?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isRecallEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lotId: ActionParam.PrimitiveType<'string'>;

    readonly originFacilityId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightKg: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new raw material lot at intake with origin, weight, and species metadata, initiating traceability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerIntakeLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerIntakeLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new raw material lot at intake with origin, weight, and species metadata, initiating traceability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [animalType]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isRecallEligible]
 * @param {ActionParam.PrimitiveType<"string">} lotId
 * @param {ActionParam.PrimitiveType<"string">} originFacilityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} weightKg
 */
export interface registerIntakeLot extends ActionDefinition<registerIntakeLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerIntakeLot';
    description: 'Registers a new raw material lot at intake with origin, weight, and species metadata, initiating traceability.';
    displayName: 'Register Intake Lot';
    modifiedEntities: {
      ProcessingLot: {
        created: true;
        modified: false;
      };
    };
    parameters: registerIntakeLot.ParamsDefinition;
    rid: 'ri.action.register-intake-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-intake-lot';

    signatures: registerIntakeLot.Signatures;
  };
  apiName: 'registerIntakeLot';
  type: 'action';
  unsanitizedApiName: 'register-intake-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerIntakeLot: registerIntakeLot = {
  apiName: 'registerIntakeLot',
  type: 'action',
  unsanitizedApiName: 'register-intake-lot',
  osdkMetadata: $osdkMetadata,
};
