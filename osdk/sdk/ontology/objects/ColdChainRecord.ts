import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcessingLot } from './ProcessingLot.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ColdChainRecord {
  export type PropertyKeys =
    | 'associatedLotId'
    | 'coldChainId'
    | 'createdAt'
    | 'durationMinutes'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isBreachDetected'
    | 'lotId'
    | 'storageZone'
    | 'temperatureCelsius'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly trackedLot: $SingleLinkAccessor<ProcessingLot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssociatedLotId'
     */
    readonly associatedLotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ColdChainId'
     */
    readonly coldChainId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurationMinutes'
     */
    readonly durationMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsBreachDetected'
     */
    readonly isBreachDetected: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotId'
     */
    readonly lotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StorageZone'
     */
    readonly storageZone: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TemperatureCelsius'
     */
    readonly temperatureCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ColdChainRecord, ColdChainRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ColdChainRecord.Props = keyof ColdChainRecord.Props,
  > = $Osdk.Instance<ColdChainRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ColdChainRecord.Props = keyof ColdChainRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ColdChainRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ColdChainRecord';
  primaryKeyApiName: 'coldChainId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ColdChainRecord.ObjectSet;
    props: ColdChainRecord.Props;
    linksType: ColdChainRecord.Links;
    strictProps: ColdChainRecord.StrictProps;
    requiredProps: 'coldChainId';
    apiName: 'ColdChainRecord';
    description: 'Temperature and time-at-temperature telemetry for a shipment or storage segment in the cold chain.';
    displayName: 'Cold Chain Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      trackedLot: $ObjectMetadata.Link<ProcessingLot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'coldChainId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssociatedLotId'
       */
      associatedLotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ColdChainId'
       */
      coldChainId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationMinutes'
       */
      durationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsBreachDetected'
       */
      isBreachDetected: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotId'
       */
      lotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StorageZone'
       */
      storageZone: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TemperatureCelsius'
       */
      temperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ColdChainRecord';
    status: 'ACTIVE';
    titleProperty: 'coldChainId';
    type: 'object';
    visibility: undefined;
  };
}

export const ColdChainRecord = {
  type: 'object',
  apiName: 'ColdChainRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'coldChainId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ColdChainRecord',
  },
} satisfies ColdChainRecord & { internalDoNotUseMetadata: { rid: string } } as ColdChainRecord;
