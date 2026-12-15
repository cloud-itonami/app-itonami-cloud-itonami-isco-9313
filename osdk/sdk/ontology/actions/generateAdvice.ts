import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateAdvice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adviceCategory: {
      displayName: 'AdviceCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    advisedAt: {
      displayName: 'AdvisedAt';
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
    recommendation: {
      displayName: 'Recommendation';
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
   * Produce an advisory record from the Labour Advisor during the :advise phase.
   */
  export interface Params {
    readonly adviceCategory: ActionParam.PrimitiveType<'string'>;

    readonly advisedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recommendation: ActionParam.PrimitiveType<'string'>;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produce an advisory record from the Labour Advisor during the :advise phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateAdvice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateAdvice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produce an advisory record from the Labour Advisor during the :advise phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adviceCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [advisedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} recommendation
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateAdvice extends ActionDefinition<generateAdvice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateAdvice';
    description: 'Produce an advisory record from the Labour Advisor during the :advise phase.';
    displayName: 'Generate Labour Advice';
    modifiedEntities: {
      LabourAdvisor: {
        created: true;
        modified: false;
      };
    };
    parameters: generateAdvice.ParamsDefinition;
    rid: 'ri.action.generate-advice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-advice';

    signatures: generateAdvice.Signatures;
  };
  apiName: 'generateAdvice';
  type: 'action';
  unsanitizedApiName: 'generate-advice';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateAdvice: generateAdvice = {
  apiName: 'generateAdvice',
  type: 'action',
  unsanitizedApiName: 'generate-advice',
  osdkMetadata: $osdkMetadata,
};
