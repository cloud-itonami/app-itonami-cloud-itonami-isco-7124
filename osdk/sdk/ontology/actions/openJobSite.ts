import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openJobSite {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeFrom: {
      displayName: 'ActiveFrom';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hazardLevel: {
      displayName: 'HazardLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    siteName: {
      displayName: 'SiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surfaceAreaSquareMeters: {
      displayName: 'SurfaceAreaSquareMeters';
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
   * Initialize a new job site with surface area, hazard level, and start date.
   */
  export interface Params {
    readonly activeFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardLevel: ActionParam.PrimitiveType<'integer'>;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly surfaceAreaSquareMeters: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initialize a new job site with surface area, hazard level, and start date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openJobSite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openJobSite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initialize a new job site with surface area, hazard level, and start date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activeFrom]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} hazardLevel
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"double">} surfaceAreaSquareMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openJobSite extends ActionDefinition<openJobSite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openJobSite';
    description: 'Initialize a new job site with surface area, hazard level, and start date.';
    displayName: 'Open Job Site';
    modifiedEntities: {
      JobSite: {
        created: true;
        modified: false;
      };
    };
    parameters: openJobSite.ParamsDefinition;
    rid: 'ri.action.open-job-site';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-job-site';

    signatures: openJobSite.Signatures;
  };
  apiName: 'openJobSite';
  type: 'action';
  unsanitizedApiName: 'open-job-site';
  osdkMetadata: typeof $osdkMetadata;
}

export const openJobSite: openJobSite = {
  apiName: 'openJobSite',
  type: 'action',
  unsanitizedApiName: 'open-job-site',
  osdkMetadata: $osdkMetadata,
};
