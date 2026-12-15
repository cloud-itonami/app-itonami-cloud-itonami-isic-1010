import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcessingLot } from './ProcessingLot.js';
import type { GovernorApproval } from './GovernorApproval.js';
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

export namespace HaccpCheckpoint {
  export type PropertyKeys =
    | 'checkpointId'
    | 'createdAt'
    | 'criticalLimitMax'
    | 'criticalLimitMin'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isWithinRange'
    | 'lastMeasuredValue'
    | 'lastMeasurementTimestamp'
    | 'lotId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly approvals: GovernorApproval.ObjectSet;
    readonly parentLot: $SingleLinkAccessor<ProcessingLot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckpointId'
     */
    readonly checkpointId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CriticalLimitMax'
     */
    readonly criticalLimitMax: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CriticalLimitMin'
     */
    readonly criticalLimitMin: $PropType['double'] | undefined;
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
     *   display name: 'IsWithinRange'
     */
    readonly isWithinRange: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMeasuredValue'
     */
    readonly lastMeasuredValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMeasurementTimestamp'
     */
    readonly lastMeasurementTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotId'
     */
    readonly lotId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HaccpCheckpoint, HaccpCheckpoint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HaccpCheckpoint.Props = keyof HaccpCheckpoint.Props,
  > = $Osdk.Instance<HaccpCheckpoint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HaccpCheckpoint.Props = keyof HaccpCheckpoint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HaccpCheckpoint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HaccpCheckpoint';
  primaryKeyApiName: 'checkpointId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HaccpCheckpoint.ObjectSet;
    props: HaccpCheckpoint.Props;
    linksType: HaccpCheckpoint.Links;
    strictProps: HaccpCheckpoint.StrictProps;
    requiredProps: 'checkpointId';
    apiName: 'HaccpCheckpoint';
    description: 'A critical control point record within the Hazard Analysis and Critical Control Points system for a processing line.';
    displayName: 'HACCP Checkpoint';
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
      approvals: $ObjectMetadata.Link<GovernorApproval, true>;
      parentLot: $ObjectMetadata.Link<ProcessingLot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'checkpointId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckpointId'
       */
      checkpointId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CriticalLimitMax'
       */
      criticalLimitMax: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CriticalLimitMin'
       */
      criticalLimitMin: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsWithinRange'
       */
      isWithinRange: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMeasuredValue'
       */
      lastMeasuredValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMeasurementTimestamp'
       */
      lastMeasurementTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotId'
       */
      lotId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.HaccpCheckpoint';
    status: 'ACTIVE';
    titleProperty: 'checkpointId';
    type: 'object';
    visibility: undefined;
  };
}

export const HaccpCheckpoint = {
  type: 'object',
  apiName: 'HaccpCheckpoint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'checkpointId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HaccpCheckpoint',
  },
} satisfies HaccpCheckpoint & { internalDoNotUseMetadata: { rid: string } } as HaccpCheckpoint;
