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

export namespace RecallAssessment {
  export type PropertyKeys =
    | 'assessmentId'
    | 'assessmentTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRecallRecommended'
    | 'lotId'
    | 'recallScope'
    | 'riskScore'
    | 'targetLotId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evaluatedLot: $SingleLinkAccessor<ProcessingLot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentId'
     */
    readonly assessmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AssessmentTimestamp'
     */
    readonly assessmentTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsRecallRecommended'
     */
    readonly isRecallRecommended: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotId'
     */
    readonly lotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecallScope'
     */
    readonly recallScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskScore'
     */
    readonly riskScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetLotId'
     */
    readonly targetLotId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RecallAssessment, RecallAssessment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RecallAssessment.Props = keyof RecallAssessment.Props,
  > = $Osdk.Instance<RecallAssessment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RecallAssessment.Props = keyof RecallAssessment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RecallAssessment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RecallAssessment';
  primaryKeyApiName: 'assessmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RecallAssessment.ObjectSet;
    props: RecallAssessment.Props;
    linksType: RecallAssessment.Links;
    strictProps: RecallAssessment.StrictProps;
    requiredProps: 'assessmentId';
    apiName: 'RecallAssessment';
    description: 'An evaluation record determining whether a processing lot requires a product recall and the scope of that recall.';
    displayName: 'Recall Assessment';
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
      evaluatedLot: $ObjectMetadata.Link<ProcessingLot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assessmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentId'
       */
      assessmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssessmentTimestamp'
       */
      assessmentTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsRecallRecommended'
       */
      isRecallRecommended: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotId'
       */
      lotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecallScope'
       */
      recallScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskScore'
       */
      riskScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetLotId'
       */
      targetLotId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RecallAssessment';
    status: 'ACTIVE';
    titleProperty: 'assessmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const RecallAssessment = {
  type: 'object',
  apiName: 'RecallAssessment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assessmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RecallAssessment',
  },
} satisfies RecallAssessment & { internalDoNotUseMetadata: { rid: string } } as RecallAssessment;
