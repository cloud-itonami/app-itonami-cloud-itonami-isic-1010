import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagColdChainBreach {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    associatedLotId: {
      displayName: 'AssociatedLotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coldChainId: {
      displayName: 'ColdChainId';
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
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isBreachDetected: {
      displayName: 'IsBreachDetected';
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
    storageZone: {
      displayName: 'StorageZone';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    temperatureCelsius: {
      displayName: 'TemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Marks a cold chain segment as having a temperature excursion and triggers governor review.
   */
  export interface Params {
    readonly associatedLotId: ActionParam.PrimitiveType<'string'>;

    readonly coldChainId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBreachDetected?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly storageZone?: ActionParam.PrimitiveType<'string'> | null;

    readonly temperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a cold chain segment as having a temperature excursion and triggers governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagColdChainBreach.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagColdChainBreach.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a cold chain segment as having a temperature excursion and triggers governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} associatedLotId
 * @param {ActionParam.PrimitiveType<"string">} coldChainId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} durationMinutes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBreachDetected]
 * @param {ActionParam.PrimitiveType<"string">} [lotId]
 * @param {ActionParam.PrimitiveType<"string">} [storageZone]
 * @param {ActionParam.PrimitiveType<"double">} temperatureCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagColdChainBreach extends ActionDefinition<flagColdChainBreach.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagColdChainBreach';
    description: 'Marks a cold chain segment as having a temperature excursion and triggers governor review.';
    displayName: 'Flag Cold Chain Breach';
    modifiedEntities: {
      ColdChainRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagColdChainBreach.ParamsDefinition;
    rid: 'ri.action.flag-cold-chain-breach';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-cold-chain-breach';

    signatures: flagColdChainBreach.Signatures;
  };
  apiName: 'flagColdChainBreach';
  type: 'action';
  unsanitizedApiName: 'flag-cold-chain-breach';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagColdChainBreach: flagColdChainBreach = {
  apiName: 'flagColdChainBreach',
  type: 'action',
  unsanitizedApiName: 'flag-cold-chain-breach',
  osdkMetadata: $osdkMetadata,
};
