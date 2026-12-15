import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignDebrisTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedTo: {
      displayName: 'AssignedTo';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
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
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    taskZone: {
      displayName: 'TaskZone';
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
   * Assign a debris clearance task to a robot or human worker within a site zone.
   */
  export interface Params {
    readonly assignedTo: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly priority: ActionParam.PrimitiveType<'integer'>;

    readonly taskZone: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign a debris clearance task to a robot or human worker within a site zone.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignDebrisTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignDebrisTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign a debris clearance task to a robot or human worker within a site zone.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedTo
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} priority
 * @param {ActionParam.PrimitiveType<"string">} taskZone
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignDebrisTask extends ActionDefinition<assignDebrisTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignDebrisTask';
    description: 'Assign a debris clearance task to a robot or human worker within a site zone.';
    displayName: 'Assign Debris Task';
    modifiedEntities: {
      DebrisClearanceTask: {
        created: true;
        modified: false;
      };
    };
    parameters: assignDebrisTask.ParamsDefinition;
    rid: 'ri.action.assign-debris-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-debris-task';

    signatures: assignDebrisTask.Signatures;
  };
  apiName: 'assignDebrisTask';
  type: 'action';
  unsanitizedApiName: 'assign-debris-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignDebrisTask: assignDebrisTask = {
  apiName: 'assignDebrisTask',
  type: 'action',
  unsanitizedApiName: 'assign-debris-task',
  osdkMetadata: $osdkMetadata,
};
